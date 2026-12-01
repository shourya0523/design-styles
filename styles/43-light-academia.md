# 43. Light Academia

> Sunlit study: cream linen, classical paintings and serifs.

![Light Academia reference](../assets/references/43-light-academia.jpg)

**What the reference shows:** Renaissance fresco fragments in arches, classical paintings in gilt frames, cream paper and elegant serifs.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FAF6ED` |
| `surface` | `#FFFFFF` |
| `ink` | `#503A2D` |
| `muted` | `#8F7E6D` |
| `primary` | `#B08D57` |
| `secondary` | `#9DB0C2` |
| `accent` | `#C98E7A` |
| `line` | `#E0DAD0` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Cormorant Garamond
- **Body:** EB Garamond
- **Alternates:** Italiana
- Google Fonts: `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 4px · lg pill (999px)
- **Borders:** 1px solid #E0DAD0; arch frames
- **Shadow / depth:** 0 2px 8px rgba(80,58,45,.08)
- **Shapes & motifs:** arches, ovals, laurels, sparkle stars, books, busts
- **Textures & materials:** linen, cream paper, fresco, sunlight
- **Layout:** centered arch with art, airy serif type, tiny captions

## Applying it to UI
arched image masks; underlined serif links; cream cards

```css
.fresco{border-radius:999px 999px 0 0;overflow:hidden;border:1px solid #E0DAD0}
```

Full token file: [`../tokens/43-light-academia.css`](../tokens/43-light-academia.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![formalInvitation](../assets/textures/hero-patterns/43-light-academia/formalInvitation.svg) | `formalInvitation` | `#B08D57` (primary) @ 0.2 | `assets/textures/hero-patterns/43-light-academia/formalInvitation.svg` |
| ![overlappingCircles](../assets/textures/hero-patterns/43-light-academia/overlappingCircles.svg) | `overlappingCircles` | `#8F7E6D` (muted) @ 0.12 | `assets/textures/hero-patterns/43-light-academia/overlappingCircles.svg` |

```js
import { formalInvitation, overlappingCircles } from 'hero-patterns';
el.style.backgroundImage = formalInvitation('#B08D57', 0.2);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![textured-paper](../assets/textures/transparent-textures/textured-paper.png) | [`textured-paper`](https://www.transparenttextures.com/patterns/textured-paper.png) | `assets/textures/transparent-textures/textured-paper.png` |
| ![white-linen](../assets/textures/transparent-textures/white-linen.png) | [`white-linen`](https://www.transparenttextures.com/patterns/white-linen.png) | `assets/textures/transparent-textures/white-linen.png` |
| ![exclusive-paper](../assets/textures/transparent-textures/exclusive-paper.png) | [`exclusive-paper`](https://www.transparenttextures.com/patterns/exclusive-paper.png) | `assets/textures/transparent-textures/exclusive-paper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`white_plaster_rough_01`](https://polyhaven.com/a/white_plaster_rough_01): `assets/textures/photo/white_plaster_rough_01.jpg`
- [`marble_01`](https://polyhaven.com/a/marble_01): `assets/textures/photo/marble_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture`
- `GodRays (sunlit window)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `PaperTexture`** as parchment for the note and plans: `colorBack: t("bg")`, `colorPaper: t("surface")`, `colorShadow` = a warm token close to the paper (it tints the whole sheet: `line` can turn it grey, a saturated accent turns it pink; tune by eye), `fiber: .45`, `folds: .25`, `drops: .15`.
- **Texture:** Poly Haven `white_plaster_rough_01` or `marble_01` at 10% on one band.
- **Skip:** `formalInvitation`, `overlappingCircles`, `white-linen`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Rijksmuseum Collection](https://www.rijksmuseum.nl/en/collection) | Dutch masters, ornament designs, prints | Public domain (CC0) |
| [SMK Open (Danish National Gallery)](https://open.smk.dk) | high-res public-domain paintings | CC0 |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |
| [Iconoir](https://iconoir.com) | light geometric stroke icons | MIT |

## Avoid
dark palettes, neon, heavy UI

## Prompt keywords
`light academia aesthetic, creamy neutrals, Renaissance fresco in arch frame, elegant serif, linen texture, soft sunlight, classical`
