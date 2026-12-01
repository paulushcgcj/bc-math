---
name: mathworks
version: 2.0.0
description: "BC Math Sheet Studio — the Stitch 'tactile paper' design system (warm desk canvas, white sheets, ink navy #0E3566, ruled 1px borders, graph-paper working boxes) mapped onto the shipped single-page BC Grade 8 practice-sheet generator. Light + dark screen, always-light serif print; KaTeX stays the math renderer."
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
---

## Overview

**Product (unchanged):** BC Grade 8 math practice-sheet generator — `clients/math/prototype/index.html` + `math.css` (single implementation target) + `math.js` + `curriculum-grade8.js`. Pick topics → numbered questions → step solutions; print worksheet or answer key via browser print. No tabs, accounts, grades 6–12, saved curricula, or live-preview pane — v2 restyles the **one page that exists** into the Stitch language, it does not build the app shell from screens 01–03.

**Design position (v2):** "Tactile paper" per Stitch project *BC Math Sheet Studio* (`clients/math/references/stitch/`, STITCH-DIGEST.md is the token source). The screen is a warm paper desk (#FBF9F6); the config panel is a white ruled card (rail); the output column is a literal white sheet — shadow, sheet title in serif, graph-paper working boxes. Print remains the deliverable and wins every conflict: always light, serif, ink-frugal.

**Selectors the CSS binds to:** identical to v1.1 — `.no-print` > `h1#title`, `.ctl` (`b`+`.s` buttons, `#tps`, `.fld`, `.acts`, `.thm`, `.note`), `.pr` (`#ptitle`, `p.ws-meta` spans, `.fill`/`.fill.sc`, `#ptot`), `#out > h2` + `.qa` > `.q` (with `.q > b` number) + `.space` + `.sol` (`b` labels, `ol`, trailing `b:Answer:`), `body.show`, `body.key`, `.fr`, `table.t`, `svg.tri`. **The only permitted markup additions:** (1) Google Fonts `<link>` in `<head>` (Typography), (2) an optional future `Block:` span in `.ws-meta` — CSS must lay `.ws-meta > span` out generically so 3 or 4 fields both work. No renames, no new hooks elsewhere; every v2 visual is achieved on existing selectors + `::before/::after`.

## Colors

v2 = Stitch palette. Light values below; dark authored by us from the same navy/graphite family (Stitch is light-only); print is always light, ink-frugal. Names kept from v1.1 so `math.css` diffs by value, not by variable.

| Token | Light | Dark | Print | Stitch source | Purpose |
|---|---|---|---|---|---|
| `--bg-page` | `#FBF9F6` | `#101620` | `#FFFFFF` | background | desk canvas |
| `--bg-surface` | `#FFFFFF` | `#171E29` | `#FFFFFF` | surface-container-lowest | cards, the sheet |
| `--bg-raised` | `#F5F3F0` | `#1E2633` | — | surface-container-low | meta-field band, `.sol` band, KaTeX chip |
| `--bg-hover` | `#EFEEEB` | `#232D3C` | — | surface-container | hover wash, selected-row pre-state |
| `--text-primary` | `#1B1C1A` | `#E9ECF1` | `#111111` | on-surface | body ink |
| `--text-secondary` | `#575F67` | `#A5AEB9` | `#555555` | secondary graphite | meta, captions, labels |
| `--border` | `#E2DFD9` | `#2B3543` | `#999999` | rule / outline-variant | 1px ruled borders, grid line |
| `--border-strong` | `#747780` | `#68727E` | `#111111` | outline | input borders ≥3:1 (1.4.11) |
| `--primary` | `#0E3566` | `#86ABE8` | `#111111` | primary navy | CTA fill, checkbox accent, numbers |
| `--primary-hover` | `#2B4C7E` | `#9EBDF7` | — | primary-container | button hover |
| `--primary-ink` | `#0E3566` | `#9EBDF7` | `#111111` | on-primary-container | links, eyebrows, pressed-toggle text |
| `--primary-soft` | `#D6E3FF` | `#23324C` | `#FFFFFF` | primary-fixed | selected chip, ANSWER chip, toggle ON |
| `--on-primary` | `#FFFFFF` | `#0A1220` | `#FFFFFF` | on-primary | text on primary fill |
| `--grid-line` | `#E2DFD9` | `#2B3543` | `#E2DFD9` | outline-variant @~45% | graph-paper strokes |
| `--focus` | `#0E3566` | `#9EBDF7` | — | primary-container role | 2px ring, offset 2px |

**Retired:** `--success`, `--success-tint`, `--success-text`, `--rule-dot` (solution boxes move to the navy chip family; dotted print baseline is replaced by graph-paper boxes). **Contrast (measured, sRGB):** L ink/surface 17.4, L ink/page 15.9, L secondary/surface 6.4, L white/navy 11.9, L navy/soft 8.6, L border-strong/page 4.4 (1.4.11 ✓), L focus/surface 10.9. D ink/surface 13.1, D secondary/surface 6.9, D on-primary/primary 7.4, D link/surface 7.8, D border-strong/surface 3.5 ✓. P ink/paper 18.8.

**Theme system (identical to v1.1 — do not change):** `localStorage["mw-theme"] ∈ {auto,light,dark}`, `data-theme` on `<html>`, head boot script stays, CSS resolves with the same three blocks (`:root` light / `prefers-color-scheme` dark / `[data-theme="dark"]`), print re-declares **all** tokens to the Print column last, unscoped. Dark keeps the navy→ink-blue *hue family* with chroma drained; warm-paper hues (#FBF9F6, #F5F3F0) never appear in dark backgrounds.

## Typography

**Webfonts — DECISION: adopt.** One `<link>` (no self-hosting, no npm): `Source Serif 4` 600;700, `IBM Plex Sans` 400;500;600, `JetBrains Mono` 400;500, `display=swap`. Honest degradation: offline, Georgia renders the serif roles, system sans the body, `ui-monospace` the mono role — layout is metric-similar and nothing breaks (same risk class KaTeX's CDN link already carries). `font-variant-numeric: tabular-nums` on all mono/meta values.

- **Roles:** Source Serif 4 → `h1#title` 30/1.25/600, `#ptitle` (sheet title), card headings. IBM Plex Sans → all UI and question text 16/1.55. JetBrains Mono → **numeric/meta only**: `.q > b` question numbers (navy, like Stitch's `01.`), `#ptot`/Score value, `#ptitle` pill text — plus the raw-text offline math fallback (`.fr`, unrendered `\( \)` text): math *content* is always KaTeX (hard requirement 1); mono never replaces it.
- **Eyebrows:** topic `h2` and the print band label are uppercase 12–13px/600, `letter-spacing .08em`, color `--primary-ink` (screen) — Stitch's `BC MATHEMATICS • PRACTICE SHEET` voice.
- **KaTeX rules (carried from v1.1, values kept):** `.q, .sol, .katex { color: inherit }` (no `.katex` color rules — theme+print correctness rides on this), `.katex { font-size: 1.12em }` screen / `1.05em` print, `.q, .sol li { line-height: 1.7 }`, `.katex-display { margin: 8px 0; overflow-x: auto }`, `.fr` border `currentColor`. **v2 addition — chip language around math, on screen only:** inline `.katex` inside `.q` and `.sol` sits on a `--bg-raised` chip: `padding: 1px 6px; border-radius: 4px; background: var(--bg-raised)`. Print: `background: none` (ink economy) — formulas stay black Computer Modern on white paper, optically matching the serif sheet.
- **Print type (unchanged):** `"Times New Roman", "Liberation Serif", Georgia, serif`; sizes in pt only: `#ptitle` 16pt/700, topic `h2` 12pt/700 uppercase, question 12pt/1.5, steps 11pt/1.45, `table.t` 11pt, meta/footer 8–10pt. No webfont in print stacks — the sheet must look photocopied, not webbed.

## Layout

Spacing scale unchanged: `--sp-1..7` = 4/8/12/16/24/32/48 (Stitch rhythm maps onto it: gutter 1.5rem = `--sp-5`).

**Screen ≥960px — builder split (screen 02's language, one page):** `body { display: grid; grid-template-columns: minmax(320px, 380px) minmax(0, 1fr); gap: var(--sp-6); max-width: 78rem; padding: var(--sp-6) var(--sp-5) }`. `.no-print` → column 1 = config rail: `h1#title` serif + `.ctl` as one white ruled card (`--bg-surface`, 1px `--border`, radius `md`, `--sp-4` padding, card shadow); `#out` → column 2 = the paper: white sheet (`--bg-surface`, 1px `--border`, radius `md`, padding `28px 32px`, sheet shadow below) with `max-width: 720px; margin-inline: auto`. Print header `.pr` stays `display:none` on screen as today. **<960px:** single column stack; touch targets ≥44px.

**Print:** `@page { size: Letter portrait; margin: 19mm 18mm 20mm }`; `body { display: block; max-width: none; padding: 0 }`. Sheet header band → 2-col questions within topic → topic page breaks (see Print Worksheet).

## Elevation & Depth

Paper depth is shadow, not tint. Light: rail card `0 1px 2px rgb(26 29 32 / .05)`; `#out` sheet `0 4px 16px rgb(26 29 32 / .05)` (Stitch sheet shadow). Dark: no shadows — surface steps (`page < surface < raised`) and borders carry depth. Print: zero shadows, zero fills except the two sanctioned exceptions (graph grid; all chips are screen-only).

## Shapes

`--radius-sm: 4px` (buttons, inputs, chips — Stitch default) · `--radius-md: 8px` (cards, sheet) · `--radius-full: 999px` (`.thm` segmented pill). Rules: solid 1px `--border` for structure; `--grid-line` exclusively for graph-paper box strokes; topic `h2` keeps bottom hairline on screen, none in print. **Retired:** the dotted 1px `--rule-dot` print baseline (superseded by `.space` grid boxes).

## Components

- **Buttons.** Primary (bare `.acts button`: Generate, Print questions): bg `--primary`, text `--on-primary`, 600, `9px 16px`, radius `sm`; hover `--primary-hover`; active `translateY(1px)`; min-height 38px, `inline-flex`, gap 7px; `svg.ic` inherits `currentColor` (`.ic{flex:none}`). Secondary (`.s`): `--bg-surface`, 1px `--border-strong`, text `--text-primary`; hover `--bg-hover`. Keep `.acts` as a wrapping row — the full-width navy CTA from screen 02 is **not** reproduced (markup gives no per-button hook to promote Generate alone; defer).
- **Topic chips `#tps label` (bare grid → chips, req E):** each label gets `border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 4px 8px; background: var(--bg-surface)`; hover `--bg-hover`; selected via `#tps label:has(.tp:checked)` → bg `--primary-soft`, border-color `--primary`, text `--primary-ink`. `input[type=checkbox]{accent-color: var(--primary)}`. Auto/None `.s` buttons unchanged (secondary style).
- **Fields.** `#cnt`/`#lv`: `--bg-surface`, 1px `--border-strong`, radius `sm`, `7px 10px`; `#cnt{width:72px}`; `#file{display:none}`.
- **Focus (unchanged):** `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }` — navy 2px in light. Never removed without substitute.
- **Theme pill `.thm` (kept, restyled tokens only):** segmented radiogroup exactly as v1.1 mechanism (`:has()` pill bg, hidden-but-focusable radios, ring via label); selected pill = `--bg-surface` + 1px `--border` + `0 1px 2px rgb(26 29 32 /.10)`.
- **Answers toggle `#ansbtn`:** state via `[aria-pressed="true"]` only → bg `--primary-soft`, border `--primary`, text `--primary-ink`.
- **Question block `.qa` on the paper:** *unboxed flow content* (v2 change): no border/bg/shadow — it sits on the white sheet; `.qa { margin-bottom: var(--sp-4) }`; `.q > b` number → mono stack, color `--primary`, font-weight 500 (Stitch's navy `01.`). Topic `h2` = uppercase eyebrow (Typography) + bottom hairline.
- **Working space `.space`:** **screen: `display:none` — unchanged hard requirement (no blank gaps).** **Print: graph-paper box** — `display:block; height:48mm; border: 0.5pt solid var(--grid-line); background: repeating-linear-gradient(to right, var(--grid-line) 0 0.5px, transparent 0.5px 5mm), repeating-linear-gradient(to bottom, var(--grid-line) 0 0.5px, transparent 0.5px 5mm); print-color-adjust: exact` (Print §5 governs the scoped exception). Hidden in `body.key`.
- **Solution box `.sol` (screen, `body.show`):** bg `--bg-raised`, `border-left: 3px solid var(--primary)`, radius `sm`, `10px 14px`, margin-top `var(--sp-2)`; label `b`s ("Step by step", "Answer:") = uppercase eyebrow 12px/700 ls .06em color `--primary-ink`; steps `ol` 14px, marker mono `--text-secondary`; formulas get the chip band above, raw answer values bold `--text-primary`. (Stitch's `#D6E3FF` chip wraps the answer *value* — markup has no span around it; v2 chips the label + formulas and reserves value-chips for whenever markup next changes; do not restructure HTML for this.)
- **Note `.note`:** 13px `--text-secondary`, max 70ch; inline `code` 12px mono, `--bg-raised` bg, 1px `--border`, radius 4px. v2 copy hook: the existing "turn off Headers and footers" guidance stays true for Chrome/Edge (CSS prints its own footer) — Print §6.
- **Diagrams/tables on the sheet:** `svg.tri`/`table.t` inherit `currentColor` — navy-ink strokes on screen paper, black in print; `table.t` 1px `--border` cells screen, `0.75pt solid #111` print.

## Print Worksheet

`@media print` overrides everything above; `body.key` swaps to answer-key mode. Reconciled from screen 04 (the printed-page truth) + screen 03 (answer key), filtered through the shipped requirements.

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
| Dark mode (absent in Stitch) | **Author** | Colors table (dark column) |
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

## Do's and Don'ts (for the implementing specialist)

- ✅ Bind existing selectors exactly; the only markup additions permitted are the fonts `<link>` and (later, optional) a `Block:` span in `.ws-meta` — CSS must already tolerate 3 and 4 meta spans.
- ✅ Re-verify the contrast pairs above when editing any hex; the dark column is *ours*, not Stitch's — keep warm paper hues out of dark surfaces.
- ✅ Keep print ink-frugal: fills banned everywhere except the scoped `.space` grid (Print §5) — never restore `exact` on chips/pills.
- ✅ `.space` stays `display:none` on screen; KaTeX stays the only math renderer; `.katex` inherits color — no `.katex{color:…}` rules.
- ❌ No tabs/shell/grades-6–12/saved-curricula work; no inventing marks data; no JS page-count hacks; no webfonts in print stacks; no `rem`/`px` print type; no emoji icons; no `outline:none` without substitute; don't move the head boot script.
- ❌ Don't apply `columns:2` on screen `#out` — paper preview stays 1-col (compact, no blank gaps); 2-col is a print-only packing rule.

STATUS: DESIGN.md v2.0.0 authored — 5 hard requirements honored (KaTeX kept w/ chip language; topic page-breaks kept; no screen gaps; light+dark authored, print light; feature set preserved, no scope additions); A–G decisions each carry Adopt/Adapt/Defer + rationale; open flags for user: the scoped `print-color-adjust: exact` exception (Print §5) and the webfont `<link>` (Typography) are the two v1.1 non-goals this version amends.
