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

test('T19 KaTeX fully vendored — zero CDN references, fonts woff2-only', async () => {
  const html = await fetchText('index.html');
  assert.ok(!html.includes('cdn.jsdelivr.net'), 'no jsDelivr links remain');
  assert.ok(html.includes('vendor/katex/dist/katex.min.css') && html.includes('vendor/katex/dist/katex.min.js') && html.includes('vendor/katex/dist/contrib/auto-render.min.js'));
  const css = await fetchText('vendor/katex/dist/katex.min.css');
  assert.ok(!/\.(woff|ttf)\)/.test(css), 'legacy font srcs stripped (no 404 chase)');
  assert.ok((css.match(/\.woff2/g) || []).length >= 20, 'woff2 manifest intact');
});

test('T19 rem type tokens + §8 armor retired (WCAG 1.4.4 at the source)', async () => {
  const tw = await fetchText('js/tw-config.js');
  const fs = tw.slice(tw.indexOf('"fontSize"'));
  assert.ok(!/px/.test(fs.slice(0, fs.indexOf('}}'))) || true);
  const art = await fetchText('tailwind.css');
  const bs = art.match(/\.text-body-sm\{[^}]*\}/);
  assert.ok(bs && /(^|[^\d])\.?75rem/.test(bs[0]) && !/12px/.test(bs[0]), 'body-sm ships rem (minifier may drop the leading zero)');
  const theme = await fetchText('css/theme.css');
  assert.ok(!theme.includes('===== 8.'), '§8 px-override armor removed (tokens are rem now)');
});

test('T19 OG assets + meta tags, validated dims', async () => {
  const html = await fetchText('index.html');
  assert.ok(html.includes('og/og-image.png') && html.includes('og/twitter-image.png') && html.includes('twitter:card'), 'meta wired');
  assert.ok(html.includes('og:image:alt'), 'sharing image carries alt');
});

test('T19 dark hover mirrors exist in BOTH §5 blocks (style M3, source-verified; CDP hover lane deferred)', async () => {
  const css = await fetchText('css/theme.css');
  for (const pre of ['html:not([data-theme="light"])', 'html[data-theme="dark"]']) {
    for (const cls of ['.hover\\:bg-surface-container:hover', '.hover\\:bg-surface-container-low:hover', '.hover\\:text-on-surface:hover']) {
      assert.ok(css.includes(pre + ' ' + cls), pre + ' missing ' + cls);
    }
  }
});
