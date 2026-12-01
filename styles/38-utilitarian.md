# 38. Utilitarian

> Function first: grid, mono type, labels, no decoration.

![Utilitarian reference](../assets/references/38-utilitarian.jpg)

**What the reference shows:** Swiss editorial sheets, product diagrams, numbered specs, one bright accent block (yellow/orange).

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F5F3EC` |
| `surface` | `#FFFFFF` |
| `ink` | `#1A1A1A` |
| `muted` | `#6F6F6F` |
| `primary` | `#FF4F00` |
| `secondary` | `#F5E776` |
| `accent` | `#1A1A1A` |
| `line` | `#C4C3B4` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Inter Tight
- **Body:** IBM Plex Mono
- **Alternates:** Space Mono, JetBrains Mono
- Google Fonts: `https://fonts.googleapis.com/css2?family=Inter+Tight&family=IBM+Plex+Mono&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 2px · lg 4px
- **Borders:** 1px solid #1A1A1A
- **Shadow / depth:** none
- **Shapes & motifs:** rectangles, rules, crosshairs, numbers, arrows
- **Textures & materials:** flat print, technical drawing lines
- **Layout:** strict 12-col grid, numbered sections, metadata labels

## Applying it to UI
tables, labels, spec sheets; orange for one primary action only

```css
.label{font:500 11px/1 'IBM Plex Mono';text-transform:uppercase;letter-spacing:.06em;color:#6F6F6F}
.grid12{display:grid;grid-template-columns:repeat(12,1fr);gap:16px}
```

Full token file: [`../tokens/38-utilitarian.css`](../tokens/38-utilitarian.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![graphPaper](../assets/textures/hero-patterns/38-utilitarian/graphPaper.svg) | `graphPaper` | `#C4C3B4` (line) @ 0.5 | `assets/textures/hero-patterns/38-utilitarian/graphPaper.svg` |
| ![plus](../assets/textures/hero-patterns/38-utilitarian/plus.svg) | `plus` | `#1A1A1A` (ink) @ 0.15 | `assets/textures/hero-patterns/38-utilitarian/plus.svg` |

```js
import { graphPaper, plus } from 'hero-patterns';
el.style.backgroundImage = graphPaper('#C4C3B4', 0.5);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![grid-me](../assets/textures/transparent-textures/grid-me.png) | [`grid-me`](https://www.transparenttextures.com/patterns/grid-me.png) | `assets/textures/transparent-textures/grid-me.png` |
| ![tiny-grid](../assets/textures/transparent-textures/tiny-grid.png) | [`tiny-grid`](https://www.transparenttextures.com/patterns/tiny-grid.png) | `assets/textures/transparent-textures/tiny-grid.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-grid-sm`, `pattern-cross-dots-sm` with `color: #1A1A1A` (pattern) and `background-color: #F5F3EC`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `DotGrid`

| Library | npm | Generates | License |
|---|---|---|---|
| [pattern.css](https://bansal.io/pattern-css) | `pattern.css` | CSS-only dots, lines, checks, zigzags | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** None needed. Optional **Paper Shaders `DotGrid`** (`colorFill: t("muted")`, `size: 1`, `gapX: 12`) behind the note as a dot-matrix field.
- **Texture:** `graphPaper` is the motif (keep at ≤10%); no grain.
- **Skip:** `plus` (pick graph or plus, not both). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Pico CSS](https://picocss.com) | classless semantic CSS — a clean default base | MIT |
| [Tabler Icons](https://tabler.io/icons) | 5,000+ consistent stroke icons | MIT |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |
| [Iconoir](https://iconoir.com) | light geometric stroke icons | MIT |

## Avoid
ornament, gradients, rounded playful UI

## Prompt keywords
`utilitarian design poster, Swiss grid, monospace labels, technical specs, muted off-white with one orange accent block, no decoration`
