#!/usr/bin/env node
// Build previews/index.html: a searchable gallery of all style previews.
//   node previews/_tools/build-gallery.mjs
// Reads style names/essences and moods from SKILL.md, and makes 640x400 JPEG thumbnails
// from previews/_shots/NN-slug-fold.png (run shoot.mjs all first) into previews/_shots/thumbs/.

import { chromium } from 'playwright';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PREVIEWS = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = resolve(PREVIEWS, '..');
const SHOTS = join(PREVIEWS, '_shots');
const THUMBS = join(SHOTS, 'thumbs');
mkdirSync(THUMBS, { recursive: true });

const skill = readFileSync(join(ROOT, 'SKILL.md'), 'utf8');

// Index rows: | 01 | [Neoclassical](styles/01-neoclassical.md) | Essence |
const styles = [...skill.matchAll(/^\| (\d\d) \| \[([^\]]+)\]\(styles\/([^)]+)\.md\) \| (.+?) \|$/gm)]
  .map(([, num, name, slug, essence]) => ({ num, name, slug, essence, moods: [] }));

// Mood picker rows: | Luxury, prestige, editorial | 10 Luxury Typography, 30 Tenebrism, ... |
const moodBlock = skill.split('## Mood picker')[1].split('## Index')[0];
const moods = [];
for (const [, label, list] of moodBlock.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|$/gm)) {
  if (label.startsWith('Mood') || label.startsWith('---')) continue;
  const short = label.split(',')[0].trim();
  moods.push(short);
  for (const n of list.matchAll(/\b(\d{1,2})\b/g)) {
    const s = styles.find((x) => +x.num === +n[1]);
    if (s && !s.moods.includes(short)) s.moods.push(short);
  }
}

// Thumbnails
const browser = await chromium.launch();
// Open each 1280x800 PNG directly at half device scale -> 640x400 JPEG.
// (setContent + file:// <img> fails: about:blank pages can't load local files.)
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.5 });
for (const s of styles) {
  const fold = join(SHOTS, `${s.slug}-fold.png`);
  s.thumb = existsSync(fold) ? `_shots/thumbs/${s.slug}.jpg` : null;
  s.built = existsSync(join(PREVIEWS, s.slug, 'index.html'));
  if (!s.thumb) continue;
  await page.goto(pathToFileURL(fold).href, { waitUntil: 'load' });
  await page.addStyleTag({ content: 'html,body{margin:0;background:#fff}img{width:1280px;height:800px;display:block}' });
  await page.screenshot({ path: join(THUMBS, `${s.slug}.jpg`), type: 'jpeg', quality: 78 });
}
await browser.close();

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const cards = styles.map((s) => `
      <li class="card" data-search="${esc(`${s.num} ${s.name} ${s.essence} ${s.moods.join(' ')}`.toLowerCase())}" data-moods="${esc(s.moods.join('|'))}">
        <a class="card__link" href="${s.slug}/index.html">
          <div class="card__thumb">${s.thumb ? `<img src="${s.thumb}" alt="" loading="lazy" width="640" height="400">` : '<span>No screenshot yet</span>'}</div>
          <div class="card__body">
            <p class="card__num">${s.num}</p>
            <h2 class="card__name">${esc(s.name)}</h2>
            <p class="card__essence">${esc(s.essence)}</p>
          </div>
        </a>
      </li>`).join('');

const chips = ['All', ...moods].map((m, i) =>
  `<button type="button" class="chip" aria-pressed="${i === 0}" data-mood="${i === 0 ? '' : esc(m)}">${esc(m)}</button>`).join('\n        ');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lumen in 50 design styles</title>
  <meta name="description" content="One landing page for a fictional note app, rendered in 50 design styles.">
  <style>
    :root { --bg:#f6f5f2; --surface:#fff; --ink:#1b1b1b; --muted:#5c5a55; --line:#dcd9d2; --accent:#2f5bea; }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif; }
    .wrap { width: min(100% - 2rem, 80rem); margin-inline: auto; }
    header { padding: 3rem 0 1.5rem; }
    h1 { font-size: clamp(1.8rem, 5vw, 2.8rem); line-height: 1.1; margin: 0 0 .5rem; letter-spacing: -.02em; }
    .lede { color: var(--muted); max-width: 60ch; margin: 0; }
    .tools { position: sticky; top: 0; z-index: 2; background: color-mix(in srgb, var(--bg) 92%, transparent);
             backdrop-filter: blur(8px); padding: 1rem 0; border-bottom: 1px solid var(--line); }
    .search { display: flex; gap: .75rem; align-items: center; flex-wrap: wrap; }
    .search input { flex: 1 1 16rem; min-width: 0; font: inherit; padding: .7rem 1rem; border: 1px solid var(--line);
                    border-radius: 10px; background: var(--surface); color: var(--ink); }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    .count { color: var(--muted); font-size: .9rem; white-space: nowrap; }
    .chips { display: flex; gap: .5rem; margin-top: .75rem; overflow-x: auto; padding-bottom: .25rem; scrollbar-width: thin; }
    .chip { flex: none; font: inherit; font-size: .85rem; padding: .35rem .8rem; border-radius: 999px; cursor: pointer;
            border: 1px solid var(--line); background: var(--surface); color: var(--ink); }
    .chip[aria-pressed="true"] { background: var(--ink); color: var(--surface); border-color: var(--ink); }
    :is(input, .chip, .card__link):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
    .grid { list-style: none; padding: 1.5rem 0 4rem; margin: 0; display: grid; gap: 1.25rem;
            grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr)); }
    .card__link { display: block; height: 100%; text-decoration: none; color: inherit; background: var(--surface);
                  border: 1px solid var(--line); border-radius: 14px; overflow: hidden; transition: transform .15s, box-shadow .15s; }
    .card__link:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(0,0,0,.08); }
    @media (prefers-reduced-motion: reduce) { .card__link { transition: none; } .card__link:hover { transform: none; } }
    .card__thumb { aspect-ratio: 16 / 10; background: #e9e7e2; display: grid; place-items: center; color: var(--muted); font-size: .9rem; border-bottom: 1px solid var(--line); }
    .card__thumb img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
    .card__body { padding: .9rem 1rem 1.1rem; }
    .card__num { margin: 0; font-size: .8rem; color: var(--muted); font-variant-numeric: tabular-nums; }
    .card__name { margin: .1rem 0 .3rem; font-size: 1.1rem; }
    .card__essence { margin: 0; font-size: .9rem; color: var(--muted); }
    .empty { padding: 3rem 0; color: var(--muted); }
    footer { padding: 2rem 0 3rem; color: var(--muted); font-size: .85rem; border-top: 1px solid var(--line); }
  </style>
</head>
<body>
  <header class="wrap">
    <h1>Lumen in 50 design styles</h1>
    <p class="lede">The same landing page for a fictional note-taking app, rebuilt in each style from the library. Same copy and structure every time, so only the style changes.</p>
  </header>
  <div class="tools">
    <div class="wrap">
      <div class="search" role="search">
        <label for="q" class="sr-only">Search styles</label>
        <input id="q" type="search" placeholder="Search by name, number, or mood, e.g. “retro” or “17”" autocomplete="off">
        <span class="count" id="count" aria-live="polite">${styles.length} styles</span>
      </div>
      <div class="chips" role="group" aria-label="Filter by mood">
        ${chips}
      </div>
    </div>
  </div>
  <main class="wrap">
    <ul class="grid" id="grid">${cards}
    </ul>
    <p class="empty" id="empty" hidden>No styles match. Try a different word.</p>
  </main>
  <footer class="wrap">
    Lumen is fictional. Each preview's footer credits the open-source generators (Paper Shaders, DiceBear, Rough.js, p5.js, css-doodle and others) and the textures it uses.
  </footer>
  <script>
    const q = document.getElementById('q'), cards = [...document.querySelectorAll('.card')];
    const chips = [...document.querySelectorAll('.chip')], count = document.getElementById('count'), empty = document.getElementById('empty');
    let mood = '';
    function apply() {
      const terms = q.value.toLowerCase().trim().split(/\\s+/).filter(Boolean);
      let n = 0;
      for (const c of cards) {
        const show = terms.every((t) => c.dataset.search.includes(t)) && (!mood || c.dataset.moods.split('|').includes(mood));
        c.hidden = !show; if (show) n++;
      }
      count.textContent = n + (n === 1 ? ' style' : ' styles');
      empty.hidden = n > 0;
    }
    q.addEventListener('input', apply);
    for (const chip of chips) chip.addEventListener('click', () => {
      mood = chip.dataset.mood;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      apply();
    });
  </script>
</body>
</html>
`;
writeFileSync(join(PREVIEWS, 'index.html'), html);
console.log(`Wrote previews/index.html with ${styles.length} cards (${styles.filter((s) => s.thumb).length} with thumbnails, ${styles.filter((s) => s.built).length} pages built).`);
