# Content Engine — loading real B.C. curriculum data

Status: **PROPOSED** (pending owner ratification of the three decisions in §6).
Grounded in `references/curriculum-pdfs/` (harvest: 34 PDFs + 30 DOCX mirrors,
`structure.json` 433 KB, verified 2026-12-01).

## 0. The two-layer reality (why this isn't "import the PDF and go")

The B.C. guides are **curriculum scope**, not a question bank. They state *what a
learner is expected to know* (learning standards, big ideas, competencies); they do
not contain generated problems with answers. Concretely, `structure.json` for Grade 8
gives content items like:

| strand | learning standard (scope) | source node |
|---|---|---|
| Number | perfect squares and cubes | 58581 |
| Number | square and cube roots | 58582 |
| Number | percents less than 1 and greater than 100 | 58583 |
| Computational fluency | operations with fractions (add/sub/mul/div) | 58585 |

The app's engine, by contrast, consumes **parameterized template families**
(`curriculum-grade8.js`: each item = variables `v`, a constraint `ok`, and a
question/steps/answer computed from `d` = difficulty). Answers are correct *by
construction* because the engine evaluates the same expressions that produced the
question.

Therefore the pipeline has two distinct layers with two different authors:

- **Layer 1 — Taxonomy (auto-generated, factual).** Every grade/course becomes a
  list of *topics*, each clustering its learning standards, with a synthetic code and
  the Province `site_node_id` as provenance. Fully derivable from `structure.json`.
  Ships for all 24 scopes at once. This is what makes "load a grade and see its
  topics" true immediately.
- **Layer 2 — Templates (authored, per topic).** Real parameterized question families
  mapped onto Layer-1 topics. This is the ongoing content work; a topic with templates
  produces sheets, a topic without them is scope-complete but inert. The engine already
  skips empty sections, so partial authoring is safe.

**Proof the mapping holds:** the mock Grade-8 topics already correspond 1:1 to harvested
standards (`sq`→58581, `rt`→58582, `pc`→58583, `fr`→58585 …). Layer 1 just replaces the
hand-typed labels with the authoritative set and attaches provenance.

## 1. Catalog schema v2 (Layer 1 output; backward-compatible with the engine)

`curriculum-grade8.js` currently registers `{ grade, title, helpers, topics:[{id,n}],
items:[{t,lv,mx,…}] }`. v2 keeps that exact shape (engine never changes) and adds a
parallel, *source-adjacent* block that is never rendered:

```js
window.CURRICULUMS.push({
  schema: 2,
  band: 'K9',            // 'K9' | 'secondary'
  grade: 8,             // numeric sort key (kept); secondary courses carry their own
  code: 'G8',           // harvest key: K,G1..G9 | FMP10,PC11,CALC12,STAT12,…
  title: 'BC Grade 8 Math',
  source: { site: 'curriculum.gov.bc.ca', harvested: '2026-12-01', license: 'see §5' },
  topics: [
    { id:'sq', n:'Perfect squares and cubes',          // our short label (see §5)
      code:'LS-G8-NUM-01',                              // synthetic, stable, NOT official
      standards:[58581],                                 // Province node ids (provenance only)
      bigIdea:'Number represents, describes, and compares quantities.' },
    …
  ],
  helpers:{ … }, items:[ /* Layer 2, authored */ ]
});
```

Rules:
- `topics[].id` stays stable per grade; new ids appended, never renumbered.
- `code` is synthetic (the guides publish **no** alphanumeric standard codes — the
  earlier "M8.2" notion was wrong; harvest `code_scheme` is pipeline-only and flagged).
- `standards[]`/`site_node_id` are provenance links, never shown to the student.
- Secondary courses: `band:'secondary'`, `code` = short code (e.g. `CALC12`), `grade` =
  the numeric course grade (10/11/12) for ordering; a `course` label for display.

## 2. Tooling (all under `tools/curriculum/`, mirrors the `tools/tailwind/` pattern)

```
tools/curriculum/
  distill.py      structure.json  ->  distill/taxonomy-{CODE}.json   (Layer 1, reproducible)
  build.js        taxonomy-{CODE}.json + templates/{code}.js  ->  prototype/curriculum-{slug}.js
  templates/      authored Layer-2 families, one file per grade/course (the content work)
  README.md       run order + how to add a grade
```

- `distill.py` is pure (reads `structure.json`, writes taxonomy JSON). Idempotent; the
  taxonomy is a build artifact but committed for review.
- `build.js` merges an authored `templates/{code}.js` (Layer 2) over the Layer-1 taxonomy
  and emits a single catalog file the existing loader already accepts. No engine edits.

## 3. Shipping all grades + single-grade selection (owner's core ask)

1. Run `distill.py` → 10 K–9 + 14 secondary taxonomy files.
2. Emit **all** v2 catalog files; `index.html` loads them (or the loader fetches a
   manifest) → every grade appears as a selectable chip.
3. Grade/topic selection already filters generation (verified live this session: grade
   off → sheet empty; topic toggle → section removed). A grade with zero authored
   templates yields its topic list in the rail but "Generate" shows the empty-state
   prompt until templates exist — honest, not broken.
4. Default on load: **a grade that has templates** (currently G8) is pre-selected, so a
   first-time visitor still gets a sheet; other grades are opt-in as they fill in.
5. Single-grade sheets: user turns other chips off, or a future `?only=G7` param — Layer 1
   makes `code` a stable deep-link identity.

## 4. Build order (each step shippable)

- **P0 (this proposal ratified →)**: write `distill.py`, produce all taxonomies, commit.
  Adds real scope structure for every grade; no visual change.
- **P1**: `build.js` + regenerate G8 in v2 (its templates already exist as the mock →
  migrate them into `templates/g8.js`). Gate: G8 sheets byte-parity with today's fixture.
- **P2**: author G7 then G9 templates (plan already prioritized 7/9). One grade per PR,
  gated by parity + the standard battery.
- **P3**: expand to remaining K–9, then secondary courses as needed.

## 5. Licensing guardrails (launch-blocking, needs owner call — §6 decision B)

The Province's site copyright policy (gov.bc.ca/copyright, Mar 2026) is *"All rights
reserved… may not be reproduced or redistributed without prior written permission,"* and
the math guides carry **no Open Government Licence tag**. Working assumptions baked into
the design:

- **Facts/ideas are not copyrightable; expression is.** We ship **our own short topic
  labels** + synthetic codes + node-id provenance, *not* verbatim learning-standard prose,
  big-idea sentences, or the "sample questions" popover text. Those live only in
  `references/` (git-ignored) as authoring input.
- Footer already disclaims; strengthen the attribution line to
  *"Learning standards adapted from the B.C. Mathematics Curriculum
  (curriculum.gov.bc.ca), © Province of British Columbia."* (consistent with the
  existing King's Printer line).
- The big-idea `sample questions to support inquiry` in elaborations are the Province's
  worked examples — treat as inspiration to *paraphrase*, never copy, and never print.
- If the owner wants verbatim standard text in-product, that requires written provincial
  permission before launch — out of engineering scope.

## 6. Decisions for the owner

**A. Data format — keep JS-registering catalogs (`window.CURRICULUMS.push`, zero fetch,
works from `file://` and the current loader unchanged) vs move to pure JSON + a fetch/
manifest loader?** Recommendation: **keep JS wrapper, JSON inside** — one-line change per
file, no loader rewrite, offline-safe, and the WordPress question is moot (client is
pure HTML/WC).

**B. Licensing posture — RATIFIED by owner 2026-12-03.** Proceed on §5: our short labels +
synthetic codes + node-id provenance; NO verbatim provincial prose ships (enforced by T18's
deterministic audit, which excludes non-shipping dirs and treats ≤4-word math terms as
unprotectable); footer carries the adapted-from attribution. Pursuing written provincial
permission / OGL clarification remains OPTIONAL before any commercial pivot (owner may
revisit; engineering is audit-ready either way).

**C. First authored grade** — the plan says G7 then G9 (the two grades adjacent to the
existing G8). Confirm, or pick a different pilot (e.g. a secondary course) to prove the
`band:'secondary'` path early?

## 7. Non-goals

- No WordPress theme (owner-confirmed pure HTML/WC).
- No server/DB — everything stays a static, seed-reproducible client.
- Not scraping per-page HTML in the app; the harvest is a one-time build input.
