# 49. Modular Typography

> Letters from a system: geometric modules and type grids.

![Modular Typography reference](../assets/references/49-modular-typography.jpg)

**What the reference shows:** Letters built from blocks/circles on grids (MIT Tech Review, Nothing), bold monolinear numerals, grid lines visible.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F7F6F6` |
| `surface` | `#DEE0E0` |
| `ink` | `#1F1828` |
| `muted` | `#646E8F` |
| `primary` | `#2747FF` |
| `secondary` | `#000000` |
| `accent` | `#FF4F00` |
| `line` | `#AFB6B9` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Major Mono Display
- **Body:** Space Grotesk
- **Alternates:** Doto, Unbounded, Big Shoulders Display
- Google Fonts: `https://fonts.googleapis.com/css2?family=Major+Mono+Display&family=Space+Grotesk&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg pill (999px)
- **Borders:** 1px grid lines visible
- **Shadow / depth:** none
- **Shapes & motifs:** squares, quarter circles, dots as letter modules
- **Textures & materials:** flat, plotter lines, dot-matrix
- **Layout:** visible baseline/column grid; type set as blocks

## Applying it to UI
dot-matrix or variable-font display; grid overlays; numerals as heroes

```css
.typegrid{background:linear-gradient(#AFB6B955 1px,transparent 1px) 0 0/100% 32px,linear-gradient(90deg,#AFB6B955 1px,transparent 1px) 0 0/32px 100%}
```

Full token file: [`../tokens/49-modular-typography.css`](../tokens/49-modular-typography.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![squares](../assets/textures/hero-patterns/49-modular-typography/squares.svg) | `squares` | `#1F1828` (ink) @ 0.12 | `assets/textures/hero-patterns/49-modular-typography/squares.svg` |
| ![pixelDots](../assets/textures/hero-patterns/49-modular-typography/pixelDots.svg) | `pixelDots` | `#1F1828` (ink) @ 0.2 | `assets/textures/hero-patterns/49-modular-typography/pixelDots.svg` |
| ![xEquals](../assets/textures/hero-patterns/49-modular-typography/xEquals.svg) | `xEquals` | `#2747FF` (primary) @ 0.25 | `assets/textures/hero-patterns/49-modular-typography/xEquals.svg` |

```js
import { squares, pixelDots, xEquals } from 'hero-patterns';
el.style.backgroundImage = squares('#1F1828', 0.12);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![tiny-grid](../assets/textures/transparent-textures/tiny-grid.png) | [`tiny-grid`](https://www.transparenttextures.com/patterns/tiny-grid.png) | `assets/textures/transparent-textures/tiny-grid.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-grid-lg`, `pattern-dots-sm` with `color: #1F1828` (pattern) and `background-color: #F7F6F6`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `DotGrid`
- `Dithering`

| Library | npm | Generates | License |
|---|---|---|---|
| [Splitting.js](https://splitting.js.org) | `splitting` | per-letter type animation | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [@thi.ng/pixel-dither](https://thi.ng/pixel-dither) | `@thi.ng/pixel-dither` | ordered & error-diffusion dithering | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Splitting.js** splits the h1 into letters set into grid cells, alternating `primary`/ink/accent per `--char-index` (alternate weight too only if the display font ships more than one weight; Major Mono Display has one). Optional **Paper Shaders `DotGrid`** (`size: 1`, `gapX: 8`) as the module grid.
- **Texture:** Flat; a fine CSS baseline grid at 6%.
- **Skip:** `pixelDots`, `squares`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Velvetyne](https://velvetyne.fr) | experimental libre type (Karrik, Basteleur, Terminal Grotesque) | OFL |
| [Splitting.js](https://splitting.js.org) | split text into chars/words for per-letter animation | MIT |
| [css-doodle](https://css-doodle.com) | generative CSS patterns via a web component | MIT |
| [Fontsource](https://fontsource.org) | self-host every Google/OFL font via npm | MIT + font licenses |

## Avoid
decorative scripts, ornament

## Prompt keywords
`modular typography poster, geometric letterforms built from squares and circles, visible typographic grid, monochrome with blue accent`
