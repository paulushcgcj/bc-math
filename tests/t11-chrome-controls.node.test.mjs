/* T11 — control batch 3: <app-bar>, <paper-options>, <sheet-actions>.
   Source contracts (browser-free) pinning the landmark-wrapper pattern, the
   user-vs-programmatic path rule, and the controller's regen policies. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T11 app-bar renders the full <header> landmark inside the host (wrapper pattern)', async () => {
  const ce = await fetchText('js/components/app-bar.js');
  assert.match(ce, /innerHTML = `<header class="no-print fixed top-0 w-full z-50 bg-surface\/90 border-b border-outline-variant">/, 'inner <header> keeps .no-print (print hook) and fixed positioning');
  assert.match(ce, /tab-btn\[data-key|dataset\.key === \(this\.__mode/, 'tab paint derives from .mode');
  assert.match(ce, /dispatchEvent\(new CustomEvent\('mode-change'/, 'user tab click bubbles mode-change');
  assert.match(ce, /print-request/, 'print-top forwards print-request');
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
  assert.match(app, /els\.appBar\.addEventListener\('mode-change', \(e\) => \{ state\.answers = e\.detail\.mode === 'key'; syncChrome\(\); generate\(\); \}\)/);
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
