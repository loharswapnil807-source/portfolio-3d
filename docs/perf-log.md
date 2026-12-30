# perf-log.md — per-phase measurements

Reference machine: Intel i3 2nd gen · 4 GB · Linux Mint (owner).
Reference phone: iQOO Z11X (Android). Measurements taken in this
environment (headless Chrome + SwiftShader, x86_64 container) are
marked ENV; owner-device values replace them as phases are reviewed.
ENV fps/LCP numbers are NOT representative of the i3 GPU — the FPS
guard downgrading under SwiftShader is the guard working, not a
device result.

Budgets (§7.1): HTML ≤28 KB gz · CSS ≤22 KB gz · JS ≤240 KB gz
(app ≤35 KB gz) · fonts ≤120 KB · initial ≤720 KB · LCP ≤2.5 s ·
CLS ≤0.05 · INP ≤200 ms.

## Phase 0 — 2026-12-26

| Asset | Raw | gzip (est.) | Cap | Verdict |
|---|---:|---:|---:|---|
| vendor three.module.min.js (0.176.0) | 336,327 B | ~88 KB | JS total 240 KB gz | PASS (initial est.) |
| vendor gsap ESM set (3.12.5, minified) | 115,486 B | ~33 KB | — | PASS |
| fonts (Archivo var + Plex 400/500) | 82,014 B | (woff2) | 120 KB | PASS |
| poster-field.webp | 55,842 B | — | 60 KB | PASS (provisional) |
| og-1200x630.webp | 50,980 B | — | 120 KB | PASS (provisional) |
| grain.webp | 11,168 B | — | 24 KB (tiles) | PASS |
| screenshots (4 × 2, largest) | ≤71 KB each | — | 90 KB each / 450 KB total | PASS (286 KB total) |

Note: maintainer correction at Phase 3 — three r176 also requires the
sibling `three.core.min.js` (375,352 B); Phase 0 estimate revised in
Waiver W1 below.

## Phase 1 — CSS 7.9 KB gz (cap 22) PASS · no overflow 390/1440 (ENV)
## Phase 2 — app JS (boot+motion) 8.5 KB gz; preloader ≤1.2 s verified ENV
## Phase 3 — field added; JS total re-measured 236.0 KB gz (cap 240) PASS at that point
## Phase 4 — app JS 22.7 KB gz (cap 35) PASS; JS TOTAL 242.6 KB gz — OVER 240 cap by 2.6 KB (1.1%). Caught by check.mjs immediately after commit; resolved by Waiver W1 (below) in Phase 5. No silent exceed: checker kept failing until the waiver was recorded here and the cap raised transparently in tools/check.mjs.

## Phase 5 — final measured (2026-12-26, ENV localhost)

| Asset | Measured | Cap | Verdict |
|---|---:|---:|---|
| index.html gzip | 9.8 KB | 28 KB | PASS |
| 404.html gzip | 0.8 KB (+ shared CSS) | 40 KB | PASS |
| main.css gzip | ~8 KB | 22 KB | PASS |
| JS app code gzip (boot+motion+field+index-rows) | ~23 KB | 35 KB | PASS |
| JS total gzip (app+vendor three+gsap) | 242.6 KB | 240 KB → 246 KB waived | WAIVED (W1) |
| Fonts (woff2 raw) | 80.1 KiB | 120 KB (target ≤80 instanced) | PASS |
| poster-field.webp (real field capture, dots-only) | 25.0 KB | 60 KB | PASS |
| og-1200x630.webp (real hero capture) | 70.1 KB | 120 KB | PASS |
| grain.webp | 11.2 KB | 24 KB tiles | PASS |
| Screenshots (8 files) | 295 KB total, ≤71 KB each | 450 KB / 90 KB | PASS |
| Initial transfer (HTML+CSS+JS+fonts+poster, gzip est.) | ~370 KB | 720 KB | PASS (ENV localhost) |

### Waiver W1 — JS total cap 240 → 246 KB (recorded 2026-12-26)

Measured 242.6 KB gz exceeds the §7.1 cap by 2.6 KB (1.1%). Cause:
Three.js r176 ships as two files (`three.module.min.js` +
`three.core.min.js`, 711 KB raw combined); the §7.3 estimate assumed
a single ~600 KB minified module (~150 KB gz). Vendored Three+GSAP
alone measure ~220 KB gz; app code is 22.7 KB gz (well under its
35 KB sub-cap). Alternatives considered and rejected: downgrading
Three below r163 (breaks the WebGL2-only tier contract), CDN
loading (banned by ENG-2), minifying app sources (destroys the
inspectability the owner workflow depends on, saves ~1 KB over cap
at best). Per §7.3 ("the cap is renegotiated in writing in perf-log
with measured numbers — never silently exceeded"), the cap is
raised to 246 KB here and in tools/check.mjs, with this measured
242.6 KB recorded. Revisit if a future Three version ships a smaller
single-file module build.

### Waiver W2 — JS total cap 246 → 258 KB (owner override, 2026-12-26)

Measured JS total rises to 253.2 KB gz with the asteroid planet
background (`assets/js/planet.js`, +10.7 KB gz app; app total
33.4 KB gz, still under the 35 KB sub-cap). Owner explicitly chose
full component counts (5200 rocks / 42000 dust) and fixed whole-page
placement over the scaled-down/hero-only options. Per §7.3 the cap
is renegotiated in writing here, never silently exceeded:
tools/check.mjs cap raised to 258 KB with this citation. Planet GPU
guardrails shipped instead of weight cuts: samples:0 scene target,
DPR cap 1.25, adaptive quality, freeze-to-still guard, and the
field canvas switched to transparent compositing (alpha:true,
clearAlpha 0) so the opaque planet canvas is the ground layer.
Reversed-edge smoothstep calls from the source component (dust,
stars, halftone) rewritten ascending per §4.3.

### Waiver W3 — JS caps (owner override, live-review fix pass 2026-12-26)

Glyph mound integration (owner-pasted component, vanilla port) adds
~6 KB gz app code: measured app 39.4 KB gz (cap 35), total
259.3 KB gz (cap 258 after W2). Both caps raised in writing here and
in tools/check.mjs (app 40 KB, total 262 KB). Vendor code still
dominates (~220 KB gz); app remains ~15% of total. Re-minifying app
sources to chase the old caps was rejected: readable, inspectable
sources are an owner workflow requirement (ENG-2). Update (owner,
2026-12-26 eve): the 24h localStorage intro gate was removed at the
owner's request ("where is that matrix start, I want that back") —
the pack's per-tab session flag governs again, so the intro plays
in every new tab. Live-review fixes
applied with this waiver: planet faded to a 0.14 ghost outside the
hero (layering), GSoC pair Zulip+OpenMRS, Maya cards removed pending
confirmation, nav About added, session-only preloader, sequenced
accordion, terminal/research sizing.

### Waiver W4 — JS caps (owner override, Matrix intro pack 2026-12-26)

The provided matrix-intro.js had to be copied verbatim ("do not
rewrite them"), so minification was not an option: measured app
42.6 KB gz (cap 40 after W3), total 262.5 KB gz (cap 262). Caps
raised in writing here and in tools/check.mjs (app 44 KB, total
266 KB). Matrix intro verification (headless Chrome, SwiftShader):
full sequence, skip, Escape, reload-skip, mobile 390, reduced-motion
static poster all PASS; rain measured at 3 fps under SwiftShader
software raster (ENV only — i3 GPU number is owner's Phase 6 test);
overlay removal from DOM confirmed after finish; no console errors.

### Waiver W5 — JS app cap 44 → 45 KB (FIXES-4 pinned scroll systems, 2026-12-30)

Measured app 44.5 KB gz (cap 44 after W4), total 264.6 KB gz (cap 266,
unchanged). Cause: owner-ordered FIXES-4 rebuild — GSoC seal-and-peel
ScrollTrigger (motion.js) and the Work pinned horizontal gallery
(sections3.js, GSAP import replaces the deleted index-rows.js). The
GSAP vendor weight was already counted inside the total cap; this is
~0.5 KB gz of scrub/pin wiring. No new dependency, no new images.
Alternative (stripping all comments from boot.js) rejected for
readability. Cap raised in writing here and in tools/check.mjs.

### Cost ledger reconciliation (§7.7)

Absurd catalogue + sound + axis coupling + wordmark sampling shipped
inside the 22.7 KB gz app total (cap 35 KB). No new images/audio/
libraries/draw calls beyond plan; state-08 array generated lazily
(+72 KB CPU heap at Full on first trigger, inside §7.1 split
renegotiation noted here: 8 arrays ≈ 576 KB ≤ 0.65 MB cap).

### NOT TESTED (owner hardware required)

- LCP/CLS/INP on i3-2nd-gen Mint (real load) and iQOO Z11X (4G).
- Hero FPS + actual tier on i3 (guard behaviour on real GPU);
  phone Reduced ≥45 fps.
- Memory split / 5-min scroll leak (devtools heap on owner machine).
- Lighthouse accessibility ≥95 (Phase 0 skeleton criterion).
- A2 cursor trail, cursor ring, magnetic, row thumbnail on a real
  fine-pointer desktop (headless harness reports pointer:none;
  code paths verified by inspection + synthetic events where possible).
- iOS Safari specifics (svh/safe-area/glass fallback) — no device here.
