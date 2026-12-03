/* T18 — licensing stance (CONTENT-ENGINE §5/B): no verbatim provincial text ships.
   Cross-checks every shipped source file against ALL harvested curriculum strings
   (content items, big ideas, competencies, elaboration lines) for suspicious
   verbatim runs (>=25 chars). Skip-safe: clones without references/ pass with a note.
   False-positive guard: the audit skips strings <=25 chars by construction and
   permits the sanctioned attribution sentence itself. */
import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'node:url';
import { fetchText } from './helpers.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const SJ = path.join(here, '..', 'references', 'curriculum-pdfs', 'structure.json');

test('T18 no verbatim provincial strings (>=25 chars) in any shipped file', async (t) => {
  if (!fs.existsSync(SJ)) { t.skip('harvest not present in this clone'); return; }
  const struct = JSON.parse(fs.readFileSync(SJ, 'utf8'));
  const needles = new Set();
  const walk = (v) => {
    if (typeof v === 'string') { if (v.length >= 25) needles.add(v.toLowerCase().replace(/\s+/g, ' ').trim()); }
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(struct.k_9); walk(struct.secondary);
  const files = ['index.html', 'curriculum-grade8.js', 'math.css.bak'].filter(f => f !== 'math.css.bak');
  const extras = [];
  const SKIP_DIRS = new Set(['vendor', 'ui', 'legacy']);   // ui/ = frozen Stitch mock; legacy/ = retired code — neither ships
  const walkDir = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walkDir(p); }
    else if (/\.(js|html|css)$/.test(e.name)) extras.push(p);
  });
  walkDir(path.join(here, '..', 'prototype'));
  function walkDirContent(d) { fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); if (e.isDirectory()) walkDirContent(p); else if (/\.(json|md)$/.test(e.name)) extras.push(p); }); }
  const contentDir = path.join(here, '..', 'content');
  if (fs.existsSync(contentDir)) walkDirContent(contentDir);
  const hits = [];
  const TERMS = [];
  for (const fp of extras) {
    const hay = fs.readFileSync(fp, 'utf8').toLowerCase().replace(/\s+/g, ' ');
    for (const n of needles) {
      if (n.length >= 25 && hay.includes(n) && !n.includes("king's printer")) {
        const words = n.split(' ').length;
        if (words > 4) hits.push(path.relative(here, fp) + ' :: "' + n.slice(0, 60) + '"');
        else TERMS.push(n);   // <=4 words = unprotectable math term (merger doctrine) — informational
      }
    }
  }
  assert.deepEqual(hits, [], 'verbatim PROSE from the harvest found in shipped sources:\n' + hits.join('\n'));
  t.diagnostic('math-term overlaps (<=4 words, unprotectable): ' + [...new Set(TERMS)].slice(0, 8).join(' | '));
});
