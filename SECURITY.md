# Security policy

## Reporting a problem

If you find a security problem in this SDK or in the Voice Chirag API at aichirag.com, please write to **contact@emmanovadigital.com** with the subject "Security". Describe what you found and how to reproduce it. Do not open a public issue, and do not access other people's data or accounts while testing.

We reply within 3 working days and tell you what we will do about it. Once it is fixed, we are happy to thank you by name in the changelog if you want.

## Keeping your API key safe

- Use your key only on your own server. Never put it in a browser page, a mobile app or a public repository.
- Read it from an environment variable such as `AICHIRAG_KEY`.
- If a key leaks, delete it at aichirag.com/account#api and make a new one. Only a hash of each key is stored, so we cannot show you an old key again.

## Supported versions

Security fixes go into the latest release of the JavaScript and Python clients.
