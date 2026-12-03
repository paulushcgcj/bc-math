# Tailwind build tooling (AM-8)

Runtime policy: the page loads `prototype/tailwind.css` — a committed, compiled artifact.
No CDN script, no runtime npm, no JIT. `prototype/js/tw-config.js` remains the theme
source of truth, consumed by build only.

Rebuild after adding NEW utility classes (plain CSS/JS changes need nothing):
    ./build.sh
    cp ../dist/tailwind.css ../../prototype/tailwind.css
    cd ../../../.. && node --test 'clients/math/tests/*.node.test.mjs'

Facts recorded 2026-12-01: v3.4.17, compiled = 19.5 KB raw / 11.6 KB min ~ covers all 158
referenced classes incl. every runtime-toggled variant (hover:/sm:/md:/lg: — all appear in
template strings, scanner-visible). Custom non-Tailwind classes (qa, sol, marks, diff-btn,
no-print, fr, gt...) live in math.css by design — out of this tool's scope. @property: absent
(v3), shadow-DOM re-entry remains deferred (print choreography + outside-in theme are the
standing grounds, see plan 02 D1).

Gate: `tests/t24-artifact-coverage.node.test.mjs` asserts every utility class referenced by index.html/app/component sources exists in the committed artifact — forgetting this rebuild used to ship silent layout bugs (toggletip incident, 2026-12-03).
