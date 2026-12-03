# BC Math Studio

Print-ready B.C. mathematics practice worksheets, generated entirely in the browser —
no server, no accounts, no student data. Grade 7 and 8 content is authored from the
published B.C. curriculum (topics carry their learning-standard provenance), and every
sheet is reproducible forever from its URL seed.

**This repository is a standalone, self-contained project extracted with full git
history from its original kitchen-table workspace.**

> 📖 **The full story lives in [`docs/README.md`](docs/README.md)** — what it does,
> why it exists, the content pipeline behind it, the 82-test quality system, and the
> privacy & licensing posture. Start there.

## Try it

```bash
python3 -m http.server 8010          # from the repo root
# → http://localhost:8010/prototype/
```

Any static host works — the app is pure ES modules + a compiled Tailwind artifact
(ES modules need `http://`, not `file://`). Deep link `?s=64039&n=5&d=0&r=1&topics=8:sq,8:fr`
is a nice first print.

## Deploy on GitHub Pages

1. Push this repository to GitHub.
2. **Settings → Pages → Source: Deploy from a branch → `main`, folder `/prototype`**.
3. The app works at the folder root; the only path assumption is relative asset URLs,
   which Pages preserves. (For a custom domain: point it at the same `/prototype` root.)

## What's where

| Path | Contents |
|---|---|
| `prototype/` | **The app** — served as-is (web components, KaTeX vendored, print CSS) |
| `presentation/` | The ministry pitch deck (reveal.js, vendored) + `handout.pdf` |
| `docs/` | README, ARCHITECTURE, CONTENT-ENGINE, DESIGN, PLAN, and the dark-mode brief |
| `content/review/` | Review-page prose (single source, schema-v2 JSON) |
| `tests/` | 82-test `node --test` suite (zero npm) + visual/print baselines |
| `tools/` | Tailwind build + curriculum pipeline tools (validate, wrap-reviews) |
| `references/` | BC-identity archive — why the app carries zero provincial marks |

## Run the tests

```bash
python3 -m http.server 8010 &         # server must be up
node --test --test-concurrency=1 'tests/*.node.test.mjs'
```

Node ≥ 22 and a working headless Chromium are the only requirements
(`MATH_CHROME=/path/to/chrome` overrides discovery; `MATH_URL` overrides the server).

## Licensing note

Curriculum topics are referenced by identifier, never quoted verbatim (an automated
audit enforces this). No Crown artwork or official marks are used, per B.C.'s
Third-Party Branding matrix. The original harvested curriculum documents are not
included here — they are public on [curriculum.gov.bc.ca](https://curriculum.gov.bc.ca).

*Built by Paulo Cruz (CITZ · Connected Services BC · Economic Opportunity), on
personal time, offered in trust to the Ministry of Education and Child Care.*
