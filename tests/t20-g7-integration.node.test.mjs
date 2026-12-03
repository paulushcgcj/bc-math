/* T20 — Grade 7 library integration (decision C pilot): registry shows both grades,
   defaults are grade-scoped, topics imply grades, G7 corpus gates. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText, dumpDom, printToPdf, pdfPages, makeTempDir } from './helpers.mjs';

test('T20 both curricula load; registry order = G7, G8; default sheet is G7 (13 sections)', async () => {
  const html = await fetchText('index.html');
  assert.ok(html.includes('curriculum-grade7.js') && html.includes('curriculum-grade8.js'), 'both scripts registered');
  const dom = await dumpDom('s=123456&n=3');
  const opts = [...dom.matchAll(/<option value="(\d+)"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(opts)], ['7', '8'], 'grade select lists registered grades in order');
  const secs = (dom.match(/<topic-section/g) || []).length;
  assert.equal(secs, 13, 'default = G7 scope (13 topics)');
  assert.ok(!/LS-G8/.test(dom), 'no G8 refs on the G7 default sheet');
  assert.ok(dom.includes('LS-G7'), 'G7 provenance codes render');
});

test('T20 topics imply grades: pinned 8:fr renders G8 section; mixed link renders both', async () => {
  const g8 = await dumpDom('s=9&n=2&topics=8:fr');
  assert.ok((g8.match(/<topic-section/g) || []).length === 1, 'single G8 topic via URL');
  assert.ok(g8.includes('LS-G8-CF-01') && !g8.includes('LS-G7'), 'grade scoping derived from topics');
  const mix = await dumpDom('s=9&n=2&topics=7:fin,8:st');
  const secs = (mix.match(/<topic-section/g) || []).length;
  assert.equal(secs, 2, 'cross-grade deep link survives (2 sections)');
  assert.ok(mix.includes('LS-G7-DP-02') && mix.includes('LS-G8-DP-01'), 'both provenances present');
});

test('T20 G7 full corpus prints a stable page count', () => {
  const dir = makeTempDir('t20-');
  const p = `${dir}/g7.pdf`;
  printToPdf('s=123456&n=5', p);          // default grade G7, all 13 topics
  const pages = pdfPages(p);
  assert.equal(pages, 26, 'G7 all-topics n=5 measured 26pp (baseline of the pilot grade)');
});
