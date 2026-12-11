"""Hindi (Devanagari) to Urdu (Nastaliq) script, offline. MIT licence. Same rules as js/urdu.js.

Hindi and Urdu are one spoken language in two scripts, so a Hindi script can feed an Urdu voice.
This is a rule-based draft: Urdu spells Arabic and Persian words in ways Devanagari cannot show
(मेहनत = محنت, not میہنت), so a common-word list fixes the usual ones. Have an Urdu reader check
anything that will be published. Urdu to Hindi is not offered: Urdu leaves out short vowels.
"""
import re
import unicodedata

__all__ = ["hindi_to_urdu", "URDU_WORDS"]

_C = {
    "क": "ک", "ख": "کھ", "ग": "گ", "घ": "گھ", "ङ": "ن", "च": "چ", "छ": "چھ", "ज": "ج", "झ": "جھ", "ञ": "ن",
    "ट": "ٹ", "ठ": "ٹھ", "ड": "ڈ", "ढ": "ڈھ", "ण": "ن", "त": "ت", "थ": "تھ", "द": "د", "ध": "دھ", "न": "ن",
    "प": "پ", "फ": "پھ", "ब": "ب", "भ": "بھ", "म": "م", "य": "ی", "र": "ر", "ल": "ل", "व": "و", "श": "ش",
    "ष": "ش", "स": "س", "ह": "ہ", "ळ": "ل",
}
# With a nukta: ज़ ड़ ढ़ फ़ क़ ख़ ग़ य़
_NUKTA = {"ज": "ز", "ड": "ڑ", "ढ": "ڑھ", "फ": "ف", "क": "ق", "ख": "خ", "ग": "غ", "य": "ی", "स": "ث", "र": "ر"}
# Vowel signs after a consonant; "" = a short vowel Urdu does not write
_MATRA = {"ा": "ا", "ि": "", "ी": "ی", "ु": "", "ू": "و", "ृ": "ر", "ॅ": "ی", "ॉ": "ا", "ो": "و", "ौ": "و"}
_DIGIT = "۰۱۲۳۴۵۶۷۸۹"
_PUNCT = {"।": "۔", "॥": "۔", "?": "؟", ",": "،", ";": "؛", "%": "٪"}
_VOWELS = {"अ": ("ا", "ا"), "आ": ("آ", "ا"), "इ": ("ا", "ئ"), "ई": ("ای", "ئی"), "उ": ("ا", "ؤ"), "ऊ": ("او", "ؤ"),
           "ए": ("ای", "ئے"), "ऐ": ("ای", "ئے"), "ओ": ("او", "ؤ"), "औ": ("او", "ؤ"), "ऋ": ("ر", "ر"), "ऑ": ("آ", "ا")}

# Common words whose Urdu spelling the rules cannot guess (mostly Arabic and Persian words).
URDU_WORDS = {
    "कि": "کہ", "यह": "یہ", "वे": "وہ", "उन्होंने": "انہوں نے", "इन्होंने": "انہوں نے", "जिन्होंने": "جنہوں نے",
    "किन्होंने": "کنہوں نے", "वह": "وہ", "ये": "یہ", "वो": "وہ", "गाँव": "گاؤں", "गांव": "گاؤں",
    "पाँव": "پاؤں", "छाँव": "چھاؤں", "मेहनत": "محنت", "फ़ैसला": "فیصلہ", "फ़ैसले": "فیصلے", "फ़ैसलों": "فیصلوں",
    "सही": "صحیح", "शुरू": "شروع", "हक़": "حق", "तरह": "طرح", "मोहब्बत": "محبت", "मुहब्बत": "محبت",
    "साहब": "صاحب", "हाल": "حال", "हालात": "حالات", "सुबह": "صبح", "हमेशा": "ہمیشہ", "ज़रूर": "ضرور",
    "ज़रूरी": "ضروری", "ख़याल": "خیال", "ख़्याल": "خیال", "तरफ़": "طرف", "हिस्सा": "حصہ", "हिस्से": "حصے",
    "क़िस्सा": "قصہ", "क़िस्से": "قصے", "सिर्फ़": "صرف", "ताक़त": "طاقت", "तालीम": "تعلیم", "इल्म": "علم",
    "हफ़्ता": "ہفتہ", "हफ़्ते": "ہفتے", "रास्ता": "راستہ", "ज़्यादा": "زیادہ", "अल्लाह": "اللہ", "शुक्रिया": "شکریہ",
    "मेहरबानी": "مہربانی", "बच्चा": "بچہ", "ज़रिया": "ذریعہ", "ज़रिए": "ذریعے", "इरादा": "ارادہ", "वादा": "وعدہ",
    "मौक़ा": "موقع", "मौका": "موقع", "दफ़ा": "دفعہ", "ताज़ा": "تازہ", "ज़माना": "زمانہ", "ज़माने": "زمانے",
    "अफ़साना": "افسانہ", "दरवाज़ा": "دروازہ", "दरवाज़े": "دروازے", "पेशा": "پیشہ", "नतीजा": "نتیجہ", "नतीजे": "نتیجے",
    "तमाशा": "تماشا", "आइए": "آئیے", "जाइए": "جائیے", "कीजिए": "کیجیے", "दीजिए": "دیجیے", "लीजिए": "لیجیے",
    "चाहिए": "چاہیے", "लिए": "لیے", "दिए": "دیے", "किए": "کیے", "सलाम": "سلام", "आदाब": "آداب",
    "इस्लाम": "اسلام", "साल": "سال", "सवाल": "سوال", "वक़्त": "وقت", "वक्त": "وقت", "ख़त": "خط",
    "सफ़ा": "صفحہ", "सफ़्हा": "صفحہ", "मज़हब": "مذہب", "मुसलमान": "مسلمان", "मस्जिद": "مسجد", "इंसान": "انسان",
    "इंसानियत": "انسانیت", "ज़िक्र": "ذکر", "ज़हन": "ذہن", "ज़ेहन": "ذہن", "असर": "اثر", "मसला": "مسئلہ",
    "मसले": "مسئلے", "सबर": "صبر", "सब्र": "صبر", "तस्वीर": "تصویر", "तसवीर": "تصویر", "इज़्ज़त": "عزت",
    "ईमान": "ایمان", "इंतज़ार": "انتظار", "इंतिज़ार": "انتظار", "मुआफ़": "معاف", "माफ़": "معاف", "माफ़ी": "معافی",
    "नज़र": "نظر", "हज़ार": "ہزار", "ज़ुल्म": "ظلم", "ज़ालिम": "ظالم", "हुक़ूमत": "حکومت", "हुकूमत": "حکومت",
    "सेहत": "صحت", "तबीयत": "طبیعت", "तबियत": "طبیعت", "ख़त्म": "ختم", "हसरत": "حسرت", "अहसास": "احساس",
    "एहसास": "احساس", "तहज़ीब": "تہذیب", "उम्र": "عمر", "उमर": "عمر", "औरत": "عورت", "आदमी": "آدمی",
    "अक़्ल": "عقل", "अक्ल": "عقل", "इलाज": "علاج", "इलाक़ा": "علاقہ", "इलाक़े": "علاقے", "अजीब": "عجیب",
    "आम": "عام", "ख़ास": "خاص", "ख़ुश": "خوش", "ख़ुशी": "خوشی", "ग़म": "غم", "मुहल्ला": "محلہ",
    "मोहल्ला": "محلہ", "मोहल्ले": "محلے", "ज़िंदगी": "زندگی", "नमस्ते": "نمستے", "दुआ": "دعا", "क़ुरान": "قرآن",
    "रमज़ान": "رمضان", "ईद": "عید", "शहर": "شہر", "पहर": "پہر", "बहुत": "بہت", "पहले": "پہلے",
    "पहला": "پہلا", "पहली": "پہلی", "कहना": "کہنا", "कहा": "کہا", "रहना": "رہنا", "रहा": "رہا",
    "रही": "رہی", "रहे": "رہے", "जगह": "جگہ", "वजह": "وجہ", "सलाह": "صلاح", "तनख़्वाह": "تنخواہ",
}
URDU_WORDS = {unicodedata.normalize("NFC", k): v for k, v in URDU_WORDS.items()}

# Hindi joins these, Urdu writes them as two words: उसकी = اس کی, आपसे = آپ سے
_PRONOUNS = ["उस", "इस", "जिस", "किस", "उन", "इन", "जिन", "किन", "आप", "हम", "तुम"]
_POSTS = ["का", "की", "के", "को", "से", "ने", "में", "पर"]


def _word(w, d):
    if w in d:
        return d[w]
    for p in _PRONOUNS:
        if w.startswith(p) and w[len(p):] in _POSTS:
            return _word(p, d) + " " + _word(w[len(p):], d)
    # Future tense: चलेंगे = چلیں گے, होंगी = ہوں گی
    m = re.match(r"^(.+[ेो]ं)(गे|गी|गा)$", w)
    if m:
        return _word(m.group(1), d) + " " + _word(m.group(2), d)
    # English words that start with s + consonant take an alif: स्कूल = اسکول
    if re.match(r"^[सश]्[कटपमल]", w):
        return "ا" + _letters(w)
    # Final -य after a short a or ā: समय = سمے, राय = رائے
    if re.search(r"[क-ह]य$", w) and len(w) > 2:
        return _word(w[:-1], d) + "ے"
    if w.endswith("ाय"):
        return _word(w[:-1], d) + "ئے"
    return _letters(w)


def _letters(w):
    ch, out = list(w), []

    def is_last(i):  # only an anusvara or chandrabindu after position i
        return all(x in "ंँ" for x in ch[i + 1:])
    i = 0
    while i < len(ch):
        c = ch[i]
        nxt = ch[i + 1] if i + 1 < len(ch) else ""
        if c in _C:
            if c == "ज" and nxt == "्" and i + 2 < len(ch) and ch[i + 2] == "ञ":  # ज्ञ = gy
                out.append("گی")
                i += 3
                continue
            if nxt == "़":
                out.append(_NUKTA.get(c, _C[c]))
                i += 2
            else:
                out.append(_C[c])
                i += 1
            continue
        if c in "ेै":
            out.append("ے" if is_last(i) and not any(x in "ंँ" for x in ch[i + 1:]) else "ی")
        elif c in _MATRA:
            if c == "ि" and nxt == "ए":  # लिए-style: िए = یے
                out.append("یے")
                i += 2
                continue
            out.append(_MATRA[c])
        elif c in _VOWELS:
            first = not out
            v = _VOWELS[c][0 if first else 1]
            if first and c in "एऐ" and is_last(i):
                v = "اے"
            if not first and c == "इ" and nxt == "ए":
                out.append("ئیے")
                i += 2
                continue
            if not first and c in "एऐ" and not is_last(i):
                v = "ئی"
            out.append(v)
        elif c in "ंँ":
            out.append("ں" if i == len(ch) - 1 else "ن")
        elif c == "ः":
            out.append("ہ")
        elif c in "़्\u200c\u200d":
            pass
        elif "०" <= c <= "९":
            out.append(_DIGIT[ord(c) - 0x966])
        else:
            out.append(c)
        i += 1
    return "".join(out)


def hindi_to_urdu(text, dict=None, digits="urdu"):  # noqa: A002
    """Hindi (Devanagari) text to Urdu script. Words that are not Devanagari (English, numbers) are left as they are.

    dict: your own spellings first, e.g. {"चिराग़": "چراغ"}. digits: "urdu" (default) or "latin".
    """
    d = _merge(dict)
    t = unicodedata.normalize("NFC", str(text))
    t = re.sub(r"[\u0900-\u0963\u0966-\u096F\u0970-\u097F]+", lambda m: _word(m.group(0), d), t)
    t = re.sub(r"[।॥?,;%]", lambda m: _PUNCT[m.group(0)], t)
    if digits == "latin":
        t = re.sub(r"[۰-۹]", lambda m: str(ord(m.group(0)) - 0x6F0), t)
    return t


def _merge(own):
    d = URDU_WORDS.copy()
    for k, v in (own or {}).items():
        d[unicodedata.normalize("NFC", k)] = v
    return d
