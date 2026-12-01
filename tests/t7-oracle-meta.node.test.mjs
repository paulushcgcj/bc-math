/* T7 — oracle/meta: in answer-key mode every question carries exactly one
   solution block, and the extractor's block boundaries never swallow the
   per-topic footer ("Aligned with the British Columbia…" / "Sheet #…"). */
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  dumpDom,
  extractQuestions,
  countSolBlocks,
  countTopicFootBlocks,
} from './helpers.mjs';

test('T7 answer-key mode: one sol block per question, footers excluded from extraction', () => {
  const html = dumpDom('s=5&n=2&topics=8:fr,8:rt&a=1');
  const got = extractQuestions(html);
  const sols = countSolBlocks(html);
  const feet = countTopicFootBlocks(html);

  assert.equal(got.length, 4, '2 topics × n=2 → 4 questions');
  assert.ok(feet > 0, 'fixture page must actually contain topic-foot blocks (non-vacuous regression)');
  assert.equal(sols, got.length, 'every question must ship a class="sol…" answer block in a=1 mode');
  assert.deepEqual(got.map((q) => q.n), [1, 2, 3, 4], 'question numbers must be continuous across topics');

  for (const q of got) {
    assert.ok(
      !q.text.includes('Aligned with the British Columbia'),
      `block-boundary regression: footer text leaked into question ${q.n}: "${q.text}"`,
    );
    assert.ok(!q.text.includes('Sheet #'), `footer "Sheet #" leaked into question ${q.n}: "${q.text}"`);
  }
});
