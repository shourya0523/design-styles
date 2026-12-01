# 48. Glassmorphism

> Frosted layers: blur, translucency and soft color behind glass.

![Glassmorphism reference](../assets/references/48-glassmorphism.jpg)

**What the reference shows:** Portraits behind fluted/ribbed glass, refracted color, clear 3D glass shapes on vivid backgrounds.

## Color tokens
| Token | Value |
|---|---|
| `bg` | `#0E1116` |
| `surface` | `#FFFFFF1F` |
| `ink` | `#FFFFFF` |
| `muted` | `#C9CED6` |
| `primary` | `#7C5CFF` |
| `secondary` | `#00C2FF` |
| `accent` | `#FF5C8A` |
| `line` | `#FFFFFF33` |

Use `bg`/`surface` for fields, `ink` for text, `muted` for secondary text, `primary` for the main action, `secondary` + `accent` sparingly (≤10% of the canvas), `line` for borders and rules. Check text contrast against `bg` (4.5:1 for body).

## Type
- **Display:** Plus Jakarta Sans
- **Body:** Inter
- **Alternates:** Satoshi-like: Manrope
- Google Fonts: `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans&family=Inter&display=swap`

## Shape, radius, depth
- **Radii:** sm 12px · md 20px · lg 28px
- **Borders:** 1px solid rgba(255,255,255,.25)
- **Shadow / depth:** 0 8px 32px rgba(0,0,0,.25)
- **Shapes & motifs:** frosted panels, glass orbs, fluted glass stripes, soft blobs behind
- **Textures & materials:** backdrop blur, refraction, noise
- **Layout:** vivid gradient or photo behind; glass cards float above

## Applying it to UI
backdrop-filter cards; light borders; ensure 4.5:1 contrast for text on glass

```css
.glass{background:rgba(255,255,255,.12);backdrop-filter:blur(16px) saturate(160%);border:1px solid rgba(255,255,255,.25);border-radius:20px}
.fluted{background:repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 6px,rgba(255,255,255,0) 6px 14px);backdrop-filter:blur(6px)}
```

Full token file: [`../tokens/48-glassmorphism.css`](../tokens/48-glassmorphism.css)

## Textures
All from existing libraries and asset sites. Licences and credits: `assets/textures/CREDITS.md`.

**[Hero Patterns](https://heropatterns.com)** (by Steve Schoger, CC BY 4.0, credit required), recoloured with the `hero-patterns` npm package. Files are transparent SVGs; set `background-color: var(--color-bg)` underneath.

| Preview | Pattern | Colour @ opacity | File |
|---|---|---|---|
| ![overlappingHexagons](../assets/textures/hero-patterns/48-glassmorphism/overlappingHexagons.svg) | `overlappingHexagons` | `#FFFFFF` (ink) @ 0.08 | `assets/textures/hero-patterns/48-glassmorphism/overlappingHexagons.svg` |

```js
import { overlappingHexagons } from 'hero-patterns';
el.style.backgroundImage = overlappingHexagons('#FFFFFF', 0.08);
```

**[Transparent Textures](https://www.transparenttextures.com)** overlays (transparent PNG; put any background colour under them):

| Preview | Texture | File |
|---|---|---|
| ![translucent-fibres](../assets/textures/transparent-textures/translucent-fibres.png) | [`translucent-fibres`](https://www.transparenttextures.com/patterns/translucent-fibres.png) | `assets/textures/transparent-textures/translucent-fibres.png` |
| ![white-diamond](../assets/textures/transparent-textures/white-diamond.png) | [`white-diamond`](https://www.transparenttextures.com/patterns/white-diamond.png) | `assets/textures/transparent-textures/white-diamond.png` |

**[pattern.css](https://bansal.io/pattern-css)** classes (MIT, stylesheet in `assets/textures/pattern-css/`): `pattern-vertical-stripes-sm` with `color: #FFFFFF` (pattern) and `background-color: #0E1116`

**[Poly Haven](https://polyhaven.com) photo textures** (CC0, 1K, tileable):
- none needed for this style

Use overlays and photo textures at 8–25% opacity with `mix-blend-mode: multiply` on light styles or `screen`/`overlay` on dark ones, and keep them out from behind body text.

## Generators
**Paper Shaders components** (`npm i @paper-design/shaders-react`; vanilla `@paper-design/shaders`), fed with this style's tokens:
- `FlutedGlass (ribbed glass over photos)`
- `LensDistortion`
- `MeshGradient (backdrop to blur)`

| Library | npm | Generates | License |
|---|---|---|---|
| [Paper Shaders](https://shaders.paper.design) | `@paper-design/shaders-react` | 30 GPU shader components: MeshGradient, GrainGradient, LiquidMetal, Dithering, HalftoneDots, FlutedGlass, GodRays, PaperTexture, Water… | Apache-2.0 |
| [ShaderGradient](https://shadergradient.co) | `@shadergradient/react` | animated 3D gradient planes/spheres | MIT |
| [three.js](https://threejs.org) | `three` | 3D chrome type, grids, glass | MIT |

## Build recipe
The tested, no-build way to make this style, in priority order. Snippets, pinned URLs and the shared rules (fallback first, token colours via `t()`, reduced motion, ≤3 WebGL canvases, credits): [`generators/GENERATORS.md` → No-build recipes](../generators/GENERATORS.md#no-build-recipes-tested).

- **Generator:** **Paper Shaders `MeshGradient`** as the vivid backdrop the glass cards blur: `colors: [t("primary"), t("secondary"), t("accent"), t("bg")]`, `distortion: .9`, `swirl: .5`, `speed: still ? 0 : .15`. Glass stays CSS (`backdrop-filter: blur(20px)`). Add a ~40% dark scrim over the shader so text outside the glass keeps 4.5:1.
- **Texture:** SVG grain at 5% `soft-light` on the glass for frost.
- **Skip:** `overlappingHexagons`. Generic tiles that appear in many styles (`graphPaper`, `polkaDots`, `bubbles`, `fourPointStars`, `plus`, noise PNGs) read as stock; use one only where it is this style's actual motif. At most one Hero Pattern per page.

## Open-source assets, libraries & components
| Resource | Use it for | License |
|---|---|---|
| [shadcn/ui](https://ui.shadcn.com) | copy-paste React components to restyle with tokens | MIT |
| [three.js](https://threejs.org) | WebGL 3D (chrome type, grids, glass) | MIT |
| [Haikei](https://haikei.app) | SVG waves, blobs, layered shapes | free to use |
| [fffuel](https://www.fffuel.co) | free SVG generators: grain, blobs, gradients, scribbles | free to use |
| [Lucide](https://lucide.dev) | clean 1.5–2px stroke icons | ISC |

## Avoid
flat opaque cards, pure white backgrounds (nothing to blur)

## Prompt keywords
`glassmorphism UI, frosted glass panels, background blur, semi-transparent, soft shadows, vivid gradient behind, fluted glass refraction`
