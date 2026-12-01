# 08. Pixel Art

> Visible grid, limited palette: 8/16-bit nostalgia.

![Pixel Art reference](../assets/references/08-pixel-art.jpg)

**What the reference shows:** Pixel scenes (sci-fi, forests, UFOs, train stations) with chunky pixel lettering and a tight palette.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0B0F2A` |
| `surface` | `#1D2B53` |
| `ink` | `#FFF1E8` |
| `muted` | `#83769C` |
| `primary` | `#29ADFF` |
| `secondary` | `#FF004D` |
| `accent` | `#FFEC27` |
| `line` | `#000000` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Press Start 2P
- **Body:** VT323
- **Alternates:** Pixelify Sans, Silkscreen
- Google Fonts: `https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 0px · lg 0px
- **Borders:** 4px solid black stepped (pixel corners via box-shadow)
- **Shadow / depth:** 4px 4px 0 #000 (hard, integer offsets)
- **Shapes & motifs:** squares, stepped diagonals, sprites, hearts, coins
- **Textures & materials:** dithering, scanlines, image-rendering: pixelated
- **Layout:** tile grid in multiples of 8px; HUD-like bars

## Applying it to UI
use NES.css or 8bitcn components; snap all sizes to 4/8px; no anti-aliased gradients

```css
img,canvas{image-rendering:pixelated}
.px-box{box-shadow:0 -4px 0 0 #000,0 4px 0 0 #000,-4px 0 0 0 #000,4px 0 0 0 #000}
```

Full token file: [`../tokens/08-pixel-art.css`](../tokens/08-pixel-art.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![pixelDots](../assets/textures/hero-patterns/08-pixel-art/pixelDots.svg) | `pixelDots` | `#29ADFF` (primary) @ 0.4 | `assets/textures/hero-patterns/08-pixel-art/pixelDots.svg` |
| ![tinyCheckers](../assets/textures/hero-patterns/08-pixel-art/tinyCheckers.svg) | `tinyCheckers` | `#29ADFF` (primary) @ 0.25 | `assets/textures/hero-patterns/08-pixel-art/tinyCheckers.svg` |

```js
import { pixelDots, tinyCheckers } from 'hero-patterns';
el.style.backgroundImage = pixelDots('#29ADFF', 0.4);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![cream-pixels](../assets/textures/transparent-textures/cream-pixels.png) | [`cream-pixels`](https://www.transparenttextures.com/patterns/cream-pixels.png) | `assets/textures/transparent-textures/cream-pixels.png` |
| ![pixel-weave](../assets/textures/transparent-textures/pixel-weave.png) | [`pixel-weave`](https://www.transparenttextures.com/patterns/pixel-weave.png) | `assets/textures/transparent-textures/pixel-weave.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-checks-sm`, `pattern-grid-sm` with `color: #FFF1E8` (pattern) and `background-color: #0B0F2A`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Dithering (8-bit sky gradients)`
- `ImageDithering (convert any photo to limited palette)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [pixelit](https://giventofly.github.io/pixelit) | `pixelit` | photo → pixel art with palette | MIT |
| [image-q](https://github.com/ibezkrovnyi/image-quantization) | `image-q` | palette quantization + dithering | MIT |
| [@thi.ng/pixel-dither](https://thi.ng/pixel-dither) | `@thi.ng/pixel-dither` | ordered & error-diffusion dithering | Apache-2.0 |
| [NES.css](https://nostalgic-css.github.io/NES.css) | `nes.css` | 8-bit UI | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **DiceBear `pixel-art`** (CC0) for the user avatar and a 3-character party in the hero (seeds `"Lumen"`, `"Note"`, `"Sync"`, `size: 96`, render with `image-rendering: pixelated`). **Paper Shaders `Dithering`** for one band (stats or CTA): `colorBack: t("bg")`, `colorFront: t("primary")`, `shape: "wave"`, `type: "4x4"`, `size: 3`, `speed: still ? 0 : .3`.
- **Texture:** No grain: pixel art stays clean. One 8px checker motif tile in `surface`/`bg` is enough.
- **Skip:** `pixelDots`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [NES.css](https://nostalgic-css.github.io/NES.css) | 8-bit NES-style CSS framework | MIT |
| [8bitcn/ui](https://www.8bitcn.com) | 8-bit pixel shadcn components | MIT |
| [Pixelarticons](https://pixelarticons.com) | 24px grid pixel icons | MIT |
| [DiceBear](https://www.dicebear.com) | procedural avatars/characters (fun-emoji, big-smile, pixel-art styles) | MIT code; per-style licenses |
| [Fontsource](https://fontsource.org) | self-host every Google/OFL font via npm | MIT + font licenses |

## Avoid
smooth gradients, blur, thin lines, rounded corners

## Prompt keywords
`16-bit pixel art poster, PICO-8 palette, visible pixel grid, dithering, chunky pixel font, retro game scene`
