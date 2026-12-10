#!/usr/bin/env node
// voice-chirag "नमस्ते दोस्तों" --lang hi --voice <id> -o out.mp3   |   voice-chirag --file script.txt -o story.mp3
// voice-chirag voices --lang hi   |   voice-chirag usage
import { writeFile, readFile } from 'node:fs/promises';
import { VoiceChirag } from '../index.js';

const args = process.argv.slice(2);
const opt = (name, short) => { const i = args.findIndex((a) => a === `--${name}` || (short && a === `-${short}`)); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const help = `Voice Chirag CLI — set AICHIRAG_KEY first (https://aichirag.com/account#api)
  voice-chirag "text" [--lang hi] [--voice id] [--speed 1] [-o out.mp3]
  voice-chirag --file script.txt [--lang hi] [-o out.mp3]
  voice-chirag voices [--lang hi]
  voice-chirag usage`;
try {
  if (!args.length || args.includes('-h') || args.includes('--help')) { console.log(help); process.exit(0); }
  const vc = new VoiceChirag();
  const lang = opt('lang', 'l') ?? 'hi';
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
