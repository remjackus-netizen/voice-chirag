<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### ہندی، اردو اور 12 مزید زبانوں میں AI وائس اوورز۔ کمرشل لائسنس، ایک API کال سے۔

یوٹیوب، ریلز، آڈیو بکس، ایڈ ٹیک، خبریں اور وائس ایپس کے لیے قدرتی آوازیں۔ ہر کلپ سب ٹائٹلز اور ایک لائسنس کے ساتھ آتا ہے جسے کوئی بھی تصدیق کر سکتا ہے۔

[Website](https://aichirag.com) · [Get an API key](https://aichirag.com/account#api) · [Quick start](#quick-start) · [API docs](https://aichirag.com/developers) · [Pricing](#pricing) · [Free booklet](https://aichirag.com/pustika/ur)

[English](README.md) · [हिंदी](README.hi.md) · **اردو** · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio on aichirag.com · the same voices you get through the API</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## پہلے سنیں

ہر نمونہ API کے ساتھ بنایا گیا تھا اور بغیر کسی ترمیم کے چھوڑ دیا گیا ہے۔ مفت آوازیں 1x لاگت میں آتی ہیں؛ پریمیم آوازیں 3x حروف استعمال کرتی ہیں۔

| Language | Voice | Tier | Listen | `lang` · `voice` |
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

300 سے زیادہ آوازیں دستاویزی، خبریں، عقیدتی، بچوں، معطلی، پوڈکاسٹ اور اشتہاروں کے انداز میں: `npx voice-chirag voices --lang hi` انہیں درج کرتی ہے۔

<a id="what-you-can-do"></a>

## آپ کیا کر سکتے ہیں

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="آوازوں کی لائبریری زمروں کے ساتھ"></a><br><b><a href="https://aichirag.com/studio">300+ آوازوں میں سے انتخاب کریں</a></b><br>14 زبانوں میں مفت اور پریمیم آوازیں، انداز کے لحاظ سے ترتیب دی گئی، ہر ایک کے ساتھ پیش نظارہ۔</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="اسکرپٹ ٹیگز اور آٹو ٹیگز"></a><br><b><a href="https://aichirag.com/help#tags">ٹیگز کے ساتھ آواز کو ہدایت کریں</a></b><br>اسکرپٹ کے اندر وقفات، رفتار، مزاج اور آواز میں تبدیلیاں، یا AI کو آپ کے الفاظ کو تبدیل کیے بغیر ٹیگز شامل کرنے دیں۔</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="Licence verification page"></a><br><b><a href="https://aichirag.com/verify">اپنی لائسنس ثابت کریں</a></b><br>ہر کلپ کو ایک لائسنس ID ملتا ہے جیسے <code>ACH-XXXX-XXXX</code> جسے کوئی بھی، بشمول YouTube یا کوئی کلائنٹ، چیک کر سکتا ہے۔</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">صرف وہی استعمال کریں جو آپ استعمال کرتے ہیں</a></b><br>روپے (UPI، کارڈ، نیٹ بینکنگ) یا ڈالر (PayPal) میں ایک بارہ کریڈٹ پیک۔ کسی ماہانہ plan کی ضرورت نہیں ہے۔</td>
</tr>
</table>

<details>
<summary><b>مزید اسکرین شاٹس</b>: موبائل Studio، مفت بکلیٹ، ٹرینڈز، ہوم پیج</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio on a phone"><br><sub>فون پر Studio</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="Free AI Chirag booklet"><br><sub>14 زبانوں میں مفت بکلیٹ، PDFs کے ساتھ</sub><br><br><img src="assets/trends.jpg" alt="Today's YouTube trends with AI video ideas"><br><sub>آج کے YouTube انڈیا ٹرینڈز AI ویڈیو آئیڈیاز کے ساتھ</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Why Voice Chirag

| | Voice Chirag API | Typical global TTS |
|---|---|---|
| Indian languages | ہندی، اردو، بنگالی، مراٹھی، تمل، تلگو، گجراتی، پنجابی، کنڑا، ملیالم، ہر ایک مفت مردانہ اور زنانہ آوازوں کے ساتھ | بہترین ہندی، چند بھارتی آوازیں |
| Price | **₹1.43 per 1,000 characters** (تقریباً ایک منٹ) سے pay as you go، کسی ماہانہ plan کی ضرورت نہیں | ماہانہ plans، ڈالر میں قیمت |
| Licence | کمرشل استعمال شامل ہے؛ ہر کلپ کو ایک لائسنس ID ملتا ہے جسے کوئی بھی verify کر سکتا ہے | plan پر منحصر ہے |
| Subtitles | ہر کلپ کے ساتھ صحیح script میں SRT | عام طور پر اضافی کام |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| ادائیگی | UPI، کارڈز، نیٹ بینکنگ (₹) یا پی پال ($) | ڈالر میں کارڈز |

<a id="quick-start"></a>

## جلدی شروع

**1. ایک key حاصل کریں۔** [aichirag.com](https://aichirag.com) پر Google سے سائن ان کریں، **My account → Developers API** کھولیں اور ایک key بنائیں۔ آپ کی پہلی key کے ساتھ **10,000 مفت حروف** آتے ہیں۔ key کو اپنے سرور پر رکھیں، کبھی بھی براؤزر یا ایپ کوڈ میں نہیں۔

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. انتخاب کریں کہ آپ اسے کس طرح کال کرنا چاہتے ہیں۔**

<details open>
<summary><b>Command line</b> · Node 18+, انسٹال کرنے کے لیے کچھ بھی نہیں</summary>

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
<summary><b>Python</b> · 3.10+, صرف <code>requests</code> کی ضرورت ہے</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

ایک پوری کتاب کو سب ٹائٹلز کے ساتھ چیپٹر MP3s میں تبدیل کریں: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>Plain HTTP</b> · کوئی بھی زبان، n8n، Make، Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

جواب میں آڈیو URL، SRT، لائسنس ID اور باقی حروف شامل ہیں۔ ہر فیلڈ اور غلطی: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>No code</b> · براؤزر میں</summary>

[Voice Chirag Studio](https://aichirag.com/studio) کھولیں، Google سے سائن ان کریں اور ماہانہ 30 منٹ کی آواز مفت میں بنائیں۔ لمبے script اور پوری کتابیں Studio میں **Chapters** کے ذریعے جاتی ہیں۔
</details>

<a id="what-you-can-build"></a>

## آپ کیا بنا سکتے ہیں

- **YouTube اور Reels کے لیے وائس اوور** ناظرین کی اپنی زبان میں، سب ٹائٹلز کے ساتھ جو اپ لوڈ کرنے کے لیے تیار ہیں۔
- **آڈیو بکس اور کہانیاں**، باب کے حساب سے، ایک راوی اور کردار کی آوازوں کے ساتھ۔
- **Edtech lessons and news bulletins** in 10 Indian languages from one script pipeline.
- **WhatsApp bots، IVR اور وائس ایپس** ہندی، اردو یا تمل میں مختصر جوابات کے ساتھ، فی حروف کے حساب سے بلنگ۔
- **ویڈیو آٹومیشن** n8n، Make یا آپ کے اپنے کوڈ میں، ایک HTTP endpoint کو کالنگ۔

<a id="pricing"></a>

## قیمتیں

| API credits (ایک بار، 12 ماہ کے لیے درست) | انڈیا | انڈیا کے باہر | 1,000 حروف کے لیے |
|---|---|---|---|
| 1 لاکھ حروف (تقریباً 100 منٹ) | ₹199 | $3 | ₹1.99 |
| 6 لاکھ حروف (تقریباً 600 منٹ) | ₹999 | $14 | ₹1.67 |
| 35 لاکھ حروف (تقریباً 3,500 منٹ) | ₹4,999 | $69 | ₹1.43 |

You can also use the minutes of a Voice Chirag plan; credits are used first. The price shown is the full amount, with no tax added. Current prices are always at [aichirag.com/developers](https://aichirag.com/developers#credits).

<a id="documentation"></a>

## دستاویزات

| آپ چاہتے ہیں | یہاں سے شروع کریں |
|---|---|
| ہر فیلڈ، جواب اور ایرر دیکھیں | [API docs](https://aichirag.com/developers) |
| وقفے، رفتار، مزاج اور آواز میں تبدیلیاں استعمال کریں | [Script tags guide](https://aichirag.com/help#tags) |
| لائسنس چیک کریں | [aichirag.com/verify](https://aichirag.com/verify) |
| اپنی زبان میں ہر فیچر جانیں | [Free booklet, 14 languages](https://aichirag.com/pustika/ur) |
| بگ رپورٹ کریں یا فیچر کے لیے درخواست کریں | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](CONTRIBUTING.md) |
| سیکورٹی مسئلہ رپورٹ کریں | [Security policy](SECURITY.md) |
| دیکھیں کیا تبدیل ہوا | [Changelog](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chirag سے کمائیں

- **[Chirag Partners](https://aichirag.com/partners):** ہر اکاؤنٹ کو ایک ریفرل لنک ملتا ہے اور وہ plans اور credits پر کمیشن حاصل کرتا ہے جو وہ لاتا ہے۔
- **[Chirag Ambassador](https://aichirag.com/ambassador):** وہ تخلیق کار جو Voice Chirag کو فروغ دیتے ہیں وہ 35% اور ہر تصدیق شدہ پروموشن مہینے کے لیے ایک مفت Creator plan حاصل کرتے ہیں۔
- **[اپنی آواز سے کمائیں](https://aichirag.com/earn):** رضامندی سے اپنی آواز ریکارڈ کریں، اسے Community Library میں شائع کریں اور جب معاوضہ ادا کرنے والے صارفین اسے استعمال کریں تو ہر بار کمائیں۔

کیا آپ نے Voice Chirag کے ساتھ کوئی ٹیوٹوریل یا ویڈیو بنایا ہے؟ [ایک مسئلہ کھولیں](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) اور ہم اسے یہاں شامل کر دیں گے۔

<a id="more"></a>

## AI Chirag سے مزید

- **[Trends](https://aichirag.com/trends):** آج ہندوستان یوٹیوب پر کیا دیکھ رہا ہے، AI ویڈیو آئیڈیاز کے ساتھ۔
- **[Channel check](https://aichirag.com/grow):** monetisation کی طرف آپ کے چینل کی پیشرفت، مشورے کے ساتھ۔
- **[Free booklet](https://aichirag.com/pustika/ur):** ہر فیچر 14 زبانوں میں بیان کردہ۔

<a id="team"></a>

## ٹیم

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag اور Voice Chirag بنانے والی کمپنی</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## لائسنس اور ذمہ دارانہ استعمال

یہ SDK [MIT licensed](LICENSE) ہے۔ آوازیں [AI Chirag](https://aichirag.com) کی ایک معاوضہ سروس ہیں، جو Emmanova Digital، انڈیا کے ذریعے اس کے [terms](https://aichirag.com/terms) کے تحت چلائی جاتی ہیں۔ ان شرائط کے تحت تیار کردہ آڈیو کو تجارتی طور پر استعمال کیا جا سکتا ہے۔ مفت-plan آڈیو کو "Voice: Voice Chirag — aichirag.com" کے کریڈٹ لائن کی ضرورت ہے۔

آپ Voice Chirag کو کسی حقیقی شخص کی نقل کرنے، کسی کو دھوکہ دینے یا فراڈ کرنے، یا جنسی، نفرت انگیز یا غیر قانونی مواد کے لیے استعمال نہیں کر سکتے ہیں، اور نہ ہی آپ اپنے نام سے API کو دوبارہ بیچ سکتے ہیں۔ وائس کلوننگ صرف Studio میں پیش کی جاتی ہے، بولنے کی رضامندی کی جانچ کے بعد، اور معروف عوامی شخصیات کی آوازیں بلاک کر دی جاتی ہیں۔ جو اکاؤنٹس ان قواعد کی خلاف ورزی کرتے ہیں انہیں بند کر دیا جاتا ہے۔ سوالات: contact@emmanovadigital.com
