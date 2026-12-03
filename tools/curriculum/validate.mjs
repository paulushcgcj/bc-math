#!/usr/bin/env node
/* validate.mjs — deterministic gate for curriculum template families.
   Loads prototype/js/{prng,helpers,templates}.js exactly as the browser app
   does, fakes `window`, then executes curriculum-grade7.js and
   curriculum-grade8.js (classic-script style, like index.html's <script>
   tags).  For EVERY G7 item at every difficulty d in 1..3 with lv<=d<=mx,
   rolls make(item, d, H) 25 times on distinct seeded streams and asserts:
     - out is truthy (template never dies / ok-constraint always satisfiable)
     - q and a are non-empty strings; s is a non-empty array of strings
     - no 'NaN' / 'undefined' / 'Infinity' / 'null' / 'object Object' anywhere
     - no stray '{' or '}' left in output (interpolation silently failed)
     - marks is an integer 1..6
     - no zero denominators in fraction answers (a/0, \frac{}{0}, <b>0</b>)
     - s.length >= 3 for every roll at d >= 2 (worked steps required)
   Then a COVERAGE report: per topic, family count and which levels are
   reachable (every topic must span 1, 2 and 3; 6..10 families each), topics
   must equal the 13 G7 content standards in structure.json (code/strand/node)
   when the harvest is present.  Exit 0 only on zero failures. */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));   // clients/math/tools/curriculum
const client = path.join(here, '..', '..');                  // clients/math
const proto = path.join(client, 'prototype');
const ROLLS = 25;
const BASE_SEED = 20261203;

const mod = async (rel) => import(pathToFileURL(path.join(proto, rel)).href);

async function main() {
  const { seedStream } = await mod('js/prng.js');
  const { BASE_H } = await mod('js/helpers.js');
  const { make } = await mod('js/templates.js');

  // Fake browser surface: the data files only touch window.CURRICULUMS; TEX()
  // reads window.renderMathInElement and stays falsy -> plain-HTML fr() output.
  globalThis.window = { CURRICULUMS: [] };

  const loadGrade = (file) => {
    const src = readFileSync(path.join(proto, file), 'utf8');
    new Function('window', src)(globalThis.window);   // same self-registration contract as <script>
  };
  loadGrade('curriculum-grade8.js');
  loadGrade('curriculum-grade7.js');

  const g7 = globalThis.window.CURRICULUMS.find((c) => c.grade === 7);
  const g8 = globalThis.window.CURRICULUMS.find((c) => c.grade === 8);
  const fails = [];
  const fail = (where, msg) => fails.push(where + ' :: ' + msg);

  if (!g7) { console.error('FATAL: curriculum-grade7.js did not register grade 7'); process.exit(1); }
  if (!g8) { console.error('FATAL: curriculum-grade8.js did not register grade 8'); process.exit(1); }

  const H7 = Object.assign({}, BASE_H, g7.helpers || {});

  /* ---------- structural checks on the registry itself ---------- */
  if (g7.code !== 'G7') fail('meta', 'code must be G7, got ' + g7.code);
  if (g7.band !== 'K9') fail('meta', 'band must be K9, got ' + g7.band);
  if (!Array.isArray(g7.topics) || g7.topics.length !== 13) fail('topics', 'expected 13 topics, got ' + (g7.topics || []).length);
  const ids = (g7.topics || []).map((t) => t.id);
  if (new Set(ids).size !== ids.length) fail('topics', 'duplicate topic ids');
  const topicSet = new Set(ids);
  for (let i = 0; i < g7.items.length; i++) {
    const it = g7.items[i];
    if (!topicSet.has(it.t)) fail('item' + i, 'unknown topic id ' + it.t);
    const lv = it.lv || 1, mx = it.mx || 3;
    if (!(lv >= 1 && lv <= 3 && mx >= lv && mx <= 3)) fail(it.t + '#' + i, 'bad lv/mx ' + lv + '/' + mx);
  }
  // provenance against the harvest when present
  const sj = path.join(client, 'references', 'curriculum-pdfs', 'structure.json');
  let skippedHarvest = true;
  if (readFileSync && require$exists(sj)) {
    skippedHarvest = false;
    const struct = JSON.parse(readFileSync(sj, 'utf8'));
    const content = struct.k_9.grades.G7.content;
    const byNode = new Map(content.map((c) => [String(c.site_node_id), c]));
    const usedCodes = new Set();
    for (const t of g7.topics) {
      if (!t.standards || t.standards.length !== 1) fail('topic ' + t.id, 'must cite exactly one content standard node');
      const c = byNode.get(String(t.standards[0]));
      if (!c) { fail('topic ' + t.id, 'node ' + t.standards[0] + ' not in harvest G7 content'); continue; }
      if (c.code !== t.code) fail('topic ' + t.id, 'code ' + t.code + ' != harvest ' + c.code);
      if (c.strand !== t.strand) fail('topic ' + t.id, 'strand mismatch vs harvest');
      if (usedCodes.has(t.code)) fail('topic ' + t.id, 'duplicate code ' + t.code + ' (one topic per standard)');
      usedCodes.add(t.code);
    }
    if (usedCodes.size !== content.length) fail('topics', usedCodes.size + ' codes covered of ' + content.length + ' standards');
  }

  /* ---------- per-item roll assertions ---------- */
  const badText = (s) => /NaN|undefined|Infinity|null|object Object/.test(s);
  const zeroDen = (s) => /-?\d+\s*\/\s*0(?![0-9])/.test(s) || /\\frac\{[^{}]*\}\{0\}/.test(s) || /<b>0<\/b>/.test(s);

  const levelsOf = (it) => {
    const lv = it.lv || 1, mx = it.mx || 3, out = [];
    for (let d = lv; d <= mx; d++) out.push(d);   // engine rule: family reachable iff lv <= d <= mx
    return out;
  };

  const report = [];
  for (const tid of ids) {
    const fams = g7.items.filter((it) => it.t === tid);
    const covered = new Set(fams.flatMap(levelsOf));
    report.push({ tid, fams: fams.length, covered: [1, 2, 3].filter((d) => covered.has(d)), marks: fams.reduce((x, it) => x + (it.marks || 2), 0) });
    if (fams.length < 6 || fams.length > 10) fail('topic ' + tid, fams.length + ' families, want 6..10');
    for (const d of [1, 2, 3]) if (!covered.has(d)) fail('topic ' + tid, 'difficulty level ' + d + ' unreachable by any family');
  }
  const total = g7.items.length;
  if (total < 85 || total > 120) fail('items', 'total families ' + total + ', want 85..120');

  let rolls = 0;
  g7.items.forEach((it, i) => {
    for (const d of levelsOf(it)) {
      for (let r = 0; r < ROLLS; r++) {
        seedStream(BASE_SEED + i * 1009 + d * 251 + r);
        const where = 'G7 ' + it.t + '#' + i + ' d=' + d + ' roll=' + r;
        let out;
        try { out = make(it, d, H7); } catch (err) { fail(where, 'make threw: ' + err.message); continue; }
        rolls++;
        if (!out) { fail(where, 'make returned null (template error or unsatisfiable ok)'); continue; }
        const { q, s, a, marks } = out;
        if (typeof q !== 'string' || !q.trim()) { fail(where, 'empty q'); continue; }
        if (typeof a !== 'string' || !a.trim()) fail(where, 'empty a');
        if (!Array.isArray(s) || !s.length || s.some((x) => typeof x !== 'string' || !x.trim())) fail(where, 'malformed s');
        const all = [q, a].concat(Array.isArray(s) ? s : []).join('\n');
        if (badText(all)) fail(where, 'NaN/undefined/Infinity/null in output: ' + all.slice(0, 120));
        if (/[{}]/.test(all)) fail(where, 'unbalanced braces (silently uninterpolated template): ' + all.slice(0, 120));
        if (zeroDen(all)) fail(where, 'zero denominator in fraction: ' + all.slice(0, 120));
        if (!Number.isInteger(marks) || marks < 1 || marks > 6) fail(where, 'marks out of range: ' + marks);
        if (d >= 2 && (!Array.isArray(s) || s.length < 3 || s.length > 6)) fail(where, 's.length=' + (s || []).length + ' at d>=2 (want 3..6)');
      }
    }
  });

  /* ---------- G8 regression smoke (no new breakage; keeps shared idioms honest) ---------- */
  const H8 = Object.assign({}, BASE_H, g8.helpers || {});
  g8.items.forEach((it, i) => {
    for (const d of levelsOf(it)) {
      for (let r = 0; r < 5; r++) {
        seedStream(BASE_SEED + 5000 + i * 101 + d * 11 + r);
        const where = 'G8 ' + it.t + '#' + i + ' d=' + d + ' roll=' + r;
        const out = make(it, d, H8);
        if (!out) { fail(where, 'make returned null'); continue; }
        const all = [out.q, out.a].concat(out.s || []).join('\n');
        if (badText(all)) fail(where, 'NaN/undefined/Infinity/null in output');
        if (!Number.isInteger(out.marks) || out.marks < 1 || out.marks > 6) fail(where, 'marks out of range');
      }
    }
  });

  /* ---------- summary ---------- */
  console.log('G7 validation: grade "' + g7.title + '", ' + g7.topics.length + ' topics, ' + total + ' families, ' + rolls + ' G7 rolls (' + ROLLS + '/family/level) + G8 smoke');
  console.log('\n topic     families  levels reachable');
  for (const r of report) {
    console.log(' ' + r.tid.padEnd(9) + String(r.fams).padStart(6) + '        ' + r.covered.map((d) => 'd' + d).join(' '));
  }
  /* TEX-mode sweep (goldfish F2): stub KaTeX globals so fr/pw/rt/mix/fm take their
     TeX branches — the shipped app renders that branch, validation must cover it. */
  globalThis.window.renderMathInElement = function () {};
  globalThis.window.katex = { renderToString: (s) => s };
  {
    let texRolls = 0; const texErrs = [];
    for (const it of g7.items) {
      for (let d = 1; d <= 3; d++) {
        if (d < (it.lv ?? 1) || d > (it.mx ?? 3)) continue;
        for (let r = 0; r < 25; r++) {
          seedStream('tex-' + r + '-' + d + '-' + it.t);
          const o = make(it, d, H7); texRolls++;
          if (!o || !o.q || !o.a) { texErrs.push(it.t + ' null'); continue; }
          const blob = o.q + ' ' + o.a + ' ' + (o.s || []).join(' ');
          if (/NaN|undefined|Infinity|\{\s*\}/.test(blob)) texErrs.push(it.t + ' dirty: ' + blob.slice(0, 60));
        }
      }
    }
    if (texErrs.length) { console.error('TEX-mode failures:', texErrs.slice(0, 12)); process.exit(1); }
    console.log('TEX-mode pass: ' + texRolls + ' KaTeX-branch rolls, clean');
  }

  if (skippedHarvest) console.log('\n(harvest structure.json not present — provenance cross-check skipped)');
  if (fails.length) {
    console.error('\nFAILURES (' + fails.length + '):');
    for (const f of fails.slice(0, 60)) console.error('  ' + f);
    if (fails.length > 60) console.error('  ...and ' + (fails.length - 60) + ' more');
    process.exit(1);
  }
  console.log('\nALL CHECKS PASSED');
}

/* small fs-exists shim kept explicit for ESM clarity */
function require$exists(p) {
  try { readFileSync(p); return true; } catch { return false; }
}

main().catch((e) => { console.error('FATAL', e); process.exit(1); });
