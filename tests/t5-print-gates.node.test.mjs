/* T5 — print gates: page counts of the real PDF output and the "paper stays
   light even under --force-dark-mode" guarantee (parents print in dark mode). */
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { makeTempDir, cleanDir, printToPdf, pdfPages, firstPageMeanLuminance } from './helpers.mjs';

const scratch = makeTempDir('math-t5-');
after(() => cleanDir(scratch));

test('T5 full-curriculum sheet (s=123456 n=5, all topics) prints exactly 29 pages', () => {
  const pdf = printToPdf('s=123456&n=5', path.join(scratch, 'all-topics.pdf'));
  assert.equal(pdfPages(pdf), 29);
});

test('T5 two-topic sheet (s=123456 n=5 topics=fr,rt) prints exactly 4 pages (one page per topic break)', () => {
  const pdf = printToPdf('s=123456&n=5&topics=8:fr,8:rt', path.join(scratch, 'two-topics.pdf'));
  assert.equal(pdfPages(pdf), 4);
});

test('T5 forced dark mode keeps printed paper light (first-page mean luminance >= 240)', () => {
  const pdf = printToPdf(
    's=123456&n=5&topics=8:fr,8:rt',
    path.join(scratch, 'two-topics-dark.pdf'),
    ['--force-dark-mode'],
  );
  const mean = firstPageMeanLuminance(pdf, scratch);
  assert.ok(mean >= 240, `paper must stay light under --force-dark-mode, mean byte was ${mean.toFixed(1)}`);
});
