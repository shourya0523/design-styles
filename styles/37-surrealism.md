# 37. Surrealism

> Dream logic: impossible scale, objects out of place.

![Surrealism reference](../assets/references/37-surrealism.jpg)

**What the reference shows:** Cartier box building, sunglasses on a beach-sized scale, cherry heads, helicopters lifting apartments.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#ECDED3` |
| `surface` | `#FFFFFF` |
| `ink` | `#281817` |
| `muted` | `#636D71` |
| `primary` | `#DF1134` |
| `secondary` | `#81AACF` |
| `accent` | `#E8B04B` |
| `line` | `#A2AFBC` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** DM Serif Display
- **Body:** DM Sans
- **Alternates:** Instrument Serif
- Google Fonts: `https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 8px · lg 16px
- **Borders:** none
- **Shadow / depth:** realistic cast shadows on impossible objects
- **Shapes & motifs:** floating objects, melting forms, doors in skies, eyes, giant fruit
- **Textures & materials:** photographic collage, soft skies, clean studio lighting
- **Layout:** one big impossible scene, minimal type

## Applying it to UI
image-led layout; minimal UI; unexpected scale in hero imagery

```css
.float{animation:f 6s ease-in-out infinite}@keyframes f{50%{transform:translateY(-12px) rotate(1deg)}}
```

Full token file: [`../tokens/37-surrealism.css`](../tokens/37-surrealism.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![endlessClouds](../assets/textures/hero-patterns/37-surrealism/endlessClouds.svg) | `endlessClouds` | `#81AACF` (secondary) @ 0.35 | `assets/textures/hero-patterns/37-surrealism/endlessClouds.svg` |
| ![eyes](../assets/textures/hero-patterns/37-surrealism/eyes.svg) | `eyes` | `#281817` (ink) @ 0.12 | `assets/textures/hero-patterns/37-surrealism/eyes.svg` |

```js
import { endlessClouds, eyes } from 'hero-patterns';
el.style.backgroundImage = endlessClouds('#81AACF', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![subtle-surface](../assets/textures/transparent-textures/subtle-surface.png) | [`subtle-surface`](https://www.transparenttextures.com/patterns/subtle-surface.png) | `assets/textures/transparent-textures/subtle-surface.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`sand_01`](https://polyhaven.com/a/sand_01): `assets/textures/photo/sand_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Warp / Swirl (melting backdrops)`
- `LensDistortion (bent reality)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [three.js](https://threejs.org) | `three` | 3D chrome type, grids, glass | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `Warp`** as a melting dream sky inside an arched window or a floating frame: `colors: [t("secondary"), t("bg"), t("accent"), t("secondary")]`, `shape: "edge"`, `distortion: .4`, `swirl: .6`, `speed: still ? 0 : .15`. Surprise of scale: a giant eye or an object casting a long shadow over the note.
- **Texture:** Poly Haven `sand_01` at 20% for a desert floor; SVG grain (`.75`) at 8%.
- **Skip:** `endlessClouds` tile (the shader sky replaces it), `subtle-surface`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Art Institute of Chicago](https://www.artic.edu/open-access/open-access-images) | public-domain paintings & posters with API | CC0 |
| [Smithsonian Open Access](https://www.si.edu/openaccess) | 3M+ objects, posters, ephemera, 3D scans | CC0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |

## Avoid
literal stock imagery, busy UI

## Prompt keywords
`surrealist poster, impossible scale, floating giant object, dreamlike sky, photographic collage, Magritte style, minimal serif type`
