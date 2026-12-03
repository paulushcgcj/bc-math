# Test suite (node --test, no npm)

Run (server must be up: `docker compose up -d`):
- from repo root: `node --test --test-concurrency=1 'clients/math/tests/*.node.test.mjs'`
- or from this directory: `node --test`
- NB: on node v22.22.3 a bare directory positional (`node --test clients/math/tests/`) is
  loaded as a module entry (MODULE_NOT_FOUND), not scanned — use the glob form.

Zero-dependency by workspace rule: node:test + child_process driving headless Chrome.
Ground rules learned the expensive way (do not relearn):
- Chrome needs `--flag=value`; SPACE-separated args become extra positional TARGETS ("Multiple targets").
- Always `--user-data-dir=$(mktemp -d)` + retry w/ backoff (MCP relays cause transient contention).
- Fail loud: empty DOM / empty extraction / empty baseline => assertion failure, never a vacuous pass.
- Assert classes & text, never element names (D6 protects classes; tags are migration chameleons).

## Concurrency rule (learned 2026-12-01 the slow way)
Never run these files in parallel (node's default). Each test file spawns a full headless-Chrome tree (~9 procs, ~450 MB). In parallel, 5+ trees starve each other: dump-dom exceeds the 120 s subprocess cap, runChrome retries ×4 (4 × 120 s backoff storm), timed-out trees LEAK because spawnSync timeout kills only the direct child. helpers.mjs now group-kills on ETIMEDOUT (detached:true + kill(-pid)), and the canonical command forces `--test-concurrency=1`. Serial suite ETA on this box: ~8–12 min (18 tests, ~30–60 s per chrome launch, 29-page PDF tests dominate).

## Browser binary (2026-12-01 outage, root-caused)
google-chrome 158.0.8127.88 networking can die host-wide after a Wi-Fi reassociation: `data:` URLs still work, every fresh launch hangs on every HTTP page (even 127.0.0.1) with ~zero CPU — curl keeps working, the user's long-running browser keeps working, but no NEW chrome instance can load anything. Not sandbox (--no-sandbox hangs), not proxy, not background-networking, not the server. `chromium` (snap) is unaffected. helpers.mjs therefore PROBES the binary once per process (25 s cap each, google-chrome → chromium → chromium-browser; env `MATH_CHROME` forces one). If tests suddenly all-timeout at exactly 4×120 s: run `timeout 40 google-chrome --headless=new --dump-dom http://localhost:8008/math/prototype/ >/dev/null; echo $?` — 124 = chrome sick, suite self-heals to chromium.

## Manual gate harness — ./harness (vendored 2026-12-01)
The bash/python gate scripts now live in this repo at `./harness` (plan-folder originals kept):
- `harness/content-parity.py <url> [baseline]` — G-0 content parity vs `harness/g0-baseline.json` (paths anchor to the script dir; `--write` re-captures only at a freeze commit; browser = `$CHROME_BIN`, default `chromium`).
- `harness/imgdiff.py a.png b.png` — G-2 mean per-pixel delta gate (PASS ≤ 3/255).
- `harness/capture-baselines.sh [base-url]` — re-captures `harness/baselines/*.png` + PDF page counts at a freeze; prototype source resolves repo-relative.
- `harness/baselines/` — light/dark 1600×1500 pixel baselines + provenance README (plan companions: page-counts/git-sha stay in the plan folder; T5 pins 29/4 here).
Usage examples and the T1–T14 contract list: `../docs/ARCHITECTURE.md` §6. Snap-chromium output lane rule: write only to $HOME-visible dirs (the repo path qualifies), never /tmp.

## :hover verification
Dark hover mirrors are guarded at source level (T19 asserts the §5 rules exist in BOTH blocks with identical values) and the mirror MECHANISM is pixel-proven by the M1 dropdown fix. A live CDP cascade probe exists at `tools/curriculum/hover-probe.mjs` (EXPERIMENTAL — snap chromium returns empty matched-CSS lists; run it on a desktop browser to upgrade the guarantee from cascade-read to screenshot-read).
