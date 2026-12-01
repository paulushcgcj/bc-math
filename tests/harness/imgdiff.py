#!/usr/bin/env python3
"""G-2 comparator (no npm): mean per-pixel delta between two same-size PNGs. Pass if <=3/255."""
import sys
from PIL import Image
a, b = Image.open(sys.argv[1]).convert('RGB'), Image.open(sys.argv[2]).convert('RGB')
assert a.size == b.size, f"size mismatch {a.size} vs {b.size} — fix capture flags"
pa, pb = a.load(), b.load()
w, h = a.size
tot = 0; step = max(1, (w*h)//200000)
n = 0
for i in range(0, w*h, step):
    x, y = i % w, i // w
    ca, cb = pa[x,y], pb[x,y]
    tot += sum(abs(u-v) for u, v in zip(ca, cb)) / 3; n += 1
d = tot / n
print(f"{sys.argv[1]} vs {sys.argv[2]}: mean delta {d:.2f}/255 {'PASS' if d <= 3 else 'FAIL'}")
sys.exit(0 if d <= 3 else 1)
