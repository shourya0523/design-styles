# 16. Victorian

> Ornate Victorian print: decorative type, damask and gilded frames.

![Victorian reference](../assets/references/16-victorian.jpg)

**What the reference shows:** Almanac covers, soap ads and circus-style posters with mixed decorative typefaces, engravings and red/green/cream.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F7ECD4` |
| `surface` | `#E7D2B0` |
| `ink` | `#2B1E17` |
| `muted` | `#8D7059` |
| `primary` | `#7B1E22` |
| `secondary` | `#2F4A36` |
| `accent` | `#B69273` |
| `line` | `#594437` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Abril Fatface
- **Body:** Libre Caslon Text
- **Alternates:** Rye, Ewert (playbill)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Libre+Caslon+Text&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 2px · lg 4px
- **Borders:** double rules, ornamental corners
- **Shadow / depth:** none; engraved depth
- **Shapes & motifs:** cartouches, banners/ribbons, damask, medallions, florals
- **Textures & materials:** aged paper, letterpress, engravings, damask wallpaper
- **Layout:** playbill stacking: many typefaces/sizes centered, ruled bands

## Applying it to UI
letterpress-look buttons; ribbon banner headers; engraving illustrations

```css
.playbill h1,.playbill h2{text-align:center;margin:.1em 0}.rule{border-top:3px double var(--line)}
```

Full token file: [`../tokens/16-victorian.css`](../tokens/16-victorian.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![wallpaper](../assets/textures/hero-patterns/16-victorian/wallpaper.svg) | `wallpaper` | `#7B1E22` (primary) @ 0.3 | `assets/textures/hero-patterns/16-victorian/wallpaper.svg` |
| ![churchOnSunday](../assets/textures/hero-patterns/16-victorian/churchOnSunday.svg) | `churchOnSunday` | `#7B1E22` (primary) @ 0.2 | `assets/textures/hero-patterns/16-victorian/churchOnSunday.svg` |
| ![fancyRectangles](../assets/textures/hero-patterns/16-victorian/fancyRectangles.svg) | `fancyRectangles` | `#594437` (line) @ 0.2 | `assets/textures/hero-patterns/16-victorian/fancyRectangles.svg` |

```js
import { wallpaper, churchOnSunday, fancyRectangles } from 'hero-patterns';
el.style.backgroundImage = wallpaper('#7B1E22', 0.3);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![gray-floral](../assets/textures/transparent-textures/gray-floral.png) | [`gray-floral`](https://www.transparenttextures.com/patterns/gray-floral.png) | `assets/textures/transparent-textures/gray-floral.png` |
| ![old-map](../assets/textures/transparent-textures/old-map.png) | [`old-map`](https://www.transparenttextures.com/patterns/old-map.png) | `assets/textures/transparent-textures/old-map.png` |
| ![groovepaper](../assets/textures/transparent-textures/groovepaper.png) | [`groovepaper`](https://www.transparenttextures.com/patterns/groovepaper.png) | `assets/textures/transparent-textures/groovepaper.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- [`quatrefoil_jacquard_fabric`](https://polyhaven.com/a/quatrefoil_jacquard_fabric): `assets/textures/photo/quatrefoil_jacquard_fabric.jpg`
- [`velour_velvet`](https://polyhaven.com/a/velour_velvet): `assets/textures/photo/velour_velvet.jpg`

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (letterpress stock)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [Paper.js](http://paperjs.org) | `paper` | vector scripting for ornament & curves | MIT |
| [potrace (JS)](https://github.com/tooolbox/node-potrace) | `potrace` | trace public-domain engravings into SVG | GPL-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `PaperTexture`** as foxed antique paper (`colorBack: t("bg")`, `colorPaper: t("surface")`, `colorShadow` = a warm token close to the paper (it tints the whole sheet: `line` can turn it grey, a saturated accent turns it pink; tune by eye), `drops: .45`, `fiber: .4`, `folds: .2`) inside an ornate inline-SVG frame; run it at ~50% opacity so wrinkles do not fight text.
- **Texture:** Poly Haven `quatrefoil_jacquard_fabric` at 18% `multiply` as damask on one band; `wallpaper` hero pattern at ≤10%.
- **Skip:** `groovepaper`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Old Book Illustrations](https://www.oldbookillustrations.com) | scanned Victorian/Edwardian engravings & ornaments | Public domain |
| [NYPL Digital Collections](https://digitalcollections.nypl.org) | public-domain maps, menus, ephemera, type specimens | Public domain |
| [The Met Open Access](https://www.metmuseum.org/art/collection/search?showOnly=openAccess) | statues, ornament prints, paintings, etchings | CC0 |
| [Wikimedia Commons](https://commons.wikimedia.org) | historic posters, ornaments, photos (check each file) | Mixed (PD/CC) |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |

## Avoid
flat minimal sans, pastel gradients

## Prompt keywords
`victorian advertisement poster, ornate mixed serif typefaces, engraving illustration, damask, deep red and green on aged cream paper`
