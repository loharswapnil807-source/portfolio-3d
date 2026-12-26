# perf-log.md — per-phase measurements

Reference machine: Intel i3 2nd gen · 4 GB · Linux Mint (owner).
Reference phone: iQOO Z11X (Android). Measurements taken in this
environment (headless Chrome, x86_64 container) are marked ENV;
owner-device values replace them as phases are reviewed.

Budgets (§7.1): HTML ≤28 KB gz · CSS ≤22 KB gz · JS ≤240 KB gz
(app ≤35 KB gz) · fonts ≤120 KB · initial ≤720 KB · LCP ≤2.5 s ·
CLS ≤0.05 · INP ≤200 ms.

## Phase 0 — 2026-12-26

| Asset | Raw | gzip (est.) | Cap | Verdict |
|---|---:|---:|---:|---|
| vendor three.module.min.js (0.176.0) | 336,327 B | ~88 KB | JS total 240 KB gz | PASS (with GSAP below) |
| vendor gsap ESM set (3.12.5, minified) | 115,486 B | ~33 KB | — | PASS |
| fonts (Archivo var + Plex 400/500) | 82,014 B | (woff2) | 120 KB | PASS |
| poster-field.webp | 55,842 B | — | 60 KB | PASS (provisional; real capture Phase 5) |
| og-1200x630.webp | 50,980 B | — | 120 KB | PASS (provisional) |
| grain.webp | 11,168 B | — | 24 KB (tiles) | PASS |
| screenshots (4 × 2, largest) | ≤71 KB each | — | 90 KB each / 450 KB total | PASS (286 KB total) |

JS total estimate: three ~88 + gsap ~33 + app (Phase 2–4, ≤35 gz) ≈ ≤156 KB gz — inside 240 KB cap, no renegotiation needed.

NOT TESTED (Phase 0): LCP/CLS/INP/fps/memory on i3 + phone; Lighthouse
accessibility score; JS-off readability visual check (done via DOM
dump in Phase 0 verification — see commit message).
Env: google-chrome headless screenshot + node v26 check.mjs.
