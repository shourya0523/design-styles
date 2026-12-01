# 10. Luxury Typography

> Type is the brand: high-contrast serifs, wide tracking, silence.

![Luxury Typography reference](../assets/references/10-luxury-typography.jpg)

**What the reference shows:** Moody photo posters (velvet, cocktails, yacht) with oversized elegant serif or script titles and tiny tracked captions.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0C0907` |
| `surface` | `#18262F` |
| `ink` | `#E9E4DC` |
| `muted` | `#C7C2B7` |
| `primary` | `#B08D57` |
| `secondary` | `#2C3B2F` |
| `accent` | `#866D55` |
| `line` | `#453B31` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Bodoni Moda
- **Body:** Jost
- **Alternates:** Italiana, Cormorant Garamond Italic
- Google Fonts: `https://fonts.googleapis.com/css2?family=Bodoni+Moda&family=Jost&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg 2px
- **Borders:** none or 0.5px hairline
- **Shadow / depth:** none
- **Shapes & motifs:** almost none: hairlines, monogram, fine rules
- **Textures & materials:** foil stamping, velvet, linen, dark photography
- **Layout:** huge display line + tiny caption (0.3em tracking); asymmetric but quiet

## Applying it to UI
text-only buttons with underline; uppercase 11–12px tracked labels; no icons where words work

```css
.caption{font:500 11px/1.4 Jost;letter-spacing:.32em;text-transform:uppercase}
h1{font-family:'Bodoni Moda';font-weight:400;font-size:clamp(48px,9vw,140px);line-height:.9}
```

Full token file: [`../tokens/10-luxury-typography.css`](../tokens/10-luxury-typography.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![formalInvitation](../assets/textures/hero-patterns/10-luxury-typography/formalInvitation.svg) | `formalInvitation` | `#B08D57` (primary) @ 0.12 | `assets/textures/hero-patterns/10-luxury-typography/formalInvitation.svg` |

```js
import { formalInvitation } from 'hero-patterns';
el.style.backgroundImage = formalInvitation('#B08D57', 0.12);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![fake-luxury](../assets/textures/transparent-textures/fake-luxury.png) | [`fake-luxury`](https://www.transparenttextures.com/patterns/fake-luxury.png) | `assets/textures/transparent-textures/fake-luxury.png` |
| ![black-linen](../assets/textures/transparent-textures/black-linen.png) | [`black-linen`](https://www.transparenttextures.com/patterns/black-linen.png) | `assets/textures/transparent-textures/black-linen.png` |
| ![low-contrast-linen](../assets/textures/transparent-textures/low-contrast-linen.png) | [`low-contrast-linen`](https://www.transparenttextures.com/patterns/low-contrast-linen.png) | `assets/textures/transparent-textures/low-contrast-linen.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`velour_velvet`](https://polyhaven.com/a/velour_velvet): `assets/textures/photo/velour_velvet.jpg`
- [`rough_linen`](https://polyhaven.com/a/rough_linen): `assets/textures/photo/rough_linen.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `LiquidMetal (foil-stamp headline)`
- `GrainGradient (deep backdrop)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Splitting.js](https://splitting.js.org) | `splitting` | per-letter type animation | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Splitting.js** splits the h1 into letters; stagger an opacity/tracking reveal on load (`animation-delay: calc(var(--char-index) * 30ms)`, only under `prefers-reduced-motion: no-preference`). Silence is the point: no other generator.
- **Texture:** SVG grain (`.9`, ink = primary) at 6% `screen` on the dark field: luxury paper, not noise.
- **Skip:** `formalInvitation`, `fake-luxury`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Fontsource](https://fontsource.org) | self-host every Google/OFL font via npm | MIT + font licenses |
| [Velvetyne](https://velvetyne.fr) | experimental libre type (Karrik, Basteleur, Terminal Grotesque) | OFL |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |

## Avoid
drop shadows, icons everywhere, bright colors

## Prompt keywords
`luxury typographic poster, high-contrast Didone serif, wide letter spacing, gold foil, monochrome dark palette, minimal composition`
