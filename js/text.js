// Speakable text for any TTS engine, offline, no API key.
// prepare(): numbers, money, dates, times, percents, units, phone numbers and English acronyms
//            become words a voice reads correctly, in Hindi (hi), Urdu (ur) or Indian English (en).
// splitCues() / toSrt() / toVtt(): subtitle files from a script and the audio's length.
// Same rules and test cases as the Python version (voice_chirag/text.py). MIT licence.

const W = {
  hi: {
    ones: ('शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस ' +
      'इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस ' +
      'इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ ' +
      'इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उनासी अस्सी ' +
      'इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे').split(' '),
    hundred: 'सौ', thousand: 'हज़ार', lakh: 'लाख', crore: 'करोड़', arab: 'अरब',
    point: 'दशमलव', percent: 'प्रतिशत', to: 'से', and: 'और', dot: 'डॉट', at: 'एट', degree: 'डिग्री',
    rupee: ['रुपया', 'रुपये'], paisa: 'पैसे', dollar: 'डॉलर', cent: 'सेंट', euro: 'यूरो', pound: 'पाउंड',
    oclock: (h) => `${h} बजे`, hm: (h, m) => `${h} बजकर ${m} मिनट`,
    months: 'जनवरी फ़रवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'.split(' '),
    letters: 'ए बी सी डी ई एफ़ जी एच आई जे के एल एम एन ओ पी क्यू आर एस टी यू वी डब्ल्यू एक्स वाई ज़ेड'.split(' '),
    units: { km: 'किलोमीटर', 'km/h': 'किलोमीटर प्रति घंटा', kmph: 'किलोमीटर प्रति घंटा', kg: 'किलो', cm: 'सेंटीमीटर', mm: 'मिलीमीटर', ml: 'मिलीलीटर', mg: 'मिलीग्राम', '°C': 'डिग्री सेल्सियस', '°F': 'डिग्री फ़ारेनहाइट', MB: 'एमबी', GB: 'जीबी', TB: 'टीबी' },
    abbr: { 'Dr.': 'डॉक्टर', 'Mr.': 'मिस्टर', 'Mrs.': 'मिसेज़', 'Ms.': 'मिस', 'डॉ.': 'डॉक्टर', 'प्रो.': 'प्रोफ़ेसर', 'etc.': 'आदि', 'vs.': 'बनाम', 'vs': 'बनाम' },
    words: { NASA: 'नासा', ISRO: 'इसरो', SEBI: 'सेबी', NITI: 'नीति', AIIMS: 'एम्स', COVID: 'कोविड', NATO: 'नाटो', UNICEF: 'यूनिसेफ़', UNESCO: 'यूनेस्को', OK: 'ओके' },
  },
  ur: {
    ones: ('صفر ایک دو تین چار پانچ چھ سات آٹھ نو دس گیارہ بارہ تیرہ چودہ پندرہ سولہ سترہ اٹھارہ انیس بیس ' +
      'اکیس بائیس تئیس چوبیس پچیس چھبیس ستائیس اٹھائیس انتیس تیس اکتیس بتیس تینتیس چونتیس پینتیس چھتیس سینتیس اڑتیس انتالیس چالیس ' +
      'اکتالیس بیالیس تینتالیس چوالیس پینتالیس چھیالیس سینتالیس اڑتالیس انچاس پچاس اکاون باون ترپن چوون پچپن چھپن ستاون اٹھاون انسٹھ ساٹھ ' +
      'اکسٹھ باسٹھ ترسٹھ چونسٹھ پینسٹھ چھیاسٹھ سڑسٹھ اڑسٹھ انہتر ستر اکہتر بہتر تہتر چوہتر پچھتر چھہتر ستتر اٹھہتر اناسی اسی ' +
      'اکیاسی بیاسی تراسی چوراسی پچاسی چھیاسی ستاسی اٹھاسی نواسی نوے اکانوے بانوے ترانوے چورانوے پچانوے چھیانوے ستانوے اٹھانوے ننانوے').split(' '),
    hundred: 'سو', thousand: 'ہزار', lakh: 'لاکھ', crore: 'کروڑ', arab: 'ارب',
    point: 'اعشاریہ', percent: 'فیصد', to: 'سے', and: 'اور', dot: 'ڈاٹ', at: 'ایٹ', degree: 'ڈگری',
    rupee: ['روپیہ', 'روپے'], paisa: 'پیسے', dollar: 'ڈالر', cent: 'سینٹ', euro: 'یورو', pound: 'پاؤنڈ',
    oclock: (h) => `${h} بجے`, hm: (h, m) => `${h} بج کر ${m} منٹ`,
    months: 'جنوری فروری مارچ اپریل مئی جون جولائی اگست ستمبر اکتوبر نومبر دسمبر'.split(' '),
    letters: 'اے بی سی ڈی ای ایف جی ایچ آئی جے کے ایل ایم این او پی کیو آر ایس ٹی یو وی ڈبلیو ایکس وائی زیڈ'.split(' '),
    units: { km: 'کلومیٹر', 'km/h': 'کلومیٹر فی گھنٹہ', kmph: 'کلومیٹر فی گھنٹہ', kg: 'کلو', cm: 'سینٹی میٹر', mm: 'ملی میٹر', ml: 'ملی لیٹر', mg: 'ملی گرام', '°C': 'ڈگری سیلسیس', '°F': 'ڈگری فارن ہائیٹ', MB: 'ایم بی', GB: 'جی بی', TB: 'ٹی بی' },
    abbr: { 'Dr.': 'ڈاکٹر', 'Mr.': 'مسٹر', 'Mrs.': 'مسز', 'Ms.': 'مس', 'ڈاکٹر.': 'ڈاکٹر', 'etc.': 'وغیرہ', 'vs.': 'بمقابلہ', 'vs': 'بمقابلہ' },
    words: { NASA: 'ناسا', ISRO: 'اسرو', COVID: 'کووڈ', NATO: 'نیٹو', UNICEF: 'یونیسیف', UNESCO: 'یونیسکو', OK: 'اوکے' },
  },
  en: {
    ones: ('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen').split(' '),
    tens: ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'],
    hundred: 'hundred', thousand: 'thousand', lakh: 'lakh', crore: 'crore', arab: 'arab',
    point: 'point', percent: 'percent', to: 'to', and: 'and', dot: 'dot', at: 'at', degree: 'degrees',
    rupee: ['rupee', 'rupees'], paisa: 'paise', dollar: 'dollars', cent: 'cents', euro: 'euros', pound: 'pounds',
    oclock: (h) => `${h} o'clock`, hm: (h, m, mm) => `${h} ${mm < 10 ? 'oh ' : ''}${m}`,
    months: 'January February March April May June July August September October November December'.split(' '),
    letters: null,
    units: { km: 'kilometres', 'km/h': 'kilometres per hour', kmph: 'kilometres per hour', kg: 'kilograms', cm: 'centimetres', mm: 'millimetres', ml: 'millilitres', mg: 'milligrams', '°C': 'degrees Celsius', '°F': 'degrees Fahrenheit' },
    abbr: { 'Dr.': 'Doctor', 'Mr.': 'Mister', 'Mrs.': 'Missus', 'etc.': 'etcetera', 'vs.': 'versus' },
    words: {},
  },
};

export const LANGS = Object.keys(W);
const MAX = 99_99_99_99_999; // 99 arab 99 crore ... beyond this numbers are read digit by digit

function below100(n, w) {
  if (w.tens) return n < 20 ? w.ones[n] : w.tens[Math.floor(n / 10)] + (n % 10 ? '-' + w.ones[n % 10] : '');
  return w.ones[n];
}
function below1000(n, w) {
  const h = Math.floor(n / 100), r = n % 100, out = [];
  if (h) out.push(below100(h, w), w.hundred);
  if (r) out.push(below100(r, w));
  return out.join(' ');
}

/** Whole number to words. Indian grouping (thousand, lakh, crore, arab); English can use { system: 'international' }. */
export function numberToWords(n, lang = 'hi', opts = {}) {
  const w = W[lang] ?? W.hi;
  n = Math.floor(Math.abs(Number(n)));
  if (n === 0) return w.ones[0];
  if (n > MAX) return digits(String(n), lang);
  if (lang === 'en' && opts.system === 'international') {
    const scales = ['', 'thousand', 'million', 'billion'], parts = [];
    for (let i = 0; n > 0; i++, n = Math.floor(n / 1000)) {
      const c = n % 1000;
      if (c) parts.unshift(below1000(c, w) + (scales[i] ? ' ' + scales[i] : ''));
    }
    return parts.join(' ');
  }
  const out = [];
  // Indian English has no "arab": 1,00,00,00,000 is "one hundred crore".
  const steps = lang === 'en' ? [[1e7, w.crore], [1e5, w.lakh], [1e3, w.thousand]] : [[1e9, w.arab], [1e7, w.crore], [1e5, w.lakh], [1e3, w.thousand]];
  for (const [size, word] of steps) {
    const c = Math.floor(n / size);
    if (c) { out.push(c < 100 ? below100(c, w) : numberToWords(c, lang), word); n %= size; }
  }
  if (n) out.push(below1000(n, w));
  return out.join(' ');
}

/** Digit by digit, for phone numbers, PINs and very long numbers. */
export function digits(s, lang = 'hi') {
  const w = W[lang] ?? W.hi;
  return [...String(s)].filter((c) => /\d/.test(c)).map((d) => w.ones[+d]).join(' ');
}

/** A year the way people say it: 1947 = उन्नीस सौ सैंतालीस, 2026 = दो हज़ार छब्बीस / twenty twenty-six. */
export function yearToWords(y, lang = 'hi') {
  const w = W[lang] ?? W.hi;
  y = Number(y);
  if (lang === 'en') {
    if (y >= 2000 && y < 2010) return numberToWords(y, 'en');
    if (y >= 1100 && y < 10000 && y % 100 === 0) return below100(y / 100, w) + ' hundred';
    if (y >= 1100 && y < 10000) return below100(Math.floor(y / 100), w) + ' ' + (y % 100 < 10 ? 'oh ' : '') + below100(y % 100, w);
    return numberToWords(y, 'en');
  }
  if (y >= 1100 && y < 2000) return below100(Math.floor(y / 100), w) + ' ' + w.hundred + (y % 100 ? ' ' + below100(y % 100, w) : '');
  return numberToWords(y, lang);
}

function decimalWords(intPart, frac, lang, opts) {
  const w = W[lang] ?? W.hi;
  const head = numberToWords(Number(intPart.replace(/,/g, '')), lang, opts);
  return frac ? `${head} ${w.point} ${digits(frac, lang)}` : head;
}

const NATIVE = /[०-९۰-۹٠-٩০-৯੦-੯૦-૯௦-௯౦-౯೦-೯൦-൯]/g;
const ZERO = [0x966, 0x6f0, 0x660, 0x9e6, 0xa66, 0xae6, 0xbe6, 0xc66, 0xce6, 0xd66];
const toAscii = (s) => s.replace(NATIVE, (c) => { const k = c.charCodeAt(0); const z = ZERO.find((z) => k >= z && k <= z + 9); return String(k - z); });
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const NUM = String.raw`\d{1,3}(?:,\d{2,3})+|\d+`; // 1,50,000 or 150,000 or 150000
const ND = String.raw`(?<![\d.,])`; // not inside another number

/**
 * Turn a script into text a TTS voice reads correctly.
 * @param {string} text
 * @param {'hi'|'ur'|'en'} [lang='hi']
 * @param {{ dict?: Record<string,string>, dateOrder?: 'dmy'|'mdy', system?: 'indian'|'international', emoji?: boolean, acronyms?: boolean }} [opts]
 */
export function prepare(text, lang = 'hi', opts = {}) {
  if (!W[lang]) throw new Error(`prepare: language "${lang}" is not supported yet (hi, ur, en). Contributions welcome.`);
  const w = W[lang], N = (n) => numberToWords(n, lang, opts), num = (s) => Number(String(s).replace(/,/g, ''));
  let t = toAscii(String(text).normalize('NFC'));

  // 1. Your own words first: { "AI Chirag": "एआई चिराग़" }
  for (const [k, v] of Object.entries(opts.dict ?? {})) t = t.replace(new RegExp(`(?<![\\p{L}\\p{M}])${esc(k)}(?![\\p{L}\\p{M}])`, 'gu'), v);

  // 2. Links and emails: read the domain, drop the rest
  t = t.replace(/https?:\/\/(?:www\.)?([\w-]+(?:\.[\w-]+)+)[^\s]*/g, (_, d) => d.split('.').join(` ${w.dot} `));
  t = t.replace(/([\w.+-]+)@([\w-]+(?:\.[\w-]+)+)/g, (_, u, d) => `${u.split('.').join(` ${w.dot} `)} ${w.at} ${d.split('.').join(` ${w.dot} `)}`);

  // 3. Emoji and hashtags
  if (opts.emoji !== true) t = t.replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\u2300-\u23FF\uFE0F\u200D]/gu, '');
  t = t.replace(/#(?=[\p{L}\d])/gu, '');

  // 4. Dates: 15/08/2026, 15-08-2026, 15.08.2026 (day first unless dateOrder 'mdy')
  t = t.replace(new RegExp(`${ND}(\\d{1,2})[/.-](\\d{1,2})[/.-](\\d{4}|\\d{2})(?![\\d])`, 'g'), (m, a, b, y) => {
    let [d, mo] = opts.dateOrder === 'mdy' ? [+b, +a] : [+a, +b];
    if (mo > 12 && d <= 12) [d, mo] = [mo, d];
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return m;
    const year = y.length === 2 ? 2000 + +y : +y;
    return lang === 'en' ? `${w.months[mo - 1]} ${N(d)}, ${yearToWords(year, lang)}` : `${N(d)} ${w.months[mo - 1]} ${yearToWords(year, lang)}`;
  });
  // Years after a month name: अगस्त 1947, August 1947
  t = t.replace(new RegExp(`(${w.months.join('|')}),?\\s+(\\d{4})(?!\\d)`, 'gu'), (_, mo, y) => `${mo} ${yearToWords(y, lang)}`);
  // Years after सन / साल / वर्ष / سن / سال / in / year
  const yearWords = { hi: 'सन्|सन|साल|वर्ष', ur: 'سن|سال|سنہ', en: 'in|year|since|by' }[lang];
  t = t.replace(new RegExp(`(?<![\\p{L}\\p{M}])(${yearWords})\\s+(\\d{4})(?!\\d)`, 'gu'), (_, k, y) => `${k} ${yearToWords(y, lang)}`);

  // 5. Times: 10:30, 9:05 (24-hour is read as it is)
  // "10:30 बजे" would say बजे twice, so a following बजे / بجے / o'clock is folded in.
  const after = { hi: '\\s?(?:बजे|बज)', ur: '\\s?بجے', en: "\\s?o'clock" }[lang];
  t = t.replace(new RegExp(`${ND}([01]?\\d|2[0-3]):([0-5]\\d)(?!\\d)(?:${after})?`, 'g'), (_, h, m) => (+m ? w.hm(N(+h), N(+m), +m) : w.oclock(N(+h))));

  // 6. Phone numbers and digit strings of 10 or more: +91 98765 43210, 9876543210
  t = t.replace(/(?<![\d,.])\+\d{1,3}[\s-]?\d{4,5}[\s-]?\d{4,6}(?!\d)/g, (m) => digits(m, lang));
  t = t.replace(/(?<![\d,.])\d{10,}(?!\d)(?![.,]\d)/g, (m) => digits(m, lang));

  // 7. Money: ₹1,500, ₹10.50, Rs. 500, रु. 500, $20, €5, £3
  const money = (amt, cur) => {
    const [i, f] = amt.replace(/,/g, '').split('.');
    const unit = { '₹': w.rupee, 'Rs.': w.rupee, Rs: w.rupee, 'रु.': w.rupee, 'روپے': w.rupee, INR: w.rupee, '$': [w.dollar, w.dollar], '€': [w.euro, w.euro], '£': [w.pound, w.pound] }[cur] ?? w.rupee;
    const small = cur === '$' ? w.cent : w.paisa;
    let s = `${N(+i)} ${unit[+i === 1 ? 0 : 1]}`;
    if (f && +f.padEnd(2, '0').slice(0, 2)) s += ` ${N(+f.padEnd(2, '0').slice(0, 2))} ${small}`;
    return s;
  };
  // ₹2.5 लाख / ₹3 crore: the amount is a count of lakhs, so say "दो दशमलव पाँच लाख रुपये"
  const SCALE = 'लाख|करोड़|हज़ार|हजार|अरब|لاکھ|کروڑ|ہزار|ارب|lakhs?|crores?|thousand|million|billion';
  t = t.replace(new RegExp(`(₹|Rs\\.?|रु\\.|INR|\\$|€|£)\\s?(${NUM})(?:\\.(\\d+))?\\s?(${SCALE})(?![\\p{L}\\p{M}])`, 'gu'), (_, cur, a, f, sc) => {
    const unit = { '$': w.dollar, '€': w.euro, '£': w.pound }[cur] ?? w.rupee[1];
    return `${decimalWords(a, f, lang, opts)} ${sc} ${unit}`;
  });
  t = t.replace(new RegExp(`(₹|Rs\\.?|रु\\.|INR|\\$|€|£)\\s?(${NUM})(?:\\.(\\d{1,2}))?(?![\\d])`, 'g'), (_, cur, a, f) => money(f ? `${a}.${f}` : a, cur.replace(/^Rs$/, 'Rs.')));
  t = t.replace(new RegExp(`${ND}(${NUM})(?:\\.(\\d{1,2}))?\\s?(?:रुपये|रुपए|रु\\.)`, 'g'), (_, a, f) => money(f ? `${a}.${f}` : a, '₹'));

  // 8. Percent and degrees
  t = t.replace(new RegExp(`${ND}(${NUM})(?:\\.(\\d+))?\\s?%`, 'g'), (_, a, f) => `${decimalWords(a, f, lang, opts)} ${w.percent}`);

  // 9. Units: 5 km, 60km/h, 2 kg, 37°C
  const unitKeys = Object.keys(w.units).sort((a, b) => b.length - a.length).map(esc).join('|');
  t = t.replace(new RegExp(`${ND}(${NUM})(?:\\.(\\d+))?\\s?(${unitKeys})(?![\\p{L}])`, 'gu'), (_, a, f, u) => `${decimalWords(a, f, lang, opts)} ${w.units[u]}`);

  // 10. Ranges: 10-12, 2020-2025 → "दस से बारह"
  t = t.replace(new RegExp(`${ND}(\\d{1,4})\\s?[-–]\\s?(\\d{1,4})(?![\\d-])`, 'g'), (_, a, b) => {
    const yr = +a >= 1100 && +a <= 2100 && +b >= 1100 && +b <= 2100;
    const f = (x) => (yr ? yearToWords(x, lang) : N(+x));
    return `${f(a)} ${w.to} ${f(b)}`;
  });

  // 11. 5G, 4K, MP3-style: number glued to one capital letter
  if (w.letters) t = t.replace(/(?<![\d\p{L}])(\d{1,2})([A-Z])(?![A-Za-z])/gu, (_, n, l) => `${N(+n)} ${w.letters[l.charCodeAt(0) - 65]}`);

  // 12. Plain numbers with decimals and Indian or Western commas
  t = t.replace(new RegExp(`${ND}(${NUM})(?:\\.(\\d+))?(?![\\d])`, 'g'), (_, a, f) => decimalWords(a, f, lang, opts));

  // 13. Abbreviations
  for (const [k, v] of Object.entries(w.abbr)) {
    const after = k.endsWith('.') ? '' : '(?![\\p{L}\\p{M}])';
    t = t.replace(new RegExp(`(?<![\\p{L}\\p{M}])${esc(k)}${after}`, 'gu'), v);
  }

  // 14. English acronyms inside Hindi or Urdu: AI, UPI, GST → letter names; NASA, ISRO → words
  if (w.letters && opts.acronyms !== false) {
    t = t.replace(/(?<![A-Za-z])[A-Z]{2,6}s?(?![A-Za-z])/g, (m) => {
      const base = m.endsWith('s') && m.length > 2 && m.slice(0, -1) === m.slice(0, -1).toUpperCase() ? m.slice(0, -1) : m;
      if (w.words[base]) return w.words[base];
      if (!/^[A-Z]+$/.test(base)) return m;
      return [...base].map((c) => w.letters[c.charCodeAt(0) - 65]).join(' ');
    });
  }

  // 15. Symbols
  t = t.replace(/\s&\s/g, ` ${w.and} `);
  return t.replace(/[ \t]{2,}/g, ' ').replace(/ +([,।۔!?؟.])/g, '$1').trim();
}

// ---------------------------------------------------------------- subtitles

const SENT = /(?<=[।॥۔.!?؟])\s+|\n+/u;

/** Split a script into subtitle cues of at most `maxLines` lines × `maxChars` characters. */
export function splitCues(text, { maxChars = 42, maxLines = 2 } = {}) {
  const cap = maxChars * maxLines, cues = [];
  for (const s of String(text).split(SENT).map((x) => x.trim()).filter(Boolean)) {
    // A long sentence is cut into equal parts, so no cue is left with one stray word.
    const parts = Math.ceil(s.length / cap), target = s.length / parts;
    let cur = '';
    for (const word of s.split(/\s+/)) {
      const next = cur ? cur + ' ' + word : word;
      if (cur && (next.length > cap || (cur.length >= target && next.length > target + 4))) { cues.push(cur); cur = word; } else cur = next;
    }
    if (cur) cues.push(cur);
  }
  return cues.map((c) => wrap(c, maxChars));
}
function wrap(c, maxChars) {
  if (c.length <= maxChars) return c;
  const words = c.split(' ');
  let best = 1, bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ').length, b = words.slice(i).join(' ').length;
    const diff = Math.max(a, b) > maxChars ? 1e6 + Math.abs(a - b) : Math.abs(a - b);
    if (diff < bestDiff) { bestDiff = diff; best = i; }
  }
  return words.slice(0, best).join(' ') + '\n' + words.slice(best).join(' ');
}

const spoken = (s) => s.replace(/[\s\p{P}]/gu, '').length || 1;

/**
 * Timed cues: each cue gets time in proportion to its spoken length.
 * Give `duration` (seconds of your audio) or `cps` (characters per second, default 14).
 */
export function timeCues(text, { duration, cps = 14, gap = 0.12, maxChars, maxLines } = {}) {
  const cues = Array.isArray(text) ? text : splitCues(text, { maxChars, maxLines });
  const lens = cues.map(spoken), total = lens.reduce((a, b) => a + b, 0);
  const dur = duration ?? total / cps;
  let t = 0;
  return cues.map((c, i) => {
    const len = (lens[i] / total) * dur, start = t, end = t + len - (i < cues.length - 1 ? Math.min(gap, len / 4) : 0);
    t += len;
    return { index: i + 1, start: +start.toFixed(3), end: +end.toFixed(3), text: c };
  });
}

const stamp = (s, sep) => {
  const ms = Math.floor(s * 1000 + 0.5), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}${sep}${String(ms % 1000).padStart(3, '0')}`;
};
/** SRT subtitles from a script. */
export function toSrt(text, opts = {}) {
  return timeCues(text, opts).map((c) => `${c.index}\n${stamp(c.start, ',')} --> ${stamp(c.end, ',')}\n${c.text}\n`).join('\n');
}
/** WebVTT subtitles from a script. */
export function toVtt(text, opts = {}) {
  return 'WEBVTT\n\n' + timeCues(text, opts).map((c) => `${stamp(c.start, '.')} --> ${stamp(c.end, '.')}\n${c.text}\n`).join('\n');
}

// ---------------------------------------------------------------- long scripts

const HEADING = /^\s*(?:#{1,6}\s+\S.*|(?:अध्याय|भाग|Chapter|CHAPTER|Part|PART|باب|حصہ)\s*[\d०-९۰-۹IVXLCivxlc]+(?![\p{L}\p{M}]).*)$/u;

// Units = paragraphs; a paragraph longer than max becomes sentences, a sentence longer than max becomes word runs.
function units(body, max) {
  const out = [];
  body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).forEach((para, pi) => {
    const pieces = para.length <= max ? [para] : para.split(SENT).map((x) => x.trim()).filter(Boolean).flatMap((x) => (x.length <= max ? [x] : hardSplit(x, max)));
    pieces.forEach((text, k) => out.push({ text, join: k === 0 && pi > 0 ? '\n\n' : ' ' }));
  });
  return out;
}
function hardSplit(s, max) {
  const out = [];
  let cur = '';
  for (const w of s.split(/\s+/)) {
    if (w.length > max) { if (cur) out.push(cur); for (let i = 0; i < w.length; i += max) out.push(w.slice(i, i + max)); cur = ''; continue; }
    if (cur && cur.length + 1 + w.length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
}
// Fill parts to an even size: the section's length divided into as few parts as maxChars allows.
function pack(us, max) {
  const total = us.reduce((a, u) => a + u.text.length + 1, 0);
  const target = Math.min(max, Math.ceil(total / Math.ceil(total / max)) + 40);
  const out = [];
  let cur = '';
  for (const u of us) {
    const next = cur ? cur + u.join + u.text : u.text;
    if (cur && next.length > target) { out.push(cur); cur = u.text; } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

/**
 * Cut a long script or a whole book into parts a TTS request can take.
 * Splits at chapter headings (# Heading, अध्याय 1, Chapter 2, باب 3), then paragraphs, then sentences;
 * never inside a sentence unless one sentence alone is longer than maxChars.
 * @returns {Array<{ chapter: number, title: string|null, part: number, text: string }>}
 */
export function chunkScript(text, { maxChars = 4000, keepTitles = true } = {}) {
  if (maxChars < 50) throw new Error('chunkScript: maxChars must be at least 50');
  const sections = [];
  let cur = { title: null, lines: [] };
  for (const line of String(text).replace(/\r\n?/g, '\n').split('\n')) {
    if (line.trim().length <= 80 && HEADING.test(line)) { // a heading is one short line
      if (cur.title || cur.lines.join('').trim()) sections.push(cur);
      cur = { title: line.replace(/^\s*#{1,6}\s+/, '').trim(), lines: [] };
    } else cur.lines.push(line);
  }
  if (cur.title || cur.lines.join('').trim()) sections.push(cur);
  const out = [];
  sections.forEach((s, i) => {
    let body = s.lines.join('\n').trim();
    if (keepTitles && s.title) body = body ? `${s.title}\n\n${body}` : s.title;
    if (!body) return;
    pack(units(body, maxChars), maxChars).forEach((t, j) => out.push({ chapter: i + 1, title: s.title, part: j + 1, text: t }));
  });
  return out;
}
