# 36. Coquette

> Soft feminine: bows, pearls, blush pink and dainty serifs.

![Coquette reference](../assets/references/36-coquette.jpg)

**What the reference shows:** Barbie/fashion editorial posters, pink bows, pearls, retro phones and elegant italic serifs.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FAF6F6` |
| `surface` | `#FFFFFF` |
| `ink` | `#613A3E` |
| `muted` | `#A87C76` |
| `primary` | `#F4B6C2` |
| `secondary` | `#CED2DA` |
| `accent` | `#D9415D` |
| `line` | `#EBD9DA` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Playfair Display (italic)
- **Body:** Lora
- **Alternates:** Pinyon Script, Bodoni Moda
- Google Fonts: `https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 6px · md 16px · lg pill (999px)
- **Borders:** 1px solid #EBD9DA, ribbon tabs
- **Shadow / depth:** 0 10px 30px rgba(217,65,93,.12)
- **Shapes & motifs:** bows, ribbons, hearts, pearls, lace, oval frames
- **Textures & materials:** satin, lace, pearls, glossy lips, film photos
- **Layout:** editorial collage, cutout model, script overlaid

## Applying it to UI
pink pill buttons; bow icon accents; italic serif headings

```css
.pearl{background:radial-gradient(circle at 35% 30%,#fff,#EBD9DA 60%,#C9B8BB);border-radius:50%}
```

Full token file: [`../tokens/36-coquette.css`](../tokens/36-coquette.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![lips](../assets/textures/hero-patterns/36-coquette/lips.svg) | `lips` | `#F4B6C2` (primary) @ 0.35 | `assets/textures/hero-patterns/36-coquette/lips.svg` |
| ![polkaDots](../assets/textures/hero-patterns/36-coquette/polkaDots.svg) | `polkaDots` | `#EBD9DA` (line) @ 0.6 | `assets/textures/hero-patterns/36-coquette/polkaDots.svg` |
| ![intersectingCircles](../assets/textures/hero-patterns/36-coquette/intersectingCircles.svg) | `intersectingCircles` | `#F4B6C2` (primary) @ 0.25 | `assets/textures/hero-patterns/36-coquette/intersectingCircles.svg` |

```js
import { lips, polkaDots, intersectingCircles } from 'hero-patterns';
el.style.backgroundImage = lips('#F4B6C2', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![white-linen](../assets/textures/transparent-textures/white-linen.png) | [`white-linen`](https://www.transparenttextures.com/patterns/white-linen.png) | `assets/textures/transparent-textures/white-linen.png` |
| ![satin-weave](../assets/textures/transparent-textures/satin-weave.png) | [`satin-weave`](https://www.transparenttextures.com/patterns/satin-weave.png) | `assets/textures/transparent-textures/satin-weave.png` |
| ![soft-wallpaper](../assets/textures/transparent-textures/soft-wallpaper.png) | [`soft-wallpaper`](https://www.transparenttextures.com/patterns/soft-wallpaper.png) | `assets/textures/transparent-textures/soft-wallpaper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-vertical-stripes-sm` with `color: #613A3E` (pattern) and `background-color: #FAF6F6`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`waffle_pique_cotton`](https://polyhaven.com/a/waffle_pique_cotton): `assets/textures/photo/waffle_pique_cotton.jpg`
- [`velour_velvet`](https://polyhaven.com/a/velour_velvet): `assets/textures/photo/velour_velvet.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `MeshGradient (blush satin)`
- `LiquidMetal (pearl, use pale colours)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** None needed. Bows, lace and pearls in inline SVG are the signature.
- **Texture:** Custom scallop/lace motif tile in `primary` on `bg`; Poly Haven `waffle_pique_cotton` or `velour_velvet` at 12% `multiply`; SVG grain (`.95`) at 6% for satin.
- **Skip:** `lips`, `white-linen`; `polkaDots` once (legit motif). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | 3D, flat and high-contrast emoji | MIT |
| [OpenMoji](https://openmoji.org) | outlined emoji/pictograms | CC BY-SA 4.0 |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
harsh black, grunge, heavy geometric

## Prompt keywords
`coquette aesthetic, baby pink, satin bows and ribbons, pearls, dainty italic serif, hearts, soft feminine editorial`
