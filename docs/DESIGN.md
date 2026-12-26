# DESIGN.md — token & rule extract (Revision 3)

Condensed from `docs/ARCHITECTURE.md`. If this file and the architecture
disagree, the architecture wins; deviations are recorded in commits.

## Identity (non-negotiable)

- Phosphor `#3DFF7A` on `#050807`. One light. Amber `#FFB000` max 3 uses
  page-wide: (1) GSoC status label, (2) College Portal IN PROGRESS label,
  (3) one word in contact headline. Red only for genuine errors.
- Cream paper panel (`#EDE6D6` / ink `#141414`) is the sole neutral
  material exception (research section).
- Banned (§12): gradient text, glowing blobs, rainbow gradients, bento,
  glass cards everywhere (nav + 1 preview max), skill bars/stars,
  marquee, bloom/post chains, fake terminal input/counters, hover-only
  info, `cursor:none`, smooth-scroll libraries, framework/build-step.

## Type

- Display: Archivo variable (wdth 62–125, wght 100–900), subsetted
  self-hosted (`assets/fonts/archivo-var.woff2`, 52.5 KB).
- Text: system stack (Inter dropped per §7.4 fallback — font budget;
  revisit only with measured headroom).
- Mono: IBM Plex Mono 400/500 self-hosted subsets (~15 KB each).
  **Mono-voice gate (§2.6):** Inconsolata stretch NOT adopted — 1/l/I/0
  legibility at 11px could not be verified on owner's screen in this
  environment; Plex Mono is the safe primary. Owner may revisit on his
  screen at Phase 6. No mono stretch ships.
- Scale ladder: 11 → 13 → 16 → 22 → 40 → 76 → 96 → 176 px (fluid clamp).
- Hero name rest: wght 850±40, wdth 108±6 per glyph (authored array in
  motion.js); arrives wght 300 / wdth 70 over 900ms expo-out.
- Glyph coverage note: neither self-hosted font contains `↗` or block
  elements `█▓▒░`. Arrows are inline SVG icons; scramble charset uses
  covered glyphs only (`01<>/\#=+*·—`).

## Layers (§2.7)

L0 ground · L1 point-field/poster (pointer-events none, always) ·
L2 grain/dither texture · L3 content · L4 occlusion outline type
(hero/work/GSoC only) · L5 frame+nav · L6 cursor ring/trail ·
L7 preloader/menu. Parallax travel <8% vh/section.

## Budgets (§7.1, hard caps)

HTML ≤28 KB gz · CSS ≤22 KB gz · JS ≤240 KB gz (app ≤35 KB gz) ·
fonts ≤120 KB (82 KB shipped) · poster ≤60 KB · screenshots ≤90 KB
each / ≤450 KB total · initial ≤720 KB · LCP ≤2.5 s · CLS ≤0.05 ·
INP ≤200 ms. Reduced/Static tier on weak hardware = PASS.

## Font subsetting (manual pipeline, §10.4)

```sh
pyftsubset Archivo-var.ttf --output-file=archivo-var.woff2 --flavor=woff2 \
  --unicodes="U+0020-007E,U+00A0,U+00A9,U+00B0,U+00B7,U+00D7,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+2190,U+2191,U+2192,U+2193,U+2212" \
  --layout-features="kern,liga,tnum,frac" --no-hinting --desubroutinize
# IBM Plex Mono 400/500: Google Fonts latin woff2 subsets, vendored as-is.
```

## Honesty (§9)

Research is college-submitted, never "published". GSoC orgs are
potential targets. Department strength "more than 330 students".
No invented metrics, levels, or emails. AI-assistance disclosure stays
wherever the R1 paper file is linked.
