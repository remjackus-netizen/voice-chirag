# Changelog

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
