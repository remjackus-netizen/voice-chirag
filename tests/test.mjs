// node tests/test.mjs — checks js/text.js against tests/cases.json (the Python tests use the same file)
import { readFileSync } from 'node:fs';
import { prepare, numberToWords, yearToWords, toSrt, chunkScript } from '../js/text.js';
import { hindiToUrdu } from '../js/urdu.js';
const c = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'));
let fail = 0, n = 0;
const eq = (got, want, what) => { n++; if (got !== want) { fail++; console.error(`✗ ${what}\n  want: ${want}\n  got:  ${got}`); } };
for (const x of c.prepare) eq(prepare(x.input, x.lang, x.opts ?? {}), x.output, `prepare ${x.lang}: ${x.input}`);
for (const x of c.numbers) eq(numberToWords(x.n, x.lang), x.output, `number ${x.lang} ${x.n}`);
for (const x of c.years) eq(yearToWords(x.y, x.lang), x.output, `year ${x.lang} ${x.y}`);
for (const x of c.srt) eq(toSrt(x.input, x.opts), x.output, 'srt');
for (const x of c.urdu) eq(hindiToUrdu(x.input, x.opts ?? {}), x.output, `urdu: ${x.input}`);
for (const x of c.chunk) eq(JSON.stringify(chunkScript(x.input, x.opts)), JSON.stringify(x.output), `chunk ${x.opts.maxChars}`);
console.log(`${n - fail}/${n} passed (JavaScript)`);
process.exit(fail ? 1 : 0);
