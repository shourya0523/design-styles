# 42. Dark Magic Academia

> Candlelit spellbooks: black, gold and old libraries.

![Dark Magic Academia reference](../assets/references/42-dark-magic-academia.jpg)

**What the reference shows:** Library interiors, castle silhouettes, blue-line etchings and gothic book covers in black, gold and fog.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0D0D0C` |
| `surface` | `#1E140D` |
| `ink` | `#E1D9C6` |
| `muted` | `#95938A` |
| `primary` | `#C9A24A` |
| `secondary` | `#1C313A` |
| `accent` | `#6B1D1D` |
| `line` | `#443A2D` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Cinzel
- **Body:** Crimson Pro
- **Alternates:** IM Fell English SC, UnifrakturCook
- Google Fonts: `https://fonts.googleapis.com/css2?family=Cinzel&family=Crimson+Pro:ital,wght@0,400;0,700;1,400&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 2px · lg 4px
- **Borders:** 1px gold rule frames
- **Shadow / depth:** 0 0 40px rgba(201,162,74,.12) (candle glow)
- **Shapes & motifs:** keys, candles, moons, astrolabes, books, sigils, crests
- **Textures & materials:** aged leather, parchment, etching, fog
- **Layout:** book-cover symmetry, crest at top, framed title

## Applying it to UI
gold-ruled cards; wax-seal badges; sigil icons from game-icons

```css
.candle{background:radial-gradient(50% 40% at 50% 30%,#C9A24A22,transparent 70%),#0D0D0C}
```

Full token file: [`../tokens/42-dark-magic-academia.css`](../tokens/42-dark-magic-academia.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![churchOnSunday](../assets/textures/hero-patterns/42-dark-magic-academia/churchOnSunday.svg) | `churchOnSunday` | `#C9A24A` (primary) @ 0.25 | `assets/textures/hero-patterns/42-dark-magic-academia/churchOnSunday.svg` |
| ![fourPointStars](../assets/textures/hero-patterns/42-dark-magic-academia/fourPointStars.svg) | `fourPointStars` | `#C9A24A` (primary) @ 0.3 | `assets/textures/hero-patterns/42-dark-magic-academia/fourPointStars.svg` |

```js
import { churchOnSunday, fourPointStars } from 'hero-patterns';
el.style.backgroundImage = churchOnSunday('#C9A24A', 0.25);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![old-mathematics](../assets/textures/transparent-textures/old-mathematics.png) | [`old-mathematics`](https://www.transparenttextures.com/patterns/old-mathematics.png) | `assets/textures/transparent-textures/old-mathematics.png` |
| ![dark-wood](../assets/textures/transparent-textures/dark-wood.png) | [`dark-wood`](https://www.transparenttextures.com/patterns/dark-wood.png) | `assets/textures/transparent-textures/dark-wood.png` |
| ![black-paper](../assets/textures/transparent-textures/black-paper.png) | [`black-paper`](https://www.transparenttextures.com/patterns/black-paper.png) | `assets/textures/transparent-textures/black-paper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`dark_wood`](https://polyhaven.com/a/dark_wood): `assets/textures/photo/dark_wood.jpg`
- [`brown_leather`](https://polyhaven.com/a/brown_leather): `assets/textures/photo/brown_leather.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `GodRays (candle/library light)`
- `SmokeRing / GemSmoke (spells)`

| Library | npm | Generates | License |
|---|---|---|---|
| [tsParticles](https://particles.js.org) | `@tsparticles/engine` | stars, embers, dust, confetti, fireworks | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `SmokeRing`** as a glowing magic circle behind a sigil on the note: `colorBack: t("bg")`, `colors: [t("primary"), t("accent")]`, `radius: .3`, `thickness: .5`, `speed: still ? 0 : .3`. The ring is centred in its canvas: offset the canvas (or the note) so the note does not cover it.
- **Texture:** `old-mathematics` at 10% on the hero; Poly Haven `dark_wood` or `brown_leather` at 14% on bands; SVG grain at 6% `screen`.
- **Skip:** `fourPointStars`; `churchOnSunday` once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [game-icons.net](https://game-icons.net) | 4,000+ silhouette icons: gears, skulls, potions, weapons, ships | CC BY 3.0 |
| [The Public Domain Review](https://publicdomainreview.org/collections) | curated PD collections (alchemy, tarot, botany, occult) | Public domain items |
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |

## Avoid
bright cheerful UI, rounded sans

## Prompt keywords
`dark academia magic, candlelit gothic library, black and gold, antique etchings, spellbooks, serif calligraphy, castle silhouette, fog`
