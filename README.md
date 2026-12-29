# Swapnil Lohar — Immersive 3D Portfolio

> **C/C++ developer and 3D researcher. Building from first principles.**

[![Deploy portfolio to GitHub Pages](https://github.com/loharswapnil807-source/portfolio-3d/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/loharswapnil807-source/portfolio-3d/actions/workflows/deploy-pages.yml)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://loharswapnil807-source.github.io/portfolio-3d/)
[![Three.js](https://img.shields.io/badge/Three.js-0.176-2b2b2b?logo=three.js&logoColor=white)](package.json)
[![GSAP](https://img.shields.io/badge/Animation-GSAP-88ce02)](index.html)
[![Vite](https://img.shields.io/badge/Vite-Build-646cff?logo=vite&logoColor=white)](vite.config.js)

<p align="center">
  <img src="docs/readme/hero.jpg" alt="Silicon Journey 3D portfolio hero with chrome aperture" width="900">
</p>

<p align="center">
  <img src="docs/readme/stickman.jpg" alt="Paper Fury project preview" width="290">
  <img src="docs/readme/sweets.jpg" alt="Swapnil's Sweets project preview" width="290">
  <img src="docs/readme/bunk-tracker.jpg" alt="Bunk Tracker project preview" width="290">
</p>

<details>
<summary><b>Watch the real 3D scroll journey (GIF)</b></summary>

<p align="center">
  <img src="docs/readme/preview.gif" alt="Scroll-driven camera travel through the 3D silicon environment" width="900">
</p>

</details>

Developer and researcher portfolio focused on systems programming, web development, and 3D research. **[Open the live portfolio](https://loharswapnil807-source.github.io/portfolio-3d/)**.

## Highlights

- **Continuous 110-unit 3D environment** — an original chrome aperture opens into silicon banks, circuit traces, curved light paths, transition gates, and an exploded processor core.
- **Scroll-driven camera** — native scrolling drives the perspective camera through Hero, About, all five Work projects, Research, and Contact; reverse scrolling retraces the path. Desktop pointer movement adds restrained parallax.
- **100% local geometry** — meshes, reflections, and materials are generated with Three.js. No external models, texture downloads, video backgrounds, or copied reference-site assets.
- **Original content preserved** — HTML copy, project screenshots, two published Autodesk Maya papers, and `resume.html` remain part of the site.
- **Three themes + accessibility** — teal/graphite, violet, and warm-light palettes (saved locally); reduced motion renders a static composition; manual pause stops the render loop; WebGL context loss falls back to a usable static document; no-JavaScript navigation remains available.

## Local development

```bash
npm install
npm run dev
```

`npm run build` builds both the portfolio and `resume.html`; `npm run preview` serves the production build.

> **Note:** the default branch is `feature/immersive-3d-portfolio`, which is also the branch deployed by the GitHub Pages workflow.

## Silicon Journey design

The frontend takes its visual direction from the **8bit.ai** recording in [Vev's 3D website examples](https://www.vev.design/blog/3d-website-examples/): graphite surfaces, silver geometry, luminous data paths, restrained typography, and camera travel through a supercomputer-like environment.

Presentation uses larger editorial headings, open layouts, quiet rules, a project index, paired galleries, and a split contact section. Images enter with a restrained 94% → 100% scale; all six previews retain Escape-to-close and focus restoration. The cursor treatment is a single fine outline.

## Scene architecture

- `src/scene.js` — renderer, lighting, environment map, measured section anchors, camera, one render loop, media queries, visibility/BFCache handling, and disposal.
- `src/postfx.js` — HDR bloom chain (render → UnrealBloom → tone map → vignette/grain finish) through `EffectComposer`. Compact devices get a runtime frame-time probe that drops back to direct rendering if the device cannot keep up.
- `src/atmosphere.js` — pure, test-driven fog and light-energy curves keyed to the five sections.
- `src/journey.js` — deterministic camera stops and section-progress interpolation. Separate framing keeps the mobile aperture above the copy.
- `src/silicon-world.js` — reusable procedural meshes, instanced silicon banks, stream shaders, particles, palette changes, and owned-resource cleanup. Gate rings flare as the camera approaches, floor traces carry traveling data packets, port LEDs breathe, and the processor core responds near Research.
- `src/interactions.js` — screenshot previews, image arrivals, and cursor/card interaction.
- `main.js`, `style.css`, `index.html` — entry point, design tokens, and semantic content.

DPR is capped at 2 desktop / 1.5 mobile. Mobile reduces particles from 1,100 to 440 and omits the wider stream halos. The previous fluid/ribbon modules and their unit checks remain in the repository as historical code; they are not imported by the active scene or included in its bundle.

## Tests and deployment

```bash
npm test       # node --test tests/*.test.js
npm run build
```

See [tests/README.md](tests/README.md) for the production-browser smoke suite and [NOTES.md](NOTES.md) for verification notes and remaining content/device gaps.

`.github/workflows/deploy-pages.yml` runs `npm ci`, `npm test`, `npm run build`, and publishes `dist/` to GitHub Pages on pushes to `feature/immersive-3d-portfolio`. The root browser import map also supports static serving without a Vite build.

## Project structure

```text
index.html, main.js, style.css   Entry, content, and design system
src/                             Three.js scene, post-processing, interactions
assets/                          Project screenshots, fonts, social preview
public/                          Static assets copied into the build
documents/                       Autodesk Maya research paper (PDF/DOCX)
resume.html                      Standalone résumé page
tests/                           Unit tests and browser smoke suite
docs/readme/                     README screenshots and real capture GIF
```

## License

Released under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE).

---

Built by [Swapnil Lohar](https://github.com/loharswapnil807-source) · [More projects](https://github.com/loharswapnil807-source?tab=repositories)
