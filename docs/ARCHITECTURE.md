# Portfolio-3D Rebuild — Architecture & Minute-Detail Specification

**Owner:** Swapnil Lohar, Solapur, Maharashtra, India
**Repo:** `portfolio-3d` (Three.js + GSAP, plain HTML/CSS/JS, GitHub Pages)
**Status:** Build specification, **Revision 3 — 10/10** (2026-12-26, effort MAX / ULTRACODE). Revision 2 (external review 8/10 → engineering fixes, content contract §9.0, execution contract §13) is preserved in full: shader fix, morph controller, tier detection, memory budgets, pointer/layering contracts, honesty rules. Revision 3 pushes the ceiling the owner named — *most premium, exponential typography, layered, very absurd, generating hook* — via §1.7 (all-647 reel mining), §2.6 (exponential typography), §2.7 (layer/depth architecture), §3.11 (hook engineering, first 3 seconds), §3.12 (404, easter eggs, idle), §4.8 (particle wordmark state), §5.8 (premium micro-interaction inventory + synthesized sound), §5.9 (controlled-absurdity catalogue), §7.7 (premium cost ledger), and phase/acceptance upgrades in §11. The paste-ready build prompt is `MASTER-PROMPT.md` beside this file. Every premium/absurd feature carries a cost in KB/ms and a fallback; nothing may break the i3/4GB budget.
**Evidence base:** all 91 reels in the "Design & UI/UX" collection, plus (Revision 2, §1.6) the 44 Coding & Dev, 155 AI Tools & Agents, and 78 Tech/Gadgets/Cybersecurity reels — 277 further items, 368 total across the four collections — analysed the same way, all from the 2026-12-24 Instagram saved-post sort (647 of 708 saved posts returned by the API; 61 unavailable items were never inspected and are not claimed here), analysed from their media-understanding narratives and transcripts, plus the Paper Fury logo brief and the confirmed phosphor-green identity.
**Hardware truth:** Intel i3 2nd generation, 4 GB DDR3 RAM, 128 GB SATA SSD, Linux Mint. Phone: Android (iQOO Z11X) plus iOS Safari visitors. If it does not run smoothly on that machine, it does not ship. This is not a constraint to apologise for; it is the design brief.

---

## 0. The one-sentence architecture

A calm, near-black, phosphor-green terminal instrument: one oversized imperfect name, one capped Three.js point-field that behaves like a single light source, an expanding numbered project index instead of a card grid, monospace micrographics carrying real data at the edges, and motion spent only on continuity — everything else still, exact, and fast.

If a proposed feature cannot be described as serving that sentence, it is cut. That rule is the whole anti-slop system.

### 0.1 Non-negotiables

1. **One hook.** The phosphor point-field scattering from the pointer behind/through the name. Nothing else competes for "wow."
2. **One light.** Phosphor green is the only light source in the visual system — in CSS, in Three.js, in image grading.
3. **One accent beyond green.** Amber, used at most three times on the entire page (see §2.1). Red appears only for genuine error states.
4. **Content never gated by WebGL.** Disable JavaScript, disable WebGL, block fonts, throttle to 3G: the page still reads as an intentional document with every project, status, and contact route present.
5. **Honesty in copy.** Research is college-submitted, never "published." Project status labels are exact. Numbers are defensible (department strength "more than 330," never 400).
6. **Performance is a feature with a budget** (§7), tested on the actual i3/4 GB machine and an actual phone, not on a benchmark site alone.
7. **No build step by default.** Plain files, ES modules only, libraries vendored and pinned (§5.2, §7.3 — no CDN, no mixing script-tag and module formats). A build step may be added later only if it pays for itself in measured bytes or correctness (§10.6).
8. **Executable, not aspirational.** Every behaviour in this document has a named owner, a fallback, and a test (§11, §13). If a spec sentence cannot be turned into a PASS/FAIL/NOT TESTED check on his actual machine and phone, it is rewritten until it can.

### 0.2 What this document is

Section 1 is evidence (design DNA §1.1–1.5, engineering DNA §1.6). Sections 2–9 are the specification, with exact numbers. Section 10 is repo structure. Section 11 is build order with acceptance criteria. Section 12 is the banned list. Section 13 is the execution contract handed to the coding agent. Where a choice is open, a primary recommendation is given with one alternative and its trade-off. A coding agent should be able to build from this document without inventing design decisions; where it must invent, it should choose the calmer, cheaper option and note it in the commit message.

---

## 1. Design DNA — evidence from the 91 saved design reels

### 1.1 Method and honesty about the data

- Corpus: 91 items classified "Design & UI/UX" out of 647 classified saved posts. 63 high-confidence, 28 low-confidence classifications. Low-confidence items are mostly design-adjacent (AI-tool roundups, library promotions); they are counted, but flagged where they distort a conclusion.
- Every item had a media-understanding narrative; 82/91 had transcripts. Analysis used narratives + transcripts + on-screen text, paraphrased. No captions are quoted verbatim in this document.
- 62 distinct creators. Concentration is high: **@charles.unemployed 12/91 (13.2%)**, @kopp 4/91, @innfinitytips 3/91, @bendoescareer 3/91, @thedzianis 3/91, then nine creators at 2/91 each, and the remaining 48 creators at 1/91 each. One creator supplying one in eight saves means his system — micrographics, ethereal poster craft, anti-slop iteration, glass treatments, gradient systems — is not a passing interest; it is the centre of gravity of the collection.
- Duplication exists and is discounted: at least two pairs of reels are near-duplicates of each other (two micro-transition catalogues; two identical animation-library roundups), and one exploded-product scroll recipe was saved three times from three creators. Repeated saves signal strong interest in the *idea*; they are not independent evidence the technique is good.
- Format: roughly 65/91 show screen recordings or UI demos, ~19/91 are talking-head presenters, ~15/91 showcase posters/artwork (categories overlap). At least 37/91 use a tutorial / rules / numbered-list format. He saves *systems and rules*, not just pretty outcomes. The portfolio should therefore expose its own system (tokens, indices, status readouts) rather than hide it.
- Keyword-frequency counts below were computed programmatically over all 91 narrative+transcript texts; slice-level qualitative counts come from reading every narrative. Where the two disagree, the qualitative count is trusted and the keyword count is reported as a floor.

### 1.2 Headline frequencies

| Signal | Count | Reading |
|---|---:|---|
| Motion / animation / easing mentioned | 68/91 (75%) | Motion is the dominant saved topic. Not decoration — behaviour. |
| UI components / cards / buttons / interface | 48/91 (53%) | Component-level craft, states, precision. |
| Tutorial / breakdown / rules format | 37/91 (41%) | He collects transferable rules. |
| Mobile / responsive mentioned | 31/91 (34%) | Phone behaviour is part of design quality, not an afterthought. |
| Scroll-driven behaviour | 28/91 (31%) | Scroll as camera/input is a core interest. |
| Typography / font / headline treatment | 26/91 (29%) | Type is a primary visual system. |
| Image masking / overflow / cropping / bleed | 26/91 (29%) | Subjects breaking frames, type behind subjects, tight crops. |
| Grid / layout / composition / spacing | 22/91 (24%) | Layout systems, alignment, negative space. |
| Hover / cursor interaction | 22/91 (24%) | Cursor as a physical force. |
| Red mentioned | 21/91 (23%) | The classic single accent of poster/constructivist work. |
| Dither / pixel / retro-digital / print degradation | 20/91 (22%) | Directly matches the chosen 1-bit dither logo. |
| 3D / depth / spatial / parallax | 20/91 (22%) | Spatial metaphors and depth, not necessarily heavy meshes. |
| Anti-AI-slop / craft / handmade / imperfection | 19/91 (21%) keyword floor; qualitatively higher | The organising anxiety of the collection. |
| Premium / expensive / polished feel | 19/91 (21%) | "Expensive" is a named target, achieved by precision. |
| Lighting / shadow / single light | 17/91 (19%) | One virtual light governing depth. |
| Gradient / ethereal glow | 16/91 (18%) | Ethereal colour as environment, used with restraint. |
| Hero-section focus | 16/91 (18%) | First screen carries disproportionate weight. |
| Branding / logo / identity | 15/91 (16%) | Identity systems, one-hook marks. |
| Green / phosphor / terminal | 12/91 (13%) | Present before the logo choice; the logo ratified it. |
| Poster design | 11/91 (12%) | Poster archetypes as layout taxonomy. |
| Precision / engineering / monospace / HUD | 11/91 (12%) keyword floor | Micrographics' parent system. |
| Minimalism / restraint / clean | 11/91 (12%) | Calm ground, few elements. |
| GSAP / Three.js / WebGL named | 10/91 (11%) | Tools named less than behaviours; behaviour first. |
| Before/after or redesign | 10/91 (11%) | Cheap-vs-expensive comparisons. |
| Grain / noise / physical texture | 9/91 (10%) keyword floor | Texture over flat fill. |
| Dark background / black ground | 8/91 (9%) keyword floor | Undercounted; many narratives assume dark UI without naming it. |
| Colour theory / palette systems | 8/91 (9%) | Derived palettes, restraint systems. |
| Brutalism / raw | 8/91 (9%) | Rawness as controlled imperfection. |
| Portfolio / personal site | 7/91 (8%) | Direct portfolio references are a minority — principles transfer, templates do not. |
| Preloader / loading | 7/91 (8%) | Loading as identity moment. |
| Glassmorphism / frosted blur | 6/91 (7%) | Present, but a minority taste; readability caveats recur. |
| Micrographics / tiny technical labels (explicit term) | 4/91 (4%) keyword floor | The *term* is rare; the *practice* (coordinates, barcodes, data ornaments, mono metadata) appears across poster and precision reels well beyond 4. |
| Bento grid | 1/91 (1%) | Effectively absent. Bento is not his language. |
| Marquee / ticker | 0/91 | Absent. Do not add one on autopilot. |
| Accessibility / contrast (explicit) | 1/91 (1%) | A gap in the saves, not permission to skip it (§8). |

Colour mentions across narratives: black 33/91, white 26/91, red 21/91, blue 17/91, green 11/91, orange 8/91, grey/gray 8/91, yellow 4/91, purple 4/91, pink 4/91, lime 3/91, brown 3/91, teal 2/91, magenta 2/91, cream/beige/gold/silver/cyan 0/91 as words. Reading: a black/white foundation, one saturated accent (red in poster work; green in terminal work), everything else incidental. No reel in the corpus demonstrates a multi-hue rainbow gradient system as a serious identity; the one explicit anti-slop scoring reel flags gradient text plus a glowing blob as an AI-made tell.

Tool mentions: CSS 9/91, React 8/91, Rive 7/91, WebGL 6/91, Figma 4/91, GSAP 2/91, Tailwind 2/91, Webflow 2/91, Blender 1/91, Framer 1/91, Lottie 1/91, Three.js 0/91 by name. Reading: he saves *effects and behaviours*, then implements in his own stack. Library-roundup reels (at least 7 in the last third alone, with the same three libraries promoted repeatedly) are promotion density, not evidence. This architecture therefore specifies behaviours and budgets, and treats every library as replaceable.

Co-occurrence worth noting: motion+scroll 20/91; hover+motion 13/91; typography+motion 13/91; dark+green 11/91; 3D+scroll 9/91. The centre of the collection is *scroll- and cursor-driven motion over type and spatial fields* — exactly what a GSAP + Three.js portfolio can do cheaply if the 3D is points and lines rather than meshes and fluids.

### 1.3 The twelve DNA rules (evidence → decision)

**DNA-1. One hook, calm everything else.** Named-effect catalogues dominate the saves (10/31 in slice 1; list/catalogue format 21/31 in slice 2), but catalogues are menus, not recipes. The anti-slop reels converge on: pick one memorable physical metaphor per hero/section, keep the ground composed. *Decision:* one signature interaction (phosphor point-field scatter), one poster archetype per section (§3), no stacking of liquid distortion + glass + spiral gallery + scroll video.

**DNA-2. Anti-slop is a system, not a vibe.** At least 10/31 reels in slice 2 use explicit anti-slop framing; 6/29 in slice 3 prescribe anti-slop via reference systems, token files (DESIGN.md extraction saved three times), and audit skills — never via blank prompting. *Decision:* this document is that token/rule file; §12 is the banned list; deviations need a reason recorded in the commit.

**DNA-3. Precision is what reads as expensive.** Two dense optical-polish checklists together contain 35 specific corrections (nested radius subtraction, alpha borders, optical alignment, tabular numbers, tinted greys, focus rings, small-text legibility, eased gradients). Perceived-speed UX (skeletons, progress narration, optimistic updates, sub-400 ms response, immediate press feedback) recurs across slices. *Decision:* §2 and §5 encode these corrections as tokens and state rules; "premium" is achieved by alignment and feedback, not by adding effects.

**DNA-4. Type is architecture; micrographics are the instrumentation.** Giant display type contrasted with tiny mono metadata (coordinates, barcodes, colophons, edition numbers, registration marks) is the signature scale contrast (poster reels across all slices; neo-Swiss system; sports micrographics). Headlines sit behind/around subjects; type becomes navigation (wordmark assembling then settling into the header). *Decision:* one oversized imperfect display treatment per section; mono micro-labels carry *real* data (index, year, stack, status), never lorem-ipsum ornament.

**DNA-5. One virtual light, derived colour.** A single light source governing depth/shadow/colour through one token; palettes derived mathematically (hue rotation, desaturation, brightness scaling) rather than picked swatch by swatch; same-hue shade discipline; alpha borders inheriting surrounding colour; OKLCH for gradients without muddy midpoints. *Decision:* §2.1 derives the whole palette from one phosphor hue; shadows and glows are green-tinted, never neutral grey or rainbow.

**DNA-6. Texture and print degradation over flat fill and gradient washes.** Paper, concrete, glass, halftone fades, dither, risograph, CRT, ink bleed, grain, scratches, dust (20/91 dither/retro; texture reels in every slice). The strongest colour-restraint reel explicitly says avoid solid fills and gradients, use physical texture; accent rotated far on the wheel, used on one word/button. *Decision:* dither/halftone treatment for imagery, a tiled grain/dither overlay at low opacity inside frames, ethereal gradient reserved for one light-spill moment maximum.

**DNA-7. Scroll is a camera; cursor is a force.** Scroll morphs, tears, tunnels, scrubs, stacks, fills letters (28/91); cursor scatters, reveals, distorts, trails, disperses (22/91). Direct manipulation is stated as a principle: the page moves when you move. *Decision:* scroll scrubs one Three.js object through section states; pointer repels the point-field. Touch gets an equivalent (drag/tap), never a dead page.

**DNA-8. Continuity over replacement.** Shared-element expansion, morphing button states, pill glide with asymmetric timing (leading edge first), origin-aware menus/reveals, blur as transition glue, rubber-band resistance, momentum and snapping. *Decision:* §5 motion system is built on continuity primitives; plain fades are the fallback, not the language.

**DNA-9. Frequency governs motion budget.** Frequently used controls animate less; rare hero moments may carry spectacle. Immediate press state always; response under ~400 ms; animation floor 24 fps. *Decision:* nav/buttons 120–250 ms; hero hook is the only spectacle; anything used more than twice per visit is near-instant.

**DNA-10. Spatial metaphor with a DOM underneath.** Shelves, galleries, studios, data-as-city/planet, cylinder carousels, infinite draggable walls, expanding index rows with oversized numerals. The strongest transferable layout is the numbered expanding index, not the card grid; generic grids are explicitly flagged as a slop signal. *Decision:* projects are an expanding numbered index (§3.5); spatial/3D layer enhances, DOM list semantics remain for phones, SEO, and screen readers.

**DNA-11. State completeness.** One reel designs all 16 button states; others insist on focus rings, loading that prevents double-submit, success/error on the button itself, disabled-with-reason, hold-to-confirm for destructive actions. *Decision:* §5.6 state matrix is mandatory for every interactive element; hover-only essential information is banned.

**DNA-12. Simplicity is the expert end.** Beginners and experts converge on plain design and plain copy; the middle overcomplicates. Fifth-grader clarity in copy; characterful type as differentiation; fast hosting and one scroll moment over another WebGL effect. *Decision:* copy rules in §9; if an effect needs a library roundup to justify it, cut it.

### 1.4 Creator concentration — what @charles.unemployed (12/91) actually teaches

His twelve saves form a coherent curriculum; paraphrased themes across them: sports micrographics (dramatic angle, motion-blurred image, unified grade, barcode/coordinate/data ornaments in negative space, giant title); iterative de-slopping of a generic component through hierarchy, snapping, blur, spacing, momentum, and bending it into a wheel; ethereal poster construction (inversion, gradient mapping, concentrated light spill, regrading, dust/scratches); oversized photograph with huge heavy-serif title tucked behind the subject, colours sampled from the photo, halftone fade; four named three-colour gradient systems; neo-Swiss poster system (overprinted fields, grotesque headline, mono details, colophon, numbering, grain, registration marks); ten direct-manipulation components; ten anti-slop effects; ten portfolio components; seventeen production-polish rules; glass/liquid-glass treatments from prism edge to readable frost (two saves); gradient effects to steal. The lesson is not any single effect. It is: *poster discipline + micrographic instrumentation + iterative removal of genericness + polish rules applied without exception.* That is the portfolio's method section, whether or not it is ever written on the page.

### 1.5 What the corpus does *not* support

- Bento grids (1/91), marquees (0/91), testimonial/pricing SaaS blocks (present only inside library promotions), rainbow gradients, gradient text, glowing blobs, glass cards as default container, infinite-canvas dragging as primary navigation on touch, 240-frame scroll-scrubbed image sequences (saved three times; a bandwidth/memory trap on phones — see §4.7), prebuilt cinematic kits published unchanged, and copy-paste component libraries as identity. Each appears in §12 with its reason.

### 1.6 Engineering DNA — evidence from Coding (44), AI Tools & Agents (155), Tech (78)

Revision 2 method: same corpus rules as §1.1 (narratives + on-screen text, paraphrased, no verbatim captions), keyword counts computed programmatically over each collection. Denominators are stated per row; low-confidence classifications (Coding 18/44, Agents 38/155, Tech 22/78) mean these are directional signals, and broad patterns (showcase/demo) are labelled as floors/ceilings accordingly. Creator concentration is far lower than in Design: Coding 39 creators/44, Agents 135/155, Tech 68/78 — he samples widely here and trusts no single guru; the largest single source is 7/155 in Agents and 6/78 in Tech.

| Signal | Coding /44 | Agents /155 | Tech /78 | All three /277 | Reading |
|---|---:|---:|---:|---:|---|
| Showcase / demo / built project (broad pattern, ceiling) | 21 (48%) | 106 (68%) | 46 (59%) | 173 (62%) | He saves things that were *built and shown*, not theory. The portfolio must show working artefacts, live links, and architecture — claims without a demo are the format he scrolls past. |
| Explicitly free tools/models/repos | 16 (36%) | 86 (55%) | 50 (64%) | 141 (51%) | Free/no-card is a hard filter across his whole stack, consistent with his stated rule. Vendored, pinned, zero-cost dependencies (§7.3) are not a compromise; they are his native habitat. |
| Tutorial / how-to / guide format | 25 (57%) | 71 (46%) | 29 (37%) | 125 (45%) | Same systems-and-rules appetite as Design (§1.1). README, DESIGN.md, CONTENT.md, and perf-log are features, not chores (§9.0, §10). |
| Comment-keyword DM funnel (promotion density) | 12 (27%) | 85 (55%) | 17 (22%) | 114 (41%) | Nearly half the Agents collection is engagement farming. Discounted as evidence exactly like library roundups in §1.2: it measures what the algorithm pushes, not what he values. Nothing on the portfolio may use funnel mechanics (§12.15). |
| Open source / GitHub | 24 (55%) | 62 (40%) | 14 (18%) | 100 (36%) | Open source is the centre of Coding and a major Agents theme. Repo quality, licence, README, and honest commit history are part of the portfolio surface (§10), and GSoC is a continuation of an existing habit, not a costume. |
| Named coding agent (Claude Code/OpenCode/Codex/Cursor/Copilot/Aider/Windsurf) | 3 (7%) | 57 (37%) | 5 (6%) | 65 (23%) | Agent-directed building is his actual workflow (he directs, verifies, commits). §13 therefore treats the coding agent as a first-class reader of this document, with inspection-first and PASS/FAIL reporting duties. |
| Agent / agentic / subagent workflow | 4 (9%) | 57 (37%) | — | 61 (22%) | Multi-step, delegated, verified work. Mirrors the phase workflow in §11/§13: bounded tasks, acceptance criteria, evidence before claims. |
| API key / provider / router | 8 (18%) | 41 (26%) | 5 (6%) | 54 (19%) | Provider economics and rate limits are lived experience. The site itself must need no API key, no backend, no third-party runtime dependency — static files only. |
| Automation / workflow / pipeline | 4 (9%) | 32 (21%) | 3 (4%) | 39 (14%) | Pipelines he controls (Paper Fury's portal build) over platforms he rents. `tools/check.mjs` and the manual asset pipeline (§10.4) fit; a CMS does not. |
| Testing / debugging | 8 (18%) | 27 (17%) | 4 (5%) | 39 (14%) | Verification is a saved topic, not an afterthought. Per-phase acceptance + PASS/FAIL/NOT TESTED (§13) is written in his language. |
| Comparison / vs / benchmark | 11 (25%) | 20 (13%) | 8 (10%) | 39 (14%) | He decides by head-to-head evidence (cf. model comparisons). Architecture choices above give primary + alternative + trade-off for the same reason. |
| Security / privacy / hacking | 5 (11%) | 18 (12%) | 15 (19%) | 38 (14%) | Privacy/security awareness is real, strongest in Tech. No trackers, no invented contact exposure, no third-party embeds (§9.6) are requirements, not garnish. |
| Performance / optimization / speed | 5 (11%) | 18 (12%) | 9 (12%) | 32 (12%) | A steady minority signal in every collection — and his hardware makes it personal. Budgets in §7 are hard caps with a degradation order, not aspirations. |
| Terminal / CLI / shell | 6 (14%) | 22 (14%) | 2 (3%) | 30 (11%) | The terminal is a working surface, not a costume. Contact terminal (§3.9) must be truthful; CLI-checkable tooling (`check.mjs`, local server) over GUI-only steps. |
| Local model / self-host / offline / Ollama | 3 (7%) | 14 (9%) | 6 (8%) | 23 (8%) | Ownership/offline capability matters even when hosted tools win on power. Vendoring libraries and local-first testing (§7.3) follow the same value. |
| MCP / tool-calling | — | 19 (12%) | — | 22 (8%) | Tool integration interest is Agents-specific. For this site: no MCP, no tool layer — the correct amount of integration for a static page is zero. |
| Git / version control / PR | 7 (16%) | 8 (5%) | 2 (3%) | 17 (6%) | Small but Coding-concentrated. Local commit per phase (§13) and repo hygiene (§10.3) are how progress is proven. |
| Documentation / README | 6 (14%) | 5 (3%) | 5 (6%) | 12 (4%) | Rare overall, present in Coding. Combined with tutorial-format dominance: he reads docs when they are systems. Keep them exact and short. |
| Architecture / system design / clean code / refactor (explicit terms) | 3 (7%) | 4 (3%) | 2 (3%) | 9 (3%) | The *vocabulary* is rare; the *behaviour* (systems, pipelines, verification, comparisons) is everywhere above. Do not mistake low keyword count for low standards — and do not put architecture buzzwords in site copy (§9.2). |
| Three.js / WebGL / GSAP named | 2 (5%) | 5 (3%) | — | 8 (3%) | Confirms §1.2: tools are named rarely, behaviours constantly. The stack serves the hook; it is not the headline. |
| No-code / vibe coding | — | 7 (5%) | — | 8 (3%) | Marginal. He directs agents over real code he can inspect; a no-code builder would be off-identity and is banned (§12.14). |
| Earn / monetize / SaaS | — | 7 (5%) | — | 8 (3%) | Earning matters to him, but it is not what he saves. Portfolio copy stays proof-first; no monetisation theatre. |

**Engineering rules derived (ENG-1…ENG-6), binding on §§4–13:**
- **ENG-1. Show the artefact.** Live link, repo, screenshot, architecture bullets — every project row (§3.5) is a demo with receipts, because 62% of this corpus is built-and-shown work.
- **ENG-2. Free, vendored, pinned, inspectable.** No CDN runtime dependency, no API key, no backend, no tracker (free 51%, open source 36%, security/privacy 14%).
- **ENG-3. The agent is directed, never trusted blind.** Inspection first, bounded phases, local commits, PASS/FAIL/NOT TESTED evidence (§13) — his workflow, formalised (named coding agents 23%, agent workflows 22%).
- **ENG-4. Verification is part of building.** Tests/checks/budgets run per phase on his actual hardware; NOT TESTED is an honest report, a guessed PASS is a defect (testing/debugging 14%).
- **ENG-5. Promotion density is not evidence.** Comment-funnels (41%), roundups, and launch hype are discounted wherever they appear, in reels and in library choices alike.
- **ENG-6. Terminal truthfulness.** Mono/CLI surfaces display real state (tier, scroll %, time, status) or they are removed (terminal/CLI 11%; §3.0, §3.10).

---



### 1.7 Revision 3 evidence — all 647 reels + award-craft research

Method: all 647 classified saved posts joined to understanding narratives (637/647 narrative, 608/647 on-screen text; counts conservative; 182/647 low-confidence classifications). Patterns audited for false positives (Cursor-the-IDE ≠ mouse cursor, foldable phones ≠ paper folding, paid-tier "premium" ≠ premium look, skeleton loaders ≠ skull). Award research: Awwwards/FWA/CSSDA 2025–26 winners and a measured study of the latest 99 Awwwards Sites of the Day (Jul–Oct 2026). Key counts (denominator 647): typography/oversized type 42 (Design 27/91); layering/depth/parallax visual 33, but the word "parallax" only 3; premium aesthetic 52 (Design 19/91), luxury vocabulary only 11; motion quality 47 (Design 22/91); terminal/CRT/retro 49 but terminal-as-aesthetic only 9 (workflow 32); cursor/hover 23 (Design 20/91); scroll-driven strict 17 (Design 16/91); 3D/WebGL/shader 50; dither/pixel/grain/texture cluster 40, the word "dither" itself only 3; dark/black ground 54, "dark" anywhere 153; paper/fold strict 7; skull/gothic/Batman motif 13; sound strict 2, audio-reactive 0; brutalist 0, constructivist 0, Bauhaus 0, micrographics named 1. DM-funnel promotion density is 257/647 (40%; Design 52%, scroll-driven 82% funnel-mediated) and is discounted as evidence (ENG-5); non-funnel residue (watches, close-ups, skull, absurd comedy) is the truest taste signal.

Findings that change the spec:
- **Premium is not luxury.** It is a named effect, direct manipulation, motion consistency, optical micro-correction, characterful type, speed, and ONE scroll/cursor moment. Luxury vocabulary 11/647; his watch saves argue taste at low price, judged by mechanism. §5.8 encodes premium as an inventory of exact states, not materials.
- **Absurd is not surreal** (surreal 2/647, absurd-as-word 6/647). The mechanism is scale/register mismatch inside a calm system: epic treatment of a trivial subject, one impossible behaviour, deadpan. §5.9: one rule violated per viewport, everything else composed.
- **Exponential typography is example-led:** letters that become the header, sliced-letter entrances, oversized numerals expanding rows, scroll-filled letters, scramble-decode, rolling odometers, subject larger than the page. "Kinetic type" named once; the examples are the evidence. §2.6.
- **Layering is occlusion, not parallax** (parallax named 3/647): overlap, stacking sections, orbit-around-headline, blur-and-shrink side elements, single-light shadow, cursor-reveal underlayers — all cheap. §2.7.
- **His identity vocabulary is his synthesis, not feed-taught:** phosphor/micrographics/dither words are near-absent from saves; adjacent evidence (CRT/scanlines, dot transitions, retro-print presets, neo-Swiss registration marks) supports it. Do not dilute it toward the feed.
- **Award pattern (99-site study):** winners win on one mechanic held start-to-finish, typography carrying identity, Core Web Vitals green; Awwwards scoring is Design 40 / Usability 30 / Creativity 20 / Content 10, and immersive winners leave accessibility at 6.6–7.6/10 — the cheapest available points for a real-HTML phosphor site. Curves that ran: strong ease-outs (expo-out `cubic-bezier(.16,1,.3,1)`); bounce/elastic read as generated (in 19 stylesheets, ran on 2). Preloaders: 60/99, half the pages unreadable at 2.5s — usability falls, design marks do not rise; house target is message readable on first frame, load sequence over by 1.2s. Reduced motion present on only 35/99 — shipping it properly is a visible differentiator. Lando Norris (Awwwards Site of the Year 2025) proves near-black + neon green + telemetry micrographics is a winning identity shape; Bruno Simon (FWA of the Year 2025, 7.5MB, accessibility 6.60) proves the opposite budget. **Award-level at a fraction of the weight, on a 4GB i3, is itself the story.**
## 2. Design system

### 2.1 Colour — one hue, derived

Base hue: phosphor green, the Paper Fury identity (green-on-black 1-bit dither, confirmed 2026-12-25). Every supporting colour is derived from it by desaturation/brightness scaling (DNA-5). No second hue family except the single amber exception and error red.

| Token | Hex | OKLCH (approx.) | Role | Usage cap |
|---|---|---|---|---|
| `--ground` | `#050807` | oklch(0.13 0.012 155) | Page ground. Near-black, green-tinted, never pure `#000` for large fields (pure black reserved for the canvas clear colour match and image frames). | ~70% of pixels |
| `--ground-2` | `#090E0B` | oklch(0.16 0.014 155) | Alternate section ground; stacking-section underlay. | Section rhythm only |
| `--panel` | `#0C120E` | oklch(0.18 0.016 155) | Raised surface: index row expanded, research card, footer colophon. Depth by luminance, not shadow. | — |
| `--panel-2` | `#121A14` | oklch(0.22 0.02 155) | Hover/raised-on-panel, skeleton base. | — |
| `--line` | `rgba(61,255,122,0.16)` | — | Hairlines, borders. Alpha-derived so it inherits context. | 1px only |
| `--line-strong` | `rgba(61,255,122,0.34)` | — | Active row edge, focus-adjacent borders, frame corners. | Sparingly |
| `--phosphor` | `#3DFF7A` | oklch(0.86 0.21 150) | THE light. Active states, the hook, focus ring, cursor, 3D points, one word per section maximum in display type. | ≤5% of pixels |
| `--phosphor-bright` | `#8CFFAE` | oklch(0.92 0.16 150) | Peak highlight: point-field core, success state, hover peak. Never body text. | ≤1% |
| `--phosphor-dim` | `#1E7A3E` | oklch(0.52 0.13 152) | Inactive 3D geometry, chart/axis lines, visited link, disabled-adjacent. | — |
| `--text` | `#E4F2E7` | oklch(0.94 0.02 150) | Primary text. Green-tinted off-white, never pure white on ground for paragraphs. | — |
| `--text-2` | `#A9BFAE` | oklch(0.78 0.03 152) | Secondary text, captions, metadata values. | — |
| `--text-3` | `#6E8574` | oklch(0.60 0.03 152) | Tertiary micrographics labels only, ≥11px mono, never essential information alone. | — |
| `--amber` | `#FFB000` | oklch(0.79 0.16 75) | Far-wheel accent. **Maximum three uses page-wide:** (1) GSoC 2027 status dot/label, (2) "in progress" status label, (3) one word in the contact headline. If a fourth use appears, one is removed. | ≤0.5% |
| `--error` | `#FF5252` | oklch(0.68 0.20 25) | Form error, broken-link state. Never decorative. | State only |
| `--selection-bg` | `#3DFF7A` | — | Text selection background; selection text `--ground`. | — |

Rules:
- Contrast (against `--ground`): `--text` ≈ 17.4:1, `--text-2` ≈ 10.3:1, `--phosphor` ≈ 15.1:1, `--amber` ≈ 11.0:1, `--text-3` ≈ 5.1:1 (computed WCAG ratios). All pass WCAG AA for their sizes; `--text-3` is restricted to large/mono-label use and never carries sole meaning (§8). Verify with a contrast tool at build time; if a value drifts, the ratio wins over the hex.
- Gradients: exactly one ethereal light-spill allowed — a radial phosphor glow behind the hero name at ≤18% opacity, eased (multi-stop, OKLCH-interpolated) so there is no banding or muddy midpoint, and it must be static (no animated gradient position). No linear rainbow gradients anywhere. No gradient text, ever (§12).
- Image grading: every project screenshot/photo gets the same treatment — desaturate to 25–40%, lift blacks to `--ground`, green-split shadows, warm highlights suppressed, halftone/dither overlay inside the frame at 6–10% opacity. One grade over disparate assets is the series identity (DNA-6). CSS filter + overlay is acceptable; pre-grading assets is preferred for performance (§7).
- Shadows: green-tinted only, e.g. `0 24px 64px rgba(0,0,0,0.55), 0 0 0 1px var(--line)`. No neutral-grey drop shadows, no coloured glow shadows except the single hero spill and focus ring.
- Light theme: **not built.** Alternative considered: a cream/paper light mode honouring the logo brief's Concept 2. Rejected for v1 — it doubles QA on weak hardware and dilutes the phosphor identity. The token structure must not hard-code assumptions that make a future light theme impossible (all colour via tokens, no hex in components).

### 2.2 Typography

Three voices, no more:

1. **Display** — oversized, heavy, slightly imperfect. Primary: **Archivo** variable (weight 500–900, width axis if available) self-hosted subset, used at weight 800–900, tight tracking, uppercase for section headlines. Alternative: Space Grotesk 700 — more characterful, less poster weight; choose Archivo if headline scale is the priority, Space Grotesk if techno character is. Do not load both.
   - Imperfection is applied, not bought: one controlled defect per headline — a dither/halftone mask eroding one letter's edge, a 1–2px registration offset duplicate in `--phosphor-dim` behind one word, or the 3D field occluding part of the name. Never a pre-distressed novelty font (logo-brief rule), never distortion on body copy.
2. **Text** — **Inter** variable (400/500/600) self-hosted subset for paragraphs and UI. Alternative: system stack (`-apple-system, "Segoe UI", Roboto, sans-serif`) at zero bytes; acceptable if font budget is exceeded, but Inter's tabular figures and optical sizing are worth ~45 KB subsetted.
3. **Mono / micrographics** — **IBM Plex Mono** 400/500 self-hosted subset. Slashed zero, tabular figures, unmistakable `1/l/I`. Alternative: JetBrains Mono — similar virtues, slightly wider; Plex is narrower and fits more metadata per line on phones.

Type scale (fluid, `clamp()`, root 16px):

| Role | Size | Line-height | Tracking | Weight | Notes |
|---|---|---|---|---|---|
| Hero name | `clamp(3.5rem, 13vw, 11rem)` | 0.92 | -0.02em | 900 | Two lines max: SWAPNIL / LOHAR. One word may carry phosphor or the defect, not both. |
| Section headline | `clamp(2.25rem, 6.5vw, 4.75rem)` | 0.98 | -0.015em | 850 | One per section, uppercase, ≤3 words where possible. |
| Project title (index row) | `clamp(1.5rem, 3.4vw, 2.5rem)` | 1.05 | -0.01em | 750 | Sentence case or uppercase consistently; pick uppercase to match poster system. |
| Lead paragraph | `clamp(1.125rem, 1.6vw, 1.375rem)` | 1.55 | 0 | 450 | Max measure 62ch. |
| Body | `1rem` (16px) | 1.65 | 0 | 400 | Max measure 68ch. Never below 16px for paragraphs (iOS zoom + legibility). |
| Small / caption | `0.875rem` | 1.5 | 0.01em | 450 | Captions, card meta. |
| Mono label | `0.6875rem` (11px) | 1.45 | 0.14em | 500 | Uppercase micrographics. Absolute floor; never 10px. |
| Mono data | `0.8125rem` (13px) | 1.5 | 0.02em | 400 | Values, coordinates, status readouts. Tabular figures on. |
| Oversized numeral | `clamp(3rem, 8vw, 6rem)` | 0.9 | -0.02em | 850 | Index numbers, section numbers. `--phosphor-dim` or outline stroke, never competing with headline. |

Rules: hanging punctuation on display lines; kerning on (`font-kerning: normal`), ligatures on for text, off for mono labels; `text-wrap: balance` on headlines, `pretty` on paragraphs where supported; no thin weights below 400 anywhere, and no 300-weight small text (polish-reel rule); buttons never wrap (`white-space: nowrap`, size the button to the label); numbers that change use `font-variant-numeric: tabular-nums` so counters never jitter; line breaks in headlines are authored (`<br>` or spans), not left to chance at common widths — test 360, 390, 768, 1024, 1440.


### 2.3 Spacing, grid, frame

- Base unit 4px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160, 224. No off-scale values in components; optical corrections of ±1–2px allowed and commented.
- Page frame: side padding `clamp(20px, 5vw, 72px)`. Content max-width 1440px, centred. The micrographics frame (corner registration crosses, edge coordinates) lives *inside* the padding, fixed to viewport edges on desktop, reduced to top/bottom only on mobile.
- Grid: 12 columns desktop (≥1024px), gutter 24px; 6 columns tablet (640–1023px), gutter 20px; 4 columns mobile (<640px), gutter 16px. Sections declare column spans; asymmetry is encouraged (headline cols 1–8, metadata cols 10–12) — centred-everything is a slop signal.
- Section vertical rhythm: padding-block `clamp(96px, 14vh, 176px)`. Hero is `100svh` minimum (see §6 for `svh/dvh` rules). Hairline `--line` divider plus mono section index (`01 / WORK`) opens every section; dividers inset to the frame, never full-bleed edge-to-edge except the stacking-section transition.
- Radius system: outer radius 16px for panels/frames, 10px for rows/buttons, 999px for pills/dots only. Nested radius = outer − padding (concentric corners, polish-reel rule): a 16px panel with 12px padding contains 4px-radius children, not 16px children. Image frames radius 12px desktop, 10px mobile.
- Borders: 1px alpha hairlines. No 2px borders except focus ring (2px `--phosphor`, 2px offset). No border + heavy shadow + gradient stacking on the same element — pick one depth cue.

### 2.4 Texture and material language

- **Dither field:** the hero point-field (§4) plus a static 1-bit dither texture (Bayer 4×4 pattern, generated once as a 128×128px tile, ≤6 KB) used inside image frames and as the headline-defect mask. This is the Paper Fury identity made structural.
- **Grain:** one tiled noise PNG/WebP (256×256, ≤18 KB) at 3.5% opacity, `mix-blend-mode: overlay`, applied to section grounds via a pseudo-element — *not* a full-page fixed overlay (compositing cost, text contrast). Animated grain is banned on this hardware.
- **Scanlines:** permitted only inside the terminal/contact panel and hero image frame: repeating-linear-gradient, 3px period, ≤5% opacity. Never over body text.
- **Glass:** rationed. Maximum two glass surfaces page-wide (sticky nav, one expanded project preview), implemented as `background: rgba(9,14,11,0.72)` + `backdrop-filter: blur(14px) saturate(1.2)` with a 1px `--line-strong` rim and a sharp top highlight line. If frame rate suffers, glass is the first material removed (§4.6 degradation order). Refractive/liquid glass shaders are banned in v1 (§12).
- **Paper (sole neutral-material exception):** the research section uses a cream-paper panel (`#EDE6D6` ground, `#141414` text) as the single light interruption — a printed document lying on the terminal desk. One panel, not a theme. **This panel is the single intentional exception to the one-light/derived-palette system (§2.1) and to the canvas layering contract (§4.1): it is opaque, neutral, and non-phosphor by design, and no other section, card, or component may borrow its material.** If a second cream surface appears, one of them is deleted. This honours the logo brief's paper logic and makes the research section memorable by contrast. Trade-off: one extra contrast pair to QA; worth it.

### 2.5 Iconography, cursor, selection, scrollbar, focus

- Icons: inline SVG, 24px grid, 1.75px stroke, round caps, `currentColor`, matched stroke weight across the set (polish rule). Set needed: arrow-up-right, arrow-down, plus, minus, check, copy, external, github mark, mail, location pin, terminal prompt `>`. No icon font, no emoji as UI, no filled multicolour icons. Brand marks (GitHub) may use their official path, monochrome.
- Cursor: native cursor always. Optional enhancement (desktop, fine pointer only): a 28px phosphor ring that lags the pointer by lerp 0.18, expands to 56px with a mono label (`OPEN`, `DRAG`, `COPY`) over interactive targets, and contracts on press. It never replaces the native cursor (`cursor: none` is banned — accessibility and usability). Disabled under `prefers-reduced-motion`, on touch, and in reduced tier.
- Selection: background `--phosphor`, text `--ground`. Also `::selection` inside the paper panel: background `#141414`, text `#EDE6D6`.
- Scrollbar: thin (10px), track `--ground`, thumb `--panel-2` with `--line` border, thumb hover `--phosphor-dim`. Firefox `scrollbar-width: thin; scrollbar-color` equivalents. Never hide the scrollbar.
- Focus: `:focus-visible` = 2px solid `--phosphor`, 3px offset, radius inherited. Never `outline: none` without replacement. Focus order follows DOM order; skip-link ("Skip to work") is the first focusable element, visible on focus, mono label styling.
- Tap highlight: `-webkit-tap-highlight-color: transparent` paired with real `:active` states (§5.6), never alone.

---

### 2.6 Exponential typography (Revision 3)

Type is architecture with a deliberately non-linear scale. Ratios increase as size grows — that acceleration is the "exponential" read, and it is achieved with three voices only (§2.2), never a fourth font.

**Scale ladder (desktop reference widths; fluid via clamp, root 16px):** mono label 11px → mono data 13px → body 16px → lead 22px → project title 40px → section headline 76px → oversized numeral 96px → hero name 176px. Successive ratios ≈1.18, 1.23, 1.38, 1.82, 1.90, 1.26, 1.83 — calm at reading sizes, violent at display sizes. No intermediate display sizes may be introduced; if a headline does not fit, shorten the words, never shrink into the gap.

**Variable axes (Archivo display, wdth 62–125, wght 100–900, subsetted to used ranges):**
- Hero name rests at wght 850, wdth 108. On load it arrives condensed-hairline (wght 300, wdth 70) and is *compressed by the reveal* to rest values over 900ms `cubic-bezier(.16,1,.3,1)` — letters gain mass like a structure under load. Per-glyph uneven targets: each letter settles at wght 850±40, wdth 108±6 (authored array, deterministic, e.g. S 880/112, W 830/104…), so the word is imperfect by system, not by distressed font. ≤12 glyphs animated; never paragraphs (re-shaping cost).
- Scroll velocity coupling: while scrolling, section headlines' wdth breathes ±4 and wght ±30 proportional to clamped scroll velocity, lerped back to rest over 600ms after scroll stops. One headline at a time (the one in viewport centre), transform-free, `font-variation-settings` only. Disabled in Reduced/Static/reduced-motion; cost ≈0.5KB JS, CPU one text re-shape per frame for ≤3 words.
- Pointer proximity (hero only, fine pointer): glyphs within 180px of pointer gain wght up to +90 by inverse distance, 7-step quantised (weight is the gradient — never colour gradient text). rAF-throttled, ≤12 glyphs, no layout shift because hero lines are fixed-height cells with reserved peak width.
- Oversized numerals in the work index expand on row hover/focus: wdth 80→125, wght 700→900, 320ms expo-out, pushing nothing (numeral cell is fixed-width, overflow visible into the hairline gutter). This is the saved "numerals expanding rows" behaviour.
- Vertical/rotated type: frame edge labels (§3.10) plus one vertical mono label per section on desktop (`writing-mode: vertical-rl`, 11px, tracking 0.3em) naming the section's poster archetype (`PROTAGONIST`, `INDEX`, `DOCUMENT`…). Never rotated body text, never on mobile.
- Type masking the field: the hero name's second line carries a dither-tile mask eroding its right edge where the point-field occludes it (§2.7 layer L4 duplicate outline). Mask is a static 128×128 Bayer tile, `mask-image` repeat, no animation. Fallback: plain text, defect omitted.
- Mono stretch: evaluate Inconsolata variable (wdth 50–200, wght 200–900) as the mono voice at Phase 1 — micrographics labels stretch wdth 100→140 on section enter (480ms) and nav hover. Gate: `1/l/I/0/O` must be unambiguous at 11px on his actual screen; if not, keep IBM Plex Mono and drop stretch (record decision in DESIGN.md). Font budget stays ≤120KB total (§7.4), target ≤80KB with instanced axes.
- Kinetic discipline: axis animation is state-driven only (load, scroll velocity, pointer, hover, section enter). No idle breathing headlines, no per-letter bounce. Bounce/elastic easing is restricted to magnetic-button release (§5.4); everything else expo-out/power4.out per §5.1.

### 2.7 Layer & depth architecture (Revision 3)

Depth is occlusion + scale + blur + single-light shadow — not parallax everywhere (evidence §1.7). Fixed layer stack, every layer named, no ad-hoc z-index:

| Layer | Content | Scroll ratio | Blend | Pointer |
|---|---|---:|---|---|
| L0 | `--ground` body | — | normal | — |
| L1 | Three.js point-field canvas (§4.1) / static poster | 0.92 (group drift) | normal, alpha:false | none, always |
| L2 | Texture plane: grain + dither tiles inside section frames | 1.00 | overlay 3.5% | none |
| L3 | Content: text, index, panels, terminal | 1.00 | normal | auto |
| L4 | Occlusion type: outlined duplicate headline/numeral crossing over L1, under L3 text | 1.06 | normal, stroke `--phosphor-dim` 1px, fill transparent | none |
| L5 | Micrographics frame + nav (glass) | fixed | normal / backdrop blur nav only | nav auto, frame none |
| L6 | Cursor annotation ring + absurd trail (§5.9 A2) | fixed | normal | none |
| L7 | Preloader, mobile menu, skip-link | fixed | normal | auto when open |

Rules: parallax travel <8% of viewport height per section; L4 exists in hero + work + GSoC only (three occlusion moments, named); blur used only to demote (stacking predecessor scale 0.985 + opacity, §3.4; side elements blur ≤6px), never blur-in on body text; shadows derive from one virtual light at top-left (§1.7 finding 7) — shadow offset direction identical page-wide, green-tinted (§2.1). Per-section layer stacks: hero L0+L1+L2+L3+L4+L5; about L0+L1(dim)+L3+L5; work L0+L1(columns)+L3+L4(numeral)+L5; research L0+L1(dust, paused when covered)+paper(L3 opaque exception)+L5; stack L0+L1(lattice)+L3+L5; GSoC L0+L1(ring)+L3+L4+L5; contact L0+L1(horizon)+L3(terminal)+L5. Static tier: poster replaces L1 in the same slot; L4 outline remains (pure CSS, zero GPU). Reduced-motion: all ratios 1.00, L4 static.

## 3. Site architecture — page structure, section by section

Single page, seven sections, one canvas. Poster archetype per section (DNA-1/DNA-10): hero = protagonist (the name), about = typography-led, work = index/shelf, research = document/symbol, stack = colophon/instrument, GSoC = protagonist (the goal), contact = terminal. Never the everything-collage.

```
00  PRELOADER (identity reveal, ≤1.4s, skippable, never blocks content)
01  HERO — SWAPNIL LOHAR / point-field hook / status line / scroll cue
02  ABOUT — typography-led statement + fact rail
03  WORK — expanding numbered index (5 projects)
04  RESEARCH — paper panel, three entries, honest status labels
05  STACK — instrument/colophon grid of tools with proficiency honesty
06  GSOC 2027 — the goal, timeline, target organisations
07  CONTACT — terminal panel + footer colophon
FIXED: nav (glass, pill-glide), micrographics frame, progress readout, canvas (behind all)
```

### 3.0 Preloader — identity reveal, not a spinner

- Duration: minimum 650ms, maximum 1400ms, whichever of (fonts ready + first frame rendered) or timeout comes first. It must never wait for below-fold images or the full Three.js module if that module is slow; hero text is server-rendered HTML and reveals regardless.
- Choreography: ground `--ground`; mono readout lines appear at 0/180/360ms (`> boot portfolio.sys`, `> field: 6000 points`, `> ready`), each with a 1-frame phosphor flash; name slices in (clip-path strips, 520ms, `power4.out`); then the whole preloader wipes up (clip-path inset, 640ms, `power4.inOut`) while the hero headline — already in place beneath — is uncovered, and the wordmark settles into the nav (shared-element feel via matching position/scale, FLIP if cheap, crossfade if not).
- Skip: any keypress, click, or scroll skips to end state instantly. `prefers-reduced-motion`: no preloader animation; content visible immediately. Repeat visits within a session (`sessionStorage` flag): preloader shortened to 300ms fade. No percentage counters that lie; progress narration names the actual stage (DNA-3).
- Failure mode: if JS fails entirely, preloader element is removed by a `<noscript>` style and a 3s CSS fallback animation; content is never trapped behind it.

### 3.1 Navigation — fixed, glass, pill-glide

- Bar: fixed top, height 64px desktop / 56px mobile, glass material (§2.4), hairline bottom border appearing after 24px scroll. Left: wordmark `SL—26` mono + `SWAPNIL LOHAR` small display (settles here after preloader). Centre/right (desktop): Work, Research, Stack, GSoC, Contact — mono labels, 13px, pill background glides between items on hover/active-section (leading edge 180ms, trailing edge 260ms, asymmetric timing DNA-8). Right: status dot (phosphor, **static** — Revision 2 removed the pulse so the hero stays within the ≤3 ambient-animation cap, §5.7) + `OPEN TO GSOC 2027` mono label; GitHub icon link.
- Mobile: wordmark + status dot + menu button (plus→cross morph, 240ms). Menu opens as full-screen ground panel, links oversized display type staggered 45ms, mono indices, close on selection/Esc/backdrop tap, focus trapped while open, body scroll locked with `overflow: hidden` on `html` (not position-fixed hacks that jump on iOS).
- Active section tracking: IntersectionObserver, threshold 0.35; pill and frame readout (`03 / WORK`) update together. Anchor scrolling: native `scroll-behavior: smooth` only when not reduced-motion; GSAP ScrollTo is not loaded for this alone. Scroll-margin-top 80px on sections so anchors never hide under the bar.
- Progress: 2px phosphor line at the very top of the viewport, scaleX = scroll progress, transform-only, updated via rAF-throttled scroll listener or ScrollTrigger. Plus mono percentage in the frame corner on desktop (`SCROLL 042%`, tabular).

### 3.2 Hero (01) — protagonist

- Layout: `100svh` (min 640px desktop, min 560px mobile). Name two lines, left-aligned to frame, occupying cols 1–10 desktop; point-field canvas behind and partially occluding the name's right side (type-behind-subject, DNA-4). Above name: mono eyebrow `COMPUTER TECHNOLOGY · GP SOLAPUR · SEM 4`. Below name: lead line (one sentence, §9) max 52ch; then a row: primary magnetic button `SEE THE WORK ↓`, secondary text link `GITHUB ↗`, status readout `SOLAPUR, IN — 17.68°N 75.91°E` (verify coordinates before shipping; if unsure, city + IST clock only). Bottom edge: scroll cue (mono `SCROLL` + animated 1px line growing/shrinking 1.8s loop), frame coordinates, IST live clock (updates 1/s, tabular, pauses when tab hidden).
- Choreography on load (after preloader): eyebrow letters decode (scramble, 420ms, mono only — scramble is banned on display type), name lines rise with clip reveal (y 110%→0, 900ms, `power4.out`, stagger 90ms), lead fades/slides 24px (700ms, delay 250ms), buttons stagger 60ms, point-field fades in over 1200ms and begins idle drift. Total hero settle ≤1.6s after preloader.
- Interaction: pointer repels points within 140px radius (desktop) with spring return; touch drag does the same at 90px radius without hijacking scroll. **Pointer contract (Revision 2): the canvas itself is `pointer-events: none` always (§4.1); pointer position is listened for on `window` (mouse) and on the hero section layer (touch), and the hit-tested hero layer carries `touch-action: pan-y` so vertical scroll always wins. There is no state in which the canvas receives pointer events.** Idle: slow sinusoidal drift + one phosphor "breath" (point size 2.0→2.3px over 4s) — calm, not twinkling chaos.
- Exit on scroll: name translates up at 0.85× scroll speed (parallax via transform), point-field morphs to section-02 state (§4.4), hero content opacity to 0.25 by the time about headline enters. No pinning longer than 60vh of scroll; the hero must not become a toll booth.

### 3.3 About (02) — typography-led

- Headline: `BUILDS PROOF,` / `NOT NOISE.` (or his final wording, §9). Lead paragraph: who, where, what he builds, the proof-over-stipend standard in plain words. Fact rail (right column desktop, stacked mobile): mono label/value pairs — `BASE / Solapur, Maharashtra`, `STUDY / GP Solapur, CM 4K, Sem 4`, `FOCUS / Systems, games, open source`, `MACHINE / i3 · 4GB · Linux Mint` (the constraint as a badge of honour; mentors respect it), `WATCH / Automatic, always` (one human line, dry humour permitted exactly once here).
- Visual: no portrait photo required. Optional: dithered/halftone portrait or reaper/Batman-adjacent artwork inside a 12px-radius frame with micrographic caption (`FIG. 01 — ...`). If used, it is the only figurative image in the section and gets the unified grade (§2.1). Alternative: oversized outlined numeral `02` with registration crosses — cheaper, safer, still designed. Primary recommendation: numeral + fact rail; add portrait only if he loves the treatment.
- Motion: headline lines clip-reveal on enter (once), fact rail rows stagger 50ms with hairline draw (scaleX 0→1, 600ms), values count/settle where numeric. No parallax on text.

### 3.4 Transition system between sections

- Default: sections stack; incoming section slides over a slightly shrinking/dimming predecessor (scale 0.985, opacity 0.6,  scrubbed) — continuity and context (DNA-8), transform/opacity only.
- One special transition maximum: work→research uses a paper-panel rise with a hard edge (document placed on desk), no blur. All other transitions use the default. Diagonal/constructivist wipe is reserved for the GSoC section entry (one diagonal axis, 6°, logo-brief rule) — used once, it means something; used everywhere, it is wallpaper.
- Section headlines reveal once on enter (clip + rise), never re-animate on scroll-up. ScrollTrigger `once: true` for reveals; scrub only for canvas morphs and stacking.

### 3.5 Work (03) — expanding numbered index

The centrepiece layout (DNA-10). Five rows, strongest first, strong last (first/last emphasis):

| # | Project | Status label | One-line truth (final copy §9) |
|---|---|---|---|
| 01 | Paper Fury | `LIVE · ITCH.IO` | Typing beat 'em up; desktop/Android/iOS; 3 worlds, 9 waves. |
| 02 | Continuum of Time | `LIVE DEMO` | Three.js watchmaking experience; tests + CI. |
| 03 | College Portal — GP Solapur | `IN PROGRESS` (amber) | Study material, leaderboard, browser compiler for 330+ students. |
| 04 | JARVIS Command Bridge | `REPO` | Canvas UI command bridge; Docker. |
| 05 | Cake-Shop | `FIRST PROJECT · HAND-CODED` | First published project; no AI tool; kept with pride. |

- Row anatomy (collapsed): oversized numeral (outline or `--phosphor-dim`), title, mono meta right-aligned (`2026 · JS/THREE.JS · LIVE`), plus icon. Height 96px desktop / 76px mobile. Hairline dividers. Hover (desktop): row background `--panel`, numeral fills phosphor, title translates x +8px, a graded thumbnail (320×200) follows the cursor with lerp 0.12, rotation clamped ±4° by velocity, clip-reveal scale 0.9→1. Thumbnail is enhancement only; row is fully usable without it.
- Expanded (click/tap/Enter): row expands inline (height auto via GSAP Flip or measured tween, 520ms `power3.inOut`), revealing: 2–3 sentence description, architecture bullets (real: e.g. Paper Fury deterministic 120Hz sim, seeded RNG, zero-DOM engine, procedural canvas, synthesized SFX, PeerJS rooms, PWA), stack chips (mono, hairline border), links (`PLAY ↗`, `REPO ↗`, `DEMO ↗` as applicable), one graded screenshot (16:10, lazy-loaded, dither overlay). Only one row expanded at a time; expanding another collapses the previous with continuity. Expanded state is reflected in URL hash (`#work/paper-fury`) without scroll jump, and is deep-linkable.
- **Explicit HTML contract (Revision 2 — no other structure is acceptable):**
  ```html
  <ol class="index">
    <li class="index-row" id="work-paper-fury">
      <h3 class="index-row__head">
        <button type="button" aria-expanded="false" aria-controls="panel-paper-fury">
          <span class="index-row__num">01</span>
          <span class="index-row__title">Paper Fury</span>
          <span class="index-row__meta">2026 · JS · LIVE</span>
          <span class="index-row__icon" aria-hidden="true">+</span>
        </button>
      </h3>
      <div class="index-row__panel" id="panel-paper-fury" hidden>
        <!-- description, architecture bullets, stack chips, links, screenshot -->
      </div>
    </li>
    <!-- … -->
  </ol>
  ```
  The button is the only interactive element in the row header; links live only inside the sibling panel. **No nested interactives** (no `<a>` inside `<button>`, no button inside a link, no clickable row `<div>`). `hidden` is removed/added by JS in sync with `aria-expanded`; without JS, panels render expanded (progressive enhancement: ship panels visible, let JS collapse them on boot before first paint of the section, or use `<noscript>` style to force-open — either way, no-JS readers see all content).
- Keyboard: arrow keys move between row buttons; Esc collapses the open row and returns focus to its button. Focus ring visible on row header.
- Mobile: no cursor thumbnail; tap expands; screenshot full-width; meta wraps under title; tap targets ≥48px. First tap never navigates away (two-stage interaction, DNA-11): expand first, links inside are the commitment.
- Honesty fields per project (§9.3): status, year, stack, what he actually did, link targets verified. No invented metrics, no star counts that will rot, no "users" claims.

### 3.6 Research (04) — the paper panel

- One cream paper panel (§2.4) on the dark ground, radius 16px, padding `clamp(24px, 4vw, 56px)`, slight rotation −0.4° desktop, 0° mobile (rotation is a desktop luxury; mobile straight). Registration crosses and mono colophon in ink-black. Headline in display type, ink on paper.
- Three entries, each: title (placeholder until he supplies final titles — do not invent), status label chip (`COLLEGE-SUBMITTED`, `DOCUMENT`, `RESEARCH NOTES` — exact wording per §9.4, never `PUBLISHED` unless a venue exists), 2-sentence abstract in plain words, mono meta (year, pages/length if known, topic tags: `AI ECONOMICS`, `CHINA`, `BUBBLE RISK`). Entries: (1) research paper (college-submitted), (2) AI bubble document, (3) China's AI bubble research. If (2) and (3) are one work, merge to two entries — structure supports either.
- Motion: panel rises 40px + settles rotation to final on enter (800ms); entries stagger. No hover effects beyond link underline draw. The calmest section on the page; paper does not glow.

### 3.7 Stack (05) — instrument colophon

- Layout: mono table/grid, four groups: `LANGUAGES` (C, C++, Java, Python, JavaScript, SQL), `WEB` (HTML/CSS, Three.js, GSAP, PeerJS, PWA), `TOOLS` (Git/GitHub, VS Code, Linux Mint, Node), `LEARNING` (MariaDB internals, Zulip codebase, DBMS/PL-SQL, microprocessor/assembly). Each item: name + honest level marker (`DAILY`, `COMFORTABLE`, `LEARNING`) — no percentage bars, no star ratings, no "95% Java" fiction (§12). **Proficiency mapping is supplied by the owner, never inferred by the agent (Revision 2).** Until he supplies it, items render without level markers rather than with guessed ones. Exact open items for him to confirm (recorded in CONTENT.md, §9.0): level for each of C, C++, Java, Python, JavaScript, SQL; whether HTML/CSS, Three.js, GSAP, PeerJS, PWA are DAILY or COMFORTABLE; Git/GitHub, VS Code, Linux Mint, Node levels; and confirmation that MariaDB internals / Zulip codebase sit under LEARNING (preparation, not experience).
- Visual: hairline grid, oversized outlined `05`, axis ticks and coordinate labels as instrumentation. Hover: row highlight + phosphor tick. This section is the colophon frame (DNA-4): administrative details pushed to edges, exact alignment, tabular everything.
- Motion: rows stagger in with hairline draw; level markers fill (scaleX) once. Nothing loops.

### 3.8 GSoC 2027 (06) — the goal

- Headline: `GSOC 2027.` with amber status label `TARGET — APPLICATIONS MAR 2027` (one of the three amber uses). Copy: proof over stipend, contributor + stipend + certification standard stated plainly without melodrama; **potential target organisations MariaDB + Zulip — named as targets he is preparing for, never as confirmed 2027 participants** (the 2027 org list does not exist until 18 Feb 2027; if either org is absent, copy updates to the actual chosen orgs before proposals open); max 2 proposals under 2027 rules; he is 18+ and eligible (GSoC is not students-only); preparation reality (8–12 hrs/week alongside Sem 4).
- Timeline component: horizontal on desktop, vertical on mobile; mono dates, phosphor nodes, **full official sequence with IST deadlines (Revision 2): `18 FEB 2027, 23:30 IST — ACCEPTED ORGS ANNOUNCED`, `18 FEB–14 MAR — ORG DISCUSSIONS / CONTRIBUTOR GUIDANCE`, `15 MAR, 23:30 IST — PROPOSALS OPEN`, `30 MAR, 23:30 IST — PROPOSAL DEADLINE (HARD)`, `29 APR — ACCEPTED PROJECTS ANNOUNCED`, `29 APR–23 MAY — COMMUNITY BONDING`, `24 MAY — CODING BEGINS`.** All GSoC deadlines are 18:00 UTC = 23:30 IST; the page shows IST, never a bare UTC time a reader could misread. His internal deadline is stricter and may be shown as a mono sub-label: proposals essentially finished mid-March, before practicals (12 Mar), because the 30 Mar deadline falls inside theory exams (24 Mar–20 Apr). Past/current node states computed from date at runtime; no fake "accepted" states. A thin progress line fills to today's position between announcement and coding start, clamped.
- Canvas state: point-field forms a ring/orbit (watch-gear echo, §4.4) — the goal as an instrument dial.
- Honesty: this section says *target* and *preparing*. It never implies selection. If he is not selected, the section updates to contributions made; the architecture supports that edit without redesign.

### 3.9 Contact (07) — terminal + footer colophon

- Terminal panel (`--panel`, scanlines inside only, radius 16px): prompt lines in mono: `> whoami` → `swapnil.lohar — solapur, in`; `> contact --open` → email link with copy button **only if he supplies and approves a public email address in CONTENT.md (§9.0); the address is never invented, guessed from handles, or scraped from commits — if none is supplied, this line is omitted and links carry contact** (copy → success state on the button itself, check draw 320ms, `COPIED` label 1.6s, then revert); `> links` → GitHub, itch.io, Instagram (exact handles, §9). Typing effect: lines type at 28ms/char on first enter, once, skippable on click, instant under reduced motion. No fake command input that does nothing; if an input is present, it must respond to `help`, `work`, `contact`, `clear` at minimum — otherwise omit the input. Primary recommendation: no input; a terminal that lies is slop.
- Headline above panel: `LET'S MAKE` / `A SCENE.` (echoing Paper Fury's menu language) with one amber word maximum.
- Footer colophon: mono, hairline top: `© 2026 SWAPNIL LOHAR`, `BUILT ON AN I3 · 4GB · LINUX MINT`, `THREE.JS + GSAP · NO TRACKERS`, `SOLAPUR, MAHARASHTRA`, back-to-top button (arrow, magnetic on desktop). Version/build label (`BUILD 2026.12`) updated per release. No "made with ❤", no visitor counter, no badge wall.

### 3.10 Micrographics frame (fixed layer)

Desktop only (≥1024px), pointer-events none, mono 11px `--text-3`: four corner registration crosses (12px, 1px `--line-strong`), left edge vertical label `PORTFOLIO—3D / PHOSPHOR FIELD`, right edge section readout + scroll %, bottom-left coordinates, bottom-right IST clock. Opacity 0.85, never over interactive targets (frame sits in padding zones). Mobile: top hairline + section readout inside nav only. The frame is instrumentation, not decoration: every label must be true (real section, real scroll %, real time).

---


### 3.11 Hook engineering — first 3 seconds, 10 seconds, 60 seconds (Revision 3)

The hook is scripted, not hoped for. **0–3s:** t=0 first frame already readable — ground, eyebrow, name at condensed-hairline axis values, mono boot lines printing true milestones (`> field: 6000 points` only if true for the tier; Reduced prints its real count; Static prints `> field: poster`). t≈180/360ms boot lines complete; name compresses to rest axes + clip-rise (900ms); point-field fades in and first pointer/drag scatter is available before t=1.2s; preloader gone by 1.2s hard cap (§3.0 tightened from 1.4s). By t=3s the visitor has seen: name as architecture, phosphor field responding, one status line, scroll cue. **10s:** one scroll — field morphs hero→about, headline axis-breathes with velocity, frame readout updates truthfully; mentor knows this is a system, not a template. **60s:** work index expanded once (numeral expanded, column brightened in field), research paper panel contrast hit, terminal discovered. Shareability moment: hero at rest with pointer mid-scatter — that frame is the OG image composition (§7.5) and the one screenshot representing the site; compose hero so a 1200×630 crop of it needs no rearrangement. Absurdity is *discoverable*, never blocking: nothing absurd gates content, delays reading, or fires uninvited in the first 3 seconds.

### 3.12 404, easter eggs, idle behaviour (Revision 3)

- **404.html** (GitHub Pages serves it natively, free): terminal error page — attempted path echoed in a fake `ls`, mono `ERROR 404 — NOT IN INDEX`, links to Work/Contact, point-field poster background (static, no Three.js download), and a footer/nav `ERROR` link so it is a designed destination, not an accident. ≤40KB total page weight.
- **Console greeting:** styled `console.log` ASCII `SL—26` + one line for devtools openers. ≈0.3KB. No fake claims in it.
- **Idle:** after 45s without input in hero (Full/Reduced only), field coalesces into the `SL` monogram state (§4.8) for 6s, then releases to hero state; any input cancels instantly. Once per idle period, never loops. Reduced-motion/Static: nothing.
- **Print stylesheet:** `@media print` — ground white, ink black, canvas/frame/nav/cursor hidden, index panels expanded, links show URLs, paper panel border retained. A mentor printing the page gets a document, not a screenshot of darkness. ≈1KB CSS.
- **Favicon/OG craft:** favicon phosphor `SL` dither mark (SVG + 32 PNG + 180 apple-touch, §7.5); OG 1200×630 = hero screenshot composition; `theme-color #050807`.

## 4. Three.js scene specification

### 4.1 Principle: points and lines, one canvas, one light

The entire 3D layer is **one fixed full-viewport canvas** behind the DOM. **Layering contract (Revision 2, binding):**
- `body` background is `--ground` at all times, so any canvas failure, delay, or fade still leaves the correct ground — never white, never transparent-to-browser-default.
- Canvas: `position: fixed; inset: 0; z-index: 0; pointer-events: none;` created with `alpha: false` and clear colour exactly `--ground` (§4.2). It is a background layer, never a hit target.
- Content wrapper: `position: relative; z-index: 1;` Sections are **transparent** by default so the field shows through; a section may use a translucent `--ground` scrim (e.g. hero text scrim §8, stacking dim §3.4) but never an opaque ground that silently hides the canvas — if a section needs opacity, it is a design decision recorded here.
- **Sole opaque exception:** the cream research paper panel (§2.4, §3.6) is intentionally opaque and neutral; the field disperses behind it (§4.4) and rendering may pause when it covers >92% of the viewport (§4.6).
- Nav/frame layers sit above content (`z-index` 10/20) and are the only fixed interactive layers.
- Static tier: the poster image occupies the same fixed background layer with the same composition; swapping canvas↔poster never shifts layout.
- Pointer position is read from `window` events (mouse) and the hero layer (touch); the hit-tested layer carries `touch-action: pan-y` (§3.2). One renderer, one scene, one camera, reused across all sections. No per-section canvases, no second WebGL context, no Vanta/liquid/glass shaders stacked on top (DNA-1). Geometry is points and lines only — no lit meshes, no textures larger than a generated sprite, no model files. This is what makes 60 fps possible on integrated graphics from 2011.

### 4.2 Renderer and camera

- `WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: false })`. Antialias off: points are round sprites, edges are dither by design; MSAA is wasted fill rate on this hardware.
- Clear colour `#050807` exactly matching `--ground`, so canvas/DOM seams are invisible.
- `setPixelRatio(Math.min(devicePixelRatio, tierCap))` — tier caps in §4.6. Never uncapped. Resize handler debounced 150ms; on mobile, ignore height-only resizes under 120px (URL-bar show/hide) to prevent layout thrash and field jumps.
- Camera: `PerspectiveCamera(42, aspect, 0.1, 60)`, position `z = 14`, slight `y = 0.4`. Field of view fixed; responsive framing achieved by scaling the field group (`group.scale`) per breakpoint, not by moving the camera unpredictably. Camera parallax: pointer offset lerped (0.04) to max ±0.35 units x, ±0.22 y — subtle instrument drift, disabled in reduced tier and reduced-motion.
- Colour management: `renderer.outputColorSpace = SRGBColorSpace`; point colours specified in sRGB hex and converted once at init. No tone mapping (points are emissive by nature; ACES would dull the phosphor).

### 4.3 The point-field (the hook)

- Geometry: `BufferGeometry` with pre-allocated `Float32Array` attributes: `aFrom` (morph source), `aTo` (morph destination), `aSeed` (per-point random 0–1), `aSize`, and **`aColumn` (explicit project-column index 0–4, −1 = none; Revision 2 — column membership is data, never inferred from seed bands)**. `position` attribute is required by Three.js and mirrors `aFrom` at init; the shader reads `aFrom`/`aTo`. One draw call. Counts by tier (§4.6): full 6,000; reduced 3,000; mobile-full 3,500; static 0 (poster image).
- **Seven-state morph data model (Revision 2, replaces any single-target scheme):** CPU side holds **7 precomputed `Float32Array` state arrays** (one per section state §4.4, each count×3 floats) plus the `aColumn` array. GPU side holds only `aFrom` and `aTo`. A **transition controller** owns state: `currentState`, `targetState`, `progress` (0–1), direction, and the active tween/scrub. On transition start it copies the *current interpolated positions* (computed CPU-side from the two active state arrays at current progress, or tracked as the last written `aFrom`/`aTo` pair + progress) into `aFrom`, copies the destination state array into `aTo`, resets progress, and drives `uMorph`. **Interruption/reversal:** if scroll reverses or a new section wins mid-transition, the controller re-bases from the current interpolated position exactly as above — points never snap back to a state origin, never jump, and progress never runs backwards through a stale pair. Attribute uploads happen only on transition start (`needsUpdate` once per buffer), never per frame. Scrubbed transitions map scroll progress to `uMorph` through the same controller, so scrub and tween paths cannot diverge.
- Material: `ShaderMaterial`, additive blending off (normal blending with alpha; additive over near-black washes to white-green and breaks the calm ground), `depthWrite: false`, `transparent: true`.
  - Vertex: morph `mix(aFrom, aTo, stagger)` where `stagger = smoothstep(aSeed*0.35, 0.65+aSeed*0.35, uMorph)` (edges always ascending — see fragment rule below); pointer repulsion in world space (uniform `uPointer`, radius uniform, strength eased in JS); idle drift `sin(uTime*0.35 + aSeed*6.283) * 0.045` on y, `cos(...) * 0.03` on x; point size `aSize * uPixelRatio * (14.0 / -mvPosition.z)`, clamped 1.0–5.0 device px.
  - Fragment: circular sprite via `gl_PointCoord` distance, hard-ish edge via **`1.0 - smoothstep(0.38, 0.5, d)`** for dither character. **GLSL rule (Revision 2, critical): `smoothstep` with `edge0 > edge1` is undefined behaviour in GLSL ES — reversed-edge calls like `smoothstep(0.5, 0.38, d)` may return garbage on some drivers (notably mobile GPUs) even if they appear to work on desktop. Every smoothstep in every shader in this project uses ascending edges, inverted arithmetically where a falloff is needed. `tools/check.mjs` greps shader strings for the reversed pattern as a backstop.** colour mix `--phosphor-dim → --phosphor → --phosphor-bright` by per-point seed + repulsion proximity (points near pointer brighten — the light responds). Alpha 0.55–0.95 by seed; far points dimmer.
- Distribution (hero state): points sampled in a flattened ellipsoid shell (radii x 7.5, y 3.6, z 1.6) biased to the right half of the viewport on desktop (centre offset x +2.2), centred and behind the name on mobile with alpha reduced to 0.6× so type stays legible. Density falls off at edges (rejection sampling by radius²) — a field, not a rectangle of confetti.
- Pointer repulsion: radius 140px desktop / 90px touch converted to world units at field depth; displacement max 0.55 units, spring return handled by easing the uniform strength and per-point offset decay in shader via `uPointerStrength` lerped in JS (attack 0.25, release 0.06). Points brighten within radius. This is the signature; tune it until it feels like disturbing phosphor dust, not like a magnet demo.
- Performance guards: no per-frame allocation (reuse vectors), 7 state arrays precomputed at init CPU-side (7 × 6,000 × 3 × 4 B ≈ 504 KB Full; ≈252 KB at 3,000 Reduced — counted in the §7.1 memory split), GPU holds only `aFrom`/`aTo` (≈144 KB Full), `uTime` paused when tab hidden or canvas fully covered by paper panel.

### 4.4 Section states (morph targets)

ScrollTrigger scrub (or IntersectionObserver + GSAP tween where scrub is wasteful) drives `uMorph` and group transform between states. Morph duration scrubbed over the section boundary (start `top 85%`, end `top 35%`), easing `power2.inOut` on the scrub progress. States:

| Section | Field state | Group transform | Alpha |
|---|---|---|---|
| 01 Hero | Ellipsoid shell, right-biased | x +2.2, scale 1.0 | 1.0 |
| 02 About | Flattened topographic wave plane (grid-sampled sine field, low amplitude) | y −1.8, rotX −0.5, scale 1.15 | 0.55 |
| 03 Work | Vertical index columns: points snapped to 5 column lines (one per project), active column brightens | x +3.4, scale 0.9 | 0.5 |
| 04 Research | Field disperses to sparse dust, near-still | scale 1.3 | 0.22 (paper panel owns the section) |
| 05 Stack | Grid lattice, points on exact 0.5-unit grid, axis lines brighter | y 0, scale 1.0 | 0.45 |
| 06 GSoC | Ring/orbit: torus-sampled ring + centre cluster (gear/dial echo) | x +2.6, slow rotation 0.02 rad/s | 0.85 |
| 07 Contact | Field settles to a low horizon line of points, blinking cursor cluster at left | y −2.6 | 0.6 |

Active project column brightening (03): uniform `uActiveColumn` (−1 none, 0–4 project) set on row hover/expand; shader brightens points where `aColumn == uActiveColumn` (explicit attribute, §4.3 — seed-band inference is banned: it couples visual state to randomness and breaks when counts change by tier). Cheap, meaningful, no extra geometry. Points not in any column carry `aColumn = -1` in every state; column assignment is defined by the Work-state generator and preserved across states so brightening survives morphs.
Ring rotation (06) is the only continuous rotation on the page, 0.02 rad/s — one revolution per ~5 minutes. Calm.

Alternative considered: a wireframe watch/gear mesh for Continuum of Time / GSoC. Rejected for v1: mesh + lighting + normals cost more, read generic, and break the points-only language. The ring of points says "dial" in the site's own material. Revisit only if frame budget shows >40% headroom on his machine.


### 4.5 Lines, grid, and secondary geometry

- One `LineSegments` object: faint coordinate grid behind stack section + registration ticks, colour `--phosphor-dim`, opacity 0.18, ≤400 segments, visible only in states 02/05 (opacity tweened). No other line work.
- No post-processing. No bloom (UnrealBloomPass is banned on this hardware and would create the glowing-blob slop tell), no DOF, no film pass. Glow is faked in the point sprite (soft edge + bright core) at zero extra passes. Vignette is a CSS radial gradient overlay at 12% — one composited layer, static.
- Fog: none. Depth is faked by alpha/size falloff in shader.

### 4.6 Tiers, detection, degradation order

| Tier | When | Points | DPR cap | Pointer repulsion | Parallax | Cursor ring |
|---|---|---:|---:|---|---|---|
| Full | Desktop fine-pointer, WebGL2 verified, no reduced-motion, **and** device checks pass (below) | 6,000 | 1.5 | Yes | Yes | Yes |
| Reduced | **Default for unknown/weak devices**, all mobile, coarse pointer, or FPS guard tripped | 3,000–3,500 | 1.25 | Touch-drag only | No | No |
| Static | No WebGL, `prefers-reduced-motion: reduce`, Save-Data on, or FPS guard tripped twice | 0 — static dither poster (WebP ≤60 KB, same composition) | — | No | No | No |

- **Detection order at boot (Revision 2 — conservative by default):** (1) `prefers-reduced-motion: reduce` → Static immediately, no canvas created. (2) Save-Data (`navigator.connection.saveData`) → Static. (3) **Explicit WebGL2 test** — create a test context with `canvas.getContext('webgl2')`; Three.js dropped WebGL1 support in r163, so a WebGL1-only device cannot run the vendored build at all: no WebGL2 → Static poster, no Three.js download. Never attempt WebGL1 fallback rendering. (4) Start in **Reduced** unless *all* Full checks pass: fine pointer (`matchMedia('(pointer: fine)')`), viewport ≥1024px, `deviceMemory` (where exposed) ≥4, and no data-saver. **`navigator.hardwareConcurrency` reports logical processors (threads), not physical cores, and is a weak proxy on old hardware — it may be logged for the perf record but must never be the sole gate for Full; an i3-2nd-gen reporting 4 logical processors is exactly the machine Full must prove itself on via the FPS guard, not via core count.** Unknown signals resolve to Reduced, never Full. (5) FPS guard may then downgrade further (below); it never upgrades.
- **No auto-escalation:** once downgraded in a session (guard, resize to mobile, context loss), the tier never rises again that session — no oscillation, no surprise jank. A fresh load re-runs detection.
- **Developer override:** `?field=full|reduced|static` query parameter forces a tier for testing on his machine/phone; it is documented in README, ignored for normal visitors (no UI), and the frame readout shows the forced tier truthfully (`FIELD: REDUCED (FORCED)`).
- FPS guard: rolling average frame time over 90 frames after 2s warm-up; if avg > 22ms (≈ <45 fps) in Full → drop to Reduced (rebuild buffers at lower count, DPR 1.25); if still > 26ms → Static (fade canvas out 400ms, poster in). Guard runs once per session, never oscillates upward (no auto-escalation, above). **Reduced or Static on his i3/4GB machine is correct behaviour, not failure** (§11 Phase 3): the guard doing its job on weak hardware is the design working. Log tier to console and frame readout (`FIELD: REDUCED`) — instrumentation honesty.
- Degradation order when anything must go: (1) glass blur, (2) cursor ring, (3) parallax, (4) point count, (5) pointer repulsion, (6) canvas entirely. Content, typography, and index interaction are never degraded.
- Pause rules: `visibilitychange` hidden → stop rAF. Canvas covered >92% by paper panel → pause. Hero off-screen and morph settled → render at 30 fps cap (skip alternate frames) in states 04/05; full rate in 01/03/06 where interaction lives.

### 4.7 Explicitly banned 3D techniques (with reasons)

240-frame image-sequence scrubbing (bandwidth/memory trap; saved three times, still wrong for phones); fluid simulation; refractive/liquid glass shaders; particle counts above 8,000; per-section canvases; model loaders (GLTF) in v1; physics engines; shader backgrounds from library roundups (Vanta etc.) stacked under the field; bloom/post chains; auto-rotating hero objects; mouse-trail particle emitters. Each either breaks the frame budget, the one-hook rule, or both.

---

### 4.8 Particle wordmark state (Revision 3)

One additional morph state (state 08, CPU array +72KB Full / +36KB Reduced, inside §7.1 memory split renegotiated in perf-log if needed): points form `SL—26` (≤6 glyphs) sampled from an offscreen 2D canvas (alpha>128 threshold, per-sample jitter to kill grid), driven through the existing transition controller (§4.3) — no new renderer, no new draw call, same aFrom/aTo path. Triggers: idle 45s (§3.12) and terminal command `whoami --field` (§5.9 A4). Never on load, never gating the DOM name (real HTML headline always present). Reduced: same state at 3,000 points, letters thinner but legible — verify on phone; if illegible, Reduced idle forms a ring instead (record in perf-log). Static/reduced-motion: no state, poster unchanged. Cost: ≈1.5KB JS sampling code, zero per-frame CPU beyond existing uniforms.

## 5. Motion system

### 5.1 Easing and duration tokens

| Token | Curve | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` / GSAP `power4.out` | Reveals, entrances |
| `--ease-inout` | `cubic-bezier(0.65, 0, 0.35, 1)` / `power3.inOut` | Expansions, morphs, wipes |
| `--ease-spring` | GSAP `elastic.out(1, 0.55)` sparingly; CSS `cubic-bezier(0.34, 1.56, 0.64, 1)` | Press release, pill glide overshoot, success check |
| `--ease-linear` | linear | Progress line, clock, scrubbed morphs only |

Durations: micro (hover/press) 120–180ms; state change 220–320ms; reveal 600–900ms; expansion 480–560ms; page/section transition 640–800ms; preloader total ≤1400ms. Nothing interactive waits >400ms to *respond* (DNA-3); long animations must show immediate feedback in the first 100ms (press sink, pill start, row background).

### 5.2 GSAP usage rules

- **Module format decision (Revision 2): ES modules everywhere, vendored and pinned.** GSAP core + ScrollTrigger are vendored as ESM builds (`assets/vendor/gsap.esm.js`, `assets/vendor/ScrollTrigger.esm.js`, exact version recorded in README and in a header comment in each file) and imported via the same importmap as Three.js (`three`, `gsap`, `gsap/ScrollTrigger`). **Ordered classic `<script>` tags are not used, and the two formats are never mixed** — mixing breaks load-order guarantees and duplicates instances. No CDN at runtime. If a future GSAP version drops ESM builds, the fallback decision is recorded in README before any format change, not improvised mid-build.
- GSAP core + ScrollTrigger only. Flip plugin only if index expansion needs it (measure first; a height tween with `will-change: height` removed after is usually enough). No SplitText club plugin dependency: text splitting is hand-rolled (lines via authored spans; chars only for mono decode, ≤40 chars).
- Register ScrollTrigger once; `ScrollTrigger.config({ ignoreMobileResize: true })` to survive iOS URL-bar resizes. Reveals `once: true`. Scrub only: canvas morphs, stacking sections, progress line, timeline fill. Everything else is triggered tweens.
- Animate `transform` and `opacity` only, plus `clip-path` for reveals/wipes and `height` for the index expansion (single element at a time). Never animate `top/left/width` in loops, never animate `filter: blur()` over areas larger than a thumbnail (blur-as-glue is for small swaps: icon crossfade blur 4px→0 over 180ms is allowed; full-section blur is banned).
- `will-change` added on animation start, removed on complete. No permanent `will-change` on the canvas or sections.
- Smooth scrolling library (Lenis etc.): **not in v1.** Native scroll + ScrollTrigger is lighter, respects user settings, and avoids hijack complaints on phones. Alternative if scroll feel is judged lacking on his machine: Lenis with `lerp: 0.09`, disabled on touch and reduced-motion — but it must earn its ~12 KB and QA cost in a measured comparison, not by fashion.

### 5.3 Text reveal patterns

- Headline: authored line spans inside overflow-hidden wrappers; y 110%→0, rotate 1.2°→0 (origin left), 850ms `power4.out`, stagger 90ms. Once per section.
- Mono decode/scramble: eyebrow labels and status readouts only; charset `01<>/\\#=+*`; 28ms per character step, total ≤480ms; final text is real text in DOM from the start (scramble is visual overlay via JS text mutation with `aria-label` holding the true string; screen readers never hear gibberish).
- Letter roll on nav/link hover: duplicate label translates y −100% with per-letter stagger 12ms, 240ms total. Desktop fine-pointer only.
- Underline draw: links get 1px phosphor underline scaling x 0→1 origin left on hover/focus, 220ms; visited links `--phosphor-dim` underline at rest.

### 5.4 Buttons and magnetic behaviour

- Primary button: pill, `--phosphor` background, `--ground` text, mono label 13px uppercase, padding 14px 26px, min-height 48px. Hover: background `--phosphor-bright`, translate y −1px. Press: scale 0.97, 90ms. Magnetic (desktop fine-pointer, primary + back-to-top only): translate toward pointer up to 6px button / 3px label (layered depth), lerp 0.2, release spring back 420ms. Magnetic radius 72px beyond button bounds. Disabled under reduced-motion/touch.
- Secondary: hairline border pill, transparent ground, `--text` label; hover border `--line-strong`, background `--panel`.
- Text links: phosphor, underline draw (§5.3), arrow `↗` translates (+2px, −2px) on hover.

### 5.5 Hover states (desktop) and their touch equivalents

Every hover effect has a tap/focus equivalent; nothing essential is hover-only (DNA-11). Index row hover thumbnail ↔ tap expands. Magnetic button ↔ press sink. Cursor ring label ↔ visible button label already present. Card/row lift (translate y −2px + border brighten) ↔ `:active` sink. Image frame hover: dither overlay opacity 10%→4% (image clarifies) ↔ expanded state shows clarified image by default on touch.

### 5.6 State matrix (mandatory, every interactive element)

Default, hover (fine pointer), focus-visible (2px phosphor ring), active/pressed (sink/scale), disabled (40% opacity + `aria-disabled` + reason in adjacent mono text — disabled without reason is banned), loading (label replaced by mono `WORKING…` + 1px progress sweep; element `aria-busy`, double-submit prevented), success (check draw + label change, revert after 1.6s), error (error colour + message text, never colour alone). Copy-email button implements loading→success; contact links implement focus/active; index rows implement expanded/collapsed; nav implements active-section. If an element cannot implement its states, it is not interactive — make it text.

### 5.7 Marquee, ticker, ambient loops

- No marquee (0/91 evidence). **Ambient budget (Revision 2): at most 3 simultaneous ambient animations on screen, counted per viewport.** Hero count is exactly 3: scroll cue line 1.8s, point-field breath 4s, IST clock 1s tick (text update, no layout). The nav status dot is static (pulse removed in Revision 2 — it was the fourth). Ring rotation 0.02 rad/s (GSoC section) replaces the scroll cue there, keeping that viewport at ≤3. Everything else moves only in response to the user. Any new ambient loop must name which existing loop it replaces.

---


### 5.8 Premium micro-interaction inventory + synthesized sound (Revision 3)

Premium = every state exact (DNA-3, §1.7). Inventory, each with touch/focus equivalent and reduced-motion behaviour: nav pill glide (asymmetric 180/260ms) + letter-roll labels (20–40ms stagger); mono scramble-decode on labels only, charset `█▓▒░01<>/`, ≤600ms, real text in DOM; magnetic primary CTA only (≤6px, spring release — the sole elastic use); index row hover (numeral axis-expand §2.6 + thumbnail lerp + column brighten §4.4) ↔ tap expand; link underline draw + arrow translate; copy button loading→success check-draw; terminal typing 28ms/char once, skippable; cursor annotation ring with typed label (`OPEN`/`DRAG`/`COPY` typed char-by-char at 24ms, native cursor never hidden, fine-pointer only, 60–120ms follow lag cap); image dither-resolve on hover/focus (overlay 10%→4%, §5.5); view-transition morph for 404↔home where supported (`@view-transition`, free fallback), dither wipe reserved for work→research paper rise. Hover colour 200–300ms, small moves 300–450ms, reveals 600–1,000ms (99-site medians); nothing interactive waits >400ms to respond.

**Sound (opt-in, off by default):** Web Audio synthesized only, zero audio assets (Paper Fury precedent). Visible mono toggle `SOUND: OFF/ON` in nav/footer, persisted in localStorage, AudioContext created/resumed only inside a user gesture. Palette: keyclick = square blip, freq by element type (nav 880Hz, row 540Hz, primary 660Hz), gain 0.12→0.001 over 120ms; index rows ascend a scale as you move down the list; morph/expand confirm = two-note (660→990Hz, 90ms apart); error = 160Hz triangle, 140ms. Global cooldown 120ms (≤8 tones/sec). `navigator.vibrate(15)` sync on tap where available. Cost ≈2KB JS, negligible CPU. Reduced-motion does not force sound off (separate sense), but first visit is always silent.

### 5.9 Controlled absurdity catalogue (Revision 3)

One absurd rule violated per viewport, deadpan, identity-serving, each with cost + fallback. Maximum three absurd moments *discoverable* per visit path; none in first 3 seconds (§3.11), none gating content.

| ID | Moment | Mechanic (exact) | Cost | Fallback |
|---|---|---|---:|---|
| A1 | Name folds like paper | On hero scroll-exit, name lines fold on horizontal creases (clip-path strips rotateX 0→-72°, stagger 60ms, origin top) as if the poster is being folded away; reverses on scroll-up. Paper Fury/paper-panel identity. | ≈0.8KB JS/CSS | Reduced-motion/Static: plain fade. Mobile: fold only second line. |
| A2 | Cursor types Paper Fury words | Fine-pointer trail: every 140px of pointer travel, a mono word from the game list (`HIT JAB ZIP SNAP FLASH…`) stamps at pointer, phosphor, fades 900ms, max 6 alive, pool reused. Hero + work sections only. | ≈1KB JS | Touch/reduced: absent. Never over text inputs. |
| A3 | Section numbers argue | Frame readout on revisit: second entry to a section appends deadpan mono aside (`03 / WORK — AGAIN.`; third: `03 / WORK — STILL HERE.`). Session-only counter, truthful. | ≈0.4KB | Static text if JS off. |
| A4 | Working terminal | Contact terminal gains real input: `help work research gsoc contact clear gravity roll sound whoami --field sudo hire-swapnil`. History ↑/↓, tab-complete, visible command buttons parity for phone/recruiter, aria-live output. `sudo hire-swapnil` → `permission granted` + contact links. Unknown command → honest error + `help` hint. | ≈4KB JS | No-JS: static lines + links (§3.9). Input ≥16px (no iOS zoom). |
| A5 | Gravity flip | Terminal `gravity` or Konami code: content blocks fall with simple 2D physics (velocity, floor bounce, rotation ≤8°) into a heap; `reset` button + Esc restores exactly. One deliberate trigger, obvious exit. | ≈2KB JS | Reduced-motion: mono line `GRAVITY: OFF (REDUCED MOTION)`, no physics. |
| A6 | Barrel roll | Terminal `roll`: page rotate(360deg) 4s expo-in-out, stays live/clickable. | ≈0.2KB | Reduced-motion: refused with mono line. |
| A7 | Evasive joke button | Footer `HIRE SOMEONE ELSE` button dodges pointer up to 3 times (translate ≤120px, never off-screen), then surrenders, relabels `FINE. HIRE SWAPNIL.` linking contact. Keyboard/touch: always clickable, first try. | ≈0.6KB | Reduced-motion: no dodge, joke in label only. |
| A8 | Scroll depth readout | Frame corner: `DEPTH 1,240 LINES · SIGNAL 98%` from real scroll position/section. Turns scrollbar into instrumentation; values true. | ≈0.3KB | Hidden mobile (nav readout only). |

Banned absurdity: Matrix rain, random glitch shakes, fake errors, jump-scares, autoplay anything, jokes at the visitor's expense, absurdity that delays reading. If a moment cannot state its identity reason in one sentence, it is cut.

## 6. Responsive specification

### 6.1 Breakpoints

| Name | Range | Grid | Key changes |
|---|---|---|---|
| Mobile | <640px | 4 col, gutter 16, frame padding 20 | Nav collapses; name 13vw; field centred, alpha 0.6×; index meta wraps; paper rotation 0; timeline vertical; frame layer minimal |
| Tablet | 640–1023px | 6 col, gutter 20, padding 40 | Nav full if fits, else collapsed at <860px; fact rail 2-col; index thumbnail hidden (no hover assumption) |
| Desktop | 1024–1439px | 12 col, gutter 24, padding clamp to 72 | Full frame layer; cursor ring; magnetic buttons; row thumbnails |
| Wide | ≥1440px | Content capped 1440, centred | Frame labels move to viewport edges; field scale +10% max; no stretching type beyond clamp maxima |

Breakpoints are content-driven: if the nav pill row wraps or the name collides with the fact rail at a given width, that width becomes a breakpoint regardless of device folklore. Test widths: 320, 360, 390, 430, 768, 860, 1024, 1280, 1440, 1920. Test heights: short landscape phone (390×844 rotated) — hero must not trap scroll or clip buttons; allow hero to exceed 100svh in landscape.

### 6.2 Viewport units and iOS Safari specifics

- Hero height: `min-height: 100svh` with `100vh` fallback declared first. `svh` (small viewport) prevents URL-bar resize jumps; `dvh` is used only where dynamic resizing is desired (none in v1). Never `100vh` alone for full-screen sections on mobile.
- Safe areas: `padding: env(safe-area-inset-top)` on nav, `env(safe-area-inset-bottom)` on footer/contact; `viewport-fit=cover` in meta viewport. Frame labels respect insets on notched phones.
- No zoom traps: body text ≥16px, inputs (if any) ≥16px font-size, `maximum-scale` never set, user scaling never disabled. Tap targets ≥48×48px, spacing between targets ≥8px.
- `touch-action: pan-y` on the hit-tested hero layer (canvas is `pointer-events: none`, §4.1) so vertical scroll always wins; horizontal gestures are never required for content. No hover-dependent disclosure. `-webkit-tap-highlight-color: transparent` + real `:active` states.
- iOS backdrop-filter: glass nav uses `-webkit-backdrop-filter` prefix; if unsupported, solid `rgba(5,8,7,0.92)` fallback via `@supports`. Test on actual iOS Safari if accessible; otherwise simulate and keep fallback respectable.
- Font loading on iOS: `font-display: swap` with metric-matched fallback (§7.4) to avoid layout shift; preload only the display font subset.
- ScrollTrigger `ignoreMobileResize: true`; resize handler ignores height-only changes <120px on touch devices.

### 6.3 Touch behaviour summary

Tap = expand/commit in two stages (§3.5); drag on hero = point repulsion without scroll hijack; long-press = nothing (no hidden gestures); pinch = browser zoom, untouched; swipe = native scroll only, no custom swipe carousels in v1. Every desktop delight has a touch equivalent or is honestly absent, never broken.

---

## 7. Performance budget

### 7.1 Budgets (hard caps, measured on his machine + mid phone)

| Asset / metric | Budget | Notes |
|---|---:|---|
| HTML (gzip) | ≤28 KB | Semantic, content-complete without JS |
| CSS (gzip) | ≤22 KB | One file, tokens + components, no framework |
| JS total (gzip) | ≤240 KB | Three.js core module is the whale; see §7.3 |
| — of which app code | ≤35 KB | Modules: boot, field, scroll, index, nav, clock |
| Fonts (woff2 subsets, total) | ≤120 KB | Display + Inter + Plex Mono, Latin + needed glyphs |
| Hero poster / fallback (WebP) | ≤60 KB | Static tier + social preview source |
| Project screenshots | ≤90 KB each, ≤450 KB total | 1280w WebP, lazy below fold |
| Grain + dither tiles | ≤24 KB total | Generated tiles, reused |
| Total initial transfer (hero interactive) | ≤720 KB | Fonts + CSS + JS + poster; screenshots excluded (lazy) |
| LCP (mid Android, 4G throttled) | ≤2.5s | LCP element = hero name text, not canvas |
| CLS | ≤0.05 | Font metric matching, reserved image aspect ratios |
| INP | ≤200ms | Index expand, menu open, copy button |
| FPS hero, i3/4GB | ≥50 fps sustained **if Full tier is active**; Reduced/Static on this machine is correct guard behaviour, not a budget failure | FPS guard drops tier below ~45 (§4.6); report actual tier + fps, never force Full to hit the number |
| FPS scroll, mid phone, Reduced | ≥45 fps | No long tasks >50ms during scroll |
| Memory — CPU geometry (7 state arrays + aColumn/aSeed/aSize) | ≤0.65 MB Full (504 KB states + ~72 KB aux); ≤0.35 MB Reduced | Precomputed once, no per-frame allocation |
| Memory — GPU vertex buffers (aFrom/aTo + aux attributes) | ≤0.25 MB Full | Uploads only on transition start (§4.3) |
| Memory — framebuffer drawing surface | Report actual: e.g. 1920×1080 CSS at DPR cap 1.5 = 2880×1620 device px × 4 B ≈ **18.7 MB** single buffer; with compositor double-buffering ≈ **37.4 MB** — this, not geometry, is the real canvas memory cost | `alpha:false`, no depth/stencil (§4.2) keeps it to colour only; DPR cap is the control |
| Memory — total page (JS heap + buffers + images decoded) | No leak across section morphs or 5-minute scroll; heap growth after warm-up ≤10 MB | Measured in devtools on his machine, recorded in perf-log |

### 7.2 Loading order

1. HTML with critical CSS inlined? No — one CSS file, `media` normal, is fine at ≤22 KB gzip; inlining complicates caching. Preload display font + CSS. 2. Fonts swap in. 3. App JS as ES modules, `defer` semantics by default; Three.js imported dynamically after first paint + idle (`requestIdleCallback` with 1200ms timeout fallback) so text LCP never waits for WebGL. 4. Screenshots `loading="lazy" decoding="async"` with width/height attributes. 5. Poster image only fetched in Static tier or as `og:image` (not both paid by every visitor: poster `<img>` is injected by JS only when tier = Static).

### 7.3 Three.js size strategy

**Vendor it** (Revision 2: the CDN alternative is removed — runtime third-party dependency contradicts ENG-2 and his local-first workflow) (`assets/vendor/three.module.min.js`, pinned version noted in README) — GitHub Pages serves it same-origin, no third-party dependency, works offline in his local test, and version is under his control. Trade-off: repo carries ~600 KB minified (~150 KB gzip) and updates are manual. Given his local-first workflow (tunnel testing), vendoring wins. Import only core `three` — no examples/jsm addons in v1 (no OrbitControls, no postprocessing, no loaders). GSAP core + ScrollTrigger vendored as pinned ESM builds the same way (§5.2). Total JS budget above assumes this; if vendored Three.js+GSAP gzip alone exceeds the 240 KB cap at the pinned versions, the cap is renegotiated in writing in perf-log with measured numbers — never silently exceeded and never met by dropping to a CDN.

Code splitting: `boot.js` (tier detection, nav, clock, reveals) loads immediately; `field.js` (Three.js scene) dynamic-imports on idle **only after the WebGL2 test passes** (§4.6 — WebGL1-only devices never download Three.js); `index-rows.js` (expansion logic) loads with boot (small, interaction-critical). No bundler; native modules + importmap for `three`, `gsap`, `gsap/ScrollTrigger` specifiers.

### 7.4 Font strategy

Self-host subsetted woff2 (Latin basic + punctuation + `·—↗↓°` glyphs), `font-display: swap`, preload display font only. Fallback metric matching via `size-adjust`/`ascent-override` on `@font-face` for fallback families so swap causes ≤0.02 CLS. Variable fonts subsetted to used weight ranges. If total exceeds 120 KB, drop Inter to system stack first (display + mono carry identity; body sans is replaceable), never drop mono.

### 7.5 Image pipeline

Screenshots: capture at 1600w, grade (§2.1), export WebP quality 78, 1280w + 800w srcset, `sizes` matched to layout. Paper Fury cover/brand assets already exist (1260×1000 cover, 1920×800 banner, icons) — reuse, do not regenerate. OG image: 1200×630 static composition (name + field poster + mono status), ≤120 KB. Favicon: phosphor `SL` dither mark, SVG + 32px PNG + 180px apple-touch. No image above 1600w, no PNG screenshots, no autoplay video in v1 (a muted hero video is the classic budget-killer; the point-field is the hero motion).

### 7.6 Testing checklist on his hardware (run every phase, §11)

On the i3/4GB Mint machine, Chrome/Firefox, macOS theme running, VS Code open (real load): cold load timing, hero FPS (devtools meter + FPS guard readout), scroll through all sections watching for jank, index expand/collapse ×10, resize drag, tab-hidden pause. On Android phone: 4G + Wi-Fi loads, tap targets, URL-bar scroll behaviour, expand rows, copy email. iOS Safari if accessible: svh hero, glass fallback, no zoom on tap, safe areas. Lighthouse mobile as a sanity floor, not the goal. Record numbers in `docs/perf-log.md` per phase; regressions block the phase.

---


### 7.7 Premium cost ledger (Revision 3)

Every Revision 3 addition, priced against §7.1 caps. Total added JS ≈11KB gzip (absurd catalogue ≈9.3KB raw across A1–A8, sound ≈2KB, axis coupling ≈0.5KB, wordmark sampling ≈1.5KB, console/print/404 negligible) — inside the ≤35KB app-code cap only if boot/field/index stay lean; if app code exceeds cap, cut order is A5 gravity → A2 trail → A7 evasive → sound, never honesty/accessibility code. Fonts: instanced Archivo + mono ≤80KB target inside ≤120KB cap. No new images, no audio files, no new libraries, no extra draw calls, no extra WebGL contexts. Per-frame CPU additions: one headline axis re-shape (scroll only), cursor trail pool (pointermove only), terminal/idle are event-driven. GPU: unchanged point counts; state 08 array is CPU memory only. Any feature that cannot be priced here does not ship.

## 8. Accessibility

- Contrast: ratios in §2.1 verified at build; text over canvas/field always has ground or scrim behind it (hero lead sits on `--ground` gradient scrim from left, 0→72% over 55% width, so field brightness never eats text). Paper panel ink `#141414` on `#EDE6D6` ≈ 14.8:1.
- Keyboard: full traversal in DOM order, skip-link first, visible focus (§2.5), index rows operable (§3.5), menu Esc-close + focus trap + return focus, no keyboard traps elsewhere, canvas never focusable, no `tabindex` above 0.
- Screen readers: semantic landmarks (`header/nav/main/section/footer`), one `h1` (name), section `h2`s, index as list with disclosure buttons, status labels as text (not colour alone), decorative canvas/frame `aria-hidden="true"`, scramble text with true `aria-label`, clock `aria-hidden` (a ticking clock must not announce), live region only for copy-success (`aria-live="polite"`, one message).
- Motion: `prefers-reduced-motion: reduce` → Static tier, no preloader animation, no parallax/magnetic/cursor ring, reveals become instant opacity, typing effect instant, ambient loops stopped. This is a first-class rendering, designed, not a broken one.
- High contrast / forced colours: `@media (forced-colors: active)` — remove glass/grain/field poster, borders become `CanvasText`, focus ring `Highlight`, status dots get text labels (already present). Test in Windows forced-colours emulation if available.
- Touch/pointer: targets ≥48px (§6.2), hover never essential (§5.5), drag alternatives for every pointer-force effect.
- Content: plain language (§9), link text meaningful out of context (`Paper Fury on itch.io`, not `click here`), alt text describing screenshots' content, not "image of".

---

## 9. Content specification

### 9.0 CONTENT.md — single source of truth (Revision 2)

All factual content lives in **`CONTENT.md` at repo root**, owned and approved by Swapnil. HTML copy, `data.js` metadata, meta tags, JSON-LD, and README claims are derived from it; if any surface disagrees with CONTENT.md, CONTENT.md wins and the surface is fixed. The coding agent may draft CONTENT.md structure and mark gaps, but **may not fill factual gaps by invention**. Required contents and current open items:

- Identity: name, location, college, branch/semester (**Sem 4, Computer Technology, GP Solapur** — his direct statement 2026-12-18; any external review claiming first-year/second-semester is stale and wrong), one-line lead (his final wording).
- Contact: public email **only if he supplies and approves one** (never invented/guessed/scraped); GitHub/itch/Instagram handles (on record §9.5); LinkedIn only after setup.
- Canonical URL: taken from the actual GitHub Pages configuration of `portfolio-3d` at Phase 0 (custom domain if configured, else the `github.io` URL) — never assumed in meta/OG/JSON-LD before inspection (§13).
- Projects: per-project fields §9.3, status labels, verified links, screenshot alt text.
- Research: final titles, status, abstracts, length/pages — **placeholders until he supplies the material**; placeholder text is visibly marked and never rendered as fact (§9.4).
- Skills: proficiency mapping per item (§3.7 open list) — owner-supplied only.
- GSoC: potential target orgs wording (§3.8), timeline dates, preparation facts.
- Claims register: every numeric/factual claim on the page listed with its basis (e.g. "more than 330 students" ← 112+109+~115). **"Craft over comfort" and similar lines are voice, not factual claims, and may be used only as his approved wording — never presented as a verifiable fact or attributed motive he has not stated.**
- Banned-words list for `check.mjs` (published/publication/journal/presented until true, §9.4).

Phase 0 is not complete until CONTENT.md exists with open items explicitly listed; later phases may ship with marked placeholders only where §9 allows, never with invented facts.

### 9.1 Voice

Professional, clean, short, direct. Dry humour maximum once per section, earned by facts. No nickname theatre, no "passionate developer crafting digital experiences," no buzzword soup. Fifth-grader clarity for claims; precision for numbers. He writes final copy in his own words; this section gives structure, facts, and banned phrasings — drafts below are scaffolding to rewrite, not text to paste unexamined (his words must be his, especially anywhere near GSoC).

### 9.2 Hero and about copy guidance

- Eyebrow: `COMPUTER TECHNOLOGY · GP SOLAPUR · SEM 4`.
- Lead (one sentence, ≤52ch target, rewrite in his voice): builds games, systems, and open-source proof from Solapur — on a 2nd-gen i3 with 4GB RAM. (Fact-check: machine, place, sem — all true. A closing phrase like "craft over comfort" is voice, not fact: include only if he approves the exact wording in CONTENT.md, §9.0.)
- About headline options: `BUILDS PROOF, NOT NOISE.` / `PROOF OVER STIPEND.` / `SMALL MACHINE. REAL WORK.` Primary: first. Fact rail per §3.3.
- Banned: "passionate," "innovative solutions," "cutting-edge," "leveraging," "results-driven," any skill percentage, any user/download count not verified at ship time.

### 9.3 Project card fields (exact)

Per project: index, title, status label, year, stack (≤4 items), 2–3 sentence description (what it is, what he built, what is hard/interesting), ≤4 architecture bullets (verifiable), links (verified live at ship time), screenshot + alt text. Facts on record:
- **Paper Fury** — typing beat 'em up, itch.io live, desktop/Android/iOS, 3 worlds/9 waves, 90-second rush, dojo, 2-player local + online rooms; deterministic 120Hz fixed-step sim, seeded RNG, zero-DOM engine, procedural canvas 1440×810, synthesized Web Audio SFX, PeerJS rooms, PWA offline; 9 Node unit tests + 3 Playwright tests; portal pipeline for Poki/CrazyGames. Inspired by a typing fighting game he loved; built from scratch — never "reverse-engineered," never name the Steam game in public copy.
- **Continuum of Time** — Three.js watchmaking experience, tests + CI, live demo. Automatic-watch love is the honest motivation line.
- **College Portal** — in progress; study material for all three years, weekly leaderboard, browser code editor with compiler; department 112 + 109 + ~115 = 336, copy says "more than 330 students." Status `IN PROGRESS`; no deployment claim the college controls.
- **JARVIS Command Bridge** — Canvas UI, Docker. Describe only what the repo shows at ship time.
- **Cake-Shop** — first published GitHub project, fully hand-coded, no AI tool. Presented with pride, never disparaged, never hidden. It is origin proof.

### 9.4 Research wording rules (hard)

- Status labels: `COLLEGE-SUBMITTED` for the paper unless a journal/conference acceptance exists in writing; `DOCUMENT` / `RESEARCH NOTES` for AI-bubble work as applicable. The words *published, publication, journal, presented* are banned until true. The old portfolio's "1 Paper Published / Published 2026" wording is deleted everywhere, including meta descriptions and README.
- Titles: placeholders `[TITLE TO CONFIRM]` until he supplies them; architecture ships with placeholders visibly marked in code comments, never invented titles rendered as fact.
- Abstracts: two sentences, claim + evidence type, no inflated conclusions. AI-bubble research framed as analysis with sources, source accuracy stated as priority.

### 9.5 Stack, GSoC, contact facts

Stack groups and honesty levels per §3.7; languages C, C++, Java, Python, JavaScript, SQL (Oracle/MySQL); coursework DBMS/PL-SQL, data structures, microprocessor, UI/UX. GSoC: **potential** target organisations MariaDB + Zulip (not confirmed 2027 participants, §3.8), max 2 proposals (2027 rule), full timeline with 23:30 IST deadlines per §3.8, 18+ eligible, 8–12 hrs/week prep alongside Sem 4, proof standard stated. Contact: GitHub `LoharSwapnil807-source`, itch.io `arc-4585` (Paper Fury page), Instagram `@swapnil__h4x`; email only if he supplies and approves it in CONTENT.md (copy-button pattern ready either way; never invented). LinkedIn: dormant — link only after he sets it up; a dead profile link is worse than none.

### 9.6 Meta / SEO / social

Title: `Swapnil Lohar — Builds Proof, Not Noise`. Description ≤155 chars, honest, no published-paper claim. OG/Twitter cards with the 1200×630 image. Canonical URL set from the actual GitHub Pages configuration verified at Phase 0 (§9.0) — never assumed. JSON-LD `Person` with sameAs GitHub/itch/Instagram, jobTitle `Computer Technology Student`, address locality Solapur — no inflated titles. `robots.txt` allow all; sitemap single URL. Analytics: none in v1 (no trackers claim in footer must stay true); if added later, privacy-respecting and footer updated same commit.

---

## 10. Repository structure and hygiene

### 10.1 Target tree

```
portfolio-3d/
├── index.html                  # content-complete without JS
├── CONTENT.md                  # §9.0 single source of truth for all facts/copy
├── README.md                   # §10.5 requirements
├── LICENSE                     # MIT (add; only stickman.-io has one today)
├── .gitignore                  # node_modules, .claude/, .opencode/, *.zip, .DS_Store
├── assets/
│   ├── css/main.css            # tokens → base → components → sections → utilities
│   ├── js/
│   │   ├── boot.js             # tier detection, nav, clock, reveals, frame readout
│   │   ├── field.js            # Three.js point-field (dynamic import)
│   │   ├── index-rows.js       # work index expansion + hash routing
│   │   ├── motion.js           # GSAP timelines, magnetic, cursor ring, decode
│   │   └── data.js             # interactive metadata only, derived from CONTENT.md (§9.0)
│   ├── vendor/
│   │   ├── three.module.min.js # pinned version in filename comment + README
│   │   ├── gsap.esm.js         # pinned ESM build (§5.2), version in header + README
│   │   └── ScrollTrigger.esm.js
│   ├── fonts/                  # subsetted woff2 only
│   └── img/
│       ├── poster-field.webp   # static tier + OG source
│       ├── og-1200x630.webp
│       └── work/               # graded screenshots, srcset pairs
├── docs/
│   ├── ARCHITECTURE.md         # this document, copied in at build start
│   ├── DESIGN.md               # token/rule extract (§2 + §12) the agent obeys
│   ├── perf-log.md             # per-phase measurements on his hardware
│   └── notes/                  # relocated NOTES.md content, split by topic
└── tools/
    └── check.mjs               # link check, budget check, honesty-word grep
```

### 10.2 Naming conventions

Files kebab-case; CSS custom properties `--kebab`; classes BEM-lite (`index-row`, `index-row__meta`, `index-row--expanded`); JS modules camelCase exports, constants UPPER_SNAKE; data keys camelCase; image files `project-slug-1280.webp`. No `final-v2-real.css`, no `untitled`, no agent folders tracked (`.claude/`, `.opencode/` gitignored — the portfolio Pages gitlink failure of 2026-12-24 is the cautionary tale).

### 10.3 Branch and repo cleanup (do first, phase 0)

0. **Inspect before changing anything (Revision 2):** read the actual repo state first — current default branch, Pages source + canonical URL, existing files, README claims, tracked junk — and record findings in the phase report. Branch/Pages changes are made only against inspected reality, never against this document's assumptions; if reality differs, reality wins and this document is corrected.
1. Rename default branch `feature/immersive-3d-portfolio` → `main` (GitHub settings; update Pages source to `main` root; verify deploy).
2. Move root `NOTES.md` (34 KB) → `docs/notes/`, split or archived with a dated header; root keeps only README, LICENSE, index, assets, docs, tools.
3. Add `.gitignore` (§10.1), MIT LICENSE, repo description + topics (`threejs`, `gsap`, `portfolio`, `phosphor`) + website URL in About.
4. README truth pass (§10.5): stack stated accurately (Three.js + GSAP — the old plain-HTML/CSS claim belongs to the other portfolio and must not leak here), live link, screenshot, local run instructions.
5. Display name/bio/pins are his clicks; architecture notes them, agent does not perform them without exact approval.

### 10.4 Asset pipeline (manual, documented, no build step)

Fonts: subset with `pyftsubset` (fonttools) commands recorded in `docs/DESIGN.md`. Images: grade + export script or documented manual steps (resize, WebP q78, srcset pair). Tiles: grain/dither generated once, committed. Vendor updates: manual download, version bump commit with changelog line. `tools/check.mjs` (Node, no deps): verifies internal links/anchors, image budgets, banned honesty words (`published` outside allowlist), total JS/CSS gzip estimates. Run before every push; CI optional later (Pages workflow like Paper Fury's is the model if added).

### 10.5 README requirements

Live demo link + screenshot at top; one-paragraph what/why; stack with pinned versions; design system summary (phosphor field, one hook, budgets); local run (`npx serve` or `python3 -m http.server`, module CORS note — file:// will not work for ES modules, say so); performance budgets table; accessibility notes; licence. README claims must match the shipped site exactly — it is part of the portfolio a mentor reads.

### 10.6 Build-step decision

No bundler in v1. Justification: native ES modules + importmap cover splitting; vendored libs are already minified; CSS is one file; budgets are met without tooling; his workflow is local-first with tunnel testing. Revisit only if: app JS exceeds 35 KB gzip with real duplication, or image/font pipeline manual steps cause repeated errors. If revisited, Vite with explicit config committed and budgets re-measured — never a framework migration (React etc.) for a single page; that would be slop by architecture.

---

## 11. Build order — phased, with acceptance criteria

Each phase ends with: verify on i3/4GB machine + Android phone, record in `docs/perf-log.md`, **local commit** with a message naming the phase, and a **PASS / FAIL / NOT TESTED** report per acceptance criterion (§13). Do not start the next phase on a failing budget. **Static, responsive, content-complete design comes before any 3D** (Phases 0–2 ship a finished page with poster; Phase 3 adds the field as enhancement).

**Phase 0 — Inspect, repo hygiene + skeleton (half day).** Inspect repo/Pages/canonical URL first (§10.3 step 0); create CONTENT.md with open items listed (§9.0); branch rename to `main`, NOTES.md relocation, .gitignore, LICENSE, README truth pass, file tree, tokens in CSS, semantic HTML with all real content (placeholders marked), static poster composition. *Accept:* inspection findings recorded; CONTENT.md exists; Pages deploys from `main`; page readable with JS disabled; all copy honest; Lighthouse accessibility ≥95 on skeleton.

**Phase 1 — Design system in CSS (1 day).** Tokens, type scale, frame, nav (glass + pill + mobile menu), buttons + state matrix, section shells, paper panel, index rows collapsed, footer colophon. No Three.js yet; poster behind hero. *Accept:* 320–1920px no overflow; focus traversal clean; contrast verified; CLS ≤0.05 with font swap.

**Phase 2 — Motion layer (1 day).** GSAP reveals, headline clip lines, mono decode, pill glide, magnetic primary, cursor ring, stacking sections, progress line, preloader identity reveal with skip + reduced-motion path. *Accept:* INP ≤200ms; reduced-motion rendering designed and tested; no animation of layout properties in loops; preloader never traps content (JS-off test).

**Phase 3 — Point-field (1–2 days).** field.js: tiers, FPS guard, hero state, pointer repulsion, morph targets for all sections, ScrollTrigger scrub wiring, static fallback, pause rules. *Accept:* hero fps measured and reported with actual tier on his machine (**≥50 fps only if Full is active; Reduced/Static via guard is a PASS, not a failure** — forcing Full to hit a number is a FAIL); Reduced ≥45 fps on phone; WebGL2-absent path → poster with no Three.js download; tier readout truthful; canvas failure → poster, page intact; memory split (§7.1) measured, stable over 5-minute scroll session; morph interruption/reversal tested (fast scroll up/down across every boundary, no snaps).

**Phase 4 — Work index + research + data (1 day).** Expansion logic, hash deep-links, cursor thumbnail, graded screenshots srcset, research panel entries with honest labels, stack table, GSoC timeline with runtime date states, terminal contact + copy success. *Accept:* keyboard-only completion of every task; deep link opens correct row; all external links verified live; honesty grep clean.

**Phase 5 — Polish + budgets (1 day).** Optical corrections pass (alignment, nested radii, hanging punctuation, tabular numbers), grain/dither tuning, image grade consistency, meta/OG/JSON-LD, favicon set, check.mjs in routine, perf-log final numbers. *Accept:* every §7.1 budget met or explicitly waived in writing; OG preview validated; README matches shipped site.

**Phase 6 — Adversarial review (half day).** He reviews like the game: open it, list every flaw, no sugarcoating. Fix list becomes issues/commits. Test: WebGL disabled, fonts blocked, 3G throttle, forced colours, 200% zoom, landscape phone, keyboard only, screen reader pass (NVDA/VoiceOver basics). *Accept:* flaw list addressed or consciously deferred with reasons; then ship announcement is his call (AND-condition for social post untouched by this portfolio).

Revision 3 acceptance additions: Phase 1 also proves exponential scale + axis rest values + mono-voice gate (§2.6) and layer stack (§2.7) at 320–1920px; Phase 2 adds hook script timing (§3.11, readable first frame, preloader ≤1.2s) and micro-interaction inventory (§5.8) with sound off by default; Phase 3 adds wordmark state legibility per tier (§4.8) and idle trigger; Phase 4 adds working terminal commands + button parity (§5.9 A4) and absurd catalogue A1–A8 each verified with fallback; Phase 5 adds 404/print/console (§3.12), cost ledger (§7.7) reconciled against measured gzip, OG = hero composition. Total: roughly 6–8 focused days part-time around Sem 4. Exam calendar wins conflicts: First Class Test 23–25 Jan 2027 and theory 24 Mar–20 Apr 2027 are hard walls; portfolio phases pause, GSoC proposal (finished mid-March) outranks polish.

---

## 12. Anti-patterns — banned, with evidence

1. **Gradient text + glowing blob hero.** Explicitly flagged as AI-made tell in the saves. Also: rainbow gradients, aurora mesh backgrounds, purple-blue SaaS wash.
2. **Generic card grid / bento as main structure.** Bento 1/91; generic grids named as slop signal. Index rows instead.
3. **Glass cards everywhere.** Glass 6/91, readability caveats recur; rationed to nav + one preview (§2.4).
4. **Skill percentage bars / star ratings.** Fiction metrics; honest level markers instead.
5. **"Passionate developer" copy, buzzwords, inflated claims.** Published-paper wording, invented users/metrics, deployment promises he does not control.
6. **Marquee/ticker, testimonial wall, pricing blocks, badge walls, visitor counters.** Zero-to-promotion-only evidence.
7. **240-frame scroll image sequences, fluid sims, refractive shaders, bloom chains, >8k particles, stacked WebGL backgrounds.** Frame-budget and one-hook violations.
8. **Prebuilt cinematic kits / copy-paste component libraries published unchanged.** The saves promote them; his standard forbids them. Behaviours may be studied; identity may not be imported.
9. **Hover-only essential information, `cursor: none`, disabled zoom, hidden scrollbar, focus-outline removal.** Accessibility failures dressed as design.
10. **Animated grain, full-page blur, layout-property animation loops, permanent will-change.** Compositing traps on 4GB RAM.
11. **Novelty distressed fonts, hand-drawn everything, scramble on body text.** Imperfection is one controlled defect (§2.2), not a costume.
12. **Fake terminal input, fake counters, fake loading percentages, skeleton screens that lie about progress.** Instrumentation must be true (§3.0, §3.10).
13. **Autoplay video hero, image carousels requiring swipe, infinite canvas as primary nav on touch.** Bandwidth and usability traps.
14. **Framework migration, build-step cargo cult, tracker/analytics by default.** Architecture slop (§10.6, §9.6).
15. **Engagement-funnel mechanics.** Comment-keyword CTAs, DM gates, fake scarcity, follow-to-unlock — 41% of the Agents corpus is this promotion density (§1.6, ENG-5); none of it touches the portfolio.
16. **Absurdity without identity, premium without states.** Random glitch, Matrix rain, fake errors, bounce/elastic UI easing (reads generated), blur-in body text, parallax everywhere, fake preloader counters, sound that ambushes. Absurd moments only from §5.9 catalogue; premium only via §5.8 inventory.
17. **Repeating a style/effect because it was saved.** The done-list rule from the logo session applies to the build: track what is used; generate/build only the untried; token and time economy are his call.

---

## 13. Execution contract — master prompt for the coding agent (Revision 2)

This section is the instruction set handed to whichever coding agent (OpenCode/Claude Code/etc.) builds the site. It exists because his saved corpus shows agent-directed building is his workflow (§1.6: named coding agents 65/277, agent workflows 61/277) — and directed means bounded, inspected, and verified (ENG-3, ENG-4).

### 13.1 Master execution prompt (paste-ready)

```text
You are building Swapnil Lohar's portfolio-3d site from
docs/ARCHITECTURE.md (this document) and CONTENT.md.

BEFORE WRITING CODE:
1. Inspect the repository as it actually is: file tree, default branch,
   GitHub Pages source and canonical URL, README claims, tracked files,
   existing assets. Report what you found. Where the repo and the
   architecture disagree, STOP and list the conflicts; resolve them with
   the owner before proceeding. Reality wins over the document.
2. Read CONTENT.md. Every factual gap marked open stays open. You will
   never invent facts: no titles, dates, metrics, skills levels, email
   addresses, organisation participation, or claims. Placeholders stay
   visibly marked.
3. Confirm the phase you are executing (§11) and its acceptance criteria
   before starting. One phase at a time.

PRINCIPLES (non-negotiable):
- No React, no Tailwind, no framework, no build step, no extra libraries.
  Plain HTML/CSS/JS, ES modules only. Three.js + GSAP core +
  ScrollTrigger, vendored and pinned (§5.2, §7.3). No CDN at runtime.
  No analytics/trackers, no API keys, no backend.
- The page is content-complete and readable with JavaScript disabled and
  with WebGL unavailable. Static responsive design first; 3D is
  enhancement (§11). Reduced-motion and Static tier are designed states.
- Honesty rules §9 are hard constraints: research is college-submitted,
  never "published"; GSoC orgs are potential targets; numbers defensible.
- Performance budgets §7.1 are hard caps. The reference machine is an
  Intel i3 2nd gen with 4GB RAM on Linux Mint; the reference phone is a
  mid Android; iOS Safari behaviour (§6.2) must be respected. Reduced or
  Static tier on weak hardware is correct behaviour, not failure.
- GLSL: smoothstep edges always ascending (§4.3). Morph via the
  transition controller with aFrom/aTo/aColumn (§4.3). Canvas
  pointer-events:none, layering contract §4.1.

WORKFLOW PER PHASE:
- Implement only the phase scope. Note any deviation and its reason.
- Verify every acceptance criterion. Report each as PASS, FAIL, or
  NOT TESTED with the evidence (measurement, device, browser). A guessed
  PASS is a defect; NOT TESTED is an honest answer.
- Run tools/check.mjs (links, budgets, banned honesty words, reversed
  smoothstep grep). Record measurements in docs/perf-log.md.
- Make a local git commit naming the phase. Do not push, deploy, rename
  branches, or change GitHub settings without the owner's exact approval
  for that action.
- End with the completion report (§13.3). Then stop and wait.
```

### 13.2 Conflict-resolution order

When sources disagree, resolve in this order and record the resolution: (1) owner's direct statement / CONTENT.md, (2) inspected repo reality, (3) this architecture, (4) library defaults/conventions, (5) agent preference. Example already on record: an external review claimed Swapnil is in first-year/second-semester; his direct statement (Sem 4, 2026-12-18) wins, and the document keeps Sem 4. Another: if the repo's Pages canonical URL differs from any URL assumed in meta tags, the inspected URL wins.

### 13.3 Completion report format (every phase)

```text
PHASE <n> — <name>
Commits: <local commit hashes + messages> (pushed: yes/no, only if approved)
Acceptance:
  PASS       <criterion> — <evidence: device/browser/measurement>
  FAIL       <criterion> — <what happened, what blocks it>
  NOT TESTED <criterion> — <why, what is needed to test>
Budgets: JS/CSS/fonts gzip, LCP, fps + actual tier, memory split (§7.1)
Deviations: <any departure from architecture + reason> (or "none")
Open items: <CONTENT.md gaps touched, decisions needed from owner>
Next phase ready: yes/no — <blocking item if no>
```

### 13.4 Performance priorities (in order, when trade-offs bite)

1. Content readable and interactive on his i3/4GB machine and his actual phone.
2. iOS Safari correctness (svh, safe areas, no zoom traps, glass fallback).
3. Reduced-motion / Static tier as a designed rendering.
4. Frame rate in the tier the guard selects — never by forcing Full.
5. Visual spectacle. The hook is last to grow and first to shrink (§4.6 degradation order).

---

## Appendix A — Token quick reference (copy into CSS)

```css
:root{
  --ground:#050807; --ground-2:#090E0B; --panel:#0C120E; --panel-2:#121A14;
  --line:rgba(61,255,122,.16); --line-strong:rgba(61,255,122,.34);
  --phosphor:#3DFF7A; --phosphor-bright:#8CFFAE; --phosphor-dim:#1E7A3E;
  --text:#E4F2E7; --text-2:#A9BFAE; --text-3:#6E8574;
  --amber:#FFB000; --error:#FF5252;
  --paper:#EDE6D6; --ink:#141414;
  --ease-out:cubic-bezier(.22,1,.36,1);
  --ease-inout:cubic-bezier(.65,0,.35,1);
  --ease-spring:cubic-bezier(.34,1.56,.64,1);
  --frame:clamp(20px,5vw,72px);
  --radius-panel:16px; --radius-row:10px;
}
```

## Appendix B — Open choices for Swapnil (primary already chosen above)

1. Display font Archivo (primary) vs Space Grotesk — decide by rendering SWAPNIL LOHAR at hero size in both, on his screen.
2. Portrait/halftone figure in About vs oversized numeral — primary: numeral.
3. Publish email with copy button vs links-only contact — primary: copy button if he is comfortable; links-only is fully supported.
4. Research entries: two vs three (AI-bubble document vs China research separateness) + final titles/status — his material decides; placeholders until then.
5. Lenis smooth scroll — primary: no; revisit only with measured comparison.
6. Skills proficiency mapping (§3.7 open list) — owner-supplied in CONTENT.md; items render without markers until then.
7. Public email (§3.9/§9.0) — supply + approve, or links-only contact.
8. Canonical URL — confirmed from inspected Pages config at Phase 0, not chosen here.

*End of specification. Build calm, build exact, ship proof.*
