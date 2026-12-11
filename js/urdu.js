// Hindi (Devanagari) to Urdu (Nastaliq) script, offline. MIT licence. Same rules as voice_chirag/urdu.py.
// Hindi and Urdu are one spoken language in two scripts, so a Hindi script can feed an Urdu voice.
// This is a rule-based draft: Urdu spells Arabic and Persian words in ways Devanagari cannot show
// (मेहनत = محنت, not میہنت), so a common-word list fixes the usual ones. Have an Urdu reader check
// anything that will be published. Urdu to Hindi is not offered: Urdu leaves out short vowels.

const C = {
  'क': 'ک', 'ख': 'کھ', 'ग': 'گ', 'घ': 'گھ', 'ङ': 'ن', 'च': 'چ', 'छ': 'چھ', 'ज': 'ج', 'झ': 'جھ', 'ञ': 'ن',
  'ट': 'ٹ', 'ठ': 'ٹھ', 'ड': 'ڈ', 'ढ': 'ڈھ', 'ण': 'ن', 'त': 'ت', 'थ': 'تھ', 'द': 'د', 'ध': 'دھ', 'न': 'ن',
  'प': 'پ', 'फ': 'پھ', 'ब': 'ب', 'भ': 'بھ', 'म': 'م', 'य': 'ی', 'र': 'ر', 'ल': 'ل', 'व': 'و', 'श': 'ش',
  'ष': 'ش', 'स': 'س', 'ह': 'ہ', 'ळ': 'ل',
};
// With a nukta (़): ज़ ड़ ढ़ फ़ क़ ख़ ग़ य़
const NUKTA = { 'ज': 'ز', 'ड': 'ڑ', 'ढ': 'ڑھ', 'फ': 'ف', 'क': 'ق', 'ख': 'خ', 'ग': 'غ', 'य': 'ی', 'स': 'ث', 'र': 'ر' };
// Vowel signs after a consonant; '' = a short vowel Urdu does not write
const MATRA = { 'ा': 'ا', 'ि': '', 'ी': 'ی', 'ु': '', 'ू': 'و', 'ृ': 'ر', 'ॅ': 'ی', 'ॉ': 'ا', 'ो': 'و', 'ौ': 'و' };
const DIGIT = '۰۱۲۳۴۵۶۷۸۹';
const PUNCT = { '।': '۔', '॥': '۔', '?': '؟', ',': '،', ';': '؛', '%': '٪' };

// Common words whose Urdu spelling the rules cannot guess (mostly Arabic and Persian words).
const RAW_WORDS = {
  'कि': 'کہ', 'यह': 'یہ', 'वे': 'وہ', 'उन्होंने': 'انہوں نے', 'इन्होंने': 'انہوں نے', 'जिन्होंने': 'جنہوں نے', 'किन्होंने': 'کنہوں نے', 'वह': 'وہ', 'ये': 'یہ', 'वो': 'وہ', 'गाँव': 'گاؤں', 'गांव': 'گاؤں', 'पाँव': 'پاؤں', 'छाँव': 'چھاؤں',
  'मेहनत': 'محنت', 'फ़ैसला': 'فیصلہ', 'फ़ैसले': 'فیصلے', 'फ़ैसलों': 'فیصلوں', 'सही': 'صحیح', 'शुरू': 'شروع', 'हक़': 'حق',
  'तरह': 'طرح', 'मोहब्बत': 'محبت', 'मुहब्बत': 'محبت', 'साहब': 'صاحب', 'हाल': 'حال', 'हालात': 'حالات', 'सुबह': 'صبح',
  'हमेशा': 'ہمیشہ', 'ज़रूर': 'ضرور', 'ज़रूरी': 'ضروری', 'ख़याल': 'خیال', 'ख़्याल': 'خیال', 'तरफ़': 'طرف', 'हिस्सा': 'حصہ',
  'हिस्से': 'حصے', 'क़िस्सा': 'قصہ', 'क़िस्से': 'قصے', 'सिर्फ़': 'صرف', 'ताक़त': 'طاقت', 'तालीम': 'تعلیم', 'इल्म': 'علم',
  'हफ़्ता': 'ہفتہ', 'हफ़्ते': 'ہفتے', 'रास्ता': 'راستہ', 'ज़्यादा': 'زیادہ', 'अल्लाह': 'اللہ', 'शुक्रिया': 'شکریہ',
  'मेहरबानी': 'مہربانی', 'बच्चा': 'بچہ', 'ज़रिया': 'ذریعہ', 'ज़रिए': 'ذریعے', 'इरादा': 'ارادہ', 'वादा': 'وعدہ',
  'मौक़ा': 'موقع', 'मौका': 'موقع', 'दफ़ा': 'دفعہ', 'ताज़ा': 'تازہ', 'ज़माना': 'زمانہ', 'ज़माने': 'زمانے', 'अफ़साना': 'افسانہ',
  'दरवाज़ा': 'دروازہ', 'दरवाज़े': 'دروازے', 'पेशा': 'پیشہ', 'नतीजा': 'نتیجہ', 'नतीजे': 'نتیجے', 'तमाशा': 'تماشا',
  'आइए': 'آئیے', 'जाइए': 'جائیے', 'कीजिए': 'کیجیے', 'दीजिए': 'دیجیے', 'लीजिए': 'لیجیے', 'चाहिए': 'چاہیے', 'लिए': 'لیے',
  'दिए': 'دیے', 'किए': 'کیے', 'सलाम': 'سلام', 'आदाब': 'آداب', 'इस्लाम': 'اسلام', 'साल': 'سال', 'सवाल': 'سوال',
  'वक़्त': 'وقت', 'वक्त': 'وقت', 'ख़त': 'خط', 'सफ़ा': 'صفحہ', 'सफ़्हा': 'صفحہ', 'मज़हब': 'مذہب', 'मुसलमान': 'مسلمان',
  'मस्जिद': 'مسجد', 'इंसान': 'انسان', 'इंसानियत': 'انسانیت', 'ज़िक्र': 'ذکر', 'ज़हन': 'ذہن', 'ज़ेहन': 'ذہن', 'असर': 'اثر',
  'मसला': 'مسئلہ', 'मसले': 'مسئلے', 'सबर': 'صبر', 'सब्र': 'صبر', 'तस्वीर': 'تصویر', 'तसवीर': 'تصویر', 'इज़्ज़त': 'عزت',
  'इज़्ज़त': 'عزت', 'ईमान': 'ایمان', 'इंतज़ार': 'انتظار', 'इंतिज़ार': 'انتظار', 'मुआफ़': 'معاف', 'माफ़': 'معاف', 'माफ़ी': 'معافی',
  'नज़र': 'نظر', 'हज़ार': 'ہزار', 'ज़ुल्म': 'ظلم', 'ज़ालिम': 'ظالم', 'हुक़ूमत': 'حکومت', 'हुकूमत': 'حکومت', 'सेहत': 'صحت',
  'तबीयत': 'طبیعت', 'तबियत': 'طبیعت', 'ख़त्म': 'ختم', 'हसरत': 'حسرت', 'अहसास': 'احساس', 'एहसास': 'احساس',
  'तहज़ीब': 'تہذیب', 'उम्र': 'عمر', 'उमर': 'عمر', 'औरत': 'عورت', 'आदमी': 'آدمی', 'अक़्ल': 'عقل', 'अक्ल': 'عقل',
  'इलाज': 'علاج', 'इलाक़ा': 'علاقہ', 'इलाक़े': 'علاقے', 'अजीब': 'عجیب', 'आम': 'عام', 'ख़ास': 'خاص', 'ख़ुश': 'خوش',
  'ख़ुशी': 'خوشی', 'ग़म': 'غم', 'मुहल्ला': 'محلہ', 'मोहल्ला': 'محلہ', 'मोहल्ले': 'محلے', 'ज़िंदगी': 'زندگی',
  'नमस्ते': 'نمستے', 'दुआ': 'دعا', 'क़ुरान': 'قرآن', 'रमज़ान': 'رمضان', 'ईद': 'عید', 'शहर': 'شہر', 'पहर': 'پہر',
  'बहुत': 'بہت', 'पहले': 'پہلے', 'पहला': 'پہلا', 'पहली': 'پہلی', 'कहना': 'کہنا', 'कहा': 'کہا', 'रहना': 'رہنا',
  'रहा': 'رہا', 'रही': 'رہی', 'रहे': 'رہے', 'जगह': 'جگہ', 'वजह': 'وجہ', 'सलाह': 'صلاح', 'तनख़्वाह': 'تنخواہ',
};

// Keys in NFC so a precomposed or a typed nukta both match.
export const URDU_WORDS = Object.fromEntries(Object.entries(RAW_WORDS).map(([k, v]) => [k.normalize('NFC'), v]));

const VOWELS = { 'अ': ['ا', 'ا'], 'आ': ['آ', 'ا'], 'इ': ['ا', 'ئ'], 'ई': ['ای', 'ئی'], 'उ': ['ا', 'ؤ'], 'ऊ': ['او', 'ؤ'],
  'ए': ['ای', 'ئے'], 'ऐ': ['ای', 'ئے'], 'ओ': ['او', 'ؤ'], 'औ': ['او', 'ؤ'], 'ऋ': ['ر', 'ر'], 'ऑ': ['آ', 'ا'] };

// Hindi joins these, Urdu writes them as two words: उसकी = اس کی, आपसे = آپ سے
const PRONOUNS = ['उस', 'इस', 'जिस', 'किस', 'उन', 'इन', 'जिन', 'किन', 'आप', 'हम', 'तुम'];
const POSTS = ['का', 'की', 'के', 'को', 'से', 'ने', 'में', 'पर'];

function word(w, dict) {
  if (dict[w]) return dict[w];
  for (const p of PRONOUNS) {
    if (w.startsWith(p) && POSTS.includes(w.slice(p.length))) return word(p, dict) + ' ' + word(w.slice(p.length), dict);
  }
  // Future tense: चलेंगे = چلیں گے, होंगी = ہوں گی
  const fut = w.match(/^(.+[ेो]ं)(गे|गी|गा)$/u);
  if (fut) return word(fut[1], dict) + ' ' + word(fut[2], dict);
  // English words that start with s + consonant take an alif: स्कूल = اسکول, स्टेशन = اسٹیشن
  if (/^[सश]्[कटपमल]/u.test(w)) return 'ا' + letters(w);
  // Final -य after a short a or ā: समय = سمے, राय = رائے
  if (/[क-ह]य$/u.test(w) && w.length > 2) return word(w.slice(0, -1), dict) + 'ے';
  if (/ाय$/u.test(w)) return word(w.slice(0, -1), dict) + 'ئے';
  return letters(w);
}

// Letter by letter
function letters(w) {
  const ch = [...w], out = [];
  const isLast = (i) => { // only an anusvara or chandrabindu after position i
    for (let j = i + 1; j < ch.length; j++) if (ch[j] !== 'ं' && ch[j] !== 'ँ') return false;
    return true;
  };
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i];
    if (C[c]) {
      if (c === 'ज' && ch[i + 1] === '्' && ch[i + 2] === 'ञ') { out.push('گی'); i += 2; continue; } // ज्ञ = gy
      if (ch[i + 1] === '़') { out.push(NUKTA[c] ?? C[c]); i++; } else out.push(C[c]);
      continue;
    }
    if (c === 'े' || c === 'ै') { out.push(isLast(i) && !ch.slice(i + 1).some((x) => x === 'ं' || x === 'ँ') ? 'ے' : 'ی'); continue; }
    if (c in MATRA) {
      if (c === 'ि' && ch[i + 1] === 'ए') { out.push('یے'); i++; continue; } // लिए-style: िए = یے
      out.push(MATRA[c]);
      continue;
    }
    if (VOWELS[c]) {
      const first = out.length === 0;
      let v = VOWELS[c][first ? 0 : 1];
      if (first && (c === 'ए' || c === 'ऐ') && isLast(i)) v = 'اے';
      if (!first && c === 'इ' && ch[i + 1] === 'ए') { out.push('ئیے'); i++; continue; }
      if (!first && (c === 'ए' || c === 'ऐ') && !isLast(i)) v = 'ئی';
      out.push(v);
      continue;
    }
    if (c === 'ं' || c === 'ँ') { out.push(isLast(i) && i === ch.length - 1 ? 'ں' : 'ن'); continue; }
    if (c === 'ः') { out.push('ہ'); continue; }
    if (c === '्' || c === '़' || c === '‌' || c === '‍') continue;
    if (c >= '०' && c <= '९') { out.push(DIGIT[c.charCodeAt(0) - 0x966]); continue; }
    out.push(c);
  }
  return out.join('');
}

/**
 * Hindi (Devanagari) text to Urdu script. Words that are not Devanagari (English, numbers) are left as they are.
 * @param {string} text
 * @param {{ dict?: Record<string,string>, digits?: 'urdu'|'latin' }} [opts] dict: your own spellings first.
 */
export function hindiToUrdu(text, opts = {}) {
  const own = Object.fromEntries(Object.entries(opts.dict ?? {}).map(([k, v]) => [k.normalize('NFC'), v]));
  const dict = { ...URDU_WORDS, ...own };
  let t = String(text).normalize('NFC');
  t = t.replace(/[ऀ-ॣ०-९॰-ॿ]+/g, (w) => word(w, dict));
  t = t.replace(/[।॥?,;%]/g, (p) => PUNCT[p]);
  if (opts.digits === 'latin') t = t.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0));
  return t;
}
