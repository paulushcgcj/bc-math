# Baselines
Vendored 2026-12-01 into `clients/math/tests/harness/baselines/` (this lane's repo home;
plan-folder originals under
`~/Plans/paulushc/client-works/web-components-migration/90-evidence/harness/baselines/` are
kept). Companions that stayed in the plan folder: `page-counts.txt`, `git-sha.txt`,
`captured-at.txt`, `print-*.pdf` — the repo suite pins the same constants in
`clients/math/tests/t5-print-gates.node.test.mjs` (29 / 4 pages).
- 2026-12-01 RE-CAPTURED under **chromium 156 snap** (post WC-2/AM-8/AM-9): google-chrome 158 host-wide HTTP wedge (plan `90-evidence/browser-outage-2026-12-01.md`; repo write-up in `clients/math/tests/README.md`). Flat-region pixel equality vs chrome-158 captures confirmed identical colors; deltas were glyph AA only (1.36% px >60, structural probes byte-equal).
- light-1600.png / dark-1600.png: 1600x1500, ?s=123456&n=5, virtual-time 25000. Capture lane: snap chromium writes only to $HOME-visible dirs (private /tmp) — `capture-baselines.sh` writes into this directory, so outputs stay on the repo path.
- Pre-chromium light/dark (chrome 158, sha 089d493-era) preserved as *.chrome158.png if present — kept for the record; imgdiff gates now compare against the chromium pair.
- 2026-12-01 evening: re-captured after <paper-size> control landed in the Paper Options card (legitimate UI change; rail layout grew one row).
