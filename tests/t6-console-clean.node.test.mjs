/* T6 — console cleanliness over the whole curriculum: no uncaught errors, no
   dead templates, while the sheet actually renders (fail-loud non-vacuity). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { runChrome, url, appStderr, extractQuestions } from './helpers.mjs';

test('T6 loading every topic (s=5 n=1) leaves the app console free of Uncaught errors and Bad template logs', () => {
  const r = runChrome([
    '--enable-logging=stderr',
    '--virtual-time-budget=30000',
    '--dump-dom',
    url('s=5&n=1&topics=8:sq,8:rt,8:fr,8:oo,8:ra,8:pc,8:fl,8:ex,8:eqn,8:lin,8:py,8:sv,8:pb,8:st'),
  ]);
  const noise = /tensorflow|delegate|gpu|vulkan|dbus|fontconfig|GCM|chrome_browser_cloud_management|idle_linux|should not be used in production/i;
  const app = String(r.stderr).split('\n').filter((l) => l && !noise.test(l)).join('\n');
  assert.ok(!/Uncaught/.test(app), `uncaught console error found:\n${app.split('\n').slice(-15).join('\n')}`);
  assert.ok(!app.includes('Bad template'), `a template died silently:\n${app.split('\n').slice(-15).join('\n')}`);
  const got = extractQuestions(r.stdout); // the run must have produced a real sheet
  assert.ok(got.length >= 1, 'all-topics sheet must contain questions');
});
