# 05. Filigree

> Fine metalwork lines: lace-like ornament framing precious content.

![Filigree reference](../assets/references/05-filigree.jpg)

**What the reference shows:** Delicate blue-and-white or gold-on-black lace frames around invitations, engraved monograms, botanical linework.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0F1013` |
| `surface` | `#231F20` |
| `ink` | `#F2EDE3` |
| `muted` | `#767160` |
| `primary` | `#C9A75C` |
| `secondary` | `#1F3E7A` |
| `accent` | `#D8D8D8` |
| `line` | `#4A453B` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Cinzel Decorative
- **Body:** Cormorant Garamond
- **Alternates:** Great Vibes (monograms)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Cinzel+Decorative&family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 2px · lg 6px
- **Borders:** 0.75px hairlines; frames built from SVG ornament
- **Shadow / depth:** none — depth comes from line density
- **Shapes & motifs:** scrolls, tendrils, lace borders, monogram roundels, oval frames
- **Textures & materials:** foil (gold/silver), engraved hairlines, cotton paper
- **Layout:** centered invitation layout inside an ornate frame

## Applying it to UI
hairline outlined buttons; ornamental SVG dividers; foil gradient on headings

```css
.foil{background:linear-gradient(120deg,#9C7A3C,#F5E3A1,#B48B3E,#FFF2C4,#9C7A3C);-webkit-background-clip:text;color:transparent}
```

Full token file: [`../tokens/05-filigree.css`](../tokens/05-filigree.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![formalInvitation](../assets/textures/hero-patterns/05-filigree/formalInvitation.svg) | `formalInvitation` | `#C9A75C` (primary) @ 0.35 | `assets/textures/hero-patterns/05-filigree/formalInvitation.svg` |
| ![flippedDiamonds](../assets/textures/hero-patterns/05-filigree/flippedDiamonds.svg) | `flippedDiamonds` | `#C9A75C` (primary) @ 0.2 | `assets/textures/hero-patterns/05-filigree/flippedDiamonds.svg` |

```js
import { formalInvitation, flippedDiamonds } from 'hero-patterns';
el.style.backgroundImage = formalInvitation('#C9A75C', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![black-paper](../assets/textures/transparent-textures/black-paper.png) | [`black-paper`](https://www.transparenttextures.com/patterns/black-paper.png) | `assets/textures/transparent-textures/black-paper.png` |
| ![exclusive-paper](../assets/textures/transparent-textures/exclusive-paper.png) | [`exclusive-paper`](https://www.transparenttextures.com/patterns/exclusive-paper.png) | `assets/textures/transparent-textures/exclusive-paper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`velour_velvet`](https://polyhaven.com/a/velour_velvet): `assets/textures/photo/velour_velvet.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `LiquidMetal (gold/silver foil type and frames)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Paper.js](http://paperjs.org) | `paper` | vector scripting for ornament & curves | MIT |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `LiquidMetal`** as a small gold seal/medallion on the note or beside the hero heading: `shape: "daisy"` (or `"circle"`), `colorBack: t("bg")`, `colorTint: t("primary")`, `repetition: 3`, `speed: still ? 0 : .4`. Keep the filigree linework itself in inline SVG strokes (1px gold).
- **Texture:** Poly Haven `velour_velvet` at 35% `soft-light` behind dark bands (lower is invisible on near-black); SVG grain (`.8`) at 6% `screen`.
- **Skip:** `flippedDiamonds`, `black-paper`, `formalInvitation` (its loud wave fights the hairlines). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Paper.js](https://paperjs.org) | vector scripting for curves & ornaments | MIT |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |

## Avoid
thick strokes, chunky shapes, neon

## Prompt keywords
`filigree ornamental frame, delicate lace linework, gold foil on black, engraved monogram, symmetrical scrolls, invitation`
