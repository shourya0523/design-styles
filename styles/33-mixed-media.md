# 33. Mixed Media

> Analog meets digital collage: cutouts, scribbles, paper and photo.

![Mixed Media reference](../assets/references/33-mixed-media.jpg)

**What the reference shows:** Photo cutouts with paint strokes, botanical collage, torn paper, hand-drawn doodles and editorial type.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F2EEE6` |
| `surface` | `#FFFFFF` |
| `ink` | `#252621` |
| `muted` | `#6B7466` |
| `primary` | `#FF5B1F` |
| `secondary` | `#7A4CFF` |
| `accent` | `#805A59` |
| `line` | `#D8BBB3` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Instrument Serif
- **Body:** Inter
- **Alternates:** Caveat (annotations)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 4px · lg 8px
- **Borders:** torn edges (mask), tape pieces
- **Shadow / depth:** 0 6px 14px rgba(0,0,0,.18) on cutouts
- **Shapes & motifs:** cutouts, torn paper, paint strokes, scribbles, arrows, tape
- **Textures & materials:** paper, cardboard, halftone photo, crayon
- **Layout:** layered, overlapping, slightly rotated elements

## Applying it to UI
rotated image cards with tape; marker scribble accents (Rough Notation)

```css
.cutout{filter:drop-shadow(0 6px 10px rgba(0,0,0,.2));transform:rotate(-2deg)}
.tape{width:80px;height:24px;background:#F5E7A1CC;transform:rotate(-6deg)}
```

Full token file: [`../tokens/33-mixed-media.css`](../tokens/33-mixed-media.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![stampCollection](../assets/textures/hero-patterns/33-mixed-media/stampCollection.svg) | `stampCollection` | `#252621` (ink) @ 0.15 | `assets/textures/hero-patterns/33-mixed-media/stampCollection.svg` |
| ![cutout](../assets/textures/hero-patterns/33-mixed-media/cutout.svg) | `cutout` | `#FF5B1F` (primary) @ 0.3 | `assets/textures/hero-patterns/33-mixed-media/cutout.svg` |

```js
import { stampCollection, cutout } from 'hero-patterns';
el.style.backgroundImage = stampCollection('#252621', 0.15);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![cardboard](../assets/textures/transparent-textures/cardboard.png) | [`cardboard`](https://www.transparenttextures.com/patterns/cardboard.png) | `assets/textures/transparent-textures/cardboard.png` |
| ![crisp-paper-ruffles](../assets/textures/transparent-textures/crisp-paper-ruffles.png) | [`crisp-paper-ruffles`](https://www.transparenttextures.com/patterns/crisp-paper-ruffles.png) | `assets/textures/transparent-textures/crisp-paper-ruffles.png` |
| ![paper-fibers](../assets/textures/transparent-textures/paper-fibers.png) | [`paper-fibers`](https://www.transparenttextures.com/patterns/paper-fibers.png) | `assets/textures/transparent-textures/paper-fibers.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture`
- `HalftoneDots (photo cutouts)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Rough Notation](https://roughnotation.com) | `rough-notation` | hand-drawn highlights & circles | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Rough Notation** for hand-made marks: `highlight` a phrase in the hero, `bracket` a feature, `box` a price, `strike-through` the old way. **Paper Shaders `PaperTexture`** (`crumples: .6`, `crumpleCount: 5`) on torn scraps behind the note.
- **Texture:** `cardboard` at 18% on one band; SVG grain at 10%.
- **Skip:** `paper-fibers`, `stampCollection`; `cutout` once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Rough Notation](https://roughnotation.com) | animated hand-drawn underlines, circles, highlights | MIT |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Smithsonian Open Access](https://www.si.edu/openaccess) | 3M+ objects, posters, ephemera, 3D scans | CC0 |

## Avoid
perfect alignment, uniform shapes

## Prompt keywords
`mixed media collage poster, photo cutouts, torn paper, paint strokes, hand-drawn doodles, editorial serif, layered analog and digital`
