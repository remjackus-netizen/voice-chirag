<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### تعليقات صوتية بالذكاء الاصطناعي باللغة الهندية والأردية و 12 لغة أخرى. مرخصة تجاريًا، من خلال مكالمة API واحدة.

أصوات طبيعية ليوتيوب وريلز والكتب الصوتية والتعليم الإلكتروني والأخبار وتطبيقات الصوت. كل مقطع يأتي مع ترجمات ورخصة يمكن لأي شخص التحقق منها.

[الموقع](https://aichirag.com) · [احصل على مفتاح API](https://aichirag.com/account#api) · [بدء سريع](#quick-start) · [وثائق API](https://aichirag.com/developers) · [الأسعار](#pricing) · [كتيب مجاني](https://aichirag.com/pustika/ar)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · **العربية** · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio على aichirag.com · نفس الأصوات التي تحصل عليها من خلال API</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## استمع إليها أولاً

كل عينة تم إنشاؤها باستخدام API وتركت دون تحرير. الأصوات المجانية تكلف 1x؛ تستخدم الأصوات المميزة 3x الأحرف.

| اللغة | الصوت | المستوى | استمع | `lang` · `voice` |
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

أكثر من 300 صوت في أنماط وثائقية وأخبار وعبادية وأطفال وتشويق وبودكاست وإعلانات: `npx voice-chirag voices --lang hi` تعرضهم.

<a id="what-you-can-do"></a>

## ما يمكنك فعله

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice library with categories"></a><br><b><a href="https://aichirag.com/studio">اختر من بين أكثر من 300 صوت</a></b><br>أصوات مجانية ومتميزة بـ 14 لغة، مرتبة حسب النمط، ولكل منها معاينة.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="Script tags and auto tags"></a><br><b><a href="https://aichirag.com/help#tags">وجّه الصوت بالعلامات</a></b><br>وقفات وسرعة ومزاج وتغييرات في الصوت داخل النص، أو دع الذكاء الاصطناعي يضيف العلامات دون تغيير كلماتك.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="صفحة التحقق من الترخيص"></a><br><b><a href="https://aichirag.com/verify">أثبت أن لديك الترخيص</a></b><br>يحصل كل مقطع على معرف ترخيص مثل <code>ACH-XXXX-XXXX</code> يمكن لأي شخص، بما في ذلك YouTube أو العميل، التحقق منه.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="حزم أرصدة API"></a><br><b><a href="https://aichirag.com/developers#credits">ادفع فقط مقابل ما تستخدمه</a></b><br>حزم أرصدة لمرة واحدة بالروبية (UPI، بطاقة، التحويل المصرفي عبر الإنترنت) أو بالدولار (PayPal). لا حاجة لخطة شهرية.</td>
</tr>
</table>

<details>
<summary><b>المزيد من لقطات الشاشة</b>: Studio للهاتف المحمول، كتيب مجاني، اتجاهات، الصفحة الرئيسية</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio على الهاتف"><br><sub>Studio على الهاتف</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="كتيب AI Chirag المجاني"><br><sub>كتيب مجاني بـ 14 لغة، مع ملفات PDF</sub><br><br><img src="assets/trends.jpg" alt="اتجاهات YouTube اليومية مع أفكار فيديو بالذكاء الاصطناعي"><br><sub>اتجاهات YouTube اليومية في الهند مع أفكار فيديو بالذكاء الاصطناعي</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## لماذا Voice Chirag

| | Voice Chirag API | تحويل النص إلى كلام عالمي نموذجي |
|---|---|---|
| اللغات الهندية | الهندية، الأردية، البنغالية، الماراثية، التاميلية، التيلجو، الغوجاراتية، البنجابية، الكانادا، المالايالامية، كل منها بأصوات ذكورية وأنثوية مجانية | الهندية في أحسن الأحوال، عدد قليل من الأصوات الهندية |
| السعر | ادفع حسب الاستخدام من **₹1.43 لكل 1000 حرف** (حوالي دقيقة واحدة)، لا توجد خطة شهرية | خطط شهرية، بأسعار بالدولار |
| الترخيص | الاستخدام التجاري مشمول؛ يحصل كل مقطع على معرف ترخيص يمكن لأي شخص التحقق منه | يعتمد على الخطة |
| الترجمة | SRT بالخط الصحيح مع كل مقطع | عادةً ما يكون عملًا إضافيًا |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| الدفع | UPI، بطاقات، التحويلات المصرفية (₹) أو PayPal ($) | بطاقات بالدولار |

<a id="quick-start"></a>

## البدء السريع

**1. احصل على مفتاح.** سجّل الدخول في [aichirag.com](https://aichirag.com) باستخدام Google، وافتح **حسابي → واجهة برمجة التطبيقات للمطورين** وقم بإنشاء مفتاح. مفتاحك الأول يأتي مع **10,000 حرف مجاني**. احتفظ بالمفتاح على الخادم الخاص بك، وليس في كود المتصفح أو التطبيق.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. اختر كيف تريد استدعاءه.**

<details open>
<summary><b>سطر الأوامر</b> · Node 18+، لا يوجد شيء لتثبيته</summary>

```bash
npx voice-chirag "नमस्ते दोस्तों! आज की कहानी शुरू करते हैं।" --lang hi -o hello.mp3
npx voice-chirag --file story.txt --lang ur -o story.mp3     # also writes story.srt
npx voice-chirag voices --lang ta
npx voice-chirag usage
```
</details>

<details>
<summary><b>JavaScript / TypeScript</b> · Node، Deno، Bun، Cloudflare Workers</summary>

```js
import { VoiceChirag } from 'voice-chirag';

const vc = new VoiceChirag(); // reads AICHIRAG_KEY
const { clip, audio, srt } = await vc.speak({ text: 'आज का मौसम सुहाना है।', lang: 'hi', voice: 'hi-IN-Wavenet-D' });
console.log(clip.url, clip.id, clip.remainingChars);
```
</details>

<details>
<summary><b>Python</b> · 3.10+، يحتاج فقط إلى <code>requests</code></summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

حوّل كتابًا كاملاً إلى ملفات MP3 للفصول مع ترجمات: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>HTTP عادي</b> · أي لغة، n8n، Make، Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

يحتوي الرد على عنوان URL للصوت، و SRT، ومعرف الترخيص، والأحرف المتبقية. كل حقل وخطأ: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>بدون كود</b> · في المتصفح</summary>

افتح [Voice Chirag Studio](https://aichirag.com/studio)، سجّل الدخول باستخدام Google وقم بإنشاء 30 دقيقة من الصوت شهريًا مجانًا. النصوص الطويلة والكتب الكاملة تمر عبر **الفصول** في الاستوديو.
</details>

<a id="what-you-can-build"></a>

## ما يمكنك بناؤه

- **دبلجة يوتيوب وريلز** بلغة المشاهد، مع ترجمات جاهزة للرفع.
- **الكتب الصوتية والقصص**، فصلًا بفصل، مع راوٍ وأصوات شخصيات.
- **دروس تعليمية ونشرات إخبارية** بـ 10 لغات هندية من خلال مسار برمجي واحد.
- **روبوتات واتساب، ونظام الاستجابة الصوتية التفاعلية (IVR) وتطبيقات صوتية** مع ردود قصيرة باللغة الهندية أو الأردية أو التاميلية، يتم تحصيل الرسوم مقابلها لكل حرف.
- **أتمتة الفيديو** في n8n أو Make أو التعليمات البرمجية الخاصة بك، عن طريق الاتصال بنقطة نهاية HTTP واحدة.

<a id="pricing"></a>

## التسعير

| أرصدة واجهة برمجة التطبيقات (مرة واحدة، صالحة لمدة 12 شهرًا) | الهند | خارج الهند | لكل 1000 حرف |
|---|---|---|---|
| 100,000 حرف (حوالي 100 دقيقة) | ₹199 | $3 | ₹1.99 |
| 600,000 حرف (حوالي 600 دقيقة) | ₹999 | $14 | ₹1.67 |
| 3,500,000 حرف (حوالي 3,500 دقيقة) | ₹4,999 | $69 | ₹1.43 |

يمكنك أيضًا استخدام دقائق خطة Voice Chirag؛ يتم استخدام الأرصدة أولاً. السعر المعروض هو المبلغ الإجمالي، بدون إضافة ضريبة. الأسعار الحالية موجودة دائمًا على [aichirag.com/developers](https://aichirag.com/developers#credits).

<a id="documentation"></a>

## الوثائق

| تريد أن | ابدأ من هنا |
|---|---|
| اطلع على كل حقل، ورد، وخطأ | [وثائق API](https://aichirag.com/developers) |
| استخدم الإيقافات، والإيقاع، والمزاج، وتغييرات الصوت | [دليل علامات البرنامج النصي](https://aichirag.com/help#tags) |
| تحقق من الترخيص | [aichirag.com/verify](https://aichirag.com/verify) |
| تعلم كل ميزة بلغتك | [كتيب مجاني، 14 لغة](https://aichirag.com/pustika/ar) |
| أبلغ عن خطأ أو اطلب ميزة | [المشاكل](https://github.com/remjackus-netizen/voice-chirag/issues) · [المساهمة](CONTRIBUTING.md) |
| أبلغ عن مشكلة أمنية | [سياسة الأمان](SECURITY.md) |
| اطلع على ما تم تغييره | [سجل التغييرات](CHANGELOG.md) |

<a id="earn"></a>

## اربح مع Voice Chirag

- **[Chirag Partners](https://aichirag.com/partners):** كل حساب يحصل على رابط إحالة ويكسب عمولة على الخطط والاعتمادات التي يجلبها.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** يحصل المبدعون الذين يروجون لـ Voice Chirag على 35٪ وخطة مبدع مجانية لكل شهر تحقق يتم فيه الترويج.
- **[اربح بصوتك](https://aichirag.com/earn):** سجل صوتك بموافقة، وانشره في Community Library واربح في كل مرة يستخدمه فيها المستخدمون المدفوعون.

هل قمت بعمل برنامج تعليمي أو مقطع فيديو باستخدام Voice Chirag؟ [افتح مشكلة](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) وسنقوم بإضافته هنا.

<a id="more"></a>

## المزيد من AI Chirag

- **[الاتجاهات](https://aichirag.com/trends):** ما الذي تشاهده الهند على YouTube اليوم، مع أفكار فيديو بالذكاء الاصطناعي.
- **[فحص القناة](https://aichirag.com/grow):** تقدم قناتك نحو تحقيق الدخل، مع النصائح.
- **[كتيب مجاني](https://aichirag.com/pustika/ar):** كل ميزة مشروحة، بـ 14 لغة.

<a id="team"></a>

## الفريق

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>الشركة المطوِّرة لـ AI Chirag و Voice Chirag</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## الترخيص والاستخدام المسؤول

هذا SDK مرخص بموجب [ترخيص MIT](LICENSE). الأصوات هي خدمة مدفوعة من [AI Chirag](https://aichirag.com)، تديرها Emmanova Digital، الهند، وفقًا [لشروطها](https://aichirag.com/terms). يمكن استخدام الصوت الناتج تجاريًا بموجب هذه الشروط؛ الصوت الخاص بالخطة المجانية يحتاج إلى سطر الاعتماد "Voice: Voice Chirag — aichirag.com".

لا يجوز لك استخدام Voice Chirag لانتحال شخصية شخص حقيقي، أو لخداع أو تضليل أي شخص، أو لمحتوى جنسي أو كراهية أو غير قانوني، ولا يجوز لك إعادة بيع واجهة برمجة التطبيقات (API) باسمك الخاص. يتم تقديم الاستنساخ الصوتي فقط في Studio، بعد فحص الموافقة المنطوقة، ويتم حظر أصوات الشخصيات العامة المعروفة. يتم إغلاق الحسابات التي تنتهك هذه القواعد. أسئلة: contact@emmanovadigital.com
