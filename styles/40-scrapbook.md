# 40. Scrapbook

> Personal and tactile: tape, polaroids, stickers, handwriting.

![Scrapbook reference](../assets/references/40-scrapbook.jpg)

**What the reference shows:** Graduation/party flyers with cutout photos, sticky notes, washi tape, ransom-note letters and doodles.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#EEEDEB` |
| `surface` | `#FFFFFF` |
| `ink` | `#2B2426` |
| `muted` | `#6C7C86` |
| `primary` | `#6CA0B3` |
| `secondary` | `#E8B04B` |
| `accent` | `#E8505B` |
| `line` | `#C4A88B` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Gochi Hand
- **Body:** Patrick Hand
- **Alternates:** Reenie Beanie, Special Elite
- Google Fonts: `https://fonts.googleapis.com/css2?family=Gochi+Hand&family=Patrick+Hand&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 4px · lg 8px
- **Borders:** white polaroid borders
- **Shadow / depth:** 0 4px 10px rgba(0,0,0,.18)
- **Shapes & motifs:** polaroids, tape strips, stickers, paper clips, doodle stars
- **Textures & materials:** kraft & grid paper, torn edges, washi tape
- **Layout:** rotated photos, overlapping notes, handwritten labels

## Applying it to UI
polaroid image cards; tape-on-corner cards; sticker badges

```css
.polaroid{background:#fff;padding:10px 10px 36px;box-shadow:0 4px 10px rgba(0,0,0,.18);transform:rotate(2deg)}
```

Full token file: [`../tokens/40-scrapbook.css`](../tokens/40-scrapbook.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![stampCollection](../assets/textures/hero-patterns/40-scrapbook/stampCollection.svg) | `stampCollection` | `#2B2426` (ink) @ 0.2 | `assets/textures/hero-patterns/40-scrapbook/stampCollection.svg` |
| ![graphPaper](../assets/textures/hero-patterns/40-scrapbook/graphPaper.svg) | `graphPaper` | `#E8B04B` (secondary) @ 0.4 | `assets/textures/hero-patterns/40-scrapbook/graphPaper.svg` |

```js
import { stampCollection, graphPaper } from 'hero-patterns';
el.style.backgroundImage = stampCollection('#2B2426', 0.2);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![lined-paper-2](../assets/textures/transparent-textures/lined-paper-2.png) | [`lined-paper-2`](https://www.transparenttextures.com/patterns/lined-paper-2.png) | `assets/textures/transparent-textures/lined-paper-2.png` |
| ![cardboard](../assets/textures/transparent-textures/cardboard.png) | [`cardboard`](https://www.transparenttextures.com/patterns/cardboard.png) | `assets/textures/transparent-textures/cardboard.png` |
| ![polaroid](../assets/textures/transparent-textures/polaroid.png) | [`polaroid`](https://www.transparenttextures.com/patterns/polaroid.png) | `assets/textures/transparent-textures/polaroid.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-grid-md` with `color: #2B2426` (pattern) and `background-color: #EEEDEB`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (kraft)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Rough Notation](https://roughnotation.com) | `rough-notation` | hand-drawn highlights & circles | MIT |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | `canvas-confetti` | confetti bursts, custom shapes/emoji | ISC |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Rough Notation** for marker doodles (`circle` on "Most popular", `highlight` in the hero, `underline` headings). **Paper Shaders `PaperTexture`** for the taped paper scraps (`crumples: .4`, `drops: .2`). Optional **DiceBear `notionists`** (CC0) doodle portraits on a polaroid.
- **Texture:** `cardboard` at ~35% for the board (16% is invisible on kraft); washi-tape strips as CSS stripes.
- **Skip:** `stampCollection`, `lined-paper-2`; `graphPaper` once on a scrap. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Rough Notation](https://roughnotation.com) | animated hand-drawn underlines, circles, highlights | MIT |
| [OpenMoji](https://openmoji.org) | outlined emoji/pictograms | CC BY-SA 4.0 |
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | 3D, flat and high-contrast emoji | MIT |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |
| [Open Doodles](https://www.opendoodles.com) | sketchy doodle illustrations | CC0 |

## Avoid
perfect alignment, sterile minimalism

## Prompt keywords
`scrapbook collage, polaroid photos, washi tape, stickers, handwritten notes, ransom note letters, kraft paper texture`
