/* T11 — control batch 3: <app-bar>, <paper-options>, <sheet-actions>.
   Source contracts (browser-free) pinning the landmark-wrapper pattern, the
   user-vs-programmatic path rule, and the controller's regen policies. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T11 app-bar: header landmark = brand + theme ONLY (PLAN §17.5 deletion locked)', async () => {
  const ce = await fetchText('js/components/app-bar.js');
  assert.match(ce, /innerHTML = `<header class="no-print fixed top-0 w-full z-50 bg-surface\/90 border-b border-outline-variant">/, 'inner <header> keeps .no-print (print hook) and fixed positioning');
  assert.ok(!ce.includes('tab-btn'), 'Student/Answer-Key tabs removed (paper-options owns the key toggle)');
  assert.ok(!ce.includes('print-top'), 'header print removed (sheet-actions is the only print control)');
  assert.ok(!ce.includes('mode-change'), 'app-bar emits nothing anymore');
  assert.ok(ce.includes('<theme-toggle'), 'theme control still placed by the header');
});

test('T11 paper-options: user path ADOPTS DOM state; programmatic path paints (the clobber bug)', async () => {
  const ce = await fetchText('js/components/paper-options.js');
  const userBlock = ce.match(/addEventListener\('change'[\s\S]*?options-change'/);
  assert.ok(userBlock, 'change listener present');
  assert.match(userBlock[0], /querySelector\('#opt-grid'\)\.checked/, 'reads live checkbox state');
  assert.ok(!userBlock[0].includes('#sync()'), 'user path must NOT repaint from fields (clobber guard — regression: ate every toggle)');
  assert.match(ce, /innerHTML = `<section class="bg-surface-container-lowest/, 'card <section> wrapper rendered');
});

test('T11 controller: regen policies per option, and tab-switch regenerates', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /if \(gridChanged\) generate\(\);[\s\S]*?answersChanged[\s\S]*?syncChrome\(\); generate\(\);/, 'grid=regen, answers=chrome+regen, header=chrome-only');
  assert.ok(!app.includes('mode-change'), 'tab-switch regen path deleted with the tabs');
  assert.ok(!app.includes('print-top') && !app.includes("els.appBar"), 'no header print wiring, no appBar bus ref');
  assert.match(app, /els\.sheetActions\.addEventListener\('generate-request'/);
  assert.ok(!app.includes('els.tabs') && !app.includes('els.optGrid') && !app.includes('els.printTop'), 'bus refs retired');
});

test('T11 page shell: statics retired, hosts present, balance intact', async () => {
  const html = await fetchText('index.html');
  for (const id of ['id="generate-btn"', 'id="opt-grid"', 'data-key="key"', '<header']) assert.ok(!html.includes(id), `${id} must live in components now`);
  for (const host of ['<app-bar>', '<paper-options>', '<sheet-actions>']) assert.ok(html.includes(host), `${host} present`);
  const body = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.equal(body.split('<div').length - body.split('</div>').length, 0);
});
