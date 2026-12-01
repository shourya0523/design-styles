#!/usr/bin/env node
// Screenshot preview pages and check them.
//
//   node previews/_tools/shoot.mjs 50-neo-brutalism        one page
//   node previews/_tools/shoot.mjs 01-neoclassical 02-baroque
//   node previews/_tools/shoot.mjs all                      every previews/NN-slug/ page
//   node previews/_tools/shoot.mjs --file previews/index.html --out gallery   any html file
//
// For each page writes to previews/_shots/:
//   NN-slug-desktop.png   1280x800 viewport, full page
//   NN-slug-fold.png      1280x800 viewport only (used as gallery thumbnail)
//   NN-slug-mobile.png    390x844 viewport, full page
// and merges results into previews/_shots/report.json.
// Logs console errors, page errors, failed requests, and whether scrollWidth > clientWidth.
// Exit code is 1 if any page has errors or horizontal overflow.

import { chromium } from 'playwright';
import { readdirSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PREVIEWS = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = join(PREVIEWS, '_shots');
const REPORT = join(SHOTS, 'report.json');
const CONCURRENCY = 4;

const args = process.argv.slice(2);
let targets = [];
if (args[0] === '--file') {
  const out = args[args.indexOf('--out') + 1] || 'page';
  targets = [{ id: out, file: resolve(args[1]) }];
} else {
  const ids = args.length === 0 || args.includes('all')
    ? readdirSync(PREVIEWS).filter((d) => /^\d\d-/.test(d)).sort()
    : args.map((a) => a.replace(/\/$/, '').split('/').pop());
  targets = ids.map((id) => ({ id, file: join(PREVIEWS, id, 'index.html') }));
}
if (!targets.length) { console.error('No pages found.'); process.exit(2); }
mkdirSync(SHOTS, { recursive: true });

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
];

async function shoot(browser, { id, file }) {
  const result = { id, ok: true, errors: [], overflow: {}, shots: [] };
  if (!existsSync(file)) {
    result.ok = false; result.errors.push(`missing ${file}`); return result;
  }
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
      isMobile: vp.name === 'mobile',
      hasTouch: vp.name === 'mobile',
    });
    const page = await ctx.newPage();
    const tag = (m) => `[${vp.name}] ${m}`;
    page.on('console', (msg) => { if (msg.type() === 'error') result.errors.push(tag(`console: ${msg.text()}`)); });
    page.on('pageerror', (err) => result.errors.push(tag(`pageerror: ${err.message}`)));
    page.on('requestfailed', (req) => result.errors.push(tag(`requestfailed: ${req.url()} (${req.failure()?.errorText})`)));

    try {
      await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle', timeout: 20000 });
    } catch (e) {
      result.errors.push(tag(`load: ${e.message.split('\n')[0]}`));
    }
    await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
    await page.waitForTimeout(400);
    // Generators (Paper Shaders, DiceBear, Rough.js…) set <html data-gen="ok"> when they finish, "fallback" when they fail.
    await page.waitForFunction(() => !document.querySelector('script[type=module]') || document.documentElement.dataset.gen, null, { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(600);
    result.gen = await page.evaluate(() => ({ state: document.documentElement.dataset.gen || (document.querySelector('script[type=module]') ? 'pending' : 'none'), canvases: document.querySelectorAll('canvas').length }));
    if (result.gen.state === 'fallback' || result.gen.state === 'pending') result.errors.push(tag(`generator: ${result.gen.state}`));

    const ov = await page.evaluate(() => {
      const de = document.documentElement;
      // Also find the widest offenders so the fix is obvious.
      const vw = de.clientWidth;
      const culprits = [];
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect();
        if (r.right > vw + 1 && r.width > 0) {
          const cs = getComputedStyle(el);
          if (cs.position === 'fixed') continue;
          culprits.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} right=${Math.round(r.right)}`);
        }
      }
      return { scrollWidth: de.scrollWidth, clientWidth: vw, overflow: de.scrollWidth > vw, culprits: culprits.slice(0, 5) };
    });
    result.overflow[vp.name] = ov;
    if (ov.overflow) { result.ok = false; }

    const full = join(SHOTS, `${id}-${vp.name}.png`);
    await page.screenshot({ path: full, fullPage: true, animations: 'disabled' });
    result.shots.push(full);
    if (vp.name === 'desktop') {
      const fold = join(SHOTS, `${id}-fold.png`);
      await page.screenshot({ path: fold, fullPage: false, animations: 'disabled' });
      result.shots.push(fold);
    }
    await ctx.close();
  }
  if (result.errors.length) result.ok = false;
  return result;
}

const browser = await chromium.launch();
const results = [];
const queue = [...targets];
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
  while (queue.length) {
    const t = queue.shift();
    const r = await shoot(browser, t);
    results.push(r);
    const ovm = r.overflow.mobile, ovd = r.overflow.desktop;
    console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.id}  ` +
      `overflow@390: ${ovm ? (ovm.overflow ? `YES (${ovm.scrollWidth}>${ovm.clientWidth})` : 'no') : '?'}  ` +
      `overflow@1280: ${ovd ? (ovd.overflow ? 'YES' : 'no') : '?'}  gen: ${r.gen?.state ?? '?'} (${r.gen?.canvases ?? 0} canvas)  errors: ${r.errors.length}`);
    for (const e of r.errors) console.log(`     ${e}`);
    if (ovm?.overflow) for (const c of ovm.culprits) console.log(`     wide @390: ${c}`);
    for (const s of r.shots) console.log(`     shot: ${s}`);
  }
}));
await browser.close();

let report = {};
try { report = JSON.parse(readFileSync(REPORT, 'utf8')); } catch {}
for (const r of results) report[r.id] = { ok: r.ok, errors: r.errors, overflow: r.overflow, gen: r.gen, at: new Date().toISOString() };
writeFileSync(REPORT, JSON.stringify(report, null, 2));

const bad = results.filter((r) => !r.ok);
console.log(`\n${results.length - bad.length}/${results.length} clean.` + (bad.length ? ` Issues: ${bad.map((b) => b.id).join(', ')}` : ''));
process.exit(bad.length ? 1 : 0);
