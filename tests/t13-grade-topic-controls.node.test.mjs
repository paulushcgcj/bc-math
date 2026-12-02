/* T13 — grade-rails + topic-multiselect: last control batch. Presentation/data split,
   D6 templates, event contracts, one-way flow, AM-1 policies, pixel transparency. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T13 grade-rails: single <select> of registered grades; dead label ref healed', async () => {
  const ce = await fetchText('js/components/grade-rails.js');
  assert.ok(ce.includes('for="grade-select"') && ce.includes('id="grade-select"'), 'label ↔ select association (was a dead ref for months)');
  assert.match(ce, /<option value="\$\{esc\(g\)\}"[^>]*>\$\{esc\(label \+ empty\)\}/, 'options from registry, escaped, coverage-honest label');
  assert.ok(!ce.includes('name="grd"'), 'checkbox chips retired per PLAN 17.6');
  assert.ok(ce.includes('id="file"') && ce.includes('id="load-data-btn"'), 'file picker glue intact');
});

test('T13 topic-multiselect: rows payload, not catalog knowledge', async () => {
  const ce = await fetchText('js/components/topic-multiselect.js');
  assert.ok(!ce.includes('loadCatalogs') && !ce.includes('catalog.js'), 'no catalog imports — rows come from the controller');
  assert.ok(ce.includes('data-key="${esc(r.key)}"'), 'row data-key from payload');
  assert.ok(ce.includes('check_circle') && ce.includes('variants'), 'both row templates captured byte-exact');
  assert.ok(ce.includes('No topics — load a curriculum file.'), 'empty state intact');
  assert.match(ce, /b\.dataset\.key !== undefined/, 'undefined-key footgun guard on toggle events');
});

test('T13 controller: one-way flow, grade filter reshapes rows, no regen on rail toggles', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /grade-change[\s\S]*?new Set\(\[e\.detail\.grade\]\)[\s\S]*?refreshTopics\(\);   \/\/ NO sheet regen \(AM-1\)/);
  assert.match(app, /topic-toggle', \(e\) => \{[\s\S]*?refreshTopics\(\);/, 'topic click repaints rows only');
  assert.match(app, /mode === 'all'\) topicRows\(\)\.forEach/, 'All = current rows, not DOM scan');
  assert.ok(!app.includes('renderGradeChips') && !app.includes('renderTopicList'), 'imperative renderers retired');
  assert.match(app, /get gradeRails\(\) \{ return document\.querySelector\('grade-rails'\)/, 'els getter-bus exposes the host (S6)');
});

test('T13 §17.4 topic list is a dropdown: trigger, collapsed panel, live summary, close paths', async () => {
  const ce = await fetchText('js/components/topic-multiselect.js');
  assert.match(ce, /id="tp-trigger"[^>]*aria-expanded="false" aria-controls="tps"/, 'trigger starts collapsed, wired to panel');
  assert.match(ce, /class="tp-panel flex flex-col gap-space-xs hidden" id="tps"/, 'panel hidden by default');
  assert.match(ce, /of .*? rs\.length .*? topics selected|sel \+ ' of ' \+ rs\.length \+ ' topics selected'/, 'summary counts selections');
  assert.match(ce, /Escape/, 'Esc closes');
  assert.match(ce, /document\.addEventListener\('click'/, 'outside click closes');
  const css = await fetchText('css/components/topic-multiselect.css');
  assert.match(css, /max-height: 280px/, 'panel scroll region');
  const html = await fetchText('index.html');
  assert.ok(html.indexOf('topic-multiselect.css') > html.indexOf('sheet-band.css'), 'per-component CSS links last');
});
