# 50. Neo-Brutalism

> Brutalism made friendly: bold color, thick outlines, hard shadows.

![Neo-Brutalism reference](../assets/references/50-neo-brutalism.jpg)

**What the reference shows:** Pastel-and-black UI posters with thick outlines, hard offset shadows, retro computer windows and chunky pills.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FFF4E0` |
| `surface` | `#FFFFFF` |
| `ink` | `#000000` |
| `muted` | `#493B46` |
| `primary` | `#FF6B9D` |
| `secondary` | `#88AAEE` |
| `accent` | `#FFDC58` |
| `line` | `#000000` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Archivo Black
- **Body:** Space Grotesk
- **Alternates:** Lexend Mega, Public Sans
- Google Fonts: `https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk&display=swap`

## Shape, radius, depth
- **Radii:** sm 5px · md 8px · lg pill (999px)
- **Borders:** 2–3px solid #000
- **Shadow / depth:** 4px 4px 0 #000 (hover: translate 4px & remove)
- **Shapes & motifs:** rectangles, pills, stars, windows, stickers
- **Textures & materials:** flat color, grid paper backgrounds
- **Layout:** chunky blocks, purposeful asymmetry, big type

## Applying it to UI
neobrutalism.dev / RetroUI components; press-in hover; bright flat fills

```css
.nb{border:3px solid #000;border-radius:8px;box-shadow:4px 4px 0 #000;transition:.1s}.nb:hover{transform:translate(4px,4px);box-shadow:none}
```

Full token file: [`../tokens/50-neo-brutalism.css`](../tokens/50-neo-brutalism.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![graphPaper](../assets/textures/hero-patterns/50-neo-brutalism/graphPaper.svg) | `graphPaper` | `#000000` (ink) @ 0.15 | `assets/textures/hero-patterns/50-neo-brutalism/graphPaper.svg` |
| ![ticTacToe](../assets/textures/hero-patterns/50-neo-brutalism/ticTacToe.svg) | `ticTacToe` | `#000000` (ink) @ 0.2 | `assets/textures/hero-patterns/50-neo-brutalism/ticTacToe.svg` |
| ![plus](../assets/textures/hero-patterns/50-neo-brutalism/plus.svg) | `plus` | `#FF6B9D` (primary) @ 0.5 | `assets/textures/hero-patterns/50-neo-brutalism/plus.svg` |

```js
import { graphPaper, ticTacToe, plus } from 'hero-patterns';
el.style.backgroundImage = graphPaper('#000000', 0.15);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![grid-me](../assets/textures/transparent-textures/grid-me.png) | [`grid-me`](https://www.transparenttextures.com/patterns/grid-me.png) | `assets/textures/transparent-textures/grid-me.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-grid-md`, `pattern-checks-md` with `color: #000000` (pattern) and `background-color: #FFF4E0`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `ColorPanels`

| Library | npm | Generates | License |
|---|---|---|---|
| [pattern.css](https://bansal.io/pattern-css) | `pattern.css` | CSS-only dots, lines, checks, zigzags | MIT |
| [neobrutalism.dev](https://www.neobrutalism.dev) | `shadcn registry` | neo-brutalist components | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** None needed: neo-brutalism is CSS (hard shadows, thick borders).
- **Texture:** `graphPaper` at ≤12% in the hero (legit); custom checker tile once.
- **Skip:** `plus` together with `graphPaper`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [neobrutalism.dev](https://www.neobrutalism.dev) | shadcn-based neo-brutalist components | MIT |
| [RetroUI](https://retroui.dev) | retro/neo-brutalist React + Tailwind components | MIT |
| [shadcn/ui](https://ui.shadcn.com) | copy-paste React components to restyle with tokens | MIT |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |

## Avoid
soft blurry shadows, gradients, thin borders

## Prompt keywords
`neo-brutalism UI, bold flat pastel colors, thick black outlines, hard offset shadows, large type, retro windows, stark playful layout`
