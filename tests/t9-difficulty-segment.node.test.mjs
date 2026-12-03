/* T9 — <difficulty-segment> contract: D6 markup, self-persisting state, programmatic-set
   purity, precedence wiring, and the phantom-class regression. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

const BTN = 'diff-btn py-space-xs px-space-sm rounded-lg font-label-sm text-label-sm transition-colors text-center';

test('T9 component renders the three levels with byte-exact classes', async () => {
  const ce = await fetchText('js/components/difficulty-segment.js');
  assert.ok(ce.includes('`diff-btn py-space-xs px-space-sm rounded-lg font-label-sm text-label-sm transition-colors`') || ce.includes(`'${BTN}'`), 'BTN class byte-exact');
  for (const pair of ['[1, \'Standard\']', '[3, \'Challenge\']', '[0, \'Mixed\']']) assert.ok(ce.includes(pair), `level ${pair} present`);
});

test('T9 user click persists and bubbles; programmatic set does neither', async () => {
  const ce = await fetchText('js/components/difficulty-segment.js');
  const clickPath = ce.match(/closest\('\.diff-btn'\)[\s\S]*?\n\s{6}\}\);/);
  assert.ok(clickPath, 'click handler block found');
  assert.match(clickPath[0], /localStorage\.setItem\(this\.#key/, 'click persists');
  assert.match(clickPath[0], /dispatchEvent\(new CustomEvent\('change'/, 'click bubbles change');
  const setter = ce.match(/^ {2}set value\(v\) \{.*\}$/m);
  assert.ok(setter && !setter[0].includes('setItem'), 'setter must not persist');
  assert.ok(setter && !setter[0].includes('dispatchEvent'), 'setter must not fire change');
});

test('T9 controller precedence: URL beats component storage; wiring listens to change', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /if \(query\.get\('d'\) === null\) state\.difficulty = els\.diffSeg\.value;/);
  assert.match(app, /els\.diffSeg\.value = state\.difficulty;/);
  assert.match(app, /els\.diffSeg\.addEventListener\('change', \(e\) => \{ state\.difficulty = e\.detail\.value; syncChrome\(\); syncBadges\(null, null\); \}\)/, 'difficulty commit = state + chrome (challenge frame, spice C) + badges');
  assert.ok(!app.includes('paintDiff'), 'global paintDiff retired with the static block');
});

test('T9 page shell: component host replaces static segment; phantom class removed', async () => {
  const html = await fetchText('index.html');
  assert.match(html, /<difficulty-segment id="difficulty-group" class="grid grid-cols-3 gap-space-xs bg-surface-container-low p-space-xs rounded-lg" storage-key="mw-difficulty"><\/difficulty-segment>/);
  assert.ok(!html.includes('class="topic-btn'), 'no static topic-btn (phantom removed; runtime rows live in JS templates only)');
});
