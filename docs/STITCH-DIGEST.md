# Stitch Design Digest — "BC Math Sheet Studio"

Captured 2026-11-27 from Stitch project 14162066448697036232 via stitch MCP
(`list_design_systems`). Screens live beside this file (NN-name.png / .html).

## Identity
Academic, calm, precise — "tactile paper": warm off-white desk canvas, pure
white paper/sheets, crisp ink type, 1px ruled borders, faint graph-paper grid
lines. Light mode only in the source system.

## Palette (source tokens → role)
| Token | Hex | Use |
|---|---|---|
| primary | `#0E3566` | dark navy — brand, active nav pill, Generate CTA |
| primary-container | `#2B4C7E` | slate blue — action fill, focus ring, selected chip border |
| primary-fixed / container tints | `#D6E3FF` / `#DBE3ED` | selected list row bg, answer chips, slider track glow |
| background / neutral | `#FBF9F6` / `#FAF8F5` | app canvas ("desk") |
| surface-container tiers | `#F5F3F0` `#EFEEEB` `#EAE8E5` `#E4E2DF` `#DBDAD7` | tonal paper layers, header band, rails |
| white | `#FFFFFF` | cards, sheet paper |
| ink (on-surface) | `#1B1C1A` (guidelines say `#1A1D20`) | primary type |
| secondary graphite | `#575F67` / `#5A626A` | meta text, captions, checkbox outline |
| outline / rule | `#747780` / `#E2DFD9` (variant `#C3C6D0`) | 1px ruled borders |
| tertiary (sparing) | `#4B2F00` / `#E7B369` | amber accent family |
| error | `#BA1A1A` | validation |

## Typography
- **Source Serif 4** — headlines: 36/44 (-0.02em), 24/32 (-0.01em), 20/28, w600. Sheet titles + brand wordmark.
- **IBM Plex Sans** — UI: body 16/24, 14/20, 12/18; labels 14 w500, 12 w500 +0.02em; title-md 16/600. `font-variant-numeric: tabular-nums` everywhere numbers align.
- **JetBrains Mono** — `math-md` 14/22, `math-sm` 12/18: inline equations, steps, answers, Sheet #, mark counts. Equations often sit on a `#EFEEEB`/`#E4E2DF` code-chip band.
- Eyebrow labels: uppercase, letter-spaced, slate blue (`BC MATHEMATICS • PRACTICE SHEET`).

## Layout
- 12-col fluid grid, max 1280px, gutters 1.5rem, margins 2rem.
- Desktop split: 4-col config rail + 8-col live paper preview canvas (white page w/ `0 4px 16px rgb(26 29 32 / .04)` shadow, optional gridlines `#E2DFD9` @30%).
- Spacing rhythm: 4px base — xs 4, sm 8, md 16, lg 24, xl 40. Radius: 4px default, 8px cards.
- Mobile <768: rail stacks/switches via tabs.

## Components (observed on screens)
- App shell: top bar (brand tile + serif wordmark; nav pills, active = navy solid white text; right: Print/Export secondary + account avatar circle).
- Config cards: white, 1px `#E2DFD9`, r8 — "Sheet Configuration" w/ "BC Curricula" chip; selects; radio-list cards (selected: `#D6E3FF` bg + check); segmented control (Standard/Challenge/Mixed); slider + −/+ stepper (4–12); checkbox options; CTA navy full-width w/ icon; secondary ghost below.
- Student sheet (print): header band `#F5F3F0`: serif title + "STUDENT PRACTICE SHEET" small caps + Name/Date/Block/Score ruled fields; instruction line + Page n of m; questions numbered in navy mono `01.`; problem text sans, formula in mono/chip; **graph-paper working boxes** (5 mm-ish grid, border optional) instead of dotted baselines; Q5-type items get coordinate-plane SVG + grid pad; footer rule "Aligned with BC Ministry…" left, "Page n of m" right. Builder preview shows 2-col packed questions; Student Sheet view shows 1-col — reconcile.
- Answer key (print): header band adds navy "ANSWER KEY" pill; meta strip: Total Marks / Est. Time / Curriculum in mono value chips; per-question card `#F5F3F0` bg: question line, steps in mono w/ `⇒` arrows, **final answer in `#D6E3FF` mono chip**; marks badge right `[2 marks]`; mini graph for graphed answers; closing "TEACHER NOTES • BC CURRICULAR COMPETENCY" band.
- Toolbar (view screens): Paper size select, Show Gridlines toggle chip, Download PDF secondary, Print primary navy.

## Explicit frictions with current contract (flag for reconciliation)
1. **Mono-chip math vs user req #1 (KaTeX LaTeX).** Stitch uses JetBrains Mono chips; user requires LaTeX rendering. Must combine or choose.
2. **Stitch print has NO per-topic page breaks** (continuous flow, 2-col); user req #2 is hard: topic ends before page bottom → next page.
3. **No dark mode** in source system; user req #7 is screen light+dark, print always light.
4. **App shell (4 tabs, live preview, grades 6–12, saved curricula, account)** exceeds current product scope (single generator page, BC grade 8, browser print).
5. Graph-paper working boxes on print contradict "ink-frugal, hairline-only" current print rules — gridlines are light gray fills; acceptable? (photocopy contrast).
6. Source Serif 4 / IBM Plex Sans / JetBrains Mono = webfonts — current non-goal said system stacks with offline fallback.
