# 28. Bento Box

> Modular rounded tiles: one idea per cell, Apple-style product grids.

![Bento Box reference](../assets/references/28-bento-box.jpg)

**What the reference shows:** Product/landing grids of rounded tiles mixing photos, stats, icons and dark/light cards.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F5F5F7` |
| `surface` | `#FFFFFF` |
| `ink` | `#1D1D1F` |
| `muted` | `#6E6E73` |
| `primary` | `#0071E3` |
| `secondary` | `#303735` |
| `accent` | `#7C5CFF` |
| `line` | `#E5E5EA` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Inter
- **Body:** Inter
- **Alternates:** Geist, Manrope
- Google Fonts: `https://fonts.googleapis.com/css2?family=Inter&display=swap`

## Shape, radius, depth
- **Radii:** sm 12px · md 20px · lg 32px
- **Borders:** 1px solid #E5E5EA (or none)
- **Shadow / depth:** 0 1px 2px rgba(0,0,0,.04),0 8px 24px rgba(0,0,0,.06)
- **Shapes & motifs:** rounded rectangles of varied spans, icon chips, stat numbers
- **Textures & materials:** clean photo, subtle gradient, glass
- **Layout:** CSS grid: 4–6 cols, tiles span 1×1, 2×1, 2×2; gap 12–16px

## Applying it to UI
Magic UI BentoGrid; hover lifts 2px; micro-animations inside tiles

```css
.bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:180px;gap:16px}.bento>.w2{grid-column:span 2}.bento>.h2{grid-row:span 2}.bento>*{border-radius:24px;background:#fff;padding:24px}
```

Full token file: [`../tokens/28-bento-box.css`](../tokens/28-bento-box.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![plus](../assets/textures/hero-patterns/28-bento-box/plus.svg) | `plus` | `#1D1D1F` (ink) @ 0.06 | `assets/textures/hero-patterns/28-bento-box/plus.svg` |
| ![graphPaper](../assets/textures/hero-patterns/28-bento-box/graphPaper.svg) | `graphPaper` | `#1D1D1F` (ink) @ 0.05 | `assets/textures/hero-patterns/28-bento-box/graphPaper.svg` |

```js
import { plus, graphPaper } from 'hero-patterns';
el.style.backgroundImage = plus('#1D1D1F', 0.06);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![subtle-dots](../assets/textures/transparent-textures/subtle-dots.png) | [`subtle-dots`](https://www.transparenttextures.com/patterns/subtle-dots.png) | `assets/textures/transparent-textures/subtle-dots.png` |
| ![noisy](../assets/textures/transparent-textures/noisy.png) | [`noisy`](https://www.transparenttextures.com/patterns/noisy.png) | `assets/textures/transparent-textures/noisy.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-cross-dots-md` with `color: #1D1D1F` (pattern) and `background-color: #F5F5F7`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `MeshGradient / StaticMeshGradient (hero tile)`
- `DotGrid (feature tile)`
- `PulsingBorder (highlight tile)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Magic UI](https://magicui.design) | `shadcn registry` | bento grid, shimmer, particles | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders** inside two bento tiles: `MeshGradient` (primary/accent/secondary on surface, `speed: still ? 0 : .2`) in the big tile, `DotGrid` (`colorFill: t("surface")` on a coloured tile, or `t("muted")` only on a light tile; `size: 1.5`, `gapX: 14`) in a small one.
- **Texture:** None beyond the tiles.
- **Skip:** `graphPaper`, `plus`, `subtle-dots`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Magic UI](https://magicui.design) | bento grid, marquee, shimmer, dock components | MIT |
| [shadcn/ui](https://ui.shadcn.com) | copy-paste React components to restyle with tokens | MIT |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
dense text tiles, mismatched radii

## Prompt keywords
`bento box grid UI, rounded modular cards, neutral palette, subtle shadows, product features, clean sans-serif, Apple style`
