# 17. Art Deco

> Jazz-age glamour: gold geometry, sunbursts and stepped symmetry.

![Art Deco reference](../assets/references/17-art-deco.jpg)

**What the reference shows:** Navy and black invitations with gold sunbursts, stepped arches, fan motifs and slender geometric caps.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0C1724` |
| `surface` | `#1E2A3C` |
| `ink` | `#F7EBDD` |
| `muted` | `#B7A88E` |
| `primary` | `#C9A24A` |
| `secondary` | `#1F5D57` |
| `accent` | `#E6C37A` |
| `line` | `#C9A24A` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Poiret One
- **Body:** Josefin Sans
- **Alternates:** Limelight, Federo
- Google Fonts: `https://fonts.googleapis.com/css2?family=Poiret+One&family=Josefin+Sans&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg 2px
- **Borders:** 1–2px gold lines, nested stepped frames
- **Shadow / depth:** none
- **Shapes & motifs:** sunbursts, fans, chevrons, stepped ziggurats, arches, parallel lines
- **Textures & materials:** brass, lacquer, marble, gold foil
- **Layout:** strict symmetry, vertical emphasis, framed center

## Applying it to UI
gold-outline buttons; corner-step frames via clip-path; sunburst header backgrounds

```css
.sunburst{background:repeating-conic-gradient(from 0deg at 50% 100%,#C9A24A22 0 4deg,transparent 4deg 8deg)}
.step{clip-path:polygon(12px 0,calc(100% - 12px) 0,calc(100% - 12px) 12px,100% 12px,100% 100%,0 100%,0 12px,12px 12px)}
```

Full token file: [`../tokens/17-art-deco.css`](../tokens/17-art-deco.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![glamorous](../assets/textures/hero-patterns/17-art-deco/glamorous.svg) | `glamorous` | `#C9A24A` (primary) @ 0.4 | `assets/textures/hero-patterns/17-art-deco/glamorous.svg` |
| ![bankNote](../assets/textures/hero-patterns/17-art-deco/bankNote.svg) | `bankNote` | `#C9A24A` (primary) @ 0.3 | `assets/textures/hero-patterns/17-art-deco/bankNote.svg` |
| ![overlappingDiamonds](../assets/textures/hero-patterns/17-art-deco/overlappingDiamonds.svg) | `overlappingDiamonds` | `#C9A24A` (primary) @ 0.3 | `assets/textures/hero-patterns/17-art-deco/overlappingDiamonds.svg` |

```js
import { glamorous, bankNote, overlappingDiamonds } from 'hero-patterns';
el.style.backgroundImage = glamorous('#C9A24A', 0.4);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![gold-scale](../assets/textures/transparent-textures/gold-scale.png) | [`gold-scale`](https://www.transparenttextures.com/patterns/gold-scale.png) | `assets/textures/transparent-textures/gold-scale.png` |
| ![diamond-upholstery](../assets/textures/transparent-textures/diamond-upholstery.png) | [`diamond-upholstery`](https://www.transparenttextures.com/patterns/diamond-upholstery.png) | `assets/textures/transparent-textures/diamond-upholstery.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`marble_01`](https://polyhaven.com/a/marble_01): `assets/textures/photo/marble_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `LiquidMetal (brass/gold type)`
- `GodRays (spotlit marquee)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Hero Patterns](https://heropatterns.com) | `hero-patterns` | 87 recolourable SVG background patterns | MIT (pkg) / CC BY 4.0 (patterns) |
| [GeoPattern](https://github.com/btmills/geopattern) | `geopattern` | SVG geometric patterns from any string | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `GodRays`** as a gold sunburst rising behind the hero visual (`colorBack: t("bg")`, `colors: [t("primary"), t("accent")]`, `colorBloom: t("accent")`, `offsetY: .8`, `density: .25`, `speed: 0`). Optional **`LiquidMetal`** (`shape: "diamond"`, tint primary) as a small gold badge.
- **Texture:** Poly Haven `marble_01` at 10% `soft-light` on the CTA; `overlappingDiamonds` once at ≤10%.
- **Skip:** `glamorous`, `bankNote` stacked together (pick one tile total). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Pattern Monster](https://pattern.monster) | editable SVG pattern generator | free / MIT repo |
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |

## Avoid
organic blobs, handwritten type

## Prompt keywords
`art deco poster, gold geometric sunburst, stepped symmetry, navy and black with gold, fan motifs, 1920s geometric sans`
