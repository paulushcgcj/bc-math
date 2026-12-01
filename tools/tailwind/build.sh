#!/usr/bin/env bash
# AM-8: compile Tailwind for the production page. Single source of truth for the
# theme stays prototype/js/tw-config.js (consumed here at build time only — the
# runtime page never loads it). Output: ../dist/tailwind.css (commit the output).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
node -e '
const fs=require("fs");
let src=fs.readFileSync(process.argv[1]+"/prototype/js/tw-config.js","utf8");
global.tailwind={}; eval(src);
const cfg=tailwind.config;
cfg.content=[process.argv[1]+"/prototype/index.html", process.argv[1]+"/prototype/js/**/*.js"];
fs.writeFileSync("/tmp/tw-build.config.cjs","module.exports="+JSON.stringify(cfg));
' "$ROOT"
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > /tmp/tw-build.input.css
npx -y tailwindcss@3.4.17 -c /tmp/tw-build.config.cjs -i /tmp/tw-build.input.css -o "$HERE/../dist/tailwind.css" --minify
echo "built: $HERE/../dist/tailwind.css ($(wc -c <"$HERE/../dist/tailwind.css") bytes) — now copy to prototype/tailwind.css and run the test suite"
