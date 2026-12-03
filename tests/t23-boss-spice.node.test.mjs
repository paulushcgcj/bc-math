/* T23 — owner spice batch (A stars, C challenge frame, D scoreboard). */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText, dumpDom } from './helpers.mjs';

test('T23 stars are honest and mixed-only in the data contract', async () => {
  const a = await fetchText('js/app.js');
  assert.match(a, /tier: state\.difficulty === 0 \? d : 0/, 'tier shipped ONLY in mixed mode');
  const qb = await fetchText('js/components/question-block.js');
  assert.ok(qb.includes('Boss question, three stars') && qb.includes('Spicy question, two stars'), 'aria-labelled star tiers');
  assert.ok(qb.includes('d.tier >= 3') && qb.includes('d.tier === 2'), '3-star and 2-star branches (d=1 stays plain)');
});

test('T23 challenge chrome is live-on-selection (syncChrome), scoreboard is per-generate (data)', async () => {
  const a = await fetchText('js/app.js');
  assert.match(a, /els\.diffSeg\.addEventListener\('change', \(e\) => \{ state\.difficulty = e\.detail\.value; syncChrome\(\); syncBadges\(null, null\); \}\)/);
  assert.ok(a.includes("if (els.sheet) els.sheet.challenge = state.difficulty === 3;"), 'banner via syncChrome');
  assert.ok(a.includes("els.sheet.setBossBoard(state.difficulty === 0 ? bosses : 0)"), 'board counts real rolls');
  assert.ok(/if \(d === 3\) bosses\+\+/.test(a), 'boss tally at the source of truth');
  const ps = await fetchText('js/components/practice-sheet.js');
  assert.ok(ps.includes('#ensureExtras'), 'statics-first host still gains banner/board (the short-circuit bug)');
});

test('T23 runtime: mixed shows stars + board; challenge shows banner, no stars', async () => {
  const mix = await dumpDom('s=64039&n=5&d=0&topics=8:sq,8:fr');
  assert.ok((mix.match(/class="stars"/g) || []).length >= 3, 'stars present in mixed');
  assert.match(mix, /Bosses on this sheet: (\d+)/);
  const chal = await dumpDom('s=64039&n=2&d=3&topics=8:sq');
  assert.ok(!chal.includes('class="stars"'), 'no stars in challenge-only (the sheet itself is the badge)');
  const tag = (chal.match(/<div[^>]*id="chal-banner"[^>]*>/) || [''])[0];
  assert.ok(tag, 'banner element exists');
  assert.ok(!tag.includes('hidden'), 'banner VISIBLE in challenge (no hidden attr on its tag)');
  assert.ok(chal.includes('class="challenge') || /<body[^>]*class="[^"]*challenge/.test(chal), 'body.challenge frames the sheet');
});
