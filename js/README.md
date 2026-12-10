<div align="center">

<img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/banner.png" alt="Voice Chirag API: commercially licensed AI voiceovers in 14 languages" width="100%">

# Voice Chirag SDK

**Natural, commercially licensed AI voiceovers in Hindi, Urdu and 12 more languages, from one API call.**
Built in India for creators, edtech, news, audiobooks and voice apps.

[Website](https://aichirag.com) · [API docs](https://aichirag.com/developers) · [Get an API key](https://aichirag.com/account#api) · [Pricing](https://aichirag.com/developers#credits) · [Free booklet](https://aichirag.com/pustika/en)

**English** · [हिंदी](https://github.com/remjackus-netizen/voice-chirag/blob/main/README.hi.md)

![License: MIT](https://img.shields.io/badge/license-MIT-1D1A47) ![Languages: 14](https://img.shields.io/badge/languages-14-E8932A) ![Free test: 10,000 characters](https://img.shields.io/badge/free%20test-10%2C000%20chars-1D1A47) ![From ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)

</div>

---

## Hear it first

Every sample below was made with the API, unedited. Free voices cost 1x; premium voices cost 3x characters.

| Language | Voice | Tier | Sample | `lang` · `voice` |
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

More than 300 voices: `npx voice-chirag voices --lang hi` lists them, with Documentary, News, devotional, kids, suspense and ads styles.

## Why Voice Chirag

| | Voice Chirag API | Typical global TTS |
|---|---|---|
| Indian languages | Hindi, Urdu, Bengali, Marathi, Tamil, Telugu, Gujarati, Punjabi, Kannada, Malayalam, each with male and female free voices | Hindi at best, few Indian voices |
| Price | Pay as you go from **₹1.43 per 1,000 characters** (about one minute), no monthly plan | Monthly plans, priced in dollars |
| Licence | Commercial use included; every clip gets a licence id anyone can verify at aichirag.com/verify | Varies by plan |
| Subtitles | SRT in the right script with every clip | Usually extra work |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| Payment | UPI, cards, netbanking (₹) or PayPal ($) | Cards in dollars |

## Quick start

**1. Get a key.** Sign in at [aichirag.com](https://aichirag.com) with Google, open **My account → Developers API**, create a key. Your first key gets **10,000 free characters**. Keep the key on your server, never in browser or app code.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. Command line** (Node 18+, nothing to install)

```bash
npx voice-chirag "नमस्ते दोस्तों! आज की कहानी शुरू करते हैं।" --lang hi -o hello.mp3
npx voice-chirag --file story.txt --lang ur -o story.mp3     # also writes story.srt
npx voice-chirag voices --lang ta
npx voice-chirag usage
```

**3. JavaScript / TypeScript** (Node, Deno, Bun, Cloudflare Workers)

```js
import { VoiceChirag } from 'voice-chirag';

const vc = new VoiceChirag(); // reads AICHIRAG_KEY
const { clip, audio, srt } = await vc.speak({ text: 'आज का मौसम सुहाना है।', lang: 'hi', voice: 'hi-IN-Wavenet-D' });
console.log(clip.url, clip.id, clip.remainingChars);
```

**4. Python**

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

**5. Plain HTTP**

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

## What you can build

- **YouTube and Reels voiceovers** in the viewer's own language, with subtitles ready to upload.
- **Audiobooks**: [`examples/audiobook.py`](https://github.com/remjackus-netizen/voice-chirag/blob/main/examples/audiobook.py) turns a book into chapter MP3s with subtitles.
- **Edtech and news**: lessons and bulletins in 10 Indian languages from the same script pipeline.
- **WhatsApp bots, IVR and voice apps**: short replies in Hindi, Urdu or Tamil, billed per character.
- **Video automation**: n8n, Make or your own pipeline calling one HTTP endpoint.

## See the Studio

<table>
<tr>
<td width="50%"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/studio.png" alt="Voice Chirag Studio: voice categories and library"><br><sub>Voice Chirag Studio: 300+ voices in categories, free and premium</sub></td>
<td width="50%"><img src="https://raw.githubusercontent.com/remjackus-netizen/voice-chirag/main/assets/booklet.png" alt="Free AI Chirag booklet in 14 languages"><br><sub>Free booklet: every feature, in 14 languages, with PDFs</sub></td>
</tr>
</table>

## Pricing

| API credits (one-time, valid 12 months) | India | Outside India | Per 1,000 characters |
|---|---|---|---|
| 1 lakh characters (about 100 minutes) | ₹199 | $3 | ₹1.99 |
| 6 lakh characters (about 600 minutes) | ₹999 | $14 | ₹1.67 |
| 35 lakh characters (about 3,500 minutes) | ₹4,999 | $69 | ₹1.43 |

Or use the minutes of a Voice Chirag plan (Starter ₹199, Creator ₹499, Pro ₹1,499 per 30 days). Credits are used first. Current prices always at [aichirag.com/developers](https://aichirag.com/developers#credits).

## Docs

| You want to | Start here |
|---|---|
| Every field, reply and error | [aichirag.com/developers](https://aichirag.com/developers) |
| Script tags (pauses, pace, mood, voice changes) | [Guide: tags](https://aichirag.com/help#tags) |
| Check a licence | [aichirag.com/verify](https://aichirag.com/verify) |
| Try voices without code | [Voice Chirag Studio](https://aichirag.com/studio), 30 free minutes a month |

## Rules

The same [terms](https://aichirag.com/terms) apply as in the Studio: no impersonating real people, no deceptive, sexual or illegal content, and no reselling the API under your own name. Voice cloning is only offered in the Studio, after a spoken consent check.

## Licence

This SDK is MIT licensed. The voices themselves are a paid service of [AI Chirag](https://aichirag.com), run by Emmanova Digital, India. Questions: contact@emmanovadigital.com
