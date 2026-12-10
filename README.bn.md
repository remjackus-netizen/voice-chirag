<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### হিন্দি, উর্দু এবং আরও ১২টি ভাষায় এআই ভয়েসওভার। বাণিজ্যিক লাইসেন্স সহ, একটি এপিআই কলের মাধ্যমে।

ইউটিউব, রিলস, অডিওবুক, এডটেক, সংবাদ এবং ভয়েস অ্যাপের জন্য স্বাভাবিক কণ্ঠস্বর। প্রতিটি ক্লিপ সাবটাইটেল এবং একটি লাইসেন্স সহ আসে যা যে কেউ যাচাই করতে পারে।

[Website](https://aichirag.com) · [Get an API key](https://aichirag.com/account#api) · [Quick start](#quick-start) · [API docs](https://aichirag.com/developers) · [Pricing](#pricing) · [Free booklet](https://aichirag.com/pustika/bn)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · **বাংলা** · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>aichirag.com-এ Voice Chirag Studio · আপনি API-এর মাধ্যমে যে কণ্ঠস্বর পান সেগুলিই এখানে</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## প্রথমে শুনুন

প্রতিটি নমুনা API দিয়ে তৈরি করা হয়েছে এবং অপরিবর্তিত রাখা হয়েছে। বিনামূল্যে কণ্ঠস্বর ১x খরচ হয়; প্রিমিয়াম কণ্ঠস্বর ৩x অক্ষর ব্যবহার করে।

| ভাষা | কণ্ঠ | স্তর | শুনুন | `lang` · `voice` |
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

ডকুমেন্টারি, সংবাদ, ভক্তি, শিশু, সাসপেন্স, পডকাস্ট এবং বিজ্ঞাপনের শৈলীতে ৩০০-এর বেশি কণ্ঠস্বর: `npx voice-chirag voices --lang hi` সেগুলি তালিকাভুক্ত করে।

<a id="what-you-can-do"></a>

## আপনি কী করতে পারেন

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="ক্যাটাগরি সহ ভয়েস লাইব্রেরি"></a><br><b><a href="https://aichirag.com/studio">৩০০+ কণ্ঠস্বর থেকে বেছে নিন</a></b><br>১৪টি ভাষায় বিনামূল্যে এবং প্রিমিয়াম কণ্ঠস্বর, শৈলী অনুসারে সাজানো, প্রতিটিটির একটি পূর্বরূপ রয়েছে।</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="স্ক্রিপ্ট ট্যাগ এবং অটো ট্যাগ"></a><br><b><a href="https://aichirag.com/help#tags">ট্যাগের মাধ্যমে কণ্ঠস্বর পরিচালনা করুন</a></b><br>স্ক্রিপ্টের ভিতরে বিরতি, গতি, মেজাজ এবং কণ্ঠস্বরের পরিবর্তন, অথবা আপনার শব্দ পরিবর্তন না করে এআইকে ট্যাগ যোগ করতে দিন।</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="লাইসেন্স যাচাইকরণ পৃষ্ঠা"></a><br><b><a href="https://aichirag.com/verify">আপনার লাইসেন্স প্রমাণ করুন</a></b><br>প্রতিটি ক্লিপ একটি লাইসেন্স আইডি পায় যেমন <code>ACH-XXXX-XXXX</code> যা যে কেউ, ইউটিউব বা ক্লায়েন্ট সহ, যাচাই করতে পারে।</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API ক্রেডিট প্যাক"></a><br><b><a href="https://aichirag.com/developers#credits">আপনি যা ব্যবহার করেন তার জন্য শুধুমাত্র অর্থ প্রদান করুন</a></b><br>এককালীন ক্রেডিট প্যাক রুপিতে (UPI, কার্ড, নেটব্যাংকিং) অথবা ডলারে (PayPal)। কোনো মাসিক প্ল্যান প্রয়োজন নেই।</td>
</tr>
</table>

<details>
<summary><b>আরও স্ক্রিনশট</b>: মোবাইল স্টুডিও, বিনামূল্যে বুকলেট, ট্রেন্ডস, হোম পেজ</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio একটি ফোনে"> <br><sub>ফোনে স্টুডিও</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="বিনামূল্যে AI Chirag বুকলেট"> <br><sub>14টি ভাষায় বিনামূল্যে বুকলেট, পিডিএফ সহ</sub><br><br><img src="assets/trends.jpg" alt="AI ভিডিও ধারণার সাথে আজকের ইউটিউব ট্রেন্ডস"> <br><sub>AI ভিডিও ধারণার সাথে আজকের ইউটিউব ইন্ডিয়া ট্রেন্ডস</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## কেন Voice Chirag

| | Voice Chirag API | সাধারণ বিশ্বব্যাপী TTS |
|---|---|---|
| ভারতীয় ভাষা | হিন্দি, উর্দু, বাংলা, মারাঠি, তামিল, তেলেগু, গুজরাটি, পাঞ্জাবি, কান্নাডা, মালায়ালাম, প্রত্যেকটিতে বিনামূল্যে পুরুষ এবং মহিলা কণ্ঠ | সেরা হিন্দিতে, কয়েকটি ভারতীয় কণ্ঠ |
| মূল্য | প্রতি 1,000 অক্ষরের জন্য **₹1.43 থেকে শুরু** (প্রায় এক মিনিট), কোনো মাসিক প্ল্যান নেই | মাসিক প্ল্যান, ডলারে মূল্য নির্ধারণ করা হয় |
| লাইসেন্স | বাণিজ্যিক ব্যবহার অন্তর্ভুক্ত; প্রতিটি ক্লিপ একটি লাইসেন্স আইডি পায় যা যে কেউ যাচাই করতে পারে | প্ল্যানের উপর নির্ভর করে |
| সাবটাইটেল | প্রতিটি ক্লিপের সাথে সঠিক স্ক্রিপ্টে SRT | সাধারণত অতিরিক্ত কাজ |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| পেমেন্ট | UPI, কার্ড, নেটব্যাংকিং (₹) অথবা পেপাল ($) | ডলারের কার্ড |

<a id="quick-start"></a>

## দ্রুত শুরু

**১. একটি কী পান।** Google দিয়ে [aichirag.com](https://aichirag.com)-এ সাইন ইন করুন, **My account → Developers API** খুলুন এবং একটি কী তৈরি করুন। আপনার প্রথম কী-এর সাথে **১০,০০০ বিনামূল্যে অক্ষর** আসে। কীটি আপনার সার্ভারে রাখুন, ব্রাউজার বা অ্যাপ কোডে নয়।

```bash
export AICHIRAG_KEY=ach_live_...
```

**২. আপনি কীভাবে কল করতে চান তা নির্বাচন করুন।**

<details open>
<summary><b>কমান্ড লাইন</b> · Node 18+, কিছু ইনস্টল করার দরকার নেই</summary>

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
<summary><b>Python</b> · 3.10+, শুধুমাত্র <code>requests</code> প্রয়োজন</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

একটি সম্পূর্ণ বইকে অধ্যায় MP3-তে সাবটাইটেল সহ রূপান্তর করুন: [`examples/audiobook.py`](examples/audiobook.py)।
</details>

<details>
<summary><b>প্লেইন HTTP</b> · যেকোনো ভাষা, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

উত্তরটিতে অডিও URL, SRT, লাইসেন্স আইডি এবং অবশিষ্ট অক্ষর রয়েছে। প্রতিটি ক্ষেত্র এবং ত্রুটি: [aichirag.com/developers](https://aichirag.com/developers)।
</details>

<details>
<summary><b>কোনো কোড নয়</b> · ব্রাউজারে</summary>

[Voice Chirag Studio](https://aichirag.com/studio) খুলুন, Google দিয়ে সাইন ইন করুন এবং প্রতি মাসে বিনামূল্যে ৩০ মিনিটের ভয়েস তৈরি করুন। দীর্ঘ স্ক্রিপ্ট এবং সম্পূর্ণ বই স্টুডিওতে **Chapters** এর মাধ্যমে যায়।
</details>

<a id="what-you-can-build"></a>

## আপনি কী তৈরি করতে পারেন

- দর্শকদের নিজস্ব ভাষায় **YouTube এবং Reels-এর ভয়েসওভার**, সাবটাইটেল আপলোডের জন্য প্রস্তুত।
- **অডিওবুক এবং গল্প**, অধ্যায় অনুযায়ী, একজন বর্ণনাকারী এবং চরিত্রের কণ্ঠ দিয়ে।
- একটি স্ক্রিপ্ট পাইপলাইন থেকে ১০টি ভারতীয় ভাষায় **এডটেক লেসন এবং নিউজ বুলেটিন**।
- হিন্দি, উর্দু বা তামিল ভাষায় সংক্ষিপ্ত উত্তরের সাথে **হোয়াটসঅ্যাপ বট, আইভিআর এবং ভয়েস অ্যাপ**, প্রতি অক্ষর অনুযায়ী বিল করা হবে।
- n8n, Make অথবা আপনার নিজের কোডে **ভিডিও অটোমেশন**, একটি HTTP এন্ডপয়েন্ট কল করে।

<a id="pricing"></a>

## মূল্য

| API ক্রেডিট (এককালীন, ১২ মাস বৈধ) | ভারত | ভারতের বাইরে | প্রতি ১,০০০ অক্ষর |
|---|---|---|---|
| ১ লক্ষ অক্ষর (প্রায় ১০০ মিনিট) | ₹199 | $3 | ₹1.99 |
| ৬ লক্ষ অক্ষর (প্রায় ৬০০ মিনিট) | ₹999 | $14 | ₹1.67 |
| ৩৫ লক্ষ অক্ষর (প্রায় ৩,৫০০ মিনিট) | ₹4,999 | $69 | ₹1.43 |

আপনি Voice Chirag প্ল্যানের মিনিটও ব্যবহার করতে পারেন; ক্রেডিট প্রথমে ব্যবহৃত হবে। প্রদর্শিত মূল্য হল সম্পূর্ণ পরিমাণ, কোনো কর যোগ করা হয়নি। বর্তমান মূল্য সর্বদা [aichirag.com/developers](https://aichirag.com/developers#credits)-এ পাওয়া যাবে।

<a id="documentation"></a>

## ডকুমেন্টেশন

| আপনি চান | এখান থেকে শুরু করুন |
|---|---|
| প্রতিটি ক্ষেত্র, প্রতিক্রিয়া এবং ত্রুটি দেখুন | [API docs](https://aichirag.com/developers) |
| বিরতি, গতি, মেজাজ এবং কণ্ঠের পরিবর্তন ব্যবহার করুন | [Script tags guide](https://aichirag.com/help#tags) |
| লাইসেন্স যাচাই করুন | [aichirag.com/verify](https://aichirag.com/verify) |
| আপনার ভাষায় প্রতিটি বৈশিষ্ট্য শিখুন | [বিনামূল্যে পুস্তিকা, ১৪টি ভাষা](https://aichirag.com/pustika/bn) |
| বাগ রিপোর্ট করুন অথবা ফিচারের জন্য অনুরোধ করুন | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](CONTRIBUTING.md) |
| নিরাপত্তা সমস্যা রিপোর্ট করুন | [Security policy](SECURITY.md) |
| পরিবর্তনগুলি দেখুন | [Changelog](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chirag এর সাথে আয় করুন

- **[Chirag Partners](https://aichirag.com/partners):** প্রতিটি অ্যাকাউন্টের জন্য একটি রেফারেল লিঙ্ক থাকে এবং এটি যে প্ল্যান ও ক্রেডিট নিয়ে আসে তার উপর কমিশন অর্জন করে।
- **[Chirag Ambassador](https://aichirag.com/ambassador):** যারা Voice Chirag প্রচার করেন তারা প্রতিটি যাচাইকৃত প্রচারণার মাসের জন্য ৩৫% এবং একটি বিনামূল্যে ক্রিয়েটর প্ল্যান অর্জন করেন।
- **[আপনার কণ্ঠ থেকে আয় করুন](https://aichirag.com/earn):** সম্মতি নিয়ে আপনার কণ্ঠ রেকর্ড করুন, Community Library-তে প্রকাশ করুন এবং যখন পেইড ব্যবহারকারীরা এটি ব্যবহার করবে তখন আয় করুন।

আপনি কি Voice Chirag-এর টিউটোরিয়াল বা ভিডিও তৈরি করেছেন? [একটি ইস্যু খুলুন](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) এবং আমরা এটিকে এখানে যুক্ত করব।

<a id="more"></a>

## AI Chirag থেকে আরও

- **[ট্রেন্ডস](https://aichirag.com/trends):** আজ ভারতে ইউটিউবে কী দেখা হচ্ছে, AI ভিডিও আইডিয়া সহ।
- **[চ্যানেল চেক](https://aichirag.com/grow):** পরামর্শ সহ, নগদীকরণের দিকে আপনার চ্যানেলের অগ্রগতি।
- **[বিনামূল্যে বুকলেট](https://aichirag.com/pustika/bn):** ১৪টি ভাষায় প্রতিটি বৈশিষ্ট্য ব্যাখ্যা করা হয়েছে।

<a id="team"></a>

## টিম

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag ও Voice Chirag-এর নির্মাতা</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## লাইসেন্স এবং দায়িত্বশীল ব্যবহার

এই SDK [MIT লাইসেন্সকৃত](LICENSE)। ভয়েসগুলি [AI Chirag](https://aichirag.com) এর একটি পেইড পরিষেবা, যা Emmanova Digital, ভারত দ্বারা পরিচালিত, এর [শর্তাবলী](https://aichirag.com/terms) এর অধীনে। সেই শর্তাবলীর অধীনে তৈরি অডিও বাণিজ্যিকভাবে ব্যবহার করা যেতে পারে; বিনামূল্যে প্ল্যানের অডিওর জন্য "Voice: Voice Chirag — aichirag.com" ক্রেডিট লাইন প্রয়োজন।

আপনি Voice Chirag ব্যবহার করে কোনও বাস্তব ব্যক্তির ছদ্মবেশ ধারণ করতে পারবেন না, কাউকে প্রতারিত বা ঠকাতে পারবেন না, অথবা যৌন, বিদ্বেষপূর্ণ বা অবৈধ সামগ্রীর জন্য ব্যবহার করতে পারবেন না, এবং আপনি নিজের নামে API পুনরায় বিক্রি করতে পারবেন না। ভয়েস ক্লোনিং শুধুমাত্র Studio-তে দেওয়া হয়, একটি কথ্য সম্মতির চেকের পরে, এবং সুপরিচিত পাবলিক ব্যক্তিত্বদের কণ্ঠস্বর ব্লক করা হয়। যে অ্যাকাউন্টগুলি এই নিয়মগুলি ভঙ্গ করে সেগুলি বন্ধ করে দেওয়া হয়। প্রশ্ন: contact@emmanovadigital.com
