---
name: design-styles
description: Apply one of 50 named visual design styles (Art Deco, Bauhaus, Y2K, Glassmorphism, Neo-Brutalism, Japandi, etc.) with concrete color tokens, fonts, radii, shapes and open-source assets. Use when designing UI, posters, decks or prompts in a named style or when picking an aesthetic.
---

# Design Styles Library (50 styles)

Concrete, buildable specs for the 50 styles in Himanshu Bhardwaj's "50 Design Styles Every Designer Should Know for Better Prompting" (UX Planet). Every style has an 8-role color palette, open-source fonts (Google Fonts/Fontsource), a radius scale, border and shadow rules, signature shapes and textures, a CSS snippet, open-source assets/libraries/components, things to avoid, and a prompt string for image models.

## How to use
1. **Pick the style.** If the person names one, use it. If they describe a mood, use the picker below and offer 2–3 options.
2. **Load the details.** If this skill folder has `styles/NN-slug.md`, read it (its reference image is `assets/references/NN-slug.jpg`; open it to see the look when it's there, since uploaded copies of this skill may leave the images out) and the ready token file `tokens/NN-slug.css`. If those files aren't there, the compact catalog below has everything needed.
3. **Build with tokens, not ad-hoc values.** Paste the token block into `:root`, map component styles to `--color-*`, `--radius-*`, `--shadow`, `--font-*`. Keep `secondary` and `accent` under ~10% of the canvas.
4. **Add the signature move.** Each style has 1–2 things that make it read correctly (Greek key border, hard offset shadow, chrome text, halftone dots). Do those well and skip the rest rather than piling on motifs.
5. **Follow the style's Build recipe first.** Each `styles/NN-slug.md` has a **Build recipe** section. It names the one open-source generator that does this style better than hand drawing: Paper Shaders for light, metal, paper and dither; DiceBear for characters; Rough.js for sketch lines; p5.js for painting; css-doodle for generative geometry; d3-delaunay for stained glass. It gives the settings to use and the texture layers. `generators/GENERATORS.md` → "No-build recipes" has the pinned, tested snippets. Keep a CSS fallback under every generator.
6. **Add texture from the libraries.** Each style lists Hero Patterns already recoloured to its palette (`assets/textures/hero-patterns/NN-slug/`), Transparent Textures overlays (`assets/textures/transparent-textures/`), pattern.css classes, CC0 Poly Haven photo textures (`assets/textures/photo/`), and generator libraries such as Paper Shaders (see `generators/GENERATORS.md`). Layer textures at low opacity under content, never under body text at full strength, and credit Hero Patterns and Transparent Textures authors.
7. **Pull assets from the listed sources** (CC0/public-domain/MIT first). Note licenses that need attribution (CC BY, CC BY-SA).
8. **Check:** body-text contrast ≥ 4.5:1, works at phone width, and if the style is decorative (Baroque, Victorian, Kitsch), keep UI controls plain enough to stay usable.
9. **For image generation**, start from the style's prompt string and add the subject, format and composition.

**Mixing styles:** take structure from one (grid, radius, shadow) and surface from another (palette, texture). E.g. Bento Box structure + Japandi palette, Neo-Brutalism structure + Kawaii palette. Never mix two ornament systems.

## Mood picker
| Mood / job | Styles |
|---|---|
| Luxury, prestige, editorial | 10 Luxury Typography, 30 Tenebrism, 17 Art Deco, 1 Neoclassical, 43 Light Academia |
| Calm, wellness, home, craft | 11 Japandi, 44 Wabi Sabi, 4 Ethereal, 13 Bohemian, 15 Farmhouse/Cottagecore |
| Ornate, heritage, invitations | 2 Baroque, 5 Filigree, 6 Acanthus, 16 Victorian, 18 Art Nouveau |
| Dark, dramatic, fantasy | 31 Gothic, 42 Dark Magic Academia, 30 Tenebrism, 19 Mystical Western, 34 Steampunk |
| Tech, product, SaaS UI | 28 Bento Box, 48 Glassmorphism, 38 Utilitarian, 3 Aurora, 49 Modular Typography |
| Loud, youth, events, merch | 50 Neo-Brutalism, 12 Memphis, 27 Pop Art, 29 Graffiti, 20 Kitsch, 40 Scrapbook |
| Retro internet & nostalgia | 21 Y2K, 25 Synthwave, 26 Vaporwave, 41 Neo Frutiger Aero, 8 Pixel Art, 24 Cybercore |
| Playful, friendly, kids/consumer | 7 Anthropomorphic, 35 Kawaii, 36 Coquette, 39 Mid-Century, 47 Rebus |
| Raw, experimental, art | 23 Brutalism, 33 Mixed Media, 37 Surrealism, 32 Pointillism, 9 Conceptual Sketch, 22 Bauhaus |
| Place-themed | 45 South West/Wild West, 46 Nautical, 19 Mystical Western |

## Index
| # | Style | Essence |
|---|---|---|
| 01 | [Neoclassical](styles/01-neoclassical.md) | Marble, columns and restraint: Greco-Roman order with a modern editorial edge. |
| 02 | [Baroque](styles/02-baroque.md) | Drama and excess: gilded ornament, deep shadow and theatrical light. |
| 03 | [Aurora](styles/03-aurora.md) | Iridescent light in motion: glowing gradients drifting over darkness. |
| 04 | [Ethereal](styles/04-ethereal.md) | Dreamlike softness: blurred motion, haze and whispered contrast. |
| 05 | [Filigree](styles/05-filigree.md) | Fine metalwork lines: lace-like ornament framing precious content. |
| 06 | [Acanthus](styles/06-acanthus.md) | Leaf ornament: classical foliage in stone, Morris-style vines and sage greens. |
| 07 | [Anthropomorphic](styles/07-anthropomorphic.md) | Objects and animals with personality: expressive characters carry the message. |
| 08 | [Pixel Art](styles/08-pixel-art.md) | Visible grid, limited palette: 8/16-bit nostalgia. |
| 09 | [Conceptual Sketch](styles/09-conceptual-sketch.md) | Pencil and ink thinking made visible: loose lines, annotations, paper. |
| 10 | [Luxury Typography](styles/10-luxury-typography.md) | Type is the brand: high-contrast serifs, wide tracking, silence. |
| 11 | [Japandi](styles/11-japandi.md) | Japanese calm meets Scandinavian warmth: wood, linen, air. |
| 12 | [Memphis](styles/12-memphis.md) | 1980s Milan: squiggles, clashing primaries, confetti geometry. |
| 13 | [Bohemian](styles/13-bohemian.md) | Warm, layered, handmade: suns, leaves and earthy jewel tones. |
| 14 | [Shabby Chic](styles/14-shabby-chic.md) | Faded romance: whitewash, soft florals, worn edges. |
| 15 | [Farmhouse / Cottagecore](styles/15-farmhouse-cottagecore.md) | Countryside nostalgia: gardens, gingham and storybook illustration. |
| 16 | [Victorian](styles/16-victorian.md) | Ornate Victorian print: decorative type, damask and gilded frames. |
| 17 | [Art Deco](styles/17-art-deco.md) | Jazz-age glamour: gold geometry, sunbursts and stepped symmetry. |
| 18 | [Art Nouveau](styles/18-art-nouveau.md) | Whiplash curves and flowers: Mucha-style organic ornament. |
| 19 | [Mystical Western](styles/19-mystical-western.md) | Desert tarot: cacti, moons and cowboy mysticism. |
| 20 | [Kitsch](styles/20-kitsch.md) | Deliberate excess: loud prints, retro ads, saturated everything. |
| 21 | [Y2K](styles/21-y2k.md) | Millennium chrome: bubbly gradients, metallic type and early-web optimism. |
| 22 | [Bauhaus](styles/22-bauhaus.md) | Form follows function: primary colors, primitives, grid. |
| 23 | [Brutalism](styles/23-brutalism.md) | Raw and unpolished: default UI, harsh edges, concrete. |
| 24 | [Cybercore](styles/24-cybercore.md) | Hacker neon: glitch, code and electric chrome on black. |
| 25 | [Synthwave](styles/25-synthwave.md) | Outrun 80s: neon grid horizons, chrome type, sunsets. |
| 26 | [Vaporwave](styles/26-vaporwave.md) | Lo-fi internet surrealism: Greek busts, Windows 95, pastel glitch. |
| 27 | [Pop Art](styles/27-pop-art.md) | Comic-book punch: Ben-Day dots, bold outlines, primary color. |
| 28 | [Bento Box](styles/28-bento-box.md) | Modular rounded tiles: one idea per cell, Apple-style product grids. |
| 29 | [Graffiti](styles/29-graffiti.md) | Street energy: spray paint, drips, wildstyle letters. |
| 30 | [Tenebrism](styles/30-tenebrism.md) | Caravaggio light: faces emerging from total black. |
| 31 | [Gothic](styles/31-gothic.md) | Cathedrals and blackletter: dark romance and pointed arches. |
| 32 | [Pointillism](styles/32-pointillism.md) | Dots build the image: stippling and optical mixing. |
| 33 | [Mixed Media](styles/33-mixed-media.md) | Analog meets digital collage: cutouts, scribbles, paper and photo. |
| 34 | [Steampunk](styles/34-steampunk.md) | Victorian machinery: copper, gears, goggles and airships. |
| 35 | [Kawaii](styles/35-kawaii.md) | Cute overload: pastel, rounded, blushing characters. |
| 36 | [Coquette](styles/36-coquette.md) | Soft feminine: bows, pearls, blush pink and dainty serifs. |
| 37 | [Surrealism](styles/37-surrealism.md) | Dream logic: impossible scale, objects out of place. |
| 38 | [Utilitarian](styles/38-utilitarian.md) | Function first: grid, mono type, labels, no decoration. |
| 39 | [Mid-Century Modern](styles/39-mid-century.md) | Optimistic 1950s: boomerangs, organic geometry, warm retro color. |
| 40 | [Scrapbook](styles/40-scrapbook.md) | Personal and tactile: tape, polaroids, stickers, handwriting. |
| 41 | [Neo Frutiger Aero](styles/41-neo-frutiger-aero.md) | Glossy optimism: aqua skies, bubbles, grass and glass. |
| 42 | [Dark Magic Academia](styles/42-dark-magic-academia.md) | Candlelit spellbooks: black, gold and old libraries. |
| 43 | [Light Academia](styles/43-light-academia.md) | Sunlit study: cream linen, classical paintings and serifs. |
| 44 | [Wabi Sabi](styles/44-wabi-sabi.md) | Beauty in imperfection: earth, texture, asymmetry. |
| 45 | [South West / Wild West](styles/45-south-west-wild-west.md) | Frontier Americana: buttes, rodeos, slab serifs and sunset rust. |
| 46 | [Nautical](styles/46-nautical.md) | Maritime classic: navy, white, rope, anchors and stripes. |
| 47 | [Rebus](styles/47-rebus.md) | Words and pictures swap places: inline images as type. |
| 48 | [Glassmorphism](styles/48-glassmorphism.md) | Frosted layers: blur, translucency and soft color behind glass. |
| 49 | [Modular Typography](styles/49-modular-typography.md) | Letters from a system: geometric modules and type grids. |
| 50 | [Neo-Brutalism](styles/50-neo-brutalism.md) | Brutalism made friendly: bold color, thick outlines, hard shadows. |

## Compact catalog
### 01. Neoclassical — Marble, columns and restraint: Greco-Roman order with a modern editorial edge.
- **Colors:** bg `#0E0C0B` · surface `#23201F` · ink `#E7DDD5` · muted `#A59C9A` · primary `#E7D3CC` · secondary `#6E0F0D` · accent `#B8954A` · line `#3A3532`
- **Type:** Cinzel / Cormorant Garamond (alt: Bodoni Moda (headlines with contrast))
- **Radius:** 0/2/4 px · **Border:** 1px solid line color, double rules (3px double) for frames · **Shadow:** 0 20px 40px rgba(0,0,0,.45) on statue cutouts only; UI stays flat
- **Shapes:** columns, pediments, arches, laurel wreaths, meander (Greek key) borders, centered medallions · **Texture:** white/grey marble (Poly Haven), plaster grain, subtle paper noise
- **Layout & UI:** mirrored symmetry, centered axis, generous margins, roman-numeral numbering; flat rectangular buttons with letterspaced small caps (0.2em); thin double-rule cards; Greek-key divider
- **Assets:** The Met Open Access, Poly Haven, Hero Patterns, Wikimedia Commons, Phosphor Icons
- **Textures:** Hero Patterns temple (accent @ 0.45), squaresInSquares (accent @ 0.25) · Transparent Textures white-plaster, stucco, beige-paper · Poly Haven marble_01, white_plaster_rough_01
- **Generators:** Paper Shaders PaperTexture (marble-white over cutouts); GrainGradient (dark oxblood backdrop); glfx.js
- **Avoid:** rounded corners, bright saturated hues, playful sans
- **Prompt:** `neoclassical poster, white marble statue, Doric columns, laurel wreath, Greek key border, Cinzel serif caps, symmetrical, black and oxblood with antique gold`

### 02. Baroque — Drama and excess: gilded ornament, deep shadow and theatrical light.
- **Colors:** bg `#14110C` · surface `#2A231A` · ink `#EEE7D8` · muted `#8D8A84` · primary `#C9A14A` · secondary `#5A1E1B` · accent `#7A5A2E` · line `#685B4C`
- **Type:** Playfair Display SC / EB Garamond (alt: Pinyon Script (flourish accents))
- **Radius:** 0/4/8 px · **Border:** 2px gold border with inset 1px second rule; ornamental corner pieces · **Shadow:** inset 0 0 60px rgba(0,0,0,.6) vignettes; strong single-direction drop shadows
- **Shapes:** cartouches, scrolls (C/S-curves), shells, cherubs, swags, torches, acanthus flourishes · **Texture:** gold leaf, velvet, aged canvas, chiaroscuro lighting
- **Layout & UI:** central framed panel, layered ornament, heavy top/bottom bands; gold-outline buttons on dark; cards framed with SVG corner ornaments; gold gradient text (#8C6A2A→#F3D58A→#8C6A2A)
- **Assets:** The Met Open Access, Rijksmuseum Collection, Old Book Illustrations, Poly Haven, Paper.js
- **Textures:** Hero Patterns moroccan (primary @ 0.3), glamorous (primary @ 0.25) · Transparent Textures dark-leather, black-felt, fake-luxury · Poly Haven velour_velvet, quatrefoil_jacquard_fabric
- **Generators:** Paper Shaders LiquidMetal (gold leaf headings/frames); GrainGradient (velvet-dark vignette); Paper.js, glfx.js
- **Avoid:** flat minimal layouts, pastel palettes, geometric sans
- **Prompt:** `baroque ornate gilded frame, heavy engraved scrollwork, chiaroscuro lighting, gold leaf on black, cartouche, dramatic, rich velvet textures`

### 03. Aurora — Iridescent light in motion: glowing gradients drifting over darkness.
- **Colors:** bg `#05080C` · surface `#0E1A24` · ink `#EAF4FF` · muted `#86B9DB` · primary `#4EAFE0` · secondary `#7B5CF0` · accent `#3CF2B4` · line `#1C3A52`
- **Type:** Sora / Inter (alt: Space Grotesk)
- **Radius:** 8/16/28 px · **Border:** 1px rgba(255,255,255,.12) · **Shadow:** 0 0 40px rgba(78,175,224,.35) glows instead of drop shadows
- **Shapes:** flowing ribbons, waves, soft orbs, light curtains, portals · **Texture:** blur(60–120px) gradient blobs, film grain over gradients
- **Layout & UI:** big negative space, centered type over light, content floats on dark; translucent dark cards with glowing border on hover; gradient CTA; animated mesh background
- **Assets:** Vanta.js, Granim.js, three.js, Haikei, fffuel, Lucide
- **Textures:** Hero Patterns topography (ink @ 0.06) · Transparent Textures stardust, dark-matter
- **Generators:** Paper Shaders MeshGradient (colors = primary, secondary, accent on bg); Waves / Warp (ribbon motion); Vanta.js, mesh-gradient, Granim.js, simplex-noise
- **Avoid:** hard edges, heavy black outlines, flat fills
- **Prompt:** `aurora borealis gradient, iridescent cyan violet green light ribbons, soft glow, dark navy background, translucent layers, flowing waves`

### 04. Ethereal — Dreamlike softness: blurred motion, haze and whispered contrast.
- **Colors:** bg `#E9EFEC` · surface `#A5C5BE` · ink `#1B2A29` · muted `#4F7F88` · primary `#30677E` · secondary `#C9796A` · accent `#E8D5C4` · line `#C8D6D2`
- **Type:** Cormorant / Karla (alt: Italiana)
- **Radius:** 4/12/24 px · **Border:** none, or 1px rgba(0,0,0,.08) · **Shadow:** 0 30px 60px -20px rgba(27,42,41,.25) (feathered)
- **Shapes:** soft ovals, veils, blurred silhouettes, light leaks · **Texture:** gaussian blur, motion blur, sheer overlays, fine grain
- **Layout & UI:** lots of air, type small and centered, image-led; low-contrast ghost buttons; frosted cards; slow fades (600ms+ ease-out)
- **Assets:** fffuel, Transparent Textures, Granim.js, Iconoir
- **Textures:** Hero Patterns endlessClouds (surface @ 0.5), overcast (muted @ 0.15) · Transparent Textures white-linen, subtle-white-feathers · Poly Haven rough_linen
- **Generators:** Paper Shaders StaticMeshGradient (pale teal/rust haze); GrainGradient; glfx.js, Granim.js
- **Avoid:** harsh contrast, thick strokes, crowded layouts
- **Prompt:** `ethereal dreamy poster, motion blur long exposure figure, pale teal haze, soft rust light, sheer overlays, minimal serif, low contrast, feathered shadows`

### 05. Filigree — Fine metalwork lines: lace-like ornament framing precious content.
- **Colors:** bg `#0F1013` · surface `#231F20` · ink `#F2EDE3` · muted `#767160` · primary `#C9A75C` · secondary `#1F3E7A` · accent `#D8D8D8` · line `#4A453B`
- **Type:** Cinzel Decorative / Cormorant Garamond (alt: Great Vibes (monograms))
- **Radius:** 0/2/6 px · **Border:** 0.75px hairlines; frames built from SVG ornament · **Shadow:** none — depth comes from line density
- **Shapes:** scrolls, tendrils, lace borders, monogram roundels, oval frames · **Texture:** foil (gold/silver), engraved hairlines, cotton paper
- **Layout & UI:** centered invitation layout inside an ornate frame; hairline outlined buttons; ornamental SVG dividers; foil gradient on headings
- **Assets:** Old Book Illustrations, The Met Open Access, Paper.js, Hero Patterns, Transparent Textures
- **Textures:** Hero Patterns formalInvitation (primary @ 0.35), flippedDiamonds (primary @ 0.2) · Transparent Textures black-paper, exclusive-paper · Poly Haven velour_velvet
- **Generators:** Paper Shaders LiquidMetal (gold/silver foil type and frames); Paper.js, potrace (JS)
- **Avoid:** thick strokes, chunky shapes, neon
- **Prompt:** `filigree ornamental frame, delicate lace linework, gold foil on black, engraved monogram, symmetrical scrolls, invitation`

### 06. Acanthus — Leaf ornament: classical foliage in stone, Morris-style vines and sage greens.
- **Colors:** bg `#F0EBE6` · surface `#FBF6F4` · ink `#2F2C2A` · muted `#776E62` · primary `#6E7F5E` · secondary `#BDC8B7` · accent `#B8954A` · line `#C4B6A1`
- **Type:** Marcellus / Libre Baskerville (alt: Cormorant SC)
- **Radius:** 2/4/8 px · **Border:** 1px solid #C4B6A1, carved inset double frames · **Shadow:** 0 1px 0 #fff inset, 0 2px 6px rgba(0,0,0,.08) (stone relief)
- **Shapes:** acanthus leaves, scrolling vines, rosettes, symmetric foliage borders · **Texture:** limestone, marble, linen, block-print wallpaper
- **Layout & UI:** symmetric framed panels, wallpaper repeat backgrounds; sage primary buttons; cards with leaf corner ornaments; repeating vine border
- **Assets:** The Met Open Access, Rijksmuseum Collection, Biodiversity Heritage Library (Flickr), Poly Haven, Hero Patterns
- **Textures:** Hero Patterns leaf (primary @ 0.25), autumn (primary @ 0.2) · Transparent Textures natural-paper, light-grey-floral-motif · Poly Haven plastered_stone_wall, marble_01
- **Generators:** Paper Shaders PaperTexture (block-print paper); Paper.js, potrace (JS)
- **Avoid:** neon, glossy plastic, glitch
- **Prompt:** `acanthus leaf ornament, William Morris foliage pattern, carved stone frame, symmetrical vines, sage green cream and gold`

### 07. Anthropomorphic — Objects and animals with personality: expressive characters carry the message.
- **Colors:** bg `#FFF8EC` · surface `#FFFFFF` · ink `#1E1E1E` · muted `#715A3F` · primary `#FED057` · secondary `#F49AC1` · accent `#2F6FED` · line `#1E1E1E`
- **Type:** Fredoka / Nunito (alt: Bricolage Grotesque)
- **Radius:** 10/20/32 px · **Border:** 2px solid ink · **Shadow:** 4px 4px 0 ink (sticker) or soft 0 8px 20px rgba(0,0,0,.12)
- **Shapes:** rounded blobs, googly eyes, limbs, speech bubbles · **Texture:** flat fills, paper grain, crayon/riso edges
- **Layout & UI:** character as hero, type wraps around it; buttons with tiny face/eye icons; empty states with a mascot; bouncy spring easing
- **Assets:** Open Peeps, DiceBear, Rive runtimes, lottie-web, Fluent Emoji, Phosphor Icons
- **Textures:** Hero Patterns eyes (ink @ 0.15), lips (secondary @ 0.4) · Transparent Textures cream-dust · pattern.css pattern-dots-md
- **Generators:** Paper Shaders Metaballs (blobby character bodies); blobshape, Rive, lottie-web, DiceBear
- **Avoid:** realistic photos, sterile corporate layouts
- **Prompt:** `anthropomorphic character poster, animal with human clothing, expressive eyes, rounded shapes, flat colors, playful bold type`

### 08. Pixel Art — Visible grid, limited palette: 8/16-bit nostalgia.
- **Colors:** bg `#0B0F2A` · surface `#1D2B53` · ink `#FFF1E8` · muted `#83769C` · primary `#29ADFF` · secondary `#FF004D` · accent `#FFEC27` · line `#000000`
- **Type:** Press Start 2P / VT323 (alt: Pixelify Sans, Silkscreen)
- **Radius:** 0/0/0 px · **Border:** 4px solid black stepped (pixel corners via box-shadow) · **Shadow:** 4px 4px 0 #000 (hard, integer offsets)
- **Shapes:** squares, stepped diagonals, sprites, hearts, coins · **Texture:** dithering, scanlines, image-rendering: pixelated
- **Layout & UI:** tile grid in multiples of 8px; HUD-like bars; use NES.css or 8bitcn components; snap all sizes to 4/8px; no anti-aliased gradients
- **Assets:** NES.css, 8bitcn/ui, Pixelarticons, DiceBear, Fontsource
- **Textures:** Hero Patterns pixelDots (primary @ 0.4), tinyCheckers (primary @ 0.25) · Transparent Textures cream-pixels, pixel-weave · pattern.css pattern-checks-sm, pattern-grid-sm
- **Generators:** Paper Shaders Dithering (8-bit sky gradients); ImageDithering (convert any photo to limited palette); pixelit, image-q, @thi.ng/pixel-dither, NES.css
- **Avoid:** smooth gradients, blur, thin lines, rounded corners
- **Prompt:** `16-bit pixel art poster, PICO-8 palette, visible pixel grid, dithering, chunky pixel font, retro game scene`

### 09. Conceptual Sketch — Pencil and ink thinking made visible: loose lines, annotations, paper.
- **Colors:** bg `#F7F0E6` · surface `#FFFFFF` · ink `#211D1C` · muted `#737C6F` · primary `#2E7D4F` · secondary `#E8E2D4` · accent `#E4572E` · line `#ADB7A5`
- **Type:** Caveat / Kalam (alt: Patrick Hand, Virgil (Excalidraw))
- **Radius:** 2/6/12 px · **Border:** 1.5px wobbly stroke (Rough.js) · **Shadow:** none; or offset pencil-hatch shadow
- **Shapes:** loose rectangles, arrows, circles, cross-hatching, margin notes · **Texture:** sketch paper, graph paper, graphite smudge
- **Layout & UI:** notebook layout, annotations pointing at things, single spot color; Wired Elements / Rough.js boxes for buttons & cards; Rough Notation highlights on key words
- **Assets:** Rough.js, Rough Notation, Wired Elements, Excalidraw, Open Doodles, Transparent Textures
- **Textures:** Hero Patterns graphPaper (line @ 0.6) · Transparent Textures lined-paper, notebook, light-sketch, scribble-light · pattern.css pattern-grid-md
- **Generators:** Paper Shaders PaperTexture (sketch paper); Rough.js, Rough Notation, Wired Elements
- **Avoid:** perfect vector shapes, glossy effects
- **Prompt:** `conceptual pencil sketch, loose ink lines, cross-hatching, annotations and arrows, cream sketch paper, single green spot color`

### 10. Luxury Typography — Type is the brand: high-contrast serifs, wide tracking, silence.
- **Colors:** bg `#0C0907` · surface `#18262F` · ink `#E9E4DC` · muted `#C7C2B7` · primary `#B08D57` · secondary `#2C3B2F` · accent `#866D55` · line `#453B31`
- **Type:** Bodoni Moda / Jost (alt: Italiana, Cormorant Garamond Italic)
- **Radius:** 0/0/2 px · **Border:** none or 0.5px hairline · **Shadow:** none
- **Shapes:** almost none: hairlines, monogram, fine rules · **Texture:** foil stamping, velvet, linen, dark photography
- **Layout & UI:** huge display line + tiny caption (0.3em tracking); asymmetric but quiet; text-only buttons with underline; uppercase 11–12px tracked labels; no icons where words work
- **Assets:** Fontsource, Velvetyne, Poly Haven, Lucide
- **Textures:** Hero Patterns formalInvitation (primary @ 0.12) · Transparent Textures fake-luxury, black-linen, low-contrast-linen · Poly Haven velour_velvet, rough_linen
- **Generators:** Paper Shaders LiquidMetal (foil-stamp headline); GrainGradient (deep backdrop); Splitting.js
- **Avoid:** drop shadows, icons everywhere, bright colors
- **Prompt:** `luxury typographic poster, high-contrast Didone serif, wide letter spacing, gold foil, monochrome dark palette, minimal composition`

### 11. Japandi — Japanese calm meets Scandinavian warmth: wood, linen, air.
- **Colors:** bg `#F6ECE2` · surface `#FEF7F1` · ink `#3B302A` · muted `#8F8476` · primary `#AF9679` · secondary `#BBB5A0` · accent `#9A3B2E` · line `#E4D5C5`
- **Type:** Shippori Mincho / Zen Kaku Gothic New (alt: DM Sans)
- **Radius:** 4/10/18 px · **Border:** 1px solid #E4D5C5 · **Shadow:** 0 1px 2px rgba(59,48,42,.06)
- **Shapes:** arches, circles, low organic stones, slatted wood, single branch · **Texture:** oak/ash wood, linen, washi paper, ceramic
- **Layout & UI:** asymmetric balance, big margins, 1–2 objects per frame; muted wood-tone buttons; quiet cards; small red hanko-style accent
- **Assets:** Lucide, Phosphor Icons, Poly Haven, Transparent Textures
- **Textures:** Hero Patterns bamboo (primary @ 0.2), current (secondary @ 0.25) · Transparent Textures washi, rice-paper, tileable-wood · Poly Haven oak_veneer_01, hinoki_planks, white_plaster_rough_01
- **Generators:** Paper Shaders PaperTexture (washi); blobshape
- **Avoid:** saturated colors, clutter, heavy shadows
- **Prompt:** `japandi minimalist poster, light oak wood, beige linen, ceramic vase, arch shape, calm uncluttered, clean sans-serif, muted earthy palette`

### 12. Memphis — 1980s Milan: squiggles, clashing primaries, confetti geometry.
- **Colors:** bg `#FFF4E0` · surface `#FFFFFF` · ink `#111111` · muted `#5A8270` · primary `#FF5CA8` · secondary `#00B5AD` · accent `#FFD400` · line `#111111`
- **Type:** Rubik Mono One / Rubik (alt: Bungee)
- **Radius:** 0/8/pill px · **Border:** 3px solid black · **Shadow:** 6px 6px 0 #111
- **Shapes:** squiggles, zig-zags, triangles, half circles, confetti dots, cylinders · **Texture:** terrazzo/black-dot patterns, stripes, grids
- **Layout & UI:** objects collide, rotated blocks, layered pattern panels; buttons with hard shadow and pattern fill on hover; cards with offset pattern back-plate
- **Assets:** Hero Patterns, Pattern Monster, css-doodle, Tabler Icons
- **Textures:** Hero Patterns randomShapes (primary @ 0.6), wiggle (ink @ 0.5), zigZag (secondary @ 0.5) · Transparent Textures sprinkles · pattern.css pattern-dots-md, pattern-zigzag-md, pattern-triangles-md · Poly Haven terrazzo_tiles
- **Generators:** Paper Shaders ColorPanels (layered colour planes); GeoPattern, pattern.css, css-doodle, Hero Patterns, canvas-confetti
- **Avoid:** muted palettes, symmetry, subtlety
- **Prompt:** `memphis design poster, squiggles, zig zags, confetti dots, clashing pink teal yellow, black outlines, geometric 3D shapes, 1980s`

### 13. Bohemian — Warm, layered, handmade: suns, leaves and earthy jewel tones.
- **Colors:** bg `#FAF3E7` · surface `#E8DBC9` · ink `#392E26` · muted `#94786A` · primary `#BE8D5B` · secondary `#94AF8B` · accent `#D9A23A` · line `#D2B293`
- **Type:** Shrikhand / Lora (alt: Fraunces)
- **Radius:** 6/16/pill px · **Border:** none or 1.5px terracotta · **Shadow:** 0 6px 18px rgba(57,46,38,.12)
- **Shapes:** organic leaves, sunbursts, arches, mandalas, rainbows · **Texture:** woven textile, macramé, kraft paper, riso grain
- **Layout & UI:** arched frames, centered sun motifs, loose collage; pill buttons in terracotta; arched image masks; hand-drawn leaf dividers
- **Assets:** Haikei, fffuel, Transparent Textures, Phosphor Icons
- **Textures:** Hero Patterns aztec (primary @ 0.3), moroccan (secondary @ 0.3), leaf (secondary @ 0.25) · Transparent Textures tapestry, rough-cloth, handmade-paper · Poly Haven clay_plaster, rough_linen
- **Generators:** Paper Shaders GrainGradient (warm sun glow); blobshape, poline
- **Avoid:** chrome, neon, cold greys
- **Prompt:** `bohemian boho poster, sunburst, organic leaf cutouts, terracotta sage mustard cream, groovy retro serif, woven texture, mandala`

### 14. Shabby Chic — Faded romance: whitewash, soft florals, worn edges.
- **Colors:** bg `#F5F1ED` · surface `#FFFFFF` · ink `#5E4B43` · muted `#8C7264` · primary `#EFCDB2` · secondary `#BFD3DF` · accent `#D99AA5` · line `#E8DFD8`
- **Type:** Playfair Display / Lora (alt: Dancing Script)
- **Radius:** 4/10/16 px · **Border:** 1px dashed or lace-edge SVG · **Shadow:** 0 4px 14px rgba(140,114,100,.15)
- **Shapes:** roses, peonies, lace edges, oval frames, ribbons · **Texture:** whitewashed wood, chipped paint, watercolor, toile
- **Layout & UI:** centered bouquets, oval/arched frames, soft vignettes; blush buttons with script labels; lace-edge cards; faded floral backgrounds at 30% opacity
- **Assets:** Biodiversity Heritage Library (Flickr), Old Book Illustrations, Rijksmuseum Collection, Transparent Textures, Poly Haven
- **Textures:** Hero Patterns polkaDots (accent @ 0.3), wallpaper (muted @ 0.15) · Transparent Textures light-grey-floral-motif, flower-trail, white-wall-3 · Poly Haven distressed_painted_planks, white_plaster_rough_01
- **Generators:** Paper Shaders PaperTexture (aged watercolor paper); potrace (JS)
- **Avoid:** neon, hard geometric shapes
- **Prompt:** `shabby chic vintage poster, watercolor peonies and roses, faded blush pink and powder blue, distressed whitewash, cursive script, lace`

### 15. Farmhouse / Cottagecore — Countryside nostalgia: gardens, gingham and storybook illustration.
- **Colors:** bg `#F3EAD3` · surface `#FFF9EC` · ink `#3A3E2F` · muted `#806745` · primary `#7C897A` · secondary `#C9784A` · accent `#E0BE89` · line `#B3B08F`
- **Type:** IM Fell English / Lora (alt: Homemade Apple)
- **Radius:** 4/8/14 px · **Border:** 1.5px solid #806745 · **Shadow:** 0 2px 0 rgba(58,62,47,.15)
- **Shapes:** gingham, wildflowers, cottages, picket fences, baskets · **Texture:** aged paper, wood grain, gingham fabric, embroidery
- **Layout & UI:** framed vignettes, storybook spreads; gingham-pattern headers; recipe-card style cards; hand-lettered labels
- **Assets:** Biodiversity Heritage Library (Flickr), Old Book Illustrations, NYPL Digital Collections, Poly Haven, Hero Patterns, Phosphor Icons
- **Textures:** Hero Patterns houndstooth (secondary @ 0.2), parkayFloor (muted @ 0.2) · Transparent Textures vichy, wood-pattern, my-little-plaid · pattern.css pattern-checks-md · Poly Haven wood_planks_grey, distressed_painted_planks, rough_linen
- **Generators:** Paper Shaders PaperTexture (storybook paper); potrace (JS)
- **Avoid:** tech gradients, glass, neon
- **Prompt:** `cottagecore farmhouse illustration, flower garden cottage, gingham, antique storybook, warm muted greens and creams, swash serif`

### 16. Victorian — Ornate Victorian print: decorative type, damask and gilded frames.
- **Colors:** bg `#F7ECD4` · surface `#E7D2B0` · ink `#2B1E17` · muted `#8D7059` · primary `#7B1E22` · secondary `#2F4A36` · accent `#B69273` · line `#594437`
- **Type:** Abril Fatface / Libre Caslon Text (alt: Rye, Ewert (playbill))
- **Radius:** 0/2/4 px · **Border:** double rules, ornamental corners · **Shadow:** none; engraved depth
- **Shapes:** cartouches, banners/ribbons, damask, medallions, florals · **Texture:** aged paper, letterpress, engravings, damask wallpaper
- **Layout & UI:** playbill stacking: many typefaces/sizes centered, ruled bands; letterpress-look buttons; ribbon banner headers; engraving illustrations
- **Assets:** Old Book Illustrations, NYPL Digital Collections, The Met Open Access, Wikimedia Commons, Transparent Textures
- **Textures:** Hero Patterns wallpaper (primary @ 0.3), churchOnSunday (primary @ 0.2), fancyRectangles (line @ 0.2) · Transparent Textures gray-floral, old-map, groovepaper · Poly Haven quatrefoil_jacquard_fabric, velour_velvet
- **Generators:** Paper Shaders PaperTexture (letterpress stock); Paper.js, potrace (JS)
- **Avoid:** flat minimal sans, pastel gradients
- **Prompt:** `victorian advertisement poster, ornate mixed serif typefaces, engraving illustration, damask, deep red and green on aged cream paper`

### 17. Art Deco — Jazz-age glamour: gold geometry, sunbursts and stepped symmetry.
- **Colors:** bg `#0C1724` · surface `#1E2A3C` · ink `#F7EBDD` · muted `#B7A88E` · primary `#C9A24A` · secondary `#1F5D57` · accent `#E6C37A` · line `#C9A24A`
- **Type:** Poiret One / Josefin Sans (alt: Limelight, Federo)
- **Radius:** 0/0/2 px · **Border:** 1–2px gold lines, nested stepped frames · **Shadow:** none
- **Shapes:** sunbursts, fans, chevrons, stepped ziggurats, arches, parallel lines · **Texture:** brass, lacquer, marble, gold foil
- **Layout & UI:** strict symmetry, vertical emphasis, framed center; gold-outline buttons; corner-step frames via clip-path; sunburst header backgrounds
- **Assets:** Hero Patterns, Pattern Monster, The Met Open Access, Poly Haven, Lucide
- **Textures:** Hero Patterns glamorous (primary @ 0.4), bankNote (primary @ 0.3), overlappingDiamonds (primary @ 0.3) · Transparent Textures gold-scale, diamond-upholstery · Poly Haven marble_01
- **Generators:** Paper Shaders LiquidMetal (brass/gold type); GodRays (spotlit marquee); Hero Patterns, GeoPattern
- **Avoid:** organic blobs, handwritten type
- **Prompt:** `art deco poster, gold geometric sunburst, stepped symmetry, navy and black with gold, fan motifs, 1920s geometric sans`

### 18. Art Nouveau — Whiplash curves and flowers: Mucha-style organic ornament.
- **Colors:** bg `#F7ECDB` · surface `#E3D3B4` · ink `#3F2A1A` · muted `#7E6A4A` · primary `#B86A3C` · secondary `#7D8B5E` · accent `#D9A066` · line `#735D40`
- **Type:** Federant / Cormorant Garamond (alt: Fondamento (fallback display))
- **Radius:** 8/20/40 px · **Border:** 2px brown outlines with curved inner frames · **Shadow:** none
- **Shapes:** whiplash curves, lilies, irises, halos, arched frames, flowing hair · **Texture:** stained glass, lithograph grain, parchment
- **Layout & UI:** figure inside an arched/circular halo frame, decorative border panels; arched cards; curved SVG dividers; outlined illustrations
- **Assets:** The Met Open Access, Art Institute of Chicago, Wikimedia Commons, Biodiversity Heritage Library (Flickr), Paper.js
- **Textures:** Hero Patterns leaf (line @ 0.3), corkScrew (primary @ 0.25) · Transparent Textures wild-flowers, flowers, natural-paper · Poly Haven rough_linen
- **Generators:** Paper Shaders PaperTexture (lithograph stock); Swirl (whiplash backgrounds); Paper.js, blobshape, potrace (JS)
- **Avoid:** hard geometry, neon, glitch
- **Prompt:** `art nouveau poster, Alphonse Mucha style, whiplash curves, floral halo frame, flowing hair, ochre sage cream, hand-lettered type`

### 19. Mystical Western — Desert tarot: cacti, moons and cowboy mysticism.
- **Colors:** bg `#1B2422` · surface `#263230` · ink `#F2DDC0` · muted `#9EA791` · primary `#B88453` · secondary `#2F5D5A` · accent `#E07A3F` · line `#846446`
- **Type:** Rye / Cormorant Garamond (alt: Smokum, Sancreek)
- **Radius:** 0/6/12 px · **Border:** 2px rust or gold borders; tarot card frames · **Shadow:** 0 10px 30px rgba(0,0,0,.35)
- **Shapes:** tarot frames, crescent moons, suns with rays, cacti, stars, eyes, snakes · **Texture:** leather, tooled metal, aged paper, star fields
- **Layout & UI:** tarot-card proportions (7:12), numbered headers, centered emblem; cards as tarot cards with numerals; star-speckle backgrounds; western display headings
- **Assets:** The Public Domain Review, game-icons.net, Wikimedia Commons, Poly Haven, Hero Patterns
- **Textures:** Hero Patterns fourPointStars (ink @ 0.35), aztec (primary @ 0.3), jupiter (accent @ 0.2) · Transparent Textures stardust, old-map, leather · Poly Haven brown_leather, sand_01
- **Generators:** Paper Shaders GrainGradient (desert dusk); GodRays (sun rays); tsParticles
- **Avoid:** clean corporate sans, cold blues
- **Prompt:** `mystical western tarot card, cowboy, cacti, crescent moon, sun rays, western serif font, rust teal and sand, leather texture`

### 20. Kitsch — Deliberate excess: loud prints, retro ads, saturated everything.
- **Colors:** bg `#FDF5EE` · surface `#F4C66D` · ink `#2A1420` · muted `#636269` · primary `#C5251E` · secondary `#2BA59A` · accent `#FF4FA3` · line `#4E1E2D`
- **Type:** Bungee / Rubik (alt: Bangers, Shrikhand, Luckiest Guy)
- **Radius:** 4/12/pill px · **Border:** 3px solid with contrasting outline (double stroke text) · **Shadow:** 6px 6px 0 #2A1420
- **Shapes:** starbursts, badges, ribbons, rays, cutout photos with outlines · **Texture:** glossy plastic, halftone, wallpaper prints, sparkle
- **Layout & UI:** everything at once: many typefaces, stickers, bursts; starburst 'SALE' badges; shiny gradient buttons; text with multi-layer text-shadow
- **Assets:** OpenMoji, Fluent Emoji, Hero Patterns, Wikimedia Commons, Smithsonian Open Access
- **Textures:** Hero Patterns iLikeFood (primary @ 0.35), bubbles (secondary @ 0.4), pianoMan (ink @ 0.25) · Transparent Textures retro-intro, psychedelic · pattern.css pattern-dots-lg, pattern-diagonal-stripes-md
- **Generators:** Paper Shaders HalftoneCmyk (print-ad photos); LiquidMetal (shiny plastic type); canvas-confetti, tsParticles
- **Avoid:** restraint, whitespace, monochrome
- **Prompt:** `kitsch retro advertisement, clashing prints, saturated red mustard teal, starburst badges, multiple loud fonts, glossy, deliberate excess`

### 21. Y2K — Millennium chrome: bubbly gradients, metallic type and early-web optimism.
- **Colors:** bg `#EFEFF5` · surface `#C7C5E3` · ink `#152641` · muted `#5E6A99` · primary `#8576C5` · secondary `#5BC0EB` · accent `#FF6EC7` · line `#B4A4DA`
- **Type:** Syne / Space Grotesk (alt: DotGothic16, Orbitron)
- **Radius:** 12/20/pill px · **Border:** 1px solid rgba(255,255,255,.6) + inner highlight · **Shadow:** inset 0 1px 0 #fff, 0 8px 24px rgba(21,38,65,.2)
- **Shapes:** pills, blobs, four-point sparkles, orbs, barcodes, wireframe grids · **Texture:** chrome, holographic foil, iridescent plastic
- **Layout & UI:** stickers & UI windows floating, centered tech-optimist hero; chrome pill buttons; holographic gradient borders; XP.css windows for nostalgia
- **Assets:** XP.css, three.js, fffuel, Phosphor Icons, Fluent Emoji
- **Textures:** Hero Patterns bubbles (primary @ 0.35), slantedStars (accent @ 0.4), circuitBoard (muted @ 0.2) · Transparent Textures shine-dotted, light-aluminum
- **Generators:** Paper Shaders LiquidMetal (chrome type and blobs); MeshGradient (holographic); three.js, ShaderGradient
- **Avoid:** earthy tones, serif type, flat matte
- **Prompt:** `Y2K aesthetic poster, chrome metallic type, holographic lilac gradient, sparkle stars, bubbly shapes, early 2000s tech, iridescent`

### 22. Bauhaus — Form follows function: primary colors, primitives, grid.
- **Colors:** bg `#F0E8DB` · surface `#FCF2E7` · ink `#12212F` · muted `#6B6B6B` · primary `#D4372C` · secondary `#2E5EAA` · accent `#F2B52A` · line `#12212F`
- **Type:** Jost / Jost (alt: Josefin Sans, Bebas Neue)
- **Radius:** 0/0/pill px · **Border:** none; color blocks define edges · **Shadow:** none
- **Shapes:** circle, square, triangle, half-circle, bars, checkerboard · **Texture:** flat ink, slight print grain
- **Layout & UI:** strict grid, diagonal compositions, type rotated 90°; square or circle-only components; primary-color states; no decoration
- **Assets:** css-doodle, Hero Patterns, Lucide, Art Institute of Chicago
- **Textures:** Hero Patterns circlesAndSquares (primary @ 0.35), squares (secondary @ 0.3) · Transparent Textures paper-1 · pattern.css pattern-checks-lg, pattern-triangles-lg
- **Generators:** Paper Shaders ColorPanels; GeoPattern, css-doodle
- **Avoid:** ornament, gradients, script fonts
- **Prompt:** `bauhaus poster, primary red blue yellow, circles squares triangles, strict grid, geometric sans-serif, cream background, minimal text`

### 23. Brutalism — Raw and unpolished: default UI, harsh edges, concrete.
- **Colors:** bg `#ECE9E6` · surface `#FFFFFF` · ink `#000000` · muted `#6B6A85` · primary `#F2708A` · secondary `#C8102E` · accent `#0000EE` · line `#000000`
- **Type:** Archivo Black / IBM Plex Mono (alt: Anton, Terminal Grotesque (Velvetyne))
- **Radius:** 0/0/0 px · **Border:** 2px solid black; visible table borders · **Shadow:** none
- **Shapes:** rectangles, raw grids, cropped letters, cranes/concrete photos · **Texture:** concrete, photocopy, halftone, overprint
- **Layout & UI:** default document flow, oversized cropped headings, visible structure; native-looking buttons, blue underlined links (#0000EE), monospace everywhere
- **Assets:** Pico CSS, Velvetyne, Wikimedia Commons, fffuel
- **Textures:** Hero Patterns steelBeams (ink @ 0.2), brickWall (ink @ 0.15) · Transparent Textures concrete-wall, grunge-wall, broken-noise · pattern.css pattern-grid-lg · Poly Haven concrete_wall_008, brick_wall_02
- **Generators:** Paper Shaders HalftoneDots (photocopy photos); Dithering; glfx.js, @thi.ng/pixel-dither
- **Avoid:** shadows, gradients, rounded corners, polish
- **Prompt:** `brutalist poster, concrete architecture photo, oversized cropped condensed type, monospace text, harsh grid, grayscale with pink overprint`

### 24. Cybercore — Hacker neon: glitch, code and electric chrome on black.
- **Colors:** bg `#01030B` · surface `#0A0F2A` · ink `#DCE6FF` · muted `#7F88BF` · primary `#3D5AFE` · secondary `#B14CFF` · accent `#00FF9C` · line `#272A53`
- **Type:** Orbitron / Share Tech Mono (alt: JetBrains Mono, Major Mono Display)
- **Radius:** 0/2/4 px · **Border:** 1px neon lines; clipped corners (augmented-ui) · **Shadow:** 0 0 12px currentColor (neon glow)
- **Shapes:** clipped polygons, chains, wireframes, HUD brackets, barcodes · **Texture:** scanlines, RGB split, noise, chrome
- **Layout & UI:** HUD panels, dense data, asymmetric blocks; augmented-ui clipped frames; Arwes animated borders; glitch on hover
- **Assets:** augmented-ui, Arwes, PowerGlitch, three.js, Tabler Icons
- **Textures:** Hero Patterns circuitBoard (primary @ 0.35), signal (accent @ 0.3), hexagons (primary @ 0.2) · Transparent Textures carbon-fibre, dark-matter, micro-carbon · pattern.css pattern-horizontal-lines-sm · Poly Haven rusty_metal_02
- **Generators:** Paper Shaders NeuroNoise (electric field); Voronoi (cellular tech); postprocessing, PowerGlitch, simplex-noise, three.js
- **Avoid:** warm earthy tones, serifs, soft shadows
- **Prompt:** `cybercore poster, neon blue and violet on black, glitch effects, chrome 3D chains, code patterns, HUD interface, scanlines`

### 25. Synthwave — Outrun 80s: neon grid horizons, chrome type, sunsets.
- **Colors:** bg `#0A041A` · surface `#1D1A3B` · ink `#F8E9FF` · muted `#AB8F88` · primary `#FF2E97` · secondary `#00E5FF` · accent `#FFB800` · line `#663355`
- **Type:** Monoton / Audiowide (alt: Righteous, Mr Dafoe (script))
- **Radius:** 0/6/12 px · **Border:** 2px neon magenta/cyan · **Shadow:** 0 0 20px #FF2E97AA
- **Shapes:** sun with horizontal slits, perspective grid, palm trees, mountains, triangles · **Texture:** VHS noise, scanlines, chrome, glow
- **Layout & UI:** horizon line at 60%, sun centered, title over sun; neon-outline buttons; chrome gradient headings; grid floor backgrounds
- **Assets:** three.js, Vanta.js, PowerGlitch, fffuel, Lucide
- **Textures:** Hero Patterns graphPaper (primary @ 0.45), fourPointStars (ink @ 0.3) · Transparent Textures stardust, dark-matter · pattern.css pattern-grid-lg
- **Generators:** Paper Shaders Waves (neon horizon lines); LiquidMetal (chrome logo); three.js, postprocessing, Vanta.js
- **Avoid:** flat pastels, organic textures
- **Prompt:** `synthwave outrun poster, neon pink cyan sunset, perspective grid horizon, chrome 3D type, palm trees, VHS texture, purple sky`

### 26. Vaporwave — Lo-fi internet surrealism: Greek busts, Windows 95, pastel glitch.
- **Colors:** bg `#B8E3F2` · surface `#D3D8DF` · ink `#1515A7` · muted `#5B4C7A` · primary `#FF71CE` · secondary `#01CDFE` · accent `#B967FF` · line `#05FFA1`
- **Type:** VT323 / Space Mono (alt: DotGothic16, Noto Sans JP)
- **Radius:** 0/0/0 px · **Border:** Win95 bevel: 2px outset · **Shadow:** inset -1px -1px #0a0a0a, inset 1px 1px #fff
- **Shapes:** busts, palm trees, dolphins, checkerboards, OS windows, cursors · **Texture:** VHS, JPEG artifacts, MS Paint, gradients
- **Layout & UI:** collage of floating windows and objects, Japanese katakana accents; 98.css windows and buttons; pastel gradient desktop background
- **Assets:** 98.css, The Met Open Access, Wikimedia Commons, PowerGlitch, Pixelarticons
- **Textures:** Hero Patterns tinyCheckers (primary @ 0.4), fourPointStars (accent @ 0.4) · Transparent Textures noise-lines · pattern.css pattern-checks-lg, pattern-horizontal-lines-sm · Poly Haven marble_01
- **Generators:** Paper Shaders Dithering; ImageDithering (busts & photos); 98.css, postprocessing, pixelit
- **Avoid:** realistic modern UI, earthy palette
- **Prompt:** `vaporwave aesthetic, pastel pink purple cyan, Greek marble bust with pixel sunglasses, Windows 95 windows, Japanese text, VHS glitch, checkerboard`

### 27. Pop Art — Comic-book punch: Ben-Day dots, bold outlines, primary color.
- **Colors:** bg `#FFF6D6` · surface `#FFFFFF` · ink `#09090B` · muted `#5B5B5B` · primary `#E4002B` · secondary `#0057B8` · accent `#FFD500` · line `#09090B`
- **Type:** Bangers / Rubik (alt: Luckiest Guy, Anton)
- **Radius:** 0/8/16 px · **Border:** 3–4px solid black · **Shadow:** 5px 5px 0 #09090B
- **Shapes:** speech bubbles, starbursts (POW!), panels, halftone gradients · **Texture:** Ben-Day dots, misregistered print
- **Layout & UI:** comic panels with gutters, diagonal energy; speech-bubble tooltips; halftone hero backgrounds; bold outlined cards
- **Assets:** Hero Patterns, Pattern Monster, OpenMoji, Art Institute of Chicago
- **Textures:** Hero Patterns polkaDots (primary @ 0.6), pixelDots (ink @ 0.35) · Transparent Textures worn-dots, subtle-dots · pattern.css pattern-dots-sm, pattern-dots-md
- **Generators:** Paper Shaders HalftoneDots (comic shading); HalftoneCmyk (misregistered print); glfx.js
- **Avoid:** subtle gradients, thin type, muted tones
- **Prompt:** `pop art comic poster, Ben-Day halftone dots, thick black outlines, primary red blue yellow, speech bubble, Roy Lichtenstein style`

### 28. Bento Box — Modular rounded tiles: one idea per cell, Apple-style product grids.
- **Colors:** bg `#F5F5F7` · surface `#FFFFFF` · ink `#1D1D1F` · muted `#6E6E73` · primary `#0071E3` · secondary `#303735` · accent `#7C5CFF` · line `#E5E5EA`
- **Type:** Inter / Inter (alt: Geist, Manrope)
- **Radius:** 12/20/32 px · **Border:** 1px solid #E5E5EA (or none) · **Shadow:** 0 1px 2px rgba(0,0,0,.04),0 8px 24px rgba(0,0,0,.06)
- **Shapes:** rounded rectangles of varied spans, icon chips, stat numbers · **Texture:** clean photo, subtle gradient, glass
- **Layout & UI:** CSS grid: 4–6 cols, tiles span 1×1, 2×1, 2×2; gap 12–16px; Magic UI BentoGrid; hover lifts 2px; micro-animations inside tiles
- **Assets:** Magic UI, shadcn/ui, Lucide, Phosphor Icons
- **Textures:** Hero Patterns plus (ink @ 0.06), graphPaper (ink @ 0.05) · Transparent Textures subtle-dots, noisy · pattern.css pattern-cross-dots-md
- **Generators:** Paper Shaders MeshGradient / StaticMeshGradient (hero tile); DotGrid (feature tile); Magic UI
- **Avoid:** dense text tiles, mismatched radii
- **Prompt:** `bento box grid UI, rounded modular cards, neutral palette, subtle shadows, product features, clean sans-serif, Apple style`

### 29. Graffiti — Street energy: spray paint, drips, wildstyle letters.
- **Colors:** bg `#2C3122` · surface `#54412C` · ink `#F7F3E9` · muted `#969178` · primary `#FF3EA5` · secondary `#A6E22E` · accent `#FF7A00` · line `#120F0C`
- **Type:** Permanent Marker / Rubik (alt: Rubik Spray Paint, Sedgwick Ave Display)
- **Radius:** 2/8/pill px · **Border:** thick spray outline (text-stroke) · **Shadow:** 0 0 18px rgba(255,62,165,.45) (overspray)
- **Shapes:** drips, arrows, crowns, tags, stars, stickers · **Texture:** concrete, brick, spray overspray, wheatpaste
- **Layout & UI:** big tag across photo, stickers layered, diagonal; buttons as sticker labels; drippy SVG underlines; marker-style headings
- **Assets:** fffuel, Poly Haven, ambientCG, OpenMoji
- **Textures:** Hero Patterns melt (primary @ 0.4), skulls (secondary @ 0.3) · Transparent Textures grunge-wall, brick-wall-dark, concrete-wall-3 · Poly Haven brick_wall_02, concrete_wall_008
- **Generators:** Paper Shaders GrainGradient (overspray); Rough.js
- **Avoid:** neat grids, corporate sans, pastel calm
- **Prompt:** `graffiti street poster, spray paint drips, wildstyle lettering, neon pink and lime, concrete wall texture, stickers`

### 30. Tenebrism — Caravaggio light: faces emerging from total black.
- **Colors:** bg `#000000` · surface `#0B0D0D` · ink `#F2EDE6` · muted `#91867E` · primary `#C8A26B` · secondary `#5A1A12` · accent `#E5D3B3` · line `#1C1616`
- **Type:** Cormorant Garamond / Inter (alt: Cinzel)
- **Radius:** 0/0/2 px · **Border:** none · **Shadow:** none — light defines form
- **Shapes:** spotlight cones, silhouettes, vignettes · **Texture:** oil paint, film grain, deep shadow
- **Layout & UI:** subject lit from one side, type small in darkness, extreme negative space; near-invisible UI; spotlight radial gradients behind focal elements
- **Assets:** The Met Open Access, Rijksmuseum Collection, SMK Open (Danish National Gallery), fffuel
- **Textures:** Hero Patterns texture (ink @ 0.05) · Transparent Textures dark-matter, black-felt, dark-wall · Poly Haven dark_wood
- **Generators:** Paper Shaders GodRays (single light source); StaticRadialGradient (spotlight); glfx.js
- **Avoid:** flat bright lighting, colorful UI chrome
- **Prompt:** `tenebrism chiaroscuro portrait, single dramatic spotlight, pure black background, Caravaggio lighting, oil paint texture, minimal serif title`

### 31. Gothic — Cathedrals and blackletter: dark romance and pointed arches.
- **Colors:** bg `#0B0B10` · surface `#162E44` · ink `#E6DCCB` · muted `#846A6C` · primary `#8B0000` · secondary `#4B2A5C` · accent `#E07AA0` · line `#4D3A3C`
- **Type:** UnifrakturMaguntia / EB Garamond (alt: Pirata One, Grenze Gotisch)
- **Radius:** 0/0/0 px · **Border:** 1px crimson/gold lines; pointed-arch frames · **Shadow:** 0 0 30px rgba(0,0,0,.8)
- **Shapes:** pointed arches, rose windows, spires, bats, thorns, crosses · **Texture:** stone, stained glass, candle smoke, aged vellum
- **Layout & UI:** vertical, symmetric, arch-topped frames; pointed-arch image masks; blackletter only for display; red drop caps
- **Assets:** Old Book Illustrations, The Met Open Access, game-icons.net, Poly Haven, Wikimedia Commons
- **Textures:** Hero Patterns skulls (muted @ 0.2), churchOnSunday (primary @ 0.35), moroccan (primary @ 0.25) · Transparent Textures black-scales, dark-leather, old-wall · Poly Haven castle_brick_01, velour_velvet
- **Generators:** Paper Shaders GodRays (cathedral light); Voronoi (stained-glass cells); d3-delaunay
- **Avoid:** bright pastels, rounded friendly UI
- **Prompt:** `gothic poster, blackletter typography, cathedral silhouette, pointed arches, stained glass, deep crimson purple and black`

### 32. Pointillism — Dots build the image: stippling and optical mixing.
- **Colors:** bg `#F6D9E8` · surface `#FFF8F2` · ink `#121011` · muted `#615A57` · primary `#CC9771` · secondary `#7A9CC6` · accent `#E86A92` · line `#CBBAC1`
- **Type:** Fraunces / Work Sans (alt: Space Grotesk)
- **Radius:** 4/12/pill px · **Border:** dotted borders (border-style:dotted) · **Shadow:** none
- **Shapes:** dots of varying density, stipple gradients, swirls · **Texture:** stipple, riso grain, impressionist dabs
- **Layout & UI:** subject rendered in dots on flat color, small editorial type; dot-pattern fills and gradients; dotted dividers; p5.js stippling for hero images
- **Assets:** p5.js, css-doodle, fffuel, Hero Patterns
- **Textures:** Hero Patterns pixelDots (ink @ 0.3), texture (accent @ 0.4) · Transparent Textures sprinkles, retina-dust, subtle-freckles · pattern.css pattern-dots-sm
- **Generators:** Paper Shaders HalftoneDots; DotGrid; p5.js, d3-delaunay, image-q
- **Avoid:** solid flat fills only, heavy outlines
- **Prompt:** `pointillism stipple illustration, dense dot clusters, optical color mixing, blush pink background, black dots, impressionist palette`

### 33. Mixed Media — Analog meets digital collage: cutouts, scribbles, paper and photo.
- **Colors:** bg `#F2EEE6` · surface `#FFFFFF` · ink `#252621` · muted `#6B7466` · primary `#FF5B1F` · secondary `#7A4CFF` · accent `#805A59` · line `#D8BBB3`
- **Type:** Instrument Serif / Inter (alt: Caveat (annotations))
- **Radius:** 0/4/8 px · **Border:** torn edges (mask), tape pieces · **Shadow:** 0 6px 14px rgba(0,0,0,.18) on cutouts
- **Shapes:** cutouts, torn paper, paint strokes, scribbles, arrows, tape · **Texture:** paper, cardboard, halftone photo, crayon
- **Layout & UI:** layered, overlapping, slightly rotated elements; rotated image cards with tape; marker scribble accents (Rough Notation)
- **Assets:** Rough Notation, fffuel, Transparent Textures, The Met Open Access, Smithsonian Open Access
- **Textures:** Hero Patterns stampCollection (ink @ 0.15), cutout (primary @ 0.3) · Transparent Textures cardboard, crisp-paper-ruffles, paper-fibers · Poly Haven rough_linen
- **Generators:** Paper Shaders PaperTexture; HalftoneDots (photo cutouts); Rough Notation
- **Avoid:** perfect alignment, uniform shapes
- **Prompt:** `mixed media collage poster, photo cutouts, torn paper, paint strokes, hand-drawn doodles, editorial serif, layered analog and digital`

### 34. Steampunk — Victorian machinery: copper, gears, goggles and airships.
- **Colors:** bg `#EAE2C5` · surface `#D0C9A9` · ink `#1E1612` · muted `#695345` · primary `#B87333` · secondary `#513836` · accent `#C9A24A` · line `#8B7862`
- **Type:** Rye / IM Fell English (alt: Smokum, Special Elite)
- **Radius:** 0/4/8 px · **Border:** riveted metal borders (dots along edges) · **Shadow:** inset 0 0 0 2px #513836, 0 4px 10px rgba(0,0,0,.4)
- **Shapes:** gears, cogs, pipes, gauges, rivets, goggles, airships, clocks · **Texture:** copper/brass, leather, sepia engraving, steam
- **Layout & UI:** ornate playbill + mechanical diagrams; brass gradient buttons with rivets; gauge-style progress; gear spinners
- **Assets:** game-icons.net, Old Book Illustrations, Poly Haven, NYPL Digital Collections, Wikimedia Commons
- **Textures:** Hero Patterns floatingCogs (secondary @ 0.3), steelBeams (secondary @ 0.2), rails (line @ 0.25) · Transparent Textures old-map, dark-leather, gun-metal · Poly Haven rusty_metal_02, brown_leather, dark_wood
- **Generators:** Paper Shaders LiquidMetal (brass/copper); PaperTexture (sepia); potrace (JS), Hero Patterns
- **Avoid:** neon, flat pastel UI
- **Prompt:** `steampunk poster, brass and copper gears, Victorian engraving, airship, goggles, sepia, riveted metal, leather texture`

### 35. Kawaii — Cute overload: pastel, rounded, blushing characters.
- **Colors:** bg `#FFF5D6` · surface `#FFFFFF` · ink `#5B3A44` · muted `#B28074` · primary `#FFB3C7` · secondary `#98DAED` · accent `#FFD36E` · line `#F7C9B6`
- **Type:** Mochiy Pop One / M PLUS Rounded 1c (alt: Gaegu, Fredoka)
- **Radius:** 12/20/pill px · **Border:** 2.5px solid #5B3A44 (brown, not black) · **Shadow:** 0 4px 0 #F7C9B6
- **Shapes:** rounded blobs, hearts, stars, clouds, faces with blush · **Texture:** sticker sheets, sparkles, soft gradients
- **Layout & UI:** busy sticker collage, bubbly headline, rounded info boxes; puffy pill buttons; emoji/character spot illustrations; bouncy animations
- **Assets:** Fluent Emoji, DiceBear, OpenMoji, lottie-web, Phosphor Icons
- **Textures:** Hero Patterns bubbles (secondary @ 0.5), kiwi (primary @ 0.4), polkaDots (primary @ 0.4) · Transparent Textures cream-dust, sprinkles · pattern.css pattern-dots-md, pattern-checks-md
- **Generators:** Paper Shaders Metaballs (squishy blobs); MeshGradient (pastel); canvas-confetti, tsParticles, blobshape
- **Avoid:** sharp corners, dark moody palettes
- **Prompt:** `kawaii cute poster, pastel pink blue yellow, chibi characters with blushing cheeks, rounded bubbly type, stickers, hearts and stars`

### 36. Coquette — Soft feminine: bows, pearls, blush pink and dainty serifs.
- **Colors:** bg `#FAF6F6` · surface `#FFFFFF` · ink `#613A3E` · muted `#A87C76` · primary `#F4B6C2` · secondary `#CED2DA` · accent `#D9415D` · line `#EBD9DA`
- **Type:** Playfair Display / Lora (alt: Pinyon Script, Bodoni Moda)
- **Radius:** 6/16/pill px · **Border:** 1px solid #EBD9DA, ribbon tabs · **Shadow:** 0 10px 30px rgba(217,65,93,.12)
- **Shapes:** bows, ribbons, hearts, pearls, lace, oval frames · **Texture:** satin, lace, pearls, glossy lips, film photos
- **Layout & UI:** editorial collage, cutout model, script overlaid; pink pill buttons; bow icon accents; italic serif headings
- **Assets:** Fluent Emoji, OpenMoji, Transparent Textures, Phosphor Icons
- **Textures:** Hero Patterns lips (primary @ 0.35), polkaDots (line @ 0.6), intersectingCircles (primary @ 0.25) · Transparent Textures white-linen, satin-weave, soft-wallpaper · pattern.css pattern-vertical-stripes-sm · Poly Haven waffle_pique_cotton, velour_velvet
- **Generators:** Paper Shaders MeshGradient (blush satin); LiquidMetal (pearl, use pale colours); 
- **Avoid:** harsh black, grunge, heavy geometric
- **Prompt:** `coquette aesthetic, baby pink, satin bows and ribbons, pearls, dainty italic serif, hearts, soft feminine editorial`

### 37. Surrealism — Dream logic: impossible scale, objects out of place.
- **Colors:** bg `#ECDED3` · surface `#FFFFFF` · ink `#281817` · muted `#636D71` · primary `#DF1134` · secondary `#81AACF` · accent `#E8B04B` · line `#A2AFBC`
- **Type:** DM Serif Display / DM Sans (alt: Instrument Serif)
- **Radius:** 0/8/16 px · **Border:** none · **Shadow:** realistic cast shadows on impossible objects
- **Shapes:** floating objects, melting forms, doors in skies, eyes, giant fruit · **Texture:** photographic collage, soft skies, clean studio lighting
- **Layout & UI:** one big impossible scene, minimal type; image-led layout; minimal UI; unexpected scale in hero imagery
- **Assets:** The Met Open Access, Art Institute of Chicago, Smithsonian Open Access, Wikimedia Commons
- **Textures:** Hero Patterns endlessClouds (secondary @ 0.35), eyes (ink @ 0.12) · Transparent Textures subtle-surface · Poly Haven sand_01
- **Generators:** Paper Shaders Warp / Swirl (melting backdrops); LensDistortion (bent reality); three.js
- **Avoid:** literal stock imagery, busy UI
- **Prompt:** `surrealist poster, impossible scale, floating giant object, dreamlike sky, photographic collage, Magritte style, minimal serif type`

### 38. Utilitarian — Function first: grid, mono type, labels, no decoration.
- **Colors:** bg `#F5F3EC` · surface `#FFFFFF` · ink `#1A1A1A` · muted `#6F6F6F` · primary `#FF4F00` · secondary `#F5E776` · accent `#1A1A1A` · line `#C4C3B4`
- **Type:** Inter Tight / IBM Plex Mono (alt: Space Mono, JetBrains Mono)
- **Radius:** 0/2/4 px · **Border:** 1px solid #1A1A1A · **Shadow:** none
- **Shapes:** rectangles, rules, crosshairs, numbers, arrows · **Texture:** flat print, technical drawing lines
- **Layout & UI:** strict 12-col grid, numbered sections, metadata labels; tables, labels, spec sheets; orange for one primary action only
- **Assets:** Pico CSS, Tabler Icons, Lucide, Iconoir
- **Textures:** Hero Patterns graphPaper (line @ 0.5), plus (ink @ 0.15) · Transparent Textures grid-me, tiny-grid · pattern.css pattern-grid-sm, pattern-cross-dots-sm
- **Generators:** Paper Shaders DotGrid; pattern.css
- **Avoid:** ornament, gradients, rounded playful UI
- **Prompt:** `utilitarian design poster, Swiss grid, monospace labels, technical specs, muted off-white with one orange accent block, no decoration`

### 39. Mid-Century Modern — Optimistic 1950s: boomerangs, organic geometry, warm retro color.
- **Colors:** bg `#FDFBF1` · surface `#FAF1D6` · ink `#020938` · muted `#5B6E93` · primary `#F07732` · secondary `#2E8B8B` · accent `#F2B630` · line `#6C3748`
- **Type:** Josefin Sans / Work Sans (alt: Righteous, Futura-like: Jost)
- **Radius:** 0/12/pill px · **Border:** none · **Shadow:** none
- **Shapes:** boomerangs, atomic starbursts, kidney shapes, half circles, abstract faces · **Texture:** flat screenprint, slight misregistration
- **Layout & UI:** abstract shapes interlock; type small and tidy; flat colored blocks; kidney-shape image masks; atomic star icons
- **Assets:** Haikei, Hero Patterns, css-doodle, Art Institute of Chicago, Lucide
- **Textures:** Hero Patterns happyIntersection (primary @ 0.35), volcanoLamp (secondary @ 0.3), groovy (accent @ 0.3) · Transparent Textures retro-intro, beige-paper · Poly Haven oak_veneer_01
- **Generators:** Paper Shaders ColorPanels; blobshape, GeoPattern
- **Avoid:** neon, chrome, grunge
- **Prompt:** `mid-century modern poster, boomerang and atomic shapes, mustard burnt orange teal navy on cream, abstract geometric face, clean sans`

### 40. Scrapbook — Personal and tactile: tape, polaroids, stickers, handwriting.
- **Colors:** bg `#EEEDEB` · surface `#FFFFFF` · ink `#2B2426` · muted `#6C7C86` · primary `#6CA0B3` · secondary `#E8B04B` · accent `#E8505B` · line `#C4A88B`
- **Type:** Gochi Hand / Patrick Hand (alt: Reenie Beanie, Special Elite)
- **Radius:** 0/4/8 px · **Border:** white polaroid borders · **Shadow:** 0 4px 10px rgba(0,0,0,.18)
- **Shapes:** polaroids, tape strips, stickers, paper clips, doodle stars · **Texture:** kraft & grid paper, torn edges, washi tape
- **Layout & UI:** rotated photos, overlapping notes, handwritten labels; polaroid image cards; tape-on-corner cards; sticker badges
- **Assets:** Rough Notation, OpenMoji, Fluent Emoji, Transparent Textures, Open Doodles
- **Textures:** Hero Patterns stampCollection (ink @ 0.2), graphPaper (secondary @ 0.4) · Transparent Textures lined-paper-2, cardboard, polaroid · pattern.css pattern-grid-md · Poly Haven rough_linen
- **Generators:** Paper Shaders PaperTexture (kraft); Rough Notation, canvas-confetti
- **Avoid:** perfect alignment, sterile minimalism
- **Prompt:** `scrapbook collage, polaroid photos, washi tape, stickers, handwritten notes, ransom note letters, kraft paper texture`

### 41. Neo Frutiger Aero — Glossy optimism: aqua skies, bubbles, grass and glass.
- **Colors:** bg `#DFF3FB` · surface `#FFFFFF` · ink `#0E3A4A` · muted `#4A818C` · primary `#2BA8E0` · secondary `#6CC24A` · accent `#FFFFFF` · line `#8CC8E1`
- **Type:** Nunito / PT Sans (alt: Signika (closest open Frutiger-style))
- **Radius:** 10/16/pill px · **Border:** 1px solid rgba(255,255,255,.7) · **Shadow:** inset 0 1px 0 #fff, 0 6px 16px rgba(14,58,74,.2)
- **Shapes:** bubbles, orbs, water drops, leaves, glossy pills · **Texture:** gloss highlights, water, sky, lens flare, Aero glass
- **Layout & UI:** nature + tech: sky gradient with floating glossy UI; 7.css Aero windows; glossy pill buttons with top highlight; bubble decorations
- **Assets:** 7.css, Fluent Emoji, Poly Haven, three.js, Phosphor Icons
- **Textures:** Hero Patterns bubbles (surface @ 0.6), endlessClouds (surface @ 0.5) · Transparent Textures white-wave · pattern.css pattern-vertical-stripes-sm
- **Generators:** Paper Shaders Water (caustics); Metaballs (glossy bubbles); three.js, 7.css
- **Avoid:** dark moody themes, flat matte
- **Prompt:** `Frutiger Aero aesthetic, aqua blue sky, glossy bubbles, green grass, translucent glass orbs, goldfish, clean humanist sans, 2000s optimism`

### 42. Dark Magic Academia — Candlelit spellbooks: black, gold and old libraries.
- **Colors:** bg `#0D0D0C` · surface `#1E140D` · ink `#E1D9C6` · muted `#95938A` · primary `#C9A24A` · secondary `#1C313A` · accent `#6B1D1D` · line `#443A2D`
- **Type:** Cinzel / Crimson Pro (alt: IM Fell English SC, UnifrakturCook)
- **Radius:** 0/2/4 px · **Border:** 1px gold rule frames · **Shadow:** 0 0 40px rgba(201,162,74,.12) (candle glow)
- **Shapes:** keys, candles, moons, astrolabes, books, sigils, crests · **Texture:** aged leather, parchment, etching, fog
- **Layout & UI:** book-cover symmetry, crest at top, framed title; gold-ruled cards; wax-seal badges; sigil icons from game-icons
- **Assets:** game-icons.net, The Public Domain Review, Old Book Illustrations, Poly Haven, The Met Open Access
- **Textures:** Hero Patterns churchOnSunday (primary @ 0.25), fourPointStars (primary @ 0.3) · Transparent Textures old-mathematics, dark-wood, black-paper · Poly Haven dark_wood, brown_leather
- **Generators:** Paper Shaders GodRays (candle/library light); SmokeRing / GemSmoke (spells); tsParticles
- **Avoid:** bright cheerful UI, rounded sans
- **Prompt:** `dark academia magic, candlelit gothic library, black and gold, antique etchings, spellbooks, serif calligraphy, castle silhouette, fog`

### 43. Light Academia — Sunlit study: cream linen, classical paintings and serifs.
- **Colors:** bg `#FAF6ED` · surface `#FFFFFF` · ink `#503A2D` · muted `#8F7E6D` · primary `#B08D57` · secondary `#9DB0C2` · accent `#C98E7A` · line `#E0DAD0`
- **Type:** Cormorant Garamond / EB Garamond (alt: Italiana)
- **Radius:** 0/4/pill px · **Border:** 1px solid #E0DAD0; arch frames · **Shadow:** 0 2px 8px rgba(80,58,45,.08)
- **Shapes:** arches, ovals, laurels, sparkle stars, books, busts · **Texture:** linen, cream paper, fresco, sunlight
- **Layout & UI:** centered arch with art, airy serif type, tiny captions; arched image masks; underlined serif links; cream cards
- **Assets:** The Met Open Access, Rijksmuseum Collection, SMK Open (Danish National Gallery), Transparent Textures, Iconoir
- **Textures:** Hero Patterns formalInvitation (primary @ 0.2), overlappingCircles (muted @ 0.12) · Transparent Textures textured-paper, white-linen, exclusive-paper · Poly Haven white_plaster_rough_01, marble_01
- **Generators:** Paper Shaders PaperTexture; GodRays (sunlit window); 
- **Avoid:** dark palettes, neon, heavy UI
- **Prompt:** `light academia aesthetic, creamy neutrals, Renaissance fresco in arch frame, elegant serif, linen texture, soft sunlight, classical`

### 44. Wabi Sabi — Beauty in imperfection: earth, texture, asymmetry.
- **Colors:** bg `#F5F3EF` · surface `#EDE6DC` · ink `#201D18` · muted `#8F7D65` · primary `#766445` · secondary `#BAAFA1` · accent `#A0522D` · line `#DED8CE`
- **Type:** Zen Old Mincho / Karla (alt: Tenor Sans)
- **Radius:** 6/18/32 px · **Border:** none or 1px #DED8CE · **Shadow:** 0 1px 2px rgba(0,0,0,.05)
- **Shapes:** irregular stones, cracks (kintsugi gold lines), raw edges · **Texture:** clay, plaster, sand, rice paper, natural light
- **Layout & UI:** asymmetric, few elements, irregular shapes; irregular border-radius on images; earthy muted buttons; kintsugi gold line accents
- **Assets:** Poly Haven, ambientCG, Haikei, Lucide
- **Textures:** Hero Patterns topography (primary @ 0.15), texture (muted @ 0.2) · Transparent Textures rice-paper-3, french-stucco, sandpaper · Poly Haven clay_plaster, sand_01, hinoki_planks
- **Generators:** Paper Shaders PaperTexture (rice paper); blobshape, simplex-noise
- **Avoid:** glossy, symmetric perfection, saturated color
- **Prompt:** `wabi sabi aesthetic, earthy tones, rough pottery texture, irregular stone shapes, asymmetric, natural light, minimal sans, kintsugi`

### 45. South West / Wild West — Frontier Americana: buttes, rodeos, slab serifs and sunset rust.
- **Colors:** bg `#F5F2E5` · surface `#DDC6A0` · ink `#261E26` · muted `#838C68` · primary `#C75B2B` · secondary `#2F4F6F` · accent `#CF9661` · line `#6C3D34`
- **Type:** Rye / Zilla Slab (alt: Sancreek, Alfa Slab One)
- **Radius:** 0/4/8 px · **Border:** 2px solid ink, rope-style borders · **Shadow:** 3px 3px 0 #6C3D34
- **Shapes:** mesas, cacti, stars, horseshoes, bandana paisley, rope, badges · **Texture:** denim, leather, wood, dusty paper
- **Layout & UI:** wanted-poster stacking, big slab heading, central illustration; badge/star icons; wood-grain headers; slab-serif buttons
- **Assets:** game-icons.net, NYPL Digital Collections, Poly Haven, Wikimedia Commons, Hero Patterns
- **Textures:** Hero Patterns aztec (primary @ 0.35), zigZag (secondary @ 0.3) · Transparent Textures dark-denim, leather, gray-sand · Poly Haven sand_01, red_sandstone_wall, denim_fabric, brown_leather
- **Generators:** Paper Shaders GrainGradient (dusty sunset); potrace (JS)
- **Avoid:** neon, glassmorphism, pastel
- **Prompt:** `wild west southwest poster, desert mesas at sunset, rodeo cowboy, slab western font, terracotta rust sand and denim blue`

### 46. Nautical — Maritime classic: navy, white, rope, anchors and stripes.
- **Colors:** bg `#F5EDDE` · surface `#FFFFFF` · ink `#14284B` · muted `#76677A` · primary `#1F3F7A` · secondary `#C8102E` · accent `#B8955A` · line `#AAC7C8`
- **Type:** Playfair Display / Libre Franklin (alt: Stardos Stencil, Saira Stencil One)
- **Radius:** 2/6/12 px · **Border:** 2px navy; rope-pattern borders · **Shadow:** 0 2px 0 #14284B
- **Shapes:** anchors, ropes, knots, ships, compasses, waves, stripes, signal flags · **Texture:** linen canvas, woodcut, brass
- **Layout & UI:** centered emblem, striped bands, maritime type; navy/white striped headers; compass/anchor icons; stencil labels
- **Assets:** game-icons.net, NYPL Digital Collections, Old Book Illustrations, Hero Patterns, Tabler Icons
- **Textures:** Hero Patterns anchorsAway (primary @ 0.3), current (primary @ 0.25), stripes (ink @ 0.15) · Transparent Textures rough-cloth-light, navy, white-wave · pattern.css pattern-horizontal-stripes-md · Poly Haven rough_linen, denim_fabric, wood_planks_grey
- **Generators:** Paper Shaders Water (sea surface); Waves; Hero Patterns
- **Avoid:** neon, kawaii pastel, glitch
- **Prompt:** `nautical poster, navy and white stripes, anchor rope and brass, vintage woodcut ship, lighthouse, serif and stencil fonts`

### 47. Rebus — Words and pictures swap places: inline images as type.
- **Colors:** bg `#F4EEEA` · surface `#FFFFFF` · ink `#1A1A1A` · muted `#72838A` · primary `#FF3B30` · secondary `#B3B0A8` · accent `#3A86FF` · line `#DBD1C5`
- **Type:** Instrument Sans / Inter (alt: Instrument Serif (mixed with sans))
- **Radius:** 0/6/12 px · **Border:** none · **Shadow:** none
- **Shapes:** inline image pills, pictograms, emoji-like icons · **Texture:** clean cutout photography
- **Layout & UI:** large sentence across the canvas with images set inline at cap height; inline <img> in headlines (height:0.8em; border-radius:.2em); icon-for-word substitutions
- **Assets:** OpenMoji, Fluent Emoji, Phosphor Icons, Smithsonian Open Access
- **Textures:** Hero Patterns plus (ink @ 0.06) · Transparent Textures white-paperboard
- **Generators:** —OpenMoji
- **Avoid:** decorative clutter, multiple fonts
- **Prompt:** `rebus typography poster, small photos replacing words inline in a big sans-serif sentence, visual puns, clean off-white layout`

### 48. Glassmorphism — Frosted layers: blur, translucency and soft color behind glass.
- **Colors:** bg `#0E1116` · surface `#FFFFFF1F` · ink `#FFFFFF` · muted `#C9CED6` · primary `#7C5CFF` · secondary `#00C2FF` · accent `#FF5C8A` · line `#FFFFFF33`
- **Type:** Plus Jakarta Sans / Inter (alt: Satoshi-like: Manrope)
- **Radius:** 12/20/28 px · **Border:** 1px solid rgba(255,255,255,.25) · **Shadow:** 0 8px 32px rgba(0,0,0,.25)
- **Shapes:** frosted panels, glass orbs, fluted glass stripes, soft blobs behind · **Texture:** backdrop blur, refraction, noise
- **Layout & UI:** vivid gradient or photo behind; glass cards float above; backdrop-filter cards; light borders; ensure 4.5:1 contrast for text on glass
- **Assets:** shadcn/ui, three.js, Haikei, fffuel, Lucide
- **Textures:** Hero Patterns overlappingHexagons (ink @ 0.08) · Transparent Textures translucent-fibres, white-diamond · pattern.css pattern-vertical-stripes-sm
- **Generators:** Paper Shaders FlutedGlass (ribbed glass over photos); LensDistortion; ShaderGradient, three.js
- **Avoid:** flat opaque cards, pure white backgrounds (nothing to blur)
- **Prompt:** `glassmorphism UI, frosted glass panels, background blur, semi-transparent, soft shadows, vivid gradient behind, fluted glass refraction`

### 49. Modular Typography — Letters from a system: geometric modules and type grids.
- **Colors:** bg `#F7F6F6` · surface `#DEE0E0` · ink `#1F1828` · muted `#646E8F` · primary `#2747FF` · secondary `#000000` · accent `#FF4F00` · line `#AFB6B9`
- **Type:** Major Mono Display / Space Grotesk (alt: Doto, Unbounded, Big Shoulders Display)
- **Radius:** 0/0/pill px · **Border:** 1px grid lines visible · **Shadow:** none
- **Shapes:** squares, quarter circles, dots as letter modules · **Texture:** flat, plotter lines, dot-matrix
- **Layout & UI:** visible baseline/column grid; type set as blocks; dot-matrix or variable-font display; grid overlays; numerals as heroes
- **Assets:** Velvetyne, Splitting.js, css-doodle, Fontsource
- **Textures:** Hero Patterns squares (ink @ 0.12), pixelDots (ink @ 0.2), xEquals (primary @ 0.25) · Transparent Textures tiny-grid · pattern.css pattern-grid-lg, pattern-dots-sm
- **Generators:** Paper Shaders DotGrid; Dithering; Splitting.js, @thi.ng/pixel-dither
- **Avoid:** decorative scripts, ornament
- **Prompt:** `modular typography poster, geometric letterforms built from squares and circles, visible typographic grid, monochrome with blue accent`

### 50. Neo-Brutalism — Brutalism made friendly: bold color, thick outlines, hard shadows.
- **Colors:** bg `#FFF4E0` · surface `#FFFFFF` · ink `#000000` · muted `#493B46` · primary `#FF6B9D` · secondary `#88AAEE` · accent `#FFDC58` · line `#000000`
- **Type:** Archivo Black / Space Grotesk (alt: Lexend Mega, Public Sans)
- **Radius:** 5/8/pill px · **Border:** 2–3px solid #000 · **Shadow:** 4px 4px 0 #000 (hover: translate 4px & remove)
- **Shapes:** rectangles, pills, stars, windows, stickers · **Texture:** flat color, grid paper backgrounds
- **Layout & UI:** chunky blocks, purposeful asymmetry, big type; neobrutalism.dev / RetroUI components; press-in hover; bright flat fills
- **Assets:** neobrutalism.dev, RetroUI, shadcn/ui, Lucide, Hero Patterns
- **Textures:** Hero Patterns graphPaper (ink @ 0.15), ticTacToe (ink @ 0.2), plus (primary @ 0.5) · Transparent Textures grid-me · pattern.css pattern-grid-md, pattern-checks-md
- **Generators:** Paper Shaders ColorPanels; pattern.css, neobrutalism.dev
- **Avoid:** soft blurry shadows, gradients, thin borders
- **Prompt:** `neo-brutalism UI, bold flat pastel colors, thick black outlines, hard offset shadows, large type, retro windows, stark playful layout`
