/* T15 — accessibility contracts (A11y pass, 2026-12-01). Source-level; every rule
   here answers a screen-reader question, not a checkbox. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T15 skip link present, targeted, focusable destination', async () => {
  const html = await fetchText('index.html');
  assert.match(html, /<a class="skip-link" href="#sheet">Skip to sheet<\/a>/);
  assert.match(html, /<practice-sheet id="sheet" tabindex="-1"/, 'host is a valid focus target');
  const css = await fetchText('css/theme.css');
  assert.match(css, /\.skip-link \{[\s\S]*?left: -9999px/, 'offscreen until focused');
  assert.match(css, /\.skip-link:focus \{/);
});

test('T15 decorative icon ligatures never speak (aria-hidden everywhere)', async () => {
  for (const f of ['index.html', 'js/components/app-bar.js', 'js/components/grade-rails.js',
    'js/components/sheet-actions.js', 'js/components/topic-multiselect.js', 'js/components/practice-sheet.js']) {
    const s = await fetchText(f);
    const bare = (s.match(/<span\s+class="material-symbols-outlined/g) || []).length;
    assert.equal(bare, 0, `${f}: unhidden icon spans would read "print"/"refresh"/"upload_file" aloud`);
  }
});

test('T15 grades: native select association + live hint (PLAN 17.6 supersedes group scaffolding)', async () => {
  const ce = await fetchText('js/components/grade-rails.js');
  assert.ok(ce.includes('for="grade-select"') && ce.includes('id="grade-select"'), 'label points at the real control');
  assert.match(ce, /id="grade-hint" aria-live="polite"/, 'file loads announce via live region');
  assert.ok(!ce.includes('grade-group-label'), 'ARIA group scaffolding gone — native select needs none');
});

test('T15 paper-size group semantics + the pre-existing accessible names all survive', async () => {
  const ps = await fetchText('js/components/paper-size.js');
  assert.ok(ps.includes(`setAttribute('role', 'group')`) && ps.includes("'Paper size'"));
  const d = await fetchText('js/components/difficulty-segment.js');
  assert.ok(d.includes("'Difficulty level'"));
  const cs = await fetchText('js/components/count-stepper.js');
  assert.ok(cs.includes('aria-label="Questions per topic"'), 'range keeps its name');
  const t = await fetchText('js/components/theme-toggle.js');
  assert.ok(t.includes('name="thm"'), 'native radios keep radiogroup semantics from host');
});
