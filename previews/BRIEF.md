# Brief: one Lumen landing page per design style

Every page has the same content and structure. Only the style changes. Library root: `~/Desktop/Claude/skills/design-styles/` (all paths below are relative to it).

## Read first
1. `previews/_shared/content.md`: the copy. Use it word for word.
2. `previews/_template/index.html`: the markup and base layout.
3. `previews/50-neo-brutalism/index.html`: the worked example. Copy how it's put together, not how it looks.
4. For each style: `styles/NN-slug.md` (the whole spec) and `tokens/NN-slug.css`. Open `assets/references/NN-slug.jpg` and look at it.

## Build
1. **Copy** `previews/_template/index.html` to `previews/NN-slug/index.html`. Replace `STYLE NAME` in `<title>` and the meta description, and replace `NN-slug` in the token `<link>`.
2. **Don't change content or order.** Keep every section, heading, sentence, button label, and class name. You may:
   - add wrapper `<div>`s, decorative elements marked `aria-hidden="true"`, inline `<svg>`, and extra classes;
   - add small decorative words inside the hero visual only, such as a window title bar like "lumen.app".
   You may not reword, add, or drop copy.
3. **Leave `<style id="base">` alone.** Put all style CSS in `<style id="style">`, which loads after base and overrides it. No `style=""` attributes.
4. **Use tokens.** Write colours, fonts, radii, borders, and shadows as `var(--color-*)`, `var(--font-*)`, `var(--radius-*)`, `var(--border)`, `var(--shadow)`.
   - If a token fails contrast in a spot you need, or the spec calls for a value the token file doesn't have (a second shadow, a hover colour), declare a page-local custom property at the top of the style block, such as `:root{ --ink-strong:#1a1a1a; }`, and note it as a compromise.
   - A few token files have signature snippets that use `var(--line)`/`var(--ink)` instead of `var(--color-line)`. Don't fix the token file. Restate what you need in your page.
5. **Signature move.** Apply the snippet from the spec's "Applying it to UI" section to the parts it fits: buttons, cards, plans, the note. Then apply the spec's shapes, radii, borders, shadows, type (display font for headings, body font for text), and layout notes. One or two signature moves done well beat many motifs.
6. **Textures.** Pick 1–2 from the spec's Textures section:
   - Hero Patterns: `url('../../assets/textures/hero-patterns/NN-slug/<name>.svg')`
   - Transparent Textures overlay: `url('../../assets/textures/transparent-textures/<name>.png')`
   - pattern.css: link `../../assets/textures/pattern-css/pattern.min.css` and use its classes on decorative elements only.
   - Photo: `url('../../assets/textures/photo/<name>.jpg')`

   Keep textures low opacity, behind content, and decorative. Never put a full-strength texture behind body text. Put texture on section backgrounds, a pseudo-element layer, or the hero visual, and keep text on a solid `--color-bg` or `--color-surface`, or a texture faint enough to keep 4.5:1.
7. **Hero visual.** The `.hero__visual` holds a `.note` (an app window or note card). Restyle it and its surroundings to fit the style, using CSS, inline SVG, and the style's textures and patterns. Never use the reference JPG, never try to reproduce it, and never use a hotlinked image.
8. **No build step and no npm.** Google Fonts come from the token file's `@import`. That's fine.
   - **Font weights (lesson from the pilot).** Most token files load only the default weight, so `font-weight:700` comes out as a smeared faux-bold. If you use extra weights or italics, add one `<link>` right after the token link. Load the same families with the weights you use, as `50-neo-brutalism` does. Don't add font families the spec doesn't list.
   - Use a CDN `<script>` only if the style's spec or `generators/GENERATORS.md` lists that library for the style (Rough.js, Rough Notation, a Paper Shaders vanilla build). Pin an exact version (`…@4.6.6/…`).
   - Treat it as progressive enhancement. The page must look complete with the script blocked: wrap calls in `if (window.rough) {…}` and `try/catch`.
9. **Accessibility.**
   - Body text needs at least 4.5:1 contrast against what's behind it. Large display text needs at least 3:1.
   - Buttons and links need a clearly visible `:focus-visible` state in the style's colours. Don't remove the outline without a replacement.
   - Any animation or transition beyond a 0.2s hover goes inside `@media (prefers-reduced-motion: no-preference)`, or is turned off under `reduce`.
   - Decorative SVG and shapes get `aria-hidden="true"`.
10. **Mobile.** Nothing may scroll sideways at 390px.
    - Watch out for big display type (use `clamp()` and `overflow-wrap`), rotated elements, absolutely positioned decorations (clip them inside an `overflow:hidden` parent), wide letter-spacing, and fixed widths.
    - Base CSS hides nav links under 640px. That's intended.
11. **Credits.** Rewrite the `.footer__credits` line to name what you used:
    - "Hero Patterns by Steve Schoger (CC BY 4.0)" if you used one;
    - the Transparent Textures overlay, as "<texture> from Transparent Textures (by <author>, CC BY-SA 3.0)". The authors aren't in the repo, so write "author via transparenttextures.com" if you don't know the name;
    - any CDN library and its licence.

    Poly Haven (CC0) needs no credit, but naming it is fine.

## Boundaries
- Write only inside `previews/NN-slug/` for your assigned styles. Nothing else.
- Never edit `styles/`, `tokens/`, `assets/`, `previews/_template/`, `previews/_shared/`, `previews/_tools/`, `previews/BRIEF.md`, or another style's folder.
- `previews/_shots/` is written by the screenshot script. Don't write there by hand.

## Check (after every page)
```bash
node previews/_tools/shoot.mjs NN-slug
```
Run it from the library root. It writes three images to `previews/_shots/`: `NN-slug-desktop.png` (full page, 1280 wide), `NN-slug-fold.png` (first screen), and `NN-slug-mobile.png` (full page, 390 wide). It prints console errors, failed requests, and horizontal overflow, with the elements causing it.

Open the desktop and mobile screenshots with the Read tool and compare them with `assets/references/NN-slug.jpg`.

## Done means
- The script prints `OK` for the page: no console or page errors, no failed requests, no overflow at 390px.
- Side by side with the reference image, someone would name the style: palette, type, shapes, and signature move all read correctly.
- Copy and section order match `content.md` exactly.
- Body text contrast is at least 4.5:1, focus states are visible, and motion respects reduced-motion.

## Report format (one line per style)
```
NN-slug | done|blocked | textures: <files used> | library: <name@version or none> | compromise: <short note or none>
```
