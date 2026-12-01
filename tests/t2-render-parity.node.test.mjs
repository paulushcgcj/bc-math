/* T2 — render parity: the live seeded sheet must match the committed fixture
   exactly, extracted through the tag-agnostic class-based pipeline. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { dumpDom, extractQuestions, loadFixture } from './helpers.mjs';

test('T2 seed=123456 n=5 topics=fr,rt matches the committed parity fixture', () => {
  const html = dumpDom('s=123456&n=5&topics=8:fr,8:rt');
  const got = extractQuestions(html); // throws on zero blocks / missing fields — no vacuous pass
  const fixture = loadFixture('parity-seed123456-fr-rt.json');
  assert.equal(got.length, 10, 'expected exactly 10 questions (5 per topic × 2 topics)');
  assert.equal(fixture.count, 10, 'fixture itself claims 10 questions');
  assert.deepStrictEqual(got, fixture.questions);
});
