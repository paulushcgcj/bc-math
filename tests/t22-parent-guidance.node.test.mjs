/* T22 — marks toggletip + Parent Guide page (owner request 2026-12-03):
   semantics made discoverable on screen AND on paper. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T22 marks toggletip: proper pattern, not a title= gimmick', async () => {
  const html = await fetchText('index.html');
  assert.match(html, /id="marks-help-btn"[^>]*aria-expanded="false"[^>]*aria-describedby="marks-help-tip"/);
  assert.match(html, /id="marks-help-tip" role="tooltip" class="hidden/);
  assert.ok(html.includes('[2 marks]'), 'tip explains the actual shipped notation');
  const app = await fetchText('js/app.js');
  assert.ok(app.includes("e.key === 'Escape'") && app.includes('composedPath'), 'Esc + click-away close, dispatch-safe');
});

test('T22 guide page: component owns prose, prints LAST, break-before page', async () => {
  const ce = await fetchText('js/components/guide-sheet.js');
  assert.ok(ce.includes('Parent Guide') && ce.includes('Grading without tears') && ce.includes('Printing the same sheet again'), 'sections present incl. the seed how-to');
  assert.ok(!ce.includes('loadCatalogs'), 'static prose, no data coupling');
  const css = await fetchText('css/components/guide-sheet.css');
  assert.match(css, /@media print \{[\s\S]*?\.guide-sheet \{ columns: 2;[^}]*break-before: page/);
  assert.match(css, /#out \.gv-body \{ font-size: 10pt !important; line-height: 1\.45 !important; color: #111 !important/, 'print ink + measure beat #out p drift (S1 lesson)');
  const a = await fetchText('js/app.js');
  assert.match(a, /sections\.push\(gs\)/, 'guide appended AFTER topics (last page)');
});

test('T22 options plumbing: fifth row, g= param, mw-guide ladder + persistence', async () => {
  const po = await fetchText('js/components/paper-options.js');
  assert.ok(po.includes('id="opt-guide"') && po.includes('Add Parent Guide Page'));
  assert.ok((po.match(/<label class="flex items-center justify-between/g) || []).length === 5, 'five uniform label rows');
  const a = await fetchText('js/app.js');
  assert.match(a, /guide: query\.get\('g'\) === null \? null : query\.get\('g'\) === '1'/, 'URL-first tri-state');
  assert.match(a, /localStorage\.getItem\('mw-guide'\) === '1'/, 'storage below URL');
  assert.match(a, /localStorage\.setItem\('mw-guide'/, 'persisted on user toggle');
  assert.match(a, /p\.set\('g',state\.guide\?'1':'0'\)/, 'deep-linkable');
  assert.match(a, /if \(guideChanged\) \{ syncChrome\(\); generate\(\); \}/, 'content change regenerates');
});
