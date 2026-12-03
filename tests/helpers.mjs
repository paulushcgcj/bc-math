/* helpers.mjs — shared harness for the math prototype test suite.
   Ground rules (learned the expensive way, see README.md):
   1. Chrome flags MUST be `--flag=value` (= joined). Space-separated args are
      parsed as extra positional TARGETS → "Multiple targets" error.
   2. Every run gets a fresh --user-data-dir (mkdtemp) + retry w/ backoff:
      concurrent Chrome instances and transient relay contention are real.
   3. Fail loud: empty DOM, zero extracted blocks, missing PDF ⇒ throw,
      never a vacuous pass. Never compare raw innerHTML; extract CONTENT
      tag-agnostically via class strings (element tags are chameleons, D6
      only guarantees classes).
   4. Every subprocess has a timeout (120s); temp dirs are cleaned here and
      in test files' after() hooks. */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const BASE = process.env.MATH_URL || 'http://localhost:8010/prototype/';
/** Browser resolution (2026-12-01: google-chrome 158 networking broke host-wide
 *  after a Wi-Fi reassociation — every fresh launch hung on HTTP, chromium unaffected.
 *  Probe candidates once per process against the live app; env MATH_CHROME overrides. */
let _chromeBin = null;
export function chromeBin() {
  if (_chromeBin) return _chromeBin;
  if (process.env.MATH_CHROME) return (_chromeBin = process.env.MATH_CHROME);
  for (const cand of ['google-chrome', 'chromium', 'chromium-browser']) {
    const udd = safeTmp('math-probe-');
    const r = spawnSync(cand, ['--headless=new', '--disable-gpu', `--user-data-dir=${udd}`,
      '--virtual-time-budget=6000', '--dump-dom', BASE], { timeout: 25_000, encoding: 'utf8', detached: true });
    if (r.error && r.error.code === 'ETIMEDOUT' && r.pid) { try { process.kill(-r.pid, 'SIGKILL'); } catch (e) {} }
    cleanDir(udd);
    if (!r.error && r.status === 0 && r.stdout && r.stdout.length > 500) return (_chromeBin = cand);
  }
  throw new Error('no working headless browser (tried google-chrome, chromium, chromium-browser; set MATH_CHROME)');
}
export const SUBPROCESS_TIMEOUT_MS = 120_000;

/** Byte-exact host class of a rendered question block (D6 continuity). */
export const QA_CLASS = 'class="qa break-inside-avoid flex flex-col gap-space-sm"';

export const TESTS_DIR = path.dirname(fileURLToPath(import.meta.url));
export const FIXTURES_DIR = path.join(TESTS_DIR, 'fixtures');

export function loadFixture(name) {
  const file = path.join(FIXTURES_DIR, name);
  if (!existsSync(file)) throw new Error(`fixture missing: ${file}`);
  const data = JSON.parse(readFileSync(file, 'utf8'));
  if (!Array.isArray(data.questions) || !data.questions.length) {
    throw new Error(`fixture ${name} is empty — refusing vacuous comparison`);
  }
  return data;
}

/** Build a prototype URL from a query string (no leading '?'). */
export function url(query) { return `${BASE}?${query}`; }

function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

/** mkdtemp scratch dir; caller (test file after-hook) cleans via cleanDir. */
/** Snap-chromium has a PRIVATE /tmp: files it writes are invisible to node, and
 *  hidden dot-dirs in $HOME crash it. All browser-adjacent file I/O (profiles, PDFs,
 *  pdftotext, scratch) lives under ~/crout — visible home, verified writable 2026-12-01. */
const SNAP_SAFE = path.join(homedir(), 'crout');
function safeTmp(prefix) {
  mkdirSync(SNAP_SAFE, { recursive: true });
  return mkdtempSync(path.join(SNAP_SAFE, prefix));
}

export function makeTempDir(prefix = 'math-test-') {
  return safeTmp(prefix);
}
export function cleanDir(dir) {
  try { rmSync(dir, { recursive: true, force: true }); } catch { /* best effort */ }
}

/**
 * Run headless Chrome with hard-won flag discipline.
 * @param {string[]} args  extra args; EVERY flag must be `--flag=value` joined.
 * @param {{retries?: number, expectStdout?: boolean, validate?: (r)=>boolean, timeoutMs?: number}} opts
 * Retries up to `retries` extra attempts with 4s*(n) backoff. Throws with the
 * stderr tail on final failure. Cleans its user-data-dir each attempt.
 */
export function runChrome(args, opts = {}) {
  const { retries = 3, expectStdout = true, validate = null, timeoutMs = SUBPROCESS_TIMEOUT_MS } = opts;
  let last = '';
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) sleepSync(4000 * attempt);
    const udd = safeTmp('math-chrome-udd-');
    const full = ['--headless=new', '--disable-gpu', `--user-data-dir=${udd}`, ...args];
    // Ground rule #1: value-taking flags must be `--flag=value` (= joined); a
    // space before the value makes Chrome see an extra positional TARGET.
    const BOOLEAN_FLAGS = new Set(['--disable-gpu', '--dump-dom', '--no-pdf-header-footer', '--force-dark-mode']);
    for (let i = 0; i < full.length; i++) {
      const a = full[i];
      if (a.startsWith('--') && !a.includes('=') && !BOOLEAN_FLAGS.has(a)) {
        throw new Error(`bare non-boolean flag "${a}" — value-taking flags must use --flag=value`);
      }
    }
    // detached:true puts Chrome in its own process GROUP. spawnSync's `timeout`
    // only kills the DIRECT child — the zygote/renderer tree survives, which is
    // exactly how one timed-out suite leaked 45 headless processes. On ETIMEDOUT
    // we kill the whole group with -pid.
    const r = spawnSync(chromeBin(), full, {
      timeout: timeoutMs,
      encoding: 'utf8',
      maxBuffer: 128 * 1024 * 1024,
      detached: true,
    });
    cleanDir(udd);
    const stderrTail = String(r.stderr || '').split('\n').slice(-15).join('\n');
    if (r.error) {
      if (r.error.code === 'ETIMEDOUT' && r.pid) { try { process.kill(-r.pid, 'SIGKILL'); } catch { /* already gone */ } }
      last = `${r.error.message} stderrTail=${stderrTail}`; continue;
    }
    if (r.status !== 0) { last = `exit=${r.status} stderrTail=${stderrTail}`; continue; }
    if (expectStdout && (!r.stdout || r.stdout.length < 100)) {
      last = `stdout empty/too small (${r.stdout ? r.stdout.length : 0} bytes) — fail loud`;
      continue;
    }
    if (validate && !validate(r)) { last = `validate() rejected result; stderrTail=${stderrTail}`; continue; }
    return r; // { stdout, stderr, status }
  }
  throw new Error(`runChrome failed after ${retries + 1} attempts: ${last}\nargs: ${args.join(' ')}`);
}

/** dump-dom a prototype URL; returns the serialized DOM text. */
export function dumpDom(query, extraArgs = []) {
  return runChrome([...extraArgs, '--virtual-time-budget=30000', '--dump-dom', url(query)]).stdout;
}

/** Print a prototype URL to PDF; returns the output file path. */
export function printToPdf(query, outPath, extraArgs = []) {
  runChrome(
    [...extraArgs, '--virtual-time-budget=30000', '--no-pdf-header-footer', `--print-to-pdf=${outPath}`, url(query)],
    { expectStdout: false, validate: (r) => existsSync(outPath) && statSync(outPath).size > 1000 },
  );
  return outPath;
}

/** Page count of a PDF via pdfinfo (throws if the tool or field is missing). */
export function pdfPages(pdfPath) {
  const r = spawnSync('pdfinfo', [pdfPath], { timeout: SUBPROCESS_TIMEOUT_MS, encoding: 'utf8' });
  if (r.error || r.status !== 0) {
    throw new Error(`pdfinfo failed on ${pdfPath}: ${r.error?.message || r.stderr || `exit=${r.status}`}`);
  }
  const m = String(r.stdout).match(/^Pages:\s+(\d+)/m);
  if (!m) throw new Error(`pdfinfo output has no Pages field for ${pdfPath}`);
  return Number(m[1]);
}

/**
 * Render the first PDF page to a grayscale PGM (P5) and return the mean byte
 * value of its pixel data (0=black, 255=paper white).
 */
export function firstPageMeanLuminance(pdfPath, scratchDir, dpi = 50) {
  const prefix = path.join(scratchDir, 'page');
  const r = spawnSync('pdftoppm', ['-gray', '-f', '1', '-l', '1', '-r', String(dpi), pdfPath, prefix],
    { timeout: SUBPROCESS_TIMEOUT_MS, encoding: 'utf8' });
  if (r.error || r.status !== 0) {
    throw new Error(`pdftoppm failed: ${r.error?.message || r.stderr || `exit=${r.status}`}`);
  }
  const pgm = readdirSync(scratchDir).find((f) => f.startsWith('page') && f.endsWith('.pgm'));
  if (!pgm) throw new Error(`pdftoppm produced no PGM in ${scratchDir}`);
  return pgmMean(path.join(scratchDir, pgm));
}

/** Parse a binary PGM (P5) and average its pixels via raw fs read. */
export function pgmMean(file) {
  const buf = readFileSync(file);
  // Header: P5 [whitespace tokens: width height maxval], '#' comments allowed.
  let pos = 0;
  const skipWsComments = () => {
    while (pos < buf.length) {
      const c = buf[pos];
      if (c === 0x23 /* # */) { while (pos < buf.length && buf[pos] !== 0x0a) pos++; }
      else if (c === 0x20 || c === 0x09 || c === 0x0a || c === 0x0d) pos++;
      else break;
    }
  };
  const token = () => {
    skipWsComments();
    const start = pos;
    while (pos < buf.length && ![0x20, 0x09, 0x0a, 0x0d].includes(buf[pos])) pos++;
    return buf.subarray(start, pos).toString('ascii');
  };
  if (token() !== 'P5') throw new Error(`${file}: expected binary PGM (P5)`);
  const w = Number(token()); const h = Number(token()); const maxv = Number(token());
  if (!Number.isFinite(w) || !Number.isFinite(h) || !Number.isFinite(maxv) || maxv < 1) {
    throw new Error(`${file}: malformed PGM header`);
  }
  pos++; // single whitespace byte after maxval
  let sum = 0, count = 0;
  for (let i = pos; i < buf.length && count < w * h; i++) { sum += buf[i]; count++; }
  if (count < w * h) throw new Error(`${file}: pixel data truncated (${count}/${w * h})`);
  return sum / count;
}

/* ===== content extraction (tag-agnostic — class strings only) ===== */

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

/** textContent of an HTML fragment: strip tags, decode entities, collapse ws,
    trim (fragments are sliced between class-markers, so boundary newlines are
    harness artifacts, not content). NB: keeps U+200B (KaTeX strut), which JS
    \s does not match — the parity fixture was recorded through this pipeline. */
export function textContent(fragment) {
  return decodeEntities(fragment.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
}

/** Block-boundary stop markers: topic host, per-topic footer, next qgrid.
    Regression guard: the extractor must never bleed into topic-foot blocks. */
const STOP_MARKERS = ['class="topic flex', 'class="topic-foot', 'class="qgrid'];

/**
 * Extract [{n, text, marks}, ...] from a dump-dom of the sheet.
 * Throws on zero blocks when content is expected, and on any block missing
 * a field — a vacuous pass is forbidden.
 */
export function extractQuestions(html) {
  if (!html || html.length < 100) throw new Error('extractQuestions: empty DOM dump');
  const parts = html.split(QA_CLASS).slice(1);
  if (!parts.length) {
    throw new Error('extractQuestions: zero blocks with class="qa …" — page rendered no content (fail loud)');
  }
  return parts.map((raw, i) => {
    let seg = raw;
    for (const stop of STOP_MARKERS) {
      const j = seg.indexOf(stop);
      if (j > -1) seg = seg.slice(0, j);
    }
    const n = seg.match(/text-primary w-6 shrink-0">(\d+)\./);
    const t = seg.match(/font-body-lg text-body-lg text-on-surface">([\s\S]*?)(?=<span class="marks)/);
    const m = seg.match(/class="marks[^"]*">\[(\d+) marks?\]/);
    if (!n) throw new Error(`extractQuestions: block ${i} has no question number`);
    if (!t) throw new Error(`extractQuestions: block ${i} has no question text`);
    if (!m) throw new Error(`extractQuestions: block ${i} has no marks span`);
    return { n: Number(n[1]), text: textContent(t[1]), marks: Number(m[1]) };
  });
}

/** Count answer-key solution blocks by class prefix. */
export function countSolBlocks(html) {
  return (html.match(/class="sol /g) || []).length;
}

/** Count per-topic footers (must never be harvested as questions). */
export function countTopicFootBlocks(html) {
  return (html.match(/class="topic-foot/g) || []).length;
}

/** GET a static asset from the running Caddy server as TEXT. */
export async function fetchText(relPath) {
  const res = await fetch(`${BASE}${relPath}`);
  if (!res.ok) throw new Error(`GET ${BASE}${relPath} → HTTP ${res.status}`);
  const text = await res.text();
  if (!text || text.length < 50) throw new Error(`GET ${BASE}${relPath}: empty body — fail loud`);
  return text;
}

/** Chrome console noise that is not the app's fault (never assert on it). */
const NOISE = /tensorflow|delegate|gpu|vulkan|dbus|fontconfig|GCM|chrome_browser_cloud_management|idle_linux|should not be used in production|ERROR:aw_browser/i;
export function appStderr(stderr) {
  return String(stderr || '').split('\n').filter((l) => l && !NOISE.test(l)).join('\n');
}

export function pdfText(pdfPath) {
  const out = path.join(makeTempDir('pdftext-'), 't.txt');
  spawnSync('pdftotext', ['-layout', pdfPath, out], { timeout: SUBPROCESS_TIMEOUT_MS });
  if (!existsSync(out)) throw new Error(`pdfText: pdftotext produced nothing for ${pdfPath}`);
  return readFileSync(out, 'utf8');
}

/** Runtime-click probe: writes a temp copy of index.html in the served dir with the
 *  given in-page script appended, dumps it, ALWAYS cleans up. Needed because source
 *  regexes cannot see handler-time errors (the TDZ incident, 2026-12-03). */
export function dumpDomWithClicks(query, script) {
  const proto = path.join(TESTS_DIR, '..', 'prototype');
  const tmpName = `__probe-${process.pid}.html`;
  const tmpPath = path.join(proto, tmpName);
  const base = readFileSync(path.join(proto, 'index.html'), 'utf8');
  try {
    writeFileSync(tmpPath, base.replace('</body>', `<script>${script}</script></body>`));
    return runChrome(['--virtual-time-budget=25000', '--dump-dom', `${BASE}${tmpName}?${query}`]).stdout;
  } finally {
    try { rmSync(tmpPath, { force: true }); } catch (e) {}
  }
}
