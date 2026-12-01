# 44. Wabi Sabi

> Beauty in imperfection: earth, texture, asymmetry.

![Wabi Sabi reference](../assets/references/44-wabi-sabi.jpg)

**What the reference shows:** Cracked ceramics, river-stone shapes, sand textures and minimal spaced sans in earth tones.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F5F3EF` |
| `surface` | `#EDE6DC` |
| `ink` | `#201D18` |
| `muted` | `#8F7D65` |
| `primary` | `#766445` |
| `secondary` | `#BAAFA1` |
| `accent` | `#A0522D` |
| `line` | `#DED8CE` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Zen Old Mincho
- **Body:** Karla
- **Alternates:** Tenor Sans
- Google Fonts: `https://fonts.googleapis.com/css2?family=Zen+Old+Mincho&family=Karla&display=swap`

## Shape, radius, depth
- **Radii:** sm 6px · md 18px · lg 32px
- **Borders:** none or 1px #DED8CE
- **Shadow / depth:** 0 1px 2px rgba(0,0,0,.05)
- **Shapes & motifs:** irregular stones, cracks (kintsugi gold lines), raw edges
- **Textures & materials:** clay, plaster, sand, rice paper, natural light
- **Layout:** asymmetric, few elements, irregular shapes

## Applying it to UI
irregular border-radius on images; earthy muted buttons; kintsugi gold line accents

```css
.stone{border-radius:58% 42% 47% 53%/48% 55% 45% 52%}
.kintsugi{border-top:1.5px solid #C9A24A}
```

Full token file: [`../tokens/44-wabi-sabi.css`](../tokens/44-wabi-sabi.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![topography](../assets/textures/hero-patterns/44-wabi-sabi/topography.svg) | `topography` | `#766445` (primary) @ 0.15 | `assets/textures/hero-patterns/44-wabi-sabi/topography.svg` |
| ![texture](../assets/textures/hero-patterns/44-wabi-sabi/texture.svg) | `texture` | `#8F7D65` (muted) @ 0.2 | `assets/textures/hero-patterns/44-wabi-sabi/texture.svg` |

```js
import { topography, texture } from 'hero-patterns';
el.style.backgroundImage = topography('#766445', 0.15);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![rice-paper-3](../assets/textures/transparent-textures/rice-paper-3.png) | [`rice-paper-3`](https://www.transparenttextures.com/patterns/rice-paper-3.png) | `assets/textures/transparent-textures/rice-paper-3.png` |
| ![french-stucco](../assets/textures/transparent-textures/french-stucco.png) | [`french-stucco`](https://www.transparenttextures.com/patterns/french-stucco.png) | `assets/textures/transparent-textures/french-stucco.png` |
| ![sandpaper](../assets/textures/transparent-textures/sandpaper.png) | [`sandpaper`](https://www.transparenttextures.com/patterns/sandpaper.png) | `assets/textures/transparent-textures/sandpaper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`clay_plaster`](https://polyhaven.com/a/clay_plaster): `assets/textures/photo/clay_plaster.jpg`
- [`sand_01`](https://polyhaven.com/a/sand_01): `assets/textures/photo/sand_01.jpg`
- [`hinoki_planks`](https://polyhaven.com/a/hinoki_planks): `assets/textures/photo/hinoki_planks.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (rice paper)`

| Library | npm | Generates | License |
|---|---|---|---|
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [simplex-noise](https://github.com/jwagner/simplex-noise.js) | `simplex-noise` | noise for organic shapes, grain, flow fields | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **blobshape** generates irregular pebble, ceramic and moon forms (`growth: 4–8`, `edges: 6–9`, seeded) for the hero visual and card corners. Optional **Paper Shaders `PaperTexture`** for rice paper.
- **Texture:** Poly Haven `clay_plaster` and `sand_01` clipped into the pebble shapes, opaque enough to read as stone over the solid token colour (low opacities look muddy brown); SVG grain (`.5`, coarse) at 18% `multiply`.
- **Skip:** `topography`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [ambientCG](https://ambientcg.com) | CC0 PBR materials & surfaces | CC0 |
| [Haikei](https://haikei.app) | SVG waves, blobs, layered shapes | free to use |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |

## Avoid
glossy, symmetric perfection, saturated color

## Prompt keywords
`wabi sabi aesthetic, earthy tones, rough pottery texture, irregular stone shapes, asymmetric, natural light, minimal sans, kintsugi`
