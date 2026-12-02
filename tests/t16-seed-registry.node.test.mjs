/* T16 — seed identity control + registry view (PLAN §17.1/2/7). */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText, dumpDom } from './helpers.mjs';

test('T16 seed-input: URL-only identity, no storage, loud revert, explicit regen', async () => {
  const ce = await fetchText('js/components/seed-input.js');
  assert.ok(!/setItem|getItem/.test(ce), 'seed is content identity — no storage APIs; URL owns it');
  assert.match(ce, /seed-change.*bubbles: true/s);
  assert.match(ce, /if \(v === null\) \{ inp\.value = this\.__committed/, 'invalid input reverts to last good value (behavior regex, not comment)');
  const html = await fetchText('index.html');
  assert.ok(html.includes('<sheet-actions>'), 'seed lives inside sheet-actions capture (placement)');
  const sa = await fetchText('js/components/sheet-actions.js');
  assert.ok(sa.includes('<seed-input>'), 'nested-component precedent (3rd instance)');
  const app = await fetchText('js/app.js');
  assert.match(app, /addEventListener\('seed-change', \(e\) => \{ state\.seed = \+e\.detail\.value; generate\(\); \}\)/, 'typed seed = explicit apply (AM-1 exception class)');
  assert.match(app, /els\.seedInput\.value = state\.seed; generate\(\)/, 'Generate re-roll syncs the field');
});

test('T16 app imports registry (goldfish M1: call-site regex passed on a dead boot)', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /import \{[^}]*registry[^}]*\} from '\.\/catalog\.js'/, 'registry must be IMPORTED, not just called');
  assert.match(app, /import \{ rollSeed \} from '\.\/components\/seed-input\.js'/, 'single roll rule shared (S1)');
  assert.ok(!/% 1000000/.test(app), 'no stray modulo bases — one rollSeed everywhere');
});

test('T16 registry(): the app knows its grades, topics, and template coverage', async () => {
  const cat = await fetchText('js/catalog.js');
  assert.match(cat, /export function registry\(\)/);
  assert.match(cat, /templateCount: \(cat\.items \|\| \[\]\)\.length/);
  assert.match(cat, /code: cat\.code \|\| .*G' \+ cat\.grade/, 'secondary-proof codes (G8 today, CALC12 tomorrow)');
  const app = await fetchText('js/app.js');
  assert.match(app, /const reg = registry\(\)/, 'paintGrades reads the registry');
  assert.match(app, /registered · .*with questions/, 'chip speaks coverage honestly');
  const gr = await fetchText('js/components/grade-rails.js');
  assert.ok(gr.includes('no questions yet'), 'empty-template grades marked, not hidden');
});

test('T16 runtime: seed paints from URL and the select carries registry labels', async () => {
  const html = await dumpDom('s=31337&n=1&topics=8:fr');
  assert.ok(html.includes('<topic-section'), 'boot alive (M1 regression net)');
  assert.match(html, /id="seed-value"[^>]*value="31337"|value="31337"[^>]*id="seed-value"/, 'field shows the URL seed (attr-mirrored)');
  assert.ok(html.includes('Grade 8'), 'select option from registry label');
  const weird = await dumpDom('s=99999999999&n=1');
  assert.ok(weird.includes('<topic-section'), 'out-of-shape ?s= still boots (rolled to valid)');
});
