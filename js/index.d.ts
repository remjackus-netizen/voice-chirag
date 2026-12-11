export interface Clip { id: string; url: string; srtUrl: string | null; certificateUrl: string; ext: 'mp3' | 'wav'; seconds: number; chars: number; billedChars: number; remainingChars: number; paidFrom: 'credits' | 'plan'; creditLineRequired: boolean }
export interface TtsOptions { text: string; lang?: string; voice?: string; speed?: number; emotion?: number }
export class VoiceChiragError extends Error { status: number; body: unknown }
export class VoiceChirag {
  constructor(opts?: { apiKey?: string; baseUrl?: string });
  tts(opts: TtsOptions): Promise<Clip>;
  voices(lang?: string): Promise<{ voices: Array<{ id: string; lang: string; name: string; style: string; category: string; premium: boolean; minutesMultiplier: number; gender: 'f' | 'm' | null }> }>;
  usage(): Promise<Record<string, unknown> & { credits: number }>;
  speak(opts: TtsOptions): Promise<{ clip: Clip; audio: Uint8Array; srt: string | null }>;
}
export interface PrepareOptions { dict?: Record<string, string>; dateOrder?: 'dmy' | 'mdy'; system?: 'indian' | 'international'; emoji?: boolean; acronyms?: boolean }
export interface CueOptions { duration?: number; cps?: number; gap?: number; maxChars?: number; maxLines?: number }
/** Make a script speakable for any TTS engine (offline): numbers, money, dates, times, units, phone numbers, acronyms. */
export function prepare(text: string, lang?: 'hi' | 'ur' | 'en', opts?: PrepareOptions): string;
export function numberToWords(n: number, lang?: 'hi' | 'ur' | 'en', opts?: { system?: 'indian' | 'international' }): string;
export function yearToWords(year: number, lang?: 'hi' | 'ur' | 'en'): string;
export function digits(s: string, lang?: 'hi' | 'ur' | 'en'): string;
export function splitCues(text: string, opts?: { maxChars?: number; maxLines?: number }): string[];
export function timeCues(text: string | string[], opts?: CueOptions): Array<{ index: number; start: number; end: number; text: string }>;
export function toSrt(text: string | string[], opts?: CueOptions): string;
export function toVtt(text: string | string[], opts?: CueOptions): string;
/** Cut a long script or book into parts a TTS request can take: chapter headings, then paragraphs, then sentences. */
export function chunkScript(text: string, opts?: { maxChars?: number; keepTitles?: boolean }): Array<{ chapter: number; title: string | null; part: number; text: string }>;
/** Hindi (Devanagari) to Urdu script, rule-based with a common-word list. Have an Urdu reader check published text. */
export function hindiToUrdu(text: string, opts?: { dict?: Record<string, string>; digits?: 'urdu' | 'latin' }): string;
export const URDU_WORDS: Record<string, string>;
export default VoiceChirag;
