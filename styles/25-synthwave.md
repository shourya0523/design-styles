# 25. Synthwave

> Outrun 80s: neon grid horizons, chrome type, sunsets.

![Synthwave reference](../assets/references/25-synthwave.jpg)

**What the reference shows:** Retro-wave posters: neon sunset stripes, perspective grids, chrome script, DeLoreans and palm silhouettes.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0A041A` |
| `surface` | `#1D1A3B` |
| `ink` | `#F8E9FF` |
| `muted` | `#AB8F88` |
| `primary` | `#FF2E97` |
| `secondary` | `#00E5FF` |
| `accent` | `#FFB800` |
| `line` | `#663355` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Monoton
- **Body:** Audiowide
- **Alternates:** Righteous, Mr Dafoe (script)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Monoton&family=Audiowide&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 6px · lg 12px
- **Borders:** 2px neon magenta/cyan
- **Shadow / depth:** 0 0 20px #FF2E97AA
- **Shapes & motifs:** sun with horizontal slits, perspective grid, palm trees, mountains, triangles
- **Textures & materials:** VHS noise, scanlines, chrome, glow
- **Layout:** horizon line at 60%, sun centered, title over sun

## Applying it to UI
neon-outline buttons; chrome gradient headings; grid floor backgrounds

```css
.sun{background:linear-gradient(#FFB800,#FF2E97);-webkit-mask:repeating-linear-gradient(transparent 0 55%,#000 55% 100%) 0 0/100% 14px;border-radius:50%}
.grid{background:linear-gradient(#FF2E97 1px,transparent 1px),linear-gradient(90deg,#FF2E97 1px,transparent 1px);background-size:40px 40px;transform:perspective(300px) rotateX(60deg)}
```

Full token file: [`../tokens/25-synthwave.css`](../tokens/25-synthwave.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![graphPaper](../assets/textures/hero-patterns/25-synthwave/graphPaper.svg) | `graphPaper` | `#FF2E97` (primary) @ 0.45 | `assets/textures/hero-patterns/25-synthwave/graphPaper.svg` |
| ![fourPointStars](../assets/textures/hero-patterns/25-synthwave/fourPointStars.svg) | `fourPointStars` | `#F8E9FF` (ink) @ 0.3 | `assets/textures/hero-patterns/25-synthwave/fourPointStars.svg` |

```js
import { graphPaper, fourPointStars } from 'hero-patterns';
el.style.backgroundImage = graphPaper('#FF2E97', 0.45);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![stardust](../assets/textures/transparent-textures/stardust.png) | [`stardust`](https://www.transparenttextures.com/patterns/stardust.png) | `assets/textures/transparent-textures/stardust.png` |
| ![dark-matter](../assets/textures/transparent-textures/dark-matter.png) | [`dark-matter`](https://www.transparenttextures.com/patterns/dark-matter.png) | `assets/textures/transparent-textures/dark-matter.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-grid-lg` with `color: #F8E9FF` (pattern) and `background-color: #0A041A`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Waves (neon horizon lines)`
- `LiquidMetal (chrome logo)`
- `MeshGradient (sunset sky)`

| Library | npm | Generates | License |
|---|---|---|---|
| [three.js](https://threejs.org) | `three` | 3D chrome type, grids, glass | MIT |
| [postprocessing](https://github.com/pmndrs/postprocessing) | `postprocessing` | three.js Bloom, Glitch, Scanline, ChromaticAberration, DotScreen, Noise | Zlib |
| [Vanta.js](https://www.vantajs.com) | `vanta` | fog, waves, net, halo, clouds backgrounds | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `Warp`** clipped inside the sun disc for banded, wobbling stripes: `colors: [t("accent"), t("primary"), t("secondary"), t("primary")]`, `shape: "stripes"`, `distortion: .15`, `swirl: .1`, `speed: still ? 0 : .2`. Keep the perspective grid in CSS.
- **Texture:** CRT scanlines at 6%; no stock tile.
- **Skip:** `graphPaper`, `fourPointStars`, `stardust`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [three.js](https://threejs.org) | WebGL 3D (chrome type, grids, glass) | MIT |
| [Vanta.js](https://www.vantajs.com) | WebGL backgrounds: waves, fog, net, halo, clouds | MIT |
| [PowerGlitch](https://github.com/7PH/powerglitch) | one-line glitch effect for any element | MIT |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |

## Avoid
flat pastels, organic textures

## Prompt keywords
`synthwave outrun poster, neon pink cyan sunset, perspective grid horizon, chrome 3D type, palm trees, VHS texture, purple sky`
