/* T14 — S6: the els bus is live getters, loud-null, and complete. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T14 registry is getter-based (no snapshot map; stale refs structurally impossible)', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /const els = \(function \(\)[\s\S]*?get out\(\) \{ return \$id\('out'\); \}/);
  assert.ok(!/const els = \{/.test(app), 'old eager snapshot map is gone');
});

test('T14 $id warns on missing ids instead of silent null', async () => {
  const app = await fetchText('js/app.js');
  assert.match(app, /console\.warn\('\[els\] missing id: '/);
});

test('T14 every els member used has a getter — the badge-drop regression pinned', async () => {
  const app = await fetchText('js/app.js');
  const used = [...app.matchAll(/els\.([A-Za-z]+)/g)].map((m) => m[1]);
  const gotten = [...app.matchAll(/get ([A-Za-z]+)\(\)/g)].map((m) => m[1]);
  const missing = [...new Set(used)].filter((u) => !gotten.includes(u));
  assert.deepEqual(missing, [], `els members without getters: ${missing.join(', ')}`);
  for (const crit of ['badgeDiff', 'badgeCount', 'out', 'sheet', 'ptot'])
    assert.ok(gotten.includes(crit), `${crit} getter must exist`);
});
