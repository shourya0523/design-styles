# 15. Farmhouse / Cottagecore

> Countryside nostalgia: gardens, gingham and storybook illustration.

![Farmhouse / Cottagecore reference](../assets/references/15-farmhouse-cottagecore.jpg)

**What the reference shows:** Storybook cottages, flower gardens and antique book covers with swashy serifs and warm muted greens.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F3EAD3` |
| `surface` | `#FFF9EC` |
| `ink` | `#3A3E2F` |
| `muted` | `#806745` |
| `primary` | `#7C897A` |
| `secondary` | `#C9784A` |
| `accent` | `#E0BE89` |
| `line` | `#B3B08F` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** IM Fell English
- **Body:** Lora
- **Alternates:** Homemade Apple
- Google Fonts: `https://fonts.googleapis.com/css2?family=IM+Fell+English&family=Lora:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 4px · md 8px · lg 14px
- **Borders:** 1.5px solid #806745
- **Shadow / depth:** 0 2px 0 rgba(58,62,47,.15)
- **Shapes & motifs:** gingham, wildflowers, cottages, picket fences, baskets
- **Textures & materials:** aged paper, wood grain, gingham fabric, embroidery
- **Layout:** framed vignettes, storybook spreads

## Applying it to UI
gingham-pattern headers; recipe-card style cards; hand-lettered labels

```css
.gingham{background:linear-gradient(90deg,#C9784A55 50%,transparent 0),linear-gradient(#C9784A55 50%,transparent 0);background-size:20px 20px}
```

Full token file: [`../tokens/15-farmhouse-cottagecore.css`](../tokens/15-farmhouse-cottagecore.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![houndstooth](../assets/textures/hero-patterns/15-farmhouse-cottagecore/houndstooth.svg) | `houndstooth` | `#C9784A` (secondary) @ 0.2 | `assets/textures/hero-patterns/15-farmhouse-cottagecore/houndstooth.svg` |
| ![parkayFloor](../assets/textures/hero-patterns/15-farmhouse-cottagecore/parkayFloor.svg) | `parkayFloor` | `#806745` (muted) @ 0.2 | `assets/textures/hero-patterns/15-farmhouse-cottagecore/parkayFloor.svg` |

```js
import { houndstooth, parkayFloor } from 'hero-patterns';
el.style.backgroundImage = houndstooth('#C9784A', 0.2);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![vichy](../assets/textures/transparent-textures/vichy.png) | [`vichy`](https://www.transparenttextures.com/patterns/vichy.png) | `assets/textures/transparent-textures/vichy.png` |
| ![wood-pattern](../assets/textures/transparent-textures/wood-pattern.png) | [`wood-pattern`](https://www.transparenttextures.com/patterns/wood-pattern.png) | `assets/textures/transparent-textures/wood-pattern.png` |
| ![my-little-plaid](../assets/textures/transparent-textures/my-little-plaid.png) | [`my-little-plaid`](https://www.transparenttextures.com/patterns/my-little-plaid.png) | `assets/textures/transparent-textures/my-little-plaid.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-checks-md` with `color: #3A3E2F` (pattern) and `background-color: #F3EAD3`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`wood_planks_grey`](https://polyhaven.com/a/wood_planks_grey): `assets/textures/photo/wood_planks_grey.jpg`
- [`distressed_painted_planks`](https://polyhaven.com/a/distressed_painted_planks): `assets/textures/photo/distressed_painted_planks.jpg`
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (storybook paper)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `PaperTexture`** for recipe-card paper on the note and plans (`fiber: .6`, `drops: .2`, `folds: .25`).
- **Texture:** Custom gingham motif tile (two overlapping `primary`/`accent` stripes at 40% each) on one band; Poly Haven `wood_planks_grey` or `distressed_painted_planks` at 15% as a table surface.
- **Skip:** `houndstooth`, `parkayFloor`, `vichy` PNG (use your own gingham in token colours). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Biodiversity Heritage Library (Flickr)](https://www.flickr.com/photos/biodivlibrary/albums) | botanical & natural-history engravings | Public domain |
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [NYPL Digital Collections](https://digitalcollections.nypl.org) | public-domain maps, menus, ephemera, type specimens | Public domain |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
tech gradients, glass, neon

## Prompt keywords
`cottagecore farmhouse illustration, flower garden cottage, gingham, antique storybook, warm muted greens and creams, swash serif`
