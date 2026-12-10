<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### हिंदी, उर्दू और 12 अन्य भाषाओंमध्ये AI व्हॉइसओव्हर. व्यावसायिक परवानाकृत, एका API कॉलवरून.

YouTube, रील्स, ऑडिओबुक्स, एडटेक, बातम्या आणि व्हॉइस ॲप्ससाठी नैसर्गिक आवाज. प्रत्येक क्लिप सबटायटल्स आणि लायसन्ससह येते जे कोणीही सत्यापित करू शकते.

[वेबसाइट](https://aichirag.com) · [API की मिळवा](https://aichirag.com/account#api) · [त्वरित सुरुवात](#quick-start) · [API डॉक्स](https://aichirag.com/developers) · [किंमत](#pricing) · [मोफत पुस्तिका](https://aichirag.com/pustika/mr)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · **मराठी** · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio on aichirag.com · API द्वारे तुम्हाला मिळणारे तेच आवाज</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## ते आधी ऐका

प्रत्येक नमुना API वापरून बनवला गेला आहे आणि त्यात कोणताही बदल केलेला नाही. मोफत आवाजाची किंमत 1x आहे; प्रीमियम आवाज 3x वर्ण वापरतात.

| भाषा | आवाज | स्तर | ऐका | `lang` · `voice` |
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

डॉक्युमेंटरी, बातम्या, भक्ती, मुले, सस्पेन्स, पॉडकास्ट आणि जाहिराती शैलींमध्ये 300 पेक्षा जास्त आवाज: `npx voice-chirag voices --lang hi` ते सूचीबद्ध करतात.

<a id="what-you-can-do"></a>

## तुम्ही काय करू शकता

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="व्हॉइस लायब्ररी कॅटेगरीसह"></a><br><b><a href="https://aichirag.com/studio">300+ आवाजांमधून निवडा</a></b><br>14 भाषांमधील विनामूल्य आणि प्रीमियम आवाज, शैलीनुसार क्रमवारी लावलेले, प्रत्येकासोबत पूर्वावलोकन.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="स्क्रिप्ट टॅग आणि ऑटो टॅग"></a><br><b><a href="https://aichirag.com/help#tags">टॅग वापरून आवाजाला मार्गदर्शन करा</a></b><br>स्क्रिप्टमध्ये विराम, गती, मूड आणि आवाजातील बदल, किंवा AI ला तुमचे शब्द न बदलता टॅग जोडू द्या.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="Licence verification page"></a><br><b><a href="https://aichirag.com/verify">तुमच्या परवान्याची पडताळणी करा</a></b><br>प्रत्येक क्लिपला <code>ACH-XXXX-XXXX</code> सारखा परवाना आयडी मिळतो, जो कोणीही, जसे की YouTube किंवा ग्राहक, तपासू शकतो.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">तुम्ही जे वापरता तेवढेच पैसे द्या</a></b><br>रुपयांमध्ये (UPI, कार्ड, नेट बँकिंग) किंवा डॉलरमध्ये (PayPal) एकदाच क्रेडिट पॅक. मासिक योजनेची आवश्यकता नाही.</td>
</tr>
</table>

<details>
<summary><b>अधिक स्क्रीनशॉट</b>: मोबाईल स्टुडिओ, मोफत पुस्तिका, ट्रेंड, होम पेज</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio on a phone"><br><sub>फोनवर स्टुडिओ</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="Free AI Chirag booklet"><br><sub>14 भाषांमध्ये मोफत पुस्तिका, PDF सह</sub><br><br><img src="assets/trends.jpg" alt="Today's YouTube trends with AI video ideas"><br><sub>आजचे YouTube इंडिया ट्रेंड AI व्हिडिओ कल्पनांसह</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Voice Chirag का?

| | Voice Chirag API | सामान्य जागतिक TTS |
|---|---|---|
| भारतीय भाषा | हिंदी, उर्दू, बंगाली, मराठी, तामिळ, तेलुगू, गुजराती, पंजाबी, कन्नड, मल्याळम, प्रत्येकासाठी मोफत पुरुष आणि स्त्री आवाज | बहुतेक हिंदी, काही भारतीय आवाज |
| किंमत | **₹1.43 प्रति 1,000 वर्ण** पासून (सुमारे एक मिनिट), कोणतीही मासिक योजना नाही | मासिक योजना, डॉलरमध्ये किंमत |
| परवाना | व्यावसायिक वापरासाठी समाविष्ट; प्रत्येक क्लिपला परवाना आयडी मिळतो जो कोणीही सत्यापित करू शकतो | योजनेवर अवलंबून |
| उपशीर्षके | प्रत्येक क्लिपमध्ये योग्य स्क्रिप्टमध्ये SRT | सहसा अतिरिक्त काम |
| स्क्रिप्ट नियंत्रण | `[रुकें 2]` (विराम), `[धीरे]` ( हळू), `[जोश में]` (उत्सुक), `[आवाज़: …]` (आवाज बदला) सारखे टॅग | बदलते |
| पेमेंट | UPI, कार्ड्स, नेटबँकिंग (₹) किंवा PayPal ($) | डॉलरमध्ये कार्ड्स |

<a id="quick-start"></a>

## जलद सुरुवात

**1. की (key) मिळवा.** Google ने [aichirag.com](https://aichirag.com) वर साइन इन करा, **माझे खाते → डेव्हलपर्स API** उघडा आणि की तयार करा. तुमची पहिली की **10,000 विनामूल्य वर्ण** (characters) सह येते. की तुमच्या सर्व्हरवर ठेवा, ब्राउझर किंवा ॲप कोडमध्ये नाही.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. तुम्हाला ती कशी कॉल करायची आहे ते निवडा.**

<details open>
<summary><b>कमांड लाइन</b> · Node 18+, स्थापित करण्याची गरज नाही</summary>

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
<summary><b>Python</b> · 3.10+, फक्त <code>requests</code> ची आवश्यकता आहे</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

संपूर्ण पुस्तकला उपशीर्षकांसह (subtitles) अध्याय MP3 मध्ये रूपांतरित करा: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>प्लेन HTTP</b> · कोणतीही भाषा, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

उत्तरामध्ये ऑडिओ URL, SRT, परवाना आयडी (licence id) आणि उर्वरित वर्ण (characters) आहेत. प्रत्येक फील्ड आणि त्रुटी: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>नो कोड</b> · ब्राउझरमध्ये</summary>

[Voice Chirag Studio](https://aichirag.com/studio) उघडा, Google ने साइन इन करा आणि दरमहा 30 मिनिटांचे व्हॉइस (voice) विनामूल्य तयार करा. लांब स्क्रिप्ट्स आणि संपूर्ण पुस्तके स्टुडिओमधील **Chapters** मधून जातात.
</details>

<a id="what-you-can-build"></a>

## तुम्ही काय तयार करू शकता

- **YouTube आणि Reels साठी व्हॉइसओव्हर** दर्शकांच्या स्वतःच्या भाषेत, उपशीर्षकांसह अपलोड करण्यासाठी तयार.
- **ऑडिओबुक आणि कथा**, प्रत्येक प्रकरणानुसार, निवेदन आणि पात्रांच्या आवाजासह.
- **एज्युटेक धडे आणि बातम्या** 10 भारतीय भाषांमध्ये एकाच स्क्रिप्ट पाइपलाइनमधून.
- **व्हॉट्सॲप बॉट, IVR आणि व्हॉइस ॲप्स** हिंदी, उर्दू किंवा तमिळमध्ये लहान उत्तरांसह, प्रति वर्ण शुल्क आकारले जाते.
- **व्हिडिओ ऑटोमेशन** n8n, Make किंवा तुमच्या स्वतःच्या कोडमध्ये, एक HTTP एंडपॉइंट कॉल करून.

<a id="pricing"></a>

## किंमत

| API क्रेडिट्स (एकवेळ, 12 महिन्यांसाठी वैध) | भारत | भारताबाहेर | प्रति 1,000 वर्ण |
|---|---|---|---|
| 1 लाख वर्ण (सुमारे 100 मिनिटे) | ₹199 | $3 | ₹1.99 |
| 6 लाख वर्ण (सुमारे 600 मिनिटे) | ₹999 | $14 | ₹1.67 |
| 35 लाख वर्ण (सुमारे 3,500 मिनिटे) | ₹4,999 | $69 | ₹1.43 |

तुम्ही Voice Chirag योजनेचे मिनिटे देखील वापरू शकता; क्रेडिट्स प्रथम वापरले जातात. दर्शविलेली किंमत पूर्ण रक्कम आहे, ज्यात कोणताही कर जोडलेला नाही. वर्तमान किंमती नेहमी [aichirag.com/developers](https://aichirag.com/developers#credits) येथे उपलब्ध आहेत.

<a id="documentation"></a>

## डॉक्युमेंटेशन

| तुम्हाला पाहिजे | येथून सुरुवात करा |
|---|---|
| प्रत्येक फील्ड, प्रतिसाद आणि त्रुटी पहा | [API डॉक्स](https://aichirag.com/developers) |
| विराम, गती, मूड आणि आवाजातील बदल वापरा | [स्क्रिप्ट टॅग मार्गदर्शक](https://aichirag.com/help#tags) |
| परवाना तपासा | [aichirag.com/verify](https://aichirag.com/verify) |
| तुमच्या भाषेत प्रत्येक वैशिष्ट्य जाणून घ्या | [मोफत पुस्तिका, 14 भाषा](https://aichirag.com/pustika/mr) |
| बग नोंदवा किंवा वैशिष्ट्याची विनंती करा | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](CONTRIBUTING.md) |
| सुरक्षा समस्या नोंदवा | [सुरक्षा धोरण](SECURITY.md) |
| बदल काय झाले ते पहा | [बदलनोंद](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chirag सोबत पैसे कमवा

- **[Chirag Partners](https://aichirag.com/partners):** प्रत्येक खात्याला एक रेफरल लिंक मिळते आणि ते योजनेवर आणि क्रेडिटवर कमिशन मिळवते.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** Voice Chirag चा प्रचार करणारे निर्माते 35% कमवतात आणि प्रत्येक सत्यापित महिन्यासाठी एक विनामूल्य Creator योजना मिळवतात.
- **[तुमच्या आवाजातून पैसे कमवा](https://aichirag.com/earn):** संमतीसह तुमचा आवाज रेकॉर्ड करा, तो Community Library मध्ये प्रकाशित करा आणि जेव्हा पैसे देणारे वापरकर्ते तो वापरतात तेव्हा पैसे कमवा.

तुम्ही Voice Chirag वापरून ट्युटोरियल किंवा व्हिडिओ बनवला आहे का? [इश्यू उघडा](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) आणि आम्ही ते येथे समाविष्ट करू.

<a id="more"></a>

## AI Chirag कडून आणखी

- **[ट्रेंड्स](https://aichirag.com/trends):** आज भारत YouTube वर काय पाहत आहे, AI व्हिडिओ कल्पनांसह.
- **[चॅनेल तपासणी](https://aichirag.com/grow):** मोनेटायझेशनकडे तुमच्या चॅनेलची प्रगती, सल्ल्यासह.
- **[मोफत पुस्तिका](https://aichirag.com/pustika/mr):** प्रत्येक वैशिष्ट्य 14 भाषांमध्ये स्पष्ट केले आहे.

<a id="team"></a>

## टीम

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag आणि Voice Chirag बनवणारी कंपनी</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## परवाना आणि जबाबदार वापर

हे SDK [MIT परवानाकृत](LICENSE) आहे. आवाज [AI Chirag](https://aichirag.com) द्वारे दिली जाणारी सशुल्क सेवा आहे, जी Emmanova Digital, भारत द्वारे तिच्या [अटींनुसार](https://aichirag.com/terms) चालवली जाते. तयार केलेले ऑडिओ त्या अटींनुसार व्यावसायिकरित्या वापरले जाऊ शकते; मोफत-प्लॅन ऑडिओला "आवाज: Voice Chirag — aichirag.com" क्रेडिट लाईन आवश्यक आहे.

तुम्ही Voice Chirag चा वापर वास्तविक व्यक्तीची नक्कल करण्यासाठी, कोणालाही फसवण्यासाठी किंवा लैंगिक, द्वेषपूर्ण किंवा बेकायदेशीर सामग्रीसाठी करू शकत नाही आणि तुम्ही तुमच्या नावाखाली API पुन्हा विकू शकत नाही. व्हॉइस क्लोनिंग केवळ स्टुडिओमध्ये, बोललेल्या संमती तपासणीनंतर दिले जाते आणि प्रसिद्ध व्यक्तींचे आवाज ब्लॉक केले जातात. या नियमांचे उल्लंघन करणारी खाती बंद केली जातात. प्रश्न: contact@emmanovadigital.com
