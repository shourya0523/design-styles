# 35. Kawaii

> Cute overload: pastel, rounded, blushing characters.

![Kawaii reference](../assets/references/35-kawaii.jpg)

**What the reference shows:** Korean/Japanese event posters packed with chibi characters, ramune bottles, stickers and puffy pastel type.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FFF5D6` |
| `surface` | `#FFFFFF` |
| `ink` | `#5B3A44` |
| `muted` | `#B28074` |
| `primary` | `#FFB3C7` |
| `secondary` | `#98DAED` |
| `accent` | `#FFD36E` |
| `line` | `#F7C9B6` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Mochiy Pop One
- **Body:** M PLUS Rounded 1c
- **Alternates:** Gaegu, Fredoka
- Google Fonts: `https://fonts.googleapis.com/css2?family=Mochiy+Pop+One&family=M+PLUS+Rounded+1c&display=swap`

## Shape, radius, depth
- **Radii:** sm 12px · md 20px · lg pill (999px)
- **Borders:** 2.5px solid #5B3A44 (brown, not black)
- **Shadow / depth:** 0 4px 0 #F7C9B6
- **Shapes & motifs:** rounded blobs, hearts, stars, clouds, faces with blush
- **Textures & materials:** sticker sheets, sparkles, soft gradients
- **Layout:** busy sticker collage, bubbly headline, rounded info boxes

## Applying it to UI
puffy pill buttons; emoji/character spot illustrations; bouncy animations

```css
.puffy{border:2.5px solid #5B3A44;border-radius:999px;box-shadow:0 4px 0 #F7C9B6;background:#FFB3C7}
.blush::after{content:'';width:10px;height:6px;border-radius:50%;background:#FF8FA3}
```

Full token file: [`../tokens/35-kawaii.css`](../tokens/35-kawaii.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![bubbles](../assets/textures/hero-patterns/35-kawaii/bubbles.svg) | `bubbles` | `#98DAED` (secondary) @ 0.5 | `assets/textures/hero-patterns/35-kawaii/bubbles.svg` |
| ![kiwi](../assets/textures/hero-patterns/35-kawaii/kiwi.svg) | `kiwi` | `#FFB3C7` (primary) @ 0.4 | `assets/textures/hero-patterns/35-kawaii/kiwi.svg` |
| ![polkaDots](../assets/textures/hero-patterns/35-kawaii/polkaDots.svg) | `polkaDots` | `#FFB3C7` (primary) @ 0.4 | `assets/textures/hero-patterns/35-kawaii/polkaDots.svg` |

```js
import { bubbles, kiwi, polkaDots } from 'hero-patterns';
el.style.backgroundImage = bubbles('#98DAED', 0.5);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![cream-dust](../assets/textures/transparent-textures/cream-dust.png) | [`cream-dust`](https://www.transparenttextures.com/patterns/cream-dust.png) | `assets/textures/transparent-textures/cream-dust.png` |
| ![sprinkles](../assets/textures/transparent-textures/sprinkles.png) | [`sprinkles`](https://www.transparenttextures.com/patterns/sprinkles.png) | `assets/textures/transparent-textures/sprinkles.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-dots-md`, `pattern-checks-md` with `color: #5B3A44` (pattern) and `background-color: #FFF5D6`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Metaballs (squishy blobs)`
- `MeshGradient (pastel)`

| Library | npm | Generates | License |
|---|---|---|---|
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | `canvas-confetti` | confetti bursts, custom shapes/emoji | ISC |
| [tsParticles](https://particles.js.org) | `@tsparticles/engine` | stars, embers, dust, confetti, fireworks | MIT |
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **DiceBear `fun-emoji`** (CC BY 4.0, credit Davis Uche) as sticker faces on the note, cards and CTA (limit to happy expressions: `eyes: ["cute","love","stars","wink","closed"]`, `mouth: ["cute","lilSmile","wideSmile","smileLol","tongueOut"]`; seeds `"Lumen"`, `"Saturday"`, `"Sync"`, backgrounds from `primary`/`secondary`/`accent`, `radius: 50`). White sticker outline (`filter: drop-shadow(0 0 0 #fff)` ×4 or a 4px white border).
- **Texture:** Flat pastel fills; a custom tiny-heart or star motif tile at 10%.
- **Skip:** `bubbles`, `cream-dust`; `kiwi`/`polkaDots` once. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | 3D, flat and high-contrast emoji | MIT |
| [DiceBear](https://www.dicebear.com) | procedural avatars/characters (fun-emoji, big-smile, pixel-art styles) | MIT code; per-style licenses |
| [OpenMoji](https://openmoji.org) | outlined emoji/pictograms | CC BY-SA 4.0 |
| [lottie-web](https://github.com/airbnb/lottie-web) | plays After Effects animations as JSON | MIT |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
sharp corners, dark moody palettes

## Prompt keywords
`kawaii cute poster, pastel pink blue yellow, chibi characters with blushing cheeks, rounded bubbly type, stickers, hearts and stars`
