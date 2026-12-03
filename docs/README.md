# BC Math Studio — Practice Sheet Generator

**Print-ready B.C. mathematics practice worksheets, generated entirely in the browser.**
A parent-built prototype, built to be *proposed* — not sold — as a resource families could use.

Status: **stable & fully gated** — 82 automated tests green, 27 curriculum topics live, 15 web
components, zero server, zero accounts, zero student data. Last updated: 2026-12-03.

> **Try it now:** serve the workspace (`docker compose up -d` →
> `http://localhost:8008/math/prototype/`), or any static server pointed at `prototype/`
> (ES modules need `http://`, not `file://`).
> One deep link worth bookmarking: `?s=64039&n=5&d=0&r=1&topics=8:sq,8:fr` — same seed,
> forever the same sheet.

---

## What it does

Pick a grade and topics, press **Generate New Sheet** (or **Print** — it commits pending changes
first), and you get a typeset worksheet:

- **Questions** — parameterized template families rendered as LaTeX (KaTeX) with a graph-paper
  workspace under each; marks per question `[2 marks]` sum to a sheet total in the print header
- **Difficulty** — Standard / Challenge / Mixed; in Mixed, rolled-hard questions wear
  **★★/★★★ boss stars** and a scoreboard asks *"how many did you crack?"*; Challenge-only sheets
  get a **⚡ CHALLENGE SHEET** banner and a double frame on every printed page
- **Answer key** — one toggle swaps worksheets for worked-solution sheets (screen *and* paper)
- **Topic review pages** — opt-in first page: plain-words explanation, the classic mistake, a
  worked example, an unsolved try-one with answers at the bottom
- **Parent guide** — opt-in last page: how to grade without tears, what the graph box is for,
  what the seed means
- **Paper** — US Letter or A4, ink-only print voice, per-topic fresh pages; review pages
cost what they measure: +1pp (2 topics) / +4pp (13 topics) — verified, not assumed
- **Reproducibility** — every setting lives in the URL; the **seed** makes any sheet re-printable
  forever. Sharing a sheet = sharing a link.

## Why it exists

A child says *"I forgot how ratios work"* at 9 pm. Tutors cost money; websites want accounts,
subscriptions, and data; textbook answer keys teach the kid to copy, not to think. This is the
kitchen-table tool that didn't exist: **no sign-in, no server, no tracking, offline-capable,
printable on a home printer, grounded in the actual B.C. curriculum.**

## How it's built (summary)

Plain HTML + ES modules + **light-DOM custom elements** — no framework, no bundler, no npm at
runtime. 15 components (`question-block → topic-section → practice-sheet`, plus 8 control
components with nested patterns), styled through a layered system:

```
tailwind.css (compiled artifact, committed)  →  css/theme.css (light + dark §5)
  →  css/print.css (document-level print choreography)
  →  css/components/*.css (each component owns its own rules, incl. its modes)
```

State flows **down** via properties, intent flows **up** via events; user actions persist
*config* (`mw-*` localStorage keys) while sheet *content* lives in the URL. Programmatic sets
never masquerade as user intent. Full contract: **[ARCHITECTURE.md](ARCHITECTURE.md)**.

## The content pipeline (this is the scalable part)

```
curriculum.gov.bc.ca ──harvest──▶ references/curriculum-pdfs/ (64 docs: PDFs + DOCX + captures)
                                     └─ structure.json — machine map:
                                        K–9: 139 learning standards · 50 big ideas · 10 grades
                                        10–12: 14 courses · 100 content items (incl. Calculus 12)
                     ──authored──▶  prototype/curriculum-grade7.js · grade8.js   (questions)
                                     content/review/G7.json · G8.json            (review prose)
                     ──wrapped──▶   prototype/reviews-g7.js · reviews-g8.js      (zero-fetch)
```

Questions are **template families** — answers are computed from the rolled variables, so they are
correct *by construction* and every print is a fresh-but-reproducible variant. Review prose is
**independent creation**: concepts and node ids from the Province's documents, sentences our own
(automated audit `T18` enforces this — no verbatim provincial text ships).
Pipeline spec: **[CONTENT-ENGINE.md](CONTENT-ENGINE.md)**.

| Shipped | Topics | Template families | Review entries |
|---|---|---|---|
| Grade 7 | 13 (one per standard) | 95 | 13 |
| Grade 8 | 14 (one per standard) | 51 | 14 |
| **Total** | **27** | **146** | **27** |

## Quality system

- **`node --test --test-concurrency=1 'clients/math/tests/*.node.test.mjs'`** (from the repo
  root, server up) — **82 tests, T1–T24**: render-parity fixtures, seed determinism, silent-
  template-death sentinels, print page-count gates, dark-paper luminance, licensing audit,
  runtime click probes, Tailwind artifact coverage — the suite is the freeze gate
- **Manual review culture**: fresh-eyes reviewer agents (Elephant-Goldfish) caught a dead-boot
  import, a fabricated URL, and a print regression my own gates passed — process notes in
  ARCHITECTURE §7
- **Design contract**: [DESIGN.md](DESIGN.md) v2.3 (tactile-paper light + Graphite dark, print
  always-light invariant); dark-mode rationale in [DARK-DESLOP.md](DARK-DESLOP.md)
- **Accessibility**: WCAG AA floor, AAA pursued — skip link, labelled controls, live regions,
  44 px hit targets, forced-colour-safe print, aria-labelled star tiers

## Privacy & licensing posture

- **Privacy by architecture**: generation runs client-side; nothing is sent anywhere except the
  static files and (optionally) Google Fonts; no cookies, no analytics, no accounts. A printed
  sheet contains no identifiers beyond whatever the family writes on it
- **Province relationship**: per BC's Third-Party Branding matrix, **no provincial marks or
  Crown artwork** are used (zero-mark policy, archive with re-gate notes: `../references/`).
  Attribution footer: curriculum *adapted from*, © King's Printer. App topics carry synthetic
  codes (`LS-G8-CF-01`) + the Province's stable node ids as provenance; no verbatim standard
  text ships. If the Ministry takes interest, the licensing conversation is a formality, not a
  fight — the codebase was built assuming it

## Documentation map

| Doc | What lives there |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Component contracts, doctrines (purity, D6, getter bus, AM-1), styling layers, verification workflow, incident lore |
| [DESIGN.md](DESIGN.md) | The design system: tokens, voice, print worksheet contract, identity rulings |
| [CONTENT-ENGINE.md](CONTENT-ENGINE.md) | Harvest → taxonomy → template pipeline, schema, licensing doctrine, decisions A/B/C |
| [PLAN.md](PLAN.md) | Session history and decisions (§15–18), migration close-out, UI batch |
| [DARK-DESLOP.md](DARK-DESLOP.md) | Why the dark mode looks like this (evidence-based) |
| [STITCH-DIGEST.md](STITCH-DIGEST.md) | The source design captures and what was adopted/adapted |

## Roadmap

1. **Grade 9 authoring** next in the content lane (pipeline proven twice, goldfish pattern
   ready) → then K–12 breadth from the already-harvested corpus
2. **Docs-render lane** — the same `content/review/*.json` becomes human review guides in this
   documentation set (single source, two readers)
3. Ministry conversation (this repo's reason for a README this polite 🙂)
4. Small open items: desktop-browser finish for the CDP hover probe, OG refresh on rebrand,
   named badges variant (owner-optional), `<noscript>` styling pass

## Glossary

| Term | Meaning here |
|---|---|
| **seed** (`s=`) | The number that makes a sheet reproducible: same seed + settings = same questions, forever |
| **marks** | Per-question point value `[2 marks]`; the sheet Score is their sum |
| **tier / boss star** | The rolled difficulty (1–3) of a question in Mixed mode; ★★ = spicy, ★★★ = boss |
| **LS code** | *Synthetic, pipeline-only* identifier (`LS-G8-CF-01`) — BC guides publish no official codes |
| **node id** | The Province's stable Drupal id per learning standard — provenance + deep-link material |
| **template family** | A parameterized question generator (variables → question, steps, answer computed) |
| **D6** | Project doctrine: class/id strings stay byte-identical when markup moves into components |
| **AM-1** | Deferred-regeneration policy (rail tweaks don't silently re-draw the sheet; commits on Generate/Print) |

---

*Built by a public servant (CITZ), for parents — and offered across the house in the hope that
the Ministry of Education finds it worth adopting. If that's you: thank you for reading this far;
the deck lives in `../presentation/` and every claim in it is backed by this repo.*
