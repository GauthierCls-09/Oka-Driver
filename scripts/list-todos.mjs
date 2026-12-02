// Lists every visible [TODO] in the built site. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
for (const f of walk('dist')) {
  const t = [...readFileSync(f, 'utf8').matchAll(/\[TODO[^\]<]*\]/g)].map((m) => m[0]);
  if (t.length) console.log(f.replace('dist', '') + '\n  ' + [...new Set(t)].join('\n  '));
}
