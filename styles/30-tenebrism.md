# 30. Tenebrism

> Caravaggio light: faces emerging from total black.

![Tenebrism reference](../assets/references/30-tenebrism.jpg)

**What the reference shows:** Black-and-white or low-key portraits with one hard light source, film-poster serifs, luxury product heroes.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#000000` |
| `surface` | `#0B0D0D` |
| `ink` | `#F2EDE6` |
| `muted` | `#91867E` |
| `primary` | `#C8A26B` |
| `secondary` | `#5A1A12` |
| `accent` | `#E5D3B3` |
| `line` | `#1C1616` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Cormorant Garamond
- **Body:** Inter
- **Alternates:** Cinzel
- Google Fonts: `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&family=Inter&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg 2px
- **Borders:** none
- **Shadow / depth:** none — light defines form
- **Shapes & motifs:** spotlight cones, silhouettes, vignettes
- **Textures & materials:** oil paint, film grain, deep shadow
- **Layout:** subject lit from one side, type small in darkness, extreme negative space

## Applying it to UI
near-invisible UI; spotlight radial gradients behind focal elements

```css
.spot{background:radial-gradient(40% 50% at 35% 40%,#2A2420 0%,#000 70%)}
img.tene{filter:contrast(1.35) brightness(.85)}
```

Full token file: [`../tokens/30-tenebrism.css`](../tokens/30-tenebrism.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![texture](../assets/textures/hero-patterns/30-tenebrism/texture.svg) | `texture` | `#F2EDE6` (ink) @ 0.05 | `assets/textures/hero-patterns/30-tenebrism/texture.svg` |

```js
import { texture } from 'hero-patterns';
el.style.backgroundImage = texture('#F2EDE6', 0.05);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![dark-matter](../assets/textures/transparent-textures/dark-matter.png) | [`dark-matter`](https://www.transparenttextures.com/patterns/dark-matter.png) | `assets/textures/transparent-textures/dark-matter.png` |
| ![black-felt](../assets/textures/transparent-textures/black-felt.png) | [`black-felt`](https://www.transparenttextures.com/patterns/black-felt.png) | `assets/textures/transparent-textures/black-felt.png` |
| ![dark-wall](../assets/textures/transparent-textures/dark-wall.png) | [`dark-wall`](https://www.transparenttextures.com/patterns/dark-wall.png) | `assets/textures/transparent-textures/dark-wall.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`dark_wood`](https://polyhaven.com/a/dark_wood): `assets/textures/photo/dark_wood.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `GodRays (single light source)`
- `StaticRadialGradient (spotlight)`
- `GrainGradient`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [glfx.js](https://evanw.github.io/glfx.js) | `glfx` | WebGL photo FX: dot screen, ink, vignette, tilt-shift, hexagonal pixelate | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `GodRays`** as one shaft of window light falling on the note: `colorBack: t("bg")`, `colors: [t("primary"), t("accent")]`, `colorBloom: t("primary")` (default bloom is purple), `offsetX: -.6`, `offsetY: -.8`, `density: .2`, `intensity: 1`, `bloom: .5`, `speed: 0`; mask it into a soft oval behind the note.
- **Texture:** SVG grain (`.8`, ink = accent) at 6% `screen`; Poly Haven `dark_wood` at 12% on the table edge.
- **Skip:** `texture` hero pattern, `dark-matter`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Rijksmuseum Collection](https://www.rijksmuseum.nl/en/collection) | Dutch masters, ornament designs, prints | Public domain (CC0) |
| [SMK Open (Danish National Gallery)](https://open.smk.dk) | high-res public-domain paintings | CC0 |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |

## Avoid
flat bright lighting, colorful UI chrome

## Prompt keywords
`tenebrism chiaroscuro portrait, single dramatic spotlight, pure black background, Caravaggio lighting, oil paint texture, minimal serif title`
