# Brief, round 2: real generators and a texture pass

Round 1 built every page by hand. Every texture was a stock tile, and every character, aurora and painting was drawn by hand. In round 2 each page uses the open-source generator its spec now names, and the stock textures get replaced with ones that belong to the style. Library root: `~/Desktop/Claude/skills/design-styles/` (all paths below are relative to it).

Everything in `previews/BRIEF.md` still applies: the content and order, the base block, tokens, accessibility, mobile, the boundaries and the check script. This brief only adds to it.

## Read first
1. `styles/NN-slug.md` → the new **Build recipe** section. This is your instruction for the page: the generator, its settings, the texture layers, and what to skip.
2. `generators/GENERATORS.md` → **No-build recipes (tested)**. Copy the loader snippets from here. They are pinned and they work.
3. The two worked examples. Read their `<style id="style">` and the `<script type="module">` at the end:
   - `previews/03-aurora/index.html`: Paper Shaders `MeshGradient` in the hero and the CTA. The CSS gradient is the fallback, and a scrim keeps text contrast.
   - `previews/07-anthropomorphic/index.html`: a DiceBear cast peeking over the note, with the hand-drawn SVG as fallback and procedural SVG grain.

## Do
1. **Add the generator the recipe names**, with its settings. Put it in a `<script type="module">` just before `</body>`.
   - **Colours.** Read them from tokens with `t()`; never retype hex values.
   - **Reduced motion.** `const still = matchMedia('(prefers-reduced-motion: reduce)').matches`. Shaders get `speed: still ? 0 : x`.
   - **Status flag.** Set `document.documentElement.dataset.gen = 'ok'` once everything has drawn, and `'fallback'` in the `catch`. `shoot.mjs` now waits for this flag and fails the page on `pending` or `fallback`.
   - **Fallback first.** Whatever you had in round 1 (CSS gradient, inline SVG) stays as the fallback. Hide it with `:has(.fx--on)` or a class once the generator has drawn.
   - **Recipe is a starting point.** You may tune the numbers. If the recipe looks worse than round 1 after honest tuning, keep round 1 for that element and say so in the report. Don't force it.
2. **Do the texture pass.**
   - Remove every tile the recipe's **Skip** line names.
   - Use at most one Hero Pattern per page, and only if it's the style's real motif.
   - Add the texture layers the recipe lists:
     - procedural SVG grain, tuned per style (`baseFrequency`, ink colour, blend mode, opacity);
     - Paper Shaders `PaperTexture` or `GrainGradient` where named;
     - Poly Haven photos where named;
     - your own motif tile (an inline SVG data URI) where named.
   - Textures should be noticeable. Round 1's were too faint to matter. They still stay out from behind body text, unless the text sits on a solid surface or a scrim.
   - **Don't stack SVG grain over a shader.** It greys the shader out. Use the shader's own `grainOverlay` / `noise` prop instead. This was the lesson from the Aurora pilot.
3. **Contrast over shaders.** Text never sits directly on a moving shader. Put the copy on a surface, or add a scrim gradient on the copy side, as 03-aurora does. Check 4.5:1 against the brightest colour that can pass behind the text.
4. **Limits.**
   - At most 3 WebGL canvases per page.
   - No CSS frameworks that restyle global elements (98.css, 7.css, NES.css): build that chrome yourself.
   - Load only libraries the spec's Build recipe names, from the exact URLs in GENERATORS.md.
5. **Credits.** Rewrite `.footer__credits` to name what the page now uses:
   - the generator and its licence (React MIT too when Paper Shaders is used);
   - the DiceBear style and its artwork licence;
   - any remaining Hero Pattern or Transparent Texture, with its credit;
   - "procedural SVG noise" for grain.

   Drop credits for anything you removed.

## Check (after every page)
```bash
node previews/_tools/shoot.mjs NN-slug
```
It must print `OK` with `gen: ok`, or `gen: none` for the styles whose recipe says "None needed". Then open the fold, desktop and mobile screenshots and compare them with `assets/references/NN-slug.jpg`. Ask yourself whether the generator made it read more like the style than round 1 did.

## Report (one line per style)
```
NN-slug | done|kept-round-1|blocked | generator: <lib + component, or none> | textures: <layers now used> | removed: <tiles removed> | note: <tuning or problems>
```
