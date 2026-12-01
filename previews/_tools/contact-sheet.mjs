#!/usr/bin/env node
// Build review contact sheets: each page's desktop first-screen shot next to its reference image.
//   node previews/_tools/contact-sheet.mjs            -> previews/_shots/contact-1.png ... (10 styles per sheet)
//   node previews/_tools/contact-sheet.mjs 01 02 17   -> only those styles, one sheet
// Run shoot.mjs first so previews/_shots/NN-slug-fold.png exists.

import { chromium } from 'playwright';
import { readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PREVIEWS = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = resolve(PREVIEWS, '..');
const SHOTS = join(PREVIEWS, '_shots');
const PER_SHEET = 10;

const all = readdirSync(join(ROOT, 'styles')).filter((f) => /^\d\d-.*\.md$/.test(f)).map((f) => f.replace(/\.md$/, '')).sort();
const filter = process.argv.slice(2);
const ids = filter.length ? all.filter((id) => filter.some((f) => id.startsWith(f))) : all;

const sheets = [];
for (let i = 0; i < ids.length; i += PER_SHEET) sheets.push(ids.slice(i, i + PER_SHEET));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
for (const [n, group] of sheets.entries()) {
  const rows = group.map((id) => {
    const shot = join(SHOTS, `${id}-fold.png`);
    const ref = join(ROOT, 'assets/references', `${id}.jpg`);
    return `<div class="row"><h2>${id}</h2>
      <div class="pair">
        ${existsSync(shot) ? `<img src="${pathToFileURL(shot).href}">` : '<div class="missing">no screenshot</div>'}
        <img src="${pathToFileURL(ref).href}">
      </div></div>`;
  }).join('');
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:16px;font:14px system-ui;background:#222;color:#eee}
    .row{margin-bottom:14px}.row h2{margin:0 0 4px;font-size:15px}
    .pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}
    .pair img{width:100%;height:340px;object-fit:contain;background:#111;display:block}
    .missing{height:340px;display:grid;place-items:center;background:#511}
  </style>${rows}`;
  const htmlPath = join(SHOTS, `contact-${n + 1}.html`);
  writeFileSync(htmlPath, html);
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
  const out = join(SHOTS, `contact-${n + 1}.png`);
  await page.screenshot({ path: out, fullPage: true });
  console.log(out);
}
await browser.close();
