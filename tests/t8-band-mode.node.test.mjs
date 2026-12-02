/* T8 — band mode-ownership contract (owner doctrine 2026-12-01):
   name/date/score row is PRINT-only; answer-key view suppresses it on paper;
   mechanism must live in the component's own stylesheet, not global math.css. */
import test from 'node:test';
import assert from 'node:assert';
import { printToPdf, pdfText, fetchText, makeTempDir, BASE } from './helpers.mjs';

test('student print carries the band', () => {
  const p = `${makeTempDir('t8a')}/s.pdf`;
  printToPdf('s=123456&n=3&topics=8:fr', p);
  assert.match(pdfText(p), /Name:/);
});

test('answer-key print suppresses the band but keeps worked answers', () => {
  const p = `${makeTempDir('t8b')}/k.pdf`;
  printToPdf('s=123456&n=3&topics=8:fr&a=1', p);
  const text = pdfText(p);
  assert.doesNotMatch(text, /Name:/, 'key mode must not print the name/date band');
  assert.ok((text.match(/answer/gi) || []).length >= 3, 'key must render worked answers');
});

test('claim lands on the practice-sheet host via the MODE property (WC-3a)', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /get sheet\(\) \{ return \$id\('sheet'\)/, 'S6 getter bus must expose the sheet host');
  assert.match(app, /els\.sheet\.mode = state\.answers \? 'key' : 'student'/, 'controller speaks to the component through .mode, not raw dataset');
  const ce = await fetchText('js/components/practice-sheet.js');
  assert.match(ce, /set mode\(m\) \{[\s\S]*setAttribute\('data-print', m === 'key' \? 'key' : 'none'\)/, 'the data-print claim is written INSIDE the component');
});

test('mode rules are component-scoped, not global', async () => {
  const scoped = await fetchText('css/components/sheet-band.css');
  assert.match(scoped, /\[data-print="key"\] \.ws-meta \{ display: none !important; \}/);
  const html = await fetchText('index.html');
  assert.ok(html.indexOf('sheet-band.css') > html.indexOf('css/print.css'), 'sheet-band must link AFTER print.css to out-rank its legacy hide rule');
  const global = await fetchText('css/theme.css');
  assert.ok(!/\.ws-meta\s*\{[^}]*display:\s*none/.test(global), 'theme layer must not carry band display rules — components own their modes');
  const linked = await fetchText('index.html');
  assert.ok(linked.indexOf('tailwind.css') < linked.indexOf('css/theme.css'), 'AM-9 link order: compiled utilities before the theme layer');
});
