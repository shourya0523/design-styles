# 23. Brutalism

> Raw and unpolished: default UI, harsh edges, concrete.

![Brutalism reference](../assets/references/23-brutalism.jpg)

**What the reference shows:** Concrete buildings, overprinted pink/red blocks, huge cropped condensed type, halftones and raw grids.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#ECE9E6` |
| `surface` | `#FFFFFF` |
| `ink` | `#000000` |
| `muted` | `#6B6A85` |
| `primary` | `#F2708A` |
| `secondary` | `#C8102E` |
| `accent` | `#0000EE` |
| `line` | `#000000` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Archivo Black
- **Body:** IBM Plex Mono
- **Alternates:** Anton, Terminal Grotesque (Velvetyne)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg 0px
- **Borders:** 2px solid black; visible table borders
- **Shadow / depth:** none
- **Shapes & motifs:** rectangles, raw grids, cropped letters, cranes/concrete photos
- **Textures & materials:** concrete, photocopy, halftone, overprint
- **Layout:** default document flow, oversized cropped headings, visible structure

## Applying it to UI
native-looking buttons, blue underlined links (#0000EE), monospace everywhere

```css
*{border-radius:0!important}a{color:#0000EE;text-decoration:underline}
h1{font:900 clamp(64px,16vw,220px)/.8 'Archivo Black';margin:0;overflow:hidden}
```

Full token file: [`../tokens/23-brutalism.css`](../tokens/23-brutalism.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![steelBeams](../assets/textures/hero-patterns/23-brutalism/steelBeams.svg) | `steelBeams` | `#000000` (ink) @ 0.2 | `assets/textures/hero-patterns/23-brutalism/steelBeams.svg` |
| ![brickWall](../assets/textures/hero-patterns/23-brutalism/brickWall.svg) | `brickWall` | `#000000` (ink) @ 0.15 | `assets/textures/hero-patterns/23-brutalism/brickWall.svg` |

```js
import { steelBeams, brickWall } from 'hero-patterns';
el.style.backgroundImage = steelBeams('#000000', 0.2);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![concrete-wall](../assets/textures/transparent-textures/concrete-wall.png) | [`concrete-wall`](https://www.transparenttextures.com/patterns/concrete-wall.png) | `assets/textures/transparent-textures/concrete-wall.png` |
| ![grunge-wall](../assets/textures/transparent-textures/grunge-wall.png) | [`grunge-wall`](https://www.transparenttextures.com/patterns/grunge-wall.png) | `assets/textures/transparent-textures/grunge-wall.png` |
| ![broken-noise](../assets/textures/transparent-textures/broken-noise.png) | [`broken-noise`](https://www.transparenttextures.com/patterns/broken-noise.png) | `assets/textures/transparent-textures/broken-noise.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-grid-lg` with `color: #000000` (pattern) and `background-color: #ECE9E6`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`concrete_wall_008`](https://polyhaven.com/a/concrete_wall_008): `assets/textures/photo/concrete_wall_008.jpg`
- [`brick_wall_02`](https://polyhaven.com/a/brick_wall_02): `assets/textures/photo/brick_wall_02.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `HalftoneDots (photocopy photos)`
- `Dithering`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [glfx.js](https://evanw.github.io/glfx.js) | `glfx` | WebGL photo FX: dot screen, ink, vignette, tilt-shift, hexagonal pixelate | MIT |
| [@thi.ng/pixel-dither](https://thi.ng/pixel-dither) | `@thi.ng/pixel-dither` | ordered & error-diffusion dithering | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `Dithering`** as a 1-bit poster panel in the hero: `colorBack: t("ink")`, `colorFront: t("bg")`, `shape: "swirl"` (`"sphere"` renders almost solid black at panel size), `type: "8x8"`, `size: 3`, `speed: 0`. Loud halftone, black/white plus one accent block.
- **Texture:** Poly Haven `concrete_wall_008` at 22% `multiply` on bands; SVG grain (`.5`, coarse) at 15%.
- **Skip:** `steelBeams`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Pico CSS](https://picocss.com) | classless semantic CSS — a clean default base | MIT |
| [Velvetyne](https://velvetyne.fr) | experimental libre type (Karrik, Basteleur, Terminal Grotesque) | OFL |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |

## Avoid
shadows, gradients, rounded corners, polish

## Prompt keywords
`brutalist poster, concrete architecture photo, oversized cropped condensed type, monospace text, harsh grid, grayscale with pink overprint`
