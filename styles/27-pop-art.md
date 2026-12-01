# 27. Pop Art

> Comic-book punch: Ben-Day dots, bold outlines, primary color.

![Pop Art reference](../assets/references/27-pop-art.jpg)

**What the reference shows:** Statue of Liberty and Las Vegas pop posters, comic panels, halftone dots, thick black outlines, flat brights.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FFF6D6` |
| `surface` | `#FFFFFF` |
| `ink` | `#09090B` |
| `muted` | `#5B5B5B` |
| `primary` | `#E4002B` |
| `secondary` | `#0057B8` |
| `accent` | `#FFD500` |
| `line` | `#09090B` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Bangers
- **Body:** Rubik
- **Alternates:** Luckiest Guy, Anton
- Google Fonts: `https://fonts.googleapis.com/css2?family=Bangers&family=Rubik&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 8px · lg 16px
- **Borders:** 3–4px solid black
- **Shadow / depth:** 5px 5px 0 #09090B
- **Shapes & motifs:** speech bubbles, starbursts (POW!), panels, halftone gradients
- **Textures & materials:** Ben-Day dots, misregistered print
- **Layout:** comic panels with gutters, diagonal energy

## Applying it to UI
speech-bubble tooltips; halftone hero backgrounds; bold outlined cards

```css
.benday{background:radial-gradient(#E4002B 30%,transparent 31%) 0 0/12px 12px,#FFD500}
.bubble{border:3px solid #000;border-radius:50%/40%;background:#fff;padding:1em 1.4em}
```

Full token file: [`../tokens/27-pop-art.css`](../tokens/27-pop-art.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![polkaDots](../assets/textures/hero-patterns/27-pop-art/polkaDots.svg) | `polkaDots` | `#E4002B` (primary) @ 0.6 | `assets/textures/hero-patterns/27-pop-art/polkaDots.svg` |
| ![pixelDots](../assets/textures/hero-patterns/27-pop-art/pixelDots.svg) | `pixelDots` | `#09090B` (ink) @ 0.35 | `assets/textures/hero-patterns/27-pop-art/pixelDots.svg` |

```js
import { polkaDots, pixelDots } from 'hero-patterns';
el.style.backgroundImage = polkaDots('#E4002B', 0.6);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![worn-dots](../assets/textures/transparent-textures/worn-dots.png) | [`worn-dots`](https://www.transparenttextures.com/patterns/worn-dots.png) | `assets/textures/transparent-textures/worn-dots.png` |
| ![subtle-dots](../assets/textures/transparent-textures/subtle-dots.png) | [`subtle-dots`](https://www.transparenttextures.com/patterns/subtle-dots.png) | `assets/textures/transparent-textures/subtle-dots.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-dots-sm`, `pattern-dots-md` with `color: #09090B` (pattern) and `background-color: #FFF6D6`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `HalftoneDots (comic shading)`
- `HalftoneCmyk (misregistered print)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [glfx.js](https://evanw.github.io/glfx.js) | `glfx` | WebGL photo FX: dot screen, ink, vignette, tilt-shift, hexagonal pixelate | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `DotGrid`** for true ben-day dots in the hero panel and CTA: `colorBack: t("accent")`, `colorFill: t("primary")`, `size: 5`, `gapX: 14`, `gapY: 14`. Optional `Dithering` (`shape: "dots"`) for a halftone face/shape.
- **Texture:** No grain; flat print. Offset misregistration via a 2px coloured `text-shadow`.
- **Skip:** `polkaDots`, `pixelDots`, `worn-dots` (DotGrid replaces them). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Pattern Monster](https://pattern.monster) | editable SVG pattern generator | free / MIT repo |
| [OpenMoji](https://openmoji.org) | outlined emoji/pictograms | CC BY-SA 4.0 |
| [Art Institute of Chicago](https://www.artic.edu/open-access/open-access-images) | public-domain paintings & posters with API | CC0 |

## Avoid
subtle gradients, thin type, muted tones

## Prompt keywords
`pop art comic poster, Ben-Day halftone dots, thick black outlines, primary red blue yellow, speech bubble, Roy Lichtenstein style`
