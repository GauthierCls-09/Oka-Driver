// Checks every wa.me link in dist/*.html: number must be correct, text must decode.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const NUMBER = '6285711211406';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
let bad = 0, total = 0;
for (const f of walk('dist')) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)) {
    total++;
    const url = new URL(m[1].replace(/&#38;|&amp;/g, '&'));
    if (url.pathname !== '/' + NUMBER) { bad++; console.log('BAD NUMBER', f, m[1]); }
    const text = url.searchParams.get('text');
    if (url.search && !text) { bad++; console.log('NO TEXT', f); }
  }
  if (/IDR \d{1,3}(\.\d{3})/.test(html)) { bad++; console.log('DOT PRICE', f); }
}
console.log(`${total} wa.me links checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
