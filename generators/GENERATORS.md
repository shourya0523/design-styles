# Textures & style generators

Everything here is an existing open-source library or free asset source. Credits and licences: `assets/textures/CREDITS.md`.

## No-build recipes (tested)
These snippets work in a plain HTML file opened from disk or from any static server: no npm and no bundler. Each style's spec has a **Build recipe** section saying which of them to use and with what settings. All URLs are pinned. Every snippet below was rendered in headless Chromium in December 2026 with no console errors.

**Rules for every generator**
- **Progressive enhancement.** Without the script, the page must still look finished. Put a CSS fallback (a gradient, a stock texture or inline SVG) on the element the script draws into. Wrap every call in `try { … } catch {}`.
- **Read colours from tokens; never retype hex values.** Use `const t = n => getComputedStyle(document.documentElement).getPropertyValue('--color-' + n).trim();`, then `t('primary')`.
- **Reduced motion.** Set `const still = matchMedia('(prefers-reduced-motion: reduce)').matches;`. Animate only when `!still`. Shaders get `speed: still ? 0 : x`.
- **Keep it decorative.** Containers get `aria-hidden="true"`. Never put body text on top of a moving shader. Use at most 3 WebGL canvases per page, since browsers cap live contexts.
- **Credit.** Name the library and its licence in the page footer. Generated artwork may carry its own licence (DiceBear styles, OpenMoji).

### Paper Shaders: GPU backgrounds, textures, metal, dither (Apache-2.0)
The vanilla package needs hand-set uniforms. The React build applies each shader's default preset for you, and esm.sh serves it with React in one pinned request chain.
```html
<div class="fx fx-hero" aria-hidden="true"></div>  <!-- position:absolute; inset:0 inside a positioned parent, with a CSS fallback background -->
<script type="module">
const t = n => getComputedStyle(document.documentElement).getPropertyValue('--color-' + n).trim();
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
try {
  const [{ createElement: h }, { createRoot }, P] = await Promise.all([
    import('https://esm.sh/react@19.2.0'),
    import('https://esm.sh/react-dom@19.2.0/client'),
    import('https://esm.sh/@paper-design/shaders-react@0.0.82?deps=react@19.2.0,react-dom@19.2.0'),
  ]);
  const mount = (sel, name, props) => document.querySelectorAll(sel).forEach((el) => {
    createRoot(el).render(h(P[name], { speed: 0, style: { position: 'absolute', inset: 0 }, ...props }));
    el.classList.add('fx--on');                       // lets CSS drop the fallback once the canvas is in
  });
  mount('.fx-hero', 'MeshGradient', { colors: [t('primary'), t('secondary'), t('accent'), t('bg')], distortion: 0.8, swirl: 0.35, speed: still ? 0 : 0.25 });
} catch (e) { /* fallback stays */ }
</script>
```
Props per component (prefix-free; anything omitted uses the default preset):

| Component | Key props | Good for |
|---|---|---|
| `MeshGradient` | `colors[]`, `distortion` 0–1, `swirl` 0–1, `grainOverlay` 0–1 | aurora, glass backdrops, bento tiles |
| `StaticMeshGradient` | `colors[]`, `waveX`, `waveY`, `mixing`, `grainOverlay` | ethereal haze (no animation cost) |
| `GrainGradient` | `colorBack`, `colors[]`, `shape` (`wave` `dots` `truchet` `corners` `ripple` `blob` `sphere`), `softness`, `intensity`, `noise` | sunsets, grainy risograph light |
| `PaperTexture` | `colorBack`, `colorPaper`, `colorShadow` (tints the whole sheet: pick a warm token close to the paper; `line` can grey it, a saturated accent turns it pink), `roughness`, `fiber`, `folds`, `wrinkles`, `crumples`, `drops`, `seed` | real paper surface: washi, parchment, notebook |
| `GodRays` | `colorBack`, `colors[]`, `colorBloom` (always set it: default is purple), `offsetX`, `offsetY`, `density`, `intensity`, `bloom` | sunbursts, a shaft of light, cathedral glow |
| `LiquidMetal` | `colorBack`, `colorTint`, `shape` (`circle` `daisy` `diamond` `metaballs` `none`), `repetition`, `distortion`, `scale` (default draws small; ~1.6–1.9 fills a box) | chrome, gold, brass objects |
| `Dithering` | `colorBack`, `colorFront`, `shape` (`simplex` `warp` `dots` `wave` `ripple` `swirl` `sphere`), `type` (`random` `2x2` `4x4` `8x8`), `size` | halftone poster panels, 1-bit art |
| `DotGrid` | `colorBack`, `colorFill`, `colorStroke`, `size`, `gapX`, `gapY`, `shape` (`circle` `diamond` `square` `triangle`) | ben-day dots, dot-matrix grids |
| `Warp` | `colors[]`, `shape` (`checks` `stripes` `edge`), `distortion`, `swirl`, `proportion` | melting skies, banded retro suns |
| `Water` | `colorBack`, `colorHighlight`, `caustic`, `waves`, `highlights` | sea surface, aqua gloss |
| `NeuroNoise` | `colorBack`, `colorMid`, `colorFront`, `brightness`, `contrast` | neon neural-net glow |
| `Metaballs` | `colorBack`, `colors[]`, `count`, `size`, `scale` (try `size: 1, scale: 1.6`) | lava lamps, blobby bodies |
| `SmokeRing` | `colorBack`, `colors[]`, `radius`, `thickness`, `noiseScale` | magic circles, portals |

### DiceBear: generated characters (MIT code; artwork licence per style)
Load the single style package (`@dicebear/<style>@9.4.2/+esm`), not the whole collection, and pass the imported namespace to `createAvatar`. The artwork licence, from each style's metadata, is listed with it:
- `thumbs`: CC0
- `pixel-art`: CC0
- `notionists`: CC0
- `open-peeps`: CC0
- `fun-emoji`: CC BY 4.0, credit Davis Uche
- `big-smile`: CC BY 4.0, credit Ashley Seo
- `bottts`: "free for personal and commercial use", by Pablo Stanley
```html
<div class="cast" aria-hidden="true"></div>
<script type="module">
const t = n => getComputedStyle(document.documentElement).getPropertyValue('--color-' + n).trim();
try {
  const { createAvatar } = await import('https://cdn.jsdelivr.net/npm/@dicebear/core@9.4.2/+esm');
  const thumbs = await import('https://cdn.jsdelivr.net/npm/@dicebear/thumbs@9.4.2/+esm');   // a style package IS the style: import the namespace, not { thumbs }
  const hex = n => t(n).replace('#', '');
  document.querySelector('.cast').innerHTML = ['Lumen', 'Note', 'Sync'].map((seed, i) =>
    createAvatar(thumbs, { seed, size: 96, backgroundColor: ['transparent'], shapeColor: [hex(['primary', 'secondary', 'accent'][i])], eyesColor: [hex('ink')], mouthColor: [hex('ink')] }).toString()).join('');
} catch (e) {}
</script>
```
A seed always gives the same character, so screenshots are stable. Each style takes its own colour options, such as `shapeColor`, `eyesColor` or `hairColor`, and part lists such as `eyes: [...]` / `mouth: [...]` to rule out expressions that don't fit (a grumpy face on a kawaii page). See the style's page at dicebear.com/styles.

**Animating DiceBear characters.** The output SVG has no stable class names, so CSS can't reach an eye or an arm. Animate in two layers instead:
- **Whole body, in CSS.** Wrap each character in its own element (`<span class="mate">`) and animate the wrapper with `translate`/`scale` (bob, squash, peek). Keep `rotate` in `transform` so the two compose. Give each character its own duration and a negative delay so they don't move in lockstep.
- **Face parts, by re-rendering.** `createAvatar` is synchronous and cheap. Keep each character's options in a state object and call it again with one option changed:
  - **blink:** swap the eyes to a closed variant for about 140 ms on a random 2–6 s timer per character;
  - **smile:** swap the mouth on `pointerenter`/`focusin` of the surrounding area;
  - **gaze:** set `faceOffsetX/Y` from the pointer position, re-rendering at most once per animation frame and only when the rounded offset changes.
- **Reduced motion:** skip the CSS motion, blinks and gaze; keep the hover smile, because it is a state change, not motion.
- **Mirroring:** use the core `flip: true` option instead of `scaleX(-1)`, and negate the gaze X for flipped characters.
- **Thumbs variants:**
  - closed eyes are `variant2W*`; calm open eyes are `variant5W14`;
  - `mouth: variant2` is the big smile;
  - `faceOffsetX/Y` range from -15 to 15.
- Worked example: `previews/07-anthropomorphic`.

### Rough.js and Rough Notation: hand-drawn strokes (MIT)
```js
const { default: rough } = await import('https://cdn.jsdelivr.net/npm/roughjs@4.6.6/+esm');
// draw into an absolutely positioned <svg aria-hidden="true"> that is sized to its parent
const rc = rough.svg(svg); svg.append(rc.rectangle(4, 4, w - 8, h - 8, { stroke: t('ink'), roughness: 1.6, bowing: 1.2 }));
const { annotate } = await import('https://cdn.jsdelivr.net/npm/rough-notation@0.5.1/+esm');
annotate(el, { type: 'underline', color: t('accent'), animate: !still }).show();   // also highlight, circle, box, bracket, strike-through
```
Redraw on `resize` (debounced). Rough.js measures the element, so wait for `document.fonts.ready` first.

### css-doodle: generative CSS grids (MIT)
```html
<script type="module" src="https://cdn.jsdelivr.net/npm/css-doodle@0.42.4/css-doodle.min.js"></script>
<css-doodle aria-hidden="true">
  :doodle { @grid: 7 / 100%; }
  background: @pick(var(--color-primary), var(--color-secondary), var(--color-accent));
  clip-path: @pick(circle(40%), polygon(50% 0, 100% 100%, 0 100%), inset(35% 0));
  transform: rotate(@r(360deg)) scale(@r(.4, .9));
</css-doodle>
```
Give the element a fixed size and a fallback background, because the custom element is empty until the script runs.

### p5.js: painterly generative canvases (LGPL-2.1; loading the unmodified file from a CDN is fine)
```html
<script src="https://cdn.jsdelivr.net/npm/p5@2.0.5/lib/p5.min.js"></script>
<script>
try { new p5((p) => { p.setup = () => {
  const host = document.querySelector('.paint'); const c = p.createCanvas(host.clientWidth, host.clientHeight); c.parent(host);
  p.randomSeed(7); p.noiseSeed(7); p.noStroke(); p.noLoop();      // seeded and static: same image every load
  /* draw dots with p.noise() flow fields and p.lerpColor() between token colours */
}; }); } catch (e) {}
</script>
```

### Smaller helpers
| Library | Import | Use |
|---|---|---|
| d3-delaunay 6.0.6 (ISC) | `import { Delaunay } from 'https://cdn.jsdelivr.net/npm/d3-delaunay@6.0.6/+esm'` | `Delaunay.from(points).voronoi([x0,y0,x1,y1]).renderCell(i)`: stained glass, mosaics, stipple cells |
| blobshape 1.0.0 (MIT) | `import blobshape from 'https://esm.sh/blobshape@1.0.0'` | `blobshape({ size: 200, growth: 6, edges: 8, seed: 7 }).path`: organic pebbles, bodies, frames |
| Splitting 1.1.0 (MIT) | `import Splitting from 'https://cdn.jsdelivr.net/npm/splitting@1.1.0/+esm'` | `Splitting({ target: el, by: 'chars' })` wraps each letter in `.char` with `--char-index`, for per-letter type. Also include `splitting@1.1.0/dist/splitting.css`. |
| PowerGlitch 2.5.0 (MIT) | `import { PowerGlitch } from 'https://cdn.jsdelivr.net/npm/powerglitch@2.5.0/+esm'` | `PowerGlitch.glitch(el, { playMode: 'hover' })`. Skip it when `still`. |
| OpenMoji 17.0.0 (CC BY-SA 4.0) | `<img src="https://cdn.jsdelivr.net/npm/openmoji@17.0.0/color/svg/1F4A1.svg" alt="">` | pictograms by Unicode code point, for rebus swaps. Credit "OpenMoji (CC BY-SA 4.0)". |

### Procedural grain with no JavaScript (SVG `feTurbulence`)
This replaces generic noise PNGs. It's tuned per style: `baseFrequency` sets the grain size (0.5 coarse, 1.2 fine), and the colour matrix's last column sets ink and alpha.
```css
.grain::before{
  content:""; position:absolute; inset:0; pointer-events:none; opacity:.28; mix-blend-mode:multiply;  /* screen or soft-light on dark styles */
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .2 0 0 0 0 .15 0 0 0 0 .1 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```
- `type='turbulence'` with a low `baseFrequency` (.02–.05) gives marbling, smoke and water-stain veins.
- `stitchTiles='stitch'` keeps the tile seamless.

### Shaders paint opaque canvases
`Dithering`, `DotGrid`, `Water` and most other components fill their whole box, so they fully cover the CSS fallback underneath. That's intended. Fade a band's edges with `mask-image: linear-gradient(...)` on the container, otherwise the horizon reads as a hard cut.

### Opacity on dark styles
`soft-light`, `overlay` and `multiply` photo or texture layers lose most of their effect on near-black (and `multiply` on pale) backgrounds. On dark styles, use 35–40% where a light style would use 15%, or switch to `screen` at a lower opacity. Always check the screenshot: a layer you can't see is a layer you don't need.

### Motif tiles of your own (inline SVG data URI)
When a style's motif isn't in Hero Patterns, draw one tile in SVG and repeat it with `background-image`. Examples: rivets for steampunk, scallops for coquette, pinstripes for nautical, gingham for cottagecore. It costs nothing, matches the palette exactly, and doesn't look like stock.

## Texture sources

| Source | What it gives you | Licence | In this folder |
|---|---|---|---|
| [Hero Patterns](https://heropatterns.com) + [`hero-patterns`](https://www.npmjs.com/package/hero-patterns) | 87 SVG patterns, recolourable via one function per pattern | patterns CC BY 4.0 (credit Steve Schoger), package MIT | `assets/textures/hero-patterns/NN-slug/*.svg`, already recoloured per style |
| [Transparent Textures](https://www.transparenttextures.com) | ~400 transparent PNG overlays: paper, linen, leather, concrete, wood, stardust, plaid | mostly CC BY-SA 3.0, credit per pattern | `assets/textures/transparent-textures/*.png` (88 picked) |
| [pattern.css](https://bansal.io/pattern-css) | CSS-only dots, grids, checks, stripes, zigzags, triangles | MIT | `assets/textures/pattern-css/pattern.min.css` |
| [Poly Haven](https://polyhaven.com/textures) | photographic PBR textures (marble, oak, velvet, leather, concrete, terrazzo, denim) | CC0 | `assets/textures/photo/*.jpg` (22, 1K) |
| [ambientCG](https://ambientcg.com) | more CC0 PBR materials | CC0 | not downloaded; use when Poly Haven lacks a material |
| [Pattern Monster](https://pattern.monster) | editable SVG pattern library | MIT (repo) | not downloaded; browse and export |

### Using them
```js
// Hero Patterns: one function per pattern, (colour, opacity)
import { temple } from 'hero-patterns';
document.body.style.backgroundImage = temple('#B8954A', 0.45);
```
```html
<!-- pattern.css: pattern colour = `color`, background = `background-color` -->
<link rel="stylesheet" href="assets/textures/pattern-css/pattern.min.css">
<section class="pattern-dots-md" style="color:#111;background-color:#FFF4E0"></section>
```
```css
/* Transparent Textures / Poly Haven: overlay on the style's colour */
.paper { background: #F5EFE3 url(assets/textures/transparent-textures/natural-paper.png); }
.marble::before { content:""; position:absolute; inset:0; background:url(assets/textures/photo/marble_01.jpg) center/cover; opacity:.18; mix-blend-mode:multiply; }
```

## Generators

### Paper Shaders (GPU, Apache-2.0)
`npm i @paper-design/shaders-react` (React) or `@paper-design/shaders` (vanilla). Thirty shader components; the most useful per style family:

| Component | Styles |
|---|---|
| `MeshGradient`, `StaticMeshGradient`, `GrainGradient` | aurora, ethereal, Y2K, bento, glass, bohemian, tenebrism |
| `LiquidMetal` | chrome Y2K/synthwave/cyber type, gold Art Deco/Baroque, brass steampunk |
| `Dithering`, `ImageDithering` | pixel art, vaporwave, brutalism, modular type |
| `HalftoneDots`, `HalftoneCmyk` | pop art, kitsch, brutalism, pointillism |
| `PaperTexture` | sketch, academia, cottagecore, Victorian, wabi sabi |
| `FlutedGlass`, `LensDistortion`, `Water` | glassmorphism, Frutiger Aero, surrealism |
| `GodRays`, `StaticRadialGradient` | tenebrism, gothic, dark academia, art deco |
| `Waves`, `Warp`, `Swirl`, `Voronoi`, `NeuroNoise`, `Metaballs`, `DotGrid`, `DotOrbit`, `ColorPanels` | synthwave, surrealism, cybercore, kawaii, bento, Bauhaus |

```jsx
import { MeshGradient } from '@paper-design/shaders-react';
<MeshGradient colors={['#3CF2B4', '#7B5CF0', '#4EAFE0']} speed={0.4} style={{ position: 'fixed', inset: 0 }} />
```
Pass colours straight from `tokens/NN-slug.css`. Props differ per component; check the playground at shaders.paper.design.

### Other generator libraries
Verified on npm (name, licence) in November 2026.

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [ShaderGradient](https://shadergradient.co) | `@shadergradient/react` | animated 3D gradient planes/spheres | MIT |
| [mesh-gradient](https://www.npmjs.com/package/mesh-gradient) | `mesh-gradient` | WebGL radial mesh gradients | ISC |
| [Vanta.js](https://www.vantajs.com) | `vanta` | fog, waves, net, halo, clouds backgrounds | MIT |
| [Granim.js](https://sarcadass.github.io/granim.js) | `granim` | animated gradient canvas | MIT |
| [simplex-noise](https://github.com/jwagner/simplex-noise.js) | `simplex-noise` | noise for organic shapes, grain, flow fields | MIT |
| [GeoPattern](https://github.com/btmills/geopattern) | `geopattern` | SVG geometric patterns from any string | MIT |
| [pattern.css](https://bansal.io/pattern-css) | `pattern.css` | CSS-only dots, lines, checks, zigzags | MIT |
| [Hero Patterns](https://heropatterns.com) | `hero-patterns` | 87 recolourable SVG background patterns | MIT (pkg) / CC BY 4.0 (patterns) |
| [css-doodle](https://css-doodle.com) | `css-doodle` | generative CSS grid art | MIT |
| [image-q](https://github.com/ibezkrovnyi/image-quantization) | `image-q` | palette quantization + dithering | MIT |
| [@thi.ng/pixel-dither](https://thi.ng/pixel-dither) | `@thi.ng/pixel-dither` | ordered & error-diffusion dithering | Apache-2.0 |
| [pixelit](https://giventofly.github.io/pixelit) | `pixelit` | photo → pixel art with palette | MIT |
| [postprocessing](https://github.com/pmndrs/postprocessing) | `postprocessing` | three.js Bloom, Glitch, Scanline, ChromaticAberration, DotScreen, Noise | Zlib |
| [glfx.js](https://evanw.github.io/glfx.js) | `glfx` | WebGL photo FX: dot screen, ink, vignette, tilt-shift, hexagonal pixelate | MIT |
| [three.js](https://threejs.org) | `three` | 3D chrome type, grids, glass | MIT |
| [tsParticles](https://particles.js.org) | `@tsparticles/engine` | stars, embers, dust, confetti, fireworks | MIT |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | `canvas-confetti` | confetti bursts, custom shapes/emoji | ISC |
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [d3-delaunay](https://github.com/d3/d3-delaunay) | `d3-delaunay` | Voronoi/stippling, stained-glass cells | ISC |
| [p5.js](https://p5js.org) | `p5` | generative stippling, brushes, noise | LGPL-2.1 |
| [Paper.js](http://paperjs.org) | `paper` | vector scripting for ornament & curves | MIT |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |
| [poline](https://meodai.github.io/poline) | `poline` | palette generator between anchor colours | MIT |
| [Rough.js](https://roughjs.com) | `roughjs` | hand-drawn SVG/canvas shapes | MIT |
| [Rough Notation](https://roughnotation.com) | `rough-notation` | hand-drawn highlights & circles | MIT |
| [Wired Elements](https://wiredjs.com) | `wired-elements` | sketchy web components | MIT |
| [Splitting.js](https://splitting.js.org) | `splitting` | per-letter type animation | MIT |
| [Rive](https://rive.app) | `@rive-app/canvas` | interactive character state machines | MIT |
| [lottie-web](https://github.com/airbnb/lottie-web) | `lottie-web` | After Effects animations | MIT |
| [DiceBear](https://www.dicebear.com) | `@dicebear/core` | procedural avatars & characters | MIT (code) |
| [NES.css](https://nostalgic-css.github.io/NES.css) | `nes.css` | 8-bit UI | MIT |
| [98.css](https://jdan.github.io/98.css) | `98.css` | Win98 UI | MIT |
| [7.css](https://khang-nd.github.io/7.css) | `7.css` | Win7 Aero UI | MIT |
| [PowerGlitch](https://github.com/7PH/powerglitch) | `powerglitch` | glitch any element | MIT (repo) |
| [Magic UI](https://magicui.design) | `shadcn registry` | bento grid, shimmer, particles | MIT |
| [neobrutalism.dev](https://www.neobrutalism.dev) | `shadcn registry` | neo-brutalist components | MIT |
| [OpenMoji](https://openmoji.org) | `openmoji` | pictograms for word swaps | CC BY-SA 4.0 |

Licence notes: `potrace` is GPL-2.0 and `p5` is LGPL-2.1, so keep them in build steps or separate modules if your project isn't GPL-compatible. Hero Patterns and most Transparent Textures need credit.

## By style
| Style | Hero Patterns | Transparent Textures | pattern.css | Poly Haven | Paper Shaders | Other generators |
|---|---|---|---|---|---|---|
| 01 Neoclassical | temple, squaresInSquares | white-plaster, stucco, beige-paper | — | marble_01, white_plaster_rough_01 | PaperTexture; GrainGradient | glfx.js |
| 02 Baroque | moroccan, glamorous | dark-leather, black-felt, fake-luxury | — | velour_velvet, quatrefoil_jacquard_fabric | LiquidMetal; GrainGradient; GodRays | Paper.js, glfx.js |
| 03 Aurora | topography | stardust, dark-matter | — | — | MeshGradient; Waves / Warp; GodRays | Vanta.js, mesh-gradient, Granim.js, simplex-noise |
| 04 Ethereal | endlessClouds, overcast | white-linen, subtle-white-feathers | — | rough_linen | StaticMeshGradient; GrainGradient; Warp | glfx.js, Granim.js |
| 05 Filigree | formalInvitation, flippedDiamonds | black-paper, exclusive-paper | — | velour_velvet | LiquidMetal | Paper.js, potrace (JS) |
| 06 Acanthus | leaf, autumn | natural-paper, light-grey-floral-motif | — | plastered_stone_wall, marble_01 | PaperTexture | Paper.js, potrace (JS) |
| 07 Anthropomorphic | eyes, lips | cream-dust | pattern-dots-md | — | Metaballs | blobshape, Rive, lottie-web, DiceBear |
| 08 Pixel Art | pixelDots, tinyCheckers | cream-pixels, pixel-weave | pattern-checks-sm, pattern-grid-sm | — | Dithering; ImageDithering | pixelit, image-q, @thi.ng/pixel-dither, NES.css |
| 09 Conceptual Sketch | graphPaper | lined-paper, notebook, light-sketch, scribble-light | pattern-grid-md | — | PaperTexture | Rough.js, Rough Notation, Wired Elements |
| 10 Luxury Typography | formalInvitation | fake-luxury, black-linen, low-contrast-linen | — | velour_velvet, rough_linen | LiquidMetal; GrainGradient | Splitting.js |
| 11 Japandi | bamboo, current | washi, rice-paper, tileable-wood | — | oak_veneer_01, hinoki_planks, white_plaster_rough_01 | PaperTexture | blobshape |
| 12 Memphis | randomShapes, wiggle, zigZag | sprinkles | pattern-dots-md, pattern-zigzag-md, pattern-triangles-md | terrazzo_tiles | ColorPanels | GeoPattern, pattern.css, css-doodle, Hero Patterns, canvas-confetti |
| 13 Bohemian | aztec, moroccan, leaf | tapestry, rough-cloth, handmade-paper | — | clay_plaster, rough_linen | GrainGradient | blobshape, poline |
| 14 Shabby Chic | polkaDots, wallpaper | light-grey-floral-motif, flower-trail, white-wall-3 | — | distressed_painted_planks, white_plaster_rough_01 | PaperTexture | potrace (JS) |
| 15 Farmhouse / Cottagecore | houndstooth, parkayFloor | vichy, wood-pattern, my-little-plaid | pattern-checks-md | wood_planks_grey, distressed_painted_planks, rough_linen | PaperTexture | potrace (JS) |
| 16 Victorian | wallpaper, churchOnSunday, fancyRectangles | gray-floral, old-map, groovepaper | — | quatrefoil_jacquard_fabric, velour_velvet | PaperTexture | Paper.js, potrace (JS) |
| 17 Art Deco | glamorous, bankNote, overlappingDiamonds | gold-scale, diamond-upholstery | — | marble_01 | LiquidMetal; GodRays | Hero Patterns, GeoPattern |
| 18 Art Nouveau | leaf, corkScrew | wild-flowers, flowers, natural-paper | — | rough_linen | PaperTexture; Swirl | Paper.js, blobshape, potrace (JS) |
| 19 Mystical Western | fourPointStars, aztec, jupiter | stardust, old-map, leather | — | brown_leather, sand_01 | GrainGradient; GodRays | tsParticles |
| 20 Kitsch | iLikeFood, bubbles, pianoMan | retro-intro, psychedelic | pattern-dots-lg, pattern-diagonal-stripes-md | — | HalftoneCmyk; LiquidMetal | canvas-confetti, tsParticles |
| 21 Y2K | bubbles, slantedStars, circuitBoard | shine-dotted, light-aluminum | — | — | LiquidMetal; MeshGradient; Metaballs | three.js, ShaderGradient |
| 22 Bauhaus | circlesAndSquares, squares | paper-1 | pattern-checks-lg, pattern-triangles-lg | — | ColorPanels | GeoPattern, css-doodle |
| 23 Brutalism | steelBeams, brickWall | concrete-wall, grunge-wall, broken-noise | pattern-grid-lg | concrete_wall_008, brick_wall_02 | HalftoneDots; Dithering | glfx.js, @thi.ng/pixel-dither |
| 24 Cybercore | circuitBoard, signal, hexagons | carbon-fibre, dark-matter, micro-carbon | pattern-horizontal-lines-sm | rusty_metal_02 | NeuroNoise; Voronoi; LiquidMetal | postprocessing, PowerGlitch, simplex-noise, three.js |
| 25 Synthwave | graphPaper, fourPointStars | stardust, dark-matter | pattern-grid-lg | — | Waves; LiquidMetal; MeshGradient | three.js, postprocessing, Vanta.js |
| 26 Vaporwave | tinyCheckers, fourPointStars | noise-lines | pattern-checks-lg, pattern-horizontal-lines-sm | marble_01 | Dithering; ImageDithering | 98.css, postprocessing, pixelit |
| 27 Pop Art | polkaDots, pixelDots | worn-dots, subtle-dots | pattern-dots-sm, pattern-dots-md | — | HalftoneDots; HalftoneCmyk | glfx.js |
| 28 Bento Box | plus, graphPaper | subtle-dots, noisy | pattern-cross-dots-md | — | MeshGradient / StaticMeshGradient; DotGrid; PulsingBorder | Magic UI |
| 29 Graffiti | melt, skulls | grunge-wall, brick-wall-dark, concrete-wall-3 | — | brick_wall_02, concrete_wall_008 | GrainGradient | Rough.js |
| 30 Tenebrism | texture | dark-matter, black-felt, dark-wall | — | dark_wood | GodRays; StaticRadialGradient; GrainGradient | glfx.js |
| 31 Gothic | skulls, churchOnSunday, moroccan | black-scales, dark-leather, old-wall | — | castle_brick_01, velour_velvet | GodRays; Voronoi | d3-delaunay |
| 32 Pointillism | pixelDots, texture | sprinkles, retina-dust, subtle-freckles | pattern-dots-sm | — | HalftoneDots; DotGrid; DotOrbit | p5.js, d3-delaunay, image-q |
| 33 Mixed Media | stampCollection, cutout | cardboard, crisp-paper-ruffles, paper-fibers | — | rough_linen | PaperTexture; HalftoneDots | Rough Notation |
| 34 Steampunk | floatingCogs, steelBeams, rails | old-map, dark-leather, gun-metal | — | rusty_metal_02, brown_leather, dark_wood | LiquidMetal; PaperTexture | potrace (JS), Hero Patterns |
| 35 Kawaii | bubbles, kiwi, polkaDots | cream-dust, sprinkles | pattern-dots-md, pattern-checks-md | — | Metaballs; MeshGradient | canvas-confetti, tsParticles, blobshape |
| 36 Coquette | lips, polkaDots, intersectingCircles | white-linen, satin-weave, soft-wallpaper | pattern-vertical-stripes-sm | waffle_pique_cotton, velour_velvet | MeshGradient; LiquidMetal | — |
| 37 Surrealism | endlessClouds, eyes | subtle-surface | — | sand_01 | Warp / Swirl; LensDistortion | three.js |
| 38 Utilitarian | graphPaper, plus | grid-me, tiny-grid | pattern-grid-sm, pattern-cross-dots-sm | — | DotGrid | pattern.css |
| 39 Mid-Century Modern | happyIntersection, volcanoLamp, groovy | retro-intro, beige-paper | — | oak_veneer_01 | ColorPanels | blobshape, GeoPattern |
| 40 Scrapbook | stampCollection, graphPaper | lined-paper-2, cardboard, polaroid | pattern-grid-md | rough_linen | PaperTexture | Rough Notation, canvas-confetti |
| 41 Neo Frutiger Aero | bubbles, endlessClouds | white-wave | pattern-vertical-stripes-sm | — | Water; Metaballs; LiquidMetal | three.js, 7.css |
| 42 Dark Magic Academia | churchOnSunday, fourPointStars | old-mathematics, dark-wood, black-paper | — | dark_wood, brown_leather | GodRays; SmokeRing / GemSmoke | tsParticles |
| 43 Light Academia | formalInvitation, overlappingCircles | textured-paper, white-linen, exclusive-paper | — | white_plaster_rough_01, marble_01 | PaperTexture; GodRays | — |
| 44 Wabi Sabi | topography, texture | rice-paper-3, french-stucco, sandpaper | — | clay_plaster, sand_01, hinoki_planks | PaperTexture | blobshape, simplex-noise |
| 45 South West / Wild West | aztec, zigZag | dark-denim, leather, gray-sand | — | sand_01, red_sandstone_wall, denim_fabric, brown_leather | GrainGradient | potrace (JS) |
| 46 Nautical | anchorsAway, current, stripes | rough-cloth-light, navy, white-wave | pattern-horizontal-stripes-md | rough_linen, denim_fabric, wood_planks_grey | Water; Waves | Hero Patterns |
| 47 Rebus | plus | white-paperboard | — | — | — | OpenMoji |
| 48 Glassmorphism | overlappingHexagons | translucent-fibres, white-diamond | pattern-vertical-stripes-sm | — | FlutedGlass; LensDistortion; MeshGradient | ShaderGradient, three.js |
| 49 Modular Typography | squares, pixelDots, xEquals | tiny-grid | pattern-grid-lg, pattern-dots-sm | — | DotGrid; Dithering | Splitting.js, @thi.ng/pixel-dither |
| 50 Neo-Brutalism | graphPaper, ticTacToe, plus | grid-me | pattern-grid-md, pattern-checks-md | — | ColorPanels | pattern.css, neobrutalism.dev |
