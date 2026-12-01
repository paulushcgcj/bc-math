---
name: mathworks
version: 2.3.0
description: "BC Math Sheet Studio — the Stitch 'tactile paper' design system (warm desk canvas, white sheets, ink navy #0E3566, ruled 1px borders, graph-paper working boxes) mapped onto the shipped single-page BC Grade 8 practice-sheet generator. Light + dark screen, always-light serif print; KaTeX stays the math renderer. v2.1 added a BC Government Visual Identity layer; v2.2 SUPERSEDES it per the official Third-Party Branding Policy question matrix (owner-pasted 2026-12-01; applied verdict branch 4 — provincial logos should NOT be included absent a verified relationship): zero Crown artwork on any surface, the screen footer is a TEXT-ONLY attribution band (full-bleed, inner 7xl column), print stays text-only; the same-day ratified H@78px lockup geometry survives only as a dormant, matrix-gated archive, and BCID colours are archived-artwork documentation tokens — no existing token values change. v2.3 RATIFIES the dark deslop (owner 2026-12-01): dark column = the 'Graphite desk' system — near-neutral graphite neutrals (H 250-265, C <= 0.012) replacing the navy-family ruling; one quiet interactive blue accent; brass #D9B27A as the sole warm token, dark-only, exactly the two sheet-eyebrow hooks (J2, decoupled from the rejected warm-surface proposal); defect folds pinned in the dark column (thm hairline, dark form-accent #436798, on-primary #F2F3F6, lifting hover #496FA1); J4 header backdrop-blur removed from markup; print always-light invariant untouched."
colors:
  bg-page: "#FBF9F6"
  bg-surface: "#FFFFFF"
  bg-raised: "#F5F3F0"
  bg-hover: "#EFEEEB"
  text-primary: "#1B1C1A"
  text-secondary: "#575F67"
  border: "#E2DFD9"
  border-strong: "#747780"
  primary: "#0E3566"
  primary-hover: "#2B4C7E"
  primary-ink: "#0E3566"
  primary-soft: "#D6E3FF"
  on-primary: "#FFFFFF"
  grid-line: "#E2DFD9"
  focus: "#0E3566"
  primary-soft-ink: "#001B3D"
  eyebrow: "#0E3566"
  error: "#BA1A1A"
  bcid-blue: "#234075"
  bcid-gold: "#E3A82B"
  bcid-rev-tint: "#7B8CAC"
  bcid-solid-ink: "#231F20"
typography:
  body:
    fontFamily: '"IBM Plex Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'
    fontSize: 16px
    lineHeight: 1.55
  heading-display:
    fontFamily: '"Source Serif 4", Georgia, "Times New Roman", serif'
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.25
  heading-sheet:
    fontFamily: '"Source Serif 4", Georgia, serif'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.35
  topic-eyebrow: { fontSize: 13px, fontWeight: 600, lineHeight: 1.4 }
  question: { fontSize: 16px, fontWeight: 400, lineHeight: 1.7 }
  small: { fontSize: 13px, lineHeight: 1.5 }
  mono: { fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace', fontSize: 14px, lineHeight: 1.55 }
rounded:
  sm: 4px
  md: 8px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "9px 16px"
  button-secondary:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "9px 16px"
  topic-chip:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  topic-chip-selected:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  solution-box:
    backgroundColor: "{colors.bg-raised}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  id-footer-band:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-secondary}"
    padding: "24px 0"
---

## Overview

**Product (unchanged):** BC Grade 8 math practice-sheet generator — `clients/math/prototype/index.html` + `math.css` (single implementation target) + `math.js` + `curriculum-grade8.js`. Pick topics → numbered questions → step solutions; print worksheet or answer key via browser print. No tabs, accounts, grades 6–12, saved curricula, or live-preview pane — v2 restyles the **one page that exists** into the Stitch language, it does not build the app shell from screens 01–03.

**Design position (v2):** "Tactile paper" per Stitch project *BC Math Sheet Studio* (`clients/math/references/stitch/`, STITCH-DIGEST.md is the token source). The screen is a warm paper desk (#FBF9F6); the config panel is a white ruled card (rail); the output column is a literal white sheet — shadow, sheet title in serif, graph-paper working boxes. Print remains the deliverable and wins every conflict: always light, serif, ink-frugal.

**Selectors the CSS binds to:** identical to v1.1 — `.no-print` > `h1#title`, `.ctl` (`b`+`.s` buttons, `#tps`, `.fld`, `.acts`, `.thm`, `.note`), `.pr` (`#ptitle`, `p.ws-meta` spans, `.fill`/`.fill.sc`, `#ptot`), `#out > h2` + `.qa` > `.q` (with `.q > b` number) + `.space` + `.sol` (`b` labels, `ol`, trailing `b:Answer:`), `body.show`, `body.key`, `.fr`, `table.t`, `svg.tri`. **The only permitted markup additions:** (1) Google Fonts `<link>` in `<head>` (Typography), (2) an optional future `Block:` span in `.ws-meta` — CSS must lay `.ws-meta > span` out generically so 3 or 4 fields both work. No renames, no new hooks elsewhere; every v2 visual is achieved on existing selectors + `::before/::after`.

## Colors

v2.3: light stays the Stitch palette verbatim. The dark column is the ratified **"Graphite desk"** system (dark-deslop Detect pass, `docs/DARK-DESLOP.md`; the rendered A/B comparison informed the owner's ratification of B) — near-neutral graphite neutrals, one quiet interactive blue accent, brass eyebrow ink as the *sole* warm token, dark-only. Print is always light, ink-frugal. Names carried from v1.1 so `math.css` diffs by value, not by variable; v2.3 adds the `--primary-soft-ink`, `--eyebrow`, `--error`, `--shadow-ring` roles the dark system needs.

| Token | Light | Dark | Print | Stitch source | Purpose |
|---|---|---|---|---|---|
| `--bg-page` | `#FBF9F6` | `#0E0F12` | `#FFFFFF` | background | desk canvas |
| `--bg-surface` | `#FFFFFF` | `#191B1E` | `#FFFFFF` | surface-container-lowest | cards, the sheet |
| `--bg-raised` | `#F5F3F0` | `#24272A` | — | surface-container-low | meta-field band, `.sol` band, KaTeX chip |
| `--bg-hover` | `#EFEEEB` | `#303338` | — | surface-container | hover wash, selected-row pre-state |
| `--text-primary` | `#1B1C1A` | `#E6E8EB` | `#111111` | on-surface | body ink |
| `--text-secondary` | `#575F67` | `#A3A6AB` | `#555555` | secondary graphite | meta, captions, labels |
| `--border` | `#E2DFD9` | `#3A3D42` | `#999999` | rule / outline-variant | 1px ruled borders, grid line |
| `--border-strong` | `#747780` | `#6B6F75` | `#111111` | outline | input borders ≥3:1 (1.4.11) |
| `--primary` | `#0E3566` | `#436798` | `#111111` | primary navy | CTA fill; form-control accent follows it (F2 fold); question numbers |
| `--primary-hover` | `#2B4C7E` | `#496FA1` | — | primary-container | button hover — v2.3 F5: dark hover *lifts* (the old `#24324E` slab darkened the CTA toward "disabled") |
| `--primary-ink` | `#0E3566` | `#A7BFDB` | `#111111` | on-primary-container | links, pressed-toggle text; light-mode eyebrow ink; dark quiet-blue (C ≤ .05; J3: numbers use it) |
| `--primary-soft` | `#D6E3FF` | `#232F3E` | `#FFFFFF` | primary-fixed | selected chip, ANSWER chip, toggle ON |
| `--primary-soft-ink` | `#001B3D` | `#B0C6E1` | `#111111` | on-primary-fixed | ink on `--primary-soft` — 7.76:1 AAA (v2.3 row) |
| `--on-primary` | `#FFFFFF` | `#F2F3F6` | `#FFFFFF` | on-primary | text on primary fill — pinned dark (F3 fold; was un-overridden white while docs claimed a never-built `#0A1220` pair) |
| `--grid-line` | `#E2DFD9` | `--ws-grid: rgba(230,232,235,.08)` | `#E2DFD9` | outline-variant @~45% | graph-paper strokes; dark routed via the var, screen-only (J5); effective ≈ `#292C2F` on the sheet, decorative 1.23:1 — the print grid rule is unchanged |
| `--focus` | `#0E3566` | `#B0CAE9` | — | primary-container role | 2px ring, offset 2px; ≥3 vs every surface it meets: 10.25 surface · 8.92 raised · 8.06 on soft |
| `--eyebrow` | `#0E3566` | `#D9B27A` | — | tertiary family (v2.3) | sheet + topic eyebrow ink — **the sole warm token in dark**, bound to exactly `#sheet-eyebrow` and `.topic h2`; light eyebrows stay navy; never a surface/border/scrim/ring/control |
| `--shadow-ring` | — (real shadow) | `#2C2F34` | — | shadow substitution | 1px ring replacing `.shadow-sm/.xl` in dark (1.28:1 whisper vs surface) |
| `--error` | `#BA1A1A` | `#E66E68` | `#111111` | error | validation text (screen): 5.58 surface · 6.20 page |

Dark OKLCH authoring (exact; every hex above is its in-gamut sRGB round-trip): page `oklch(0.170 0.006 260)` · surface 0.220 0.007 · raised 0.270 0.008 · hover 0.320 0.009 · border 0.360 0.010 · border-strong 0.540 0.011 · ring 0.305 0.009 · ink 0.930 0.005 · secondary 0.725 0.008 — shared interactive set (identical in the rejected Proposal A): fill 0.510 0.088 256 · hover 0.535 0.090 256 · on-primary 0.965 0.004 260 · quiet-blue ink 0.795 0.048 253 · soft 0.300 0.033 255 · soft-ink 0.820 0.045 253 · focus 0.830 0.052 252 · error 0.680 0.150 25 · brass 0.785 0.085 76.

**Retired:** `--success`, `--success-tint`, `--success-text`, `--rule-dot` (solution boxes move to the navy chip family; dotted print baseline is replaced by graph-paper boxes). **Contrast (measured, sRGB):** L ink/surface 17.4, L ink/page 15.9, L secondary/surface 6.4, L white/navy 11.9, L navy/soft 8.6, L border-strong/page 4.4 (1.4.11 ✓), L focus/surface 10.9. **D (v2.3 Graphite):** ink/surface 14.06, ink/page 15.61, ink/raised 12.23, ink-on-header-scrim 15.50; secondary/surface 7.07, secondary/page 7.85, secondary/hover 5.19; quiet-blue ink/surface 9.14, /page 10.15; on-primary/primary 5.21 (hover 4.65); soft-ink/soft 7.76; focus/surface 10.25, /raised 8.92, /soft 8.06; border-strong/surface 3.42 ✓ (1.4.11); brass/surface 8.71, /raised 7.58; error/surface 5.58. Decorative pairs are intentionally quiet (border 1.58, ring 1.28, screen grid 1.23 — mirroring light `--border` at 1.18). P ink/paper 18.8.

**Theme system (identical to v1.1 — do not change):** `localStorage["mw-theme"] ∈ {auto,light,dark}`, `data-theme` on `<html>`, head boot script stays, CSS resolves with the same three blocks (`:root` light / `prefers-color-scheme` dark / `[data-theme="dark"]`), print re-declares **all** tokens to the Print column last, unscoped. **Dark consistency rules (v2.3, ratified — supersede the prior navy-family ruling; history in the judgment record below):** **(1) Hue lock** — all dark neutrals live at H 250–265° with C ≤ 0.012: near-neutral graphite, never a tinted slab; chroma must not rise with lightness (v2.2 shipped a C .024→.054 ramp — the anti-pattern, fixed). **(2) One-accent rule** — blue only where a user can *act*: CTA fill, form accent, selected state, focus ring, links; interactive fills keep C .088–.090, blue *text* keeps C ≤ .05; blue never decorates eyebrows or editorial surfaces (rule 3 governs them). **(3) Warm is brass, nowhere else** — `--eyebrow` `#D9B27A` is the sole warm token in dark, bound to exactly the two hooks `#sheet-eyebrow` and `.topic h2`, dark-mode-only; light eyebrows stay navy `--primary-ink`; brass never enters surfaces, borders, scrims, rings, focus, or controls — and no warm hue enters any dark neutral. **(4) Ladder discipline** — page < surface < raised < hover < border, ΔL ≥ .045 per step, floor L .170 (no pure black), ink ceiling .930 (no pure white); scrims are the same solid at α (.92/.88/.75), never new hexes; the `/60` `/40` secondary flattening to one opaque value is deliberate (alpha-correct tiers would drop small text below AA). **(5) Pair floors** — body ink ≥ 7, secondary ≥ 4.5, interactive boundaries and focus ≥ 3; decorative hairlines (rules, shadow-ring, screen grid) stay intentionally quiet (1.2–1.6, mirroring light). Mirror discipline rides on the unchanged mechanism: the two dark CSS blocks stay value-identical and the §7 footer band mirrors §5 surface/border/secondary exactly.

### Dark judgment record (v2.2 → v2.3)

Owner verdict 2026-12-01 — "dark mode looks too AI" — ran through a curator Detect + palette pass; full findings, Removal Tests and the 1:1 selector fold map live in `docs/DARK-DESLOP.md`. Quantitative evidence: every light neutral sits warm (H 78–91°) while v2.2 dark chrome sat at H ≈ 260° with chroma *rising* up the ladder (canvas C .024 → selected-slab C .054) — flat cool near-black plus one saturated blue painted on ~8 roles. Notably, every v2.2 dark pair *passed* contrast: the defect was brand material and missing overrides (F1–F3, F5), never accessibility.

- **Both palettes were authored and rendered side by side; the rendered A-vs-B comparison informed the choice — the owner ratified B "Graphite desk" over A "Lamplight"** — warmth stays out of dark surfaces — **and separately ratified J2 = yes: the brass eyebrow ink is kept**, decoupled from the rejected Proposal A by owner call. Net system: graphite materials, one quiet interactive blue family, exactly one warm accent role.
- **J3** — dark question numbers stay quiet blue `#A7BFDB` (via `--primary-ink`); no demotion to secondary ink.
- **J4** — app-bar `backdrop-blur-xl` removed from the header markup: blur behind the 92%-alpha token-bound scrim served no visible function. Scrim alpha unchanged (dark `bg-surface/90` = page at .92; ink-on-scrim 15.50).
- **J5** — dark screen workspace grid `--ws-grid: rgba(230,232,235,.08)` (effective ≈ `#292C2F`, decorative 1.23:1), routed through the var with the light `rgba(195,198,208,.25)` fallback in `js/sheet.js`; the print graph-paper rule (§Print Worksheet 5) is untouched — its stylesheet-`!important` declaration keeps precedence over the inline style, so no dark value can reach paper.
- **Defect folds carried into the dark column:** **F1** — the `.thm` container's hard-coded light `#c3c6d0` border gets a dark override = `--border` dark `#3A3D42`. **F2** — `accent-primary` gets a dark override = CTA fill `#436798`; native checkbox/slider states previously painted light-navy `#0E3566` at 1.4:1 on dark cards (verified computed in real Chrome), white glyph on the new value 5.78. **F3** — `--on-primary` dark pinned `#F2F3F6`: the un-overridden-white vs never-built-`#0A1220` disagreement is resolved; pair 5.21 AA. **F5** — dark `--primary-hover` becomes the *lifting* fill `#496FA1` so hover brightens the CTA (matching light's `#0E3566→#2B4C7E` behavior) instead of sinking to a slab. **F4 (doc↔CSS drift)** — ended by this ratification: the dark column above is the single source of dark truth; the `math.css` §5/§7 + `sheet.js` fold executes next via the owning specialist against DARK-DESLOP Proposal B's 1:1 table.
- **Superseded ruling (recorded, no longer binding):** v2.2 held that dark stays in the navy→ink-blue hue family with tones of the warm paper excluded from dark backgrounds, and claimed the family's chroma was "drained". Measured against the build it failed its own premise (the dark ladder was the project's *most* chromatic neutrals) and severed dark from the brand material. Consistency rules 1–5 replace it; nothing about light or print changes.

## Typography

**Webfonts — DECISION: adopt.** One `<link>` (no self-hosting, no npm): `Source Serif 4` 600;700, `IBM Plex Sans` 400;500;600, `JetBrains Mono` 400;500, `display=swap`. Honest degradation: offline, Georgia renders the serif roles, system sans the body, `ui-monospace` the mono role — layout is metric-similar and nothing breaks (same risk class KaTeX's CDN link already carries). `font-variant-numeric: tabular-nums` on all mono/meta values.

- **Roles:** Source Serif 4 → `h1#title` 30/1.25/600, `#ptitle` (sheet title), card headings. IBM Plex Sans → all UI and question text 16/1.55. JetBrains Mono → **numeric/meta only**: `.q > b` question numbers (navy, like Stitch's `01.`), `#ptot`/Score value, `#ptitle` pill text — plus the raw-text offline math fallback (`.fr`, unrendered `\( \)` text): math *content* is always KaTeX (hard requirement 1); mono never replaces it.
- **Eyebrows:** topic `h2` and the print band label are uppercase 12–13px/600, `letter-spacing .08em`, color `--primary-ink` (screen, light) — Stitch's `BC MATHEMATICS • PRACTICE SHEET` voice. **v2.3 (J2):** in dark mode the two sheet-eyebrow hooks (`#sheet-eyebrow`, `.topic h2`) take `--eyebrow` brass `#D9B27A` — AAA on graphite (8.71 surface / 7.58 raised); light and print eyebrows unchanged.
- **KaTeX rules (carried from v1.1, values kept):** `.q, .sol, .katex { color: inherit }` (no `.katex` color rules — theme+print correctness rides on this), `.katex { font-size: 1.12em }` screen / `1.05em` print, `.q, .sol li { line-height: 1.7 }`, `.katex-display { margin: 8px 0; overflow-x: auto }`, `.fr` border `currentColor`. **v2 addition — chip language around math, on screen only:** inline `.katex` inside `.q` and `.sol` sits on a `--bg-raised` chip: `padding: 1px 6px; border-radius: 4px; background: var(--bg-raised)`. Print: `background: none` (ink economy) — formulas stay black Computer Modern on white paper, optically matching the serif sheet.
- **Print type (unchanged):** `"Times New Roman", "Liberation Serif", Georgia, serif`; sizes in pt only: `#ptitle` 16pt/700, topic `h2` 12pt/700 uppercase, question 12pt/1.5, steps 11pt/1.45, `table.t` 11pt, meta/footer 8–10pt. No webfont in print stacks — the sheet must look photocopied, not webbed.

## Layout

Spacing scale unchanged: `--sp-1..7` = 4/8/12/16/24/32/48 (Stitch rhythm maps onto it: gutter 1.5rem = `--sp-5`).

**Screen ≥960px — builder split (screen 02's language, one page):** `body { display: grid; grid-template-columns: minmax(320px, 380px) minmax(0, 1fr); gap: var(--sp-6); max-width: 78rem; padding: var(--sp-6) var(--sp-5) }`. `.no-print` → column 1 = config rail: `h1#title` serif + `.ctl` as one white ruled card (`--bg-surface`, 1px `--border`, radius `md`, `--sp-4` padding, card shadow); `#out` → column 2 = the paper: white sheet (`--bg-surface`, 1px `--border`, radius `md`, padding `28px 32px`, sheet shadow below) with `max-width: 720px; margin-inline: auto`. Print header `.pr` stays `display:none` on screen as today. **<960px:** single column stack; touch targets ≥44px.

**Print:** `@page { size: Letter portrait; margin: 19mm 18mm 20mm }` (no-JS default; `<paper-size>` may override size+gutter per format); `body { display: block; max-width: none; padding: 0 }`. Sheet header band → 2-col questions within topic → topic page breaks (see Print Worksheet).

## Elevation & Depth

Paper depth is shadow, not tint. Light: rail card `0 1px 2px rgb(26 29 32 / .05)`; `#out` sheet `0 4px 16px rgb(26 29 32 / .05)` (Stitch sheet shadow). Dark: no shadows — surface steps (`page < surface < raised < hover`, ΔL ≥ .045/step) and borders carry depth; the §5 `.shadow-sm/.xl` substitution is the 1px `--shadow-ring` `#2C2F34` (v2.3 re-value from `#233046` — same whisper role, no glow). Print: zero shadows, zero fills except the two sanctioned exceptions (graph grid; all chips are screen-only).

## Shapes

`--radius-sm: 4px` (buttons, inputs, chips — Stitch default) · `--radius-md: 8px` (cards, sheet) · `--radius-full: 999px` (`.thm` segmented pill). Rules: solid 1px `--border` for structure; `--grid-line` exclusively for graph-paper box strokes; topic `h2` keeps bottom hairline on screen, none in print. **Retired:** the dotted 1px `--rule-dot` print baseline (superseded by `.space` grid boxes).

## Components

- **Buttons.** Primary (bare `.acts button`: Generate, Print questions): bg `--primary`, text `--on-primary`, 600, `9px 16px`, radius `sm`; hover `--primary-hover`; active `translateY(1px)`; min-height 38px, `inline-flex`, gap 7px; `svg.ic` inherits `currentColor` (`.ic{flex:none}`). Secondary (`.s`): `--bg-surface`, 1px `--border-strong`, text `--text-primary`; hover `--bg-hover`. Keep `.acts` as a wrapping row — the full-width navy CTA from screen 02 is **not** reproduced (markup gives no per-button hook to promote Generate alone; defer).
- **Topic chips `#tps label` (bare grid → chips, req E):** each label gets `border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 4px 8px; background: var(--bg-surface)`; hover `--bg-hover`; selected via `#tps label:has(.tp:checked)` → bg `--primary-soft`, border-color `--primary`, text `--primary-ink`. `input[type=checkbox]{accent-color: var(--primary)}` — v2.3 F2: the dark blocks add the `.accent-primary` override (dark `#436798`) so native controls follow `--primary` in both themes. Auto/None `.s` buttons unchanged (secondary style).
- **Fields.** `#cnt`/`#lv`: `--bg-surface`, 1px `--border-strong`, radius `sm`, `7px 10px`; `#cnt{width:72px}`; `#file{display:none}`.
- **Focus (unchanged):** `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }` — navy 2px in light. Never removed without substitute.
- **Theme pill `.thm` (kept, restyled tokens only):** segmented radiogroup exactly as v1.1 mechanism (`:has()` pill bg, hidden-but-focusable radios, ring via label); selected pill = `--bg-surface` + 1px `--border` + `0 1px 2px rgb(26 29 32 /.10)`. **v2.3 folds:** dark container border override `#3A3D42` replaces the leaked hard-coded light `#c3c6d0` (F1); dark selected pill = `--primary-soft` `#232F3E` / ink `#B0C6E1` / inset ring `#B0CAE9`.
- **Answers toggle `#ansbtn`:** state via `[aria-pressed="true"]` only → bg `--primary-soft`, border `--primary`, text `--primary-ink`.
- **Question block `.qa` on the paper:** *unboxed flow content* (v2 change): no border/bg/shadow — it sits on the white sheet; `.qa { margin-bottom: var(--sp-4) }`; `.q > b` number → mono stack, color `--primary`, font-weight 500 (Stitch's navy `01.`). Topic `h2` = uppercase eyebrow (Typography) + bottom hairline.
- **Working space `.space`:** **screen: `display:none` — unchanged hard requirement (no blank gaps).** **Print: graph-paper box** — `display:block; height:48mm; border: 0.5pt solid var(--grid-line); background: repeating-linear-gradient(to right, var(--grid-line) 0 0.5px, transparent 0.5px 5mm), repeating-linear-gradient(to bottom, var(--grid-line) 0 0.5px, transparent 0.5px 5mm); print-color-adjust: exact` (Print §5 governs the scoped exception). Hidden in `body.key`.
- **Solution box `.sol` (screen, `body.show`):** bg `--bg-raised`, `border-left: 3px solid var(--primary)`, radius `sm`, `10px 14px`, margin-top `var(--sp-2)`; label `b`s ("Step by step", "Answer:") = uppercase eyebrow 12px/700 ls .06em color `--primary-ink`; steps `ol` 14px, marker mono `--text-secondary`; formulas get the chip band above, raw answer values bold `--text-primary`. (Stitch's `#D6E3FF` chip wraps the answer *value* — markup has no span around it; v2 chips the label + formulas and reserves value-chips for whenever markup next changes; do not restructure HTML for this.)
- **Note `.note`:** 13px `--text-secondary`, max 70ch; inline `code` 12px mono, `--bg-raised` bg, 1px `--border`, radius 4px. v2 copy hook: the existing "turn off Headers and footers" guidance stays true for Chrome/Edge (CSS prints its own footer) — Print §6.
- **Diagrams/tables on the sheet:** `svg.tri`/`table.t` inherit `currentColor` — navy-ink strokes on screen paper, black in print; `table.t` 1px `--border` cells screen, `0.75pt solid #111` print.

## Print Worksheet

`@media print` overrides everything above; `body.key` swaps to answer-key mode. Reconciled from screen 04 (the printed-page truth)

**Format gutters (A4 QA 2026-12-01):** `<paper-size>` injects per-format `@page` margins — Letter `19mm 18mm 20mm` (also the static print.css default), A4 `19mm 15mm 20mm` — so the writing measure is format-invariant at **180mm = 36 full 5 mm graph columns** on both papers. The rule: never rescale the grid to the paper; narrow the gutter. + screen 03 (answer key), filtered through the shipped requirements.

1. **Token reset** (unchanged): every token re-declared to the Print column, unscoped, last. No theme may survive into print.
2. **Sheet header band `.pr`:** `display:block`. `.pr::before { content: "STUDENT PRACTICE SHEET" }` / `body.key .pr::before { content: "ANSWER KEY" }` — eyebrow 8pt uppercase tracked `#555`. The key pill (req D): the `::before` is NOT a solid fill (a black slab wastes ink and may drop when backgrounds are off) — pill via `border: 0.75pt solid #111; padding: 0.5mm 2mm; border-radius: 2mm`, inline at the end of the eyebrow row. `#ptitle` 16pt serif 700, **left-aligned** (Stitch 04), band closed by a 1mm bottom rule `#E2DFD9`. `p.ws-meta`: flex row, gap `8mm`, each `> span` `flex: 1 1 auto; min-width: 36mm` so a future `Block:` span slots in; `.fill { border-bottom: 1px solid #111; min-width: 40mm }`, `.fill.sc { min-width: 12mm }`, Score value (`#ptot`) tabular 12pt. "Score: ___ / N" is the existing Score span — adopted as-is.
3. **Two-column packing within each topic (default) + per-topic fresh page (hard):** `@media print { #out { columns: 2; column-gap: 8mm } #out h2 { column-span: all; break-before: page; break-after: avoid } #out > h2:first-child { break-before: auto } .qa { break-inside: avoid } }`. Stitch's continuous flow governs *inside* a topic; the topic break governs *between* topics; first topic flows under the header band. Fallback if a future engine mis-handles columns × paged media: `columns: 1` — single column remains spec-compliant, just taller (verify in Chrome print preview).
4. **Question blocks:** as today (12pt question, `.q b` bold serif number — mono webfonts never enter print), `.qa { margin: 0 0 8mm }`.
5. **Graph-paper exception (v1.1 rule amended):** v1.1 said *"never print-color-adjust: exact"*. v2 scopes the ban: `exact` is permitted **only** on `.space` grid backgrounds — the working box is the sheet's functional core, not decoration, and `#E2DFD9` 0.5px strokes on ~5mm cells (the capture's effective blend ≈ 45% of #C3C6D0 on white) survive photocopy as faint guides. If backgrounds are suppressed by an old engine ignoring `exact`, `.space` degrades to its 0.5pt border — still a working box. Everything else stays economy-default; no other fills ever get `exact`.
6. **Page footer "Page n of m":** `@page { @bottom-left { content: "Aligned with the BC Mathematics curriculum" } @bottom-right { content: "Page " counter(page) " of " counter(pages); font-size: 8pt } }` — **support: Chrome/Edge 131+, not Firefox/Safari (MDN BCD, checked 2026-11)**. Decision: adopt as progressive enhancement; no JS page-counting hack. Chrome/Edge users keep "Headers and footers" **off** (CSS prints its own footer); Firefox/Safari users who need numbers turn browser headers/footers **on** — `.note` copy stays honest for both.
7. **Answer key `body.key`:** `.space{display:none}`; `.sol{display:block}` ink-only: `border: 0.75pt solid #111; padding: 2mm 3mm; margin-top: 2mm; background: none`, steps 11pt, answer line bold `#111` inside a hairline chip (`border: 0.5pt solid #111; border-radius: 1mm; padding: 0 1.5mm`) — the #D6E3FF fill is screen-only. **DEFERRED (no data, do not invent):** `[n marks]` badges, Total-Marks/Est-Time meta strip, TEACHER NOTES band — absent from `curriculum-grade8.js`; re-open when mark values land in the data.
8. **Never** print fills/shadows/webfonts; KaTeX prints as serif `currentColor` (req: LaTeX never dropped).

## Adopt / Adapt / Defer ledger

| Stitch element (screens 01–04) | Decision | Where it lands |
|---|---|---|
| Warm desk canvas + white sheet, navy #0E3566, rule #E2DFD9 | **Adopt** | Colors table (light) |
| Dark mode (absent in Stitch) | **Author** → **v2.3 re-author: ratified "Graphite desk" + brass-eyebrow exception (J2)** | Colors dark column, consistency rules 1–5, Dark judgment record |
| Source Serif / IBM Plex / JetBrains Mono | **Adopt** w/ `<link>` + system fallbacks | Typography |
| KaTeX equations in mono chips | **Adapt** — chip *band* around `.katex` (screen); mono stays meta/fallback-only | Typography |
| 2-col packed questions (04) | **Adapt** — CSS `columns` within topic; `column-span: all` on h2 keeps topic breaks | Print §3 |
| Topic-fresh-page (user req, absent in Stitch) | **Keep** (overrides Stitch) | Print §3 |
| Header band: eyebrow + serif title + ruled Name/Date/Block/Score (04) | **Adopt** — CSS `::before` eyebrow; generic span layout; Block = future markup hook | Print §2 |
| Graph-paper boxes (04) | **Adopt** — 48mm, `--grid-line` strokes, scoped `print-color-adjust: exact` | `.space`, Print §5 |
| "Page n of m" + brand footer (04) | **Adapt** — `@page` margin boxes, Chrome/Edge 131+; documented fallback | Print §6 |
| ANSWER KEY pill (03) | **Adopt** — hairline pill `::before` (print), navy chip (screen) | Print §2, §7 |
| #D6E3FF ANSWER chip (03) | **Adapt** — screen chip; print = hairline box (ink-safe) | `.sol`, Print §7 |
| `[n marks]`, Total Marks / Est. Time strip, TEACHER NOTES (03) | **Defer** — data has no marks; nothing invented | Print §7 |
| Config card rail + paper preview column (02) | **Adapt** — `.ctl` = rail card, `#out` = sheet; existing sections only, no tabs | Layout |
| Topic radio-list cards → checkbox chips | **Adapt** — `#tps label` chips + `:has(:checked)` tint | Components |
| Segmented Standard/Challenge/Mixed | **Keep existing** `#lv` select (restyled per Fields) | Components |
| `.thm` Auto/Light/Dark radios | **Keep + restyle** pill segmented (v1 mechanism, v2 tokens) | Components |
| Slider + −/+ stepper, full-width Generate CTA | **Defer** — `#cnt` number input + `.acts` row stay; no width hook per button | Components |
| Top app bar, nav tabs, account avatar, grades 6–12, saved curricula | **Defer** — outside current product (req 5) | — |
| Dotted print working baseline (v1.1) | **Retire** — superseded by graph boxes | Shapes, Print §5 |

## v1.1 → v2 diff map (for clean style-specialist diffs)

- **Identical:** all selectors & the "do not rename" rule; theme system (storage key, boot script, three-block resolution, print reset); `:focus-visible` pattern; `#ansbtn[aria-pressed]`; `.thm` mechanism; `#file{display:none}`; KaTeX integration numbers (1.12em/1.05em, line-height 1.7, `.fr` currentColor); spacing tokens 4–48; `.space{display:none}` on screen; topic `break-before: page` + first-child exception; `.qa break-inside: avoid`; pt/mm-only print sizing; `@page` Letter 19/18/20mm; no-Tailwind/no-preprocessor constraints; touch ≥44px <640px.
- **Value changes:** every Colors row per table A; `--radius-sm 6→4`, `--radius-md 10→8`; `h1#title` 22px sans → 30px serif; topic h2 color `--text-secondary`→`--primary-ink`; `.qa` boxed→unboxed-on-sheet; `.sol` green family→navy/`--bg-raised` family; body line-height 1.6→1.55; `#ptitle` centered→left + band rule.
- **New in v2:** webfont `<link>`; desktop grid split (rail/sheet) ≥960px; sheet shadow on `#out`; `--grid-line` token; `.space` graph-paper background + scoped `print-color-adjust: exact`; `@page` margin-box footer; `.pr::before` eyebrow + ANSWER KEY pill; screen chip band on inline `.katex`; `#tps label` chip styling via `:has()`.
- **Retired:** `--success*`, `--rule-dot` tokens; dotted print baseline; Atkinson Hyperlegible mention; the v1.1 blanket `exact` ban (now scoped, Print §5).

## BC Government Visual Identity

**v2.2 FINAL — zero-mark resolution (owner decision 2026-12-01, supersedes the entire v2.1 mark layer).** Sources verified live 2026-12-01: B.C. Visual Identity Program *Design Guidelines*, *Download Marks*, *BC Sans*, the *Guidelines for Use of the Supported by BC Mark* PDF (Feb 2024, read via pdftotext) — and, decisively, the official **Third-Party Branding Policy question matrix**, pasted by the owner 2026-12-01 (owner-supplied source; not independently fetched). Applied to this prototype: the Province is **not the sole author** (personal prototype), there is **no joint/partner program**, and curriculum alignment is **not official support** — matrix verdict branch 4: **"provincial logos should NOT be included."** Of the three offered options, the owner chose **"Follow the matrix: no marks."**

**The lesson that supersedes the size debates:** the "Supported by the Province of BC" lockup is a **relationship claim**, not decoration — it asserts the Province supports this product. A disclaimer cannot cure a false relationship claim. Every v2.1/v2.2 finding about placement, minimum size, legibility or grounds was secondary to this: with no matrix-verified relationship there is no honest size, orientation, or band in which the artwork ships. **Screen: no Crown artwork anywhere — header is the author wordmark only, footer is the text-only band below. Print: text-only (unchanged).** Any future mark use on any surface REQUIRES re-answering the matrix first: "Supported by" only if Province support is an official reality; **bare BCID / BC_ECC marks are off-limits to third parties entirely absent partner status.** Escalation for a real relationship: **GCPE / bcgovlogos@gov.bc.ca** (Application for Third Party Use).

**Official artwork rules — preserved as reference, governing only the dormant appendix below:**

- The BC Mark = symbol (sun over mountains & sea) + "British Columbia" wordmark (custom Garamond) + keyline — inseparable; never re-typeset, recoloured, boxed, framed, tilted, shadowed, or set on busy/patterned grounds; scale proportionally only. **Vertical is the officially primary orientation; horizontal is for tight spaces.**
- Background rule: light ground → positive two-colour version; **dark ground → the reverse version is mandatory**, and the sun must stay the lightest element.
- Minimum sizes — bare BC Mark web: V > 50 px, H > 25 px tall. **"Supported by" lockup: H ≥ 78 px (web) / ≥ 14 mm (print); V ≥ 134 px (web) / ≥ 22 mm (print).**
- Protective margin: clear space all around, "do not crowd". For the bare mark it is the "British"→"Columbia" interline distance; for the lockup the PDF states it qualitatively — the 15 %/16 px figure in the dormant appendix is our reading of that rule at the ratified rendered size, flagged as interpretation.
- Palette (official + measured from the real SVGs): **BCID Blue PMS 288C = CMYK 100/80/6/32 = RGB 35/64/117 = #234075**; **BCID Gold PMS 130C = CMYK 0/30/100/0 = RGB 227/168/43 = #E3A82B**; reverse lockup paints white + #FFFFFF + a blue tint measured **#7B8CAC**; solid version is single-ink **#231F20**.
- Typography (official): Adobe Garamond, Adobe Myriad, **BC Sans** — BC Sans is open-source (OFL), free for anyone; the *marks* are not.
- Legal: BC Mark is Crown copyright + registered trademark; "using the BC Mark without official consent may result in legal action". Third parties must file the **Application for Third Party Use** before publication — and the matrix decides *whether* any artwork may be used at all before questions of size or placement begin. The Main BC Mark artwork sets are **IDIR-restricted ("reserved for use by the Province only")**; the publicly downloadable suite is the **"Supported by the Province of BC"** family, placement guidance **bottom of materials; "the top is typically reserved for the author"**.
- Forms standard: printed forms use the **solid black** version (fax/scan/photocopy-safe). Stationery caveat: *"Desktop printers can't print the BC Mark accurately or professionally"* — moot under zero-mark print attribution.

### Decisions D1–D5 (v2.1 layer — SUPERSEDED by the matrix resolution; kept as design history)

These decided *where a mark would live*; with no matrix-verified relationship every mark-location row is void as instruction. D2 (navy stays primary — for light and print; the v2.3 dark-column ratification is a separate, later owner decision recorded in §Colors) and the Colours table remain valid. Recorded verbatim:

| # | Question | Decision | Why |
|---|---|---|---|
| D1 | Header leading position, footer attribution, or both? | **Screen footer band only — never the app header.** | Official placement rule says bottom = supporter, top = author. The author's voice here is the Stitch serif `h1#title`, unchanged; a header mark would fake government authorship — the one look this prototype must not borrow. |
| D2 | Shift palette to BCID colours, or keep navy? | **Keep `#0E3566` as primary — zero existing token changes. BCID values enter as new, art-only tokens.** | #234075 vs #0E3566 is a ~1 L*-step difference (adjacency ratio 1.20) — close enough to harmonise, far enough that renaming `--primary` would cascade every measured v2 contrast pair for zero brand gain. The mark carries its own colours and must never be retinted to match ours either. |
| D3 | Print treatment on the worksheet? | **Text-only on paper — no artwork.** | Forms standard wants the solid black mark, but the stationery rule warns desktop printers can't reproduce the mark professionally, and a worksheet is desktop/photocopier output by definition. Print attribution remains the existing `@page` bottom-left line (Print §6), copy unchanged. The solid SVG still ships in the asset set for a user-elected opt-in (rules below). |
| D4 | Dark-mode logo treatment? | **Reverse lockup on dark `--bg-surface`.** | Official rule mandates `rev` on dark grounds. Verified from the real SVG: background rect is `fill:none` (no white box), fills are #fff + #7B8CAC + #e3a82b (sun stays lightest ✓); tint vs `#171E29` = **4.93:1** ✓ AA graphics, white vs `#171E29` = 16.7:1. *(v2.3 note: dark surface is now `#191B1E`; the rev pair must re-measure against graphite before any future mark ships.)* No publicly available reverse *bare* mark exists — the Supported-by rev suite is the only verified dark-safe artwork. |
| D5 | Adopt BC Sans? | **No — Plex / Source Serif / JetBrains Mono stand; BC Sans documented as the future lever.** | BC Sans is required for *official* gov web properties; this is a personal prototype. Swapping now breaks the approved Stitch pairing and re-opens all type metrics for no gain. If a third-party application is ever filed, BC-Sans-for-UI belongs to that pass. Adoption path is legal + verified downloadable (OFL). |

### Colours touched (before/after)

| Token | Before | After | Role |
|---|---|---|---|
| *(all existing tokens)* | — | **unchanged** | Navy stays `primary`; dark column, print column, focus — untouched. |
| `bcid-blue` | — | **#234075** (new) | Lockup artwork only. Measured: 10.19:1 on white, 9.69:1 on warm paper — decorative; never UI text/fill. |
| `bcid-gold` | — | **#E3A82B** (new) | Artwork only. **2.12:1 on white → banned as text or lone accent anywhere in UI.** In-mark (vs blue) 4.80:1 ✓. |
| `bcid-rev-tint` | — | **#7B8CAC** (new) | Artwork only — documents the reverse lockup's 60 % blue tint. |
| `bcid-solid-ink` | — | **#231F20** (new) | Artwork only — the solid/print variant's single ink. 16.30:1 on white. |

> **v2.3 scope note:** the "*(all existing tokens) unchanged*" row held for the identity pass; v2.3 changes dark *values* only (§Colors Dark judgment record) — no token renamed or rewired, `bcid-*` stays untouched, orphaned and art-only, and the adjacency rule still holds.

**Adjacency rule:** the two navies must never meet as adjacent UI fills (navy button beside a full-width BCID band reads "off-by-one, by accident"). Under v2.2 zero-marks the guard is stricter in practice: no `bcid-*` value enters any UI surface at all — the tokens document the **archived** artwork palette only, kept so the dormant geometry stays reproducible (they surface in lint as intentionally orphaned — do not "fix" by wiring them into UI, and do not delete before the archive is de-ratified).

### Text-only attribution band (v2.2 FINAL — screen footer; implementation target: `index.html` + `math.css` via the owning specialists)

- **Markup amendment:** the Overview clause *"the only permitted markup additions"* is widened by exactly one item — `<footer id="idfoot" class="no-print">` as the last child of `<body>`, containing `<div class="id-attrib">` with three `<p>` (below). The standalone author footer is retired into this band: **one footer band, one hairline** (review F4). **No identity `<img>` anywhere** — the v2.1/v2.2 review-cycle `#bclockup` and header `#bcmark` are retired with the artwork. If markup changes are vetoed, the three lines ship as text rows in the existing author footer — the attribution needs no special markup to be honest.
- **Band — full-bleed + inner container (the only compliant pattern, and it governs this text band too):** `background: var(--bg-surface)` + `border-top: 1px solid var(--border)` sit on the full-width `<footer>`; width is constrained on an **inner** wrapper (`max-w-7xl mx-auto px-margin`, the 1280px column), never on the painted element — `max-width` + `margin:auto` on the backgrounded element makes the band an island with a truncated hairline on >1280px viewports (review F2). Colors token-bound only: bespoke `#141c29`/`#2c3a52`-style grounds/hairlines are banned (review F3).
- **Content — left-aligned stack, band `padding: var(--sp-5) 0` (24px vertical, inner `px-margin` carries the sides; ≤640px: same left-aligned stack, no centering variant); line gap 4px; all three lines `--text-secondary` in both themes:**
  - **Line 0** — 12px: *"© 2026 BC Math Studio · Print-Ready — Tactile Paper Edition"* — merged © row (F4); product copy, editable with the product, screen-only.
  - **Line 1** — 13px: *"Not an official Government of British Columbia application — personal-use education prototype aligned with the B.C. Mathematics curriculum."* (locked, carried from v2.1).
  - **Line 2** — 12px: *"The B.C. K-12 Mathematics curriculum is ©/™ King's Printer for the Province of British Columbia; referenced here for alignment only."* — **replaces the v2.1 marks-copyright line**: a content credit, honest because the topic taxonomy genuinely sources the curriculum, and it asserts no relationship that branch 4 denies.
- **Canonical one-liner for reuse (README/About), v2.2:** *"This prototype is not affiliated with the Province of British Columbia. It references the B.C. K-12 Mathematics curriculum, which is ©/™ King's Printer for the Province of British Columbia."* (The v2.1 lockup-centric one-liner is retired with the artwork.)
- **Header slot: author-only — doubly settled.** The matrix bars artwork on any surface, and the physical-constraint finding stands on its own for any matrix-verified future: a 64px bar admits no compliant lockup size (78/134px floors), and a bare-mark icon (≥25px H) is off-limits without partner status. The serif wordmark is the only voice up top.

### Dormant geometry appendix — the ratified "Reviewer geometry" (owner-ratified 2026-12-01, archived the same day; NOT shipped)

Preserved so a future matrix-verified relationship (GCPE approval) can start from a compliant spec — nothing here is license to use; re-answer the matrix first:

- **Artwork:** H lockup canonical — `#bclockup { height: 78px; width: auto; display: block }`, the official web minimum exactly (viewBox 644.53×289.15 → ≈174×78 rendered). Light serves `bcid-supported-h-rgb-pos.svg`, dark `bcid-supported-h-rgb-rev.svg` (rev mandatory on dark grounds; measured 4.93:1 tint on `#171E29` — historical v2.2 surface value; dark surface is `#191B1E` since v2.3, re-measure per the D4 note), swap on the three-block theme mechanism. V ships only if a layout legitimately fits ≥134px; at 40/49px the embedded wordmark+tagline render illegibly — never below any floor.
- **Band row (then):** mark-left / text-right, flex `align-items:center`, gap `var(--sp-5)` 24px; clear space ≥16px (our flagged interpretation of the qualitative rule at 78px ≈ 12px, rounded up); ≤640px stack, gap 16px, 78px floor kept; alt `alt="Supported by the Province of British Columbia"`; never on warm canvas / graph-paper / busy grounds. The same full-bleed + inner-container band rule above governs.
- **Copy (then):** line 1 kept; the v2.1 marks-copyright line 2 returns alongside artwork (it was accurate *about the marks*, just paired with the wrong relationship claim).
- **Production must NOT host the artwork files today:** everything in `prototype/assets/` named `bcid-*` moves to `clients/math/references/bc-identity-archive/` — reference material, not served assets (no Crown artwork from a third-party prototype; the `<img>`-only delivery rule still applies *if* any ever ships).

### Asset archive (dormant — currently unserved; former v2.1 "Asset manifest")

Fetch/probe records kept for provenance; **none of these serve in production** (relocate to `references/bc-identity-archive/`):

| Local filename | Source | Probe result (2026-12-01, curl) | Status |
|---|---|---|---|
| `bcid-supported-h-rgb-pos.svg` | member `BCID_Supported_H_RGB_pos.svg` (32,723 B) of `supportedby_english.zip` | zip 200 `application-x/force-download`, 8.3 MB; member verified after local extract: transparent bg, fills #234075/#e3a82b/#fff | **ARCHIVE — unserved** (matrix branch 4); dormant-appendix canonical artwork if a relationship is ever granted |
| `bcid-supported-h-rgb-rev.svg` | member `BCID_Supported_H_RGB_rev.svg` (32,723 B) of same zip | member verified: transparent bg, #fff/#7b8cac/#e3a82b | **ARCHIVE — unserved**; dark-ground rev rule documented in appendix |
| `bcid-supported-v-rgb-pos.svg` | member `BCID_Supported_V_RGB_pos.svg` (33,651 B) | member verified: transparent bg, #234075/#e3a82b/#fff | **ARCHIVE — unserved**; V only ever relevant at ≥134px (see appendix) |
| `bcid-supported-h-solid-pos.svg` | member `BCID_Supported_H_Solid_pos.svg` (32,313 B) | member verified: single ink #231f20 | **ARCHIVE — unserved**; the v2.1 print opt-in is dormant behind the same matrix gate |
| `govbc-logo-h-rgb.png` | direct URL `https://www2.gov.bc.ca/images/BCID_H_rgb_pos.png` | **200, image/png, 848×327 RGBA** — the live gov.bc.ca header/footer mark (bare BCID horizontal, light grounds only) | **ARCHIVE — reference only**; bare marks off-limits to third parties absent partner status |
| `use_of_supportedby_bcmark_feb2024.pdf` → `clients/math/references/bc-identity/` | `https://www2.gov.bc.ca/assets/gov/…/visid-pdfs/use_of_supportedby_bcmark_feb2024.pdf` | 200, application/pdf (read this pass) | rules provenance — kept |
| `10828_bcid_colouraccessibility_v1.pdf` → same refs dir | `https://www2.gov.bc.ca/assets/gov/…/visid-pdfs/10828_bcid_colouraccessibility_v1.pdf` | 200, application/pdf | reference for future colour/contrast claims — kept |
| BC Sans woff2 (only if D5 flips) | GitHub raw `bcgov/bc-sans` → `packages/bc-sans/fonts/BCSans-{Regular,Bold,Light}.woff2`; also `bcsansfont_web.zip` on gov.bc.ca; npm `@bcgov/bc-sans` | GitHub raw 200 (209–254 KB ea); zip 200; npm registry 200 | documented adoption path, OFL-legal — unaffected by zero-marks (font ≠ mark) |

ZIP base URL (historical fetch record — do NOT re-extract into production): `https://www2.gov.bc.ca/assets/gov/british-columbians-our-governments/services-policies-for-government/policies-procedures-standards/web-content-development-guides/corporate-identity-assets/visid-files/supportedby_english.zip?forcedownload=true`

### Deviation record — the full arc (v2.1 → v2.2 FINAL)

| # | Step | Outcome |
|---|---|---|
| M0 | **Visual-consistency request** (v2.1): "Supported by" layer designed, footer-band spec H ≥78/80px (D1–D5) | Compliant on paper; never shipped |
| O1 | Review-cycle owner overrides: mark **in the header** (overriding D1) and rendered **small (40/49px canvases)** | 36px V inside a 64px bar — embedded wordmark/tagline illegible; D1's fake-authorship risk realised; the physical constraint recorded: **no compliant lockup size fits a 64px bar** |
| G | "Reviewer geometry" ratified by owner (same day): header author-only, **H @ 78px** canonical, merged full-bleed band, token-bound colors | Physically compliant geometry achieved (F1–F8 resolved) — **voided by M1 before implementation**; the header-constraint finding survives as still-valid for any future artwork decision |
| M1 | Owner pasted the official **Third-Party Branding Policy question matrix** → applied to this product: not sole author, not partner, alignment ≠ support → **branch 4: "provincial logos should NOT be included"** | Owner chose **"Follow the matrix: no marks"** — the lockup's *supported-by* claim was never factually true, and **a disclaimer cannot cure a false relationship claim**. Supersedes the entire placement/size debate |
| — | Resolution: screen + print **text-only**; artwork files archived out of production; dormant appendix + escalation retained | **GCPE / bcgovlogos@gov.bc.ca** — Application for Third Party Use — is the only path back to the appendix geometry |

### Print treatment (final)

Text-only, unchanged since v2.1/D3: no mark artwork on paper; the v2 `@page` bottom-left footer *"Aligned with the BC Mathematics curriculum"* (Print §6) is the print attribution. The v2.1 user-elected solid-print opt-in is **dormant behind the same matrix gate** (zero relationship ⇒ no artwork on paper either); `bcid-supported-h-solid-pos.svg` lives in the archive, not in `prototype/assets/`.

### Could NOT verify (do not invent around these)

- **Bare BC Mark artwork (any vector or reverse raster):** Main-BC-Mark full sets live on `intranet.gov.bc.ca` (IDIR-only). Public path probes → **404**: `/images/BCID_H_rgb_rev.png`, `/images/BCID_V_rgb_pos.png`, `/images/BCID_V_rgb_rev.png`, `/images/BCID_H_rgb_pos.svg`, `/images/BCID_H_solid_*.{png,svg}`, `/images/BCID_V_solid_pos.png`. Consequence (moot under zero-marks, kept for the appendix): the only verified public dark-safe artwork is the Supported-by **rev lockup**; there is no verified public dark-safe *bare* mark.
- **Favicon/app-avatar "tiny alternate BC Mark":** IDIR "available upon request" only → **no official mark as favicon/app icon** (the matrix settles this independently of access).
- **Ministry / CleanBC / StrongerBC mark sets:** not needed here; zip URLs public on the Download Marks page but unprobed — out of scope.
- **Numeric clear-space for the lockup:** qualitative only in the PDF; the 16px figure is flagged as interpretation in the dormant appendix.
- **The Third-Party Branding Policy matrix itself:** owner-pasted 2026-12-01 — treated as ground truth per owner instruction; not independently fetched this pass.

### Identity-pass Do / Don't (v2.2 FINAL)

- ✅ Serve attribution as **text only**: the band above, plus the King's-Printer curriculum credit. Credit content honestly; claim no relationship.
- ✅ Before any future artwork on any surface: **re-answer the Third-Party Branding Policy matrix**; "Supported by" only if Province support is officially real; partnership/bare-mark use only via the **Application for Third Party Use (GCPE / bcgovlogos@gov.bc.ca)** — then start from the dormant appendix, never from memory.
- ✅ Keep the band full-bleed with an inner container (no painted-element `max-width`, no boxed anything) and token-bound colors.
- ❌ **Never serve Crown artwork from a third-party prototype without a matrix-verified relationship** — no `<img>`, no inlined SVG, no CSS `content:`, no favicon/app-icon mark, no print artwork. This is the load-bearing rule of the release.
- ❌ Never place artwork in the header slot (matrix-barred; and independently, no compliant lockup size fits a 64px bar).
- ❌ Never render the lockup below its floors (H 78px / V 134px web; 14mm / 22mm print) or below legibility — the 40/49px smudge of the review cycle is the cautionary tale, recorded in the deviation arc.
- ❌ Never use `bcid-*` tokens for UI text, fills, borders or focus — they document archived artwork only (lint orphan-warnings are expected and correct); gold stays banned from UI everywhere (2.12:1).


## Do's and Don'ts (for the implementing specialist)

- ✅ Bind existing selectors exactly; the only markup additions permitted are the fonts `<link>` and (later, optional) a `Block:` span in `.ws-meta` — CSS must already tolerate 3 and 4 meta spans.
- ✅ Re-verify the contrast pairs above when editing any hex; the dark column is the ratified v2.3 Graphite system — consistency rules 1–5 (§Colors) govern every future dark value; the only sanctioned warm in dark is `--eyebrow` brass on its two hooks, never a surface, border, scrim, or control.
- ✅ Keep print ink-frugal: fills banned everywhere except the scoped `.space` grid (Print §5) — never restore `exact` on chips/pills.
- ✅ `.space` stays `display:none` on screen; KaTeX stays the only math renderer; `.katex` inherits color — no `.katex{color:…}` rules.
- ❌ No tabs/shell/grades-6–12/saved-curricula work; no inventing marks data; no JS page-count hacks; no webfonts in print stacks; no `rem`/`px` print type; no emoji icons; no `outline:none` without substitute; don't move the head boot script.
- ❌ Don't apply `columns:2` on screen `#out` — paper preview stays 1-col (compact, no blank gaps); 2-col is a print-only packing rule.

STATUS: DESIGN.md v2.3.0 — dark ratified "Graphite desk" (owner 2026-12-01; DARK-DESLOP Detect pass; rendered A/B comparison informed B over A; J2 brass eyebrows kept by separate owner call — sole warm token, dark-only, two hooks; J3 quiet-blue numbers; J4 header backdrop-blur removed from markup; J5 `--ws-grid` .08, screen-only). Colors dark column + consistency rules 1–5 + Dark judgment record are now the single source of dark truth; defect folds F1/F2/F3/F5 documented there. Next: style-specialist executes the 1:1 `math.css` §5/§7 fold (+ one-line `sheet.js` var) from `docs/DARK-DESLOP.md` Proposal B; re-render check before close. Print always-light column and the @media-screen isolation invariant untouched; identity layer unchanged from v2.2 (zero marks; `bcid-*` still archived-artwork tokens, no value touched).
