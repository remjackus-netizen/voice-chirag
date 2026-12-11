// Voice Chirag API client (Node 18+, Deno, Bun, Cloudflare Workers). Docs: https://aichirag.com/developers
const BASE = 'https://aichirag.com/api/v1';

export class VoiceChiragError extends Error {
  constructor(message, status, body) { super(message); this.name = 'VoiceChiragError'; this.status = status; this.body = body; }
}

export class VoiceChirag {
  /** @param {{ apiKey?: string, baseUrl?: string }} [opts] */
  constructor(opts = {}) {
    this.apiKey = opts.apiKey ?? (typeof process !== 'undefined' ? process.env.AICHIRAG_KEY : undefined);
    if (!this.apiKey) throw new VoiceChiragError('API key missing: pass { apiKey } or set AICHIRAG_KEY. Make one at https://aichirag.com/account#api', 0);
    this.base = (opts.baseUrl ?? BASE).replace(/\/$/, '');
  }

  async #call(path, init = {}) {
    const r = await fetch(this.base + path, { ...init, headers: { authorization: `Bearer ${this.apiKey}`, 'content-type': 'application/json', ...(init.headers ?? {}) } });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) throw new VoiceChiragError(body.error ?? `HTTP ${r.status}`, r.status, body);
    return body;
  }

  /** Make a voiceover. Returns { id, url, srtUrl, certificateUrl, ext, seconds, chars, billedChars, remainingChars, paidFrom }. */
  tts({ text, lang = 'hi', voice, speed, emotion }) {
    return this.#call('/tts', { method: 'POST', body: JSON.stringify({ text, lang, voice, speed, emotion }) });
  }

  /** Voices for a language code (hi, ur, en, bn, mr, ta, te, gu, pa, kn, ml, ar, es, fr). */
  voices(lang = 'hi') { return this.#call(`/voices?lang=${encodeURIComponent(lang)}`); }

  /** API credits and plan minutes left. */
  usage() { return this.#call('/usage'); }

  /** Make a voiceover and return the audio bytes (and subtitles if any). */
  async speak(opts) {
    const clip = await this.tts(opts);
    const audio = new Uint8Array(await (await fetch(clip.url)).arrayBuffer());
    const srt = clip.srtUrl ? await (await fetch(clip.srtUrl)).text() : null;
    return { clip, audio, srt };
  }
}

export default VoiceChirag;
// Offline helpers, no API key needed: speakable text and subtitles for any TTS engine.
export { prepare, numberToWords, yearToWords, digits, splitCues, timeCues, toSrt, toVtt, chunkScript } from './text.js';
export { hindiToUrdu, URDU_WORDS } from './urdu.js';
