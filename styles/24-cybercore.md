# 24. Cybercore

> Hacker neon: glitch, code and electric chrome on black.

![Cybercore reference](../assets/references/24-cybercore.jpg)

**What the reference shows:** Black posters with electric blue/violet chrome chains, rave typography, glitch artifacts and code panels.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#01030B` |
| `surface` | `#0A0F2A` |
| `ink` | `#DCE6FF` |
| `muted` | `#7F88BF` |
| `primary` | `#3D5AFE` |
| `secondary` | `#B14CFF` |
| `accent` | `#00FF9C` |
| `line` | `#272A53` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Orbitron
- **Body:** Share Tech Mono
- **Alternates:** JetBrains Mono, Major Mono Display
- Google Fonts: `https://fonts.googleapis.com/css2?family=Orbitron&family=Share+Tech+Mono&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 2px · lg 4px
- **Borders:** 1px neon lines; clipped corners (augmented-ui)
- **Shadow / depth:** 0 0 12px currentColor (neon glow)
- **Shapes & motifs:** clipped polygons, chains, wireframes, HUD brackets, barcodes
- **Textures & materials:** scanlines, RGB split, noise, chrome
- **Layout:** HUD panels, dense data, asymmetric blocks

## Applying it to UI
augmented-ui clipped frames; Arwes animated borders; glitch on hover

```css
.scan{background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 3px)}
.rgb{text-shadow:2px 0 #FF0055,-2px 0 #00E5FF}
```

Full token file: [`../tokens/24-cybercore.css`](../tokens/24-cybercore.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![circuitBoard](../assets/textures/hero-patterns/24-cybercore/circuitBoard.svg) | `circuitBoard` | `#3D5AFE` (primary) @ 0.35 | `assets/textures/hero-patterns/24-cybercore/circuitBoard.svg` |
| ![signal](../assets/textures/hero-patterns/24-cybercore/signal.svg) | `signal` | `#00FF9C` (accent) @ 0.3 | `assets/textures/hero-patterns/24-cybercore/signal.svg` |
| ![hexagons](../assets/textures/hero-patterns/24-cybercore/hexagons.svg) | `hexagons` | `#3D5AFE` (primary) @ 0.2 | `assets/textures/hero-patterns/24-cybercore/hexagons.svg` |

```js
import { circuitBoard, signal, hexagons } from 'hero-patterns';
el.style.backgroundImage = circuitBoard('#3D5AFE', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![carbon-fibre](../assets/textures/transparent-textures/carbon-fibre.png) | [`carbon-fibre`](https://www.transparenttextures.com/patterns/carbon-fibre.png) | `assets/textures/transparent-textures/carbon-fibre.png` |
| ![dark-matter](../assets/textures/transparent-textures/dark-matter.png) | [`dark-matter`](https://www.transparenttextures.com/patterns/dark-matter.png) | `assets/textures/transparent-textures/dark-matter.png` |
| ![micro-carbon](../assets/textures/transparent-textures/micro-carbon.png) | [`micro-carbon`](https://www.transparenttextures.com/patterns/micro-carbon.png) | `assets/textures/transparent-textures/micro-carbon.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-horizontal-lines-sm` with `color: #DCE6FF` (pattern) and `background-color: #01030B`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`rusty_metal_02`](https://polyhaven.com/a/rusty_metal_02): `assets/textures/photo/rusty_metal_02.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `NeuroNoise (electric field)`
- `Voronoi (cellular tech)`
- `LiquidMetal (chrome chains)`

| Library | npm | Generates | License |
|---|---|---|---|
| [postprocessing](https://github.com/pmndrs/postprocessing) | `postprocessing` | three.js Bloom, Glitch, Scanline, ChromaticAberration, DotScreen, Noise | Zlib |
| [PowerGlitch](https://github.com/7PH/powerglitch) | `powerglitch` | glitch any element | MIT (repo) |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [simplex-noise](https://github.com/jwagner/simplex-noise.js) | `simplex-noise` | noise for organic shapes, grain, flow fields | MIT |
| [three.js](https://threejs.org) | `three` | 3D chrome type, grids, glass | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `NeuroNoise`** as the hero background (`colorBack: t("bg")`, `colorMid: t("primary")`, `colorFront: t("accent")`, `brightness: .05`, `contrast: .35`, `speed: still ? 0 : .5`). **PowerGlitch** on the logo/h1 with `playMode: "hover"` (skip when `still`).
- **Texture:** CSS scanlines (`repeating-linear-gradient` 2px) at 8% over the hero.
- **Skip:** `carbon-fibre`, `circuitBoard`, `signal`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [augmented-ui](https://augmented-ui.com) | sci-fi clipped corners & borders in pure CSS | BSD-2-Clause |
| [Arwes](https://arwes.dev) | futuristic sci-fi UI framework (frames, sounds, animations) | MIT |
| [PowerGlitch](https://github.com/7PH/powerglitch) | one-line glitch effect for any element | MIT |
| [three.js](https://threejs.org) | WebGL 3D (chrome type, grids, glass) | MIT |
| [Tabler Icons](https://tabler.io/icons) | 5,000+ consistent stroke icons | MIT |

## Avoid
warm earthy tones, serifs, soft shadows

## Prompt keywords
`cybercore poster, neon blue and violet on black, glitch effects, chrome 3D chains, code patterns, HUD interface, scanlines`
