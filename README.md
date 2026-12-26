# Swapnil Lohar — Portfolio-3D

> **Builds proof, not noise.** A calm, near-black, phosphor-green terminal
> instrument: one oversized imperfect name, one capped Three.js point-field,
> an expanding numbered project index, and motion spent only on continuity.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://loharswapnil807-source.github.io/portfolio-3d/)
[![Three.js 0.176.0](https://img.shields.io/badge/Three.js-0.176.0-2b2b2b?logo=three.js&logoColor=white)](assets/vendor/three.module.min.js)
[![GSAP 3.12.5](https://img.shields.io/badge/GSAP-3.12.5-88ce02)](assets/vendor/gsap/index.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/loharswapnil807-source/portfolio-3d/actions/workflows/ci.yml/badge.svg)](https://github.com/loharswapnil807-source/portfolio-3d/actions/workflows/ci.yml)

<p align="center">
  <img src="assets/img/og-1200x630.webp" alt="Portfolio-3d hero composition: phosphor point-field behind monumental name type" width="900">
</p>

**[Explore the live site](https://loharswapnil807-source.github.io/portfolio-3d/)** ·
Sem 4 Computer Technology student at GP Solapur, building games, systems,
and open-source proof on a 2nd-gen i3 with 4GB RAM — the hardware is the
design brief, and reduced/static rendering tiers on weak devices are
correct behaviour, not failure.

## What it is

- **One hook:** a phosphor-green Three.js point-field behind/through the
  name that scatters from the pointer and morphs between section states
  (6,000 points Full tier, 3,000 Reduced, static poster otherwise).
- **One light:** `#3DFF7A` on `#050807`. Amber appears exactly three times
  page-wide. The cream research panel is the sole material exception.
- **Expanding numbered index** for five projects (Paper Fury, Continuum
  of Time, College Portal, JARVIS Command Bridge, Cake-Shop) — no card grid.
- **Working terminal** in Contact (real commands, button parity), plus a
  small controlled-absurdity catalogue with a stated fallback for each.
- **Content-complete without JavaScript and without WebGL.** Static
  responsive HTML first; 3D is enhancement. Reduced-motion is a designed
  rendering, not a broken one.
- **Honest copy (see `CONTENT.md`):** research is college-submitted, never
  described with banned wording; GSoC 2027 is a target with
  MariaDB/Zulip as potential target organisations; department strength is
  "more than 330 students", never 400.

## Stack (vendored, pinned, no build step)

| Component | Version | Source |
| --- | --- | --- |
| Three.js | 0.176.0 | `assets/vendor/three.module.min.js` (MIT) |
| GSAP core + plugins | 3.12.5 | `assets/vendor/gsap/` ESM set, minified (GreenSock standard licence) |
| ScrollTrigger, Observer, CSSPlugin | 3.12.5 | same directory |
| Archivo variable (wdth/wght) | subset | `assets/fonts/archivo-var.woff2` |
| IBM Plex Mono 400/500 | subset | `assets/fonts/plex-*.woff2` (SIL OFL 1.1) |

Plain HTML/CSS/JS ES modules with an import map. No CDN at runtime, no
framework, no bundler, no analytics/trackers, no backend.

## Run locally

ES modules require an HTTP server — opening `index.html` via `file://`
will not work.

```bash
python3 -m http.server 8000
# or: npx serve .
```

Then open `http://localhost:8000`. Force a field tier for testing with
`?field=full`, `?field=reduced`, or `?field=static`.

## Performance budgets (hard caps, `docs/perf-log.md`)

| Asset | Cap |
| --- | --- |
| HTML / CSS (gzip) | ≤ 28 KB / ≤ 22 KB |
| JS total (gzip, app ≤ 35 KB of it) | ≤ 240 KB (measured 262.5 KB with planet+mound+Matrix intro — waivers W1–W4 in `docs/perf-log.md`) |
| Fonts total | ≤ 120 KB |
| Poster / screenshots | ≤ 60 KB / ≤ 90 KB each |
| Initial transfer | ≤ 720 KB |
| LCP / CLS / INP | ≤ 2.5 s / ≤ 0.05 / ≤ 200 ms |

Run the checker before pushing: `node tools/check.mjs`
(links, budgets, banned honesty words, GLSL smoothstep direction,
amber-use count).

## Structure

```text
index.html            Content-complete page (all sections, no-JS readable)
404.html              Designed terminal-style error page
CONTENT.md            Single source of truth for every fact on the site
assets/css/main.css   Design system (tokens -> components -> print)
assets/js/            boot · motion · field · index-rows
assets/vendor/        Pinned Three.js + GSAP ESM builds
assets/img/           Poster, OG image, graded project screenshots
content/              Research files (AI bubble paper + slides)
documents/            Research files (Autodesk Maya paper + report)
docs/                 ARCHITECTURE.md · DESIGN.md · perf-log.md · notes/
tools/check.mjs       Pre-push checker (Node, zero dependencies)
```

Default branch: `3d-portfolio-branch`. GitHub Pages (legacy branch build)
serves the repository root; the CI workflow only runs `tools/check.mjs`.

## Accessibility notes

Semantic landmarks, one `h1`, disclosure-button project index operable by
keyboard (arrows + Esc), visible 2px phosphor focus rings, skip link,
`prefers-reduced-motion` → static designed rendering, forced-colors
support, ≥48px targets, ≥16px body/input text, true labels on every
frame readout (section, scroll %, IST clock, field tier).

## Credits

Three.js Authors (MIT). GSAP / GreenSock (standard licence,
<https://gsap.com/standard-license>). Fonts: Archivo and IBM Plex Mono
(SIL Open Font Licence 1.1). Research disclosure for entry R1 is preserved
in `CONTENT.md` and on the page wherever the file is linked.

## License

MIT for this project's own code — see [LICENSE](LICENSE). Third-party
components retain their licences above.

---

Built by [Swapnil Lohar](https://github.com/loharswapnil807-source)
