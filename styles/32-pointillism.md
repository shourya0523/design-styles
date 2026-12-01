# 32. Pointillism

> Dots build the image: stippling and optical mixing.

![Pointillism reference](../assets/references/32-pointillism.jpg)

**What the reference shows:** Stippled pink ice-cream swirl, dotted portraits and swirling dot clouds in black, sand and blush.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F6D9E8` |
| `surface` | `#FFF8F2` |
| `ink` | `#121011` |
| `muted` | `#615A57` |
| `primary` | `#CC9771` |
| `secondary` | `#7A9CC6` |
| `accent` | `#E86A92` |
| `line` | `#CBBAC1` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Fraunces
- **Body:** Work Sans
- **Alternates:** Space Grotesk
- Google Fonts: `https://fonts.googleapis.com/css2?family=Fraunces&family=Work+Sans&display=swap`

## Shape, radius, depth
- **Radii:** sm 4px · md 12px · lg pill (999px)
- **Borders:** dotted borders (border-style:dotted)
- **Shadow / depth:** none
- **Shapes & motifs:** dots of varying density, stipple gradients, swirls
- **Textures & materials:** stipple, riso grain, impressionist dabs
- **Layout:** subject rendered in dots on flat color, small editorial type

## Applying it to UI
dot-pattern fills and gradients; dotted dividers; p5.js stippling for hero images

```css
.stipple{background:radial-gradient(#121011 1px,transparent 1.6px) 0 0/6px 6px;-webkit-mask:linear-gradient(#000,transparent)}
```

Full token file: [`../tokens/32-pointillism.css`](../tokens/32-pointillism.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![pixelDots](../assets/textures/hero-patterns/32-pointillism/pixelDots.svg) | `pixelDots` | `#121011` (ink) @ 0.3 | `assets/textures/hero-patterns/32-pointillism/pixelDots.svg` |
| ![texture](../assets/textures/hero-patterns/32-pointillism/texture.svg) | `texture` | `#E86A92` (accent) @ 0.4 | `assets/textures/hero-patterns/32-pointillism/texture.svg` |

```js
import { pixelDots, texture } from 'hero-patterns';
el.style.backgroundImage = pixelDots('#121011', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![sprinkles](../assets/textures/transparent-textures/sprinkles.png) | [`sprinkles`](https://www.transparenttextures.com/patterns/sprinkles.png) | `assets/textures/transparent-textures/sprinkles.png` |
| ![retina-dust](../assets/textures/transparent-textures/retina-dust.png) | [`retina-dust`](https://www.transparenttextures.com/patterns/retina-dust.png) | `assets/textures/transparent-textures/retina-dust.png` |
| ![subtle-freckles](../assets/textures/transparent-textures/subtle-freckles.png) | [`subtle-freckles`](https://www.transparenttextures.com/patterns/subtle-freckles.png) | `assets/textures/transparent-textures/subtle-freckles.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-dots-sm` with `color: #121011` (pattern) and `background-color: #F6D9E8`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `HalftoneDots`
- `DotGrid`
- `DotOrbit`

| Library | npm | Generates | License |
|---|---|---|---|
| [p5.js](https://p5js.org) | `p5` | generative stippling, brushes, noise | LGPL-2.1 |
| [d3-delaunay](https://github.com/d3/d3-delaunay) | `d3-delaunay` | Voronoi/stippling, stained-glass cells | ISC |
| [image-q](https://github.com/ibezkrovnyi/image-quantization) | `image-q` | palette quantization + dithering | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **p5.js** paints the hero canvas: seeded (`randomSeed(7)`, `noiseSeed(7)`), 6–10k dots of 3–6px along a noise flow field, colour chosen by `lerpColor` between `primary`/`secondary`/`accent` per region so colours optically mix. `noLoop()`. Fallback: CSS radial-gradient dots. Optional second pass: **d3-delaunay** weighted stippling for a recognisable shape.
- **Texture:** Canvas-weave paper: SVG grain (`.6`) at ~22% `multiply`; radial-mask the p5 canvas so its edge never shows as a rectangle.
- **Skip:** `texture`, `sprinkles`, `pixelDots`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [p5.js](https://p5js.org) | generative drawing (stippling, dots, noise) | LGPL-2.1 |
| [css-doodle](https://css-doodle.com) | generative CSS patterns via a web component | MIT |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |

## Avoid
solid flat fills only, heavy outlines

## Prompt keywords
`pointillism stipple illustration, dense dot clusters, optical color mixing, blush pink background, black dots, impressionist palette`
