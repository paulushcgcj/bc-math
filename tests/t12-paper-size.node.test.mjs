/* T12 — <paper-size>: real-output control contract. Style injection, persistence,
   purity, controller integration (label + URL param), and print-media placement. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T12 component injects @page size in print media and owns both formats', async () => {
  const ce = await fetchText('js/components/paper-size.js');
  assert.match(ce, /@media print \{ @page \{ size: \$\{SIZE\[this\.value\]\}/, 'later @page merges over print.css default');
  assert.match(ce, /letter: 'Letter portrait', a4: 'A4 portrait'/);
  assert.match(ce, /letter: '19mm 18mm 20mm', a4: '19mm 15mm 20mm'/, 'A4 gutter fix: 180mm measure both formats (design invariant)');
  assert.match(ce, /size: \$\{SIZE\[this\.value\]\}; margin: \$\{MARGIN\[this\.value\]\}/, 'both declarations in one injected @page block');
  assert.match(ce, /localStorage\.setItem\(this\.#key/, 'user choice persists (device config class)');
  const setter = ce.match(/^ {2}set value\(v\).*$/m);
  assert.ok(setter && !setter[0].includes('setItem'), 'programmatic set never persists');
});

test('T12 lives inside the paper-options card, row present', async () => {
  const po = await fetchText('js/components/paper-options.js');
  assert.ok(po.includes('<paper-size storage-key="mw-paper">'), 'nested in the captured template');
  assert.ok(po.includes('Paper Size'), 'row label');
});

test('T12 controller: ladder, label sync, p= URL param', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /query\.get\('p'\) === null\) state\.paper = els\.paperSize\.value;/, 'storage below URL in precedence');
  assert.match(app, /p\.set\('p',String\(state\.paper\)\)/, 'deep-linkable');
  assert.match(app, /els\.paperSize\.addEventListener\('paper-change'/);
  assert.match(app, /PAPER_LABEL = \{ letter: .*a4: .*/, 'screen label texts defined');
});
