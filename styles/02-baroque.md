# 02. Baroque

> Drama and excess: gilded ornament, deep shadow and theatrical light.

![Baroque reference](../assets/references/02-baroque.jpg)

**What the reference shows:** Gilded cartouche frames, heavy engraved ornament and torch/flame motifs on black or deep brown, gold-on-dark type.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#14110C` |
| `surface` | `#2A231A` |
| `ink` | `#EEE7D8` |
| `muted` | `#8D8A84` |
| `primary` | `#C9A14A` |
| `secondary` | `#5A1E1B` |
| `accent` | `#7A5A2E` |
| `line` | `#685B4C` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Playfair Display SC
- **Body:** EB Garamond
- **Alternates:** Pinyon Script (flourish accents)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Playfair+Display+SC&family=EB+Garamond:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 4px · lg 8px
- **Borders:** 2px gold border with inset 1px second rule; ornamental corner pieces
- **Shadow / depth:** inset 0 0 60px rgba(0,0,0,.6) vignettes; strong single-direction drop shadows
- **Shapes & motifs:** cartouches, scrolls (C/S-curves), shells, cherubs, swags, torches, acanthus flourishes
- **Textures & materials:** gold leaf, velvet, aged canvas, chiaroscuro lighting
- **Layout:** central framed panel, layered ornament, heavy top/bottom bands

## Applying it to UI
gold-outline buttons on dark; cards framed with SVG corner ornaments; gold gradient text (#8C6A2A→#F3D58A→#8C6A2A)

```css
.gold{background:linear-gradient(180deg,#8C6A2A,#F3D58A 45%,#8C6A2A);-webkit-background-clip:text;color:transparent}
.vignette{box-shadow:inset 0 0 120px rgba(0,0,0,.7)}
```

Full token file: [`../tokens/02-baroque.css`](../tokens/02-baroque.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![moroccan](../assets/textures/hero-patterns/02-baroque/moroccan.svg) | `moroccan` | `#C9A14A` (primary) @ 0.3 | `assets/textures/hero-patterns/02-baroque/moroccan.svg` |
| ![glamorous](../assets/textures/hero-patterns/02-baroque/glamorous.svg) | `glamorous` | `#C9A14A` (primary) @ 0.25 | `assets/textures/hero-patterns/02-baroque/glamorous.svg` |

```js
import { moroccan, glamorous } from 'hero-patterns';
el.style.backgroundImage = moroccan('#C9A14A', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![dark-leather](../assets/textures/transparent-textures/dark-leather.png) | [`dark-leather`](https://www.transparenttextures.com/patterns/dark-leather.png) | `assets/textures/transparent-textures/dark-leather.png` |
| ![black-felt](../assets/textures/transparent-textures/black-felt.png) | [`black-felt`](https://www.transparenttextures.com/patterns/black-felt.png) | `assets/textures/transparent-textures/black-felt.png` |
| ![fake-luxury](../assets/textures/transparent-textures/fake-luxury.png) | [`fake-luxury`](https://www.transparenttextures.com/patterns/fake-luxury.png) | `assets/textures/transparent-textures/fake-luxury.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`velour_velvet`](https://polyhaven.com/a/velour_velvet): `assets/textures/photo/velour_velvet.jpg`
- [`quatrefoil_jacquard_fabric`](https://polyhaven.com/a/quatrefoil_jacquard_fabric): `assets/textures/photo/quatrefoil_jacquard_fabric.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `LiquidMetal (gold leaf headings/frames)`
- `GrainGradient (velvet-dark vignette)`
- `GodRays (theatrical single light)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Paper.js](http://paperjs.org) | `paper` | vector scripting for ornament & curves | MIT |
| [glfx.js](https://evanw.github.io/glfx.js) | `glfx` | WebGL photo FX: dot screen, ink, vignette, tilt-shift, hexagonal pixelate | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `GodRays`** behind the hero visual as a gilded burst: `colorBack: t("bg")`, `colors: [t("primary"), t("accent")]`, `colorBloom: t("primary")`, `offsetY: -0.6`, `intensity: .7`, `speed: still ? 0 : .15`.
- **Texture:** Poly Haven `velour_velvet` at 35–40% `soft-light` on dark bands (lower is invisible on near-black); SVG grain (`.75`, ink = primary) at 8% `screen`.
- **Skip:** `glamorous` (Art Deco tile, wrong era); keep `moroccan` at most once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Rijksmuseum Collection](https://www.rijksmuseum.nl/en/collection) | Dutch masters, ornament designs, prints | Public domain (CC0) |
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Paper.js](https://paperjs.org) | vector scripting for curves & ornaments | MIT |

## Avoid
flat minimal layouts, pastel palettes, geometric sans

## Prompt keywords
`baroque ornate gilded frame, heavy engraved scrollwork, chiaroscuro lighting, gold leaf on black, cartouche, dramatic, rich velvet textures`
