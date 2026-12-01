# DARK-DESLOP — fresh-eye curator pass: does the dark theme look AI-generated?

**Scope:** the two §5 dark blocks + §7 footer dark rules + `--mw-focus` in `prototype/math.css`; the dark column in `docs/DESIGN.md`; the shipped light canonicals in `js/tw-config.js`. Findings + drop-in token proposal only — no code edits, no DESIGN.md edits (parent ratifies, then re-sums me for the fold).
**Passes run:** curator Detect pass (Removal Test on every suspect decision) × better-colors OKLCH authoring. All contrasts computed (WCAG 2.1, sRGB math on the exact hexes proposed; OKLCH values author it).
**Evidence:** parent before-renders (`/tmp/opencode/zeromark/de-slop-before-{top,full}.png`) + my own real-browser verification (`cur-dark-real-{top,sheet,foot}.png`, CDP computed-style + matched-rule dumps, port 8911 scratch copy).
**Harness caveat (honesty first):** a `--virtual-time-budget` screenshot pass initially showed light-mode leaks (white sheet, navy CTA) on transition-animated elements. Chrome DevTools Protocol on a real page proved otherwise: the §5 utility overrides **do apply correctly**. Every finding below is verified against the real cascade — the two light-value leaks that survive (F1, F2) are genuinely missing overrides, not harness noise.

---

## Verdict

The owner is right: the current dark mode is the reflexive generated-dark template. The quantitative fingerprint:

| Material | Light brand (canonical) | Dark shipped (math.css §5) |
|---|---|---|
| Neutrals hue | **H 78–91°** (warm cream: #FBF9F6, #F5F3F0, #EFEEEB) | **H 260–263°** (navy-tinted at every step) |
| Neutral chroma | 0.004–0.009, roughly *constant* | 0.024 → 0.054, *rising* up the ladder — the higher the surface, the bluer it gets |
| Ink | warm-neutral #1B1C1A (H 129, C .004) | cool #E7ECF4 (H 260, C .012) |
| Accent | navy H 256 C .096 used *as ink and fill* | #9EBDF7 H 263 **C .09** painted on ~8 distinct roles + CTA #3A67A8 C .115 |

Dark is not "the same paper under low light" — it is a *blacked-out brand color*. The prior decision this directly reverses ("Dark keeps the navy→ink-blue hue family with chroma drained; warm-paper hues never appear in dark backgrounds", DESIGN.md §Colors/Theme-system and the Don'ts line) is judged **unsound**: chroma drained? No — the dark ladder is the *most* chromatic neutral ramp in the project. Draining warm out of dark is what severed the page from its own brand material. **Recommendation: Proposal A ("Lamplight") — warm charcoal neutrals, warm-pale ink, blue reduced to one quiet interactive accent, brass reserved to the editorial eyebrow voice.** Proposal B ("Graphite desk") defends the cool family with chroma discipline as the alternate. No glows, no gradient-mesh, no neon, no new effects anywhere in this document — every fix is value substitution or removal.

---

## 1 · Detect-pass findings (tier | location | tell | why it reads generated | removal-test result | fix)

| # | Tier | Location | Tell | Why it reads generated | Removal test | Fix |
|---|---|---|---|---|---|---|
| F1 | **DEFECT** (verified in real Chrome) | `.thm` pill container (math.css §3, line ~136) | Hard-coded `border: 1px solid #c3c6d0`; on dark it paints a **light-gray ring** around Auto/Light/Dark, the only bright-edged object on the page | Textbook "dark was bolted on after light": someone overrode the Tailwind utilities but never the raw hexes in the hand-written layer | Border's job = pill boundary. Replace, don't remove: warm hairline keeps the job, kills the stray edge | Add dark override: `.thm { border-color: <§5 hairline> }` → A `#413B33` / B `#3A3D42` (both blocks) |
| F2 | **DEFECT** (verified in real Chrome) | Checkboxes (`#opt-*`) + slider (`#cnt`) — `accent-primary` | `accent-color` computes to **light navy #0E3566 in dark** — never overridden in §5. Fill-vs-card contrast **1.40:1**: the checked state is nearly indistinguishable from unchecked on a dark card | Missing-token leak: the generated-dark template never re-derives native control colors | The accent's job = state legibility. Deleting is not an option; the smallest correction is re-mapping to the interactive fill | Add dark override `.accent-primary { accent-color: #436798 }` (white glyph on it 5.78:1, fill-vs-card ≈3:1, same token as CTA — one accent, one meaning) |
| F3 | **DEFECT** (doc↔build disagreement) | `.text-on-primary` (CTA label, `.gt` badge) | No dark override exists; build ships white on #3A67A8 (5.70:1) while DESIGN.md dark says fill #86ABE8 + ink #0A1220 (7.4:1) | Two answers to one pair = nobody decided; the shipped pair passes only *accidentally* | Pair must be pinned, not removed | Ratify explicit dark pair: `#436798` fill + `#F5F3EF` (A) / `#F2F3F6` (B) label, 5.22:1, AA both |
| F4 | **DEFECT** (consistency) | DESIGN.md dark column vs math.css §5 | Two *different* dark palettes coexist: page #101620 vs #0E141F, surface #171E29 vs #141C29, raised #1E2633 vs #182132, ink #E9ECF1 vs #E7ECF4, secondary #A5AEB9 vs #A2AEC2, border #2B3543 vs #2C3A52, primary #86ABE8 vs #3A67A8 — and the doc's measured line ("D on-primary/primary 7.4") describes a palette that was never built | Generated drift: doc and CSS each invented a "close enough" dark on separate passes | Neither removal applies — reconcile | Whatever the owner ratifies lands in **both** DESIGN.md dark column and math.css §5 in one fold |
| F5 | **PATTERN** (behavior) | CTA hover `hover:bg-primary-container` → `#24324E` | Hover makes Generate **darker/sinkier** (L .514→.319) while light-mode hover *lifts* (#0E3566→#2B4C7E). Hover reads as "disabled" | The template re-used the "container" role (a mid-tone slab) as a hover fill without re-deriving direction for dark | Hover needs a delta; direction should agree with light (toward the light) | Dark `--bg-primary-container` role becomes the *lifted* CTA fill `#496FA1` (label 4.65:1 AA; fill-vs-card 3.39:1). CSS-value change only; the utility class already points here |
| F6 | **PATTERN → JUDGMENT (direction)** | Every dark surface, border, ink, scrim, shadow-ring | Whole chrome at H≈260° with chroma *rising* up the ladder: the flat cool near-black + tinted-everything fingerprint; canvas is a navy slab, cards are bluer slabs | This *is* the "too AI" complaint. The navy tint does zero work in dark (primary lives in its own tokens; light-mode navy-as-brand needs no dark echo in the neutrals) | Delete the navy cast entirely: the brand story survives *better* (paper metaphor restored in A). Nothing informative is lost | Adopt A or B below; both kill the rising-chroma pattern. **Direction choice = JUDGMENT (owner)** |
| F7 | **PATTERN** | Blue painted on ~8 roles: eyebrow #9EBDF7, `tune`/`description` icons, "1 loaded", question numbers, chips, slider, checkboxes, focus, CTA | One saturated accent everywhere = the generated-dark single-hue tic; C .09/.115 at every use | Icons/eyebrows/hints colored by *convention*, not by information — each blue use competes with the CTA | Removal-test per role: icons (no state info → demote to ink family — optional), eyebrow (editorial voice → brass in A, or quiet blue in B), numbers/hints (fine as quiet blue), CTA/focus/selection (real state → stay blue). One rule survives: **blue only where a user can act; brass only where the sheet speaks** | Palette-level: desaturate `--text-primary` to C .048 `#A7BFDB` (calms every inherited use at once, no markup), chip/ring/focus pairs to the shared set |
| F8 | **PATTERN** | `#sheet` vs cards = same hex (#141C29); desk→paper separation gone | In light, canvas 0.983 → sheet/card 1.0 — paper is the *brightest thing*. Dark keeps card==sheet and flattens the desk (Δ .034, all cool) | Template: "dark = raise surfaces toward blue" applied without asking what the surfaces *are* | The ladder itself isn't the defect (Δ .045 kept in A/B); the material is. Keep the shadow→1px-ring substitution (correct dark elevation, **no glow**) — only warm the ring value | New ladder in A/B (canvas<card<raised<container, ΔL≥.045, ring `#322D26`/`#2C2F34`) |
| F9 | **PATTERN** (optional) | `header` — `backdrop-blur-xl` under a `.92`-alpha scrim | Blur behind 92% opacity is invisible; cost without function; reflexive "glass header" tell | Job (see-through scroll context) isn't served at .92 alpha either way | Delete the blur class from markup, or accept it as invisible-but-harmless | Markup decision, not palette; flagged only. Scrim itself is token-bound and fine |
| F10 | **PATTERN** (minor) | `.text-on-surface-variant/60 //40` collapsed to one opaque hex | Faking three emphasis tiers with one value — a flattening the light mode doesn't do | The opacity variants' job (de-emphasis) survives at a single value only because dark already reads quieter; acceptable *if documented* | Keep flattening (raising it to alpha-correct values would drop small text below AA) | Document in consistency rules (R4 note) — deliberate, not drift |
| F11 | **PATTERN** | §7 footer: literals `#141c29`/`#2c3a52`/`#a5aeb9` with comment "no bespoke hexes" | Footer mirrors §5 values by hand-copied hex | Mirror-by-literal will drift again at the next palette change | Keep the mirror, refresh the values | Fold A/B footer row (`#1D1913`/`#413B33`/`#AEA8A0`) with the same "mirrors §5 lowest+border" comment |
| F12 | **JUDGMENT** | `.space` graph-paper boxes — `js/sheet.js` `GRID_STYLE` inline `rgba(195,198,208,.25)` | Grid lines stay the *light-mode* outline-variant hex in dark: faint gray schematic mesh instead of paper under lamplight; invisible at the current sheet tone, not wrong enough to notice — exactly the detail generated themes skip | Grid's job = "this is where you work" affordance. Value should belong to the material, not to light-mode leftovers | Route through a var: `--ws-grid` dark `rgba(235,231,224,.10)` over `#1D1913` ≈ effective `#393226` (subtle warm rule, ~1.4:1 — decorative, same as light `#E2DFD9` on white) | One-line JS change (var + light fallback) + CSS dark value. Print unaffected (print grid is stylesheet-`!important`, see §4) |

**Not found / not proposed:** no glows, gradients, gradient-mesh, neon, or new effects added — the fixes are substitution and removal only. Contrast itself is *not* the current failure mode: every shipped pair already passes (ink 15.5:1, secondary 7.6:1, CTA 5.7:1, focus 9.7:1). The defect is brand material and missing-override hygiene, and the proposals keep every pair at or above the current floors.

---

## 2 · Drop-in dark token proposals

Both replace the §5 blocks **1:1** (both wrappers — the `prefers-color-scheme` block and the `data-theme` block — stay byte-identical in values; that duplication is the shipping mechanism). Same roles, same selectors, three new rules marked ADD. OKLCH is authored; hex is its exact sRGB round-trip (in-gamut, verified). Contrasts computed on the hexes.

### Proposal A — "Lamplight": the same paper under low light (RECOMMENDED)

Shared **interactive set** (also used by B, unchanged):

| Role | Token | Hex | Pair → contrast |
|---|---|---|---|
| CTA fill (`--bg-primary`) | `oklch(0.510 0.088 256)` | `#436798` | CTA ink on it **5.22 AA** · vs card 3.03 ≥3 (1.4.11) · vs canvas 3.31 |
| CTA hover (`--bg-primary-container` dark role — re-purposed, F5) | `oklch(0.535 0.090 256)` | `#496FA1` | CTA ink **4.65 AA** · vs card 3.39 |
| CTA ink (`--text-on-primary`, ADD) | `oklch(0.965 0.006 85)` | `#F5F3EF` | (pair above) |
| Quiet blue ink (`--text-primary`: links, numbers, "Loaded" hint, `.thm` ring) | `oklch(0.795 0.048 253)` | `#A7BFDB` | on canvas **10.12 AAA** · on card **9.26 AAA** · on raised 8.14 · on chip 7.18 |
| Selected chip bg (`--bg-primary-fixed`) | `oklch(0.300 0.033 255)` | `#232F3E` | chip ink → 7.76 AAA |
| Selected chip ink (`--text-on-primary-fixed`) | `oklch(0.820 0.045 253)` | `#B0C6E1` | AAA on chip |
| Focus ring (`--mw-focus`, ADD to accent) | `oklch(0.830 0.052 252)` | `#B0CAE9` | vs canvas 11.35 · vs card 10.39 · vs raised 9.13 · vs chip 8.06 (≥3 everywhere) |
| Form-control accent (`.accent-primary`, ADD — F2) | = CTA fill | `#436798` | white glyph 5.78 · state vs card 3.03 |
| Error ink (status; only status color the system has — success retired in v2) | `oklch(0.680 0.150 25)` | `#E66E68` | on card **5.66 AA** · on raised 4.98 · on canvas 6.19 |

**Neutrals (the warm half):**

| §5 rule → role | current dark | A hex | A oklch | computed pairs |
|---|---|---|---|---|
| `body` / `.bg-surface` — canvas/desk | `#0E141F` | `#120F0A` | `oklch(0.170 0.011 78)` | ink 15.51 · ink2 8.11 |
| `.bg-surface/90` — header scrim | `rgba(14,20,31,.92)` | `rgba(18,15,10,.92)` | canvas α | ink-on-scrim 15.39 |
| `.bg-surface-container-lowest` (+`/85`,`/90`) — **cards + sheet** | `#141C29` | `#1D1913`, scrim `rgba(29,25,19,.88)` | `oklch(0.215 0.013 78)` | ink **14.19 AAA** · ink2 **7.42 AAA** · CTA-fill 3.03 |
| `.bg-surface-container-low` (+`/70`,`/40`,`/30`) — raised: meta band, `.sol`, unselected chips, steppers, `.thm` base | `#182132` | `#29241E`, alpha tier `rgba(41,36,30,.75)` | `oklch(0.265 0.014 78)` | ink 12.48 · ink2 6.52 · blueInk 8.14 · err 4.98 |
| `.bg-surface-container` — hover wash, badge chips | `#1C2637` | `#363129` | `oklch(0.315 0.015 78)` | ink 10.47 · ink2 5.47 |
| `.text-on-surface` — ink | `#E7ECF4` | `#EBE7E0` | `oklch(0.930 0.011 85)` | AAA on every step |
| `.text-on-surface-variant` (+`/60`,`/40` flattened) — secondary ink | `#A2AEC2` | `#AEA8A0` | `oklch(0.735 0.013 78)` | card 7.42 · raised 6.52 · container 5.47 · canvas 8.11 |
| `.border-outline-variant` + §7 footer hairline + F1 `.thm` border (ADD) | `#2C3A52` | `#413B33` | `oklch(0.355 0.016 78)` | decorative hairline ~1.6:1 — **intentional**, mirrors light `#E2DFD9` (1.18:1 on white); structural line, not informational |
| *(role exists in docs, unused by markup)* border-strong | — | `#736C62` | `oklch(0.535 0.017 78)` | vs card 3.37 ≥3 (WCAG 1.4.11 if wired for inputs) |
| `.shadow-xl/.shadow-sm` ring | `#233046` | `#322D26` | `oklch(0.300 0.014 78)` | 1.28–1.40:1 — elevation whisper, mirrors light shadow intent |
| `#grade-chips` unselected bg/ink | `#182132`/`#a2aec2` | `#29241E` / `#AEA8A0` | raised + ink2 | ink2-on-raised 6.52 AA |
| `.thm label:checked` bg/ink/ring | `#24324e`/`#a9c7ff`/`#9ebdf7` | `#232F3E` / `#B0C6E1` / `#B0CAE9` | shared set | 7.76 AAA chip pair |
| §7 `#idfoot` bg/border, `.id-attrib p` | `#141c29`/`#2c3a52`, `#a5aeb9` | `#1D1913`/`#413B33`, `#AEA8A0` | lowest + border | ink2-on-card 7.42 AAA |
| **F12 screen grid** (`--ws-grid`, ADD; `sheet.js` fallback keeps light value) | n/a (JS inline, light-only) | `rgba(235,231,224,.10)` (≈ `#393226` over card) | `oklch(0.320 0.022 78)` solid | decorative ~1.4:1, parity with light grid-on-white |
| **NEW (JUDGMENT)** — sheet + topic eyebrows (`#sheet-eyebrow`, `.topic h2`) | `#9EBDF7` (blue via text-primary) | `#D9B27A` | `oklch(0.785 0.085 76)` | **8.83 AAA** on card, 7.76 on raised — brass = the tertiary family (`#E7B369` H 74.8) dimmed for lamplight; the one place warmth speaks |

### Proposal B — "Graphite desk": cool family defended, slop removed (ALTERNATE)

Same shared interactive set and same ladder geometry; **only the neutrals change** — hue stays cool but chroma is drained to near-neutral (the template sin is *tinted-everything*, not *cool*):

| Role | B hex | oklch | pairs |
|---|---|---|---|
| canvas / scrim | `#0E0F12` · `rgba(14,15,18,.92)` | `oklch(0.170 0.006 260)` | ink 15.61 · ink2 7.85 |
| cards+sheet | `#191B1E` · `rgba(25,27,30,.88)` | `oklch(0.220 0.007 260)` | ink 14.06 · ink2 7.07 · CTA fill 2.98 |
| raised | `#24272A` · `rgba(36,39,42,.75)` | `oklch(0.270 0.008 260)` | ink 12.23 · ink2 6.15 |
| container/hover/badge | `#303338` | `oklch(0.320 0.009 260)` | ink2 5.19 |
| hairline / `.thm` border / footer border | `#3A3D42` | `oklch(0.360 0.010 260)` | decorative ~1.6 (intentional) |
| border-strong (role) | `#6B6F75` | `oklch(0.540 0.011 260)` | vs card 3.42 |
| shadow ring | `#2C2F34` | `oklch(0.305 0.009 260)` | 1.3 |
| ink / secondary | `#E6E8EB` / `#A3A6AB` | `oklch(0.930 0.005 260)` / `oklch(0.725 0.008 260)` | AAA / AAA-on-card |
| screen grid | `rgba(230,232,235,.08)` | `oklch(0.320 0.010 260)` solid | decorative |
| CTA ink | `#F2F3F6` | `oklch(0.965 0.004 260)` | 5.21 AA on fill |
| eyebrows | stay `#A7BFDB` quiet blue | — | no brass in B; F12 fix identical |

B fixes F1–F5, F7 (blue quieted + single-accent rule), F10–F11 and kills the rising-chroma fingerprint; it does **not** restore the paper metaphor — dark stays a different material than light, which is exactly the choice F6 judges. If the owner ratifies B, the DESIGN.md line "warm-paper hues never appear in dark backgrounds" can stand, but must be *rewritten* as "dark neutrals are near-neutral graphite, C ≤ 0.012" — the current build violates it in spirit anyway (C .024–.054).

---

## 3 · Consistency rules (so the palette survives future additions)

1. **Hue lock.** All dark neutrals sit in one band — A: H 70–90°, C ≤ 0.020; B: H 250–265°, C ≤ 0.012. **Chroma must never rise with lightness** up the ladder (the anti-pattern this audit found: canvas C .024 → fixed C .054). If a new surface needs to feel higher, raise L, hold H and C.
2. **One-accent rule.** Blue exists only where a user can *act*: CTA, form accent, selected state, focus, links. It never decorates icons or editorial text (those get ink-family, or brass in A). Interactive blue fills stay C .088–.090; blue *text* stays C ≤ .05 — one family, two loudness levels, decided by role not by mood.
3. **What "warm" means at OKLCH level (A).** Warm = the hue band, never brown: a lamplight shift of candle, not terracotta — C ≤ .02 keeps neutral; brass `#D9B27A` (C .085) is the *only* higher-chroma warm token and it is text-weight, ≤2 selectors (eyebrows). If a future change needs more warm chroma, that's a DESIGN.md decision first, not a CSS value.
4. **Ladder discipline.** canvas < card < raised < container < border with ΔL ≥ 0.045 per step; L floor 0.170 (no pure black), ink ceiling 0.930 (no pure white). Alpha scrims are the *same solid* at α (.92/.88/.75) — a scrim is never a new hex. The `/60` `/40` ink-variant flattening to one opaque value is **deliberate** (de-emphasis tiers would fall below AA); document, don't "fix".
5. **Pair floors.** Body ink ≥ 7 (AAA), secondary ≥ 4.5, interactive boundaries and focus ≥ 3, and — with the one honest exception — decorative hairlines (rules, shadow-rings, screen grid) stay *quiet* on purpose (~1.3–1.6), mirroring light-mode `#E2DFD9` at 1.18. A new pair that doesn't fit a role doesn't ship.
6. **Mirror rule.** Footer §7 copies §5's lowest+border+ink2 values by literal (its comment enforces "no bespoke hexes") — after any palette change, §7 updates *in the same commit*.
7. **Theme-block discipline.** Every dark declaration exists **twice** (pcs-dark `html:not([data-theme="light"])` + `html[data-theme="dark"]`) inside `@media screen`, values identical. New rules join both; one-block additions are drift.

## 4 · What must NOT reach print (reaffirmed invariant)

Print is **always the light serif sheet**; no dark token may cross into it. The mechanism stays exactly as built: every rule in this document lives inside `@media screen` (or the pcs-dark wrapper), and §6 re-declares `color-scheme: light` + white/`#111` with `!important`. Specifically for this proposal: `--ws-grid` (F12) is consumed only by the screen `.space` inline style — print draws its own `rgba(0,0,0,.28)` grid inside the `#out .space[data-grid="1"]` `!important` rule, which overrides the JS inline style by cascade; do not "simplify" that print rule to consume the var. No new dark value enters §6, `@page`, or any print-scoped selector; the scoped `print-color-adjust: exact` ban stays as written (grid only). If a fold ever moves a color into an unscoped block, it fails review by definition.

## 5 · What needs the owner vs what I'm confident in

**Fix now, confident (DEFECT/PATTERN — no taste involved):** F1 `.thm` border override · F2 `accent-primary` override · F3 pin the CTA ink/fill pair + add the missing `.text-on-primary` rule · F4 reconcile DESIGN.md ↔ CSS (values themselves are the ratification question — the *drift* is not) · F5 hover direction · F10/F11 documented · F12 var mechanism (the one-line `sheet.js` fallback edit belongs to the JS owner; CSS half is token work).

**Owner call (JUDGMENT):**
- **J1 — A vs B (the core question).** Recommend **A "Lamplight"**: it is the only option that makes dark the same *material* as the brand story (warm paper under low light), and it directly overturns the suspect prior ruling. B is a respectable de-slopped cool alternative if the owner genuinely dislikes warm darks. Both are drop-in above.
- **J2 — Brass eyebrows** (A only; `#sheet-eyebrow`, `.topic h2` → `#D9B27A`). One warm line per sheet is the lamplight signature; reject it and those two hooks simply keep the quiet blue — everything else is unaffected.
- **J3 — Question numbers.** A keeps them quiet blue (ink-of-record under lamplight, matches light-mode navy numbers). Alt: ink2. Cosmetic either way.
- **J4 — Header blur (F9).** Dropping `backdrop-blur-xl` is markup; harmless to leave.
- **J5 — Grid visibility (F12 value).** `.10` warm alpha vs today's `.25` cool — taste call; both pass the decorative floor.

**If A is ratified, DESIGN.md must change (parent fold):** the Colors dark column → A values; §Theme-system sentence "Dark keeps the navy→ink-blue hue family… warm-paper hues never appear in dark backgrounds" → replaced by rules 1–4 above; the Don'ts line "keep warm paper hues out of dark surfaces" → same replacement; dark contrast measured-line re-stated with A's numbers (all included here); "dark authored by us from the same navy/graphite family" (§Colors intro) → the Lamplight rationale. The bcid-note ("no existing token values change" for `bcid-*` archive) is untouched — none of these proposals use or alter any `bcid-*` token.

## 6 · Verification performed / gaps

Real-browser computed styles + CDP matched-rule dumps at 1600px on the shipped build (`cur-dark-real-{top,sheet,foot}.png`, /tmp/opencode/zeromark/); every hex here is the exact string I measured with; all ratios computed on these exact values. **Not verified (pending ratification):** rendered proposals — no mock was painted; on approval I can re-sum for a browser screenshot check of A before the style-specialist fold (Design-loop step 4/5). Scratch lab + probe scripts live in /tmp/opencode/zeromark/darklab (git-ignored, safe to delete).

STATUS: DONE
