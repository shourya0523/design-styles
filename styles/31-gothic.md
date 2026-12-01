# 31. Gothic

> Cathedrals and blackletter: dark romance and pointed arches.

![Gothic reference](../assets/references/31-gothic.jpg)

**What the reference shows:** Pink cathedral silhouettes on navy, Dracula blackletter, red-on-black vampire books, etched crowds.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0B0B10` |
| `surface` | `#162E44` |
| `ink` | `#E6DCCB` |
| `muted` | `#846A6C` |
| `primary` | `#8B0000` |
| `secondary` | `#4B2A5C` |
| `accent` | `#E07AA0` |
| `line` | `#4D3A3C` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** UnifrakturMaguntia
- **Body:** EB Garamond
- **Alternates:** Pirata One, Grenze Gotisch
- Google Fonts: `https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=EB+Garamond:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg 0px
- **Borders:** 1px crimson/gold lines; pointed-arch frames
- **Shadow / depth:** 0 0 30px rgba(0,0,0,.8)
- **Shapes & motifs:** pointed arches, rose windows, spires, bats, thorns, crosses
- **Textures & materials:** stone, stained glass, candle smoke, aged vellum
- **Layout:** vertical, symmetric, arch-topped frames

## Applying it to UI
pointed-arch image masks; blackletter only for display; red drop caps

```css
.arch-pointed{clip-path:polygon(0 100%,0 35%,50% 0,100% 35%,100% 100%)}
.dropcap::first-letter{font-family:UnifrakturMaguntia;color:#8B0000;font-size:3.2em;float:left;line-height:.8}
```

Full token file: [`../tokens/31-gothic.css`](../tokens/31-gothic.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![skulls](../assets/textures/hero-patterns/31-gothic/skulls.svg) | `skulls` | `#846A6C` (muted) @ 0.2 | `assets/textures/hero-patterns/31-gothic/skulls.svg` |
| ![churchOnSunday](../assets/textures/hero-patterns/31-gothic/churchOnSunday.svg) | `churchOnSunday` | `#8B0000` (primary) @ 0.35 | `assets/textures/hero-patterns/31-gothic/churchOnSunday.svg` |
| ![moroccan](../assets/textures/hero-patterns/31-gothic/moroccan.svg) | `moroccan` | `#8B0000` (primary) @ 0.25 | `assets/textures/hero-patterns/31-gothic/moroccan.svg` |

```js
import { skulls, churchOnSunday, moroccan } from 'hero-patterns';
el.style.backgroundImage = skulls('#846A6C', 0.2);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![black-scales](../assets/textures/transparent-textures/black-scales.png) | [`black-scales`](https://www.transparenttextures.com/patterns/black-scales.png) | `assets/textures/transparent-textures/black-scales.png` |
| ![dark-leather](../assets/textures/transparent-textures/dark-leather.png) | [`dark-leather`](https://www.transparenttextures.com/patterns/dark-leather.png) | `assets/textures/transparent-textures/dark-leather.png` |
| ![old-wall](../assets/textures/transparent-textures/old-wall.png) | [`old-wall`](https://www.transparenttextures.com/patterns/old-wall.png) | `assets/textures/transparent-textures/old-wall.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`castle_brick_01`](https://polyhaven.com/a/castle_brick_01): `assets/textures/photo/castle_brick_01.jpg`
- [`velour_velvet`](https://polyhaven.com/a/velour_velvet): `assets/textures/photo/velour_velvet.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `GodRays (cathedral light)`
- `Voronoi (stained-glass cells)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [d3-delaunay](https://github.com/d3/d3-delaunay) | `d3-delaunay` | Voronoi/stippling, stained-glass cells | ISC |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **d3-delaunay** generates a stained-glass rose/lancet window: ~60 seeded points, Voronoi cells filled with `primary`/`secondary`/`accent`/muted, 3px ink leading, clipped to a pointed-arch SVG `clipPath`, behind the note.
- **Texture:** Poly Haven `castle_brick_01` at ~50% `multiply` over a slightly lifted dark base (18% is invisible on near-black); SVG grain at 8% `screen`.
- **Skip:** `skulls`, `moroccan`; `churchOnSunday` once at most. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [game-icons.net](https://game-icons.net) | 4,000+ silhouette icons: gears, skulls, potions, weapons, ships | CC BY 3.0 |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |

## Avoid
bright pastels, rounded friendly UI

## Prompt keywords
`gothic poster, blackletter typography, cathedral silhouette, pointed arches, stained glass, deep crimson purple and black`
