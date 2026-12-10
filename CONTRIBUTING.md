# Contributing to the Voice Chirag SDK

Thank you for helping. This repository holds the open-source clients for the Voice Chirag API: the JavaScript client and command line (`js/`), the Python client (`python/`) and examples (`examples/`). The voices themselves run on aichirag.com and are not part of this repository.

## Good first contributions

- Examples for new uses: n8n or Make workflows, a WhatsApp bot, a video pipeline, a Go or PHP snippet.
- Fixes to the clients, clearer error messages, better types.
- Corrections to a README translation in your language. Each language has its own file, such as `README.ta.md`.

## How to send a change

1. Open an issue first for anything bigger than a small fix, so we can agree on the approach.
2. Fork the repository and make your change on a new branch.
3. Keep the clients small: no new dependencies in `js/`, and only `requests` in `python/`.
4. Test against the live API with your own key (`AICHIRAG_KEY`). Every new key gets 10,000 free characters for this.
5. Open a pull request that says what changed and how you tested it.

Never put an API key, a password or any other secret in an issue, a commit or a pull request. If one slips in, revoke the key at aichirag.com/account#api right away.

By sending a pull request you agree that your contribution is released under the [MIT licence](LICENSE) of this repository.
