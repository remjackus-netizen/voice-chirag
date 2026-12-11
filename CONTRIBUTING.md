# Contributing to the Voice Chirag SDK

Thank you for helping. This repository holds the open-source clients for the Voice Chirag API: the JavaScript client and command line (`js/`), the Python client (`python/`), the offline text helpers (`js/text.js`, `python/voice_chirag/text.py`) and examples (`examples/`). The voices themselves run on aichirag.com and are not part of this repository.

## Good first contributions

- A new language or a missing rule in the offline helpers (see below).
- Urdu spellings for the Hindi-to-Urdu word list (`RAW_WORDS` in `js/urdu.js` and `URDU_WORDS` in `python/voice_chirag/urdu.py`): add the word to both, with a test line in `tests/cases.json`.
- Examples for new uses: n8n or Make workflows, a WhatsApp bot, a video pipeline, a Go or PHP snippet.
- Fixes to the clients, clearer error messages, better types.
- Corrections to a README translation in your language. Each language has its own file, such as `README.ta.md`.

<a id="add-a-language-to-the-offline-helpers"></a>

## Add a language to the offline helpers

`prepare()` speaks Hindi, Urdu and Indian English today. Each language is one entry in the `W` table in `js/text.js` and the same entry in `_W` in `python/voice_chirag/text.py`:

1. The words for 0 to 99 (`ones`), and the words for hundred, thousand, lakh, crore and arab. Many Indian languages, like Hindi, have a separate word for every number up to 99, so write all 100.
2. Month names, the word for "point", "percent", "to" (for ranges), rupee and paise, and how a time is said (`hm`, `oclock`).
3. The letter names for A to Z, so acronyms like GST are spelled out, and any acronyms read as words (`words`).
4. Add at least five lines to `tests/cases.json` in your language, written by a native speaker, then run both tests:

```bash
node tests/test.mjs
python tests/test_text.py
```

Both must pass with the same output. Please say in the pull request who checked the words.

## How to send a change

1. Open an issue first for anything bigger than a small fix, so we can agree on the approach.
2. Fork the repository and make your change on a new branch.
3. Keep the clients small: no new dependencies in `js/`, and only `requests` in `python/`.
4. Run `node tests/test.mjs` and `python tests/test_text.py`. For changes to the API clients, test against the live API with your own key (`AICHIRAG_KEY`); every new key gets 10,000 free characters for this.
5. Open a pull request that says what changed and how you tested it.

Never put an API key, a password or any other secret in an issue, a commit or a pull request. If one slips in, revoke the key at aichirag.com/account#api right away.

By sending a pull request you agree that your contribution is released under the [MIT licence](LICENSE) of this repository.
