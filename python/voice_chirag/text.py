"""Speakable text for any TTS engine, offline, no API key.

prepare(): numbers, money, dates, times, percents, units, phone numbers and English acronyms
           become words a voice reads correctly, in Hindi (hi), Urdu (ur) or Indian English (en).
split_cues() / to_srt() / to_vtt(): subtitle files from a script and the audio's length.
Same rules and test cases as the JavaScript version (js/text.js). MIT licence.
"""
import re
import unicodedata

__all__ = ["prepare", "number_to_words", "digits", "year_to_words", "split_cues", "time_cues", "to_srt", "to_vtt", "chunk_script", "LANGS"]

_W = {
    "hi": dict(
        ones=("शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस "
              "इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस "
              "इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ "
              "इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उनासी अस्सी "
              "इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे").split(),
        hundred="सौ", thousand="हज़ार", lakh="लाख", crore="करोड़", arab="अरब",
        point="दशमलव", percent="प्रतिशत", to="से", and_="और", dot="डॉट", at="एट",
        rupee=("रुपया", "रुपये"), paisa="पैसे", dollar="डॉलर", cent="सेंट", euro="यूरो", pound="पाउंड",
        oclock=lambda h: f"{h} बजे", hm=lambda h, m, mm: f"{h} बजकर {m} मिनट",
        months="जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर".split(),
        letters="ए बी सी डी ई एफ़ जी एच आई जे के एल एम एन ओ पी क्यू आर एस टी यू वी डब्ल्यू एक्स वाई ज़ेड".split(),
        units={"km": "किलोमीटर", "km/h": "किलोमीटर प्रति घंटा", "kmph": "किलोमीटर प्रति घंटा", "kg": "किलो", "cm": "सेंटीमीटर", "mm": "मिलीमीटर",
               "ml": "मिलीलीटर", "mg": "मिलीग्राम", "°C": "डिग्री सेल्सियस", "°F": "डिग्री फ़ारेनहाइट", "MB": "एमबी", "GB": "जीबी", "TB": "टीबी"},
        abbr={"Dr.": "डॉक्टर", "Mr.": "मिस्टर", "Mrs.": "मिसेज़", "Ms.": "मिस", "डॉ.": "डॉक्टर", "प्रो.": "प्रोफ़ेसर", "etc.": "आदि", "vs.": "बनाम", "vs": "बनाम"},
        words={"NASA": "नासा", "ISRO": "इसरो", "SEBI": "सेबी", "NITI": "नीति", "AIIMS": "एम्स", "COVID": "कोविड", "NATO": "नाटो",
               "UNICEF": "यूनिसेफ़", "UNESCO": "यूनेस्को", "OK": "ओके"},
        year_words="सन्|सन|साल|वर्ष",
    ),
    "ur": dict(
        ones=("صفر ایک دو تین چار پانچ چھ سات آٹھ نو دس گیارہ بارہ تیرہ چودہ پندرہ سولہ سترہ اٹھارہ انیس بیس "
              "اکیس بائیس تئیس چوبیس پچیس چھبیس ستائیس اٹھائیس انتیس تیس اکتیس بتیس تینتیس چونتیس پینتیس چھتیس سینتیس اڑتیس انتالیس چالیس "
              "اکتالیس بیالیس تینتالیس چوالیس پینتالیس چھیالیس سینتالیس اڑتالیس انچاس پچاس اکاون باون ترپن چوون پچپن چھپن ستاون اٹھاون انسٹھ ساٹھ "
              "اکسٹھ باسٹھ ترسٹھ چونسٹھ پینسٹھ چھیاسٹھ سڑسٹھ اڑسٹھ انہتر ستر اکہتر بہتر تہتر چوہتر پچھتر چھہتر ستتر اٹھہتر اناسی اسی "
              "اکیاسی بیاسی تراسی چوراسی پچاسی چھیاسی ستاسی اٹھاسی نواسی نوے اکانوے بانوے ترانوے چورانوے پچانوے چھیانوے ستانوے اٹھانوے ننانوے").split(),
        hundred="سو", thousand="ہزار", lakh="لاکھ", crore="کروڑ", arab="ارب",
        point="اعشاریہ", percent="فیصد", to="سے", and_="اور", dot="ڈاٹ", at="ایٹ",
        rupee=("روپیہ", "روپے"), paisa="پیسے", dollar="ڈالر", cent="سینٹ", euro="یورو", pound="پاؤنڈ",
        oclock=lambda h: f"{h} بجے", hm=lambda h, m, mm: f"{h} بج کر {m} منٹ",
        months="جنوری فروری مارچ اپریل مئی جون جولائی اگست ستمبر اکتوبر نومبر دسمبر".split(),
        letters="اے بی سی ڈی ای ایف جی ایچ آئی جے کے ایل ایم این او پی کیو آر ایس ٹی یو وی ڈبلیو ایکس وائی زیڈ".split(),
        units={"km": "کلومیٹر", "km/h": "کلومیٹر فی گھنٹہ", "kmph": "کلومیٹر فی گھنٹہ", "kg": "کلو", "cm": "سینٹی میٹر", "mm": "ملی میٹر",
               "ml": "ملی لیٹر", "mg": "ملی گرام", "°C": "ڈگری سیلسیس", "°F": "ڈگری فارن ہائیٹ", "MB": "ایم بی", "GB": "جی بی", "TB": "ٹی بی"},
        abbr={"Dr.": "ڈاکٹر", "Mr.": "مسٹر", "Mrs.": "مسز", "Ms.": "مس", "ڈاکٹر.": "ڈاکٹر", "etc.": "وغیرہ", "vs.": "بمقابلہ", "vs": "بمقابلہ"},
        words={"NASA": "ناسا", "ISRO": "اسرو", "COVID": "کووڈ", "NATO": "نیٹو", "UNICEF": "یونیسیف", "UNESCO": "یونیسکو", "OK": "اوکے"},
        year_words="سن|سال|سنہ",
    ),
    "en": dict(
        ones="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(),
        tens=["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"],
        hundred="hundred", thousand="thousand", lakh="lakh", crore="crore", arab="arab",
        point="point", percent="percent", to="to", and_="and", dot="dot", at="at",
        rupee=("rupee", "rupees"), paisa="paise", dollar="dollars", cent="cents", euro="euros", pound="pounds",
        oclock=lambda h: f"{h} o'clock", hm=lambda h, m, mm: f"{h} {'oh ' if mm < 10 else ''}{m}",
        months="January February March April May June July August September October November December".split(),
        letters=None,
        units={"km": "kilometres", "km/h": "kilometres per hour", "kmph": "kilometres per hour", "kg": "kilograms", "cm": "centimetres",
               "mm": "millimetres", "ml": "millilitres", "mg": "milligrams", "°C": "degrees Celsius", "°F": "degrees Fahrenheit"},
        abbr={"Dr.": "Doctor", "Mr.": "Mister", "Mrs.": "Missus", "etc.": "etcetera", "vs.": "versus"},
        words={},
        year_words="in|year|since|by",
    ),
}
LANGS = list(_W)
_MAX = 99_99_99_99_999

# A letter or a combining mark (Python's re has no \p{L}; Devanagari and Urdu vowel signs are marks).
_L = r"(?:[^\W\d_]|[̀-ͯऀ-ःऺ-ॏ॑-ॗॢॣً-ٰٟۖ-ۭ])"
_NL_BEFORE = r"(?<![^\W\d_])(?<![ऀ-ःऺ-ॏ॑-ॗॢॣً-ٰٟۖ-ۭ])"
_NL_AFTER = r"(?![^\W\d_])(?![ऀ-ःऺ-ॏ॑-ॗॢॣً-ٰٟۖ-ۭ])"
_EMOJI = re.compile("[\U0001F000-\U0001FAFF☀-➿⬀-⯿⌀-⏿️‍]")
_NUM = r"\d{1,3}(?:,\d{2,3})+|\d+"
_ND = r"(?<![\d.,])"


def _below100(n, w):
    if w.get("tens"):
        return w["ones"][n] if n < 20 else w["tens"][n // 10] + ("-" + w["ones"][n % 10] if n % 10 else "")
    return w["ones"][n]


def _below1000(n, w):
    h, r, out = n // 100, n % 100, []
    if h:
        out += [_below100(h, w), w["hundred"]]
    if r:
        out.append(_below100(r, w))
    return " ".join(out)


def number_to_words(n, lang="hi", system="indian"):
    """Whole number to words. Indian grouping (thousand, lakh, crore, arab); English can use system='international'."""
    w = _W.get(lang, _W["hi"])
    n = int(abs(float(n)))
    if n == 0:
        return w["ones"][0]
    if n > _MAX:
        return digits(str(n), lang)
    if lang == "en" and system == "international":
        scales, parts, i = ["", "thousand", "million", "billion"], [], 0
        while n > 0:
            c = n % 1000
            if c:
                parts.insert(0, _below1000(c, w) + (" " + scales[i] if scales[i] else ""))
            n //= 1000
            i += 1
        return " ".join(parts)
    out = []
    # Indian English has no "arab": 1,00,00,00,000 is "one hundred crore".
    steps = ((10**7, w["crore"]), (10**5, w["lakh"]), (10**3, w["thousand"]))
    if lang != "en":
        steps = ((10**9, w["arab"]),) + steps
    for size, word in steps:
        c = n // size
        if c:
            out += [_below100(c, w) if c < 100 else number_to_words(c, lang), word]
            n %= size
    if n:
        out.append(_below1000(n, w))
    return " ".join(out)


def digits(s, lang="hi"):
    """Digit by digit, for phone numbers, PINs and very long numbers."""
    w = _W.get(lang, _W["hi"])
    return " ".join(w["ones"][int(d)] for d in str(s) if d.isdigit())


def year_to_words(y, lang="hi"):
    """A year the way people say it: 1947 = उन्नीस सौ सैंतालीस, 2026 = दो हज़ार छब्बीस / twenty twenty-six."""
    w = _W.get(lang, _W["hi"])
    y = int(y)
    if lang == "en":
        if 2000 <= y < 2010:
            return number_to_words(y, "en")
        if 1100 <= y < 10000 and y % 100 == 0:
            return _below100(y // 100, w) + " hundred"
        if 1100 <= y < 10000:
            return _below100(y // 100, w) + " " + ("oh " if y % 100 < 10 else "") + _below100(y % 100, w)
        return number_to_words(y, "en")
    if 1100 <= y < 2000:
        return _below100(y // 100, w) + " " + w["hundred"] + (" " + _below100(y % 100, w) if y % 100 else "")
    return number_to_words(y, lang)


def _decimal(int_part, frac, lang, system):
    w = _W[lang]
    head = number_to_words(int(int_part.replace(",", "")), lang, system)
    return f"{head} {w['point']} {digits(frac, lang)}" if frac else head


def _to_ascii(s):
    return "".join(str(unicodedata.digit(c)) if c.isdigit() and not c.isascii() else c for c in s)


def prepare(text, lang="hi", dict=None, date_order="dmy", system="indian", emoji=False, acronyms=True):  # noqa: A002
    """Turn a script into text a TTS voice reads correctly.

    lang: 'hi', 'ur' or 'en'. dict: your own words first, e.g. {"AI Chirag": "एआई चिराग़"}.
    date_order: 'dmy' (Indian, default) or 'mdy'. system: 'indian' or 'international' (English only).
    """
    if lang not in _W:
        raise ValueError(f'prepare: language "{lang}" is not supported yet (hi, ur, en). Contributions welcome.')
    w = _W[lang]

    def N(n):
        return number_to_words(n, lang, system)

    t = _to_ascii(unicodedata.normalize("NFC", str(text)))

    # 1. Your own words first
    for k, v in (dict or {}).items():
        t = re.sub(_NL_BEFORE + re.escape(k) + _NL_AFTER, lambda m, v=v: v, t)

    # 2. Links and emails: read the domain, drop the rest
    t = re.sub(r"https?://(?:www\.)?([\w-]+(?:\.[\w-]+)+)[^\s]*", lambda m: f" {w['dot']} ".join(m.group(1).split(".")), t)
    t = re.sub(r"([\w.+-]+)@([\w-]+(?:\.[\w-]+)+)",
               lambda m: f"{(' ' + w['dot'] + ' ').join(m.group(1).split('.'))} {w['at']} {(' ' + w['dot'] + ' ').join(m.group(2).split('.'))}", t)

    # 3. Emoji and hashtags
    if not emoji:
        t = _EMOJI.sub("", t)
    t = re.sub(r"#(?=[^\W_])", "", t)

    # 4. Dates
    def date(m):
        a, b, y = m.group(1), m.group(2), m.group(3)
        d, mo = (int(b), int(a)) if date_order == "mdy" else (int(a), int(b))
        if mo > 12 and d <= 12:
            d, mo = mo, d
        if not (1 <= mo <= 12 and 1 <= d <= 31):
            return m.group(0)
        year = 2000 + int(y) if len(y) == 2 else int(y)
        if lang == "en":
            return f"{w['months'][mo - 1]} {N(d)}, {year_to_words(year, lang)}"
        return f"{N(d)} {w['months'][mo - 1]} {year_to_words(year, lang)}"
    t = re.sub(_ND + r"(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})(?!\d)", date, t)
    t = re.sub("(" + "|".join(w["months"]) + r"),?\s+(\d{4})(?!\d)", lambda m: f"{m.group(1)} {year_to_words(m.group(2), lang)}", t)
    t = re.sub(_NL_BEFORE + "(" + w["year_words"] + r")\s+(\d{4})(?!\d)", lambda m: f"{m.group(1)} {year_to_words(m.group(2), lang)}", t)

    # 5. Times
    after = {"hi": r"\s?(?:बजे|बज)", "ur": r"\s?بجے", "en": r"\s?o'clock"}[lang]
    t = re.sub(_ND + r"([01]?\d|2[0-3]):([0-5]\d)(?!\d)(?:" + after + ")?",
               lambda m: w["hm"](N(int(m.group(1))), N(int(m.group(2))), int(m.group(2))) if int(m.group(2)) else w["oclock"](N(int(m.group(1)))), t)

    # 6. Phone numbers and digit strings of 10 or more
    t = re.sub(r"(?<![\d,.])\+\d{1,3}[\s-]?\d{4,5}[\s-]?\d{4,6}(?!\d)", lambda m: digits(m.group(0), lang), t)
    t = re.sub(r"(?<![\d,.])\d{10,}(?!\d)(?![.,]\d)", lambda m: digits(m.group(0), lang), t)

    # 7. Money
    def money(amt, cur):
        i, _, f = amt.replace(",", "").partition(".")
        unit = {"$": (w["dollar"],) * 2, "€": (w["euro"],) * 2, "£": (w["pound"],) * 2}.get(cur, w["rupee"])
        small = w["cent"] if cur == "$" else w["paisa"]
        s = f"{N(int(i))} {unit[0 if int(i) == 1 else 1]}"
        if f and int(f.ljust(2, "0")[:2]):
            s += f" {N(int(f.ljust(2, '0')[:2]))} {small}"
        return s
    # ₹2.5 लाख / ₹3 crore: the amount is a count of lakhs, so say "दो दशमलव पाँच लाख रुपये"
    scale = "लाख|करोड़|हज़ार|हजार|अरब|لاکھ|کروڑ|ہزار|ارب|lakhs?|crores?|thousand|million|billion"

    def scaled(m):
        unit = {"$": w["dollar"], "€": w["euro"], "£": w["pound"]}.get(m.group(1), w["rupee"][1])
        return f"{_decimal(m.group(2), m.group(3), lang, system)} {m.group(4)} {unit}"
    t = re.sub(r"(₹|Rs\.?|रु\.|INR|\$|€|£)\s?(" + _NUM + r")(?:\.(\d+))?\s?(" + scale + ")" + _NL_AFTER, scaled, t)
    t = re.sub(r"(₹|Rs\.?|रु\.|INR|\$|€|£)\s?(" + _NUM + r")(?:\.(\d{1,2}))?(?!\d)",
               lambda m: money(m.group(2) + ("." + m.group(3) if m.group(3) else ""), m.group(1)), t)
    t = re.sub(_ND + "(" + _NUM + r")(?:\.(\d{1,2}))?\s?(?:रुपये|रुपए|रु\.)",
               lambda m: money(m.group(1) + ("." + m.group(2) if m.group(2) else ""), "₹"), t)

    # 8. Percent
    t = re.sub(_ND + "(" + _NUM + r")(?:\.(\d+))?\s?%", lambda m: f"{_decimal(m.group(1), m.group(2), lang, system)} {w['percent']}", t)

    # 9. Units
    keys = "|".join(re.escape(k) for k in sorted(w["units"], key=len, reverse=True))
    t = re.sub(_ND + "(" + _NUM + r")(?:\.(\d+))?\s?(" + keys + ")" + _NL_AFTER,
               lambda m: f"{_decimal(m.group(1), m.group(2), lang, system)} {w['units'][m.group(3)]}", t)

    # 10. Ranges
    def rng(m):
        a, b = m.group(1), m.group(2)
        yr = 1100 <= int(a) <= 2100 and 1100 <= int(b) <= 2100

        def f(x):
            return year_to_words(x, lang) if yr else N(int(x))
        return f"{f(a)} {w['to']} {f(b)}"
    t = re.sub(_ND + r"(\d{1,4})\s?[-–]\s?(\d{1,4})(?![\d-])", rng, t)

    # 11. 5G, 4K
    if w["letters"]:
        t = re.sub(r"(?<![\d])" + _NL_BEFORE + r"(\d{1,2})([A-Z])(?![A-Za-z])", lambda m: f"{N(int(m.group(1)))} {w['letters'][ord(m.group(2)) - 65]}", t)

    # 12. Plain numbers
    t = re.sub(_ND + "(" + _NUM + r")(?:\.(\d+))?(?!\d)", lambda m: _decimal(m.group(1), m.group(2), lang, system), t)

    # 13. Abbreviations
    for k, v in w["abbr"].items():
        t = re.sub(_NL_BEFORE + re.escape(k) + ("" if k.endswith(".") else _NL_AFTER), lambda m, v=v: v, t)

    # 14. English acronyms inside Hindi or Urdu
    if w["letters"] and acronyms:
        def acr(m):
            s = m.group(0)
            base = s[:-1] if s.endswith("s") else s
            if base in w["words"]:
                return w["words"][base]
            return " ".join(w["letters"][ord(c) - 65] for c in base)
        t = re.sub(r"(?<![A-Za-z])[A-Z]{2,6}s?(?![A-Za-z])", acr, t)

    # 15. Symbols
    t = re.sub(r"\s&\s", f" {w['and_']} ", t)
    t = re.sub(r"[ \t]{2,}", " ", t)
    return re.sub(r" +([,।۔!?؟.])", r"\1", t).strip()


# ---------------------------------------------------------------- subtitles

_SENT = re.compile(r"(?<=[।॥۔.!?؟])\s+|\n+")


def _wrap(c, max_chars):
    if len(c) <= max_chars:
        return c
    words = c.split(" ")
    best, best_diff = 1, float("inf")
    for i in range(1, len(words)):
        a, b = len(" ".join(words[:i])), len(" ".join(words[i:]))
        diff = 1e6 + abs(a - b) if max(a, b) > max_chars else abs(a - b)
        if diff < best_diff:
            best, best_diff = i, diff
    return " ".join(words[:best]) + "\n" + " ".join(words[best:])


def split_cues(text, max_chars=42, max_lines=2):
    """Split a script into subtitle cues of at most max_lines lines x max_chars characters."""
    cap, cues = max_chars * max_lines, []
    for s in (x.strip() for x in _SENT.split(str(text))):
        if not s:
            continue
        # A long sentence is cut into equal parts, so no cue is left with one stray word.
        parts = -(-len(s) // cap)
        target = len(s) / parts
        cur = ""
        for word in s.split():
            nxt = cur + " " + word if cur else word
            if cur and (len(nxt) > cap or (len(cur) >= target and len(nxt) > target + 4)):
                cues.append(cur)
                cur = word
            else:
                cur = nxt
        if cur:
            cues.append(cur)
    return [_wrap(c, max_chars) for c in cues]


def _spoken(s):
    return sum(1 for c in s if not c.isspace() and not unicodedata.category(c).startswith("P")) or 1


def time_cues(text, duration=None, cps=14, gap=0.12, max_chars=42, max_lines=2):
    """Timed cues: each cue gets time in proportion to its spoken length.
    Give duration (seconds of your audio) or cps (characters per second, default 14)."""
    cues = list(text) if isinstance(text, (list, tuple)) else split_cues(text, max_chars, max_lines)
    lens = [_spoken(c) for c in cues]
    total = sum(lens)
    dur = duration if duration is not None else total / cps
    out, t = [], 0.0
    for i, c in enumerate(cues):
        ln = lens[i] / total * dur
        end = t + ln - (min(gap, ln / 4) if i < len(cues) - 1 else 0)
        out.append({"index": i + 1, "start": round(t, 3), "end": round(end, 3), "text": c})
        t += ln
    return out


def _stamp(s, sep):
    ms = int(s * 1000 + 0.5)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}{sep}{ms % 1000:03d}"


def to_srt(text, **kw):
    """SRT subtitles from a script."""
    return "\n".join(f"{c['index']}\n{_stamp(c['start'], ',')} --> {_stamp(c['end'], ',')}\n{c['text']}\n" for c in time_cues(text, **kw))


def to_vtt(text, **kw):
    """WebVTT subtitles from a script."""
    return "WEBVTT\n\n" + "\n".join(f"{_stamp(c['start'], '.')} --> {_stamp(c['end'], '.')}\n{c['text']}\n" for c in time_cues(text, **kw))


# ---------------------------------------------------------------- long scripts

_HEADING = re.compile(r"^\s*(?:#{1,6}\s+\S.*|(?:अध्याय|भाग|Chapter|CHAPTER|Part|PART|باب|حصہ)\s*[\d०-९۰-۹IVXLCivxlc]+" + _NL_AFTER + r".*)$")


def _hard_split(s, mx):
    out, cur = [], ""
    for w in s.split():
        if len(w) > mx:
            if cur:
                out.append(cur)
            out += [w[i:i + mx] for i in range(0, len(w), mx)]
            cur = ""
            continue
        if cur and len(cur) + 1 + len(w) > mx:
            out.append(cur)
            cur = w
        else:
            cur = cur + " " + w if cur else w
    if cur:
        out.append(cur)
    return out


def _units(body, mx):
    # Units = paragraphs; a paragraph longer than max becomes sentences, a sentence longer than max becomes word runs.
    out = []
    paras = [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip()]
    for pi, para in enumerate(paras):
        if len(para) <= mx:
            pieces = [para]
        else:
            pieces = []
            for x in (x.strip() for x in _SENT.split(para)):
                if x:
                    pieces += [x] if len(x) <= mx else _hard_split(x, mx)
        for k, text in enumerate(pieces):
            out.append((text, "\n\n" if k == 0 and pi > 0 else " "))
    return out


def _pack(us, mx):
    # Fill parts to an even size: the section's length divided into as few parts as max_chars allows.
    total = sum(len(t) + 1 for t, _ in us)
    target = min(mx, -(-total // -(-total // mx)) + 40)
    out, cur = [], ""
    for text, join in us:
        nxt = cur + join + text if cur else text
        if cur and len(nxt) > target:
            out.append(cur)
            cur = text
        else:
            cur = nxt
    if cur:
        out.append(cur)
    return out


def chunk_script(text, max_chars=4000, keep_titles=True):
    """Cut a long script or a whole book into parts a TTS request can take.

    Splits at chapter headings (# Heading, अध्याय 1, Chapter 2, باب 3), then paragraphs, then sentences;
    never inside a sentence unless one sentence alone is longer than max_chars.
    Returns a list of dicts: chapter, title, part, text.
    """
    if max_chars < 50:
        raise ValueError("chunk_script: max_chars must be at least 50")
    sections, cur = [], {"title": None, "lines": []}
    for line in str(text).replace("\r\n", "\n").replace("\r", "\n").split("\n"):
        if len(line.strip()) <= 80 and _HEADING.match(line):  # a heading is one short line
            if cur["title"] or "".join(cur["lines"]).strip():
                sections.append(cur)
            cur = {"title": re.sub(r"^\s*#{1,6}\s+", "", line).strip(), "lines": []}
        else:
            cur["lines"].append(line)
    if cur["title"] or "".join(cur["lines"]).strip():
        sections.append(cur)
    out = []
    for i, s in enumerate(sections):
        body = "\n".join(s["lines"]).strip()
        if keep_titles and s["title"]:
            body = f"{s['title']}\n\n{body}" if body else s["title"]
        if not body:
            continue
        for j, t in enumerate(_pack(_units(body, max_chars), max_chars)):
            out.append({"chapter": i + 1, "title": s["title"], "part": j + 1, "text": t})
    return out
