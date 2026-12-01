# 20. Kitsch

> Deliberate excess: loud prints, retro ads, saturated everything.

![Kitsch reference](../assets/references/20-kitsch.jpg)

**What the reference shows:** Indian pop/Bollywood-style ads, retro packaging and comic heroes in saturated red, mustard and teal with clashing type.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FDF5EE` |
| `surface` | `#F4C66D` |
| `ink` | `#2A1420` |
| `muted` | `#636269` |
| `primary` | `#C5251E` |
| `secondary` | `#2BA59A` |
| `accent` | `#FF4FA3` |
| `line` | `#4E1E2D` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Bungee
- **Body:** Rubik
- **Alternates:** Bangers, Shrikhand, Luckiest Guy
- Google Fonts: `https://fonts.googleapis.com/css2?family=Bungee&family=Rubik&display=swap`

## Shape, radius, depth
- **Radii:** sm 4px · md 12px · lg pill (999px)
- **Borders:** 3px solid with contrasting outline (double stroke text)
- **Shadow / depth:** 6px 6px 0 #2A1420
- **Shapes & motifs:** starbursts, badges, ribbons, rays, cutout photos with outlines
- **Textures & materials:** glossy plastic, halftone, wallpaper prints, sparkle
- **Layout:** everything at once: many typefaces, stickers, bursts

## Applying it to UI
starburst 'SALE' badges; shiny gradient buttons; text with multi-layer text-shadow

```css
.loud{color:#FFF;text-shadow:3px 3px 0 #C5251E,6px 6px 0 #2A1420}
.burst{clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}
```

Full token file: [`../tokens/20-kitsch.css`](../tokens/20-kitsch.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![iLikeFood](../assets/textures/hero-patterns/20-kitsch/iLikeFood.svg) | `iLikeFood` | `#C5251E` (primary) @ 0.35 | `assets/textures/hero-patterns/20-kitsch/iLikeFood.svg` |
| ![bubbles](../assets/textures/hero-patterns/20-kitsch/bubbles.svg) | `bubbles` | `#2BA59A` (secondary) @ 0.4 | `assets/textures/hero-patterns/20-kitsch/bubbles.svg` |
| ![pianoMan](../assets/textures/hero-patterns/20-kitsch/pianoMan.svg) | `pianoMan` | `#2A1420` (ink) @ 0.25 | `assets/textures/hero-patterns/20-kitsch/pianoMan.svg` |

```js
import { iLikeFood, bubbles, pianoMan } from 'hero-patterns';
el.style.backgroundImage = iLikeFood('#C5251E', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![retro-intro](../assets/textures/transparent-textures/retro-intro.png) | [`retro-intro`](https://www.transparenttextures.com/patterns/retro-intro.png) | `assets/textures/transparent-textures/retro-intro.png` |
| ![psychedelic](../assets/textures/transparent-textures/psychedelic.png) | [`psychedelic`](https://www.transparenttextures.com/patterns/psychedelic.png) | `assets/textures/transparent-textures/psychedelic.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-dots-lg`, `pattern-diagonal-stripes-md` with `color: #2A1420` (pattern) and `background-color: #FDF5EE`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `HalftoneCmyk (print-ad photos)`
- `LiquidMetal (shiny plastic type)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | `canvas-confetti` | confetti bursts, custom shapes/emoji | ISC |
| [tsParticles](https://particles.js.org) | `@tsparticles/engine` | stars, embers, dust, confetti, fireworks | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `Metaballs`** as a lava lamp beside the note (`colorBack: t("surface")`, `colors: [t("primary"), t("accent"), t("secondary")]`, `count: 7`, `size: 1`, `scale: 1.6` (defaults give tiny blobs), `speed: still ? 0 : .4`) clipped into a lamp-shaped `clip-path`. Keep the loud print energy in CSS (stripes, starbursts).
- **Texture:** SVG grain (`.7`) at 10% `multiply` for an old-print feel.
- **Skip:** `bubbles`, `retro-intro`; `iLikeFood` once at ≤12%. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [OpenMoji](https://openmoji.org) | outlined emoji/pictograms | CC BY-SA 4.0 |
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | 3D, flat and high-contrast emoji | MIT |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [Smithsonian Open Access](https://www.si.edu/openaccess) | 3M+ objects, posters, ephemera, 3D scans | CC0 |

## Avoid
restraint, whitespace, monochrome

## Prompt keywords
`kitsch retro advertisement, clashing prints, saturated red mustard teal, starburst badges, multiple loud fonts, glossy, deliberate excess`
