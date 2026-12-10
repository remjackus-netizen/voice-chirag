<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### હિન્દી, ઉર્દૂ અને અન્ય 12 ભાષાઓમાં AI વોઇસઓવર. વ્યાપારી લાઇસન્સ, એક API કૉલથી.

YouTube, Reels, ઑડિયોબુક્સ, એડટેક, સમાચાર અને વૉઇસ એપ્લિકેશન્સ માટે કુદરતી અવાજો. દરેક ક્લિપ સબટાઇટલ અને લાઇસન્સ સાથે આવે છે જેને કોઈપણ ચકાસી શકે છે.

[વેબસાઇટ](https://aichirag.com) · [API કી મેળવો](https://aichirag.com/account#api) · [ઝડપી શરૂઆત](#quick-start) · [API દસ્તાવેજો](https://aichirag.com/developers) · [કિંમત](#pricing) · [મફત પુસ્તિકા](https://aichirag.com/pustika/gu)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · **ગુજરાતી** · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio on aichirag.com · તમને API દ્વારા મળતા સમાન અવાજો</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## તેને પહેલા સાંભળો

દરેક નમૂનો API સાથે બનાવવામાં આવ્યો હતો અને અસંશોધિત રાખવામાં આવ્યો હતો. મફત અવાજો 1x ખર્ચ થાય છે; પ્રીમિયમ અવાજો 3x અક્ષરોનો ઉપયોગ કરે છે.

| ભાષા | અવાજ | સ્તર | સાંભળો | `lang` · `voice` |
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

દસ્તાવેજી, સમાચાર, ભક્તિ, બાળકો, સસ્પેન્સ, પોડકાસ્ટ અને જાહેરાતો શૈલીમાં 300 થી વધુ અવાજો: `npx voice-chirag voices --lang hi` તેમને સૂચિબદ્ધ કરે છે.

<a id="what-you-can-do"></a>

## તમે શું કરી શકો છો

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="વર્ગો સાથે વૉઇસ લાઇબ્રેરી"></a><br><b><a href="https://aichirag.com/studio">300+ અવાજોમાંથી પસંદ કરો</a></b><br>14 ભાષાઓમાં મફત અને પ્રીમિયમ અવાજો, શૈલી દ્વારા ગોઠવાયેલ, દરેકનું પૂર્વાવલોકન સાથે.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="સ્ક્રિપ્ટ ટૅગ્સ અને ઑટો ટૅગ્સ"></a><br><b><a href="https://aichirag.com/help#tags">ટૅગ્સથી અવાજને દિશામાન કરો</a></b><br>સ્ક્રિપ્ટની અંદર થોભાવો, ગતિ, મૂડ અને અવાજમાં ફેરફાર કરો, અથવા AI ને તમારા શબ્દો બદલ્યા વિના ટૅગ્સ ઉમેવવા દો.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="Licence verification page"></a><br><b><a href="https://aichirag.com/verify">તમારા લાઇસન્સને સાબિત કરો</a></b><br>દરેક ક્લિપને એક લાઇસન્સ ID મળે છે જેમ કે <code>ACH-XXXX-XXXX</code> જેને કોઈપણ, જેમાં YouTube અથવા ક્લાયન્ટનો સમાવેશ થાય છે, ચકાસી શકે છે.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">તમે જેટલું વાપરો તેટલું જ ચૂકવો</a></b><br>રૂપિયામાં (UPI, કાર્ડ, નેટબેંકિંગ) અથવા ડોલરમાં (PayPal) એક વખતની ક્રેડિટ પેક. કોઈ માસિક યોજનાની જરૂર નથી.</td>
</tr>
</table>

<details>
<summary><b>વધુ સ્ક્રીનશોટ</b>: મોબાઇલ સ્ટુડિયો, મફત બુકલેટ, ટ્રેન્ડ્સ, હોમ પેજ</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio on a phone"><br><sub>ફોન પર સ્ટુડિયો</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="Free AI Chirag booklet"><br><sub>14 ભાષાઓમાં મફત બુકલેટ, PDF સાથે</sub><br><br><img src="assets/trends.jpg" alt="Today's YouTube trends with AI video ideas"><br><sub>આજે YouTube India ના ટ્રેન્ડ્સ AI વિડિયો આઇડિયા સાથે</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Voice Chirag શા માટે

| | Voice Chirag API | Typical global TTS |
|---|---|---|
| Indian languages | હિન્દી, ઉર્દૂ, બંગાળી, મરાઠી, તમિલ, તેલુગુ, ગુજરાતી, પંજાબી, કન્નડ, મલયાલમ, દરેક મફત પુરુષ અને સ્ત્રી અવાજો સાથે | શ્રેષ્ઠ હિન્દી, થોડા ભારતીય અવાજો |
| Price | **₹1.43 પ્રતિ 1,000 અક્ષરો** થી ચૂકવણી કરો (લગભગ એક મિનિટ), કોઈ માસિક યોજના નહીં | માસિક યોજનાઓ, ડોલરમાં કિંમત |
| Licence | વ્યાપારી ઉપયોગ શામેલ છે; દરેક ક્લિપને એક લાઇસન્સ ID મળે છે જેને કોઈપણ ચકાસી શકે છે | યોજના પર આધાર રાખે છે |
| Subtitles | દરેક ક્લિપ સાથે યોગ્ય સ્ક્રિપ્ટમાં SRT | સામાન્ય રીતે વધારાનું કામ |
| Script control | Tags such as `[रुकें 2]` (pause), `[धीरे]` (slower), `[जोश में]` (excited), `[आवाज़: …]` (switch voice) | Varies |
| ચુકવણી | UPI, કાર્ડ્સ, નેટબેંકિંગ (₹) અથવા PayPal ($) | ડોલરમાં કાર્ડ્સ |

<a id="quick-start"></a>

## ઝડપી શરૂઆત

**1. કી મેળવો.** Google સાથે [aichirag.com](https://aichirag.com) પર સાઇન ઇન કરો, **મારું એકાઉન્ટ → ડેવલપર્સ API** ખોલો અને કી બનાવો. તમારી પ્રથમ કી **10,000 મફત અક્ષરો** સાથે આવે છે. કીને તમારા સર્વર પર રાખો, બ્રાઉઝર અથવા એપ્લિકેશન કોડમાં ક્યારેય નહીં.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. તમે તેને કેવી રીતે કૉલ કરવા માંગો છો તે પસંદ કરો.**

<details open>
<summary><b>કમાન્ડ લાઇન</b> · Node 18+, ઇન્સ્ટોલ કરવા માટે કંઈ નથી</summary>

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
<summary><b>Python</b> · 3.10+, ફક્ત <code>requests</code> ની જરૂર છે</summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

સબટાઈટલ સાથે આખા પુસ્તકને ચેપ્ટર MP3 માં ફેરવો: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>પ્લેન HTTP</b> · કોઈપણ ભાષા, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

જવાબમાં ઑડિયો URL, SRT, લાઇસન્સ ID અને બાકી રહેલા અક્ષરો છે. દરેક ક્ષેત્ર અને ભૂલ: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>કોડ નહીં</b> · બ્રાઉઝરમાં</summary>

[Voice Chirag Studio](https://aichirag.com/studio) ખોલો, Google સાથે સાઇન ઇન કરો અને દર મહિને 30 મિનિટનો અવાજ મફતમાં બનાવો. લાંબા સ્ક્રિપ્ટો અને આખા પુસ્તકો સ્ટુડિયોમાં **ચેપ્ટર્સ** દ્વારા જાય છે.
</details>

<a id="what-you-can-build"></a>

## તમે શું બનાવી શકો છો

- **YouTube અને Reels માટે વૉઇસઓવર** દર્શકના પોતાના ભાષામાં, ઉપશીર્ષકો અપલોડ કરવા માટે તૈયાર સાથે.
- **ઑડિયોબુક્સ અને વાર્તાઓ**, પ્રકરણો દ્વારા, એક વર્ણનકર્તા અને પાત્ર અવાજો સાથે.
- **એડટેક પાઠ અને સમાચાર બુલેટિન** એક સ્ક્રિપ્ટ પાઇપલાઇનમાંથી 10 ભારતીય ભાષાઓમાં.
- **WhatsApp બૉટ્સ, IVR અને વૉઇસ એપ્લિકેશન્સ** હિન્દી, ઉર્દૂ અથવા તમિલમાં ટૂંકા જવાબો સાથે, અક્ષર દીઠ ચાર્જ.
- **વિડિયો ઓટોમેશન** n8n, Make અથવા તમારા પોતાના કોડમાં, એક HTTP એન્ડપોઇન્ટને કૉલ કરીને.

<a id="pricing"></a>

## કિંમત

| API ક્રેડિટ્સ (એક વખત, 12 મહિના માટે માન્ય) | ભારત | ભારત બહાર | પ્રતિ 1,000 અક્ષરો |
|---|---|---|---|
| 1 લાખ અક્ષરો (લગભગ 100 મિનિટ) | ₹199 | $3 | ₹1.99 |
| 6 લાખ અક્ષરો (લગભગ 600 મિનિટ) | ₹999 | $14 | ₹1.67 |
| 35 લાખ અક્ષરો (લગભગ 3,500 મિનિટ) | ₹4,999 | $69 | ₹1.43 |

તમે Voice Chirag પ્લાનની મિનિટોનો પણ ઉપયોગ કરી શકો છો; ક્રેડિટ્સ પહેલા વપરાય છે. બતાવેલ કિંમત સંપૂર્ણ રકમ છે, જેમાં કોઈ કર ઉમેરવામાં આવ્યો નથી. વર્તમાન કિંમતો હંમેશા [aichirag.com/developers](https://aichirag.com/developers#credits) પર ઉપલબ્ધ છે.

<a id="documentation"></a>

## દસ્તાવેજીકરણ

| તમે ઇચ્છો છો | અહીંથી શરૂ કરો |
|---|---|
| દરેક ફીલ્ડ, જવાબ અને ભૂલ જુઓ | [API દસ્તાવેજો](https://aichirag.com/developers) |
| થોભો, ગતિ, મૂડ અને અવાજમાં ફેરફારનો ઉપયોગ કરો | [સ્ક્રિપ્ટ ટૅગ્સ માર્ગદર્શિકા](https://aichirag.com/help#tags) |
| લાઇસન્સ તપાસો | [aichirag.com/verify](https://aichirag.com/verify) |
| તમારી ભાષામાં દરેક સુવિધા જાણો | [મફત પુસ્તિકા, 14 ભાષાઓ](https://aichirag.com/pustika/gu) |
| બગની જાણ કરો અથવા સુવિધા માટે પૂછો | [મુદ્દાઓ](https://github.com/remjackus-netizen/voice-chirag/issues) · [યોગદાન](CONTRIBUTING.md) |
| સુરક્ષા સમસ્યાની જાણ કરો | [સુરક્ષા નીતિ](SECURITY.md) |
| શું બદલાયું તે જુઓ | [ફેરફાર લોગ](CHANGELOG.md) |

<a id="earn"></a>

## Voice Chirag સાથે કમાણી કરો

- **[Chirag Partners](https://aichirag.com/partners):** દરેક એકાઉન્ટને રેફરલ લિંક મળે છે અને તે લાવે છે તે યોજનાઓ અને ક્રેડિટ્સ પર કમિશન મેળવે છે.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** જે સર્જકો Voice Chirag ને પ્રોત્સાહન આપે છે તેઓને દરેક ચકાસાયેલ પ્રમોશન મહિના માટે 35% અને એક મફત સર્જક યોજના મળે છે.
- **[તમારા અવાજથી કમાણી કરો](https://aichirag.com/earn):** સંમતિથી તમારો અવાજ રેકોર્ડ કરો, તેને Community Library માં પ્રકાશિત કરો અને જ્યારે ચૂકવણી કરનારા વપરાશકર્તાઓ તેનો ઉપયોગ કરે ત્યારે કમાણી કરો.

તમે Voice Chirag સાથે ટ્યુટોરીયલ અથવા વિડિયો બનાવ્યો છે? [ઇશ્યૂ ખોલો](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) અને અમે તેને અહીં ઉમેરીશું.

<a id="more"></a>

## AI Chirag તરફથી વધુ

- **[ટ્રેન્ડ્સ](https://aichirag.com/trends):** ભારત આજે YouTube પર શું જોઈ રહ્યું છે, AI વિડિયો આઇડિયા સાથે.
- **[ચેનલ ચેક](https://aichirag.com/grow):** સલાહ સાથે મોનેટાઇઝેશન તરફ તમારી ચેનલની પ્રગતિ.
- **[મફત બુકલેટ](https://aichirag.com/pustika/gu):** 14 ભાષાઓમાં દરેક સુવિધા સમજાવવામાં આવી છે.

<a id="team"></a>

## ટીમ

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>AI Chirag અને Voice Chirag બનાવનારી કંપની</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## લાયસન્સ અને જવાબદાર ઉપયોગ

આ SDK [MIT લાઇસન્સ](LICENSE) હેઠળ છે. અવાજો [AI Chirag](https://aichirag.com) દ્વારા ચૂકવણીપાત્ર સેવા છે, જે Emmanova Digital, ભારત દ્વારા તેના [શરતો](https://aichirag.com/terms) હેઠળ ચલાવવામાં આવે છે. જનરેટ કરેલા ઑડિયોનો ઉપયોગ તે શરતો હેઠળ વ્યાપારી રીતે કરી શકાય છે; મફત-યોજના ઑડિયોને ક્રેડિટ લાઇન "Voice: Voice Chirag — aichirag.com" ની જરૂર છે.

તમે Voice Chirag નો ઉપયોગ વાસ્તવિક વ્યક્તિનું અનુકરણ કરવા, કોઈને છેતરવા અથવા છેતરપિંડી કરવા, અથવા જાતીય, નફરતપૂર્ણ અથવા ગેરકાયદેસર સામગ્રી માટે કરી શકતા નથી, અને તમે તમારા પોતાના નામ હેઠળ API ને ફરીથી વેચી શકતા નથી. વૉઇસ ક્લોનિંગ ફક્ત સ્ટુડિયોમાં જ ઓફર કરવામાં આવે છે, બોલ્યા પછી સંમતિની તપાસ પછી, અને જાણીતા જાહેર વ્યક્તિઓના અવાજોને અવરોધિત કરવામાં આવે છે. જે એકાઉન્ટ્સ આ નિયમો તોડે છે તે બંધ કરવામાં આવે છે. પ્રશ્નો: contact@emmanovadigital.com
