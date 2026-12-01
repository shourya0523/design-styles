# 12. Memphis

> 1980s Milan: squiggles, clashing primaries, confetti geometry.

![Memphis reference](../assets/references/12-memphis.jpg)

**What the reference shows:** Posters dense with squiggles, terrazzo dots, zig-zags, 3D blocks and clashing pink/teal/red/yellow.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FFF4E0` |
| `surface` | `#FFFFFF` |
| `ink` | `#111111` |
| `muted` | `#5A8270` |
| `primary` | `#FF5CA8` |
| `secondary` | `#00B5AD` |
| `accent` | `#FFD400` |
| `line` | `#111111` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Rubik Mono One
- **Body:** Rubik
- **Alternates:** Bungee
- Google Fonts: `https://fonts.googleapis.com/css2?family=Rubik+Mono+One&family=Rubik&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 8px · lg pill (999px)
- **Borders:** 3px solid black
- **Shadow / depth:** 6px 6px 0 #111
- **Shapes & motifs:** squiggles, zig-zags, triangles, half circles, confetti dots, cylinders
- **Textures & materials:** terrazzo/black-dot patterns, stripes, grids
- **Layout:** objects collide, rotated blocks, layered pattern panels

## Applying it to UI
buttons with hard shadow and pattern fill on hover; cards with offset pattern back-plate

```css
.squiggle{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='12'%3E%3Cpath d='M0 6q5-6 10 0t10 0 10 0 10 0' fill='none' stroke='%23111' stroke-width='3'/%3E%3C/svg%3E")}
```

Full token file: [`../tokens/12-memphis.css`](../tokens/12-memphis.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![randomShapes](../assets/textures/hero-patterns/12-memphis/randomShapes.svg) | `randomShapes` | `#FF5CA8` (primary) @ 0.6 | `assets/textures/hero-patterns/12-memphis/randomShapes.svg` |
| ![wiggle](../assets/textures/hero-patterns/12-memphis/wiggle.svg) | `wiggle` | `#111111` (ink) @ 0.5 | `assets/textures/hero-patterns/12-memphis/wiggle.svg` |
| ![zigZag](../assets/textures/hero-patterns/12-memphis/zigZag.svg) | `zigZag` | `#00B5AD` (secondary) @ 0.5 | `assets/textures/hero-patterns/12-memphis/zigZag.svg` |

```js
import { randomShapes, wiggle, zigZag } from 'hero-patterns';
el.style.backgroundImage = randomShapes('#FF5CA8', 0.6);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![sprinkles](../assets/textures/transparent-textures/sprinkles.png) | [`sprinkles`](https://www.transparenttextures.com/patterns/sprinkles.png) | `assets/textures/transparent-textures/sprinkles.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-dots-md`, `pattern-zigzag-md`, `pattern-triangles-md` with `color: #111111` (pattern) and `background-color: #FFF4E0`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`terrazzo_tiles`](https://polyhaven.com/a/terrazzo_tiles): `assets/textures/photo/terrazzo_tiles.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `ColorPanels (layered colour planes)`

| Library | npm | Generates | License |
|---|---|---|---|
| [GeoPattern](https://github.com/btmills/geopattern) | `geopattern` | SVG geometric patterns from any string | MIT |
| [pattern.css](https://bansal.io/pattern-css) | `pattern.css` | CSS-only dots, lines, checks, zigzags | MIT |
| [css-doodle](https://css-doodle.com) | `css-doodle` | generative CSS grid art | MIT |
| [Hero Patterns](https://heropatterns.com) | `hero-patterns` | 87 recolourable SVG background patterns | MIT (pkg) / CC BY 4.0 (patterns) |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | `canvas-confetti` | confetti bursts, custom shapes/emoji | ISC |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **css-doodle** confetti fields in the hero and CTA: a 6–8 grid of squiggles, triangles, half-circles and dots in `primary`/`secondary`/`accent`/ink, random rotation and scale, some outlined (`border: 3px solid ink`). It replaces hand-placed shapes and every load looks composed but different (set `seed` on the element for stable screenshots: `<css-doodle seed="lumen">`).
- **Texture:** Poly Haven `terrazzo_tiles` at 20% on one band, or flat colour; no grain.
- **Skip:** `randomShapes`, `wiggle` (css-doodle replaces them); `zigZag` once as a strip at most. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Pattern Monster](https://pattern.monster) | editable SVG pattern generator | free / MIT repo |
| [css-doodle](https://css-doodle.com) | generative CSS patterns via a web component | MIT |
| [Tabler Icons](https://tabler.io/icons) | 5,000+ consistent stroke icons | MIT |

## Avoid
muted palettes, symmetry, subtlety

## Prompt keywords
`memphis design poster, squiggles, zig zags, confetti dots, clashing pink teal yellow, black outlines, geometric 3D shapes, 1980s`
