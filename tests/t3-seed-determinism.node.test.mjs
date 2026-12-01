/* T3 — seed determinism: same seed ⇒ identical sheet; different seed ⇒
   different sheet (catches an RNG that silently fell back to Math.random). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { dumpDom, extractQuestions, loadFixture } from './helpers.mjs';

const URL_FR_RT = 's=123456&n=5&topics=8:fr,8:rt';

test('T3 the same seed yields a byte-identical extraction across two loads', () => {
  const a = extractQuestions(dumpDom(URL_FR_RT));
  const b = extractQuestions(dumpDom(URL_FR_RT));
  assert.ok(a.length > 0 && b.length > 0, 'both loads must produce content (extract throws otherwise)');
  assert.deepStrictEqual(b, a, 'seeded regeneration must be deterministic');
});

test('T3 a different seed yields a DIFFERENT sheet (regression: unseeded RNG)', () => {
  const other = extractQuestions(dumpDom('s=999999&n=5&topics=8:fr,8:rt'));
  const fixture = loadFixture('parity-seed123456-fr-rt.json');
  assert.equal(other.length, 10, 'seed 999999 must still produce 10 questions');
  assert.notDeepStrictEqual(
    other,
    fixture.questions,
    'changing the seed must change the generated questions — if identical, the seed stream is dead',
  );
});
