/* app.js — production controller for the BC Math Studio single page.
   Owns UI state, binds the config rail, generates sheets through the engine
   modules, and hands content to KaTeX. No demo data lives here: real
   curricula only (window.CURRICULUMS files). */
'use strict';
import { seedStream, R, P } from './prng.js';
import { esc, TEX } from './helpers.js';
import { make } from './templates.js';
import { loadCatalogs, mergedHelpers, resolveTopic, sheetTitles } from './catalog.js';
import { topicSectionHtml } from './sheet.js';

const MIN_Q = 1, MAX_Q = 12;
function clampCount(raw){const n=Number(raw);return Math.min(MAX_Q,Math.max(MIN_Q,raw!==null&&Number.isFinite(n)?Math.round(n):5));}
const DIFF_LABEL = { 1: 'Standard', 3: 'Challenge', 0: 'Mixed' };

const query = new URLSearchParams(location.search);

const state = {
  difficulty: +(query.get('d') ?? 0),
  count: clampCount(query.get('n')),
  answers: query.get('a') === '1',
  grid: query.get('grid') !== '0',
  header: query.get('h') !== '0',
  seed: Number.isFinite(+query.get('s')) && query.get('s') !== null ? +query.get('s') : (Date.now() % 1000000),
  selectedTopics: new Set(), // "grade:id" keys
  selectedGrades: new Set(), // grade values as strings
};

const els = {
  gradeChips: document.getElementById('grade-chips'),
  gradeHint: document.getElementById('grade-hint'),
  curriculaChip: document.getElementById('curricula-chip'),
  tps: document.getElementById('tps'),
  count: document.getElementById('cnt'),
  countDisplay: document.getElementById('question-count-display'),
  optHeader: document.getElementById('opt-header'),
  optGrid: document.getElementById('opt-grid'),
  optAnswers: document.getElementById('opt-answers'),
  badgeDiff: document.getElementById('preview-badge-diff'),
  badgeCount: document.getElementById('preview-badge-count'),
  generate: document.getElementById('generate-btn'),
  print: document.getElementById('print-btn'),
  printTop: document.getElementById('print-top'),
  sheetNumber: document.getElementById('sheet-number'),
  ptitle: document.getElementById('ptitle'),
  wsHead: document.getElementById('ws-head'),
  out: document.getElementById('out'),
  ptot: document.getElementById('ptot'),
  sheetScore: document.querySelector('#ws-head b'),
  file: document.getElementById('file'),
  tabs: [...document.querySelectorAll('.tab-btn')],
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
  els.optAnswers.checked = state.answers;
  els.tabs.forEach((t) => {
    const active = (t.dataset.key === 'key') === state.answers;
    t.classList.toggle('bg-primary-container', active);
    t.classList.toggle('text-on-primary-container', active);
    t.classList.toggle('font-bold', active);
    t.classList.toggle('text-on-surface-variant', !active);
    t.setAttribute('aria-current', active ? 'page' : 'false');
  });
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
      questions.push({ text: out.q, marks: out.marks, steps: out.s, answer: out.a, grid: state.grid, keyMode: state.answers });
      n++; marks += out.marks;
    }
    if (questions.length) sections.push(topicSectionHtml({ topic: info.topic, grade: info.grade, multi, startNumber: n - questions.length + 1, questions, sheetId }));
  }
  els.out.innerHTML = sections.join('') || '<p class="text-on-surface-variant">Pick at least one topic, then press Generate New Sheet.</p>';
  renderMath(els.out);
  syncBadges(n, marks);
  syncUrl();
}
function syncUrl(){const p=new URLSearchParams();p.set('s',String(state.seed));p.set('n',String(state.count));p.set('d',String(state.difficulty));p.set('a',state.answers?'1':'0');p.set('grid',state.grid?'1':'0');p.set('h',state.header?'1':'0');p.set('topics',[...state.selectedTopics].join(','));history.replaceState(null,'',`${location.pathname}?${p.toString()}`);}

/* ===== theme ===== */
const LOCKUP = { pos: 'assets/bcid-supported-v-rgb-pos.svg', rev: 'assets/bcid-supported-v-rgb-rev.svg' };
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
function paintLockup() {
  const t = document.documentElement.dataset.theme;
  const src = (t === 'dark' || (!t && darkMQ.matches)) ? LOCKUP.rev : LOCKUP.pos;
  for (const id of ['bclockup', 'bcmark']) {
    const img = document.getElementById(id);
    if (img) img.src = src;
  }
}
darkMQ.addEventListener('change', paintLockup);

function applyTheme(value) {
  if (value === 'light' || value === 'dark') document.documentElement.dataset.theme = value;
  else delete document.documentElement.dataset.theme;
  try { localStorage.setItem('mw-theme', value); } catch (_) { /* private mode */ }
  paintLockup();
}
function initTheme() {
  let stored = 'auto';
  try { stored = localStorage.getItem('mw-theme') || 'auto'; } catch (_) { /* ignore */ }
  document.querySelectorAll('input[name=thm]').forEach((r) => {
    r.checked = r.value === stored;
    r.addEventListener('change', () => { if (r.checked) applyTheme(r.value); });
  });
  paintLockup();
}

function paintDiff(){document.querySelectorAll('.diff-btn').forEach((x)=>{const active=+x.dataset.diff===state.difficulty;x.setAttribute('aria-pressed',String(active));x.className=`diff-btn py-space-xs px-space-sm rounded-lg font-label-sm text-label-sm transition-colors ${active?'bg-primary text-on-primary':'text-on-surface-variant hover:text-on-surface'}`;});}

/* ===== wiring ===== */
function bindRail() {
  els.count.addEventListener('input', () => { state.count = +els.count.value; els.countDisplay.textContent = state.count; });
  document.getElementById('inc-questions').addEventListener('click', () => { state.count = Math.min(MAX_Q, state.count + 1); els.count.value = state.count; els.countDisplay.textContent = state.count; });
  document.getElementById('dec-questions').addEventListener('click', () => { state.count = Math.max(MIN_Q, state.count - 1); els.count.value = state.count; els.countDisplay.textContent = state.count; });
  document.querySelectorAll('.diff-btn').forEach((b) => b.addEventListener('click', () => {
    state.difficulty = +b.dataset.diff;
    paintDiff();
    syncBadges(null, null);
  }));
  els.optHeader.addEventListener('change', () => { state.header = els.optHeader.checked; syncChrome(); });
  els.optGrid.addEventListener('change', () => { state.grid = els.optGrid.checked; generate(); });
  els.optAnswers.addEventListener('change', () => { state.answers = els.optAnswers.checked; syncChrome(); generate(); });
  els.tabs.forEach((t) => t.addEventListener('click', () => { state.answers = t.dataset.key === 'key'; syncChrome(); generate(); }));
  els.generate.addEventListener('click', () => { state.seed = Date.now() % 1000000; generate(); });
  const doPrint = () => { if (!els.out.children.length) generate(); window.print(); };
  els.print.addEventListener('click', doPrint);
  els.printTop.addEventListener('click', doPrint);
  document.getElementById('load-data-btn').addEventListener('click', () => els.file.click());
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

  state.selectedTopics = new Set(allTopicKeys());
  if (query.get('topics')) {
    state.selectedTopics = new Set(query.get('topics').split(',').map((s) => s.trim()));
  }

  renderGradeChips();
  renderTopicList();
  initTheme();
  bindRail();
  els.count.value = state.count;
  els.countDisplay.textContent = state.count;
  els.optGrid.checked = state.grid;
  els.optHeader.checked = state.header;
  syncChrome();
  syncBadges(null, null);
  paintDiff();
  generate();
}

// module scripts are deferred: KaTeX (deferred too) may still be loading —
// give it one tick before deciding to use the HTML fallback.
if (TEX()) boot();
else window.addEventListener('load', boot, { once: true });
