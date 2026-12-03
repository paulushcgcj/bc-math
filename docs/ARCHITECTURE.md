# Architecture — BC Math Studio Prototype

Status: as-built record of the finished web-component migration (2026-12-01). The migration
that produced this layout ran bottom-up (AM-7) and CLOSED the same day; plan-folder evidence
lives at `~/Plans/paulushc/client-works/web-components-migration/` (INDEX, 02-decisions,
03-plan, 04-test-plan, 90-evidence). This file is the repo-side doc of record for how the
page works and which contracts must not break.

## 0. Product decision — static only (no WordPress phase)

Owner confirmed 2026-12-01: this client ships **purely as static HTML + web components**.
There is **no WordPress theme phase** (unlike the workspace default in root `AGENTS.md`);
`clients/math/prototype/` IS the product. The `clients/math/theme/` convention does not
apply. Recorded in `docs/PLAN.md` §16. Served by Caddy at
`http://localhost:8008/math/prototype/` (docker stack; no server-side anything — PLAN §2).

## 1. Component map

Fifteen light-DOM custom elements, one file each in `prototype/js/components/`, imported by
`prototype/js/app.js` (question-block arrives transitively via topic-section.js; import
order = upgrade order, §2.5). State flows **down through properties**, never attributes;
results flow **up as bubbling CustomEvents**. All persisted state lives in exactly six
`localStorage` keys (§2.7); sheet-content settings live in the URL only.

| Element | File | Inputs (properties / attrs) | Events out | localStorage | CSS/DOM hooks it must preserve |
|---|---|---|---|---|---|
| `<question-block>` | question-block.js | `.data` = `{n,text,marks,steps,answer,grid,keyMode}` | — | — | class `qa` (print `.qa`), `.space[data-grid]` (print exact-ink rule), `.sol` / `.solution-steps` (print `body.key`), `.marks`; exports `GRID_STYLE` |
| `<topic-section>` | topic-section.js | `.data` = `{topic:{n},grade,multi,questions,sheetId}` | — | — | host class stamped by app.js `topic flex flex-col gap-space-md` (print `.topic h2`, theme §5 `#out .topic h2` brass); `.gt`, `ol.qgrid[role=list][start]`, `li.q-item`, `.topic-foot` |
| `<practice-sheet>` | practice-sheet.js | `.mode` = `'student'`\|`'key'` → sets `data-print` on host | — | — | `#sheet` + class string (print chains `#sheet>div`, `#sheet>div:last-child`), `#ptitle`, `#sheet-eyebrow`, `#sheet-number`, `#ws-head` / `.ws-meta` (sheet-band.css), `.fill`/`.sc`, `#out` |
| `<difficulty-segment>` | difficulty-segment.js | `.value` (0/1/3); `storage-key` attr (page sets `mw-difficulty`) | `change` `{value}` | `mw-difficulty` | `.diff-btn` + painted class strings (D6) |
| `<theme-toggle>` | theme-toggle.js | `.value` (`auto`\|`light`\|`dark`); `storage-key` attr | `theme-change` `{value}` (+ native radio `change` bubbles) | `mw-theme` (shared with head pre-paint script, index.html:19) | host carries old `thm` class + `role=radiogroup` (theme §3/§4b/§5 `.thm` rules); writes `html[data-theme]` (§5 hooks) |
| `<count-stepper>` | count-stepper.js | `.value` (clamps 1–12 here); `storage-key` attr | `change` `{value}` | `mw-count` | ids `#cnt`, `#inc-questions`, `#dec-questions`, `#question-count-display` (§4b hit targets, focus CSS) |
| `<app-bar>` | app-bar.js | — (since §17.5: no state, no events) | — | — | inner `<header class="no-print …">` (print chrome kill); brand + `<theme-toggle>` placement only (tabs + `#print-top` REMOVED as duplicates) |
| `<paper-options>` | paper-options.js | `.values` = `{header,grid,answers,review,guide}` (silent paint); static `IDS` (5) | `options-change` `{header,grid,answers,review,guide}` | URL for h/grid/a; controller persists `mw-review`/`mw-guide` (parent prefs) | ids `#opt-header/#opt-grid/#opt-answers/#opt-review/#opt-guide` (§4b `label:has(> input[id^="opt-"])`; five uniform label rows — M1 guard in T22) |
| `<paper-size>` | paper-size.js (nested in paper-options) | `.value` (`letter`\|`a4`); `storage-key` attr (set by the paper-options template: `mw-paper`) | `paper-change` `{value}` | `mw-paper` | injects one `<style id="page-size-style">` block (`@media print { @page { size: …; margin: … } }`, per-format `MARGIN` letter 19/18/20 · a4 19/15/20 — A4 narrows the gutter, never rescales the grid, per DESIGN.md); cascades over print.css's Letter default; `.paper-btn` classes reuse the difficulty-segment primitive |
| `<grade-rails>` | grade-rails.js | `.data` = **registry()** rows (§17.7; keeps current pick else first; `templateCount===0` labels "— no questions yet") | `grade-change` `{grade}` (single) | — (grade lives in URL `topics=` prefix) | `<select id="grade-select">` + healed `label[for]`; `#grade-hint` aria-live; `#load-data-btn`→`#file` glue |
| `<topic-multiselect>` | topic-multiselect.js | `.rows` = `[{key,name,variants,selected}]` (§17.4 dropdown: collapsed panel, live "N of M" summary; catalog knowledge stays controller-side) | `topic-toggle` `{key}`, `topics-select` `{mode}` | — | `#tps` panel (hidden until open), `#tp-trigger` aria-expanded/controls, `.topic-btn` rows verbatim, `#tp-summary` | `#tps`, `.topic-btn`, `[data-tp]` (§3 `#tps .topic-btn` spacing, §4b tool hit areas); focus restored across repaints |
| `<sheet-actions>` | sheet-actions.js | — (stateless) | `generate-request`, `print-request` | — | ids `#generate-btn`, `#print-btn` (D6); NESTS `<seed-input>` (3rd nesting precedent) |
| `<review-sheet>` | review-sheet.js | `.data` = `{grade,title,entries:[{n,review}],sheetId}` (entries pre-filtered by controller; nulls never printed) | — | — | `rv-*` classes (own CSS file; §5 dark mirrors), ordered answer bank matches block numbering |
| `<guide-sheet>` | guide-sheet.js | — (static Parent Guide prose owned in-file; content/guides stay component copy, not curriculum JSON) | — (printed page, no events) | `mw-guide` (controller) | `gv-*` classes, own CSS, print 2-col LAST page; g= URL param |
| `<seed-input>` | seed-input.js | `.value` (digits 1–999999; attr-mirrored paint) — **never persists**: seed is content identity, `?s=` owns it | `seed-change` `{value,rerolled?}` on commit (Enter/blur/reroll; invalid input reverts, no fire) | — | `#seed-value` (pattern/maxlength 6), `#seed-reroll` (aria-label), `#seed-help` |

Deliberately **not** components: the live-sheet toolbar bar (static markup with
`role=status`/`aria-live`, index.html:74 — the planned `<sheet-toolbar>` never shipped; its
tag still sits in the §1b registry), the `#idfoot` footer (zero behavior; wrapping it would
be scope theater per plan 03 ledger), and the main/aside layout wrappers. The
`:where(...){display:block} registry, `css/theme.css` §1b, lists **15** tags — the 15 shipped above
plus the reserved `sheet-toolbar`. `#difficulty-group` (index.html:55) is a dead id kept as
markup anchor (0 refs; probes 2026-12-01).

## 2. Core doctrines

Each doctrine with its why, and where it is enforced.

| # | Doctrine | Why | Enforced / evidenced by |
|---|---|---|---|
| 2.1 | **Property-down / events-up purity.** User interaction persists (device prefs only) AND bubbles; a programmatic `.value`/`.mode`/`.values`/`.data` set paints SILENTLY. | Deep-link hydration is controller-driven; a silent set that persisted or fired would make a shared URL masquerade as user intent and corrupt the user's config. | in-file contract of every stateful component; T9/T10/T11/T12 purity tests |
| 2.2 | **Components own their print/screen modes.** A component region's visibility rules live in that component's stylesheet, not in global CSS. | A global rule silently resurrected the name/date band once markup moved (WC-2 era); mode handling inside the owner is testable and drift-proof. Global screen-side rules for component regions are banned — in test form. | `css/components/sheet-band.css` (precedent: `.ws-meta` hide-on-screen / show-on-print / `[data-print=key]` suppress); T8 asserts rules live in the component file and theme/print CSS carry no screen-side `.ws-meta` rule |
| 2.3 | **D6 byte-exact class strings during migration.** Host tags + class strings + owned ids stayed byte-identical to the retired statics. | Print selectors target structural chains and class substrings (`#out .space`, `#sheet>div:last-child`, `.topic h2`), the dark theme overrides TARGET utility class names (§5), and the test harnesses extract by class — tags are chameleons, classes are the contract. | theme.css §5/§5b + print.css chains; `tests/helpers.mjs` `QA_CLASS` + tag-agnostic extraction; T1 |
| 2.4 | **Light-DOM vanilla custom elements, no shadow DOM.** | (a) Tailwind utilities are global — a shadow root never sees them (the AM-8 compiled sheet changed nothing here); (b) dark theming is outside-in utility-class override (§5) — shadow would duplicate the theme per root; (c) print is document-level choreography (`@page`, structural flattening) that shadow roots sever. Re-entry trigger per component is recorded in plan D1/AM-2. | plan 02-decisions D1 + tailwind-shadow-chat.md; all 12 components render into light DOM |
| 2.5 | **Nested components; upgrade order = import order.** `<paper-size>` inside `<paper-options>`, `<theme-toggle>` inside `<app-bar>`, `<question-block>` self-imported by `<topic-section>`. The child's module must be imported (or self-imported) before the parent renders it via innerHTML, so the child hydrates SYNCHRONOUSLY as the parent's markup lands. | A later `define()` would still upgrade the created child, but only as a decoupled async surprise — parent code that touches the child right after rendering would race it. Import ordering is the only hydration guarantee; there is no manifest. | app.js:10-20 import list (paper-size before paper-options, theme-toggle before app-bar); topic-section.js imports question-block.js |
| 2.6 | **S6 getter bus.** `els` in app.js is an object of 20 live getters; `$id` warns `'[els] missing id: …'` on a miss. | A snapshot map goes stale the moment a slice moves an id — the badge-drop regression this replaces. Live getters make stale refs structurally impossible and a missing id a loud wiring bug, not a silent null. | app.js:40-65; T14 (getter-based, loud-null, registry completeness vs usage) |
| 2.7 | **Storage is exactly five keys; URL is the sheet-content store.** Device prefs: `mw-theme`, `mw-difficulty`, `mw-count`, `mw-paper`, `mw-review`, `mw-guide` (each read/written by the CONTROLLER; the first four are owned by their component via a `storage-key` attr default). Sheet content: URL params `s,n,d,a,grid,h,p,r,g,topics` — `paper-options` holds no storage for header/grid/answers (URL owns them); the ONE exception is `r`/`mw-review`, ratified with S-G: the review page is a parent preference (config class), persisted by the controller while the component stays pure. | One browser-prefs surface, one shareable-state surface; a seventh key, or persisting header/grid/answers to storage, breaks the ratified contract (WC-R9 lineage). | index.html:19 (`mw-theme` pre-paint), component `#key` getters, app.js `syncUrl` (writes all 10 params after every generate) |

### AM-1 deferred-regeneration policy

Controls update state/chrome; the sheet regenerates only on a **commit trigger**. The policy
lives in the controller (`app.js bindRail`), not in the components — components ship state,
not app rules.

| Control (event) | What happens | Regen? |
|---|---|---|
| count (change) | `state.count` only | no — next Generate honors it |
| difficulty (change) | state + badge chrome (`syncBadges(null,null)`) | no |
| paper (paper-change) | label + URL only — repagination is print-native | no |
| header (options-change) | `syncChrome()` only | no |
| grid (options-change) | `generate()` now — grid is baked into each block | **yes** |
| answers (options-change) | `syncChrome()` + `generate()` | **yes** |
| seed (seed-change) | `state.seed` + `generate()` — typing/rolling a seed IS an identity commit (§17.1 AM-1 exception) | **yes** |
| generate (generate-request) | reseed `rollSeed()` (1–999999, shared) + `generate()`, field synced | **yes** |
| print (print-request) | `generate()` UNCONDITIONALLY then `window.print()` — commits pending rail settings with the same seed (owner fix 2026-12-03; deterministic: same settings ⇒ identical sheet) | yes (same seed) |
| file load (input#file change) | reload catalogs, reset grades/topics, retitles, `generate()` — file-load replaces the selectable universe | **yes** |
| grade-change / topic-toggle / All / None | `refreshTopics()` (row repaint) only | no |

## 3. Data layer

Pure modules, no DOM (`getElementById` = 0 in all four; probes ledger). Everything renders
through the controller.

- **Registry** — data files self-register: `(window.CURRICULUMS = window.CURRICULUMS || []).push({grade,title,topics,items,helpers})` (`curriculum-grade8.js:21`). `catalog.js` `loadCatalogs()` dedupes by grade (latest file wins), sorts by grade, merges each catalog's `helpers` over `BASE_H` (`mergedHelpers`), and resolves `"grade:id"` keys (`resolveTopic`). Titles flip singular/plural via `sheetTitles()`.
- **Templates** — `templates.js` `make(item, d, H)`: rolls `item.v` variables (JS expressions through a documented `with(H){with(S)}` evaluator — dynamic code runs in exactly two places, here and the curriculum-file load in app.js:214; data files are trusted local content), retries while `!item.ok` (limit 300), returns `{q,s,a,marks}` or `null` on template error (logs `Bad template` — the console-grep gate is what catches silent deaths). `item.r` items are composite generators (`fracQ`, `statsQ` in `helpers.js`).
- **PRNG** — `prng.js` mulberry32: `seedStream(seed)` swaps `RNG.f`; `R(a,b)`/`P(arr)`/`until` read the active stream. Seed comes from `?s=` else `Date.now()%1000000`, so every sheet is reproducible; sheet id = `BC-{grades}-{seed%1000 padded}`.
- **Deep links** — boot precedence ladder: **URL wins over storage wins over default** (`n`,`d`,`p`), all programmatic (never persists, §2.1). `a`,`grid`,`h`,`topics` are URL-only. After each generate, `syncUrl()` rewrites all 8 params via `history.replaceState` — reload-equals-view.

## 4. DOM trees

Content tree (rendered per generate):

```
#out                                  (app.js: els.out.replaceChildren)
├─ <review-sheet>     OPT-IN (r=1) first child of #out: 2-col prose, worked example side-rule, answer bank (numbered in BLOCK order)
└─ <topic-section class="topic …">    per selected topic (controller stamps host class)
   ├─ h2  [span.gt? · span topic-name]
   ├─ ol.qgrid role=list start=first-n
   │  └─ li.q-item → <question-block class="qa …">   (hydrated synchronously at upgrade, H5)
   │       ├─ head row: "N." span · question <p> · .marks "[k marks]"
   │       ├─ .space[data-grid=1|0]        student mode only
   │       └─ .sol (steps + answer chip)   key mode only
   └─ .topic-foot (curriculum line · Sheet #)
    (each .topic gains the curriculum-ref row · S-F)
<guide-sheet> after #out — OPT-IN (g=1) Parent Guide, printed LAST, break-before page
```

Controls tree (static hosts in index.html; components render their content at upgrade):

```
app-bar ─ header.no-print ─ brand ─ theme-toggle (nested)
aside.no-print
├─ grade-rails        #grade-select (registry-fed) · #load-data-btn · #file
├─ topic-multiselect  #tp-trigger (aria-expanded) · #tps panel (tools + rows, scroll-capped)
├─ [static card] difficulty-segment · count-stepper
├─ paper-options      nested paper-size · #opt-header/#opt-grid/#opt-answers
└─ sheet-actions      <seed-input> (nested) · #generate-btn · #print-btn
```

## 5. Styling layers (AM-9)

Load order in index.html: `tailwind.css → theme.css → print.css → components/attribution.css → components/sheet-band.css → components/topic-multiselect.css → components/topic-section.css → components/review-sheet.css → components/guide-sheet.css → components/practice-sheet.css` (component files link last, in DOM-ownership order; sheet-band after print.css so its `[data-print]` claims resolve).

| File | Owns | Notes |
|---|---|---|
| `prototype/tailwind.css` | compiled utilities (AM-8) | committed artifact of v3.4.17 CLI build; rebuild `tools/tailwind/build.sh` → copy per `tools/tailwind/README.md`; theme source of truth `prototype/js/tw-config.js` is **build-time only** — the page never loads it |
| `prototype/css/theme.css` | cross-cutting: §1 font fallbacks, §1b CE display registry, §2 KaTeX tuning, §3 chips/`.sr-check`/`.thm`, §4/§4b focus + coarse-pointer hit targets, §5 dark overrides, §8 ✅ done 2026-12-03 — §8 armor deleted with it resize patch | §5 exists in TWO mirrored blocks (system-guard + explicit-guard, 34/34 rule twins) because no matchMedia exists — `auto` resolves in CSS; dark stays global BY DESIGN (one-accent rule reaches many components) |
| `prototype/css/print.css` | document-level print choreography ONLY: `@page` Letter default, chrome kill (`.no-print`), structural flattening chains (`main section.flex-1`, `#sheet>div:last-child`), `body.key` plumbing, always-light forcing | a component's own print rules belong in `css/components/` (AM-9 rule) |
| `prototype/css/components/sheet-band.css` | `<practice-sheet>` band modes | precedent for §2.2; file-linked, not JS-injected (deterministic order, no fetch) — the WC-2-era injector is retired |
| `prototype/css/components/topic-multiselect.css` | dropdown panel scroll + chevron rotation | first AM-9 consumer after sheet-band; light-only, dark mirrors §5 |
| `prototype/css/components/topic-section.css` | topic-ref row (screen + print) + retargeted footer band (style M2) | list markers re-declared where ol is used |
| `prototype/css/components/review-sheet.css` | review page: screen card + print 2-col ink typography + breathing | `.rv-ans-lines` re-declares markers (preflight trap, 12-03) |
| `prototype/css/components/guide-sheet.css` | Parent Guide page | same voice/rules as the review card |
| `prototype/css/components/practice-sheet.css` | spice: boss stars, challenge banner/frame, scoreboard | print frame cloned via box-decoration-break |
| `prototype/css/components/attribution.css` | `#idfoot` text-only attribution band | zero-mark print policy (matrix branch 4, owner 2026-12-01): footer carries `.no-print`; artwork archived, do not re-serve |

## 6. Verification

### 6.1 Repo suite (the freeze gate — PARKED)

```
node --test --test-concurrency=1 'clients/math/tests/*.node.test.mjs'   # from repo root; server must be up
```

Parallel files are forbidden (headless-Chrome tree starvation) and the bare-directory
invocation is broken on node 22 — `tests/README.md` documents both. Owner directive
2026-12-01: the suite is **PARKED as the per-slice freeze gate for environment reasons**
(chrome-158 wedge, §7); `tests/helpers.mjs` self-resolves a working browser (probe once per
process: google-chrome → chromium → chromium-browser; env `MATH_CHROME` forces one).

| # | One-line contract |
|---|---|
| T1 | D6 class strings (`qa`, topic host), H5 sync-render call order, §1b registry coverage, WC-3b ol/li structure — source-level, no browser |
| T2 | live render at `?s=123456&n=5&topics=8:fr,8:rt` equals the committed fixture (`tests/fixtures/parity-seed123456-fr-rt.json`) |
| T3 | same seed → byte-identical extraction; different seed → different sheet (unseeded-RNG tripwire) |
| T4 | the `fl` topic produces questions with zero `Bad template` console errors (silent-template-death sentinel) |
| T5 | print gates: 29 pages all-topics, 4 pages two-topic, forced-dark first-page mean luminance ≥ 240 |
| T6 | full-curriculum load leaves the app console free of Uncaught errors and Bad template logs |
| T7 | oracle meta: key mode carries exactly one `.sol` per question; `.topic-foot` blocks never harvested |
| T8 | band mode ownership: student print carries `Name:`, key print suppresses the band but keeps worked answers; `data-print` claim on the host; mode rules in sheet-band.css and NOT global |
| T9 | difficulty-segment: byte-exact classes, click persists+bubbles / programmatic set neither, URL-beats-storage precedence, phantom class gone from shell |
| T10 | theme-toggle + count-stepper storage/purity/§5-hook contracts; controller's replaced imperative code is gone; page shell div balance (orphan-close regression, §7) |
| T11 | app-bar header-landmark wrapper, paper-options user-path adopts LIVE DOM state (clobber-guard), per-option regen policy, shell balance |
| T12 | paper-size injects ONE print-media `@page` block (size + per-format margins), nests in the card, controller ladder + `?p=` param |
| T13 | grade-rails markup verbatim, topic-multiselect takes rows not catalogs, one-way flow, rail toggles never regen |
| T14 | S6 bus: getter-based registry (no snapshot map), `$id` warns `[els] missing id`, every used `els` member has a getter (badge-drop regression) |
| T15 | a11y contracts: skip link (offscreen→focus, focusable target), NO bare `material-symbols` spans across index+templates, native label↔select for grades, live hint, group semantics for segments |
| T16 | seed-input (no storage APIs, revert regex is BEHAVIOR not comment, `registry`+`rollSeed` IMPORT assertions, runtime dump: field==?s=, dead-boot net) + registry() shape/labels/chip |

### 6.2 Manual battery (vendored harness, `clients/math/tests/harness/`)

```bash
# G-0 content parity — expect "MATCH" (fails loud, never vacuous)
python3 clients/math/tests/harness/content-parity.py \
  'http://localhost:8008/math/prototype/?s=123456&n=5' \
  clients/math/tests/harness/g0-baseline.json

# G-1 print gates — page counts must read 29 (all topics) and 4 (topics=8:fr,8:rt)
chromium --headless=new --disable-gpu --virtual-time-budget=30000 --no-pdf-header-footer \
  --print-to-pdf="$HOME/math-print-all.pdf" \
  'http://localhost:8008/math/prototype/?s=123456&n=5'
pdfinfo "$HOME/math-print-all.pdf" | grep Pages

# G-2 pixels — mean per-pixel delta ≤ 3/255 vs baselines/{light,dark}-1600.png
python3 clients/math/tests/harness/imgdiff.py \
  clients/math/tests/harness/baselines/light-1600.png "$HOME/light-new.png"

# G-4 console grep — the only gate that sees silent template deaths
chromium --headless=new --disable-gpu --virtual-time-budget=30000 --dump-dom \
  'http://localhost:8008/math/prototype/?s=5&n=1' 2>&1 | grep -iE 'Bad template|Uncaught'
```

Hard-won rules embedded here: every Chrome flag is `--flag=value` (space-separated args
become extra positional targets). Snap-chromium screenshot/PDF output must go to a
**$HOME-visible directory — never `/tmp`**, because the snap is confined to a private
`/tmp`. Re-capture baselines with `harness/capture-baselines.sh` only at a freeze commit,
and record the sha in `baselines/`.

## 7. Incident lore (do not relearn)

| Incident | What happened | Guard today | Record |
|---|---|---|---|
| chrome-158 HTTP wedge (2026-12-01) | after a Wi-Fi reassociation, every NEW google-chrome 158 launch hung on all HTTP (even 127.0.0.1) while `data:` URLs worked and chromium was fine; two suite runs burned ~500 s/test | helpers probe binaries once per process and fall back; baselines re-captured on chromium 156 | `tests/README.md`; plan `90-evidence/browser-outage-2026-12-01.md` |
| orphan-close / div-balance | a static-block swap left the container's `</div>` orphaned — the sheet fell out of its flex-row wrapper (imgdiff 8.77); same session: `input.value` sets the PROPERTY, dump-dom serializes ATTRIBUTES, so probe readings of the slider lied | page-shell div balance is a standing assertion (T10/T11); count assertions read the display span | commit `7d09d19` (message body) |
| paper-options stale-field clobber | a first-cut change handler repainted from stale fields over the click that just happened — every toggle was eaten silently | user path adopts LIVE DOM state; clobber-guard pinned in T11 | `js/components/paper-options.js` header; commit `850a38e` |
| RNG namespace death | the ESM migration made `RNG` a module-internal object the template evaluator never saw; the `fl` topic died silently in the Bad-template catch — no pixel or parity gate noticed | `helpers.js` exports `RNG = () => RNGSTREAM.f` into `BASE_H`; console grep is the gate that sees silent template deaths | commit `7158b77` |
| phantom `.topic-btn` | `#load-data-btn` kept a `.topic-btn` costume from the Stitch mock; document-wide `.topic-btn` queries poisoned selection (All-topics added literal `undefined` to `selectedTopics`) | costume removed; topic-multiselect emits only from `data-key`-bearing buttons via event payloads (row iteration, never DOM queries) | commit `abed6b9`; `js/components/topic-multiselect.js` header |
| `$?`-after-pipe lie | ``chrome … \| head; echo $?`` measures `head`'s exit code — the outage triage's "chrome works on trivial pages" readings were all false | measure exit without pipes when exit IS the signal | `90-evidence/browser-outage-2026-12-01.md` (ops lesson) |

## 8. Backlog (owner-deferred — do not start uninvited)

| Item | Status | Effect when done / notes |
|---|---|---|
| favicon ✅ · OG ✅ · noscript ✅ | DONE 2026-12-03 | icons/, navy sigma tile; og/ cards (validated); noscript card; hover-CDP probe still open |
| ✅ vendored woff2-only 2026-12-03 (vendor/katex/, zero CDN refs) | deferred | KaTeX 0.19.1 is CDN today; `TEX()` HTML fallbacks (`fr/pw/rt`) keep sheets readable when it fails |
| ✅ done 2026-12-03 — §8 armor deleted with it type tokens | deferred | move `tw-config.js` fontSize tokens to rem → deletes theme.css §8 (the WCAG 1.4.4 resize patch; AM-9 correction: it is NOT "cascade armor") |
| A4 design QA | in flight | `<paper-size>` ships the `@page` size+margins control (per-format gutters landed `97a2504`: A4 15mm side, 180mm writing measure invariant); remaining A4 typography review tracked by design-specialist (`90-evidence/a4-print-qa.md` lane) |
| A11y pass | queued | residual AAA advisories from the 2026-12-01 gate (PLAN §15 backlog list) |
| suite re-gating | parked | restore freeze-gate duty when the chrome-158 wedge resolves; self-check recipe in `tests/README.md` §Browser binary |

## 9. Source index

| Concern | Path |
|---|---|
| page shell, static hosts, head invariants (pre-paint, stylesheet order) | `clients/math/prototype/index.html` |
| controller (state, bus, boot, wiring, generate, URL) | `clients/math/prototype/js/app.js` |
| components (12) | `clients/math/prototype/js/components/*.js` |
| engine (pure): registry / templates / prng / helpers | `clients/math/prototype/js/{catalog,templates,prng,helpers}.js` |
| default data file | `clients/math/prototype/curriculum-grade8.js` |
| styling layers | `clients/math/prototype/css/` (§5 table); compiled artifact `prototype/tailwind.css`, tooling `clients/math/tools/tailwind/` |
| repo suite (14 files + helpers + fixtures) | `clients/math/tests/` |
| gate harness (vendored 2026-12-01) | `clients/math/tests/harness/` |
| plan folder (migration truth, originals of the harness) | `~/Plans/paulushc/client-works/web-components-migration/` |
| design + dark rationale | `clients/math/docs/DESIGN.md` (v2.3.0), `clients/math/docs/DARK-DESLOP.md` |
| frozen reference (never edit) | `clients/math/prototype/ui/` (approved Stitch mocks), `clients/math/prototype/legacy/` |
