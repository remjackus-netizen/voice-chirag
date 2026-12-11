<div align="center">

<img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### AI voiceovers in Hindi, Urdu and 12 more languages. Commercially licensed, from one API call.

Natural voices for YouTube, Reels, audiobooks, edtech, news and voice apps. Every clip comes with subtitles and a licence anyone can verify.

[Website](https://aichirag.com) · [Get an API key](https://aichirag.com/account#api) · [Quick start](#quick-start) · [Free offline helpers](#offline-helpers) · [API docs](https://aichirag.com/developers) · [Pricing](#pricing) · [Free booklet](https://aichirag.com/pustika/en)

**English** · [हिंदी](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.hi.md) · [اردو](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.ur.md) · [বাংলা](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.bn.md) · [मराठी](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.mr.md) · [தமிழ்](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.ta.md) · [తెలుగు](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.te.md) · [ગુજરાતી](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.gu.md) · [ਪੰਜਾਬੀ](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.pa.md) · [ಕನ್ನಡ](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.kn.md) · [മലയാളം](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.ml.md) · [العربية](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.ar.md) · [Español](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.es.md) · [Français](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.fr.md)

[![Tests](https://github.com/remjackus-netizen/voice-chirag/actions/workflows/test.yml/badge.svg)](https://github.com/remjackus-netizen/voice-chirag/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](https://github.com/remjackus-netizen/voice-chirag/blob/main/LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio on aichirag.com · the same voices you get through the API</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

## Hear it first

Every sample was made with the API and left unedited. Free voices cost 1x; premium voices use 3x characters.

| Language | Voice | Tier | Listen | `lang` · `voice` |
|---|---|---|---|---|
| हिंदी · Hindi | Voice Chirag | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/hi-chirag-default.mp3) | `hi` · `chirag-default` |
| हिंदी · Hindi | Roopa, narration | Premium (3x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/hi-roopa_hi_narration.mp3) | `hi` · `roopa_hi_narration` |
| हिंदी · Hindi | Vikram | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/hi-hi-IN-Wavenet-B.mp3) | `hi` · `hi-IN-Wavenet-B` |
| اردو · Urdu | Zoya | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/ur-ur-IN-Wavenet-A.mp3) | `ur` · `ur-IN-Wavenet-A` |
| English (India) | Priya | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/en-en-IN-Wavenet-D.mp3) | `en` · `en-IN-Wavenet-D` |
| বাংলা · Bengali | Moumita | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/bn-bn-IN-Wavenet-A.mp3) | `bn` · `bn-IN-Wavenet-A` |
| मराठी · Marathi | Omkar | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/mr-mr-IN-Wavenet-B.mp3) | `mr` · `mr-IN-Wavenet-B` |
| தமிழ் · Tamil | Karthik | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/ta-ta-IN-Wavenet-B.mp3) | `ta` · `ta-IN-Wavenet-B` |
| తెలుగు · Telugu | Lavanya | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/te-te-IN-Standard-A.mp3) | `te` · `te-IN-Standard-A` |
| ગુજરાતી · Gujarati | Hetal | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/gu-gu-IN-Wavenet-A.mp3) | `gu` · `gu-IN-Wavenet-A` |
| ਪੰਜਾਬੀ · Punjabi | Manpreet | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/pa-pa-IN-Wavenet-D.mp3) | `pa` · `pa-IN-Wavenet-D` |
| ಕನ್ನಡ · Kannada | Kaveri | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/kn-kn-IN-Wavenet-A.mp3) | `kn` · `kn-IN-Wavenet-A` |
| മലയാളം · Malayalam | Arun | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/ml-ml-IN-Wavenet-B.mp3) | `ml` · `ml-IN-Wavenet-B` |
| العربية · Arabic | Karim | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/ar-ar-XA-Wavenet-B.mp3) | `ar` · `ar-XA-Wavenet-B` |
| Español | Lucía | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/es-es-ES-Wavenet-F.mp3) | `es` · `es-ES-Wavenet-F` |
| Français | Luca | Free (1x) | [▶ listen](https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/samples/fr-fr-FR-Wavenet-G.mp3) | `fr` · `fr-FR-Wavenet-G` |

More than 300 voices in Documentary, News, devotional, kids, suspense, podcast and ads styles: `npx voice-chirag voices --lang hi` lists them.

## What you can do

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/studio.jpg" alt="Voice library with categories"></a><br><b><a href="https://aichirag.com/studio">Pick from 300+ voices</a></b><br>Free and premium voices in 14 languages, sorted by style, each with a preview.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/tags.jpg" alt="Script tags and auto tags"></a><br><b><a href="https://aichirag.com/help#tags">Direct the voice with tags</a></b><br>Pauses, pace, mood and voice changes inside the script, or let AI add the tags without changing your words.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/verify.jpg" alt="Licence verification page"></a><br><b><a href="https://aichirag.com/verify">Prove you have the licence</a></b><br>Every clip gets a licence id like <code>ACH-XXXX-XXXX</code> that anyone, including YouTube or a client, can check.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">Pay only for what you use</a></b><br>One-time credit packs in rupees (UPI, card, netbanking) or dollars (PayPal). No monthly plan needed.</td>
</tr>
</table>

<details>
<summary><b>More screenshots</b>: mobile Studio, free booklet, trends, home page</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/mobile.jpg" alt="Voice Chirag Studio on a phone"><br><sub>Studio on a phone</sub></td>
<td width="70%" valign="top"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/booklet.jpg" alt="Free AI Chirag booklet"><br><sub>Free booklet in 14 languages, with PDFs</sub><br><br><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/trends.jpg" alt="Today's YouTube trends with AI video ideas"><br><sub>Today's YouTube India trends with AI video ideas</sub></td>
</tr>
</table>
<img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

## Why Voice Chirag

| | Voice Chirag API | Typical global TTS |
|---|---|---|
| Indian languages | Hindi, Urdu, Bengali, Marathi, Tamil, Telugu, Gujarati, Punjabi, Kannada, Malayalam, each with free male and female voices | Hindi at best, few Indian voices |
| Price | Pay as you go from **₹1.43 per 1,000 characters** (about one minute), no monthly plan | Monthly plans, priced in dollars |
| Licence | Commercial use included; every clip gets a licence id anyone can verify | Depends on the plan |
| Subtitles | SRT in the right script with every clip | Usually extra work |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| Payment | UPI, cards, netbanking (₹) or PayPal ($) | Cards in dollars |

## Quick start

**1. Get a key.** Sign in at [aichirag.com](https://aichirag.com) with Google, open **My account → Developers API** and create a key. Your first key comes with **10,000 free characters**. Keep the key on your server, never in browser or app code.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. Pick how you want to call it.**

<details open>
<summary><b>Command line</b> · Node 18+, nothing to install</summary>

```bash
npx voice-chirag "नमस्ते दोस्तों! आज की कहानी शुरू करते हैं।" --lang hi -o hello.mp3
npx voice-chirag --file story.txt --lang ur -o story.mp3     # also writes story.srt
npx voice-chirag voices --lang ta
npx voice-chirag usage
```
</details>

<details>
<summary><b>JavaScript / TypeScript</b> · Node, Deno, Bun, Cloudflare Workers</summary>

```js
import { VoiceChirag } from 'voice-chirag';

const vc = new VoiceChirag(); // reads AICHIRAG_KEY
const { clip, audio, srt } = await vc.speak({ text: 'आज का मौसम सुहाना है।', lang: 'hi', voice: 'hi-IN-Wavenet-D' });
console.log(clip.url, clip.id, clip.remainingChars);
```
</details>

<details>
<summary><b>Python</b> · 3.10+, needs only <code>requests</code></summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

Turn a whole book into chapter MP3s with subtitles: [`examples/audiobook.py`](https://github.com/remjackus-netizen/voice-chirag/blob/main/examples/audiobook.py).
</details>

<details>
<summary><b>Plain HTTP</b> · any language, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

The reply holds the audio URL, the SRT, the licence id and the characters left. Every field and error: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>No code</b> · in the browser</summary>

Open [Voice Chirag Studio](https://aichirag.com/studio), sign in with Google and make 30 minutes of voice a month for free. Long scripts and whole books go through **Chapters** in the Studio.
</details>

<a id="offline-helpers"></a>

## Free offline helpers, for any TTS engine

TTS voices stumble on `₹1,50,000`, `15/08/2026`, `10:30 बजे`, `GST` or a phone number. `prepare()` turns them into words a voice reads correctly, in **Hindi, Urdu and Indian English**, with Indian lakh and crore. It runs on your machine, needs no API key and works with any engine: Voice Chirag, Google, Azure, Piper, Coqui or your own model. `toSrt()` makes subtitles from the same script and the length of your audio, `chunkScript()` cuts a whole book into parts, and `hindiToUrdu()` turns Hindi script into Urdu script.

```js
import { prepare, toSrt } from 'voice-chirag';

prepare('आज 15/08/2026 को 10:30 बजे ₹1,50,000 का GST भरना है।');
// आज पंद्रह अगस्त दो हज़ार छब्बीस को दस बजकर तीस मिनट एक लाख पचास हज़ार रुपये का जी एस टी भरना है।

prepare('سال 1947 میں UPI نہیں تھا۔', 'ur');   // سال انیس سو سینتالیس میں یو پی آئی نہیں تھا۔
prepare('Call 9876543210 by 7:00, budget ₹2.5 crore.', 'en');
// Call nine eight seven six five four three two one zero by seven o'clock, budget two point five crore rupees.

const srt = toSrt(script, { duration: 63.5 });   // seconds of your audio
```

```python
from voice_chirag import prepare, to_srt
prepare("कीमत ₹10.50, छूट 12.5% और दूरी 5 km")  # कीमत दस रुपये पचास पैसे, छूट बारह दशमलव पाँच प्रतिशत और दूरी पाँच किलोमीटर
```

```bash
npx voice-chirag prep "मीटिंग 9:00 बजे, बजट ₹2.5 लाख" --lang hi
npx voice-chirag srt --file script.txt --duration 63.5 > script.srt      # or --vtt
python -m voice_chirag prep --file script.txt --lang ur > ready.txt
```


> The story behind these helpers: [How I made TTS read ₹1,50,000 correctly in Hindi, and open-sourced it](https://dev.to/remjackusnetizen/how-i-made-tts-read-150000-correctly-in-hindi-and-open-sourced-it-4l08) (DEV Community).

<a id="long-scripts"></a>

### Long scripts and whole books: `chunkScript()`

A TTS request takes a few thousand characters at a time. `chunkScript()` cuts a long script or a book into parts that fit. It splits first at chapter headings (`# Heading`, `अध्याय 1`, `Chapter 2`, `باب 3`), then at paragraphs, then at sentences, so no part stops in the middle of a sentence. Parts in a chapter come out about the same size, and each chapter's title stays with its text.

```js
import { chunkScript } from 'voice-chirag';
for (const p of chunkScript(book, { maxChars: 4000 })) console.log(p.chapter, p.part, p.text.length);
```

```bash
npx voice-chirag chunk --file book.txt --max 4000 --out parts/      # parts/001.txt, 002.txt ...
python -m voice_chirag chunk --file book.txt --out parts/
```

<a id="hindi-to-urdu"></a>

### Hindi script to Urdu script: `hindiToUrdu()`

Hindi and Urdu are one spoken language written in two scripts. `hindiToUrdu()` turns a script written in Devanagari into Urdu script, so the same story can go to an Urdu voice or an Urdu reader. It writes postpositions apart as Urdu does (उसकी → اس کی), splits the future tense (चलेंगे → چلیں گے), and knows the usual spelling of common Arabic and Persian words (मेहनत → محنت, सही → صحیح, फ़ैसला → فیصلہ).

```js
import { hindiToUrdu } from 'voice-chirag';
hindiToUrdu('यह कहानी है मेहनत, भरोसे और सही समय पर लिए गए फ़ैसलों की।');
// یہ کہانی ہے محنت، بھروسے اور صحیح سمے پر لیے گئے فیصلوں کی۔
```

```bash
npx voice-chirag urdu --file hindi.txt > urdu.txt
python -m voice_chirag urdu "उसकी बहन स्कूल गई।"     # اس کی بہن اسکول گئی۔
```

It is a rule-based draft, not a dictionary of every word: a word it does not know is spelled the way it sounds, which is not always how Urdu writes it. Have an Urdu reader check anything you publish, and add your own spellings with `{ dict: { 'चिराग़': 'چراغ' } }`. Urdu to Hindi is not offered, because Urdu script leaves out short vowels.

<details>
<summary>What it handles</summary>

| In your script | Hindi | Urdu | English |
|---|---|---|---|
| Numbers, Indian or Western commas | ✓ up to 99 arab | ✓ | ✓ lakh/crore, or million with `system: 'international'` |
| Decimals, percents | ✓ | ✓ | ✓ |
| Money: ₹, Rs., रु., $, €, £, paise and cents, ₹2.5 लाख | ✓ | ✓ | ✓ |
| Dates (15/08/2026) and years (सन 1947, 2020-2025) | ✓ | ✓ | ✓ |
| Times (10:30, 9:00 बजे) | ✓ | ✓ | ✓ |
| Phone numbers and 10+ digit numbers, digit by digit | ✓ | ✓ | ✓ |
| Units: km, km/h, kg, cm, ml, °C, GB | ✓ | ✓ | ✓ |
| English acronyms: GST → जी एस टी, NASA → नासा, 5G | ✓ | ✓ | (left as is) |
| Devanagari, Urdu and other Indian digits (१२५, ۱۲۳) | ✓ | ✓ | ✓ |
| Links, emails, emoji, hashtags, Dr., Mr., etc. | ✓ | ✓ | ✓ |
| Your own words first: `{ dict: { 'AI Chirag': 'एआई चिराग़' } }` | ✓ | ✓ | ✓ |

The JavaScript and Python versions follow the same rules and are checked against the same [test cases](https://github.com/remjackus-netizen/voice-chirag/blob/main/tests/cases.json). Marathi, Bengali, Tamil and the other languages are open for contributors: see [CONTRIBUTING.md](https://github.com/remjackus-netizen/voice-chirag/blob/main/CONTRIBUTING.md#add-a-language-to-the-offline-helpers).
</details>

## What you can build

- **YouTube and Reels voiceovers** in the viewer's own language, with subtitles ready to upload.
- **Audiobooks and stories**, chapter by chapter, with a narrator and character voices.
- **Edtech lessons and news bulletins** in 10 Indian languages from one script pipeline.
- **WhatsApp bots, IVR and voice apps** with short replies in Hindi, Urdu or Tamil, billed per character.
- **Video automation** in n8n, Make or your own code, calling one HTTP endpoint.

## Pricing

| API credits (one-time, valid 12 months) | India | Outside India | Per 1,000 characters |
|---|---|---|---|
| 1 lakh characters (about 100 minutes) | ₹199 | $3 | ₹1.99 |
| 6 lakh characters (about 600 minutes) | ₹999 | $14 | ₹1.67 |
| 35 lakh characters (about 3,500 minutes) | ₹4,999 | $69 | ₹1.43 |

You can also use the minutes of a Voice Chirag plan; credits are used first. The price shown is the full amount, with no tax added. Current prices are always at [aichirag.com/developers](https://aichirag.com/developers#credits).

## Documentation

| You want to | Start here |
|---|---|
| See every field, reply and error | [API docs](https://aichirag.com/developers) |
| Use pauses, pace, mood and voice changes | [Script tags guide](https://aichirag.com/help#tags) |
| Check a licence | [aichirag.com/verify](https://aichirag.com/verify) |
| Learn every feature in your language | [Free booklet, 14 languages](https://aichirag.com/pustika/en) |
| Report a bug or ask for a feature | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](https://github.com/remjackus-netizen/voice-chirag/blob/main/CONTRIBUTING.md) |
| Report a security problem | [Security policy](https://github.com/remjackus-netizen/voice-chirag/blob/main/SECURITY.md) |
| See what changed | [Changelog](https://github.com/remjackus-netizen/voice-chirag/blob/main/CHANGELOG.md) |

## Earn with Voice Chirag

- **[Chirag Partners](https://aichirag.com/partners):** every account gets a referral link and earns commission on the plans and credits it brings.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** creators who promote Voice Chirag earn 35% and a free Creator plan for each verified month of promotion.
- **[Earn with your voice](https://aichirag.com/earn):** record your voice with consent, publish it in the Community Library and earn each time paid users use it.

Made a tutorial or a video with Voice Chirag? [Open an issue](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) and we will add it here.

## More from AI Chirag

- **[Trends](https://aichirag.com/trends):** what India is watching on YouTube today, with AI video ideas.
- **[Channel check](https://aichirag.com/grow):** your channel's progress towards monetisation, with advice.
- **[Free booklet](https://aichirag.com/pustika/en):** every feature explained, in 14 languages.

<a id="team"></a>

## Team

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>Maker of AI Chirag and Voice Chirag</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

## Licence and responsible use

This SDK is [MIT licensed](https://github.com/remjackus-netizen/voice-chirag/blob/main/LICENSE). The voices are a paid service of [AI Chirag](https://aichirag.com), run by Emmanova Digital, India, under its [terms](https://aichirag.com/terms). Generated audio may be used commercially under those terms; free-plan audio needs the credit line "Voice: Voice Chirag — aichirag.com".

You may not use Voice Chirag to impersonate a real person, to deceive or defraud anyone, or for sexual, hateful or illegal content, and you may not resell the API under your own name. Voice cloning is offered only in the Studio, after a spoken consent check, and the voices of well-known public figures are blocked. Accounts that break these rules are closed. Questions: contact@emmanovadigital.com
