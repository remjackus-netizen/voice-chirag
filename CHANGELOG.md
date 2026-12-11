# Changelog

## 0.3.0 · December 2026

- New: `chunkScript()` cuts a long script or a whole book into parts a TTS request can take, at chapter headings, then paragraphs, then sentences, with parts of even size. Command line: `chunk --file book.txt --out parts/`.
- New: `hindiToUrdu()` turns Hindi (Devanagari) script into Urdu script, with Urdu word breaks (उसकी → اس کی, चलेंगे → چلیں گے) and the usual spelling of common Arabic and Persian words. Command line: `urdu --file hindi.txt`.
- Both run offline, need no API key and follow the same rules in JavaScript and Python (shared tests, 108 cases).

## 0.2.0 · December 2026

- New, free and offline: `prepare()` makes any script speakable for any TTS engine in Hindi, Urdu and Indian English. It reads numbers with lakh and crore, money with paise, dates, years, times, percents, units, phone numbers, English acronyms and Indian digits, and takes your own word list.
- New: `toSrt()`, `toVtt()`, `splitCues()` and `timeCues()` make subtitles from a script and the length of the audio.
- Command line: `voice-chirag prep` and `voice-chirag srt` (JavaScript), `python -m voice_chirag prep|srt` (Python). No API key needed.
- JavaScript and Python share one test file (`tests/cases.json`), run on every push.
- Python 3.10 or newer is now required (the version GitHub still tests on).

## 0.1.1 · December 2026

- Releases now publish to npm through trusted publishing (no stored token) and carry provenance.
- Release workflow uses current GitHub Actions (Node 24).

## 0.1.0 · December 2026

- First public release of the Voice Chirag SDK.
- JavaScript client (package `voice-chirag`, Node 18+) with `tts`, `speak`, `voices` and `usage`.
- Command line: `npx voice-chirag "text" --lang hi -o out.mp3`, also from a file, with SRT subtitles.
- Python client (package `voice-chirag`, Python 3.8+) with `tts`, `save`, `voices` and `usage`.
- Example: turn a book into chapter MP3s with subtitles (`examples/audiobook.py`).
- Voice samples in 14 languages and READMEs in 14 languages.
