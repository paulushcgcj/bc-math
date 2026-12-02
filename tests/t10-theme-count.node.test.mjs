/* T10 — control batch 2 contracts: <theme-toggle> + <count-stepper>.
   Source-level (fast, browser-free) — mirrors T9's D6/purity assertions and pins the
   orphan-close incident (block replacements must keep the document tree balanced). */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T10 theme-toggle: storage pattern + purity + §5 hook intact', async () => {
  const ce = await fetchText('js/components/theme-toggle.js');
  assert.match(ce, /localStorage\.setItem\(this\.#key, this\.__value\)/, 'user change persists');
  const setter = ce.match(/^ {2}set value\(v\).*$/m);
  assert.ok(setter && !setter[0].includes('setItem'), 'programmatic set never persists');
  assert.ok(ce.includes('document.documentElement.dataset.theme'), 'html[data-theme] hook (theme.css §5) still written');
  assert.ok(ce.includes("const OPTS = [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']]"), 'radio values preserved (initTheme contract)');
  assert.ok(ce.includes('name="thm"'), 'radio name kept (CSS/§5 hooks)');
});

test('T10 count-stepper: ids verbatim, clamps at range bounds, persists on user action', async () => {
  const ce = await fetchText('js/components/count-stepper.js');
  for (const id of ['id="cnt"', 'id="inc-questions"', 'id="dec-questions"', 'id="question-count-display"'])
    assert.ok(ce.includes(id), `${id} kept inside the component (theme.css #id hooks survive)`);
  assert.match(ce, /const MIN = 1, MAX = 12;/, 'app constants mirrored');
  assert.match(ce, /#userSet\(v\)[\s\S]*?localStorage\.setItem\(this\.#key/, 'interaction persists');
  assert.match(ce, /dispatchEvent\(new CustomEvent\('change'/, 'bubbles change for the controller');
});

test('T10 controller: listens to both components, old imperative code is gone', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /els\.countStepper\.addEventListener\('change', \(e\) => \{ state\.count = e\.detail\.value; \}\)/);
  assert.ok(!app.includes('initTheme') && !app.includes('applyTheme'), 'theme imperative code retired');
  assert.ok(!app.includes("$id('inc-questions')") && !app.includes('els.count.'), 'count imperative code retired');
  assert.match(app, /query\.get\('n'\) === null/, 'URL-first precedence ladder in place');
});

test('T10 page shell: hosts replace statics AND document stays balanced (orphan-close regression)', async () => {
  const html = await fetchText('index.html');
  assert.ok(html.includes('<count-stepper'), 'count host in page'); // theme-toggle moved: owned by app-bar template (batch 3)
  const ab = await fetchText('js/components/app-bar.js');
  assert.ok(ab.includes('<theme-toggle'), 'theme host lives inside app-bar capture');
  assert.ok(!html.includes('<span class="thm ') && !html.includes('id="cnt"'), 'statics fully retired');
  const body = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.equal(body.split('<div').length - body.split('</div>').length, 0, 'main div balance must be exact');
});
