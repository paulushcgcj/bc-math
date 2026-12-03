/* T19 — small-backlog contracts (noscript, offline KaTeX, rem tokens, control parity,
   OG assets, dark hover mirrors): one test per backlog item, added as each lands. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T19 noscript fallback present and honest', async () => {
  const html = await fetchText('index.html');
  assert.match(html, /<noscript>[\s\S]*needs JavaScript[\s\S]*<\/noscript>/);
  assert.ok(html.indexOf('<noscript>') > html.indexOf('<body'), 'early in body, before app chrome');
});
