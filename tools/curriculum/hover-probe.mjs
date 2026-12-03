#!/usr/bin/env node
/* CDP :hover cascade probe — EXPERIMENTAL (2026-12-03), not a suite gate.
   Goal: forcePseudoState(':hover') + CSS.getMatchedStylesForNode to PROVE the §5
   hover mirrors out-rank the compiled light hover utilities in the live cascade.
   Status: mechanics verified (connects, forces pseudo, resolves nodes) but
   chromium 156 SNAP returns EMPTY matched-rule lists for every node (tried
   matchedStyles/matchedCSSRules fields, getDocument depth:-1, emulated media).
   Snap confinement is the prime suspect; rerun on a desktop chrome/chromium to
   finish. Interim guarantees: T19 asserts mirror presence + value-identity in both
   §5 blocks, and the M1 dropdown-slab fix PROVED mirror lines flip real pixels via
   screenshot (0 light-literal pixels with panel open) — the same mechanism family.
   Exit 0 all mirrors dominate | 1 a mirror lost | 2 environment problem */
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const BIN = process.env.CHROME_BIN || 'chromium';
const PORT = 9333 + Math.floor(Math.random() * 60);
const BASE = process.env.MATH_BASE || 'http://localhost:8008/math/prototype/';
const prof = mkdtempSync(path.join(homedir(), 'crout', 'hover-'));
const chrome = spawn(BIN, ['--headless=new', '--disable-gpu', `--user-data-dir=${prof}`, `--remote-debugging-port=${PORT}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cases = [
  ['difficulty-segment [data-diff="3"]', 'color', '#e6e8eb', 'inactive difficulty hover -> ink mirror (vs light #1b1c1a)'],
  ['#tp-trigger', 'background-color', '#303338', 'topic trigger hover -> container mirror (vs light #efeceb)'],
  ['#load-data-btn', 'background-color', '#24272a', 'load button hover -> low mirror (vs light #f5f3f0)'],
];

async function target() {
  const deadline = Date.now() + 25000;
  while (Date.now() < deadline) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page;
    } catch { /* wait */ }
    await sleep(400);
  }
  return null;
}
const cdp = (ws) => {
  let id = 0; const pend = new Map();
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
  });
  return (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
};

let fail = 0;
try {
  const t = await target();
  if (!t) { console.error('no CDP target'); process.exit(2); }
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
  const send = cdp(ws);
  await send('Page.enable'); await send('DOM.enable'); await send('CSS.enable');
  await send('Page.navigate', { url: BASE + '?s=1&n=1&d=1' });
  await sleep(4500);
  const doc = await send('DOM.getDocument', { depth: -1, pierce: false });
  for (const [sel, prop, wantHex, label] of cases) {
    const { nodeId } = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: sel });
    if (!nodeId) { console.log(`SKIP ${label} (selector unmatched)`); continue; }
    await send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['hover'] });
    const ms = await send('CSS.getMatchedStylesForNode', { nodeId });
    const rules = (ms.matchedCSSRules || ms.matchedStyles || []).map((x) => x.rule).filter(Boolean);
    if (process.env.HP_DEBUG) console.log('DBG', sel, 'rules:', rules.length, 'keys:', Object.keys(ms).join(','), 'sel0:', rules[0] && rules[0].selectorList && rules[0].selectorList.text.slice(0, 50));
    const declaring = rules.filter((r) => (r.value || '').toLowerCase().includes(prop + ':'));
    const last = declaring[declaring.length - 1];
    const winner = last ? (last.value.match(new RegExp(prop + ':\\s*([^;!]+)', 'i')) || [])[1]?.trim().toLowerCase() : undefined;
    const ok = winner === wantHex;
    console.log(`${ok ? 'PASS' : 'FAIL'} ${label}: winner=${winner ?? 'none'} (want ${wantHex})`);
    if (!ok) fail++;
  }
} catch (e) {
  console.error('probe error:', e.message); process.exit(2);
} finally {
  chrome.kill('SIGKILL');
  try { rmSync(prof, { recursive: true, force: true }); } catch { }
}
process.exit(fail ? 1 : 0);
