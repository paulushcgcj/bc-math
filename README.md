# BC Math Studio

<p align="center">
  <img src="https://raw.githubusercontent.com/paulushcgcj/bc-math/HEAD/assets/readme/hero.svg"
       width="100%" alt="BC Math Studio — print-ready B.C. math practice worksheets generated in the browser; a mock sheet shows a seeded, reproducible worksheet with boss stars and a graph-paper workspace">
</p>

<p align="center">
  <a href="https://paulushcgcj.github.io/bc-math/"><strong>Live app</strong></a> ·
  <a href="https://github.com/paulushcgcj/bc-math/wiki"><strong>Wiki &amp; docs</strong></a> ·
  <a href="#quick-start"><strong>Quick start</strong></a>
</p>

Print-ready B.C. mathematics practice worksheets, generated **entirely in the browser** —
no server, no accounts, no student data. Grade 7 & 8 content is authored from the published
B.C. curriculum (topics carry their learning-standard provenance), and every sheet is
reproducible forever from its URL seed. Plain HTML + ES modules + light-DOM web components —
no framework, no bundler, no npm at runtime.

## Proof, on real paper

Screens are nice. This tool's deliverable comes out of a printer:

<table>
  <tr>
    <td><img src="https://raw.githubusercontent.com/paulushcgcj/bc-math/HEAD/assets/readme/screen-sheet.png" width="100%" alt="The builder screen: topic rail on the left, live worksheet preview on the right"></td>
    <td><img src="https://raw.githubusercontent.com/paulushcgcj/bc-math/HEAD/assets/readme/print-questions.png" width="100%" alt="Printed question page with graph-paper workspaces and marks per question"></td>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/paulushcgcj/bc-math/HEAD/assets/readme/print-challenge.png" width="100%" alt="Challenge sheet banner with double frame on the printed page"></td>
    <td><img src="https://raw.githubusercontent.com/paulushcgcj/bc-math/HEAD/assets/readme/print-review.png" width="100%" alt="Opt-in topic review page: plain-words explanation, classic mistake, worked example"></td>
  </tr>
</table>

Every setting lives in the URL — the seed `?s=64039&n=5&d=0&r=1&topics=8:sq,8:fr` prints the
same sheet forever, on any machine, with no account to restore it from.

## How it works — the content engine

<p align="center">
  <img src="https://raw.githubusercontent.com/paulushcgcj/bc-math/HEAD/assets/readme/pipeline.svg"
       width="100%" alt="Pipeline diagram: harvest curriculum.gov.bc.ca into structure.json, author template families, seed deterministically from the URL, print on Letter or A4">
</p>

- **Correct by construction** — questions are parameterized template families
  (146 of them); answers are computed from the rolled variables, never hand-typed.
- **Independent creation** — topics reference the Province's learning standards by node id;
  no verbatim provincial text ships. An automated licensing audit (`T18`) enforces this.
- **Print-first styling** — US Letter or A4, ink-frugal, per-topic fresh pages; answer keys,
  opt-in review pages and a parent guide print as extra pages whose cost is test-gated,
  not assumed.
- **Privacy by architecture** — generation is client-side; no cookies, no analytics,
  no requests beyond the static files.

## Quick start

```bash
python3 -m http.server 8010          # from the repo root — any static server works
# → http://localhost:8010/prototype/   (ES modules need http://, not file://)
```

Or run the container:

```bash
docker run -p 8080:8080 ghcr.io/paulushcgcj/bc-math:latest
# → http://localhost:8080/
```

## Run the tests

```bash
python3 -m http.server 8010 &        # server must be up
node --test --test-concurrency=1 'tests/*.node.test.mjs'
```

**82 tests (T1–T24)** cover render parity, seed determinism, silent-template-death sentinels,
print page-count gates, dark-mode luminance, licensing audit and Tailwind artifact coverage.
Node ≥ 22 and a headless Chromium are the only requirements
(`MATH_CHROME=/path/to/chrome` overrides discovery; `MATH_URL` overrides the server).

## Layout

| Path | Contents |
|---|---|
| `prototype/` | **The app** — served as-is (web components, vendored KaTeX, print CSS) |
| `content/review/` | Review-page prose (single source, schema-v2 JSON) |
| `tests/` | 82-test `node --test` suite (zero npm) + visual/print baselines |
| `tools/` | Tailwind build + curriculum pipeline tools (validate, wrap-reviews) |
| `deploy/kubernetes/` | Secret-free manifests serving the app at `math.local` |
| `.github/workflows/` | Pages deploy + Docker → GHCR |

Documentation, the ministry pitch deck and the BC-identity archive live in the
**[project wiki](https://github.com/paulushcgcj/bc-math/wiki)**.

## Deploy

| Target | How |
|---|---|
| **GitHub Pages** | pushed on every `main` commit → <https://paulushcgcj.github.io/bc-math/> (workflow: `.github/workflows/pages.yml`) |
| **GHCR image** | `ghcr.io/paulushcgcj/bc-math` — `latest`, `sha-<commit>`, semver tags (workflow: `.github/workflows/docker.yml`) |
| **Kubernetes** | `kubectl apply -k deploy/kubernetes` — serves at `http://math.local`; contains **no secrets** ([details](deploy/kubernetes/README.md)) |

## Licensing note

Curriculum topics are referenced by identifier, never quoted verbatim (an automated
audit enforces this). No Crown artwork or official marks are used, per B.C.'s
Third-Party Branding matrix. The original harvested curriculum documents are not
included here — they are public on [curriculum.gov.bc.ca](https://curriculum.gov.bc.ca).

*Built by Paulo Cruz (CITZ · Connected Services BC · Economic Opportunity), on personal
time, offered in trust to the Ministry of Education and Child Care.*
