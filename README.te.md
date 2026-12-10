<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### హిందీ, ఉర్దూ మరియు 12 ఇతర భాషల్లో AI వాయిస్‌ఓవర్‌లు. ఒక API కాల్ నుండి వాణిజ్యపరంగా లైసెన్స్ పొందినవి.

YouTube, రీల్స్, ఆడియోబుక్స్, ఎడ్‌టెక్, వార్తలు మరియు వాయిస్ యాప్‌ల కోసం సహజమైన వాయిస్‌లు. ప్రతి క్లిప్ సబ్‌టైటిల్స్‌తో వస్తుంది మరియు ఎవరైనా ధృవీకరించగల లైసెన్స్‌తో వస్తుంది.

[వెబ్‌సైట్](https://aichirag.com) · [API కీ పొందండి](https://aichirag.com/account#api) · [త్వరిత ప్రారంభం](#quick-start) · [API డాక్స్](https://aichirag.com/developers) · [ధర](#pricing) · [ఉచిత బుక్‌లెట్](https://aichirag.com/pustika/te)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · **తెలుగు** · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>aichirag.comలో Voice Chirag Studio · మీరు API ద్వారా పొందే అదే వాయిస్‌లు</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## మొదట వినండి

ప్రతి నమూనా APIతో రూపొందించబడింది మరియు సవరించబడలేదు. ఉచిత వాయిస్‌లు 1x ఖర్చు అవుతాయి; ప్రీమియం వాయిస్‌లు 3x అక్షరాలను ఉపయోగిస్తాయి.

| భాష | వాయిస్ | స్థాయి | వినండి | `lang` · `voice` |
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

డాక్యుమెంటరీ, వార్తలు, భక్తి, పిల్లలు, సస్పెన్స్, పాడ్‌కాస్ట్ మరియు ప్రకటనల శైలులలో 300 కంటే ఎక్కువ వాయిస్‌లు: `npx voice-chirag voices --lang hi` వాటిని జాబితా చేస్తుంది.

<a id="what-you-can-do"></a>

## మీరు ఏమి చేయవచ్చు

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice library with categories"></a><br><b><a href="https://aichirag.com/studio">300+ వాయిస్‌ల నుండి ఎంచుకోండి</a></b><br>14 భాషల్లో ఉచిత మరియు ప్రీమియం వాయిస్‌లు, శైలి ద్వారా క్రమబద్ధీకరించబడ్డాయి, ప్రతి ఒక్కటి ప్రివ్యూతో.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="Script tags and auto tags"></a><br><b><a href="https://aichirag.com/help#tags">ట్యాగ్‌లతో వాయిస్‌ను డైరెక్ట్ చేయండి</a></b><br>స్క్రిప్ట్‌లో విరామాలు, వేగం, మానసిక స్థితి మరియు వాయిస్ మార్పులు, లేదా మీ పదాలను మార్చకుండా AI ట్యాగ్‌లను జోడించడానికి అనుమతించండి.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="లైసెన్స్ ధ్రువీకరణ పేజీ"></a><br><b><a href="https://aichirag.com/verify">మీ లైసెన్స్ కలిగి ఉన్నారని నిరూపించండి</a></b><br>ప్రతి క్లిప్‌కు లైసెన్స్ ID ఉంటుంది, ఉదాహరణకు <code>ACH-XXXX-XXXX</code>, దీనిని ఎవరైనా, యూట్యూబ్ లేదా క్లయింట్ కూడా తనిఖీ చేయవచ్చు.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API క్రెడిట్ ప్యాక్‌లు"></a><br><b><a href="https://aichirag.com/developers#credits">మీరు ఉపయోగించినదానికి మాత్రమే చెల్లించండి</a></b><br>రూపాయలలో (UPI, కార్డ్, నెట్‌బ్యాంకింగ్) లేదా డాలర్లలో (PayPal) ఒకసారి క్రెడిట్ ప్యాక్‌లు. నెలవారీ ప్లాన్ అవసరం లేదు.</td>
</tr>
</table>

<details>
<summary><b>మరిన్ని స్క్రీన్షాట్‌లు</b>: మొబైల్ స్టూడియో, ఉచిత బుక్‌లెట్, ట్రెండ్‌లు, హోమ్ పేజీ</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio ఒక ఫోన్‌లో"><br><sub>ఫోన్‌లో స్టూడియో</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="ఉచిత AI Chirag బుక్‌లెట్"><br><sub>14 భాషల్లో ఉచిత బుక్‌లెట్, PDFలతో</sub><br><br><img src="assets/trends.jpg" alt="AI వీడియో ఆలోచనలతో నేటి యూట్యూబ్ ట్రెండ్‌లు"><br><sub>AI వీడియో ఆలోచనలతో నేటి యూట్యూబ్ ఇండియా ట్రెండ్‌లు</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Voice Chirag ఎందుకు

| | Voice Chirag API | సాధారణ ప్రపంచ TTS |
|---|---|---|
| భారతీయ భాషలు | హిందీ, ఉర్దూ, బెంగాలీ, మరాఠీ, తమిళం, తెలుగు, గుజరాతీ, పంజాబీ, కన్నడ, మలయాళం, ప్రతి ఒక్కటి ఉచిత పురుష మరియు స్త్రీ స్వరాలతో | ఉత్తమంగా హిందీ, కొన్ని భారతీయ స్వరాలు |
| ధర | **₹1.43 ప్రతి 1,000 అక్షరాలకు** (సుమారు ఒక నిమిషం), నెలవారీ ప్లాన్ లేదు | నెలవారీ ప్లాన్‌లు, డాలర్లలో ధర |
| లైసెన్స్ | వాణిజ్య ఉపయోగం చేర్చబడింది; ప్రతి క్లిప్‌కు ఎవరైనా ధృవీకరించగల లైసెన్స్ ID ఉంటుంది | ప్లాన్‌పై ఆధారపడి ఉంటుంది |
| ఉపశీర్షికలు | ప్రతి క్లిప్‌తో సరైన స్క్రిప్ట్‌లో SRT | సాధారణంగా అదనపు పని |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| చెల్లింపు | UPI, కార్డులు, నెట్‌బ్యాంకింగ్ (₹) లేదా PayPal ($) | డాలర్లలో కార్డులు |

<a id="quick-start"></a>

## త్వరిత ప్రారంభం

**1. కీ పొందండి.** Googleతో [aichirag.com](https://aichirag.com) వద్ద సైన్ ఇన్ చేయండి, **నా ఖాతా → డెవలపర్‌ల API** తెరిచి కీని సృష్టించండి. మీ మొదటి కీ **10,000 ఉచిత అక్షరాలతో** వస్తుంది. కీని మీ సర్వర్‌లో ఉంచండి, బ్రౌజర్ లేదా యాప్ కోడ్‌లో కాదు.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. మీరు దాన్ని ఎలా పిలవాలనుకుంటున్నారో ఎంచుకోండి.**

<details open>
<summary><b>కమాండ్ లైన్</b> · Node 18+, ఇన్‌స్టాల్ చేయడానికి ఏమీ లేదు</summary>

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
<summary><b>Python</b> · 3.10+, <code>requests</code> మాత్రమే అవసరం</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

పూర్తి పుస్తకాన్ని ఉపశీర్షికలతో కూడిన చాప్టర్ MP3లుగా మార్చండి: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>సాధారణ HTTP</b> · ఏదైనా భాష, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

ప్రతిస్పందన ఆడియో URL, SRT, లైసెన్స్ ID మరియు మిగిలిన అక్షరాలను కలిగి ఉంటుంది. ప్రతి ఫీల్డ్ మరియు లోపం: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>కోడ్ లేదు</b> · బ్రౌజర్‌లో</summary>

[Voice Chirag Studio](https://aichirag.com/studio) తెరవండి, Googleతో సైన్ ఇన్ చేయండి మరియు నెలకు 30 నిమిషాల వాయిస్‌ను ఉచితంగా చేయండి. పొడవైన స్క్రిప్ట్‌లు మరియు మొత్తం పుస్తకాలు స్టూడియోలోని **అధ్యాయాల** ద్వారా వెళ్తాయి.
</details>

<a id="what-you-can-build"></a>

## మీరు ఏమి నిర్మించవచ్చు

- వీక్షకుడి స్వంత భాషలో **YouTube మరియు రీల్స్ వాయిస్‌ఓవర్‌లు**, ఉపశీర్షికలతో అప్‌లోడ్ చేయడానికి సిద్ధంగా ఉన్నాయి.
- **ఆడియోబుక్‌లు మరియు కథలు**, ఒక్కో అధ్యాయం చొప్పున, కథకుడు మరియు పాత్రల స్వరాలతో.
- ఒక స్క్రిప్ట్ పైప్‌లైన్ నుండి 10 భారతీయ భాషలలో **ఎడ్‌టెక్ పాఠాలు మరియు వార్తా బుల్లెటిన్‌లు**.
- **వాట్సాప్ బాట్‌లు, IVR మరియు వాయిస్ యాప్‌లు** హిందీ, ఉర్దూ లేదా తమిళంలో చిన్న సమాధానాలతో, అక్షరం చొప్పున బిల్ చేయబడతాయి.
- n8n, Make లేదా మీ స్వంత కోడ్‌లో **వీడియో ఆటోమేషన్**, ఒక HTTP ఎండ్‌పాయింట్‌కు కాల్ చేయడం.

<a id="pricing"></a>

## ధరలు

| API క్రెడిట్‌లు (ఒకసారి, 12 నెలల వరకు చెల్లుబాటు) | భారతదేశం | భారతదేశం వెలుపల | 1,000 అక్షరాలకు |
|---|---|---|---|
| 1 లక్ష అక్షరాలు (సుమారు 100 నిమిషాలు) | ₹199 | $3 | ₹1.99 |
| 6 లక్షల అక్షరాలు (సుమారు 600 నిమిషాలు) | ₹999 | $14 | ₹1.67 |
| 35 లక్షల అక్షరాలు (సుమారు 3,500 నిమిషాలు) | ₹4,999 | $69 | ₹1.43 |

మీరు Voice Chirag ప్లాన్ యొక్క నిమిషాలను కూడా ఉపయోగించవచ్చు; క్రెడిట్‌లు మొదట ఉపయోగించబడతాయి. చూపిన ధర పూర్తి మొత్తం, పన్ను జోడించబడలేదు. ప్రస్తుత ధరలు ఎల్లప్పుడూ [aichirag.com/developers](https://aichirag.com/developers#credits) వద్ద ఉంటాయి.

<a id="documentation"></a>

## డాక్యుమెంటేషన్

| మీరు కోరుకుంటే | ఇక్కడ ప్రారంభించండి |
|---|---|
| ప్రతి ఫీల్డ్, ప్రతిస్పందన మరియు లోపాన్ని చూడండి | [API docs](https://aichirag.com/developers) |
| విరామాలు, వేగం, మానసిక స్థితి మరియు స్వర మార్పులను ఉపయోగించండి | [Script tags guide](https://aichirag.com/help#tags) |
| లైసెన్స్ తనిఖీ చేయండి | [aichirag.com/verify](https://aichirag.com/verify) |
| మీ భాషలో ప్రతి ఫీచర్ గురించి తెలుసుకోండి | [ఉచిత బుక్‌లెట్, 14 భాషలు](https://aichirag.com/pustika/te) |
| బగ్ నివేదించండి లేదా ఫీచర్ కోసం అడగండి | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](CONTRIBUTING.md) |
| భద్రతా సమస్యను నివేదించండి | [Security policy](SECURITY.md) |
| ఏమి మార్చారో చూడండి | [Changelog](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chiragతో సంపాదించండి

- **[Chirag Partners](https://aichirag.com/partners):** ప్రతి ఖాతాకు ఒక రెఫరల్ లింక్ లభిస్తుంది మరియు అది తీసుకువచ్చే ప్లాన్‌లు మరియు క్రెడిట్‌లపై కమీషన్ సంపాదిస్తుంది.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** Voice Chiragను ప్రోత్సహించే సృష్టికర్తలు 35% మరియు ప్రతి ధృవీకరించబడిన ప్రమోషన్ నెలకి ఉచిత క్రియేటర్ ప్లాన్‌ను సంపాదిస్తారు.
- **[మీ గొంతుతో సంపాదించండి](https://aichirag.com/earn):** సమ్మతితో మీ గొంతును రికార్డ్ చేయండి, దానిని Community Libraryలో ప్రచురించండి మరియు చెల్లింపు వినియోగదారులు ఉపయోగించిన ప్రతిసారీ సంపాదించండి.

మీరు Voice Chiragతో ట్యుటోరియల్ లేదా వీడియో చేశారా? [సమస్యను తెరవండి](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) మరియు మేము దానిని ఇక్కడ జోడిస్తాము.

<a id="more"></a>

## AI Chirag నుండి మరిన్ని

- **[ట్రెండ్‌లు](https://aichirag.com/trends):** ఈ రోజు భారతదేశం YouTubeలో ఏమి చూస్తోంది, AI వీడియో ఆలోచనలతో.
- **[ఛానెల్ చెక్](https://aichirag.com/grow):** సలహాలతో మీ ఛానెల్ యొక్క మానిటైజేషన్ దిశగా పురోగతి.
- **[ఉచిత బుక్‌లెట్](https://aichirag.com/pustika/te):** 14 భాషల్లో ప్రతి ఫీచర్ వివరించబడింది.

<a id="team"></a>

## టీమ్

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag మరియు Voice Chirag రూపొందించిన సంస్థ</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## లైసెన్స్ మరియు బాధ్యతాయుతమైన వినియోగం

ఈ SDK [MIT లైసెన్స్](LICENSE) క్రింద ఉంది. వాయిస్‌లు [AI Chirag](https://aichirag.com) యొక్క చెల్లింపు సేవ, ఇది Emmanova Digital, భారతదేశం ద్వారా దాని [నిబంధనల](https://aichirag.com/terms) ప్రకారం నిర్వహించబడుతుంది. ఉత్పత్తి చేయబడిన ఆడియోను ఆ నిబంధనల ప్రకారం వాణిజ్యపరంగా ఉపయోగించవచ్చు; ఉచిత-ప్లాన్ ఆడియోకు "Voice: Voice Chirag — aichirag.com" అనే క్రెడిట్ లైన్ అవసరం.

మీరు నిజమైన వ్యక్తిగా నటించడానికి, ఎవరినైనా మోసం చేయడానికి లేదా మోసగించడానికి, లేదా లైంగిక, ద్వేషపూరిత లేదా చట్టవిరుద్ధమైన కంటెంట్ కోసం Voice Chiragని ఉపయోగించకూడదు మరియు మీ స్వంత పేరుతో APIని తిరిగి అమ్మకూడదు. వాయిస్ క్లోనింగ్ స్టూడియోలో మాత్రమే అందించబడుతుంది, స్పోకెన్ సమ్మతి తనిఖీ తర్వాత, మరియు ప్రసిద్ధ వ్యక్తుల వాయిస్‌లు బ్లాక్ చేయబడతాయి. ఈ నియమాలను ఉల్లంఘించే ఖాతాలు మూసివేయబడతాయి. ప్రశ్నలు: contact@emmanovadigital.com
