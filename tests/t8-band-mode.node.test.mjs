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

test('claim lands on #sheet ancestor via mapped els (S-1 registry completeness)', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /sheet: \$id\('sheet'\)/, "els registry must map the sheet host");
  assert.match(app, /els\.sheet\.dataset\.print = state\.answers \? 'key' : 'none'/);
});

test('mode rules are component-scoped, not global', async () => {
  const scoped = await fetchText('js/components/question-block.css.js');
  assert.match(scoped, /\[data-print="key"\] \.ws-meta \{ display: none !important; \}/);
  const global = await fetchText('math.css');
  const printIdx = global.indexOf('@media print');
  const screenSide = global.slice(0, printIdx).match(/\.ws-meta\s*\{/);
  assert.ok(!screenSide, 'math.css must not carry screen-side .ws-meta rules — components own their modes');
});
