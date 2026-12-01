# BC Math Sheet Generator — Master Plan

> Written 2026-11-27 (overnight brief). Read this first when resuming.
> Companion state lives in Memory under `paulushc/client-works` → entities
> `math-prototype-consolidation`, `stitch-bc-math-sheets-project`, `stitch-mcp-config`.

## 0. Mission

Turn the single-page Grade 8 practice generator into a **multi-grade BC curriculum
worksheet builder** that (a) sources its topic taxonomy from
curriculum.gov.bc.ca via a JSON database, (b) lets a teacher mix topics across
grades on one sheet (e.g. Grade 7 reinforcement + Grade 9 learning), and
(c) looks/prints like the Stitch design "BC Math Sheet Studio".

## 1. Status baseline (already shipped — do not redo)

| Area | State |
|---|---|
| Consolidation | One page: `clients/math/prototype/index.html` (+ `math.js`, `math.css`, `curriculum-grade8.js`). Old pages backed up `/tmp/opencode/math-pre-consolidation/` |
| LaTeX | KaTeX 0.19.1 via `\( \)`; dual-path helpers `fr/pw/rt/pfStr` in math.js; HTML fallback offline; verified 0 raw-TeX leaks |
| Theme | auto/light/dark radios, `localStorage["mw-theme"]`, boot script; print forced light in math.css |
| Print | per-topic `break-before: page`, `.qa break-inside: avoid`, `.space` hidden on screen / 48mm dotted print, worksheet header `.ws-meta/.fill/#ptot` |
| Design system | DESIGN.md **v2.0.0 DONE** (2026-11-27 06:0x): Stitch "BC Math Sheet Studio" reconciled onto mathworks; full Adopt/Adapt/Defer ledger in §164 of DESIGN.md. **v1.1 math.css still implements v1.1 — v2 pass pending (Lane 1, now UNBLOCKED)** |
| Stitch captures | `clients/math/references/stitch/` — 4 screens .png/.html + STITCH-DIGEST.md + project id 14162066448697036232; print-output target = screen **04**; answer-key target = **03**; builder target = **02** |
| EGM review | baselines + after-shots in `/tmp/opencode/math-baselines/`; fresh-eyes pass still owed **after v2 style lands** (Lane 4) |
| Stitch MCP | working (V2 `mcp.servers` config fixed in `.opencode/opencode.json`) |

Hard requirements that survive every lane: LaTeX rendering · topic page breaks
(no blank gaps on screen · screen light+dark, print always light · keep current
features; browser print dialog stays — screen 04 defines the *sheet inside it*.

## 2. Non-goals (parked, do not build)

- App-shell tabs / accounts / "saved curricula" library from the Stitch mock (single page only; nav pill may become anchor links if DESIGN v2 says so)
- Grades 10–12 course model (course-based pages; revisit post-v1)
- Server-side anything: no backends, no npm, no build step — static prototype workspace
- Word/PDF export buttons beyond browser print (PDF = Ctrl+P "Save as PDF", already works)

## 3. Curriculum sourcing (the JSON database)

**Sources (verified 2026-11-27):**
- Per-grade pages: `https://curriculum.gov.bc.ca/curriculum/mathematics/{k|1..9}/core`
  — Drupal; sections **Big Ideas**, **Curricular Competencies** (field
  `views-field-field-curricular-competency-stem`, 37 stems on G7), **Content**;
  rows tagged `grade-N` classes (a page lists neighbouring grades' progressions);
  bilingual `lang="en|fr"` blocks → keep EN only.
- Cross-check: K-9 Continuous Views PDFs —
  `.../files/curriculum/continuous-views/en_math_k-9_big_ideas.pdf`,
  `..._curricular_competencies.pdf`, `..._content.pdf`
- Full elaboration fallback: `.../files/curriculum/mathematics/en_mathematics_k-9_elab.pdf`

**Deliverable:** `clients/math/data/bc-math-curriculum.json`

```jsonc
{
  "meta": {"source": "curriculum.gov.bc.ca", "retrieved": "2026-11-27",
           "license": "BC gov open licence — cite per item", "extractor": "tools/extract-bc-curriculum.mjs v1"},
  "grades": {
    "7": {
      "strands": [{"id": "ns", "name": "Number Sense"}],
      "bigIdeas": [{"id": "7-NS-01", "strand": "ns", "text": "…", "url": "…/7/core"}],
      "competencies": [{"id": "7-CC-03", "category": "Understanding", "stem": "…", "concepts": ["…"]}],
      "content": [{"id": "7-CT-11", "strand": "ns", "text": "positive integers…", "bigIdeaRefs": ["7-NS-01"]}]
    }
  }
}
```

**Extractor:** `clients/math/tools/extract-bc-curriculum.mjs` — Node 18 stdlib only
(`fetch`, regex/cheerio-less DOM walk via `String.matchAll` on the known Drupal
markup). Runs manually, writes JSON + a `tools/extract-report.md` (counts per
grade vs 2 hand-checked baseline pages). Re-runnable; refuses to overwrite
without `--write`. Keep provenance URL + retrieval date per item (drift guard).

**Done when:** JSON validates (jq), G7 strand count matches the live page,
bigIdea/content ids unique, report shows N items/grade, and DESIGN v2's topic
taxonomy can reference ids (`bcRef` field below).

## 4. Engine v3 — grade × topic selection

**Schema change (data files):** each `curriculum-gradeN.js` gains
`grade: 7|8|9`, and every topic gains `bcRef: {grade, strand, bigIdeaIds[], contentIds[]}`
mapping it into the JSON DB. Items keep today's `{t, v, ok, q, s, a, r, lv, mx}`.

**Catalog load (breaking the single-CURRICULUM limit):**
- `window.CURRICULUMS = []` — files push instead of overwrite (`(window.CURRICULUMS ??= []).push({grade:7, …})`); prototype loads `curriculum-grade7/8/9.js` before `math.js`.
- Engine merges topics keyed `"{grade}:{topicId}"`; generation pools across selections.
- "Load data file…" accepts additional grade files (append, dedupe by grade).

**Builder UI (screen 02 language):**
- **Add grade** control (chips: Gr 7 · Gr 8 · Gr 9, multi-select — NOT a single select; a sheet may mix grades).
- Topics rendered as a rail of **checkbox cards grouped by grade → strand**, each card showing topic name, item count, and small `bcRef` provenance (tooltip/`title` with big-idea text — sourced from JSON, inlined into grade files as `bcText` to avoid runtime fetch).
- Per-topic **count** (default from global "Questions per topic", override +/- steppers) — replaces today's single global number.
- Level select stays global; **seed input** (`?seed=` + Generate reads a 6-digit seed; blank = random; printed in sheet footer small type → reproducible sheets, cheap RNG swap of `Math.random`).
- Print stays one flow: sections ordered grade → strand → topic; **page break between topics** (existing rule) and a small grade tag in each topic `h2` (`Grade 7 · Fractions II`).

**Done when:** selecting "G7 Number Sense + G9 Linear Relations" prints a sheet
with one page per topic, correct h2 tags, ptot sums across grades, no mixed-topic pages;
existing grade-8-only workflow unchanged; `node --check` clean; sheets regenerate
identically for a given seed.

## 5. Content authoring (the big volume — stage it)

Grade 7 and 9 need real generators mapped to `bcRef` content (G8 today has 14
topics/~40 items). Reuse engine helpers (`fr/pw/rt/mix/eq/tbl/tri`).

| Phase | Scope | Topics (approx, from BC curriculum) |
|---|---|---|
| P1 | Grade 7 core | integers & addition/subtraction, fractions/decimals ops, percents, ratios & rates, patterns → linear relations, 2D measurement (area/circumference), angles/triangles, 3D volume, statistics (mean/median/mode, double bar), probability |
| P2 | Grade 9 core | exponent laws, scientific notation, operations w/ integers & rational numbers, linear relations (slope forms, tables, graphs), systems of equations (intro), transformations & congruence, volume of solids, probability (compound), sampling & data collection |
| P3 | Deepen | factorisation, inequalities, financial literacy per grade, spread/outliers |

Each item template must emit LaTeX helpers (not raw `<sup>`/Unicode roots) and
carry `lv/mx` difficulty banding like today. 10-minute spot-review checklist per
topic: solvable steps correct, answers simplified, no div-by-zero, dedupe pool ≥ 6 variants.

**Done when:** every P1/P2 topic has ≥ 5 item templates and ≥ 20 unique variants
at level Mixed; `extract-report`-style QA script prints per-topic sample +
solution sanity (extend the existing "Bad template" console guard into a
batch: run `make()` 500× per item, assert non-null & constraints hold).

## 6. Style v2 (Stitch) — gates and lanes

**v2 SPEC DONE** — DESIGN.md v2.0.0 ledger headline (full table at DESIGN.md §"Adopt / Adapt / Defer ledger"):
- Adopt: navy/paper palette (token renames: `--primary #2F63C0→#0E3566`, `--bg-page→#FBF9F6`, `--primary-soft→#D6E3FF`, NEW `--grid-line`; `success-*`+`--rule-dot` RETIRED), serif/plex/mono fonts via one Google `<link>` + system fallbacks, graph-paper 48mm boxes, header eyebrow/`::before` + `.ws-meta` rules, ANSWER KEY pill, config-rail + white-sheet split ≥960px, topic chips via `:has()`.
- Adapt: 2-col `columns:2` + `column-span:all` on `h2` **preserving per-topic page breaks**; KaTeX wrapped in chip band on screen (LaTeX never dropped); "Page n of m" via `@page` margin boxes = progressive enhancement (Chrome/Edge 131+ only — verified against MDN BCD today; fallback documented).
- Defer (no data / outside product): `[n marks]` + Total Marks/Est. Time strip + TEACHER NOTES; app tabs/account/grades-6–12/saved curricula; slider+stepper UI.
- **Two user-approval flags** (amend v1.1 non-goals — confirm in morning): (1) scoped `print-color-adjust: exact` for graph-paper boxes; (2) webfont `<link>` (already added to index.html head — remove if declined).

- **Lane 1 — math.css rewrite (style-specialist):** v2 palette (navy #0E3566/#2B4C7E,
  paper #FBF9F6, ruled #E2DFD9, chips #D6E3FF), Source Serif 4 headings / IBM Plex
  Sans UI / JetBrains Mono for *numeric meta & raw math fallback only* (KaTeX stays the
  math renderer per hard req), config-rail cards + paper-styled `#out` with sheet
  shadow, chips for topic checkboxes, answer chips in `.sol`. Dark extension per v2
  spec; print = screen 04: **two-column question flow WITHIN a topic** (CSS columns or
  grid), graph-paper work boxes (faint #E2DFD9 ≤30% — photocopy check), Name/Date/Block/Score
  band (`.ws-meta` — add Block span in markup), "ANSWER KEY" pill for `body.key`,
  mono `[n marks]` only if marks land in data (see Open Q 4).
- **Lane 2 — markup/JS (react/engine owner):** grade chips + per-topic counts + seed UI,
  `bcRef` tooltips, Block field span, per-topic h2 grade labels.
- **Lane 3 — fonts:** already linked in index.html head (Source Serif 4 / IBM Plex /
  JetBrains Mono + fallback stacks; offline degrades).
- **Lane 4 — EGM fresh-eyes review (after Lanes 1–2):** Goldfish reviewer with NO
  session context gets: requirements list, before/after screenshots
  (`/tmp/opencode/math-baselines/`), rendered PDF (`chromium --headless=new --print-to-pdf`
  — MCP CDP was blocked; use shell), Stitch targets. Must-fix → resolve → re-render.
  Contract lock: "looks better" = reviewer verifies the 8 hard requirements + print
  matches screen 04 semantics; output = findings file in `references/egm-review.md`.

## 7. Verification gates (run at every merge point)

1. `node --check` math.js + every curriculum file + tools/*.mjs.
2. Playwright (or headless chromium shell): 0 console errors; `#out .katex` > 0;
   no literal `\\(` leak; `gen()` twice at same seed → identical DOM hash.
3. `--print-to-pdf`: page count ≥ topics selected; first topic flows under header;
   question never splits across pages; dark-mode ON still prints all-white paper.
4. Contrast: AA pairs re-measured when v2 tokens land (Stitch light palette ships ~16:1 ink; check graphite #575F67 on paper ≥ 4.5 for meta text).
5. `docker compose` stack up → `http://localhost:8008/math/prototype/` + master hub lists "math".

## 8. Open questions — ANSWERED 2026-11-30 (user)

1. **Grade scope:** full K-9, **grade 8 first, then one grade at a time** (authoring order: 8 → 7 → 9 → rest).
2. **Counts model:** per-topic steppers stay DEFERRED (design ledger) — global #cnt for now.
3. **Difficulty:** global level select stays.
4. **Marks:** YES — engine treats missing marks as 2 (`it.marks ?? 2`); per-item overrides added while authoring new grades. Score total = sum of marks.
5. **Block field:** YES — markup hook added to `.ws-meta` this pass (blank ruled field, no data).
6. **Seed:** YES — visible `#seed` input; blank = random seed generated + displayed after Generate.
7. **Autonomy:** proceed lane-by-lane (review gates per §7 remain).

## 6. Style v2 (Stitch) — gates and lanes — FLAGS RESOLVED 2026-11-30:
scoped `print-color-adjust: exact` **APPROVED** (gridlines only); webfont `<link>` **APPROVED**.

## 9. Risks

- **Scrape drift:** Drupal markup can change → extractor pins URL+date per item,
  fails loudly on count drop > 20%; PDFs are the fallback corpus.
- **Volume:** G7/G9 generators are the long pole (≈ 2× G8 effort). Mitigate by
  reusing item families (fraction ops etc. parameterize by grade ranges) and P-phase gates.
- **Print fidelity:** 2-col + graph boxes can create widow/orphan and ink-density
  surprises → gate 3 PDF checks, photocopy-safe greys only.
- **Fonts/KaTeX CDN offline:** fallback stacks already in place; raw-math chips remain readable.
- **v2 spec still landing:** Lane 1 blocked on design-specialist ledger; do not
  hand math.css to style-specialist before v2.0 exists.

## 12. UI-first redo (2026-11-30 — supersedes Lane 1/2 styling order)

User verdict: shipped v2 CSS ≠ Stitch design (left selector, colors, shell all off). Root cause: we rebuilt from a reconciled spec instead of the captured source code. Corrected process:
1. **Approval step (NOW):** verbatim Stitch captures served as static mocks at `prototype/ui/` (builder/student-sheet/answer-key + launcher). Tailwind CDN + captured config + Google fonts + Material Symbols, exactly as Stitch shipped. Their inline scripts are cosmetic demos only; all replaced at wiring.
   Review: http://10.0.0.131:8008/math/prototype/ui/
2. **After approval — DOM rebuild:** real `index.html` structure rebuilt 1:1 from approved mock DOM (nav shell, 340px rail cards, live-preview canvas, sheet header/footer). No styling improvisation.
3. **After DOM — wiring:** engine v3 hooks map onto the new structure (grade select/chips per mock's Grade Level card + our multi-grade reality, big-idea rows → topic checkboxes per grade, difficulty 3-seg → lv, slider+stepper → cnt, paper options → show-answers/grid/print toggles, Generate → gen(), Live Preview → #out). Print output then styled to screen 04.
4. **Decision needed at wiring:** keep Tailwind runtime in the real page (guaranteed fidelity, needs CDN online) vs hand-port used utilities to plain CSS (offline-resilient, workspace tradition). Flag for user.
Existing v1/v2 CSS+engine stay live at /math/prototype/index.html untouched until the new DOM passes approval.

## 13. Remaining build order (steps 3–6 still valid; steps 1–2 superseded by §12)

1. ~~Collect DESIGN.md v2.0~~ DONE (superseded as styling source by §12 mocks; DESIGN.md remains the token/a11y rationale).
2. ~~Lane 1/Lane 2~~ DONE-then-superseded for styling; engine v3 mechanics (seeds, marks, multi-grade) carry into the wiring step §12.3.
2. Lane 1 math.css v2 (style-specialist; feed them: DESIGN.md v2.0 "Colors" v2 table + "Print Worksheet" + diff map A–G + §6 headline above) ∥ Lane 2 markup/JS (me/engine owner). Disjoint files, parallel-safe.
3. Build `tools/extract-bc-curriculum.mjs` + JSON DB (postgres-free; plain Node) → wire `bcRef` into grade-8 file, then P1 grade-7 file.
4. Engine v3 multi-catalog + selection UI → gates §7. Include the **columns×pagination audit** (print PDF in Chrome headless: verify 2-col packing never straddles a topic break).
5. Lane 4 EGM fresh-eyes → fix findings → final report vs requirements.
6. Session-end: Memory summarize; update this plan's §1/§6 status rows if layout changes.

## 14. JavaScript refactor — DONE 2026-11-30 (both layers)

- `ui/` mocks → ES modules `ui/js/{prng,generators,curriculum,state,dom,builder,student,key,main}.js` (page via `body[data-page]`); app.js deleted; gates green.
- **Production rebuilt directly as modules** (refactor folded into wiring, better than retrofitting): `js/{prng,helpers,templates,catalog,sheet,app}.js` — JSDoc'd, small functions, seeded `P/R` only (no raw Math.random in content paths), single documented `new Function` evaluator. Pre-wire tree preserved in `prototype/legacy/` (index.html, math.js, math.css).
- Bugs caught & fixed during wiring: interpolate arg order; unseeded pool pick; missing `i++` in gen loop (→ 895-question sheet / 139 pages); headless chrome zombie contention + `pkill -f` self-match hazard (use bracketed patterns).
- Production gates green: boot auto-generates; ?s=123456&n=5 → 14 topics/70 qa/140 marks/0 leaks; seeds reproducible + distinct; a=1 → body.key + 56 sol cards (n=4 run); topics= deep link → 2 sections/6 qa; print PDF 14 letter pages, 1/topic, 2-col inside topics, no rail leak; light+dark screenshots match Stitch.

## 11. State snapshot — 2026-11-27 ~06:05 (end of night session)

- Files on disk: prototype/{index.html(+Google Fonts links), math.css(v1.1, 312 lines), math.js(tri() now currentColor; node --check OK), curriculum-grade8.js(TeX templates migrated)}; docs/DESIGN.md v2.0.0; references/{PLAN.md, STITCH→stitch/ captures+digest}; nothing committed to git (folder still `??` untracked).
- Live & verified earlier at http://localhost:8008/math/prototype/ : 0 console errors, 86 katex nodes, dark toggle OK. NOT yet verified in browser against v2 CSS (not written).
- Stitch MCP: connected (18 tools; project 14162066448697036232; `:download` returns {dataString} JSON — base64 images/escaped HTML, decode with jq).
- Playwright caveats learned: MetaMask extension breaks locator actionability → drive via page.evaluate(gen(); el.click()); CDP printToPDF blocked in MCP session → use `chromium --headless=new --print-to-pdf` from shell for §7 gate 3.
- Baselines: /tmp/opencode/math-baselines/ (before-* + partial after-* from v1); backups /tmp/opencode/math-pre-consolidation/. tmp = volatile — if gone, re-capture before-shots are impossible; after-shots regenerate anytime.
- No open subagents running; nothing blocked. Next actor: user answers §8 → kick off Lane 1 delegation.
