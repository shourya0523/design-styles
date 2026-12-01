# 13. Bohemian

> Warm, layered, handmade: suns, leaves and earthy jewel tones.

![Bohemian reference](../assets/references/13-bohemian.jpg)

**What the reference shows:** Matisse-like leaf cutouts, sunbursts and retro groovy type in terracotta, sage, mustard and cream.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FAF3E7` |
| `surface` | `#E8DBC9` |
| `ink` | `#392E26` |
| `muted` | `#94786A` |
| `primary` | `#BE8D5B` |
| `secondary` | `#94AF8B` |
| `accent` | `#D9A23A` |
| `line` | `#D2B293` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Shrikhand
- **Body:** Lora
- **Alternates:** Fraunces
- Google Fonts: `https://fonts.googleapis.com/css2?family=Shrikhand&family=Lora:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 6px · md 16px · lg pill (999px)
- **Borders:** none or 1.5px terracotta
- **Shadow / depth:** 0 6px 18px rgba(57,46,38,.12)
- **Shapes & motifs:** organic leaves, sunbursts, arches, mandalas, rainbows
- **Textures & materials:** woven textile, macramé, kraft paper, riso grain
- **Layout:** arched frames, centered sun motifs, loose collage

## Applying it to UI
pill buttons in terracotta; arched image masks; hand-drawn leaf dividers

```css
.arch{border-radius:999px 999px 0 0;overflow:hidden}
```

Full token file: [`../tokens/13-bohemian.css`](../tokens/13-bohemian.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![aztec](../assets/textures/hero-patterns/13-bohemian/aztec.svg) | `aztec` | `#BE8D5B` (primary) @ 0.3 | `assets/textures/hero-patterns/13-bohemian/aztec.svg` |
| ![moroccan](../assets/textures/hero-patterns/13-bohemian/moroccan.svg) | `moroccan` | `#94AF8B` (secondary) @ 0.3 | `assets/textures/hero-patterns/13-bohemian/moroccan.svg` |
| ![leaf](../assets/textures/hero-patterns/13-bohemian/leaf.svg) | `leaf` | `#94AF8B` (secondary) @ 0.25 | `assets/textures/hero-patterns/13-bohemian/leaf.svg` |

```js
import { aztec, moroccan, leaf } from 'hero-patterns';
el.style.backgroundImage = aztec('#BE8D5B', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![tapestry](../assets/textures/transparent-textures/tapestry.png) | [`tapestry`](https://www.transparenttextures.com/patterns/tapestry.png) | `assets/textures/transparent-textures/tapestry.png` |
| ![rough-cloth](../assets/textures/transparent-textures/rough-cloth.png) | [`rough-cloth`](https://www.transparenttextures.com/patterns/rough-cloth.png) | `assets/textures/transparent-textures/rough-cloth.png` |
| ![handmade-paper](../assets/textures/transparent-textures/handmade-paper.png) | [`handmade-paper`](https://www.transparenttextures.com/patterns/handmade-paper.png) | `assets/textures/transparent-textures/handmade-paper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`clay_plaster`](https://polyhaven.com/a/clay_plaster): `assets/textures/photo/clay_plaster.jpg`
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `GrainGradient (warm sun glow)`

| Library | npm | Generates | License |
|---|---|---|---|
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [poline](https://meodai.github.io/poline) | `poline` | palette generator between anchor colours | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `GrainGradient`** as a big woven-light sun disc in the hero: `colorBack: t("bg")`, `colors: [t("accent"), t("primary"), t("secondary")]`, `shape: "sphere"`, `noise: .4`, `softness: .6`. **blobshape** for organic, hand-cut frames around the note and plan cards (`edges: 7`, `growth: 7`).
- **Texture:** SVG grain (`.55`, coarse, ink = primary) at 22% `multiply`; Poly Haven `rough_linen` at 14% on one band.
- **Skip:** `leaf`, `moroccan`; `aztec` once as a border strip. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Haikei](https://haikei.app) | SVG waves, blobs, layered shapes | free to use |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
chrome, neon, cold greys

## Prompt keywords
`bohemian boho poster, sunburst, organic leaf cutouts, terracotta sage mustard cream, groovy retro serif, woven texture, mandala`
