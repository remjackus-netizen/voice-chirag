<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### हिंदी, उर्दू और 12 और भाषाओं में AI voiceover, commercial licence के साथ, सिर्फ़ एक API call से।

YouTube, Reels, audiobook, पढ़ाई, ख़बरों और voice apps के लिए असली लगने वाली आवाज़ें। हर आवाज़ के साथ subtitles और एक licence मिलता है, जिसे कोई भी जाँच सकता है।

[Website](https://aichirag.com) · [API key बनाइए](https://aichirag.com/account#api) · [शुरू कैसे करें](#quick-start) · [API की जानकारी](https://aichirag.com/developers) · [कीमतें](#pricing) · [मुफ़्त पुस्तिका](https://aichirag.com/pustika)

[English](README.md) · **हिंदी** · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![Tests](https://github.com/remjackus-netizen/voice-chirag/actions/workflows/test.yml/badge.svg)](https://github.com/remjackus-netizen/voice-chirag/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>aichirag.com पर Voice Chirag Studio · API में भी यही आवाज़ें मिलती हैं</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## पहले सुनिए

हर नमूना API से बना है और इसमें कोई editing नहीं की गई है। सामान्य (free) आवाज़ें 1x लगती हैं, premium आवाज़ों में 3 गुना characters कटते हैं।

| भाषा | आवाज़ | किस्म | सुनिए | `lang` · `voice` |
|---|---|---|---|---|
| हिंदी · Hindi | Voice Chirag | Free (1x) | [▶ सुनिए](assets/samples/hi-chirag-default.mp3) | `hi` · `chirag-default` |
| हिंदी · Hindi | Roopa, narration | Premium (3x) | [▶ सुनिए](assets/samples/hi-roopa_hi_narration.mp3) | `hi` · `roopa_hi_narration` |
| हिंदी · Hindi | Vikram | Free (1x) | [▶ सुनिए](assets/samples/hi-hi-IN-Wavenet-B.mp3) | `hi` · `hi-IN-Wavenet-B` |
| اردو · Urdu | Zoya | Free (1x) | [▶ सुनिए](assets/samples/ur-ur-IN-Wavenet-A.mp3) | `ur` · `ur-IN-Wavenet-A` |
| English (India) | Priya | Free (1x) | [▶ सुनिए](assets/samples/en-en-IN-Wavenet-D.mp3) | `en` · `en-IN-Wavenet-D` |
| বাংলা · Bengali | Moumita | Free (1x) | [▶ सुनिए](assets/samples/bn-bn-IN-Wavenet-A.mp3) | `bn` · `bn-IN-Wavenet-A` |
| मराठी · Marathi | Omkar | Free (1x) | [▶ सुनिए](assets/samples/mr-mr-IN-Wavenet-B.mp3) | `mr` · `mr-IN-Wavenet-B` |
| தமிழ் · Tamil | Karthik | Free (1x) | [▶ सुनिए](assets/samples/ta-ta-IN-Wavenet-B.mp3) | `ta` · `ta-IN-Wavenet-B` |
| తెలుగు · Telugu | Lavanya | Free (1x) | [▶ सुनिए](assets/samples/te-te-IN-Standard-A.mp3) | `te` · `te-IN-Standard-A` |
| ગુજરાતી · Gujarati | Hetal | Free (1x) | [▶ सुनिए](assets/samples/gu-gu-IN-Wavenet-A.mp3) | `gu` · `gu-IN-Wavenet-A` |
| ਪੰਜਾਬੀ · Punjabi | Manpreet | Free (1x) | [▶ सुनिए](assets/samples/pa-pa-IN-Wavenet-D.mp3) | `pa` · `pa-IN-Wavenet-D` |
| ಕನ್ನಡ · Kannada | Kaveri | Free (1x) | [▶ सुनिए](assets/samples/kn-kn-IN-Wavenet-A.mp3) | `kn` · `kn-IN-Wavenet-A` |
| മലയാളം · Malayalam | Arun | Free (1x) | [▶ सुनिए](assets/samples/ml-ml-IN-Wavenet-B.mp3) | `ml` · `ml-IN-Wavenet-B` |
| العربية · Arabic | Karim | Free (1x) | [▶ सुनिए](assets/samples/ar-ar-XA-Wavenet-B.mp3) | `ar` · `ar-XA-Wavenet-B` |
| Español | Lucía | Free (1x) | [▶ सुनिए](assets/samples/es-es-ES-Wavenet-F.mp3) | `es` · `es-ES-Wavenet-F` |
| Français | Luca | Free (1x) | [▶ सुनिए](assets/samples/fr-fr-FR-Wavenet-G.mp3) | `fr` · `fr-FR-Wavenet-G` |

Documentary, News, भक्ति, बच्चों, Suspense, Podcast और Ads वाली 300 से ज़्यादा आवाज़ें हैं। पूरी list के लिए: `npx voice-chirag voices --lang hi`

<a id="what-you-can-do"></a>

## आप क्या-क्या कर सकते हैं

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Categories में बँटी आवाज़ें"></a><br><b><a href="https://aichirag.com/studio">300+ आवाज़ों में से चुनिए</a></b><br>14 भाषाओं में free और premium आवाज़ें, अंदाज़ के हिसाब से बँटी हुईं, हर आवाज़ का नमूना सुनने के लिए।</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="Script tags और अपने-आप tags"></a><br><b><a href="https://aichirag.com/help#tags">Tags से आवाज़ को निर्देश दीजिए</a></b><br>Script में ही ठहराव, रफ़्तार, भाव और आवाज़ बदलिए, या AI से tags लगवाइए। वह आपके शब्द नहीं बदलता।</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="License जाँचने का page"></a><br><b><a href="https://aichirag.com/verify">Licence का सबूत रखिए</a></b><br>हर आवाज़ को <code>ACH-XXXX-XXXX</code> जैसा licence नंबर मिलता है, जिसे YouTube, client या कोई भी जाँच सकता है।</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">जितना इस्तेमाल, उतना भुगतान</a></b><br>एक बार के credit packs, ₹ में (UPI, card, netbanking) या $ में (PayPal)। कोई monthly plan ज़रूरी नहीं।</td>
</tr>
</table>

<details>
<summary><b>और screenshots</b>: phone पर Studio, मुफ़्त पुस्तिका, trends, home page</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Phone पर Voice Chirag Studio"><br><sub>Phone पर Studio</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="AI Chirag की मुफ़्त पुस्तिका"><br><sub>14 भाषाओं में मुफ़्त पुस्तिका, PDF के साथ</sub><br><br><img src="assets/trends.jpg" alt="आज के YouTube trends और AI video ideas"><br><sub>आज के YouTube India trends, AI video ideas के साथ</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Voice Chirag ही क्यों

| | Voice Chirag API | आम विदेशी TTS |
|---|---|---|
| भारतीय भाषाएँ | हिंदी, उर्दू, बांग्ला, मराठी, तमिल, तेलुगु, गुजराती, पंजाबी, कन्नड़, मलयालम, हर भाषा में free पुरुष और महिला आवाज़ें | ज़्यादा से ज़्यादा हिंदी, भारतीय आवाज़ें बहुत कम |
| कीमत | जितना इस्तेमाल उतना भुगतान, **₹1.43 प्रति 1,000 characters** (करीब 1 मिनट) से, कोई monthly plan नहीं | Monthly plan, कीमत डॉलर में |
| Licence | Commercial इस्तेमाल शामिल; हर आवाज़ का licence नंबर, जिसे कोई भी जाँच सकता है | Plan पर निर्भर |
| Subtitles | हर आवाज़ के साथ सही लिपि में SRT | अक्सर अलग से करना पड़ता है |
| Script पर काबू | `[रुकें 2]` (ठहराव), `[धीरे]` (धीमे), `[जोश में]`, `[आवाज़: …]` (आवाज़ बदलें) जैसे tags | हर जगह अलग |
| भुगतान | UPI, card, netbanking (₹) या PayPal ($) | सिर्फ़ card, डॉलर में |

<a id="quick-start"></a>

## शुरू कैसे करें

**1. Key बनाइए।** [aichirag.com](https://aichirag.com) पर Google से login कीजिए, **मेरा account → Developers के लिए API** खोलिए और key बनाइए। पहली key के साथ **10,000 characters मुफ़्त** मिलते हैं। Key अपने server पर रखिए, browser या app के code में कभी नहीं।

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. तय कीजिए कि API किस तरह चलाएँगे।**

<details open>
<summary><b>Command line</b> · Node 18+, कुछ install नहीं करना</summary>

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
<summary><b>Python</b> · 3.10+, सिर्फ़ <code>requests</code> चाहिए</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

पूरी किताब को subtitles के साथ chapter-wise MP3 में बदलिए: [`examples/audiobook.py`](examples/audiobook.py)।
</details>

<details>
<summary><b>सीधा HTTP</b> · कोई भी भाषा, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

जवाब में audio का link, SRT, licence नंबर और बचे हुए characters आते हैं। हर field और error की जानकारी: [aichirag.com/developers](https://aichirag.com/developers)।
</details>

<details>
<summary><b>बिना code</b> · browser में</summary>

[Voice Chirag Studio](https://aichirag.com/studio) खोलिए, Google से login कीजिए और हर महीने 30 मिनट की आवाज़ मुफ़्त बनाइए। लंबी script या पूरी किताब Studio के **Chapters** से बनती है।
</details>

<a id="offline-helpers"></a>

## मुफ़्त offline helpers, किसी भी TTS के साथ

TTS आवाज़ें अक्सर `₹1,50,000`, `15/08/2026`, `10:30 बजे`, `GST` या phone नंबर पर अटक जाती हैं। `prepare()` इन्हें ऐसे शब्दों में बदल देता है जिन्हें आवाज़ सही पढ़े: **हिंदी, उर्दू और Indian English** में, लाख और करोड़ के साथ। यह आपके computer पर चलता है, इसमें API key नहीं लगती, और यह किसी भी engine के साथ चलता है। `toSrt()` उसी script और audio की लंबाई से subtitles बना देता है।

```js
import { prepare, toSrt } from 'voice-chirag';
prepare('आज 15/08/2026 को 10:30 बजे ₹1,50,000 का GST भरना है।');
// आज पंद्रह अगस्त दो हज़ार छब्बीस को दस बजकर तीस मिनट एक लाख पचास हज़ार रुपये का जी एस टी भरना है।
```

```bash
npx voice-chirag prep "मीटिंग 9:00 बजे, बजट ₹2.5 लाख" --lang hi
npx voice-chirag srt --file script.txt --duration 63.5 > script.srt
python -m voice_chirag prep --file script.txt --lang ur > ready.txt
```


> इन tools के बनने की कहानी: [How I made TTS read ₹1,50,000 correctly in Hindi, and open-sourced it](https://dev.to/remjackusnetizen/how-i-made-tts-read-150000-correctly-in-hindi-and-open-sourced-it-4l08) (DEV Community, English में)।

**लंबी script या पूरी किताब:** `chunkScript()` उसे ऐसे हिस्सों में बाँटता है जो एक TTS request में आ जाएँ। पहले अध्याय, फिर पैरा, फिर वाक्य पर बाँटता है, बीच वाक्य में कभी नहीं।

```bash
npx voice-chirag chunk --file book.txt --max 4000 --out parts/
```

**हिंदी लिपि से उर्दू लिपि:** `hindiToUrdu()` देवनागरी में लिखी script को उर्दू लिपि में बदलता है, ताकि वही कहानी उर्दू आवाज़ या उर्दू पाठक तक जा सके। यह नियमों पर चलता है, इसलिए छापने से पहले किसी उर्दू जानने वाले से पढ़वा लीजिए।

```bash
npx voice-chirag urdu --file hindi.txt > urdu.txt
```

मराठी, बांग्ला, तमिल और बाक़ी भाषाएँ जोड़ने में आप मदद कर सकते हैं: [CONTRIBUTING.md](CONTRIBUTING.md#add-a-language-to-the-offline-helpers) देखिए।

<a id="what-you-can-build"></a>

## आप क्या बना सकते हैं

- **YouTube और Reels के voiceover**, दर्शक की अपनी भाषा में, upload के लिए तैयार subtitles के साथ।
- **Audiobook और कहानियाँ**, chapter-दर-chapter, narrator और किरदारों की अलग आवाज़ों के साथ।
- **पढ़ाई के lessons और ख़बरों के bulletin**, एक ही script से 10 भारतीय भाषाओं में।
- **WhatsApp bot, IVR और voice apps**, हिंदी, उर्दू या तमिल में छोटे जवाब, हर character का हिसाब।
- **Video automation**, n8n, Make या अपने code से, सिर्फ़ एक HTTP endpoint पर।

<a id="pricing"></a>

## कीमतें

| API credits (एक बार का भुगतान, 12 महीने तक) | भारत | विदेश | प्रति 1,000 characters |
|---|---|---|---|
| 1 लाख characters (करीब 100 मिनट) | ₹199 | $3 | ₹1.99 |
| 6 लाख characters (करीब 600 मिनट) | ₹999 | $14 | ₹1.67 |
| 35 लाख characters (करीब 3,500 मिनट) | ₹4,999 | $69 | ₹1.43 |

Voice Chirag plan के मिनट भी API में इस्तेमाल हो सकते हैं; पहले credits कटते हैं। जो कीमत लिखी है वही पूरी रक़म है, कोई टैक्स अलग से नहीं जुड़ता। ताज़ा कीमतें हमेशा [aichirag.com/developers](https://aichirag.com/developers#credits) पर।

<a id="documentation"></a>

## जानकारी कहाँ मिलेगी

| आपको क्या करना है | यहाँ से शुरू कीजिए |
|---|---|
| हर field, जवाब और error देखना | [API की जानकारी](https://aichirag.com/developers) |
| ठहराव, रफ़्तार, भाव और आवाज़ बदलना | [Tags की guide](https://aichirag.com/help#tags) |
| Licence जाँचना | [aichirag.com/verify](https://aichirag.com/verify) |
| हर feature अपनी भाषा में समझना | [मुफ़्त पुस्तिका, 14 भाषाओं में](https://aichirag.com/pustika) |
| Bug बताना या नया feature माँगना | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [योगदान कैसे दें](CONTRIBUTING.md) |
| Security की कोई कमी बताना | [Security policy](SECURITY.md) |
| क्या बदला, यह देखना | [Changelog](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chirag के साथ कमाइए

- **[Chirag Partners](https://aichirag.com/partners):** हर account को एक referral link मिलता है। उससे आए plans और credits पर commission मिलता है।
- **[Chirag Ambassador](https://aichirag.com/ambassador):** Voice Chirag का प्रचार करने वाले creators को 35% commission मिलता है, और प्रचार के हर जाँचे गए महीने पर Creator plan मुफ़्त।
- **[अपनी आवाज़ से कमाइए](https://aichirag.com/earn):** सहमति के साथ अपनी आवाज़ रिकॉर्ड कीजिए, Community Library में डालिए, और paid users जितना इस्तेमाल करें उतनी कमाई।

Voice Chirag से कोई tutorial या video बनाया है? [यहाँ बताइए](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md), हम उसे इस page पर जोड़ देंगे।

<a id="more"></a>

## AI Chirag के और tools

- **[Trends](https://aichirag.com/trends):** आज भारत YouTube पर क्या देख रहा है, AI video ideas के साथ।
- **[Channel की जाँच](https://aichirag.com/grow):** आपका channel कमाई (monetisation) से कितना दूर है, और आगे क्या करें।
- **[मुफ़्त पुस्तिका](https://aichirag.com/pustika):** हर feature की आसान जानकारी, 14 भाषाओं में।

<a id="team"></a>

## टीम

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag और Voice Chirag बनाने वाली कंपनी</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## Licence और सही इस्तेमाल

यह SDK [MIT licence](LICENSE) में है। आवाज़ें [AI Chirag](https://aichirag.com) की paid service हैं, जिसे Emmanova Digital, India अपनी [शर्तों](https://aichirag.com/terms) के तहत चलाती है। इन शर्तों के तहत बनी आवाज़ का commercial इस्तेमाल किया जा सकता है; free plan की आवाज़ के साथ "Voice: Voice Chirag — aichirag.com" वाली credit line ज़रूरी है।

Voice Chirag से किसी असली इंसान की नकल करना, किसी को धोखा देना या ठगना, और अश्लील, नफ़रत फैलाने वाला या ग़ैरक़ानूनी content बनाना मना है। API को अपने नाम से दोबारा बेचना भी मना है। Voice cloning सिर्फ़ Studio में, बोलकर सहमति देने के बाद होती है, और मशहूर हस्तियों की आवाज़ें blocked हैं। इन नियमों को तोड़ने वाले account बंद कर दिए जाते हैं। सवाल हों तो: contact@emmanovadigital.com
