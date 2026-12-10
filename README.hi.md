<div align="center">

<img src="assets/banner.png" alt="Voice Chirag API" width="100%">

# Voice Chirag SDK

**एक API call से हिंदी, उर्दू और 12 और भाषाओं में असली लगने वाली, commercial license वाली AI आवाज़।**
भारत में बनी, creators, पढ़ाई, ख़बरों, audiobooks और voice apps के लिए।

[Website](https://aichirag.com) · [API की जानकारी](https://aichirag.com/developers) · [API key बनाएँ](https://aichirag.com/account#api) · [कीमतें](https://aichirag.com/developers#credits) · [मुफ़्त पुस्तिका](https://aichirag.com/pustika)

[English](README.md) · **हिंदी**

</div>

---

## पहले सुनिए

नीचे की हर आवाज़ API से बनी है, बिना किसी editing के। सामान्य आवाज़ें 1x, premium आवाज़ें 3 गुना characters लेती हैं।

| भाषा | आवाज़ | किस्म | सुनें | `lang` · `voice` |
|---|---|---|---|---|
| हिंदी · Hindi | Voice Chirag | सामान्य (1x) | [▶ सुनें](assets/samples/hi-chirag-default.mp3) | `hi` · `chirag-default` |
| हिंदी · Hindi | Roopa, narration | Premium (3x) | [▶ सुनें](assets/samples/hi-roopa_hi_narration.mp3) | `hi` · `roopa_hi_narration` |
| हिंदी · Hindi | Vikram | सामान्य (1x) | [▶ सुनें](assets/samples/hi-hi-IN-Wavenet-B.mp3) | `hi` · `hi-IN-Wavenet-B` |
| اردو · Urdu | Zoya | सामान्य (1x) | [▶ सुनें](assets/samples/ur-ur-IN-Wavenet-A.mp3) | `ur` · `ur-IN-Wavenet-A` |
| English (India) | Priya | सामान्य (1x) | [▶ सुनें](assets/samples/en-en-IN-Wavenet-D.mp3) | `en` · `en-IN-Wavenet-D` |
| বাংলা · Bengali | Moumita | सामान्य (1x) | [▶ सुनें](assets/samples/bn-bn-IN-Wavenet-A.mp3) | `bn` · `bn-IN-Wavenet-A` |
| मराठी · Marathi | Omkar | सामान्य (1x) | [▶ सुनें](assets/samples/mr-mr-IN-Wavenet-B.mp3) | `mr` · `mr-IN-Wavenet-B` |
| தமிழ் · Tamil | Karthik | सामान्य (1x) | [▶ सुनें](assets/samples/ta-ta-IN-Wavenet-B.mp3) | `ta` · `ta-IN-Wavenet-B` |
| తెలుగు · Telugu | Lavanya | सामान्य (1x) | [▶ सुनें](assets/samples/te-te-IN-Standard-A.mp3) | `te` · `te-IN-Standard-A` |
| ગુજરાતી · Gujarati | Hetal | सामान्य (1x) | [▶ सुनें](assets/samples/gu-gu-IN-Wavenet-A.mp3) | `gu` · `gu-IN-Wavenet-A` |
| ਪੰਜਾਬੀ · Punjabi | Manpreet | सामान्य (1x) | [▶ सुनें](assets/samples/pa-pa-IN-Wavenet-D.mp3) | `pa` · `pa-IN-Wavenet-D` |
| ಕನ್ನಡ · Kannada | Kaveri | सामान्य (1x) | [▶ सुनें](assets/samples/kn-kn-IN-Wavenet-A.mp3) | `kn` · `kn-IN-Wavenet-A` |
| മലയാളം · Malayalam | Arun | सामान्य (1x) | [▶ सुनें](assets/samples/ml-ml-IN-Wavenet-B.mp3) | `ml` · `ml-IN-Wavenet-B` |
| العربية · Arabic | Karim | सामान्य (1x) | [▶ सुनें](assets/samples/ar-ar-XA-Wavenet-B.mp3) | `ar` · `ar-XA-Wavenet-B` |
| Español | Lucía | सामान्य (1x) | [▶ सुनें](assets/samples/es-es-ES-Wavenet-F.mp3) | `es` · `es-ES-Wavenet-F` |
| Français | Luca | सामान्य (1x) | [▶ सुनें](assets/samples/fr-fr-FR-Wavenet-G.mp3) | `fr` · `fr-FR-Wavenet-G` |

## क्यों Voice Chirag

- **भारतीय भाषाएँ:** हिंदी, उर्दू, बांग्ला, मराठी, तमिल, तेलुगु, गुजराती, पंजाबी, कन्नड़, मलयालम, हर भाषा में पुरुष और महिला आवाज़ें।
- **कीमत:** जितना इस्तेमाल उतना भुगतान, 1,000 characters (करीब 1 मिनट) के ₹1.43 से। कोई monthly plan ज़रूरी नहीं।
- **License:** हर आवाज़ के साथ commercial license नंबर, जिसे कोई भी aichirag.com/verify पर जाँच सकता है।
- **Subtitles:** हर आवाज़ के साथ सही लिपि में SRT file।
- **Tags:** `[रुकें 2]`, `[धीरे]`, `[जोश में]`, `[आवाज़: …]` से ठहराव, रफ़्तार, भाव और आवाज़ बदलिए।
- **भुगतान:** UPI, card, netbanking (₹) या PayPal ($)।

## शुरू कैसे करें

1. [aichirag.com](https://aichirag.com) पर Google से login कीजिए, **मेरा account → Developers के लिए API** में key बनाइए। पहली key पर **10,000 characters मुफ़्त** मिलते हैं।
2. `export AICHIRAG_KEY=ach_live_...`
3. `npx voice-chirag "नमस्ते दोस्तों!" --lang hi -o hello.mp3`

JavaScript, Python और curl के उदाहरण [English README](README.md#quick-start) में हैं।

## कीमतें

| API credits (एक बार का भुगतान, 12 महीने तक) | भारत | विदेश |
|---|---|---|
| 1 लाख characters (करीब 100 मिनट) | ₹199 | $3 |
| 6 लाख characters (करीब 600 मिनट) | ₹999 | $14 |
| 35 लाख characters (करीब 3,500 मिनट) | ₹4,999 | $69 |

## नियम

Studio वाले [नियम](https://aichirag.com/terms) ही लागू हैं: किसी असली इंसान की नकल, धोखा, अश्लील या ग़ैरक़ानूनी content मना है, और API को अपने नाम से दोबारा बेचना मना है।

यह SDK MIT license में है। आवाज़ें [AI Chirag](https://aichirag.com) की paid service हैं, जिसे Emmanova Digital, India चलाती है।
