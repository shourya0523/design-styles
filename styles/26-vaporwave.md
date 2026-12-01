# 26. Vaporwave

> Lo-fi internet surrealism: Greek busts, Windows 95, pastel glitch.

![Vaporwave reference](../assets/references/26-vaporwave.jpg)

**What the reference shows:** Greek busts with pixel sunglasses, Win95 dialogs, Japanese text, cyan/pink/purple gradients and checkerboards.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#B8E3F2` |
| `surface` | `#D3D8DF` |
| `ink` | `#1515A7` |
| `muted` | `#5B4C7A` |
| `primary` | `#FF71CE` |
| `secondary` | `#01CDFE` |
| `accent` | `#B967FF` |
| `line` | `#05FFA1` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** VT323
- **Body:** Space Mono
- **Alternates:** DotGothic16, Noto Sans JP
- Google Fonts: `https://fonts.googleapis.com/css2?family=VT323&family=Space+Mono&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg 0px
- **Borders:** Win95 bevel: 2px outset
- **Shadow / depth:** inset -1px -1px #0a0a0a, inset 1px 1px #fff
- **Shapes & motifs:** busts, palm trees, dolphins, checkerboards, OS windows, cursors
- **Textures & materials:** VHS, JPEG artifacts, MS Paint, gradients
- **Layout:** collage of floating windows and objects, Japanese katakana accents

## Applying it to UI
98.css windows and buttons; pastel gradient desktop background

```css
.checker{background:conic-gradient(#FF71CE 25%,#fff 0 50%,#FF71CE 0 75%,#fff 0) 0 0/40px 40px}
.vapor{background:linear-gradient(180deg,#FF71CE,#B967FF 50%,#01CDFE)}
```

Full token file: [`../tokens/26-vaporwave.css`](../tokens/26-vaporwave.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![tinyCheckers](../assets/textures/hero-patterns/26-vaporwave/tinyCheckers.svg) | `tinyCheckers` | `#FF71CE` (primary) @ 0.4 | `assets/textures/hero-patterns/26-vaporwave/tinyCheckers.svg` |
| ![fourPointStars](../assets/textures/hero-patterns/26-vaporwave/fourPointStars.svg) | `fourPointStars` | `#B967FF` (accent) @ 0.4 | `assets/textures/hero-patterns/26-vaporwave/fourPointStars.svg` |

```js
import { tinyCheckers, fourPointStars } from 'hero-patterns';
el.style.backgroundImage = tinyCheckers('#FF71CE', 0.4);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![noise-lines](../assets/textures/transparent-textures/noise-lines.png) | [`noise-lines`](https://www.transparenttextures.com/patterns/noise-lines.png) | `assets/textures/transparent-textures/noise-lines.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-checks-lg`, `pattern-horizontal-lines-sm` with `color: #1515A7` (pattern) and `background-color: #B8E3F2`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`marble_01`](https://polyhaven.com/a/marble_01): `assets/textures/photo/marble_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Dithering`
- `ImageDithering (busts & photos)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [98.css](https://jdan.github.io/98.css) | `98.css` | Win98 UI | MIT |
| [postprocessing](https://github.com/pmndrs/postprocessing) | `postprocessing` | three.js Bloom, Glitch, Scanline, ChromaticAberration, DotScreen, Noise | Zlib |
| [pixelit](https://giventofly.github.io/pixelit) | `pixelit` | photo → pixel art with palette | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `Dithering`** for a dithered pastel sunset band behind the note: `colorBack: t("secondary")`, `colorFront: t("primary")`, `shape: "wave"`, `type: "4x4"`, `size: 2`. Style the note as an OS window with your own CSS (do not load 98.css: it restyles every `button` globally).
- **Texture:** Poly Haven `marble_01` at 25% for a statue-plinth block; VHS scanlines at 6%.
- **Skip:** `tinyCheckers` + `fourPointStars` together (keep one checker floor, drawn in CSS perspective). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [98.css](https://jdan.github.io/98.css) | Windows 98 UI in CSS | MIT |
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [PowerGlitch](https://github.com/7PH/powerglitch) | one-line glitch effect for any element | MIT |
| [Pixelarticons](https://pixelarticons.com) | 24px grid pixel icons | MIT |

## Avoid
realistic modern UI, earthy palette

## Prompt keywords
`vaporwave aesthetic, pastel pink purple cyan, Greek marble bust with pixel sunglasses, Windows 95 windows, Japanese text, VHS glitch, checkerboard`
