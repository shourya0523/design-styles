# 41. Neo Frutiger Aero

> Glossy optimism: aqua skies, bubbles, grass and glass.

![Neo Frutiger Aero reference](../assets/references/41-neo-frutiger-aero.jpg)

**What the reference shows:** Bubbly glass type, goldfish, blue skies, green fields, glossy plants and translucent orbs.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#DFF3FB` |
| `surface` | `#FFFFFF` |
| `ink` | `#0E3A4A` |
| `muted` | `#4A818C` |
| `primary` | `#2BA8E0` |
| `secondary` | `#6CC24A` |
| `accent` | `#FFFFFF` |
| `line` | `#8CC8E1` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Nunito
- **Body:** PT Sans
- **Alternates:** Signika (closest open Frutiger-style)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Nunito&family=PT+Sans&display=swap`

## Shape, radius, depth
- **Radii:** sm 10px · md 16px · lg pill (999px)
- **Borders:** 1px solid rgba(255,255,255,.7)
- **Shadow / depth:** inset 0 1px 0 #fff, 0 6px 16px rgba(14,58,74,.2)
- **Shapes & motifs:** bubbles, orbs, water drops, leaves, glossy pills
- **Textures & materials:** gloss highlights, water, sky, lens flare, Aero glass
- **Layout:** nature + tech: sky gradient with floating glossy UI

## Applying it to UI
7.css Aero windows; glossy pill buttons with top highlight; bubble decorations

```css
.gloss{background:linear-gradient(180deg,#7FD3F7 0%,#2BA8E0 50%,#1B8CC4 51%,#5CC6F2 100%);border-radius:999px;box-shadow:inset 0 1px 0 #fff}
.bubble{background:radial-gradient(circle at 30% 25%,#fff 0 12%,#BDEBFF55 40%,#2BA8E033 70%);border-radius:50%;border:1px solid #fff8}
```

Full token file: [`../tokens/41-neo-frutiger-aero.css`](../tokens/41-neo-frutiger-aero.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![bubbles](../assets/textures/hero-patterns/41-neo-frutiger-aero/bubbles.svg) | `bubbles` | `#FFFFFF` (surface) @ 0.6 | `assets/textures/hero-patterns/41-neo-frutiger-aero/bubbles.svg` |
| ![endlessClouds](../assets/textures/hero-patterns/41-neo-frutiger-aero/endlessClouds.svg) | `endlessClouds` | `#FFFFFF` (surface) @ 0.5 | `assets/textures/hero-patterns/41-neo-frutiger-aero/endlessClouds.svg` |

```js
import { bubbles, endlessClouds } from 'hero-patterns';
el.style.backgroundImage = bubbles('#FFFFFF', 0.6);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![white-wave](../assets/textures/transparent-textures/white-wave.png) | [`white-wave`](https://www.transparenttextures.com/patterns/white-wave.png) | `assets/textures/transparent-textures/white-wave.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-vertical-stripes-sm` with `color: #0E3A4A` (pattern) and `background-color: #DFF3FB`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Water (caustics)`
- `Metaballs (glossy bubbles)`
- `LiquidMetal (glass-gloss)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [three.js](https://threejs.org) | `three` | 3D chrome type, grids, glass | MIT |
| [7.css](https://khang-nd.github.io/7.css) | `7.css` | Win7 Aero UI | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `Water`** as glossy aqua behind the hero (`colorBack: t("primary")`, `colorHighlight: t("accent")`, `caustic: .25`, `waves: .4`, `speed: still ? 0 : .3`) or **`Metaballs`** for floating bubbles. Glass orbs and gloss as CSS gradients.
- **Texture:** No stock tile; sky gradient plus a soft white SVG grain at ~8% `soft-light`.
- **Skip:** `bubbles`, `white-wave`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [7.css](https://khang-nd.github.io/7.css) | Windows 7 Aero glass UI in CSS | MIT |
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | 3D, flat and high-contrast emoji | MIT |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [three.js](https://threejs.org) | WebGL 3D (chrome type, grids, glass) | MIT |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
dark moody themes, flat matte

## Prompt keywords
`Frutiger Aero aesthetic, aqua blue sky, glossy bubbles, green grass, translucent glass orbs, goldfish, clean humanist sans, 2000s optimism`
