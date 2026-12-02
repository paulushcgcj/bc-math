/* T17 — curriculum references on sheets (PLAN §17.3): data fields, payload flow,
   component rendering contract, print treatment, and the licensing guardrail. */
import test from 'node:test';
import assert from 'node:assert';
import { fetchText } from './helpers.mjs';

test('T17 grade8 topics carry harvest-verified provenance (code/strand/standards)', async () => {
  const f = await fetchText('curriculum-grade8.js');
  const codes = (f.match(/code: 'LS-G8-[A-Z]{2}-\d+(\/\d+)?'/g) || []);
  assert.ok(codes.length >= 14, `all 14 topics tagged, got ${codes.length}`);
  assert.ok(f.includes("standards: [58589,58591]"), 'sv merges both GM nodes');
  assert.ok(f.includes("standards: [58587]"), 'oo/ex share the expressions node (no invented standard)');
});

test('T17 registry passes provenance through to the UI layer', async () => {
  const c = await fetchText('js/catalog.js');
  assert.match(c, /id: t\.id, n: t\.n, code: t\.code, strand: t\.strand, standards: t\.standards/);
});

test('T17 topic-section renders the ref row from payload only, plain-text nodes, grade-page link', async () => {
  const ce = await fetchText('js/components/topic-section.js');
  assert.match(ce, /class="topic-ref/, 'ref row rendered');
  assert.match(ce, /d\.topic\.code/, 'reads topic payload, no catalog import');
  assert.ok(!ce.includes('loadCatalogs') && !ce.includes('catalog.js'), 'stays data-ignorant');
  assert.ok(ce.includes('curriculum.gov.bc.ca/curriculum/mathematics/'), 'links the /<g>/core form the HARVEST recorded (goldfish F1: /en/... was fabricated)');
  assert.ok(ce.includes('/core\"'), 'core suffix present');
  assert.ok(!ce.includes('/en/mathematics/'), 'no invented URL form survives');
  assert.ok(ce.includes('esc(d.topic.standards.join('), 'node ids rendered via esc, plain text');
  assert.ok(!/>\s*\$\{esc\(d\.topic\.standards/.test(ce), 'nodes are NOT inside the anchor — plain text, per spec');
});

test('T17 print treatment: ink-only 8.5pt, no link chrome; file linked last', async () => {
  const css = await fetchText('css/components/topic-section.css');
  assert.match(css, /@media print \{[\s\S]*?color: #444 !important/);
  assert.match(css, /text-decoration: none/);
  const html = await fetchText('index.html');
  assert.ok(html.indexOf('topic-section.css') > html.indexOf('topic-multiselect.css'));
});

test('T17 mapping ties back to the harvest (structure.json is ground truth; skip if references not present locally)', async (t) => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const url = await import('node:url');
  const sj = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', 'references', 'curriculum-pdfs', 'structure.json');
  if (!fs.existsSync(sj)) { t.skip('references/ git-ignored — harvest not in this clone'); return; }
  const struct = JSON.parse(fs.readFileSync(sj, 'utf8'));
  const items = struct.k_9.grades.G8.content;
  const byNode = new Map(items.map((it) => [String(it.site_node_id), it]));
  const src = fs.readFileSync(path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', 'prototype', 'curriculum-grade8.js'), 'utf8');
  const topics = [...src.matchAll(/\{ id: '([a-z]+)', n: '[^']*', code: '([^']+)', strand: '([^']+)', standards: \[([\d,\s]+)\] \}/g)];
  if (topics.length !== 14) throw new Error('T17: expected 14 tagged topics, got ' + topics.length);
  for (const m of topics) {
    const [, id, code, strand, nodesRaw] = m;
    for (const n of nodesRaw.split(',').map((x) => x.trim())) {
      const it = byNode.get(n);
      if (!it) throw new Error(`topic ${id}: node ${n} absent from harvest G8 content`);
      const hp = it.code.split('-'); const hs = hp.pop(); const hpre = hp.join('-');   // LS-G8-GM-03 -> prefix LS-G8-GM, suffix 03
      const ours = code.split('-'); const ourSuffixes = ours[ours.length - 1].split('/');  // composite 'LS-G8-GM-01/03' allowed
      if (ours.slice(0, 3).join('-') !== hpre || !ourSuffixes.includes(hs))
        throw new Error(`topic ${id}: code ${code} does not represent harvest ${it.code} for node ${n}`);
      if (it.strand !== strand) throw new Error(`topic ${id}: strand '${strand}' != harvest '${it.strand}'`);
    }
  }
  // the order-of-operations honesty check (F3): oo must cite the node whose TEXT names it
  const oo = topics.find((x) => x[1] === 'oo');
  const ooText = byNode.get(oo[4].split(',')[0].trim()).text;
  if (!/order of operations/.test(ooText)) throw new Error('oo cites a standard that does not mention order of operations: ' + ooText);
});
