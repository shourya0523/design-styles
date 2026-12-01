# 09. Conceptual Sketch

> Pencil and ink thinking made visible: loose lines, annotations, paper.

![Conceptual Sketch reference](../assets/references/09-conceptual-sketch.jpg)

**What the reference shows:** Ink-line illustrations on cream (jazz cat, house party, restaurant menu) with hand-lettering and spot color.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#F7F0E6` |
| `surface` | `#FFFFFF` |
| `ink` | `#211D1C` |
| `muted` | `#737C6F` |
| `primary` | `#2E7D4F` |
| `secondary` | `#E8E2D4` |
| `accent` | `#E4572E` |
| `line` | `#ADB7A5` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Caveat
- **Body:** Kalam
- **Alternates:** Patrick Hand, Virgil (Excalidraw)
- Google Fonts: `https://fonts.googleapis.com/css2?family=Caveat&family=Kalam&display=swap`

## Shape, radius, depth
- **Radii:** sm 2px · md 6px · lg 12px
- **Borders:** 1.5px wobbly stroke (Rough.js)
- **Shadow / depth:** none; or offset pencil-hatch shadow
- **Shapes & motifs:** loose rectangles, arrows, circles, cross-hatching, margin notes
- **Textures & materials:** sketch paper, graph paper, graphite smudge
- **Layout:** notebook layout, annotations pointing at things, single spot color

## Applying it to UI
Wired Elements / Rough.js boxes for buttons & cards; Rough Notation highlights on key words

```css
.graph{background:linear-gradient(#0000 23px,#ADB7A555 24px),linear-gradient(90deg,#0000 23px,#ADB7A555 24px);background-size:24px 24px}
```

Full token file: [`../tokens/09-conceptual-sketch.css`](../tokens/09-conceptual-sketch.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![graphPaper](../assets/textures/hero-patterns/09-conceptual-sketch/graphPaper.svg) | `graphPaper` | `#ADB7A5` (line) @ 0.6 | `assets/textures/hero-patterns/09-conceptual-sketch/graphPaper.svg` |

```js
import { graphPaper } from 'hero-patterns';
el.style.backgroundImage = graphPaper('#ADB7A5', 0.6);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![lined-paper](../assets/textures/transparent-textures/lined-paper.png) | [`lined-paper`](https://www.transparenttextures.com/patterns/lined-paper.png) | `assets/textures/transparent-textures/lined-paper.png` |
| ![notebook](../assets/textures/transparent-textures/notebook.png) | [`notebook`](https://www.transparenttextures.com/patterns/notebook.png) | `assets/textures/transparent-textures/notebook.png` |
| ![light-sketch](../assets/textures/transparent-textures/light-sketch.png) | [`light-sketch`](https://www.transparenttextures.com/patterns/light-sketch.png) | `assets/textures/transparent-textures/light-sketch.png` |
| ![scribble-light](../assets/textures/transparent-textures/scribble-light.png) | [`scribble-light`](https://www.transparenttextures.com/patterns/scribble-light.png) | `assets/textures/transparent-textures/scribble-light.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-grid-md` with `color: #211D1C` (pattern) and `background-color: #F7F0E6`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `PaperTexture (sketch paper)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Rough.js](https://roughjs.com) | `roughjs` | hand-drawn SVG/canvas shapes | MIT |
| [Rough Notation](https://roughnotation.com) | `rough-notation` | hand-drawn highlights & circles | MIT |
| [Wired Elements](https://wiredjs.com) | `wired-elements` | sketchy web components | MIT |
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Rough.js** redraws every card, plan and the note outline as a sketchy SVG overlay (`roughness: 1.6`, `bowing: 1.2`, stroke = ink) and adds a hand-drawn arrow from the hero copy to the note. **Rough Notation**: `underline` the key word in the h1, `circle` "Most popular", `highlight` one stat (`animate: !still`). Keep CSS borders as the fallback; hide them once Rough.js draws (`.rough-on .card{border-color:transparent}`).
- **Texture:** Paper Shaders `PaperTexture` as the page/hero paper (`colorBack: t("bg")`, `colorPaper: t("surface")`, `fiber: .5`, `folds: .2`, `wrinkles: .3`); `graphPaper` is legitimate here (it is the motif) at ≤12% inside the note only.
- **Skip:** `lined-paper` on top of graph paper (pick one). Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [Rough.js](https://roughjs.com) | hand-drawn sketchy SVG/canvas shapes | MIT |
| [Rough Notation](https://roughnotation.com) | animated hand-drawn underlines, circles, highlights | MIT |
| [Wired Elements](https://wiredjs.com) | hand-drawn-looking web components | MIT |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | sketch whiteboard + Virgil handwriting font | MIT / OFL |
| [Open Doodles](https://www.opendoodles.com) | sketchy doodle illustrations | CC0 |
| [Transparent Textures](https://www.transparenttextures.com) | tileable paper, linen, noise overlays | mostly CC BY-SA 3.0 |

## Avoid
perfect vector shapes, glossy effects

## Prompt keywords
`conceptual pencil sketch, loose ink lines, cross-hatching, annotations and arrows, cream sketch paper, single green spot color`
