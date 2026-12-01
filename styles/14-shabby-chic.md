# 14. Shabby Chic

> Faded romance: whitewash, soft florals, worn edges.

![Shabby Chic reference](../assets/references/14-shabby-chic.jpg)

**What the reference shows:** Watercolor peony bouquets, vintage perfume bottles and antique stamps on blush and cream.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F5F1ED` |
| `surface` | `#FFFFFF` |
| `ink` | `#5E4B43` |
| `muted` | `#8C7264` |
| `primary` | `#EFCDB2` |
| `secondary` | `#BFD3DF` |
| `accent` | `#D99AA5` |
| `line` | `#E8DFD8` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Playfair Display
- **Body:** Lora
- **Alternates:** Dancing Script
- Google Fonts: `https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 4px · md 10px · lg 16px
- **Borders:** 1px dashed or lace-edge SVG
- **Shadow / depth:** 0 4px 14px rgba(140,114,100,.15)
- **Shapes & motifs:** roses, peonies, lace edges, oval frames, ribbons
- **Textures & materials:** whitewashed wood, chipped paint, watercolor, toile
- **Layout:** centered bouquets, oval/arched frames, soft vignettes

## Applying it to UI
blush buttons with script labels; lace-edge cards; faded floral backgrounds at 30% opacity

```css
.whitewash{background:#F5F1ED;filter:sepia(.08)}
.lace{border:1px dashed #D9A23A55}
```

Full token file: [`../tokens/14-shabby-chic.css`](../tokens/14-shabby-chic.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![polkaDots](../assets/textures/hero-patterns/14-shabby-chic/polkaDots.svg) | `polkaDots` | `#D99AA5` (accent) @ 0.3 | `assets/textures/hero-patterns/14-shabby-chic/polkaDots.svg` |
| ![wallpaper](../assets/textures/hero-patterns/14-shabby-chic/wallpaper.svg) | `wallpaper` | `#8C7264` (muted) @ 0.15 | `assets/textures/hero-patterns/14-shabby-chic/wallpaper.svg` |

```js
import { polkaDots, wallpaper } from 'hero-patterns';
el.style.backgroundImage = polkaDots('#D99AA5', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![light-grey-floral-motif](../assets/textures/transparent-textures/light-grey-floral-motif.png) | [`light-grey-floral-motif`](https://www.transparenttextures.com/patterns/light-grey-floral-motif.png) | `assets/textures/transparent-textures/light-grey-floral-motif.png` |
| ![flower-trail](../assets/textures/transparent-textures/flower-trail.png) | [`flower-trail`](https://www.transparenttextures.com/patterns/flower-trail.png) | `assets/textures/transparent-textures/flower-trail.png` |
| ![white-wall-3](../assets/textures/transparent-textures/white-wall-3.png) | [`white-wall-3`](https://www.transparenttextures.com/patterns/white-wall-3.png) | `assets/textures/transparent-textures/white-wall-3.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`distressed_painted_planks`](https://polyhaven.com/a/distressed_painted_planks): `assets/textures/photo/distressed_painted_planks.jpg`
- [`white_plaster_rough_01`](https://polyhaven.com/a/white_plaster_rough_01): `assets/textures/photo/white_plaster_rough_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (aged watercolor paper)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `PaperTexture`** as aged paper under the note: `colorBack: t("bg")`, `colorPaper: t("surface")`, `colorShadow: t("primary")` (the peach keeps the paper warm), `crumples: .3`, `drops: .25`, `folds: .3`.
- **Texture:** Poly Haven `distressed_painted_planks` at 14% `multiply` on one band; `light-grey-floral-motif` at ≤10%.
- **Skip:** `polkaDots`, `wallpaper`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Biodiversity Heritage Library (Flickr)](https://www.flickr.com/photos/biodivlibrary/albums) | botanical & natural-history engravings | Public domain |
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [Rijksmuseum Collection](https://www.rijksmuseum.nl/en/collection) | Dutch masters, ornament designs, prints | Public domain (CC0) |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |

## Avoid
neon, hard geometric shapes

## Prompt keywords
`shabby chic vintage poster, watercolor peonies and roses, faded blush pink and powder blue, distressed whitewash, cursive script, lace`
