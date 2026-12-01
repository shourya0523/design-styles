# 07. Anthropomorphic

> Objects and animals with personality: expressive characters carry the message.

![Anthropomorphic reference](../assets/references/07-anthropomorphic.jpg)

**What the reference shows:** Animals and objects with faces and limbs (a ferret in a dress, a pink pig with binoculars, a cat at a piano), flat color, bold type.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#FFF8EC` |
| `surface` | `#FFFFFF` |
| `ink` | `#1E1E1E` |
| `muted` | `#715A3F` |
| `primary` | `#FED057` |
| `secondary` | `#F49AC1` |
| `accent` | `#2F6FED` |
| `line` | `#1E1E1E` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Fredoka
- **Body:** Nunito
- **Alternates:** Bricolage Grotesque
- Google Fonts: `https://fonts.googleapis.com/css2?family=Fredoka&family=Nunito&display=swap`

## Shape, radius, depth
- **Radii:** sm 10px · md 20px · lg 32px
- **Borders:** 2px solid ink
- **Shadow / depth:** 4px 4px 0 ink (sticker) or soft 0 8px 20px rgba(0,0,0,.12)
- **Shapes & motifs:** rounded blobs, googly eyes, limbs, speech bubbles
- **Textures & materials:** flat fills, paper grain, crayon/riso edges
- **Layout:** character as hero, type wraps around it

## Applying it to UI
buttons with tiny face/eye icons; empty states with a mascot; bouncy spring easing

```css
.btn{border:2px solid var(--ink);border-radius:999px;transition:transform .2s cubic-bezier(.34,1.56,.64,1)}.btn:hover{transform:translateY(-2px) rotate(-1deg)}
```

Full token file: [`../tokens/07-anthropomorphic.css`](../tokens/07-anthropomorphic.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![eyes](../assets/textures/hero-patterns/07-anthropomorphic/eyes.svg) | `eyes` | `#1E1E1E` (ink) @ 0.15 | `assets/textures/hero-patterns/07-anthropomorphic/eyes.svg` |
| ![lips](../assets/textures/hero-patterns/07-anthropomorphic/lips.svg) | `lips` | `#F49AC1` (secondary) @ 0.4 | `assets/textures/hero-patterns/07-anthropomorphic/lips.svg` |

```js
import { eyes, lips } from 'hero-patterns';
el.style.backgroundImage = eyes('#1E1E1E', 0.15);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![cream-dust](../assets/textures/transparent-textures/cream-dust.png) | [`cream-dust`](https://www.transparenttextures.com/patterns/cream-dust.png) | `assets/textures/transparent-textures/cream-dust.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-dots-md` with `color: #1E1E1E` (pattern) and `background-color: #FFF8EC`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `Metaballs (blobby character bodies)`

| Library | npm | Generates | License |
|---|---|---|---|
| [blobshape](https://www.npmjs.com/package/blobshape) | `blobshape` | organic SVG blob paths | MIT |
| [Rive](https://rive.app) | `@rive-app/canvas` | interactive character state machines | MIT |
| [lottie-web](https://github.com/airbnb/lottie-web) | `lottie-web` | After Effects animations | MIT |
| [DiceBear](https://www.dicebear.com) | `@dicebear/core` | procedural avatars & characters | MIT (code) |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **DiceBear `thumbs`** (CC0) for a cast of characters: 3–4 seeds (`"Lumen"`, `"Note"`, `"Sync"`, `"Tag"`), `backgroundColor` / `shapeColor` from `primary`, `secondary`, `accent`, placed around the note as if holding or peeking at it, plus one large mascot by the CTA. Add `eyesColor: [ink]`. Characters carry the style; give each a sticker border (`2px solid var(--color-line)`, offset shadow). Optional: **blobshape** for a speech bubble. Fallback: inline-SVG googly-eye faces on the cards.
- **Texture:** SVG grain (`.65`, ink = muted) at 18% `multiply` for a crayon/riso feel on bands.
- **Skip:** `eyes` as a wallpaper (characters replace it), `cream-dust`, pattern.css dots. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Open Peeps](https://www.openpeeps.com) | mix-and-match hand-drawn people | CC0 |
| [DiceBear](https://www.dicebear.com) | procedural avatars/characters (fun-emoji, big-smile, pixel-art styles) | MIT code; per-style licenses |
| [Rive runtimes](https://github.com/rive-app) | interactive character animation with state machines | MIT (runtimes) |
| [lottie-web](https://github.com/airbnb/lottie-web) | plays After Effects animations as JSON | MIT |
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | 3D, flat and high-contrast emoji | MIT |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |

## Avoid
realistic photos, sterile corporate layouts

## Prompt keywords
`anthropomorphic character poster, animal with human clothing, expressive eyes, rounded shapes, flat colors, playful bold type`
