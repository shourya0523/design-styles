# 01. Neoclassical

> Marble, columns and restraint: Greco-Roman order with a modern editorial edge.

![Neoclassical reference](../assets/references/01-neoclassical.jpg)

**What the reference shows:** Posters built around white marble statues and temple facades on black or oxblood, tall condensed caps, small classical serif captions.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0E0C0B` |
| `surface` | `#23201F` |
| `ink` | `#E7DDD5` |
| `muted` | `#A59C9A` |
| `primary` | `#E7D3CC` |
| `secondary` | `#6E0F0D` |
| `accent` | `#B8954A` |
| `line` | `#3A3532` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Cinzel
- **Body:** Cormorant Garamond
- **Alternates:** Bodoni Moda (headlines with contrast)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Cinzel&family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 2px · lg 4px
- **Borders:** 1px solid line color, double rules (3px double) for frames
- **Shadow / depth:** 0 20px 40px rgba(0,0,0,.45) on statue cutouts only; UI stays flat
- **Shapes & motifs:** columns, pediments, arches, laurel wreaths, meander (Greek key) borders, centered medallions
- **Textures & materials:** white/grey marble (Poly Haven), plaster grain, subtle paper noise
- **Layout:** mirrored symmetry, centered axis, generous margins, roman-numeral numbering

## Applying it to UI
flat rectangular buttons with letterspaced small caps (0.2em); thin double-rule cards; Greek-key divider

```css
.meander{height:12px;background:repeating-linear-gradient(90deg,var(--line) 0 2px,transparent 2px 12px)}
h1{font-family:Cinzel;letter-spacing:.12em;text-transform:uppercase}
```

Full token file: [`../tokens/01-neoclassical.css`](../tokens/01-neoclassical.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![temple](../assets/textures/hero-patterns/01-neoclassical/temple.svg) | `temple` | `#B8954A` (accent) @ 0.45 | `assets/textures/hero-patterns/01-neoclassical/temple.svg` |
| ![squaresInSquares](../assets/textures/hero-patterns/01-neoclassical/squaresInSquares.svg) | `squaresInSquares` | `#B8954A` (accent) @ 0.25 | `assets/textures/hero-patterns/01-neoclassical/squaresInSquares.svg` |

```js
import { temple, squaresInSquares } from 'hero-patterns';
el.style.backgroundImage = temple('#B8954A', 0.45);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![white-plaster](../assets/textures/transparent-textures/white-plaster.png) | [`white-plaster`](https://www.transparenttextures.com/patterns/white-plaster.png) | `assets/textures/transparent-textures/white-plaster.png` |
| ![stucco](../assets/textures/transparent-textures/stucco.png) | [`stucco`](https://www.transparenttextures.com/patterns/stucco.png) | `assets/textures/transparent-textures/stucco.png` |
| ![beige-paper](../assets/textures/transparent-textures/beige-paper.png) | [`beige-paper`](https://www.transparenttextures.com/patterns/beige-paper.png) | `assets/textures/transparent-textures/beige-paper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`marble_01`](https://polyhaven.com/a/marble_01): `assets/textures/photo/marble_01.jpg`
- [`white_plaster_rough_01`](https://polyhaven.com/a/white_plaster_rough_01): `assets/textures/photo/white_plaster_rough_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (marble-white over cutouts)`
- `GrainGradient (dark oxblood backdrop)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [glfx.js](https://evanw.github.io/glfx.js) | `glfx` | WebGL photo FX: dot screen, ink, vignette, tilt-shift, hexagonal pixelate | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `PaperTexture`** as a plaster/stone slab behind the hero visual: `colorBack: t("surface")`, `colorPaper: t("primary")`, `colorShadow` = a warm token close to the paper (it tints the whole sheet: `line` can turn it grey, a saturated accent turns it pink; tune by eye), `roughness: .6`, `fiber: .15`, `folds: 0`, `wrinkles: 0`, `crumples: .2`. Pair it with an inline-SVG fluted column pair (or a Greek-key frieze) drawn as a motif: that is the signature, not the shader.
- **Texture:** Poly Haven `marble_01` at 12–18% `multiply`/`soft-light` on the hero frame; SVG grain (`baseFrequency .7`, ink = primary) at 10% `soft-light` on dark sections.
- **Skip:** `squaresInSquares`, `white-plaster` (generic); keep `temple` only as a thin footer band. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
rounded corners, bright saturated hues, playful sans

## Prompt keywords
`neoclassical poster, white marble statue, Doric columns, laurel wreath, Greek key border, Cinzel serif caps, symmetrical, black and oxblood with antique gold`
