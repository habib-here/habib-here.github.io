// Fails the build if copy picks up em dashes, en dashes or stock phrases.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOTS = ['src'];
const EXT = new Set(['.md', '.astro', '.ts', '.mjs']);
const BANNED = [/—/, /–/, /\bpassionate about\b/i, /\bleverag(e|ing)\b/i, /\bseamless(ly)?\b/i, /\bcutting[- ]edge\b/i, /\breal(ly)?\b/i, /\bquiet(ly)?\b/i, /·/];

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (EXT.has(extname(p))) files.push(p);
  }
};
ROOTS.forEach(walk);

let bad = 0;
for (const f of files) {
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    for (const re of BANNED) if (re.test(line)) { console.log(`${f}:${i + 1}: ${re} -> ${line.trim().slice(0, 100)}`); bad++; }
  });
}
if (bad) { console.error(`${bad} copy problem(s)`); process.exit(1); }
console.log(`Copy check passed on ${files.length} files`);
