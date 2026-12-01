# 04. Ethereal

> Dreamlike softness: blurred motion, haze and whispered contrast.

![Ethereal reference](../assets/references/04-ethereal.jpg)

**What the reference shows:** Long-exposure, motion-blurred figures in hazy teal and rust light; small refined type floating over atmospheric photos.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#E9EFEC` |
| `surface` | `#A5C5BE` |
| `ink` | `#1B2A29` |
| `muted` | `#4F7F88` |
| `primary` | `#30677E` |
| `secondary` | `#C9796A` |
| `accent` | `#E8D5C4` |
| `line` | `#C8D6D2` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Cormorant
- **Body:** Karla
- **Alternates:** Italiana
- Google Fonts: `https://fonts.googleapis.com/css2?family=Cormorant&family=Karla&display=swap`

## Shape, radius, depth
- **Radii:** sm 4px · md 12px · lg 24px
- **Borders:** none, or 1px rgba(0,0,0,.08)
- **Shadow / depth:** 0 30px 60px -20px rgba(27,42,41,.25) (feathered)
- **Shapes & motifs:** soft ovals, veils, blurred silhouettes, light leaks
- **Textures & materials:** gaussian blur, motion blur, sheer overlays, fine grain
- **Layout:** lots of air, type small and centered, image-led

## Applying it to UI
low-contrast ghost buttons; frosted cards; slow fades (600ms+ ease-out)

```css
.veil{backdrop-filter:blur(18px);background:rgba(255,255,255,.35)}
img.dream{filter:blur(1px) saturate(.85) contrast(.92)}
```

Full token file: [`../tokens/04-ethereal.css`](../tokens/04-ethereal.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![endlessClouds](../assets/textures/hero-patterns/04-ethereal/endlessClouds.svg) | `endlessClouds` | `#A5C5BE` (surface) @ 0.5 | `assets/textures/hero-patterns/04-ethereal/endlessClouds.svg` |
| ![overcast](../assets/textures/hero-patterns/04-ethereal/overcast.svg) | `overcast` | `#4F7F88` (muted) @ 0.15 | `assets/textures/hero-patterns/04-ethereal/overcast.svg` |

```js
import { endlessClouds, overcast } from 'hero-patterns';
el.style.backgroundImage = endlessClouds('#A5C5BE', 0.5);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![white-linen](../assets/textures/transparent-textures/white-linen.png) | [`white-linen`](https://www.transparenttextures.com/patterns/white-linen.png) | `assets/textures/transparent-textures/white-linen.png` |
| ![subtle-white-feathers](../assets/textures/transparent-textures/subtle-white-feathers.png) | [`subtle-white-feathers`](https://www.transparenttextures.com/patterns/subtle-white-feathers.png) | `assets/textures/transparent-textures/subtle-white-feathers.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `StaticMeshGradient (pale teal/rust haze)`
- `GrainGradient`
- `Warp (slow drift)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [glfx.js](https://evanw.github.io/glfx.js) | `glfx` | WebGL photo FX: dot screen, ink, vignette, tilt-shift, hexagonal pixelate | MIT |
| [Granim.js](https://sarcadass.github.io/granim.js) | `granim` | animated gradient canvas | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `StaticMeshGradient`** (no animation cost) as the hazy field behind the hero: `colors: [t("bg"), t("accent"), t("secondary"), t("surface")]`, `waveX: .6`, `waveY: .4`, `mixing: .9`, `grainOverlay: .15`. Blur the note card's edges with `backdrop-filter`.
- **Texture:** SVG grain (`.9`, ink = primary) at 10% `soft-light`.
- **Skip:** `overcast`, `white-linen`; `endlessClouds` only if barely visible (≤6%). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |
| [Granim.js](https://sarcadass.github.io/granim.js) | animated gradient canvases | MIT |
| [Iconoir](https://iconoir.com) | light geometric stroke icons | MIT |

## Avoid
harsh contrast, thick strokes, crowded layouts

## Prompt keywords
`ethereal dreamy poster, motion blur long exposure figure, pale teal haze, soft rust light, sheer overlays, minimal serif, low contrast, feathered shadows`
