# 34. Steampunk

> Victorian machinery: copper, gears, goggles and airships.

![Steampunk reference](../assets/references/34-steampunk.jpg)

**What the reference shows:** Engraved airship posters, goggled figures, gears and gauges in sepia, brass and dark leather.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#EAE2C5` |
| `surface` | `#D0C9A9` |
| `ink` | `#1E1612` |
| `muted` | `#695345` |
| `primary` | `#B87333` |
| `secondary` | `#513836` |
| `accent` | `#C9A24A` |
| `line` | `#8B7862` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Rye
- **Body:** IM Fell English
- **Alternates:** Smokum, Special Elite
- Google Fonts: `https://fonts.googleapis.com/css2?family=Rye&family=IM+Fell+English&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 4px · lg 8px
- **Borders:** riveted metal borders (dots along edges)
- **Shadow / depth:** inset 0 0 0 2px #513836, 0 4px 10px rgba(0,0,0,.4)
- **Shapes & motifs:** gears, cogs, pipes, gauges, rivets, goggles, airships, clocks
- **Textures & materials:** copper/brass, leather, sepia engraving, steam
- **Layout:** ornate playbill + mechanical diagrams

## Applying it to UI
brass gradient buttons with rivets; gauge-style progress; gear spinners

```css
.brass{background:linear-gradient(180deg,#E0B26A,#B87333 50%,#7A4A22)}
.rivets{background-image:radial-gradient(circle,#7A4A22 2px,transparent 2.5px);background-size:16px 16px;background-repeat:repeat-x}
```

Full token file: [`../tokens/34-steampunk.css`](../tokens/34-steampunk.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![floatingCogs](../assets/textures/hero-patterns/34-steampunk/floatingCogs.svg) | `floatingCogs` | `#513836` (secondary) @ 0.3 | `assets/textures/hero-patterns/34-steampunk/floatingCogs.svg` |
| ![steelBeams](../assets/textures/hero-patterns/34-steampunk/steelBeams.svg) | `steelBeams` | `#513836` (secondary) @ 0.2 | `assets/textures/hero-patterns/34-steampunk/steelBeams.svg` |
| ![rails](../assets/textures/hero-patterns/34-steampunk/rails.svg) | `rails` | `#8B7862` (line) @ 0.25 | `assets/textures/hero-patterns/34-steampunk/rails.svg` |

```js
import { floatingCogs, steelBeams, rails } from 'hero-patterns';
el.style.backgroundImage = floatingCogs('#513836', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![old-map](../assets/textures/transparent-textures/old-map.png) | [`old-map`](https://www.transparenttextures.com/patterns/old-map.png) | `assets/textures/transparent-textures/old-map.png` |
| ![dark-leather](../assets/textures/transparent-textures/dark-leather.png) | [`dark-leather`](https://www.transparenttextures.com/patterns/dark-leather.png) | `assets/textures/transparent-textures/dark-leather.png` |
| ![gun-metal](../assets/textures/transparent-textures/gun-metal.png) | [`gun-metal`](https://www.transparenttextures.com/patterns/gun-metal.png) | `assets/textures/transparent-textures/gun-metal.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`rusty_metal_02`](https://polyhaven.com/a/rusty_metal_02): `assets/textures/photo/rusty_metal_02.jpg`
- [`brown_leather`](https://polyhaven.com/a/brown_leather): `assets/textures/photo/brown_leather.jpg`
- [`dark_wood`](https://polyhaven.com/a/dark_wood): `assets/textures/photo/dark_wood.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `LiquidMetal (brass/copper)`
- `PaperTexture (sepia)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |
| [Hero Patterns](https://heropatterns.com) | `hero-patterns` | 87 recolourable SVG background patterns | MIT (pkg) / CC BY 4.0 (patterns) |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `LiquidMetal`** tinted brass as a porthole or gauge face on the note: `shape: "circle"`, `scale: 1.9` (renders tiny without it), `colorBack: t("secondary")`, `colorTint: t("primary")`, `repetition: 4`, `speed: still ? 0 : .3`. Gears and rivets in inline SVG.
- **Texture:** Custom rivet motif tile (`radial-gradient` dots in accent on primary) for plates; Poly Haven `rusty_metal_02` at 14% on dark bands; `old-map` at 12% on the hero.
- **Skip:** `rails`, `steelBeams`; `floatingCogs` once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [game-icons.net](https://game-icons.net) | 4,000+ silhouette icons: gears, skulls, potions, weapons, ships | CC BY 3.0 |
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [Poly Haven](https://polyhaven.com/textures) | CC0 PBR textures (marble, wood, stone, fabric, leather, metal) + HDRIs | CC0 |
| [NYPL Digital Collections](https://digitalcollections.nypl.org) | public-domain maps, menus, ephemera, type specimens | Public domain |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |

## Avoid
neon, flat pastel UI

## Prompt keywords
`steampunk poster, brass and copper gears, Victorian engraving, airship, goggles, sepia, riveted metal, leather texture`
