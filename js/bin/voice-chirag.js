#!/usr/bin/env node
// voice-chirag "नमस्ते दोस्तों" --lang hi --voice <id> -o out.mp3   |   voice-chirag --file script.txt -o story.mp3
// voice-chirag voices --lang hi   |   voice-chirag usage
import { writeFile, readFile } from 'node:fs/promises';
import { VoiceChirag } from '../index.js';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { prepare, toSrt, toVtt, chunkScript } from '../text.js';
import { hindiToUrdu } from '../urdu.js';

const args = process.argv.slice(2);
const opt = (name, short) => { const i = args.findIndex((a) => a === `--${name}` || (short && a === `-${short}`)); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const help = `Voice Chirag CLI — set AICHIRAG_KEY first (https://aichirag.com/account#api)
  voice-chirag "text" [--lang hi] [--voice id] [--speed 1] [-o out.mp3]
  voice-chirag --file script.txt [--lang hi] [-o out.mp3]
  voice-chirag voices [--lang hi]
  voice-chirag usage
Offline, no key (works with any TTS engine):
  voice-chirag prep "₹1,500 का GST 10:30 बजे" [--lang hi|ur|en]     speakable text
  voice-chirag prep --file script.txt --lang ur > ready.txt
  voice-chirag srt --file script.txt --duration 63.5 [--vtt] > script.srt
  voice-chirag chunk --file book.txt [--max 4000] [--out parts/]           long script into parts
  voice-chirag urdu --file hindi.txt > urdu.txt                            Hindi script to Urdu script`;
try {
  if (!args.length || args.includes('-h') || args.includes('--help')) { console.log(help); process.exit(0); }
  const lang = opt('lang', 'l') ?? 'hi';
  if (['prep', 'srt', 'chunk', 'urdu'].includes(args[0])) {
    const cmd = args.shift(), file = opt('file', 'f'), dur = opt('duration', 'd'), max = opt('max'), outDir = opt('out', 'o'), vtt = args.includes('--vtt');
    const rest = args.filter((a) => a !== '--vtt');
    const text = file ? await readFile(file, 'utf8') : rest.length ? rest.join(' ') : await new Promise((r) => { let s = ''; process.stdin.on('data', (d) => (s += d)).on('end', () => r(s)); });
    if (cmd === 'prep') console.log(prepare(text, lang));
    else if (cmd === 'srt') console.log((vtt ? toVtt : toSrt)(text, { duration: dur ? Number(dur) : undefined }));
    else if (cmd === 'urdu') console.log(hindiToUrdu(text));
    else {
      const parts = chunkScript(text, { maxChars: max ? Number(max) : 4000 });
      if (outDir) {
        mkdirSync(outDir, { recursive: true });
        parts.forEach((c, i) => writeFileSync(join(outDir, `${String(i + 1).padStart(3, '0')}.txt`), c.text + '\n'));
        console.log(`${parts.length} parts in ${outDir}`);
      } else for (const c of parts) console.log(`----- chapter ${c.chapter}, part ${c.part} (${c.text.length} characters)\n${c.text}\n`);
    }
    process.exit(0);
  }
  const vc = new VoiceChirag();
  if (args[0] === 'voices') { const v = await vc.voices(lang); for (const x of v.voices) console.log(`${x.id}\t${x.name}\t${x.style}\t${x.minutesMultiplier}x`); process.exit(0); }
  if (args[0] === 'usage') { console.log(JSON.stringify(await vc.usage(), null, 2)); process.exit(0); }
  const file = opt('file', 'f'), out = opt('out', 'o'), voice = opt('voice', 'v'), speed = opt('speed', 's');
  const text = file ? await readFile(file, 'utf8') : args.join(' ');
  const { clip, audio, srt } = await vc.speak({ text, lang, voice, speed: speed ? Number(speed) : undefined });
  const name = out ?? `${clip.id}.${clip.ext}`;
  await writeFile(name, audio);
  if (srt) await writeFile(name.replace(/\.[a-z0-9]+$/i, '') + '.srt', srt);
  console.log(`${name} (${clip.seconds}s) · licence ${clip.id} · verify: https://aichirag.com/verify?id=${clip.id} · left: ${clip.remainingChars} chars`);
} catch (e) { console.error(e.message); process.exit(1); }
