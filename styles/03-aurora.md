# 03. Aurora

> Iridescent light in motion: glowing gradients drifting over darkness.

![Aurora reference](../assets/references/03-aurora.jpg)

**What the reference shows:** Deep navy/black fields with cyan-to-violet light ribbons, glowing portals, aurora curtains, thin airy sans.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#05080C` |
| `surface` | `#0E1A24` |
| `ink` | `#EAF4FF` |
| `muted` | `#86B9DB` |
| `primary` | `#4EAFE0` |
| `secondary` | `#7B5CF0` |
| `accent` | `#3CF2B4` |
| `line` | `#1C3A52` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Sora
- **Body:** Inter
- **Alternates:** Space Grotesk
- Google Fonts: `https://fonts.googleapis.com/css2?family=Sora&family=Inter&display=swap`

## Shape, radius, depth
- **Radii:** sm 8px · md 16px · lg 28px
- **Borders:** 1px rgba(255,255,255,.12)
- **Shadow / depth:** 0 0 40px rgba(78,175,224,.35) glows instead of drop shadows
- **Shapes & motifs:** flowing ribbons, waves, soft orbs, light curtains, portals
- **Textures & materials:** blur(60–120px) gradient blobs, film grain over gradients
- **Layout:** big negative space, centered type over light, content floats on dark

## Applying it to UI
translucent dark cards with glowing border on hover; gradient CTA; animated mesh background

```css
.aurora{background:radial-gradient(60% 50% at 30% 30%,#3CF2B4AA,transparent),radial-gradient(50% 60% at 70% 40%,#7B5CF0AA,transparent),radial-gradient(70% 50% at 50% 80%,#4EAFE0AA,transparent),#05080C;filter:saturate(1.2)}
```

Full token file: [`../tokens/03-aurora.css`](../tokens/03-aurora.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![topography](../assets/textures/hero-patterns/03-aurora/topography.svg) | `topography` | `#EAF4FF` (ink) @ 0.06 | `assets/textures/hero-patterns/03-aurora/topography.svg` |

```js
import { topography } from 'hero-patterns';
el.style.backgroundImage = topography('#EAF4FF', 0.06);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![stardust](../assets/textures/transparent-textures/stardust.png) | [`stardust`](https://www.transparenttextures.com/patterns/stardust.png) | `assets/textures/transparent-textures/stardust.png` |
| ![dark-matter](../assets/textures/transparent-textures/dark-matter.png) | [`dark-matter`](https://www.transparenttextures.com/patterns/dark-matter.png) | `assets/textures/transparent-textures/dark-matter.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `MeshGradient (colors = primary, secondary, accent on bg)`
- `Waves / Warp (ribbon motion)`
- `GodRays (light curtains)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Vanta.js](https://www.vantajs.com) | `vanta` | fog, waves, net, halo, clouds backgrounds | MIT |
| [mesh-gradient](https://www.npmjs.com/package/mesh-gradient) | `mesh-gradient` | WebGL radial mesh gradients | ISC |
| [Granim.js](https://sarcadass.github.io/granim.js) | `granim` | animated gradient canvas | MIT |
| [simplex-noise](https://github.com/jwagner/simplex-noise.js) | `simplex-noise` | noise for organic shapes, grain, flow fields | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `MeshGradient`** as the full hero background: `colors: [t("accent"), t("secondary"), t("primary"), t("bg")]`, `distortion: .85`, `swirl: .35`, `speed: still ? 0 : .2`. Fallback: the token file's `.aurora` radial-gradient stack. A second, smaller `MeshGradient` may sit behind the CTA.
- **Texture:** SVG grain (`1.1`, ink = ink) at 7% `soft-light` over the gradient to kill banding.
- **Skip:** `topography`, `stardust` (the shader replaces both). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Vanta.js](https://www.vantajs.com) | WebGL backgrounds: waves, fog, net, halo, clouds | MIT |
| [Granim.js](https://sarcadass.github.io/granim.js) | animated gradient canvases | MIT |
| [three.js](https://threejs.org) | WebGL 3D (chrome type, grids, glass) | MIT |
| [Haikei](https://haikei.app) | SVG waves, blobs, layered shapes | free to use |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |

## Avoid
hard edges, heavy black outlines, flat fills

## Prompt keywords
`aurora borealis gradient, iridescent cyan violet green light ribbons, soft glow, dark navy background, translucent layers, flowing waves`
