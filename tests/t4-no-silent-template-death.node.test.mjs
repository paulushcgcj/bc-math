/* T4 — no silent template death: the fl topic (the previously-broken one —
   its best-buy sort consumed the global RNG) must still generate, and the
   console must be free of templates.js "Bad template" errors. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { runChrome, url, extractQuestions } from './helpers.mjs';

test('T4 topics=8:fl s=5 n=2 produces 2 Juice best-buy questions with zero "Bad template" console errors', () => {
  const r = runChrome([
    '--enable-logging=stderr',
    '--virtual-time-budget=30000',
    '--dump-dom',
    url('s=5&n=2&topics=8:fl'),
  ]);
  const got = extractQuestions(r.stdout); // throws if the topic died silently (zero blocks)
  assert.equal(got.length, 2, 'fl topic must render exactly 2 questions');
  for (const q of got) {
    assert.match(q.text, /Juice/, `every fl best-buy question mentions Juice; got: "${q.text}"`);
  }
  assert.ok(
    !String(r.stderr).includes('Bad template'),
    `templates.js logged a dead template — stderr tail: ${String(r.stderr).split('\n').slice(-10).join('\n')}`,
  );
});
