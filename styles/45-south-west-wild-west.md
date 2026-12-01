# 45. South West / Wild West

> Frontier Americana: buttes, rodeos, slab serifs and sunset rust.

![South West / Wild West reference](../assets/references/45-south-west-wild-west.jpg)

**What the reference shows:** Monument Valley sunsets, rodeo posters, cowboy illustrations, slab/Western fonts in terracotta and sand.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F5F2E5` |
| `surface` | `#DDC6A0` |
| `ink` | `#261E26` |
| `muted` | `#838C68` |
| `primary` | `#C75B2B` |
| `secondary` | `#2F4F6F` |
| `accent` | `#CF9661` |
| `line` | `#6C3D34` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Rye
- **Body:** Zilla Slab
- **Alternates:** Sancreek, Alfa Slab One
- Google Fonts: `https://fonts.googleapis.com/css2?family=Rye&family=Zilla+Slab&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 4px · lg 8px
- **Borders:** 2px solid ink, rope-style borders
- **Shadow / depth:** 3px 3px 0 #6C3D34
- **Shapes & motifs:** mesas, cacti, stars, horseshoes, bandana paisley, rope, badges
- **Textures & materials:** denim, leather, wood, dusty paper
- **Layout:** wanted-poster stacking, big slab heading, central illustration

## Applying it to UI
badge/star icons; wood-grain headers; slab-serif buttons

```css
.sheriff{clip-path:polygon(50% 0,61% 32%,95% 32%,68% 52%,79% 86%,50% 66%,21% 86%,32% 52%,5% 32%,39% 32%)}
```

Full token file: [`../tokens/45-south-west-wild-west.css`](../tokens/45-south-west-wild-west.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![aztec](../assets/textures/hero-patterns/45-south-west-wild-west/aztec.svg) | `aztec` | `#C75B2B` (primary) @ 0.35 | `assets/textures/hero-patterns/45-south-west-wild-west/aztec.svg` |
| ![zigZag](../assets/textures/hero-patterns/45-south-west-wild-west/zigZag.svg) | `zigZag` | `#2F4F6F` (secondary) @ 0.3 | `assets/textures/hero-patterns/45-south-west-wild-west/zigZag.svg` |

```js
import { aztec, zigZag } from 'hero-patterns';
el.style.backgroundImage = aztec('#C75B2B', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![dark-denim](../assets/textures/transparent-textures/dark-denim.png) | [`dark-denim`](https://www.transparenttextures.com/patterns/dark-denim.png) | `assets/textures/transparent-textures/dark-denim.png` |
| ![leather](../assets/textures/transparent-textures/leather.png) | [`leather`](https://www.transparenttextures.com/patterns/leather.png) | `assets/textures/transparent-textures/leather.png` |
| ![gray-sand](../assets/textures/transparent-textures/gray-sand.png) | [`gray-sand`](https://www.transparenttextures.com/patterns/gray-sand.png) | `assets/textures/transparent-textures/gray-sand.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`sand_01`](https://polyhaven.com/a/sand_01): `assets/textures/photo/sand_01.jpg`
- [`red_sandstone_wall`](https://polyhaven.com/a/red_sandstone_wall): `assets/textures/photo/red_sandstone_wall.jpg`
- [`denim_fabric`](https://polyhaven.com/a/denim_fabric): `assets/textures/photo/denim_fabric.jpg`
- [`brown_leather`](https://polyhaven.com/a/brown_leather): `assets/textures/photo/brown_leather.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `GrainGradient (dusty sunset)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `GrainGradient`** as a desert sunset behind mesas drawn in SVG: `colorBack: t("bg")`, `colors: [t("primary"), t("accent"), t("secondary")]`, `shape: "wave"`, `noise: .35`.
- **Texture:** Poly Haven `red_sandstone_wall` at 20% and `brown_leather` at 14%; SVG grain at 12%.
- **Skip:** `zigZag`; `aztec` once as a border. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [game-icons.net](https://game-icons.net) | 4,000+ silhouette icons: gears, skulls, potions, weapons, ships | CC BY 3.0 |
| [NYPL Digital Collections](https://digitalcollections.nypl.org) | public-domain maps, menus, ephemera, type specimens | Public domain |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |

## Avoid
neon, glassmorphism, pastel

## Prompt keywords
`wild west southwest poster, desert mesas at sunset, rodeo cowboy, slab western font, terracotta rust sand and denim blue`
