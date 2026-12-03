#!/usr/bin/env bash
# Baseline capture, run at a FREEZE commit only. After committing, pin the freeze:
#   git -C <repo> rev-parse --short HEAD > baselines/git-sha.txt && git add baselines/git-sha.txt && git commit --amend --no-edit
# NOTE: URLs hit the DEFAULT corpus (registry-first grade, currently G7 => 26pp);
# the G8 29pp gate lives in T5 with explicitly pinned topics — different corpora, on purpose.
# Usage: capture-baselines.sh [base-url]   (default http://localhost:8008/math/prototype/)
# Browser: $CHROME_BIN, default chromium — snap chromium writes only $HOME-visible dirs, and
# the baselines/ lane below is repo-relative, so outputs never touch the private /tmp.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
B="${1:-http://localhost:8008/math/prototype/}"
cd "$HERE/baselines"
CH=("${CHROME_BIN:-chromium}" "--headless=new" --disable-gpu --hide-scrollbars --virtual-time-budget=25000)
"${CH[@]}" --hide-scrollbars --window-size=1600,1500 --screenshot=light-1600.png      "$B?s=123456&n=5"
"${CH[@]}" --hide-scrollbars --window-size=1600,1500 --force-dark-mode --screenshot=dark-1600.png  "$B?s=123456&n=5"
"${CH[@]}" --no-pdf-header-footer --print-to-pdf=print-all.pdf   "$B?s=123456&n=5"
"${CH[@]}" --no-pdf-header-footer --print-to-pdf=print-2topic.pdf "$B?s=123456&n=5&topics=8:fr,8:rt"
pdfinfo print-all.pdf | awk '/Pages/{print "pages-all:"$2}'   > page-counts.txt
pdfinfo print-2topic.pdf | awk '/Pages/{print "pages-2topic:"$2}' >> page-counts.txt
echo "baselines captured at $(date -Iseconds) — record the git SHA of the freeze commit in git-sha.txt"

# explicit-guard dark capture (NEW-7): full self-contained copy OUTSIDE the repo, assets rewritten
# Vendored 2026-12-01: prototype source resolved repo-relative from this script
# (this file lives at clients/math/tests/harness/; prototype is two levels up).
SRC_ROOT="$(cd "$HERE/../../prototype" && pwd)"
SRC="$SRC_ROOT" python3 - <<'PY2'
import urllib.request, re, shutil, os
src = os.environ["SRC"]
dst = "/tmp/mw-serve-explicit"
shutil.rmtree(dst, ignore_errors=True); os.makedirs(dst)
for item in os.listdir(src):
    p = os.path.join(src, item)
    shutil.copytree(p, os.path.join(dst, item)) if os.path.isdir(p) else shutil.copy(p, os.path.join(dst, item))
h = open(dst + "/index.html").read().replace('</head>', '<script>document.documentElement.dataset.theme="dark"</script></head>', 1)
open(dst + "/index.html", "w").write(h)
print("explicit-dark copy staged at /tmp/mw-serve-explicit — serve with: python3 -m http.server 8099 -d /tmp/mw-serve-explicit")
PY2
