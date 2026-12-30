#!/usr/bin/env node
/* tools/check.mjs — link, budget, honesty checks. No dependencies.
   Run: node tools/check.mjs  (from repo root)
   Checks: internal links/anchors exist; gzip budgets (§7.1); banned
   honesty words; reversed smoothstep GLSL; amber uses <= 3; image caps.
   Exits non-zero on any failure. */
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const fail = (m) => failures.push(m);

const read = (p) => readFileSync(join(root, p), 'utf8');
const size = (p) => statSync(join(root, p)).size;
const gz = (p) => gzipSync(readFileSync(join(root, p))).length;
const KB = (n) => (n / 1024).toFixed(1) + ' KB';

const htmlFiles = ['index.html', '404.html', 'resume.html'].filter((f) => existsSync(join(root, f)));
const cssFiles = ['assets/css/main.css'].filter((f) => existsSync(join(root, f)));
const jsFiles = [];
(function walk(dir, rel = dir) {
  for (const e of readdirSync(join(root, rel), { withFileTypes: true })) {
    const p = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(dir, p);
    else if (e.name.endsWith('.js') && !p.includes('vendor/')) jsFiles.push(p);
  }
})('assets/js');

/* 1. Internal links + anchors */
const ids = new Set();
for (const f of htmlFiles) for (const m of read(f).matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
for (const f of htmlFiles) {
  const text = read(f);
  for (const m of text.matchAll(/(?:href|src)="([^"#][^"]*)"/g)) {
    const url = m[1].split('#')[0].split('?')[0];
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const target = resolve(root, dirname(f), decodeURIComponent(url));
    if (!existsSync(target)) fail(`${f}: missing internal target ${url}`);
  }
  for (const m of text.matchAll(/href="#([^"]+)"/g)) {
    if (!ids.has(m[1])) fail(`${f}: missing anchor #${m[1]}`);
  }
}

/* 2. Budgets (§7.1) */
const checkBudget = (label, bytes, cap) => {
  console.log(`  ${label}: ${KB(bytes)} / ${cap} KB cap`);
  if (bytes > cap * 1024) fail(`${label} over budget: ${KB(bytes)} > ${cap} KB`);
};
console.log('Budgets (gzip):');
for (const f of htmlFiles) checkBudget(f, gz(f), f === '404.html' ? 40 : 28);
for (const f of cssFiles) checkBudget(f, gz(f), 22);
let jsTotal = 0;
for (const f of jsFiles) jsTotal += gz(f);
for (const dir of readdirSync(join(root, 'assets/vendor'), { withFileTypes: true })) {
  const vendorGz = (p) => (existsSync(join(root, p)) ? gz(p) : 0);
  if (dir.isDirectory() && dir.name === 'gsap') {
    for (const f of readdirSync(join(root, 'assets/vendor/gsap'))) jsTotal += vendorGz(`assets/vendor/gsap/${f}`);
  } else if (dir.isFile() && dir.name.endsWith('.js')) jsTotal += vendorGz(`assets/vendor/${dir.name}`);
}
// JS cap 240 KB per §7.1; WAIVED to 246 KB (W1, Three r176 split), then
// to 258 KB (W2, planet bg), 262 KB (W3, glyph mound), then 266 KB
// (W4, matrix intro pack, copied verbatim per owner instruction) —
// measured 262.5 KB gz. See docs/perf-log.md Waivers W1-W4.
checkBudget('JS total (app+vendor)', jsTotal, 266);
let appJs = 0;
for (const f of jsFiles) appJs += gz(f);
checkBudget('JS app code', appJs, 45); // §7.1 cap 35 KB, WAIVED to 44 KB (W3+W4), then 45 KB (W5, FIXES-4 pins 2026-12-30)
let fonts = 0;
if (existsSync(join(root, 'assets/fonts'))) {
  for (const f of readdirSync(join(root, 'assets/fonts'))) if (f.endsWith('.woff2')) fonts += size(`assets/fonts/${f}`);
}
console.log(`  fonts (raw): ${KB(fonts)} / 120 KB cap`);
if (fonts > 120 * 1024) fail(`fonts over budget: ${KB(fonts)}`);
for (const p of ['assets/img/poster-field.webp']) {
  if (existsSync(join(root, p))) checkBudget(p, size(p), 60);
}
if (existsSync(join(root, 'assets/img/work'))) {
  let shotTotal = 0;
  for (const f of readdirSync(join(root, 'assets/img/work'))) {
    const s = size(`assets/img/work/${f}`);
    shotTotal += s;
    if (s > 90 * 1024) fail(`screenshot over 90 KB: ${f} ${KB(s)}`);
  }
  console.log(`  screenshots total: ${KB(shotTotal)} / 450 KB cap`);
  if (shotTotal > 450 * 1024) fail(`screenshots total over budget: ${KB(shotTotal)}`);
}

/* 3. Honesty words (research) — allowlisted files only */
const BANNED = [/published/i, /publication/i, /\bjournal\b/i, /\bpresented\b/i];
const ALLOW = ['CONTENT.md', 'docs/ARCHITECTURE.md', 'docs/DESIGN.md', 'tools/check.mjs'];
const honestyFiles = [...htmlFiles, ...cssFiles, 'README.md'].filter((f) => !ALLOW.includes(f) && existsSync(join(root, f)));
for (const f of [...honestyFiles, ...jsFiles]) {
  // "published on GitHub" (Cake-Shop origin line) is the one allowlisted phrase.
  const text = read(f).replace(/published on GitHub/gi, 'posted on GitHub');
  for (const re of BANNED) {
    const m = text.match(re);
    if (m) fail(`${f}: banned honesty word "${m[0]}" (allowlist: ${ALLOW.join(', ')})`);
  }
}

/* 4. Reversed smoothstep in GLSL (undefined behaviour, §4.3) */
const REV = /smoothstep\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,/g;
for (const f of jsFiles) {
  const text = read(f);
  for (const m of text.matchAll(REV)) {
    if (parseFloat(m[1]) > parseFloat(m[2])) fail(`${f}: reversed smoothstep ${m[0]}`);
  }
}

/* 5. Amber uses <= 3 (token definition excluded) */
if (existsSync(join(root, 'index.html'))) {
  const uses = (read('index.html').match(/class="[^"]*\bamber\b/g) || []).length;
  console.log(`  amber class uses in index.html: ${uses} / 3`);
  if (uses > 3) fail(`amber uses ${uses} > 3`);
  const cssAmber = existsSync(join(root, 'assets/css/main.css'))
    ? (read('assets/css/main.css').match(/var\(--amber\)/g) || []).length
    : 0;
  console.log(`  var(--amber) in main.css: ${cssAmber} (definition + <=3 component uses expected)`);
  if (cssAmber > 4) fail(`var(--amber) component uses ${cssAmber} > 3 (+1 token def)`);
}

/* 6. Dead old URL must not appear anywhere shipped */
for (const f of [...htmlFiles, 'sitemap.xml', 'robots.txt', 'README.md'].filter((x) => existsSync(join(root, x)))) {
  if (read(f).includes('my-3d-scroll-based-website')) fail(`${f}: stale my-3d-scroll-based-website URL remains`);
}

if (failures.length) {
  console.error(`\nFAIL (${failures.length}):`);
  for (const f of failures) console.error('  - ' + f);
  process.exit(1);
}
console.log('\ncheck.mjs: PASS');
