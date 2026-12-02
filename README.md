# Design Styles Library

Skill folder for Claude: 50 design styles with tokens, fonts, radii, shapes, open-source assets and the reference image for each.

## Install (Claude Code)

This repo is a Claude Code plugin marketplace with one plugin. You need read access to the private repo.

```bash
claude plugin marketplace add shourya0523/design-styles
claude plugin install design-styles@design-styles
```

To pull in later changes, run `claude plugin marketplace update design-styles`.

- `SKILL.md` — entry point (picker, index, compact catalog for all 50)
- `styles/` — one full spec per style
- `tokens/` — drop-in CSS variables per style + `all-tokens.json`
- `assets/references/` — reference images from the source article
- `assets/textures/hero-patterns/` — Hero Patterns recoloured per style with the `hero-patterns` npm package (CC BY 4.0, credit Steve Schoger)
- `assets/textures/transparent-textures/` — 89 overlays from transparenttextures.com
- `assets/textures/pattern-css/` — pattern.css stylesheet (MIT)
- `assets/textures/photo/` — 22 CC0 photo textures from Poly Haven; credits for all textures in `assets/textures/CREDITS.md`
- `generators/GENERATORS.md` — texture sources plus Paper Shaders and other generator libraries, by style
- `index.html` — visual gallery; open in a browser

Source: Himanshu Bhardwaj, "50 Design Styles Every Designer Should Know for Better Prompting", UX Planet. Reference images belong to their original creators and are kept here for personal reference only.
