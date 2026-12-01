/* T1 — component contracts: the class-string / call-order contracts the print
   CSS (css/theme.css + css/print.css after AM-9) and the H5 KaTeX race fix depend on. Checked on the
   served TEXT (what Caddy delivers), not the DOM: these are source contracts. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchText } from './helpers.mjs';

test('T1 topic-section.js stamps children with the byte-exact D6 qa class string', async () => {
  const src = await fetchText('js/components/topic-section.js');
  assert.ok(
    src.includes(`qb.className = 'qa break-inside-avoid flex flex-col gap-space-sm';`),
    'topic-section must render children with class string exactly "qa break-inside-avoid flex flex-col gap-space-sm" (D6)',
  );
});

test('T1 app.js stamps the topic-section host with the byte-exact root class (D6)', async () => {
  const src = await fetchText('js/app.js');
  assert.ok(
    src.includes(`el.className = 'topic flex flex-col gap-space-md';`),
    `app.js must set root class 'topic flex flex-col gap-space-md' on every <topic-section>`,
  );
});

test('T1 app.js runs replaceChildren then renderMath within the same generate() function (H5)', async () => {
  const src = await fetchText('js/app.js');
  const start = src.indexOf('function generate()');
  assert.notEqual(start, -1, 'app.js must define function generate()');
  const next = src.indexOf('\nfunction ', start + 1);
  const body = src.slice(start, next === -1 ? src.length : next);
  const rc = body.indexOf('replaceChildren');
  const rm = body.indexOf('renderMath(');
  assert.ok(rc > -1, 'generate() must call replaceChildren on the output host');
  assert.ok(rm > -1, 'generate() must call renderMath in the same function (one shared KaTeX pass, same tick)');
  assert.ok(rc < rm, 'H5 contract: replaceChildren must come BEFORE renderMath (render the live tree, once)');
});

test('T1 question-block.js renders synchronously on .data set (H5 print-race contract)', async () => {
  const src = await fetchText('js/components/question-block.js');
  assert.ok(
    src.includes('set data(d) { this.__d = d; this.render(); }'),
    'question-block must hydrate synchronously in the .data setter (no async render before print)',
  );
  assert.ok(src.includes('class="sol flex flex-col gap-space-sm'), 'answer-key sol block keeps its D6 class prefix');
  assert.ok(
    src.includes('class="marks font-label-sm text-label-sm text-on-surface-variant shrink-0"'),
    'marks span keeps its byte-exact class string',
  );
});

test('T1 theme.css :where display rule covers both custom-element tags', async () => {
  const css = await fetchText('css/theme.css');   // AM-9: math.css split — display rules live in the theme layer
  const rules = css.split('\n').filter((l) => l.includes(':where('));
  assert.ok(rules.length > 0, 'css/theme.css must contain a :where(...) display rule');
  const target = rules.find((l) => l.includes('question-block') && l.includes('topic-section'));
  assert.ok(
    target && /display:\s*block/.test(target),
    'the :where rule must include BOTH question-block and topic-section with display: block',
  );
});

test('T1 WC-3b: topic-section grid is a real ordered list with li-wrapped questions', async () => {
  const ce = await fetchText('js/components/topic-section.js');
  assert.match(ce, /<ol class="qgrid list-none/, 'qgrid must be <ol> with list-none');
  assert.match(ce, /role="list"/, 'explicit list role (Safari strips implicit role when list-style is none)');
  assert.match(ce, /start="\$\{d\.questions\[0\]\.n\}"/, 'ol numbering starts at the section\'s first global question number');
  assert.match(ce, /li\.className = 'q-item break-inside-avoid'/, 'each question sits in an li that survives page breaks');
  assert.match(ce, /qb\.className = 'qa break-inside-avoid flex flex-col gap-space-sm'/, 'D6: qa class string untouched on the component host');
});
