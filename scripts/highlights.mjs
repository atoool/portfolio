// Writes docs/recruiter-highlights.md from src/data/builds.ts, numbering every item.
// Needs Node 22.18+ (imports TypeScript directly).
import { writeFileSync } from 'node:fs';
import { builds, beyond } from '../src/data/builds.ts';

let n = 0;
const out = [
  '# What I built inside each app',
  '',
  'Generated from src/data/builds.ts by `node scripts/highlights.mjs`. Edit the data, not this file.',
  'Numbers run across all apps. Tech chips are in parentheses, evidence in brackets.',
  '',
];
for (const a of builds) {
  out.push(`## ${a.name} · ${a.role} · ${a.years}${a.status ? ` · ${a.status}` : ''}`, '', `Stack: ${a.stack.join(', ')}`, '');
  for (const it of a.items) out.push(`${++n}. ${it.t} (${it.tech.join(', ')})${it.ev ? ` [${it.ev}]` : ''}`);
  out.push('');
}
out.push('## Beyond code', '');
for (const b of beyond) out.push(`${++n}. ${b.title}: ${b.text} (${b.tech.join(', ')})`);
writeFileSync(new URL('../docs/recruiter-highlights.md', import.meta.url), out.join('\n') + '\n');
console.log(n, 'items');
