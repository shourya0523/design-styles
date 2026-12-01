# 18. Art Nouveau

> Whiplash curves and flowers: Mucha-style organic ornament.

![Art Nouveau reference](../assets/references/18-art-nouveau.jpg)

**What the reference shows:** Mucha-like framed portraits, flowing hair, floral arches and hand-drawn nouveau lettering in ochre, sage and cream.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F7ECDB` |
| `surface` | `#E3D3B4` |
| `ink` | `#3F2A1A` |
| `muted` | `#7E6A4A` |
| `primary` | `#B86A3C` |
| `secondary` | `#7D8B5E` |
| `accent` | `#D9A066` |
| `line` | `#735D40` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Federant
- **Body:** Cormorant Garamond
- **Alternates:** Fondamento (fallback display)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Federant&family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 8px · md 20px · lg 40px
- **Borders:** 2px brown outlines with curved inner frames
- **Shadow / depth:** none
- **Shapes & motifs:** whiplash curves, lilies, irises, halos, arched frames, flowing hair
- **Textures & materials:** stained glass, lithograph grain, parchment
- **Layout:** figure inside an arched/circular halo frame, decorative border panels

## Applying it to UI
arched cards; curved SVG dividers; outlined illustrations

```css
.halo{border-radius:50% 50% 8px 8px/40% 40% 8px 8px;border:2px solid var(--line)}
```

Full token file: [`../tokens/18-art-nouveau.css`](../tokens/18-art-nouveau.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![leaf](../assets/textures/hero-patterns/18-art-nouveau/leaf.svg) | `leaf` | `#735D40` (line) @ 0.3 | `assets/textures/hero-patterns/18-art-nouveau/leaf.svg` |
| ![corkScrew](../assets/textures/hero-patterns/18-art-nouveau/corkScrew.svg) | `corkScrew` | `#B86A3C` (primary) @ 0.25 | `assets/textures/hero-patterns/18-art-nouveau/corkScrew.svg` |

```js
import { leaf, corkScrew } from 'hero-patterns';
el.style.backgroundImage = leaf('#735D40', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![wild-flowers](../assets/textures/transparent-textures/wild-flowers.png) | [`wild-flowers`](https://www.transparenttextures.com/patterns/wild-flowers.png) | `assets/textures/transparent-textures/wild-flowers.png` |
| ![flowers](../assets/textures/transparent-textures/flowers.png) | [`flowers`](https://www.transparenttextures.com/patterns/flowers.png) | `assets/textures/transparent-textures/flowers.png` |
| ![natural-paper](../assets/textures/transparent-textures/natural-paper.png) | [`natural-paper`](https://www.transparenttextures.com/patterns/natural-paper.png) | `assets/textures/transparent-textures/natural-paper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (lithograph stock)`
- `Swirl (whiplash backgrounds)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper.js](http://paperjs.org) | `paper` | vector scripting for ornament & curves | MIT |
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** None required. Whiplash curves are the signature: draw them as inline SVG with long cubic Béziers. **blobshape** can generate lily-pad and petal silhouettes for the frame.
- **Texture:** Paper Shaders `PaperTexture` (`fiber: .5`, `folds: 0`, `wrinkles: .2`) on the hero panel; Poly Haven `rough_linen` at 12% on bands.
- **Skip:** `corkScrew`, `natural-paper`; `leaf` once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Art Institute of Chicago](https://www.artic.edu/open-access/open-access-images) | public-domain paintings & posters with API | CC0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [Biodiversity Heritage Library (Flickr)](https://www.flickr.com/photos/biodivlibrary/albums) | botanical & natural-history engravings | Public domain |
| [Paper.js](https://paperjs.org) | vector scripting for curves & ornaments | MIT |

## Avoid
hard geometry, neon, glitch

## Prompt keywords
`art nouveau poster, Alphonse Mucha style, whiplash curves, floral halo frame, flowing hair, ochre sage cream, hand-lettered type`
