# 29. Graffiti

> Street energy: spray paint, drips, wildstyle letters.

![Graffiti reference](../assets/references/29-graffiti.jpg)

**What the reference shows:** Spray-paint tags over cars and sneakers, drippy pink/green letters, sticker type on concrete.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#2C3122` |
| `surface` | `#54412C` |
| `ink` | `#F7F3E9` |
| `muted` | `#969178` |
| `primary` | `#FF3EA5` |
| `secondary` | `#A6E22E` |
| `accent` | `#FF7A00` |
| `line` | `#120F0C` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Permanent Marker
- **Body:** Rubik
- **Alternates:** Rubik Spray Paint, Sedgwick Ave Display
- Google Fonts: `https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Rubik&display=swap`

## Shape, radius, depth
- **Radii:** sm 2px · md 8px · lg pill (999px)
- **Borders:** thick spray outline (text-stroke)
- **Shadow / depth:** 0 0 18px rgba(255,62,165,.45) (overspray)
- **Shapes & motifs:** drips, arrows, crowns, tags, stars, stickers
- **Textures & materials:** concrete, brick, spray overspray, wheatpaste
- **Layout:** big tag across photo, stickers layered, diagonal

## Applying it to UI
buttons as sticker labels; drippy SVG underlines; marker-style headings

```css
.tag{font-family:'Permanent Marker';color:#FF3EA5;-webkit-text-stroke:2px #120F0C;text-shadow:0 0 18px #FF3EA588}
```

Full token file: [`../tokens/29-graffiti.css`](../tokens/29-graffiti.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![melt](../assets/textures/hero-patterns/29-graffiti/melt.svg) | `melt` | `#FF3EA5` (primary) @ 0.4 | `assets/textures/hero-patterns/29-graffiti/melt.svg` |
| ![skulls](../assets/textures/hero-patterns/29-graffiti/skulls.svg) | `skulls` | `#A6E22E` (secondary) @ 0.3 | `assets/textures/hero-patterns/29-graffiti/skulls.svg` |

```js
import { melt, skulls } from 'hero-patterns';
el.style.backgroundImage = melt('#FF3EA5', 0.4);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![grunge-wall](../assets/textures/transparent-textures/grunge-wall.png) | [`grunge-wall`](https://www.transparenttextures.com/patterns/grunge-wall.png) | `assets/textures/transparent-textures/grunge-wall.png` |
| ![brick-wall-dark](../assets/textures/transparent-textures/brick-wall-dark.png) | [`brick-wall-dark`](https://www.transparenttextures.com/patterns/brick-wall-dark.png) | `assets/textures/transparent-textures/brick-wall-dark.png` |
| ![concrete-wall-3](../assets/textures/transparent-textures/concrete-wall-3.png) | [`concrete-wall-3`](https://www.transparenttextures.com/patterns/concrete-wall-3.png) | `assets/textures/transparent-textures/concrete-wall-3.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`brick_wall_02`](https://polyhaven.com/a/brick_wall_02): `assets/textures/photo/brick_wall_02.jpg`
- [`concrete_wall_008`](https://polyhaven.com/a/concrete_wall_008): `assets/textures/photo/concrete_wall_008.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `GrainGradient (overspray)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Rough.js](https://roughjs.com) | `roughjs` | hand-drawn SVG/canvas shapes | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Rough.js** marker scribbles: zig-zag-filled tag shapes, arrows and crowns over the hero (`fillStyle: "zigzag"`, `roughness: 2.6`, strokes in `primary`/`secondary`/`accent`). Drips as CSS.
- **Texture:** Poly Haven `brick_wall_02` at 28% `multiply`/`overlay` on the hero wall; `grunge-wall` at 15%.
- **Skip:** `skulls`, `melt`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [ambientCG](https://ambientcg.com) | CC0 PBR materials & surfaces | CC0 |
| [OpenMoji](https://openmoji.org) | outlined emoji/pictograms | CC BY-SA 4.0 |

## Avoid
neat grids, corporate sans, pastel calm

## Prompt keywords
`graffiti street poster, spray paint drips, wildstyle lettering, neon pink and lime, concrete wall texture, stickers`
