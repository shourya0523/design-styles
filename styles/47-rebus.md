# 47. Rebus

> Words and pictures swap places: inline images as type.

![Rebus reference](../assets/references/47-rebus.jpg)

**What the reference shows:** Billboards where small photos replace words inside big sans/serif sentences (furniture, fried chicken, phones).

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F4EEEA` |
| `surface` | `#FFFFFF` |
| `ink` | `#1A1A1A` |
| `muted` | `#72838A` |
| `primary` | `#FF3B30` |
| `secondary` | `#B3B0A8` |
| `accent` | `#3A86FF` |
| `line` | `#DBD1C5` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Instrument Sans
- **Body:** Inter
- **Alternates:** Instrument Serif (mixed with sans)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Instrument+Sans&family=Inter&display=swap`

## Shape, radius, depth
- **Radii:** sm 0px · md 6px · lg 12px
- **Borders:** none
- **Shadow / depth:** none
- **Shapes & motifs:** inline image pills, pictograms, emoji-like icons
- **Textures & materials:** clean cutout photography
- **Layout:** large sentence across the canvas with images set inline at cap height

## Applying it to UI
inline <img> in headlines (height:0.8em; border-radius:.2em); icon-for-word substitutions

```css
h1 img{height:.8em;vertical-align:-.08em;border-radius:.2em;object-fit:cover;width:1.4em}
```

Full token file: [`../tokens/47-rebus.css`](../tokens/47-rebus.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![plus](../assets/textures/hero-patterns/47-rebus/plus.svg) | `plus` | `#1A1A1A` (ink) @ 0.06 | `assets/textures/hero-patterns/47-rebus/plus.svg` |

```js
import { plus } from 'hero-patterns';
el.style.backgroundImage = plus('#1A1A1A', 0.06);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![white-paperboard](../assets/textures/transparent-textures/white-paperboard.png) | [`white-paperboard`](https://www.transparenttextures.com/patterns/white-paperboard.png) | `assets/textures/transparent-textures/white-paperboard.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): not needed for this style

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- not a good fit for this style

| Library | npm | Generates | License |
|---|---|---|---|
| [OpenMoji](https://openmoji.org) | `openmoji` | pictograms for word swaps | CC BY-SA 4.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **OpenMoji** (CC BY-SA 4.0) pictograms build decorative rebus equations in the hero visual and feature icons (`<img alt="">`, `aria-hidden`), e.g. 💡 + 📝 = ✨. Copy is never replaced: pictograms sit beside it.
- **Texture:** Flat paper; SVG grain at 6%.
- **Skip:** `plus`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [OpenMoji](https://openmoji.org) | outlined emoji/pictograms | CC BY-SA 4.0 |
| [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) | 3D, flat and high-contrast emoji | MIT |
| [Phosphor Icons](https://phosphoricons.com) | 6 weights incl. thin, duotone, fill | MIT |
| [Smithsonian Open Access](https://www.si.edu/openaccess) | 3M+ objects, posters, ephemera, 3D scans | CC0 |

## Avoid
decorative clutter, multiple fonts

## Prompt keywords
`rebus typography poster, small photos replacing words inline in a big sans-serif sentence, visual puns, clean off-white layout`
