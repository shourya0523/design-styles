# 06. Acanthus

> Leaf ornament: classical foliage in stone, Morris-style vines and sage greens.

![Acanthus reference](../assets/references/06-acanthus.jpg)

**What the reference shows:** William Morris leaf prints, carved stone frames, vine borders around sage and cream invitations.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F0EBE6` |
| `surface` | `#FBF6F4` |
| `ink` | `#2F2C2A` |
| `muted` | `#776E62` |
| `primary` | `#6E7F5E` |
| `secondary` | `#BDC8B7` |
| `accent` | `#B8954A` |
| `line` | `#C4B6A1` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Marcellus
- **Body:** Libre Baskerville
- **Alternates:** Cormorant SC
- Google Fonts: `https://fonts.googleapis.com/css2?family=Marcellus&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 2px · md 4px · lg 8px
- **Borders:** 1px solid #C4B6A1, carved inset double frames
- **Shadow / depth:** 0 1px 0 #fff inset, 0 2px 6px rgba(0,0,0,.08) (stone relief)
- **Shapes & motifs:** acanthus leaves, scrolling vines, rosettes, symmetric foliage borders
- **Textures & materials:** limestone, marble, linen, block-print wallpaper
- **Layout:** symmetric framed panels, wallpaper repeat backgrounds

## Applying it to UI
sage primary buttons; cards with leaf corner ornaments; repeating vine border

```css
.relief{box-shadow:inset 0 1px 0 #fff,inset 0 -1px 0 rgba(0,0,0,.12),0 2px 6px rgba(0,0,0,.08)}
```

Full token file: [`../tokens/06-acanthus.css`](../tokens/06-acanthus.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![leaf](../assets/textures/hero-patterns/06-acanthus/leaf.svg) | `leaf` | `#6E7F5E` (primary) @ 0.25 | `assets/textures/hero-patterns/06-acanthus/leaf.svg` |
| ![autumn](../assets/textures/hero-patterns/06-acanthus/autumn.svg) | `autumn` | `#6E7F5E` (primary) @ 0.2 | `assets/textures/hero-patterns/06-acanthus/autumn.svg` |

```js
import { leaf, autumn } from 'hero-patterns';
el.style.backgroundImage = leaf('#6E7F5E', 0.25);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![natural-paper](../assets/textures/transparent-textures/natural-paper.png) | [`natural-paper`](https://www.transparenttextures.com/patterns/natural-paper.png) | `assets/textures/transparent-textures/natural-paper.png` |
| ![light-grey-floral-motif](../assets/textures/transparent-textures/light-grey-floral-motif.png) | [`light-grey-floral-motif`](https://www.transparenttextures.com/patterns/light-grey-floral-motif.png) | `assets/textures/transparent-textures/light-grey-floral-motif.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`plastered_stone_wall`](https://polyhaven.com/a/plastered_stone_wall): `assets/textures/photo/plastered_stone_wall.jpg`
- [`marble_01`](https://polyhaven.com/a/marble_01): `assets/textures/photo/marble_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (block-print paper)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Paper.js](http://paperjs.org) | `paper` | vector scripting for ornament & curves | MIT |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** No character/scene generator: draw the acanthus scrolls as inline SVG (the signature). Optional: **blobshape** for leaf-lobe silhouettes mirrored along a stem, and Paper Shaders `PaperTexture` for the panel (see Texture).
- **Texture:** Paper Shaders `PaperTexture` (`colorBack: t("bg")`, `colorPaper: t("surface")`, `fiber: .5`, `folds: 0`, `wrinkles: .2`) on the hero panel, or Poly Haven `plastered_stone_wall` at 15% `multiply`. Dense vine band: a custom SVG motif tile (stem + 3 leaves) in `primary`/`secondary`, repeated edge to edge like a Morris print.
- **Skip:** `autumn`, `natural-paper`; `leaf` at most once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Rijksmuseum Collection](https://www.rijksmuseum.nl/en/collection) | Dutch masters, ornament designs, prints | Public domain (CC0) |
| [Biodiversity Heritage Library (Flickr)](https://www.flickr.com/photos/biodivlibrary/albums) | botanical & natural-history engravings | Public domain |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |

## Avoid
neon, glossy plastic, glitch

## Prompt keywords
`acanthus leaf ornament, William Morris foliage pattern, carved stone frame, symmetrical vines, sage green cream and gold`
