/* T24 — Tailwind artifact coverage guard (owner tooltip incident 2026-12-03):
   every utility class the sources reference MUST exist in the committed compiled
   artifact. Root cause of the "toggletip pushes content" bug: markup used
   absolute/w-72/top-7 after the last build. This test turns the rebuild workflow
   from convention into a gate. Custom classes (defined in css/) are excluded;
   dynamic fragments containing ${} or $ are skipped (rendered by their literals). */
import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchText } from './helpers.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const proto = path.join(here, '..', 'prototype');

test('T24 all utility classes used by sources are compiled into tailwind.css', async () => {
  const tw = await fetchText('tailwind.css');
  const cssFiles = ['css/theme.css', 'css/print.css'];
  for (const f of fs.readdirSync(path.join(proto, 'css', 'components'))) cssFiles.push('css/components/' + f);
  const custom = new Set();
  for (const cf of cssFiles) {
    const css = fs.readFileSync(path.join(proto, cf), 'utf8');
    for (const m of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) custom.add(m[1]);
  }
  // deliberate DOM/test markers with no styles by design (add consciously, not silently)
  const MARKERS = new Set(['sheet-instructions', 'workspace-box', 'rv-try', 'seed-field', 'thm-opt', 'selected', 'q-item', 'material-symbols-outlined']);
  const files = ['index.html', 'js/app.js', ...fs.readdirSync(path.join(proto, 'js', 'components')).map((f) => 'js/components/' + f)];
  const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*\/\/.*$/gm, '');
  const missing = new Set();
  for (const f of files) {
    const src = strip(fs.readFileSync(path.join(proto, f), 'utf8'));
    const tokens = new Set();
    for (const m of src.matchAll(/class="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) tokens.add(c);
    for (const m of src.matchAll(/className = ['"]([^'"]+)['"]/g)) for (const c of m[1].split(/\s+/)) tokens.add(c);
    for (const t of tokens) {
      if (!t || t.includes('$') || t.includes('{') || t.includes('}')) continue;
      if (custom.has(t) || MARKERS.has(t)) continue;
      const esc = t.replace(/[.:/[\]%()]/g, (ch) => '\\' + ch);
      if (!tw.includes('.' + esc)) missing.add(f + ' :: ' + t);
    }
  }
  assert.deepEqual([...missing], [], 'utilities used but not compiled — run tools/tailwind/build.sh and copy the artifact:\n' + [...missing].join('\n'));
});
