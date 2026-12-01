/* app.js — production controller for the BC Math Studio single page.
   Owns UI state, binds the config rail, generates sheets through the engine
   modules, and hands content to KaTeX. No demo data lives here: real
   curricula only (window.CURRICULUMS files). */
'use strict';
import { seedStream, R, P } from './prng.js';
import { esc, TEX } from './helpers.js';
import { make } from './templates.js';
import { loadCatalogs, mergedHelpers, resolveTopic, sheetTitles } from './catalog.js';
import './components/practice-sheet.js';
import './components/difficulty-segment.js';
import './components/theme-toggle.js';
import './components/count-stepper.js';
import './components/app-bar.js';
import './components/paper-size.js';
import './components/paper-options.js';
import './components/sheet-actions.js';
import './components/topic-section.js';

const MIN_Q = 1, MAX_Q = 12;
function clampCount(raw){const n=Number(raw);return Math.min(MAX_Q,Math.max(MIN_Q,raw!==null&&Number.isFinite(n)?Math.round(n):5));}
const DIFF_LABEL = { 1: 'Standard', 3: 'Challenge', 0: 'Mixed' };

const query = new URLSearchParams(location.search);

const state = {
  difficulty: +(query.get('d') ?? 0),
  count: clampCount(query.get('n')),
  answers: query.get('a') === '1',
  grid: query.get('grid') !== '0',
  paper: query.get('p') === 'a4' ? 'a4' : 'letter',   // refined in boot (storage ladder)
  header: query.get('h') !== '0',
  seed: Number.isFinite(+query.get('s')) && query.get('s') !== null ? +query.get('s') : (Date.now() % 1000000),
  selectedTopics: new Set(), // "grade:id" keys
  selectedGrades: new Set(), // grade values as strings
};

const $id = (x) => document.getElementById(x);   // S−1: null-safe bus; each writer guards
const els = {
  gradeChips: $id('grade-chips'),
  gradeHint: $id('grade-hint'),
  curriculaChip: $id('curricula-chip'),
  tps: $id('tps'),
  countStepper: document.querySelector('count-stepper'),
  paperOptions: document.querySelector('paper-options'),
  paperSize: document.querySelector('paper-size'),
  paperLabel: $id('paper-label'),
  badgeDiff: $id('preview-badge-diff'),
  badgeCount: $id('preview-badge-count'),
  sheetActions: document.querySelector('sheet-actions'),
  appBar: document.querySelector('app-bar'),
  sheetNumber: $id('sheet-number'),
  ptitle: $id('ptitle'),
  wsHead: $id('ws-head'),
  out: $id('out'),
  diffSeg: $id('difficulty-group'),
  sheet: $id('sheet'),
  ptot: $id('ptot'),
  sheetScore: document.querySelector('#ws-head b'),
  file: $id('file'),
};

/* ===== rendering the rail ===== */
function renderGradeChips() {
  const catalogs = loadCatalogs();
  state.selectedGrades = new Set(catalogs.map((c) => String(c.grade)));
  els.gradeChips.innerHTML = catalogs.map((c) =>
    `<label class="grade-chip flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg cursor-pointer"><input type="checkbox" name="grd" value="${esc(String(c.grade))}" checked class="sr-check">${esc('Grade ' + c.grade)}</label>`).join('');
  els.gradeHint.textContent = `${catalogs.length} loaded`;
  els.curriculaChip.textContent = catalogs.length > 1 ? 'Mixed Grades' : 'BC Curricula';
  els.gradeChips.querySelectorAll('input').forEach((i) => i.addEventListener('change', () => {
    if (i.checked) state.selectedGrades.add(i.value); else state.selectedGrades.delete(i.value);
    renderTopicList();
  }));
}

function renderTopicList() {
  const rows = [];
  for (const key of allTopicKeys()) {
    const info = resolveTopic(key);
    if (!info || !state.selectedGrades.has(String(info.grade))) continue;
    const selected = state.selectedTopics.has(key);
    rows.push({ key, info, selected });
  }
  const focusKey = document.activeElement?.dataset?.key;
  const tools = `<div class="flex gap-space-xs pb-space-xs">
<button type="button" data-tp="all" class="font-label-sm text-label-sm text-primary hover:underline">All topics</button>
<button type="button" data-tp="none" class="font-label-sm text-label-sm text-on-surface-variant hover:underline">None</button></div>`;
  els.tps.innerHTML = tools + (rows.length ? rows.map(({ key, info, selected }) => selected
    ? `<button type="button" aria-pressed="true" class="topic-btn selected text-left px-space-md py-space-sm rounded-lg bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg transition-colors flex items-center justify-between" data-key="${esc(key)}"><span class="truncate" title="${esc(info.topic.n)}">${esc(info.topic.n)}</span><span aria-hidden="true" class="material-symbols-outlined text-[18px] shrink-0">check_circle</span></button>`
    : `<button type="button" aria-pressed="false" class="topic-btn text-left px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-body-md text-body-md transition-colors flex items-center justify-between" data-key="${esc(key)}"><span class="truncate" title="${esc(info.topic.n)}">${esc(info.topic.n)}</span><span class="font-label-sm text-label-sm shrink-0 whitespace-nowrap">${info.items.length} variants</span></button>`).join('')
    : '<div class="px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant font-body-md text-body-md">No topics — load a curriculum file.</div>');
  els.tps.querySelectorAll('.topic-btn').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.key;
    if (state.selectedTopics.has(k)) state.selectedTopics.delete(k); else state.selectedTopics.add(k);
    renderTopicList();
  }));
  els.tps.querySelector('[data-tp="all"]').addEventListener('click', () => {
    els.tps.querySelectorAll('.topic-btn').forEach((b) => state.selectedTopics.add(b.dataset.key));
    renderTopicList();
  });
  els.tps.querySelector('[data-tp="none"]').addEventListener('click', () => {
    state.selectedTopics.clear();
    renderTopicList();
  });
  if (focusKey) {
    const restored = els.tps.querySelector(`.topic-btn[data-key="${CSS.escape(focusKey)}"]`);
    if (restored) restored.focus();
  }
}

function allTopicKeys() {
  return loadCatalogs().flatMap((c) => c.topics.map((t) => `${c.grade}:${t.id}`));
}

/* ===== badges / chrome ===== */
function computeSheetId() {
  const grades = [...state.selectedGrades].sort((a, b) => a - b).join('-') || '0';
  return `BC-${grades}-${String(state.seed % 1000).padStart(3, '0')}`;
}

const PAPER_LABEL = { letter: '• US Letter (8.5" × 11")', a4: '• A4 (210 × 297 mm)' };
function syncPaper() { if (els.paperLabel) els.paperLabel.textContent = PAPER_LABEL[state.paper] || PAPER_LABEL.letter; }

function syncBadges(totalQuestions, totalMarks) {
  els.badgeDiff.textContent = DIFF_LABEL[state.difficulty] || 'Mixed';
  els.badgeCount.textContent = totalQuestions == null ? '— questions' : `${totalQuestions} question${totalQuestions === 1 ? '' : 's'} · ${totalMarks} marks`;
  els.ptot.textContent = totalMarks ?? 0;
  if (els.sheetScore) els.sheetScore.textContent = totalMarks ?? 0;
  els.sheetNumber.textContent = `Sheet #${computeSheetId()}`;
}

function syncChrome() {
  document.body.classList.toggle('no-header', !state.header);
  document.body.classList.toggle('key', state.answers);
  if (els.paperOptions) els.paperOptions.values = { header: state.header, grid: state.grid, answers: state.answers };  // silent paint (purity)
  if (els.appBar) els.appBar.mode = state.answers ? 'key' : 'student';                                                    // tabs paint inside app-bar
}

/* ===== generation ===== */
function renderMath(el) {
  if (window.renderMathInElement) {
    window.renderMathInElement(el, {
      delimiters: [{ left: '\\(', right: '\\)', display: false }],
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'svg'],
      throwOnError: false,
    });
  }
}

function generate() {
  seedStream(state.seed);
  const sheetId = computeSheetId();
  const H = mergedHelpers();
  const keys = allTopicKeys().filter((k) => {
    const info = resolveTopic(k);
    return info && state.selectedGrades.has(String(info.grade)) && state.selectedTopics.has(k);
  });
  const multi = new Set(keys.map((k) => k.split(':')[0])).size > 1;
  const sections = [];
  let n = 0, marks = 0;
  for (const key of keys) {
    const info = resolveTopic(key);
    if (!info) continue;
    const questions = [];
    const seen = new Set();
    for (let i = 0, tries = 0; i < state.count && tries < 80; tries++) {
      const d = state.difficulty || R(1, 3); // Mixed rolls per question
      let pool = info.items.filter((it) => (it.lv || 1) <= d && d <= (it.mx || 3));
      if (!pool.length) pool = info.items;
      if (!pool.length) break;
      const item = P(pool);
      const out = make(item, d, H);
      if (!out || seen.has(out.q)) continue;
      seen.add(out.q);
      i++;
      n++;
      questions.push({ n, text: out.q, marks: out.marks, steps: out.s, answer: out.a, grid: state.grid, keyMode: state.answers });
      marks += out.marks;
    }
    if (questions.length) {
      const el = document.createElement('topic-section');
      el.className = 'topic flex flex-col gap-space-md';           // D6 host classes
      el.data = { topic: info.topic, grade: info.grade, multi, questions, sheetId };
      sections.push(el);
    }
  }
  els.out.replaceChildren(...sections);
  if (els.sheet) els.sheet.mode = state.answers ? 'key' : 'student';  // WC-3a: mode is component state; sheet-band.css owns the rules
  if (!sections.length) els.out.innerHTML = '<p class="text-on-surface-variant">Pick at least one topic, then press Generate New Sheet.</p>';
  // WC-2: each <topic-section> already hydrated its question-blocks synchronously (H5);
  // one shared KaTeX pass over the live tree follows in the same tick.
  renderMath(els.out);
  syncBadges(n, marks);
  syncUrl();
}
function syncUrl(){const p=new URLSearchParams();p.set('s',String(state.seed));p.set('n',String(state.count));p.set('d',String(state.difficulty));p.set('a',state.answers?'1':'0');p.set('grid',state.grid?'1':'0');p.set('h',state.header?'1':'0');p.set('p',String(state.paper));p.set('topics',[...state.selectedTopics].join(','));history.replaceState(null,'',`${location.pathname}?${p.toString()}`);}


/* ===== wiring ===== */
function bindRail() {
  els.countStepper.addEventListener('change', (e) => { state.count = e.detail.value; });  // deferred regen (AM-1)
  els.diffSeg.addEventListener('change', (e) => { state.difficulty = e.detail.value; syncBadges(null, null); });  // deferred regen (AM-1): chrome only
  els.paperOptions.addEventListener('options-change', (e) => {   // per-option regen policy stays in the controller (AM-1)
    const v = e.detail;
    const gridChanged = v.grid !== state.grid;
    const answersChanged = v.answers !== state.answers;
    state.header = v.header; state.grid = v.grid; state.answers = v.answers;
    if (gridChanged) generate();
    else if (answersChanged) { syncChrome(); generate(); }
    else syncChrome();
  });
  els.paperSize.addEventListener('paper-change', (e) => { state.paper = e.detail.value; syncPaper(); syncUrl(); });  // repagination is print-native: no regen needed
  els.appBar.addEventListener('mode-change', (e) => { state.answers = e.detail.mode === 'key'; syncChrome(); generate(); });  // tab switch regenerates (AM-1)
  els.sheetActions.addEventListener('generate-request', () => { state.seed = Date.now() % 1000000; generate(); });
  const doPrint = () => { if (!els.out.children.length) generate(); window.print(); };
  els.sheetActions.addEventListener('print-request', doPrint);
  els.appBar.addEventListener('print-request', doPrint);
  $id('load-data-btn').addEventListener('click', () => els.file.click());
  els.file.addEventListener('change', (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        new Function(reader.result)();
        renderGradeChips();
        renderTopicList();
        const t = sheetTitles();
        document.title = t.title;
        els.ptitle.textContent = t.ptitle;
        generate();
      } catch (err) {
        alert('Could not load data file: ' + err.message);
      }
    };
    reader.readAsText(f);
  });
}

/* ===== boot ===== */
function boot() {
  loadCatalogs();
  if (!loadCatalogs().length) {
    els.out.innerHTML = '<p>curriculum-grade8.js not found next to this file. Use “Load another grade file…”.</p>';
    return;
  }
  const t = sheetTitles();
  document.title = t.title;
  els.ptitle.textContent = t.ptitle;

  if (query.get('n') === null) state.count = els.countStepper.value;              // storage-wins (component hydrated itself)
  els.countStepper.value = state.count;                                  // URL-wins/normalize; never persists
  if (query.get('d') === null) state.difficulty = els.diffSeg.value;   // storage-wins (component hydrated itself)
  els.diffSeg.value = state.difficulty;                                 // URL-wins / normalize; programmatic set never persists
  state.selectedTopics = new Set(allTopicKeys());
  if (query.get('topics')) {
    state.selectedTopics = new Set(query.get('topics').split(',').map((s) => s.trim()));
  }

  renderGradeChips();
  renderTopicList();
  bindRail();
  if (query.get('p') === null) state.paper = els.paperSize.value;   // storage ladder
  els.paperSize.value = state.paper;                                          // URL wins; never persists
  syncPaper();
  els.paperOptions.values = { header: state.header, grid: state.grid, answers: state.answers };
  syncChrome();
  syncBadges(null, null);
  generate();
}

// module scripts are deferred: KaTeX (deferred too) may still be loading —
// give it one tick before deciding to use the HTML fallback.
if (TEX()) boot();
else window.addEventListener('load', boot, { once: true });
