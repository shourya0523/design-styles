# 39. Mid-Century Modern

> Optimistic 1950s: boomerangs, organic geometry, warm retro color.

![Mid-Century Modern reference](../assets/references/39-mid-century.jpg)

**What the reference shows:** Abstract face/shape posters in mustard, burnt orange, navy and teal on cream with clean grotesk type.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FDFBF1` |
| `surface` | `#FAF1D6` |
| `ink` | `#020938` |
| `muted` | `#5B6E93` |
| `primary` | `#F07732` |
| `secondary` | `#2E8B8B` |
| `accent` | `#F2B630` |
| `line` | `#6C3748` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Josefin Sans
- **Body:** Work Sans
- **Alternates:** Righteous, Futura-like: Jost
- Google Fonts: `https://fonts.googleapis.com/css2?family=Josefin+Sans&family=Work+Sans&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 12px · lg pill (999px)
- **Borders:** none
- **Shadow / depth:** none
- **Shapes & motifs:** boomerangs, atomic starbursts, kidney shapes, half circles, abstract faces
- **Textures & materials:** flat screenprint, slight misregistration
- **Layout:** abstract shapes interlock; type small and tidy

## Applying it to UI
flat colored blocks; kidney-shape image masks; atomic star icons

```css
.kidney{border-radius:60% 40% 55% 45%/50% 60% 40% 50%}
```

Full token file: [`../tokens/39-mid-century.css`](../tokens/39-mid-century.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![happyIntersection](../assets/textures/hero-patterns/39-mid-century/happyIntersection.svg) | `happyIntersection` | `#F07732` (primary) @ 0.35 | `assets/textures/hero-patterns/39-mid-century/happyIntersection.svg` |
| ![volcanoLamp](../assets/textures/hero-patterns/39-mid-century/volcanoLamp.svg) | `volcanoLamp` | `#2E8B8B` (secondary) @ 0.3 | `assets/textures/hero-patterns/39-mid-century/volcanoLamp.svg` |
| ![groovy](../assets/textures/hero-patterns/39-mid-century/groovy.svg) | `groovy` | `#F2B630` (accent) @ 0.3 | `assets/textures/hero-patterns/39-mid-century/groovy.svg` |

```js
import { happyIntersection, volcanoLamp, groovy } from 'hero-patterns';
el.style.backgroundImage = happyIntersection('#F07732', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![retro-intro](../assets/textures/transparent-textures/retro-intro.png) | [`retro-intro`](https://www.transparenttextures.com/patterns/retro-intro.png) | `assets/textures/transparent-textures/retro-intro.png` |
| ![beige-paper](../assets/textures/transparent-textures/beige-paper.png) | [`beige-paper`](https://www.transparenttextures.com/patterns/beige-paper.png) | `assets/textures/transparent-textures/beige-paper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`oak_veneer_01`](https://polyhaven.com/a/oak_veneer_01): `assets/textures/photo/oak_veneer_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `ColorPanels`

| Library | npm | Generates | License |
|---|---|---|---|
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [GeoPattern](https://github.com/btmills/geopattern) | `geopattern` | SVG geometric patterns from any string | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **css-doodle** for atomic starbursts and boomerangs scattered in the hero and CTA (grid cells with `scale`; do not use `@place-cell: center`, it stacks every cell in the middle; `clip-path` star polygons and rounded kidney shapes in `primary`/`secondary`/`accent`, `seed="lumen"`), or **blobshape** boomerang forms.
- **Texture:** SVG grain (`.7`, ink = muted) at 14% `multiply`; Poly Haven `oak_veneer_01` at 18% as a sideboard strip.
- **Skip:** `retro-intro`, `groovy`; `happyIntersection` once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Haikei](https://haikei.app) | SVG waves, blobs, layered shapes | free to use |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [css-doodle](https://css-doodle.com) | generative CSS patterns via a web component | MIT |
| [Art Institute of Chicago](https://www.artic.edu/open-access/open-access-images) | public-domain paintings & posters with API | CC0 |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |

## Avoid
neon, chrome, grunge

## Prompt keywords
`mid-century modern poster, boomerang and atomic shapes, mustard burnt orange teal navy on cream, abstract geometric face, clean sans`
