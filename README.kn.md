<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### ಹಿಂದಿ, ಉರ್ದು ಮತ್ತು ಇನ್ನೂ 12 ಭಾಷೆಗಳಲ್ಲಿ AI ಧ್ವನಿಗಳು. ಒಂದು API ಕರೆ ಮೂಲಕ ವಾಣಿಜ್ಯ ಪರವಾನಗಿ ಪಡೆದಿದೆ.

YouTube, ರೀಲ್ಸ್, ಆಡಿಯೋಬುಕ್ಸ್, ಎಡ್‌ಟೆಕ್, ಸುದ್ದಿ ಮತ್ತು ಧ್ವನಿ ಅಪ್ಲಿಕೇಶನ್‌ಗಳಿಗಾಗಿ ನೈಸರ್ಗಿಕ ಧ್ವನಿಗಳು. ಪ್ರತಿ ಕ್ಲಿಪ್ ಉಪಶೀರ್ತಿಗಳು ಮತ್ತು ಯಾರಾದರೂ ಪರಿಶೀಲಿಸಬಹುದಾದ ಪರವಾನಗಿಯೊಂದಿಗೆ ಬರುತ್ತದೆ.

[Website](https://aichirag.com) · [Get an API key](https://aichirag.com/account#api) · [Quick start](#quick-start) · [API docs](https://aichirag.com/developers) · [Pricing](#pricing) · [Free booklet](https://aichirag.com/pustika/kn)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · **ಕನ್ನಡ** · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio on aichirag.com · API ಮೂಲಕ ನೀವು ಪಡೆಯುವ ಅದೇ ಧ್ವನಿಗಳು</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## ಮೊದಲು ಕೇಳಿ

ಪ್ರತಿ ಮಾದರಿಯನ್ನು API ಯೊಂದಿಗೆ ತಯಾರಿಸಲಾಗಿದೆ ಮತ್ತು ಸಂಪಾದಿಸದೇ ಬಿಡಲಾಗಿದೆ. ಉಚಿತ ಧ್ವನಿಗಳು 1x ವೆಚ್ಚವಾಗುತ್ತವೆ; ಪ್ರೀಮಿಯಂ ಧ್ವನಿಗಳು 3x ಅಕ್ಷರಗಳನ್ನು ಬಳಸುತ್ತವೆ.

| ಭಾಷೆ | ಧ್ವನಿ | ಶ್ರೇಣಿ | ಕೇಳು | `lang` · `voice` |
|---|---|---|---|---|
| हिंदी · Hindi | Voice Chirag | Free (1x) | [▶ listen](assets/samples/hi-chirag-default.mp3) | `hi` · `chirag-default` |
| हिंदी · Hindi | Roopa, narration | Premium (3x) | [▶ listen](assets/samples/hi-roopa_hi_narration.mp3) | `hi` · `roopa_hi_narration` |
| हिंदी · Hindi | Vikram | Free (1x) | [▶ listen](assets/samples/hi-hi-IN-Wavenet-B.mp3) | `hi` · `hi-IN-Wavenet-B` |
| اردو · Urdu | Zoya | Free (1x) | [▶ listen](assets/samples/ur-ur-IN-Wavenet-A.mp3) | `ur` · `ur-IN-Wavenet-A` |
| English (India) | Priya | Free (1x) | [▶ listen](assets/samples/en-en-IN-Wavenet-D.mp3) | `en` · `en-IN-Wavenet-D` |
| বাংলা · Bengali | Moumita | Free (1x) | [▶ listen](assets/samples/bn-bn-IN-Wavenet-A.mp3) | `bn` · `bn-IN-Wavenet-A` |
| मराठी · Marathi | Omkar | Free (1x) | [▶ listen](assets/samples/mr-mr-IN-Wavenet-B.mp3) | `mr` · `mr-IN-Wavenet-B` |
| தமிழ் · Tamil | Karthik | Free (1x) | [▶ listen](assets/samples/ta-ta-IN-Wavenet-B.mp3) | `ta` · `ta-IN-Wavenet-B` |
| తెలుగు · Telugu | Lavanya | Free (1x) | [▶ listen](assets/samples/te-te-IN-Standard-A.mp3) | `te` · `te-IN-Standard-A` |
| ગુજરાતી · Gujarati | Hetal | Free (1x) | [▶ listen](assets/samples/gu-gu-IN-Wavenet-A.mp3) | `gu` · `gu-IN-Wavenet-A` |
| ਪੰਜਾਬੀ · Punjabi | Manpreet | Free (1x) | [▶ listen](assets/samples/pa-pa-IN-Wavenet-D.mp3) | `pa` · `pa-IN-Wavenet-D` |
| ಕನ್ನಡ · Kannada | Kaveri | Free (1x) | [▶ listen](assets/samples/kn-kn-IN-Wavenet-A.mp3) | `kn` · `kn-IN-Wavenet-A` |
| മലയാളം · Malayalam | Arun | Free (1x) | [▶ listen](assets/samples/ml-ml-IN-Wavenet-B.mp3) | `ml` · `ml-IN-Wavenet-B` |
| العربية · Arabic | Karim | Free (1x) | [▶ listen](assets/samples/ar-ar-XA-Wavenet-B.mp3) | `ar` · `ar-XA-Wavenet-B` |
| Español | Lucía | Free (1x) | [▶ listen](assets/samples/es-es-ES-Wavenet-F.mp3) | `es` · `es-ES-Wavenet-F` |
| Français | Luca | Free (1x) | [▶ listen](assets/samples/fr-fr-FR-Wavenet-G.mp3) | `fr` · `fr-FR-Wavenet-G` |

ಡಾಕ್ಯುಮೆಂಟರಿ, ನ್ಯೂಸ್, ಭಕ್ತಿ, ಮಕ್ಕಳು, ಸಸ್ಪೆನ್ಸ್, ಪಾಡ್‌ಕಾಸ್ಟ್ ಮತ್ತು ಜಾಹೀರಾತು ಶೈಲಿಗಳಲ್ಲಿ 300 ಕ್ಕೂ ಹೆಚ್ಚು ಧ್ವನಿಗಳು: `npx voice-chirag voices --lang hi` ಅವುಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡುತ್ತದೆ.

<a id="what-you-can-do"></a>

## ನೀವು ಏನು ಮಾಡಬಹುದು

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="ವರ್ಗಗಳೊಂದಿಗೆ ಧ್ವನಿ ಗ್ರಂಥಾಲಯ"></a><br><b><a href="https://aichirag.com/studio">300+ ಧ್ವನಿಗಳಿಂದ ಆಯ್ಕೆ ಮಾಡಿ</a></b><br>14 ಭಾಷೆಗಳಲ್ಲಿ ಉಚಿತ ಮತ್ತು ಪ್ರೀಮಿಯಂ ಧ್ವನಿಗಳು, ಶೈಲಿಯಿಂದ ವಿಂಗಡಿಸಲಾಗಿದೆ, ಪ್ರತಿಯೊಂದಕ್ಕೂ ಪೂರ್ವವೀಕ್ಷಣೆ ಇದೆ.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="ಸ್ಕ್ರಿಪ್ಟ್ ಟ್ಯಾಗ್‌ಗಳು ಮತ್ತು ಸ್ವಯಂ ಟ್ಯಾಗ್‌ಗಳು"></a><br><b><a href="https://aichirag.com/help#tags">ಟ್ಯಾಗ್‌ಗಳೊಂದಿಗೆ ಧ್ವನಿಯನ್ನು ನಿರ್ದೇಶಿಸಿ</a></b><br>ವಿರಾಮಗಳು, ವೇಗ, ಮನಸ್ಥಿತಿ ಮತ್ತು ಧ್ವನಿ ಬದಲಾವಣೆಗಳನ್ನು ಸ್ಕ್ರಿಪ್ಟ್‌ನಲ್ಲಿ, ಅಥವಾ AI ನಿಮ್ಮ ಪದಗಳನ್ನು ಬದಲಿಸದೆ ಟ್ಯಾಗ್‌ಗಳನ್ನು ಸೇರಿಸಲು ಅವಕಾಶ ಮಾಡಿ.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="Licence verification page"></a><br><b><a href="https://aichirag.com/verify">ನಿಮ್ಮ ಪರವಾನಗಿ ಹೊಂದಿದ್ದೀರಿ ಎಂದು ಸಾಬೀತುಪಡಿಸಿ</a></b><br>ಪ್ರತಿ ಕ್ಲಿಪ್ ACH-XXXX-XXXX ನಂತಹ ಪರವಾನಗಿ ಐಡಿ ಪಡೆಯುತ್ತದೆ, ಅದನ್ನು ಯೂಟ್ಯೂಬ್ ಅಥವಾ ಕ್ಲೈಂಟ್ ಸೇರಿದಂತೆ ಯಾರಾದರೂ ಪರಿಶೀಲಿಸಬಹುದು.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">ನೀವು ಬಳಸಿದಷ್ಟು ಮಾತ್ರ ಪಾವತಿಸಿ</a></b><br>ರೂಪಾಯಿಗಳಲ್ಲಿ (UPI, ಕಾರ್ಡ್, ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್) ಅಥವಾ ಡಾಲರ್‌ಗಳಲ್ಲಿ (PayPal) ಒಂದು ಬಾರಿ ಕ್ರೆಡಿಟ್ ಪ್ಯಾಕ್‌ಗಳು. ಯಾವುದೇ ಮಾಸಿಕ ಯೋಜನೆ ಅಗತ್ಯವಿಲ್ಲ.</td>
</tr>
</table>

<details>
<summary><b>ಹೆಚ್ಚಿನ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು</b>: ಮೊಬೈಲ್ ಸ್ಟುಡಿಯೋ, ಉಚಿತ ಪುಸ್ತಕچہ, ಟ್ರೆಂಡ್‌ಗಳು, ಮುಖಪುಟ</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio on a phone"><br><sub>ಫೋನ್‌ನಲ್ಲಿ ಸ್ಟುಡಿಯೋ</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="Free AI Chirag booklet"><br><sub>14 ಭಾಷೆಗಳಲ್ಲಿ ಉಚಿತ ಪುಸ್ತಕچہ, PDF ಗಳೊಂದಿಗೆ</sub><br><br><img src="assets/trends.jpg" alt="Today's YouTube trends with AI video ideas"><br><sub>AI ವಿಡಿಯೋ ಐಡಿಯಾಗಳೊಂದಿಗೆ ಇಂದಿನ ಯೂಟ್ಯೂಬ್ ಭಾರತದ ಟ್ರೆಂಡ್‌ಗಳು</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Voice Chirag ಏಕೆ

| | Voice Chirag API | Typical global TTS |
|---|---|---|
| ಭಾರತೀಯ ಭಾಷೆಗಳು | ಹಿಂದಿ, ಉರ್ದು, ಬಂಗಾಳಿ, ಮರಾಠಿ, ತಮಿಳು, ತೆಲುಗು, ಗುಜರಾತಿ, ಪಂಜಾಬಿ, ಕನ್ನಡ, ಮಲಯಾಳಂ, ಪ್ರತಿಯೊಂದು ಉಚಿತ ಪುರುಷ ಮತ್ತು ಮಹಿಳಾ ಧ್ನಿಗಳೊಂದಿಗೆ | ಅತ್ಯುತ್ತಮವಾಗಿ ಹಿಂದಿ, ಕೆಲವು ಭಾರತೀಯ ಧ್ನಿಗಳು |
| ಬೆಲೆ | **₹1.43 ಪ್ರತಿ 1,000 ಅಕ್ಷರಗಳು** (ಸುಮಾರು ಒಂದು ನಿಮಿಷ), ಯಾವುದೇ ಮಾಸಿಕ ಯೋಜನೆ ಇಲ್ಲದೆ ಬಳಸಿದಷ್ಟು ಪಾವತಿಸಿ | ಮಾಸಿಕ ಯೋಜನೆಗಳು, ಡಾಲರ್‌ಗಳಲ್ಲಿ ಬೆಲೆ ನಿಗದಿಸಲಾಗಿದೆ |
| ಪರವಾನಗಿ | ವಾಣಿಜ್ಯ ಬಳಕೆ ಒಳಗೊಂಡಿದೆ; ಪ್ರತಿ ಕ್ಲಿಪ್ ಯಾರಾದರೂ ಪರಿಶೀಲಿಸಬಹುದಾದ ಪರವಾನಗಿ ಐಡಿ ಪಡೆಯುತ್ತದೆ | ಯೋಜನೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ |
| ಉಪಶೀರ್ತಿಗಳು | ಪ್ರತಿ ಕ್ಲಿಪ್‌ನೊಂದಿಗೆ ಸರಿಯಾದ ಲಿಪಿಗಳಲ್ಲಿ SRT | ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚುವರಿ ಕೆಲಸ |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| ಪಾವತಿ | UPI, ಕಾರ್ಡ್‌ಗಳು, ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ (₹) ಅಥವಾ PayPal ($) | ಡಾಲರ್‌ಗಳಲ್ಲಿ ಕಾರ್ಡ್‌ಗಳು |

<a id="quick-start"></a>

## ತ್ವರಿತ ಪ್ರಾರಂಭ

**1. ಕೀಲಿಯನ್ನು ಪಡೆಯಿರಿ.** [aichirag.com](https://aichirag.com) ನಲ್ಲಿ Google ಬಳಸಿ ಸೈನ್ ಇನ್ ಮಾಡಿ, **My account → Developers API** ತೆರೆಯಿರಿ ಮತ್ತು ಕೀಲಿಯನ್ನು ರಚಿಸಿ. ನಿಮ್ಮ ಮೊದಲ ಕೀಲಿಯೊಂದಿಗೆ **10,000 ಉಚಿತ ಅಕ್ಷರಗಳು** ಬರುತ್ತವೆ. ಕೀಲಿಯನ್ನು ನಿಮ್ಮ ಸರ್ವರ್‌ನಲ್ಲಿ ಇರಿಸಿ, ಬ್ರೌಸರ್ ಅಥವಾ ಅಪ್ಲಿಕೇಶನ್ ಕೋಡ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ಇಡಬೇಡಿ.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. ನೀವು ಅದನ್ನು ಹೇಗೆ ಕರೆದುಕೊಳ್ಳಬೇಕೆಂದು ಆಯ್ಕೆ ಮಾಡಿ.**

<details open>
<summary><b>ಕಮಾಂಡ್ ಲೈನ್</b> · Node 18+, ಏನನ್ನೂ ಸ್ಥಾಪಿಸುವ ಅಗತ್ಯವಿಲ್ಲ</summary>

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
<summary><b>Python</b> · 3.10+, <code>requests</code> ಮಾತ್ರ ಬೇಕು</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

ಉಪಶೀರ್ಷಿಕೆಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಪುಸ್ತಕವನ್ನು ಅಧ್ಯಾಯ MP3 ಗಳಾಗಿ ಪರಿವರ್ತಿಸಿ: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>ಪ್ಲೇನ್ HTTP</b> · ಯಾವುದೇ ಭಾಷೆ, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

ಪ್ರತಿಕ್ರಿಯೆಯಲ್ಲಿ ಆಡಿಯೋ URL, SRT, ಲೈಸೆನ್ಸ್ ID ಮತ್ತು ಉಳಿದಿರುವ ಅಕ್ಷರಗಳು ಇರುತ್ತವೆ. ಪ್ರತಿ ಕ್ಷೇತ್ರ ಮತ್ತು ದೋಷ: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>ಕೋಡ್ ಇಲ್ಲ</b> · ಬ್ರೌಸರ್‌ನಲ್ಲಿ</summary>

[Voice Chirag Studio](https://aichirag.com/studio) ತೆರೆಯಿರಿ, Google ಜೊತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ ಮತ್ತು ತಿಂಗಳಿಗೆ 30 ನಿಮಿಷದ ಧ್ವನಿಯನ್ನು ಉಚಿತವಾಗಿ ಮಾಡಿ. ದೀರ್ಘ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು ಮತ್ತು ಸಂಪೂರ್ಣ ಪುಸ್ತಕಗಳು ಸ್ಟುಡಿಯೋದಲ್ಲಿ **Chapters** ಮೂಲಕ ಹೋಗುತ್ತವೆ.
</details>

<a id="what-you-can-build"></a>

## ನೀವು ಏನು ನಿರ್ಮಿಸಬಹುದು

- **YouTube ಮತ್ತು Reels ಧ್ವನಿವರ್ಣನೆಗಳು** ವೀಕ್ಷಕರ ಸ್ವಂತ ಭಾಷೆಯಲ್ಲಿ, ಉಪಶೀರ್ತಿಗಳೊಂದಿಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಿದ್ಧವಾಗಿದೆ.
- **ಆಡಿಯೋಬುಕ್‌ಗಳು ಮತ್ತು ಕಥೆಗಳು**, ಅಧ್ಯಾಯಗಳ వారಿಯಂತೆ, ನಿರೂಪಕ ಮತ್ತು ಪಾತ್ರಗಳ ಧ್ವನಿಗಳೊಂದಿಗೆ.
- **ಎಡ್‌ಟೆಕ್ ಪಾಠಗಳು ಮತ್ತು ಸುದ್ದಿ ಬುಲೆಟಿನ್‌ಗಳು** 10 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಒಂದು ಸ್ಕ್ರಿಪ್ಟ್ ಪೈಪ್‌ಲೈನ್‌ನಿಂದ.
- **WhatsApp ಬಾಟ್‌ಗಳು, IVR ಮತ್ತು ಧ್ವನಿ ಅಪ್ಲಿಕೇಶನ್‌ಗಳು** ಹಿಂದಿ, ಉರ್ದು ಅಥವಾ ತಮಿಳಿನಲ್ಲಿ ಸಣ್ಣ ಪ್ರತಿಕ್ರಿಯೆಗಳೊಂದಿಗೆ, ಪ್ರತಿ ಅಕ್ಷರಕ್ಕೆ ಶುಲ್ಕ ವಿಧಿಸಲಾಗುತ್ತದೆ.
- **ವೀಡಿಯೊ ಆಟೊಮೇಷನ್** n8n, Make ಅಥವಾ ನಿಮ್ಮ ಸ್ವಂತ ಕೋಡ್‌ನಲ್ಲಿ, ಒಂದು HTTP ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗೆ ಕರೆ ಮಾಡುವ ಮೂಲಕ.

<a id="pricing"></a>

## ಬೆಲೆ

| API ಕ್ರೆಡಿಟ್‌ಗಳು (ಒಂದು ಬಾರಿ, 12 ತಿಂಗಳವರೆಗೆ ಮಾನ್ಯ) | ಭಾರತ | ಭಾರತದ ಹೊರಗೆ | ಪ್ರತಿ 1,000 ಅಕ್ಷರಗಳು |
|---|---|---|---|
| 1 ಲಕ್ಷ ಅಕ್ಷರಗಳು (ಸುಮಾರು 100 ನಿಮಿಷಗಳು) | ₹199 | $3 | ₹1.99 |
| 6 ಲಕ್ಷ ಅಕ್ಷರಗಳು (ಸುಮಾರು 600 ನಿಮಿಷಗಳು) | ₹999 | $14 | ₹1.67 |
| 35 ಲಕ್ಷ ಅಕ್ಷರಗಳು (ಸುಮಾರು 3,500 ನಿಮಿಷಗಳು) | ₹4,999 | $69 | ₹1.43 |

ನೀವು Voice Chirag ಯೋಜನೆಯ ನಿಮಿಷಗಳನ್ನು ಸಹ ಬಳಸಬಹುದು; ಮೊದಲು ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ತೋರಿಸಿರುವ ಬೆಲೆ ಸಂಪೂರ್ಣ ಮೊತ್ತ, ಯಾವುದೇ ತೆರಿಗೆ ಸೇರಿಸಿಲ್ಲ. ಪ್ರಸ್ತುತ ಬೆಲೆಗಳು ಯಾವಾಗಲೂ [aichirag.com/developers](https://aichirag.com/developers#credits) ನಲ್ಲಿ ಇರುತ್ತವೆ.

<a id="documentation"></a>

## ದಾಖಲಾತಿ

| ನೀವು ಬಯಸುತ್ತೀರಿ | ಇಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ |
|---|---|
| ಪ್ರತಿ ಕ್ಷೇತ್ರ, ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ದೋಷವನ್ನು ನೋಡಿ | [API docs](https://aichirag.com/developers) |
| ವಿರಾಮಗಳು, ವೇಗ, ಮನಸ್ಥಿತಿ ಮತ್ತು ಧ್ವನಿ ಬದಲಾವಣೆಗಳನ್ನು ಬಳಸಿ | [Script tags guide](https://aichirag.com/help#tags) |
| ಪರವಾನಗಿ ಪರಿಶೀಲಿಸಿ | [aichirag.com/verify](https://aichirag.com/verify) |
| ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿನ ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವನ್ನು ತಿಳಿಯಿರಿ | [Free booklet, 14 languages](https://aichirag.com/pustika/kn) |
| ದೋಷವನ್ನು ವರದಿ ಮಾಡಿ ಅಥವಾ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಕೇಳಿ | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](CONTRIBUTING.md) |
| ಭದ್ರತಾ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ | [Security policy](SECURITY.md) |
| ಬದಲಾದದನ್ನು ನೋಡಿ | [Changelog](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chirag ಜೊತೆಗೆ ಗಳಿಸಿ

- **[Chirag Partners](https://aichirag.com/partners):** ಪ್ರತಿ ಖಾತೆಗೆ ಒಂದು ರೆಫರಲ್ ಲಿಂಕ್ ಸಿಗುತ್ತದೆ ಮತ್ತು ಅದು ತರುವ ಯೋಜನೆಗಳು ಮತ್ತು ಕ್ರೆಡಿಟ್‌ಗಳ ಮೇಲೆ ಕಮಿಷನ್ ಗಳಿಸುತ್ತದೆ.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** Voice Chirag ಅನ್ನು ಉತ್ತೇಜಿಸುವ ಸೃಷ್ಟಿಕರ್ತರು ಪ್ರತಿ ಪರಿಶೀಲಿತ ಪ್ರಚಾರ ತಿಂಗಳಿಗಾಗಿ 35% ಮತ್ತು ಉಚಿತ ಸೃಷ್ಟಿಕರ್ತ ಯೋಜನೆ ಗಳಿಸುತ್ತಾರೆ.
- **[ನಿಮ್ಮ ಧ್ವನಿಯೊಂದಿಗೆ ಸಂಪಾದಿಸಿ](https://aichirag.com/earn):** ಸಮ್ಮತಿಯೊಂದಿಗೆ ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ದಾಖಲಿಸಿ, ಅದನ್ನು Community Library ನಲ್ಲಿ ಪ್ರಕಟಿಸಿ ಮತ್ತು ಪಾವತಿಸಿದ ಬಳಕೆದಾರರು ಅದನ್ನು ಬಳಸುವ ಪ್ರತಿಯೊಮ್ಮೆ ಗಳಿಸಿ.

ನೀವು Voice Chirag ನೊಂದಿಗೆ ಟ್ಯುಟೋರಿಯಲ್ ಅಥವಾ ವೀಡಿಯೊ ಮಾಡಿದ್ದಾರೆ? [ಒಂದು ಸಮಸ್ಯೆಯನ್ನು ತೆರೆಯಿರಿ](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) ಮತ್ತು ನಾವು ಅದನ್ನು ಇಲ್ಲಿ ಸೇರಿಸುತ್ತೇವೆ.

<a id="more"></a>

## AI Chirag ನಿಂದ ಇನ್ನಷ್ಟು

- **[ಪ್ರವೃತ್ತಿಗಳು](https://aichirag.com/trends):** ಭಾರತ ಇಂದು YouTube ನಲ್ಲಿ ಏನನ್ನು ನೋಡುತ್ತಿದೆ, AI ವೀಡಿಯೊ ಆಲೋಚನೆಗಳೊಂದಿಗೆ.
- **[ಚಾನೆಲ್ ಪರಿಶೀಲನೆ](https://aichirag.com/grow):** ಸಲಹೆಯೊಂದಿಗೆ, ಹಣಗಳಿಕೆಯತ್ತ ನಿಮ್ಮ ಚಾನಲ್‌ನ ಪ್ರಗತಿ.
- **[ಉಚಿತ ಪುಸ್ತಕچہ](https://aichirag.com/pustika/kn):** 14 ಭಾಷೆಗಳಲ್ಲಿ ಪ್ರತಿ ವೈಶಿಷ್ಟ್ಯವನ್ನು ವಿವರಿಸಲಾಗಿದೆ.

<a id="team"></a>

## ತಂಡ

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag ಮತ್ತು Voice Chirag ರೂಪಿಸಿದ ಸಂಸ್ಥೆ</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## ಪರವಾನಗಿ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಬಳಕೆ

ಈ SDK [MIT ಪರವಾನಗಿ](LICENSE) ಹೊಂದಿದೆ. ಧ್ವನಿಗಳು [AI Chirag](https://aichirag.com) ನ ಪಾವತಿಸಿದ ಸೇವೆಯಾಗಿದೆ, ಇದನ್ನು Emmanova Digital, ಭಾರತ ನಡೆಸುತ್ತಿದೆ, ಅದರ [ನಿಯಮಗಳ](https://aichirag.com/terms) ಅಡಿಯಲ್ಲಿ. ಆಡಿಯೋವನ್ನು ಆ ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ ವಾಣಿಜ್ಯಿಕವಾಗಿ ಬಳಸಬಹುದು; ಉಚಿತ-ಯೋಜನೆ ಆಡಿಯೋಗೆ "Voice: Voice Chirag — aichirag.com" ಎಂಬ ಕ್ರೆಡಿಟ್ ಲೈನ್ ಅಗತ್ಯವಿದೆ.

ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ API ಅನ್ನು ಮರುಮಾರಾಟ ಮಾಡಲು, ನಿಜವಾದ ವ್ಯಕ್ತಿಯನ್ನು ಅನುಕರಿಸಲು, ಯಾರನ್ನಾದರೂ ಮೋಸಗೊಳಿಸಲು ಅಥವಾ ವಂಚಿಸಲು, ಅಥವಾ ಲೈಂಗಿಕ, ದ್ವೇಷಪೂರಿತ ಅಥವಾ ಕಾನೂನುಬಾಹಿರ ವಿಷಯಕ್ಕಾಗಿ Voice Chirag ಅನ್ನು ಬಳಸಲು ನಿಮಗೆ ಸಾಧ್ಯವಿಲ್ಲ, ಮತ್ತು ನೀವು ಈ ನಿಯಮಗಳನ್ನು ಉಲ್ಲಂಘಿಸುವ ಖಾತೆಗಳನ್ನು ಮುಚ್ಚಲಾಗುತ್ತದೆ. ಪ್ರಶ್ನೆಗಳು: contact@emmanovadigital.com
