#!/usr/bin/env python3
"""G-0 content parity. Extracts per-question (text, marks[, number]) sequences.
TOLERANT: pre-S5 renders numbers in a span; S5 ol/li mode may drop them (native markers).
FAILS LOUDLY: empty extraction or empty baseline => exit 2 (never blind-MATCH).
Vendored 2026-12-01 into clients/math/tests/harness/ (repo originals: plan folder
~/Plans/paulushc/client-works/web-components-migration/90-evidence/harness/).
Usage (from anywhere; paths anchor to this script's directory):
    python3 clients/math/tests/harness/content-parity.py <url>                # compare vs g0-baseline.json
    python3 clients/math/tests/harness/content-parity.py <url> <baseline.json> # compare vs given baseline
    python3 clients/math/tests/harness/content-parity.py <url> --write         # (re)write g0-baseline.json
Browser: $CHROME_BIN, default chromium (never google-chrome hardcoded; see tests/README.md)."""

import json, os, re, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
BASELINE = os.path.join(HERE, "g0-baseline.json")


def dom(url):
    d = tempfile.mkdtemp(prefix="mw-harness-")  # own profile: no lock races
    import time

    last_err = ""
    for attempt in range(
        3
    ):  # transient MULTI-TARGETS contention w/ MCP relays: retry+backoff
        r = subprocess.run(
            [
                os.environ.get("CHROME_BIN", "chromium"),
                "--headless=new",
                "--disable-gpu",
                f"--user-data-dir={d}",
                "--virtual-time-budget=30000",
                "--dump-dom",
                url,
            ],
            capture_output=True,
            text=True,
        )
        if r.stdout.strip():
            return r.stdout
        last_err = r.stderr[-300:]
        time.sleep(4 * (attempt + 1))
    sys.exit(
        f"HARNESS FAIL: empty DOM dump for {url} after 3 attempts\nstderr tail: {last_err}"
    )


def extract(html):
    BLOCK_OPEN = r'<[a-z-]+ class="qa [\s\S]*?(?=<(?:div|question-block|li)[ class="]*qa |<div class="topic-foot|<footer|$)'
    blocks = re.findall(
        BLOCK_OPEN, html
    )  # tag-agnostic (D6 protects classes, not tags)
    qs = []
    for b in blocks:
        num = re.search(r'shrink-0">(\d+)\.', b)
        txt = re.search(r'<p class="font-body-lg[^"]*">([\s\S]*?)</p>', b)
        mk = re.search(r"\[(\d+) marks?\]", b)
        if txt and mk:
            item = {
                "text": re.sub(
                    r"\s+", " ", re.sub("<[^>]+>", "", txt.group(1))
                ).strip(),
                "marks": int(mk.group(1)),
            }
            if num:
                item["n"] = int(num.group(1))
            qs.append(item)
    if not qs and 'class="qa ' in html:
        sys.exit(
            "HARNESS FAIL: qa blocks present but extraction empty — regex vs markup drift; fix the harness, do NOT trust results"
        )
    if not qs and "Pick at least one" not in html and "not found" not in html:
        sys.exit(
            "HARNESS FAIL: zero questions and no legitimate empty-state marker in DOM"
        )
    return {"count": len(qs), "questions": qs}


args = [a for a in sys.argv[1:] if a != "--write"]
if not args:
    sys.exit(__doc__)
url = args[0]
out = extract(dom(url))
if "--write" in sys.argv[1:]:
    json.dump(out, open(BASELINE, "w"), indent=1)
    print(f"baseline written: {out['count']} questions -> {BASELINE}")
    sys.exit(0)
ref_path = args[1] if len(args) > 1 else BASELINE
if not os.path.exists(ref_path):
    sys.exit(
        f"HARNESS FAIL: no baseline at {ref_path} — capture one with --write at a freeze commit"
    )
ref = json.load(open(ref_path))
if ref.get("count", 0) == 0:
    sys.exit("HARNESS FAIL: refusing to compare against empty baseline")
if ref == out:
    print("MATCH")
    sys.exit(0)
strip = lambda q: {k: v for k, v in q.items() if k != "n"}
if ref["count"] == out["count"] and all(
    map(
        lambda ab: strip(ab[0]) == strip(ab[1]),
        zip(ref["questions"], out["questions"]),
    )
):
    print("MATCH (numbers-only drift — inspect whether sanctioned)")
    sys.exit(0)
print(
    f"DRIFT: {ref['count']} -> {out['count']} questions; first diff at",
    next(
        (
            i
            for i, (a, b) in enumerate(zip(ref["questions"], out["questions"]))
            if a != b
        ),
        "len",
    ),
)
sys.exit(1)
