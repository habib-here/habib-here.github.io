// Checks the built site in dist/ without a browser: links and anchors,
// headings, ids, page metadata, sitemap, RSS, favicon, 404, videos, and that
// nothing preview-only got into the build. Run after `npm run build`.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const SITE = 'https://habib-here.github.io';
const problems = [];
const say = (file, msg) => problems.push(`${file}: ${msg}`);

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(DIST);
const pages = files.filter((f) => f.endsWith('.html'));
const rel = (f) => path.relative(DIST, f).split(path.sep).join('/');
const urlOf = (f) => '/' + rel(f).replace(/index\.html$/, '').replace(/\.html$/, '');

function resolve(p) {
  const clean = decodeURIComponent(p.split(/[?#]/)[0]);
  const t = path.join(DIST, clean);
  for (const c of [t, path.join(t, 'index.html'), t + '.html']) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  return null;
}
const ids = new Map(pages.map((f) => [f, new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

const sitemapXml = files.filter((f) => /sitemap-\d+\.xml$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('');
const inSitemap = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

for (const f of pages) {
  const s = fs.readFileSync(f, 'utf8');
  const name = rel(f);
  const is404 = name === '404.html';
  // Links, images, sources and their anchors
  for (const m of s.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    const v = m[1];
    if (/^(https?:|mailto:|data:|tel:)/.test(v)) continue;
    if (v.startsWith('#')) { if (v.length > 1 && !ids.get(f).has(v.slice(1))) say(name, `missing anchor ${v}`); continue; }
    if (!v.startsWith('/')) { say(name, `relative link ${v}`); continue; }
    const target = resolve(v);
    if (!target) { say(name, `broken ${v}`); continue; }
    const frag = v.split('#')[1];
    if (frag && target.endsWith('.html') && !ids.get(target)?.has(frag)) say(name, `missing anchor ${v}`);
  }
  for (const m of s.matchAll(/\ssrcset="([^"]+)"/g)) for (const part of m[1].split(',')) { const u = part.trim().split(/\s+/)[0]; if (u.startsWith('/') && !resolve(u)) say(name, `broken srcset ${u}`); }
  // Headings and ids
  const levels = [...s.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (levels.filter((l) => l === 1).length !== 1) say(name, `${levels.filter((l) => l === 1).length} h1 elements`);
  levels.forEach((l, i) => { if (i && l > levels[i - 1] + 1) say(name, `heading jumps h${levels[i - 1]} to h${l}`); });
  const all = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = all.filter((x, i) => all.indexOf(x) !== i);
  if (dup.length) say(name, `duplicate ids ${[...new Set(dup)].join(', ')}`);
  // Metadata
  const title = s.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) say(name, 'no title');
  if (!/<meta name="description" content="[^"]{30,}"/.test(s)) say(name, 'description missing or short');
  if (!/<html lang="en"/.test(s)) say(name, 'no lang');
  const canonical = s.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!is404) {
    if (canonical !== SITE + urlOf(f)) say(name, `canonical ${canonical} should be ${SITE + urlOf(f)}`);
    if (!inSitemap.has(SITE + urlOf(f))) say(name, 'not in sitemap');
  } else if (!/name="robots" content="noindex"/.test(s)) say(name, '404 is indexable');
  const og = s.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!og || !og.startsWith(SITE) || !resolve(og.slice(SITE.length))) say(name, `og:image ${og}`);
  if (!/<meta property="og:title"/.test(s)) say(name, 'no og:title');
  // Videos: file, captions and poster present
  for (const m of s.matchAll(/<video[\s\S]*?<\/video>/g)) {
    if (!/<track[^>]+kind="captions"/.test(m[0])) say(name, 'video without captions track');
    if (!/poster="/.test(m[0])) say(name, 'video without poster');
  }
  // Nothing from the preview
  if (/preview-tweaks|tweaks\.(css|js)/.test(s)) say(name, 'preview-only file referenced');
}

// Sitemap entries must all exist
for (const u of inSitemap) if (!u.startsWith(SITE) || !resolve(u.slice(SITE.length) || '/')) say('sitemap', `points at missing ${u}`);
// RSS: parses as a feed and every item link exists
const rss = fs.readFileSync(path.join(DIST, 'rss.xml'), 'utf8');
if (!/^<\?xml/.test(rss) || !/<rss[\s>]/.test(rss) || !/<\/rss>\s*$/.test(rss)) say('rss.xml', 'not a complete RSS document');
const items = [...rss.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map((m) => m[1]);
if (!items.length) say('rss.xml', 'no items');
for (const u of items) if (!u.startsWith(SITE) || !resolve(u.slice(SITE.length))) say('rss.xml', `item link missing ${u}`);
// Favicons and robots
for (const p of ['/favicon-32.png', '/favicon-64.png', '/img/apple-touch-icon.png', '/img/og.png', '/robots.txt', '/sitemap-index.xml', '/404.html']) if (!resolve(p)) say('site', `missing ${p}`);
if (files.some((f) => rel(f).startsWith('preview-tweaks'))) say('site', 'preview-tweaks folder in build');

// Listings must show a short summary, never a whole article: no article
// headings inside a listing, and a word cap per item.
const strip = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
for (const file of ['index.html', 'work/index.html']) {
  const html = fs.readFileSync(path.join(DIST, file), 'utf8');
  for (const m of html.matchAll(/<ul class="(rows|cases)"[^>]*>([\s\S]*?)<\/ul>/g)) {
    if (m[1] === 'rows' && /<h[2456][\s>]/.test(m[2])) say(file, `article heading inside the ${m[1]} listing`);
    for (const li of m[2].split(/<li[\s>]/).slice(1)) {
      const words = strip(li).split(' ').length;
      if (words > (m[1] === "rows" ? 90 : 170)) say(file, `${m[1]} item has ${words} words: "${strip(li).slice(0, 60)}..."`);
    }
  }
}
// Each client job's listing summary stays between 35 and 50 words.
const workDir = path.resolve('src/content/work');
for (const f of fs.readdirSync(workDir).filter((x) => x.endsWith('.md'))) {
  const sum = fs.readFileSync(path.join(workDir, f), 'utf8').match(/^summary: "(.*)"$/m)?.[1];
  const n = sum ? sum.split(/\s+/).length : 0;
  if (n < 35 || n > 50) say(`work/${f}`, `summary is ${n} words, needs 35 to 50`);
}

console.log(`Checked ${pages.length} pages, ${inSitemap.size} sitemap entries, ${items.length} RSS items.`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log('No problems found.');
