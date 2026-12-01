# 46. Nautical

> Maritime classic: navy, white, rope, anchors and stripes.

![Nautical reference](../assets/references/46-nautical.jpg)

**What the reference shows:** Woodcut ships and mermaids, lighthouses, lobsters, sailboat line drawings in navy, red and cream.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F5EDDE` |
| `surface` | `#FFFFFF` |
| `ink` | `#14284B` |
| `muted` | `#76677A` |
| `primary` | `#1F3F7A` |
| `secondary` | `#C8102E` |
| `accent` | `#B8955A` |
| `line` | `#AAC7C8` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Playfair Display
- **Body:** Libre Franklin
- **Alternates:** Stardos Stencil, Saira Stencil One
- Google Fonts: `https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Libre+Franklin&display=swap`

## Shape, radius, depth
- **Radii:** sm 2px · md 6px · lg 12px
- **Borders:** 2px navy; rope-pattern borders
- **Shadow / depth:** 0 2px 0 #14284B
- **Shapes & motifs:** anchors, ropes, knots, ships, compasses, waves, stripes, signal flags
- **Textures & materials:** linen canvas, woodcut, brass
- **Layout:** centered emblem, striped bands, maritime type

## Applying it to UI
navy/white striped headers; compass/anchor icons; stencil labels

```css
.stripes{background:repeating-linear-gradient(180deg,#14284B 0 12px,#FFFFFF 12px 24px)}
```

Full token file: [`../tokens/46-nautical.css`](../tokens/46-nautical.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![anchorsAway](../assets/textures/hero-patterns/46-nautical/anchorsAway.svg) | `anchorsAway` | `#1F3F7A` (primary) @ 0.3 | `assets/textures/hero-patterns/46-nautical/anchorsAway.svg` |
| ![current](../assets/textures/hero-patterns/46-nautical/current.svg) | `current` | `#1F3F7A` (primary) @ 0.25 | `assets/textures/hero-patterns/46-nautical/current.svg` |
| ![stripes](../assets/textures/hero-patterns/46-nautical/stripes.svg) | `stripes` | `#14284B` (ink) @ 0.15 | `assets/textures/hero-patterns/46-nautical/stripes.svg` |

```js
import { anchorsAway, current, stripes } from 'hero-patterns';
el.style.backgroundImage = anchorsAway('#1F3F7A', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![rough-cloth-light](../assets/textures/transparent-textures/rough-cloth-light.png) | [`rough-cloth-light`](https://www.transparenttextures.com/patterns/rough-cloth-light.png) | `assets/textures/transparent-textures/rough-cloth-light.png` |
| ![navy](../assets/textures/transparent-textures/navy.png) | [`navy`](https://www.transparenttextures.com/patterns/navy.png) | `assets/textures/transparent-textures/navy.png` |
| ![white-wave](../assets/textures/transparent-textures/white-wave.png) | [`white-wave`](https://www.transparenttextures.com/patterns/white-wave.png) | `assets/textures/transparent-textures/white-wave.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-horizontal-stripes-md` with `color: #14284B` (pattern) and `background-color: #F5EDDE`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`
- [`denim_fabric`](https://polyhaven.com/a/denim_fabric): `assets/textures/photo/denim_fabric.jpg`
- [`wood_planks_grey`](https://polyhaven.com/a/wood_planks_grey): `assets/textures/photo/wood_planks_grey.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Water (sea surface)`
- `Waves`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Hero Patterns](https://heropatterns.com) | `hero-patterns` | 87 recolourable SVG background patterns | MIT (pkg) / CC BY 4.0 (patterns) |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `Water`** for a sea band below the hero (`colorBack: t("primary")`, `colorHighlight: t("surface")`, `waves: .5`, `caustic: .15`, `speed: still ? 0 : .25`).
- **Texture:** Custom pinstripe or rope motif tile in token colours; Poly Haven `rough_linen` at 14% (sailcloth).
- **Skip:** `current`; `anchorsAway` once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [game-icons.net](https://game-icons.net) | 4,000+ silhouette icons: gears, skulls, potions, weapons, ships | CC BY 3.0 |
| [NYPL Digital Collections](https://digitalcollections.nypl.org) | public-domain maps, menus, ephemera, type specimens | Public domain |
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Tabler Icons](https://tabler.io/icons) | 5,000+ consistent stroke icons | MIT |

## Avoid
neon, kawaii pastel, glitch

## Prompt keywords
`nautical poster, navy and white stripes, anchor rope and brass, vintage woodcut ship, lighthouse, serif and stencil fonts`
