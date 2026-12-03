/* T22 — marks toggletip + Parent Guide page (owner request 2026-12-03):
   semantics made discoverable on screen AND on paper. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText, dumpDomWithClicks } from './helpers.mjs';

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
  assert.match(css, /#out \.gv-body \{ font-size: 10pt !important; line-height: 1\.5 !important; color: #111 !important; text-align: justify/, 'print ink + measure beat #out p drift (S1 lesson)');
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
  assert.match(a, /answersChanged \|\| reviewChanged \|\| guideChanged\) \{ syncChrome\(\); generate\(\); \}/, 'content changes (answers/review/guide) regenerate');
});

test('T22 print commits pending rail settings (owner feedback 1)', async () => {
  const a = await fetchText('js/app.js');
  assert.match(a, /const doPrint = \(\) => \{ generate\(\); window\.print\(\); \}/, 'generate is UNCONDITIONAL before print — no stale sheets');
  assert.ok(!a.includes('if (!els.out.children.length) generate()'), 'old empty-only path is gone');
});

test('T22 RUNTIME: every paper-options toggle actually toggles (TDZ-incident net)', async () => {
  const script = `addEventListener('load', () => setTimeout(() => {
    const o = {};
    document.getElementById('opt-answers').click();
    o.sol = document.querySelectorAll('.sol').length;
    o.key = document.body.classList.contains('key');
    document.getElementById('opt-review').click();
    o.rv = !!document.querySelector('review-sheet');
    document.getElementById('opt-guide').click();
    const c = document.getElementById('out').children;
    o.gvLast = c.length > 0 && c[c.length - 1].tagName.toLowerCase() === 'guide-sheet';
    const q = new URLSearchParams(location.search);
    o.url = [q.get('a'), q.get('r'), q.get('g')].join(',');
    const pre = document.createElement('pre'); pre.textContent = 'ZZCLK::' + JSON.stringify(o); document.body.appendChild(pre);
  }, 1400));`;
  const dom = dumpDomWithClicks('s=123456&n=2&topics=8:fr', script);
  const m = dom.match(/ZZCLK::(\{[^<]*\})/);
  assert.ok(m, 'click probe did not run (handler threw? check console)');
  const o = JSON.parse(m[1]);
  assert.ok(o.sol >= 1 && o.key, 'answers click -> body.key + worked solutions rendered');
  assert.ok(o.rv, 'review click -> review-sheet rendered');
  assert.ok(o.gvLast, 'guide click -> guide-sheet is the LAST sheet child');
  assert.equal(o.url, '1,1,1', 'URL reflects all three commits');
});

test('T22 print typography breathes (owner feedback 2): block rhythm + justified prose + gutter', async () => {
  const css = await fetchText('css/components/review-sheet.css');
  assert.match(css, /column-gap: 11mm/, 'wider gutter');
  assert.match(css, /\.rv-block \{ break-inside: avoid; margin-bottom: 4\.5mm; \}/, 'blocks separated (preflight had zeroed every margin)');
  assert.match(css, /text-align: justify; hyphens: auto;/, 'even measure — the cramped-left raggedness is gone');
  assert.match(css, /\.rv-example \{ border-left: 1\.5pt solid #999/, 'worked example gets a side rule, visually distinct from prose');
  const g = await fetchText('css/components/guide-sheet.css');
  assert.ok(g.includes('margin-bottom: 3.5mm') && g.includes('hyphens: auto'), 'guide rhythm matches review voice');
});
