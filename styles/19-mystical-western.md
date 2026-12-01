# 19. Mystical Western

> Desert tarot: cacti, moons and cowboy mysticism.

![Mystical Western reference](../assets/references/19-mystical-western.jpg)

**What the reference shows:** Tarot-card cowboys and skeletons, cacti, moons and sunsets in rust, teal-black and sand.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#1B2422` |
| `surface` | `#263230` |
| `ink` | `#F2DDC0` |
| `muted` | `#9EA791` |
| `primary` | `#B88453` |
| `secondary` | `#2F5D5A` |
| `accent` | `#E07A3F` |
| `line` | `#846446` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Rye
- **Body:** Cormorant Garamond
- **Alternates:** Smokum, Sancreek
- Google Fonts: `https://fonts.googleapis.com/css2?family=Rye&family=Cormorant+Garamond:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 6px · lg 12px
- **Borders:** 2px rust or gold borders; tarot card frames
- **Shadow / depth:** 0 10px 30px rgba(0,0,0,.35)
- **Shapes & motifs:** tarot frames, crescent moons, suns with rays, cacti, stars, eyes, snakes
- **Textures & materials:** leather, tooled metal, aged paper, star fields
- **Layout:** tarot-card proportions (7:12), numbered headers, centered emblem

## Applying it to UI
cards as tarot cards with numerals; star-speckle backgrounds; western display headings

```css
.stars{background:radial-gradient(1px 1px at 20% 30%,#F2DDC0,transparent),radial-gradient(1px 1px at 70% 60%,#F2DDC0,transparent),radial-gradient(1.5px 1.5px at 40% 80%,#F2DDC0,transparent) #1B2422;background-size:120px 120px}
```

Full token file: [`../tokens/19-mystical-western.css`](../tokens/19-mystical-western.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![fourPointStars](../assets/textures/hero-patterns/19-mystical-western/fourPointStars.svg) | `fourPointStars` | `#F2DDC0` (ink) @ 0.35 | `assets/textures/hero-patterns/19-mystical-western/fourPointStars.svg` |
| ![aztec](../assets/textures/hero-patterns/19-mystical-western/aztec.svg) | `aztec` | `#B88453` (primary) @ 0.3 | `assets/textures/hero-patterns/19-mystical-western/aztec.svg` |
| ![jupiter](../assets/textures/hero-patterns/19-mystical-western/jupiter.svg) | `jupiter` | `#E07A3F` (accent) @ 0.2 | `assets/textures/hero-patterns/19-mystical-western/jupiter.svg` |

```js
import { fourPointStars, aztec, jupiter } from 'hero-patterns';
el.style.backgroundImage = fourPointStars('#F2DDC0', 0.35);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![stardust](../assets/textures/transparent-textures/stardust.png) | [`stardust`](https://www.transparenttextures.com/patterns/stardust.png) | `assets/textures/transparent-textures/stardust.png` |
| ![old-map](../assets/textures/transparent-textures/old-map.png) | [`old-map`](https://www.transparenttextures.com/patterns/old-map.png) | `assets/textures/transparent-textures/old-map.png` |
| ![leather](../assets/textures/transparent-textures/leather.png) | [`leather`](https://www.transparenttextures.com/patterns/leather.png) | `assets/textures/transparent-textures/leather.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`brown_leather`](https://polyhaven.com/a/brown_leather): `assets/textures/photo/brown_leather.jpg`
- [`sand_01`](https://polyhaven.com/a/sand_01): `assets/textures/photo/sand_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `GrainGradient (desert dusk)`
- `GodRays (sun rays)`

| Library | npm | Generates | License |
|---|---|---|---|
| [tsParticles](https://particles.js.org) | `@tsparticles/engine` | stars, embers, dust, confetti, fireworks | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `GrainGradient`** as a desert dusk behind the hero (`colorBack: t("bg")`, `colors: [t("accent"), t("primary"), t("secondary")]`, `shape: "sphere"`, `softness: .8`, `intensity: .5`, `noise: .35`; push it low with `offsetY` so it reads as a setting sun, not a moon).
- **Texture:** Poly Haven `sand_01` at 15% `soft-light` on the hero floor; `brown_leather` at 14% on the CTA.
- **Skip:** `fourPointStars` (overused); `aztec` once as a border. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [The Public Domain Review](https://publicdomainreview.org/collections) | curated PD collections (alchemy, tarot, botany, occult) | Public domain items |
| [game-icons.net](https://game-icons.net) | 4,000+ silhouette icons: gears, skulls, potions, weapons, ships | CC BY 3.0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Hero Patterns](https://heropatterns.com) | repeatable SVG background patterns | CC BY 4.0 |

## Avoid
clean corporate sans, cold blues

## Prompt keywords
`mystical western tarot card, cowboy, cacti, crescent moon, sun rays, western serif font, rust teal and sand, leather texture`
