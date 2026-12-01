# 22. Bauhaus

> Form follows function: primary colors, primitives, grid.

![Bauhaus reference](../assets/references/22-bauhaus.jpg)

**What the reference shows:** Posters of circles, squares, triangles and stripes in red/yellow/blue/black on cream with bold geometric sans.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F0E8DB` |
| `surface` | `#FCF2E7` |
| `ink` | `#12212F` |
| `muted` | `#6B6B6B` |
| `primary` | `#D4372C` |
| `secondary` | `#2E5EAA` |
| `accent` | `#F2B52A` |
| `line` | `#12212F` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Jost
- **Body:** Jost
- **Alternates:** Josefin Sans, Bebas Neue
- Google Fonts: `https://fonts.googleapis.com/css2?family=Jost&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg pill (999px)
- **Borders:** none; color blocks define edges
- **Shadow / depth:** none
- **Shapes & motifs:** circle, square, triangle, half-circle, bars, checkerboard
- **Textures & materials:** flat ink, slight print grain
- **Layout:** strict grid, diagonal compositions, type rotated 90°

## Applying it to UI
square or circle-only components; primary-color states; no decoration

```css
.shapes{background:radial-gradient(circle at 70% 30%,#D4372C 0 18%,transparent 18.5%),linear-gradient(135deg,transparent 60%,#2E5EAA 60%),#F0E8DB}
```

Full token file: [`../tokens/22-bauhaus.css`](../tokens/22-bauhaus.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![circlesAndSquares](../assets/textures/hero-patterns/22-bauhaus/circlesAndSquares.svg) | `circlesAndSquares` | `#D4372C` (primary) @ 0.35 | `assets/textures/hero-patterns/22-bauhaus/circlesAndSquares.svg` |
| ![squares](../assets/textures/hero-patterns/22-bauhaus/squares.svg) | `squares` | `#2E5EAA` (secondary) @ 0.3 | `assets/textures/hero-patterns/22-bauhaus/squares.svg` |

```js
import { circlesAndSquares, squares } from 'hero-patterns';
el.style.backgroundImage = circlesAndSquares('#D4372C', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![paper-1](../assets/textures/transparent-textures/paper-1.png) | [`paper-1`](https://www.transparenttextures.com/patterns/paper-1.png) | `assets/textures/transparent-textures/paper-1.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-checks-lg`, `pattern-triangles-lg` with `color: #12212F` (pattern) and `background-color: #F0E8DB`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `ColorPanels`

| Library | npm | Generates | License |
|---|---|---|---|
| [GeoPattern](https://github.com/btmills/geopattern) | `geopattern` | SVG geometric patterns from any string | MIT |
| [css-doodle](https://css-doodle.com) | `css-doodle` | generative CSS grid art | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **css-doodle** builds a Bauhaus composition grid in the hero visual: a 4×4 grid of circles, quarter-circles, half-discs and triangles in `primary`/`secondary`/`accent`/ink on `bg`, rotations in 90° steps only (`rotate(@pick(0,90,180,270)deg)`), `seed="lumen"`.
- **Texture:** SVG grain (`.85`, ink = ink) at 8% `multiply` for printed paper.
- **Skip:** `circlesAndSquares`, `squares`, `paper-1`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [css-doodle](https://css-doodle.com) | generative CSS patterns via a web component | MIT |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |
| [Art Institute of Chicago](https://www.artic.edu/open-access/open-access-images) | public-domain paintings & posters with API | CC0 |

## Avoid
ornament, gradients, script fonts

## Prompt keywords
`bauhaus poster, primary red blue yellow, circles squares triangles, strict grid, geometric sans-serif, cream background, minimal text`
