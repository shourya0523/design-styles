# 11. Japandi

> Japanese calm meets Scandinavian warmth: wood, linen, air.

![Japandi reference](../assets/references/11-japandi.jpg)

**What the reference shows:** Beige and sand posters with simple ceramics, chopsticks/ramen, arches and soft sans/serif headings.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F6ECE2` |
| `surface` | `#FEF7F1` |
| `ink` | `#3B302A` |
| `muted` | `#8F8476` |
| `primary` | `#AF9679` |
| `secondary` | `#BBB5A0` |
| `accent` | `#9A3B2E` |
| `line` | `#E4D5C5` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Shippori Mincho
- **Body:** Zen Kaku Gothic New
- **Alternates:** DM Sans
- Google Fonts: `https://fonts.googleapis.com/css2?family=Shippori+Mincho&family=Zen+Kaku+Gothic+New&display=swap`

## Shape, radius, depth
- **Radii:** sm 4px · md 10px · lg 18px
- **Borders:** 1px solid #E4D5C5
- **Shadow / depth:** 0 1px 2px rgba(59,48,42,.06)
- **Shapes & motifs:** arches, circles, low organic stones, slatted wood, single branch
- **Textures & materials:** oak/ash wood, linen, washi paper, ceramic
- **Layout:** asymmetric balance, big margins, 1–2 objects per frame

## Applying it to UI
muted wood-tone buttons; quiet cards; small red hanko-style accent

```css
.hanko{color:#9A3B2E;border:1.5px solid currentColor;border-radius:4px;padding:2px 6px}
```

Full token file: [`../tokens/11-japandi.css`](../tokens/11-japandi.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![bamboo](../assets/textures/hero-patterns/11-japandi/bamboo.svg) | `bamboo` | `#AF9679` (primary) @ 0.2 | `assets/textures/hero-patterns/11-japandi/bamboo.svg` |
| ![current](../assets/textures/hero-patterns/11-japandi/current.svg) | `current` | `#BBB5A0` (secondary) @ 0.25 | `assets/textures/hero-patterns/11-japandi/current.svg` |

```js
import { bamboo, current } from 'hero-patterns';
el.style.backgroundImage = bamboo('#AF9679', 0.2);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![washi](../assets/textures/transparent-textures/washi.png) | [`washi`](https://www.transparenttextures.com/patterns/washi.png) | `assets/textures/transparent-textures/washi.png` |
| ![rice-paper](../assets/textures/transparent-textures/rice-paper.png) | [`rice-paper`](https://www.transparenttextures.com/patterns/rice-paper.png) | `assets/textures/transparent-textures/rice-paper.png` |
| ![tileable-wood](../assets/textures/transparent-textures/tileable-wood.png) | [`tileable-wood`](https://www.transparenttextures.com/patterns/tileable-wood.png) | `assets/textures/transparent-textures/tileable-wood.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`oak_veneer_01`](https://polyhaven.com/a/oak_veneer_01): `assets/textures/photo/oak_veneer_01.jpg`
- [`hinoki_planks`](https://polyhaven.com/a/hinoki_planks): `assets/textures/photo/hinoki_planks.jpg`
- [`white_plaster_rough_01`](https://polyhaven.com/a/white_plaster_rough_01): `assets/textures/photo/white_plaster_rough_01.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (washi)`

| Library | npm | Generates | License |
|---|---|---|---|
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `PaperTexture`** as washi behind the hero visual and the CTA: `colorBack: t("secondary")`, `colorPaper: t("bg")` (surface-on-surface is invisible), `colorShadow` = a warm token close to the paper (it tints the whole sheet: `line` can turn it grey, a saturated accent turns it pink; tune by eye), `fiber: .8`, `fiberSize: .3`, `folds: 0`, `wrinkles: .15`, `crumples: 0`.
- **Texture:** Poly Haven `hinoki_planks` or `oak_veneer_01` at 20% as a thin wooden shelf/rail under the note.
- **Skip:** `bamboo` (cliché), `current`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |

## Avoid
saturated colors, clutter, heavy shadows

## Prompt keywords
`japandi minimalist poster, light oak wood, beige linen, ceramic vase, arch shape, calm uncluttered, clean sans-serif, muted earthy palette`
