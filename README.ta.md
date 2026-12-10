<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### இந்தி, உருது மற்றும் இன்னும் 12 மொழிகளில் AI குரல் ஓவர்கள். வணிக உரிமத்துடன், ஒரே API அழைப்பில்.

YouTube, Reels, ஆடியோபுக்குகள், எட்டெக், செய்திகள் மற்றும் குரல் பயன்பாடுகளுக்கான இயற்கையான குரல்கள். ஒவ்வொரு கிளிப்பும் துணைத்தலைப்புகளுடன் வருகிறது மற்றும் யார் வேண்டுமானாலும் சரிபார்க்கக்கூடிய உரிமத்துடன்.

[Website](https://aichirag.com) · [API key-ஐப் பெறுங்கள்](https://aichirag.com/account#api) · [விரைவான தொடக்கம்](#quick-start) · [API ஆவணங்கள்](https://aichirag.com/developers) · [விலை](#pricing) · [இலவச கையேடு](https://aichirag.com/pustika/ta)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · **தமிழ்** · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>aichirag.com இல் Voice Chirag Studio · API மூலம் நீங்கள் பெறும் அதே குரல்கள்</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## முதலில் அதைக் கேளுங்கள்

ஒவ்வொரு மாதிரியும் API மூலம் உருவாக்கப்பட்டது மற்றும் எடிட் செய்யப்படவில்லை. இலவச குரல்களுக்கு 1x செலவாகும்; பிரீமியம் குரல்களுக்கு 3x எழுத்துக்கள் பயன்படுத்தப்படும்.

| மொழி | குரல் | அடுக்கு | கேளுங்கள் | `lang` · `voice` |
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

ஆவணப்படம், செய்திகள், பக்தி, குழந்தைகள், சஸ்பென்ஸ், பாட்காஸ்ட் மற்றும் விளம்பர பாணிகளில் 300க்கும் மேற்பட்ட குரல்கள்: `npx voice-chirag voices --lang hi` அவற்றை பட்டியலிடுகிறது.

<a id="what-you-can-do"></a>

## நீங்கள் என்ன செய்ய முடியும்

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="குரல் நூலகம் வகைகளுடன்"></a><br><b><a href="https://aichirag.com/studio">300+ குரல்களில் இருந்து தேர்வு செய்யவும்</a></b><br>14 மொழிகளில் இலவச மற்றும் பிரீமியம் குரல்கள், பாணியால் வரிசைப்படுத்தப்பட்டுள்ளது, ஒவ்வொன்றும் முன்னோட்டத்துடன்.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="ஸ்கிரிப்ட் குறிச்சொற்கள் மற்றும் தானியங்கி குறிச்சொற்கள்"></a><br><b><a href="https://aichirag.com/help#tags">குறிச்சொற்களுடன் குரலை இயக்குங்கள்</a></b><br>ஸ்கிரிப்டுக்குள் இடைநிறுத்தங்கள், வேகம், மனநிலை மற்றும் குரல் மாற்றங்கள், அல்லது உங்கள் வார்த்தைகளை மாற்றாமல் AI குறிச்சொற்களைச் சேர்க்க அனுமதிக்கவும்.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="Licence verification page"></a><br><b><a href="https://aichirag.com/verify">உரிமத்தை நீங்கள் வைத்திருப்பதை நிரூபிக்கவும்</a></b><br>ஒவ்வொரு கிளிப்பிற்கும் <code>ACH-XXXX-XXXX</code> போன்ற உரிம அடையாள எண் உள்ளது, அதை யூடியூப் அல்லது வாடிக்கையாளர் உட்பட யார் வேண்டுமானாலும் சரிபார்க்கலாம்.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">நீங்கள் பயன்படுத்தியதற்கு மட்டும் பணம் செலுத்துங்கள்</a></b><br>ரூபாயில் (UPI, அட்டை, நெட் பேங்கிங்) அல்லது டாலர்களில் (PayPal) ஒருமுறை கிரெடிட் பேக்குகள். மாதாந்திர திட்டம் தேவையில்லை.</td>
</tr>
</table>

<details>
<summary><b>மேலும் ஸ்கிரீன்ஷாட்கள்</b>: மொபைல் ஸ்டுடியோ, இலவச கையேடு, ட்ரெண்டுகள், முகப்புப் பக்கம்</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio on a phone"><br><sub>மொபைலில் ஸ்டுடியோ</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="Free AI Chirag booklet"><br><sub>14 மொழிகளில் இலவச கையேடு, PDFகளுடன்</sub><br><br><img src="assets/trends.jpg" alt="Today's YouTube trends with AI video ideas"><br><sub>AI வீடியோ யோசனைகளுடன் இன்றைய யூடியூப் இந்தியா ட்ரெண்டுகள்</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## ஏன் Voice Chirag

| | Voice Chirag API | வழக்கமான உலகளாவிய TTS |
|---|---|---|
| இந்திய மொழிகள் | இந்தி, உருது, பெங்காலி, மராத்தி, தமிழ், தெலுங்கு, குஜராத்தி, பஞ்சாபி, கன்னடம், மலையாளம், ஒவ்வொன்றும் இலவச ஆண் மற்றும் பெண் குரல்களுடன் | சிறந்த இந்தி, சில இந்திய குரல்கள் |
| விலை | **₹1.43 ஒரு 1,000 எழுத்துக்களில்** இருந்து நீங்கள் பயன்படுத்தியதற்கு பணம் செலுத்துங்கள் (சுமார் ஒரு நிமிடம்), மாதாந்திர திட்டம் தேவையில்லை | மாதாந்திர திட்டங்கள், டாலர்களில் விலை நிர்ணயிக்கப்பட்டது |
| உரிமம் | வணிக பயன்பாடு சேர்க்கப்பட்டுள்ளது; ஒவ்வொரு கிளிப்பிற்கும் யார் வேண்டுமானாலும் சரிபார்க்கக்கூடிய உரிம அடையாள எண் | திட்டத்தைப் பொறுத்தது |
| வசனங்கள் | ஒவ்வொரு கிளிப்பிலும் சரியான ஸ்கிரிப்டில் SRT | வழக்கமாக கூடுதல் வேலை |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| கட்டணம் | UPI, கார்டுகள், நெட் பேங்கிங் (₹) அல்லது PayPal ($) | டாலர்களில் கார்டுகள் |

<a id="quick-start"></a>

## விரைவான தொடக்கம்

**1. ஒரு சாவியைப் பெறுங்கள்.** Google மூலம் [aichirag.com](https://aichirag.com) இல் உள்நுழையவும், **எனது கணக்கு → டெவலப்பர் API** திறந்து ஒரு சாவியை உருவாக்கவும். உங்கள் முதல் சாவி **10,000 இலவச எழுத்துக்களுடன்** வருகிறது. சாவியை உங்கள் சேவையகத்தில் வைத்திருங்கள், உலாவியில் அல்லது பயன்பாட்டு குறியீட்டில் வைக்க வேண்டாம்.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. நீங்கள் அதை அழைக்க விரும்பும் வழியைத் தேர்ந்தெடுக்கவும்.**

<details open>
<summary><b>கட்டளை வரி</b> · Node 18+, நிறுவ எதுவும் தேவையில்லை</summary>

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
<summary><b>Python</b> · 3.10+, <code>requests</code> மட்டும் தேவை</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

ஒரு முழு புத்தகத்தை வசனங்களுடன் கூடிய அத்தியாய MP3களாக மாற்றவும்: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>சாதாரண HTTP</b> · எந்த மொழியும், n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

பதில் ஆடியோ URL, SRT, உரிம ஐடி மற்றும் மீதமுள்ள எழுத்துக்களைக் கொண்டுள்ளது. ஒவ்வொரு புலம் மற்றும் பிழை: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>குறியீடு இல்லை</b> · உலாவியில்</summary>

[Voice Chirag Studio](https://aichirag.com/studio) திறந்து, Google மூலம் உள்நுழைந்து ஒரு மாதத்திற்கு 30 நிமிட குரலை இலவசமாக உருவாக்கவும். நீண்ட ஸ்கிரிப்ட்கள் மற்றும் முழு புத்தகங்கள் ஸ்டுடியோவில் உள்ள **அத்தியாயங்கள்** மூலம் செல்கின்றன.
</details>

<a id="what-you-can-build"></a>

## நீங்கள் உருவாக்கக்கூடியவை

- **YouTube மற்றும் Reels குரல்வழிகள்** பார்வையாளரின் சொந்த மொழியில், பதிவேற்ற தயாராக உள்ள வசனங்களுடன்.
- **ஆடியோபுக்குகள் மற்றும் கதைகள்**, அத்தியாயம் அத்தியாயமாக, ஒரு கதைசொல்லி மற்றும் கதாபாத்திரங்களின் குரல்களுடன்.
- **எட்டெக் பாடங்கள் மற்றும் செய்தி அறிக்கைகள்** ஒரு ஸ்கிரிப்ட் குழாய் மூலம் 10 இந்திய மொழிகளில்.
- **வாட்ஸ்அப் போட்கள், IVR மற்றும் குரல் பயன்பாடுகள்** ஹிந்தி, உருது அல்லது தமிழ் மொழிகளில் குறுகிய பதில்களுடன், ஒரு எழுத்துக்கு கட்டணம் வசூலிக்கப்படும்.
- **வீடியோ ஆட்டோமேஷன்** n8n, Make அல்லது உங்கள் சொந்த குறியீட்டில், ஒரு HTTP எண்ட்பாயிண்ட்டை அழைத்தல்.

<a id="pricing"></a>

## விலை நிர்ணயம்

| API வரவுகள் (ஒரு முறை, 12 மாதங்களுக்கு செல்லுபடியாகும்) | இந்தியா | இந்தியாவுக்கு வெளியே | 1,000 எழுத்துக்களுக்கு |
|---|---|---|---|
| 1 லட்சம் எழுத்துக்கள் (சுமார் 100 நிமிடங்கள்) | ₹199 | $3 | ₹1.99 |
| 6 லட்சம் எழுத்துக்கள் (சுமார் 600 நிமிடங்கள்) | ₹999 | $14 | ₹1.67 |
| 35 லட்சம் எழுத்துக்கள் (சுமார் 3,500 நிமிடங்கள்) | ₹4,999 | $69 | ₹1.43 |

நீங்கள் Voice Chirag திட்டத்தின் நிமிடங்களையும் பயன்படுத்தலாம்; வரவுகள் முதலில் பயன்படுத்தப்படும். காட்டப்படும் விலை முழுத் தொகையாகும், எந்த வரியும் சேர்க்கப்படவில்லை. தற்போதைய விலைகள் எப்போதும் [aichirag.com/developers](https://aichirag.com/developers#credits) இல் உள்ளன.

<a id="documentation"></a>

## ஆவணங்கள்

| நீங்கள் விரும்புகிறீர்கள் | இங்கே தொடங்கவும் |
|---|---|
| ஒவ்வொரு புலத்தையும், பதிலையும், பிழையையும் பார்க்கவும் | [API ஆவணங்கள்](https://aichirag.com/developers) |
| இடைநிறுத்தங்கள், வேகம், மனநிலை மற்றும் குரல் மாற்றங்களைப் பயன்படுத்தவும் | [ஸ்கிரிப்ட் குறிச்சொற்கள் வழிகாட்டி](https://aichirag.com/help#tags) |
| உரிமத்தை சரிபார்க்கவும் | [aichirag.com/verify](https://aichirag.com/verify) |
| உங்கள் மொழியில் ஒவ்வொரு அம்சத்தையும் கற்றுக்கொள்ளுங்கள் | [இலவச கையேடு, 14 மொழிகள்](https://aichirag.com/pustika/ta) |
| ஒரு பிழையைப் புகாரளிக்கவும் அல்லது ஒரு அம்சத்தைக் கேட்கவும் | [சிக்கல்கள்](https://github.com/remjackus-netizen/voice-chirag/issues) · [பங்களிப்பு](CONTRIBUTING.md) |
| பாதுகாப்பு சிக்கலைப் புகாரளிக்கவும் | [பாதுகாப்புக் கொள்கை](SECURITY.md) |
| என்ன மாறியது என்று பார்க்கவும் | [மாற்றங்கள்](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chirag மூலம் சம்பாதிக்கவும்

- **[Chirag Partners](https://aichirag.com/partners):** ஒவ்வொரு கணக்கிற்கும் ஒரு பரிந்துரை இணைப்பு கிடைக்கிறது மற்றும் அது கொண்டு வரும் திட்டங்கள் மற்றும் வரவுகளுக்கு கமிஷன் பெறுகிறது.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** Voice Chirag ஐ விளம்பரப்படுத்தும் படைப்பாளிகள் 35% மற்றும் ஒவ்வொரு சரிபார்க்கப்பட்ட விளம்பர மாதத்திற்கும் இலவச Creator திட்டத்தைப் பெறுகிறார்கள்.
- **[உங்கள் குரலுடன் சம்பாதிக்கவும்](https://aichirag.com/earn):** சம்மதத்துடன் உங்கள் குரலைப் பதிவுசெய்து, அதை Community Library-இல் வெளியிடவும், பணம் செலுத்தும் பயனர்கள் அதைப் பயன்படுத்தும் ஒவ்வொரு முறையும் சம்பாதிக்கவும்.

Voice Chirag உடன் ஒரு பயிற்சி அல்லது வீடியோ செய்தீர்களா? [ஒரு சிக்கலைத் திறக்கவும்](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) நாங்கள் அதை இங்கே சேர்ப்போம்.

<a id="more"></a>

## AI Chirag-இலிருந்து மேலும்

- **[ட்ரெண்டுகள்](https://aichirag.com/trends):** இன்று இந்தியாவில் யூடியூப்பில் என்ன பார்க்கிறார்கள், AI வீடியோ யோசனைகளுடன்.
- **[சேனல் சரிபார்ப்பு](https://aichirag.com/grow):** பணமாக்குதலை நோக்கி உங்கள் சேனலின் முன்னேற்றம், ஆலோசனைகளுடன்.
- **[இலவச கையேடு](https://aichirag.com/pustika/ta):** 14 மொழிகளில் ஒவ்வொரு அம்சமும் விளக்கப்பட்டுள்ளது.

<a id="team"></a>

## குழு

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag மற்றும் Voice Chirag உருவாக்கிய நிறுவனம்</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## உரிமம் மற்றும் பொறுப்பான பயன்பாடு

இந்த SDK [MIT உரிமம்](LICENSE) பெற்றது. குரல்கள் [AI Chirag](https://aichirag.com) வழங்கும் கட்டண சேவையாகும், இது Emmanova Digital, இந்தியா மூலம் அதன் [நிபந்தனைகளின்](https://aichirag.com/terms) கீழ் இயக்கப்படுகிறது. உருவாக்கப்பட்ட ஆடியோ அந்த விதிமுறைகளின் கீழ் வணிக ரீதியாகப் பயன்படுத்தப்படலாம்; இலவச திட்ட ஆடியோவுக்கு "குரல்: Voice Chirag — aichirag.com" என்ற கடன் வரி தேவை.

ஒரு உண்மையான நபரை பிரதிபலிப்பதற்காக, யாரையும் ஏமாற்றுவதற்காக அல்லது பாலியல், வெறுப்பு அல்லது சட்டவிரோத உள்ளடக்கத்திற்காக Voice Chirag-ஐப் பயன்படுத்தக்கூடாது, மேலும் உங்கள் சொந்த பெயரில் API-ஐ மறுவிற்பனை செய்யக்கூடாது. குரல் குளோனிங் ஸ்டுடியோவில் மட்டுமே வழங்கப்படுகிறது, ஒரு வாய்மொழி ஒப்புதல் சரிபார்ப்புக்குப் பிறகு, நன்கு அறியப்பட்ட பொது நபர்களின் குரல்கள் தடுக்கப்படுகின்றன. இந்த விதிகளை மீறும் கணக்குகள் மூடப்படும். கேள்விகள்: contact@emmanovadigital.com
