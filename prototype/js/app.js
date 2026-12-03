/* app.js — production controller for the BC Math Studio single page.
   Owns UI state, binds the config rail, generates sheets through the engine
   modules, and hands content to KaTeX. No demo data lives here: real
   curricula only (window.CURRICULUMS files). */
'use strict';
import { seedStream, R, P } from './prng.js';
import { esc, TEX } from './helpers.js';
import { make } from './templates.js';
import { loadCatalogs, mergedHelpers, resolveTopic, sheetTitles , registry } from './catalog.js';
import './components/practice-sheet.js';
import './components/difficulty-segment.js';
import './components/theme-toggle.js';
import './components/count-stepper.js';
import './components/app-bar.js';
import './components/paper-size.js';
import './components/paper-options.js';
import './components/seed-input.js';   // MUST precede sheet-actions: its template nests <seed-input>
import { rollSeed } from './components/seed-input.js';
import './components/sheet-actions.js';
import './components/grade-rails.js';
import './components/topic-multiselect.js';
import './components/topic-section.js';
import './components/review-sheet.js';
import './components/guide-sheet.js';

const MIN_Q = 1, MAX_Q = 12;
function clampCount(raw){const n=Number(raw);return Math.min(MAX_Q,Math.max(MIN_Q,raw!==null&&Number.isFinite(n)?Math.round(n):5));}
const DIFF_LABEL = { 1: 'Standard', 3: 'Challenge', 0: 'Mixed' };

const query = new URLSearchParams(location.search);

const state = {
  difficulty: +(query.get('d') ?? 0),
  count: clampCount(query.get('n')),
  answers: query.get('a') === '1',
  review: query.get('r') === null ? null : query.get('r') === '1',  // null = defer to stored config at boot
  guide: query.get('g') === null ? null : query.get('g') === '1',
  grid: query.get('grid') !== '0',
  paper: query.get('p') === 'a4' ? 'a4' : 'letter',   // refined in boot (storage ladder)
  header: query.get('h') !== '0',
  seed: (function () { const v = +query.get('s'); return (query.get('s') !== null && Number.isInteger(v) && v > 0 && v <= 999999) ? v : null; })(),  // null => rolled in boot; out-of-shape URL seeds rejected
  selectedTopics: new Set(), // "grade:id" keys
  selectedGrades: new Set(), // grade values as strings
};

const $id = (x) => { const el = document.getElementById(x); if (!el) console.warn('[els] missing id: ' + x); return el; };   // S6: loud-null bus — a missing id is a wiring bug, not a runtime option
const els = (function () {   // S6: property-getter bus — every lookup resolves LIVE, a deleted id warns then reads null; no stale refs
  const G = {
    get badgeDiff() { return $id('preview-badge-diff'); },
    get badgeCount() { return $id('preview-badge-count'); },
    get out() { return $id('out'); },
    get sheet() { return $id('sheet'); },
    get ptot() { return $id('ptot'); },
    get ptitle() { return $id('ptitle'); },
    get wsHead() { return $id('ws-head'); },
    get sheetNumber() { return $id('sheet-number'); },
    get sheetScore() { const h = $id('ws-head'); return h ? h.querySelector('b') : null; },
    get file() { return $id('file'); },
    get curriculaChip() { return $id('curricula-chip'); },
    get paperLabel() { return $id('paper-label'); },
    get countStepper() { return document.querySelector('count-stepper'); },
    get diffSeg() { return document.querySelector('difficulty-segment'); },
    get paperOptions() { return document.querySelector('paper-options'); },
    get paperSize() { return document.querySelector('paper-size'); },
    get sheetActions() { return document.querySelector('sheet-actions'); },
    get seedInput() { return document.querySelector('seed-input'); },
    get gradeRails() { return document.querySelector('grade-rails'); },
    get topicMS() { return document.querySelector('topic-multiselect'); },
  };
  return G;
})();

/* ===== rendering the rail ===== */
function paintGrades() {   // PLAN 17.6/7: the registry is the single source of grade truth
  const reg = registry();
  if (els.gradeRails) els.gradeRails.data = reg;
  const g = els.gradeRails && els.gradeRails.value;
  state.selectedGrades = g != null ? new Set([g]) : new Set(reg.map((r) => r.grade));
  if (els.curriculaChip) {
    const withQ = reg.filter((r) => r.templateCount > 0).length;
    els.curriculaChip.textContent = reg.length > 1 ? reg.length + ' registered · ' + withQ + ' with questions' : (reg[0] ? reg[0].label : 'BC Curricula');
  }
}

function topicRows() {   // catalog KNOWLEDGE stays in the controller; the component gets presentation-ready rows
  const rows = [];
  for (const key of allTopicKeys()) {
    const info = resolveTopic(key);
    if (!info || !state.selectedGrades.has(String(info.grade))) continue;
    rows.push({ key, name: info.topic.n, variants: info.items.length, selected: state.selectedTopics.has(key) });
  }
  return rows;
}
function refreshTopics() { if (els.topicMS) els.topicMS.rows = topicRows(); }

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
  document.body.classList.toggle('challenge', state.difficulty === 3);   // spice C: frame hook for challenge-only sheets
  if (els.sheet) els.sheet.challenge = state.difficulty === 3;           // banner is chrome: lives in syncChrome, paints on mode AND difficulty change
  if (els.paperOptions) els.paperOptions.values = { header: state.header, grid: state.grid, answers: state.answers, review: state.review === true, guide: state.guide === true };  // silent paint (purity)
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
  seedStream(state.seed ?? rollSeed());
  const sheetId = computeSheetId();
  const H = mergedHelpers();
  const keys = allTopicKeys().filter((k) => {
    const info = resolveTopic(k);
    return info && state.selectedGrades.has(String(info.grade)) && state.selectedTopics.has(k);
  });
  const multi = new Set(keys.map((k) => k.split(':')[0])).size > 1;
  const sections = [];
  let n = 0, marks = 0, bosses = 0;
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
      questions.push({ n, text: out.q, marks: out.marks, steps: out.s, answer: out.a, grid: state.grid, keyMode: state.answers, tier: state.difficulty === 0 ? d : 0 });   // spice A: stars only in MIXED mode (challenge sheets wear the frame instead)
      if (d === 3) bosses++;   // spice D tally at the source of truth
      marks += out.marks;
    }
    if (questions.length) {
      const el = document.createElement('topic-section');
      el.className = 'topic flex flex-col gap-space-md';           // D6 host classes
      el.data = { topic: info.topic, grade: info.grade, multi, questions, sheetId };
      sections.push(el);
    }
  }
  if (state.review && sections.length) {
    const bag = window.MATHREVIEWS || {};
    const found = [];
    for (const sec of sections) {
      const dd = sec.data; if (!dd) continue;
      const lib = bag['G' + dd.grade] || bag[String(dd.grade)];
      if (!lib) continue;
      // goldfish M2: compound codes (sv = 'LS-G8-GM-01/03') resolve per segment;
      // topics sharing one standard (fr/oo = CF-01) MERGE into a single block —
      // no duplicated titles, no double answers, no placeholder leakage: entries
      // with no review are DROPPED here, never printed as apologies.
      for (const code of String(dd.topic.code || '').split('/')) {
        const rv = lib[code];
        if (!rv) continue;
        const prev = found.find((f) => f.review === rv && f.grade === dd.grade);
        if (prev) { if (!prev.names.includes(dd.topic.n)) prev.names.push(dd.topic.n); }
        else found.push({ names: [dd.topic.n], review: rv, grade: dd.grade });
      }
    }
    if (found.length) {
      const entries = found.map((f) => ({ n: f.names.join(' + '), review: f.review }));
      const rs = document.createElement('review-sheet');
      const grades = [...new Set(found.map((f) => f.grade))];
      rs.data = { grade: grades.map((g) => (String(g) === 'K' ? 'K' : 'Grade ' + g)).join(' + '), title: (document.getElementById('ptitle') || {}).textContent || 'Math Practice', entries, sheetId };
      sections.unshift(rs);
    }
  }
  if (state.guide) {
    const gs = document.createElement('guide-sheet');
    sections.push(gs);
  }
  els.out.replaceChildren(...sections);
  if (els.sheet) els.sheet.mode = state.answers ? 'key' : 'student';  // WC-3a: mode is component state; sheet-band.css owns the rules
  if (els.sheet) els.sheet.setBossBoard(state.difficulty === 0 ? bosses : 0);   // data-side (generate)
  if (!sections.length) els.out.innerHTML = '<p class="text-on-surface-variant">Pick at least one topic, then press Generate New Sheet.</p>';
  // WC-2: each <topic-section> already hydrated its question-blocks synchronously (H5);
  // one shared KaTeX pass over the live tree follows in the same tick.
  renderMath(els.out);
  syncBadges(n, marks);
  syncUrl();
}
function syncUrl(){const p=new URLSearchParams();p.set('s',String(state.seed));p.set('n',String(state.count));p.set('d',String(state.difficulty));p.set('a',state.answers?'1':'0');p.set('r',state.review?'1':'0');p.set('g',state.guide?'1':'0');p.set('grid',state.grid?'1':'0');p.set('h',state.header?'1':'0');p.set('p',String(state.paper));p.set('topics',[...state.selectedTopics].join(','));history.replaceState(null,'',`${location.pathname}?${p.toString()}`);}


/* ===== wiring ===== */
function bindRail() {
  els.countStepper.addEventListener('change', (e) => { state.count = e.detail.value; });  // deferred regen (AM-1)
  els.diffSeg.addEventListener('change', (e) => { state.difficulty = e.detail.value; syncChrome(); syncBadges(null, null); });   // chrome includes challenge frame+banner (spice fix)  // deferred regen (AM-1): chrome only
  els.paperOptions.addEventListener('options-change', (e) => {   // per-option regen policy stays in the controller (AM-1)
    const v = e.detail;
    // ALL diffs computed BEFORE any state mutation (guide insert once used guideChanged
    // above its const declaration -> TDZ ReferenceError killed every paper-options toggle;
    // owner-reported 2026-12-03. Runtime click-test in T22 is the permanent net.)
    const gridChanged = v.grid !== state.grid;
    const answersChanged = v.answers !== state.answers;
    const reviewChanged = v.review !== state.review;
    const guideChanged = v.guide !== state.guide;
    state.header = v.header; state.grid = v.grid; state.answers = v.answers; state.review = v.review; state.guide = v.guide;
    if (reviewChanged) { try { localStorage.setItem('mw-review', v.review ? '1' : '0'); } catch (_) {} }   // parent preference = config class
    if (guideChanged) { try { localStorage.setItem('mw-guide', v.guide ? '1' : '0'); } catch (_) {} }
    if (gridChanged) generate();
    else if (answersChanged || reviewChanged || guideChanged) { syncChrome(); generate(); }   // guide is a content change too (trigger restored — TDZ rewrite had dropped it)
    else syncChrome();
  });
  els.gradeRails.addEventListener('grade-change', (e) => {
    state.selectedGrades = new Set([e.detail.grade]);   // PLAN 17.6: single grade drives the topic filter
    refreshTopics();   // NO sheet regen (AM-1)
  });
  els.topicMS.addEventListener('topic-toggle', (e) => {
    const k = e.detail.key;
    if (state.selectedTopics.has(k)) state.selectedTopics.delete(k); else state.selectedTopics.add(k);
    refreshTopics();
  });
  els.topicMS.addEventListener('topics-select', (e) => {
    if (e.detail.mode === 'all') topicRows().forEach((r) => state.selectedTopics.add(r.key));
    else state.selectedTopics.clear();
    refreshTopics();
  });
  els.paperSize.addEventListener('paper-change', (e) => { state.paper = e.detail.value; syncPaper(); syncUrl(); });  // repagination is print-native: no regen needed
  els.sheetActions.addEventListener('generate-request', () => { state.seed = rollSeed(); els.seedInput.value = state.seed; generate(); });
  els.seedInput.addEventListener('seed-change', (e) => { state.seed = +e.detail.value; generate(); });   // PLAN 17.1: typing/rolling a seed IS 'give me this sheet' (explicit regen, AM-1 exception class)
  const hb = $id('marks-help-btn');
  if (hb) {
    const close = () => { $id('marks-help-tip').classList.add('hidden'); hb.setAttribute('aria-expanded', 'false'); };
    hb.addEventListener('click', () => {
      const open = hb.getAttribute('aria-expanded') === 'true';
      if (open) close();
      else { $id('marks-help-tip').classList.remove('hidden'); hb.setAttribute('aria-expanded', 'true'); }
    });
    hb.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); hb.focus(); } });
    document.addEventListener('click', (e) => { if (!e.composedPath().includes(hb) && hb.getAttribute('aria-expanded') === 'true') close(); });
    hb.addEventListener('blur', () => setTimeout(() => { if (!hb.matches(':hover')) close(); }, 150));   // hover-intent grace so the tip is readable
  }
  const doPrint = () => { generate(); window.print(); };   // owner fix 2026-12-03: Print commits pending rail settings (count/difficulty) with the SAME seed — deterministic, idempotent when nothing changed, and never prints a stale sheet
  els.sheetActions.addEventListener('print-request', doPrint);
  $id('load-data-btn').addEventListener('click', () => els.file.click());
  els.file.addEventListener('change', (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        new Function(reader.result)();
        paintGrades();
        state.selectedTopics = new Set([...state.selectedTopics, ...allTopicKeys()]);   // newly registered grade's topics join selected (boot semantics)
        refreshTopics();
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
  else els.countStepper.value = state.count;                             // URL-wins; programmatic set never persists
  if (query.get('d') === null) state.difficulty = els.diffSeg.value;   // storage-wins (component hydrated itself)
  els.diffSeg.value = state.difficulty;                                 // URL-wins / normalize; programmatic set never persists
  paintGrades();   // C: grade first (registry select), THEN grade-scoped topic defaults
  state.selectedTopics = new Set(allTopicKeys().filter((k) => state.selectedGrades.has(k.split(':')[0])));
  if (query.get('topics')) {
    state.selectedTopics = new Set(query.get('topics').split(',').map((s) => s.trim()));
    // C integration fix: TOPICS IMPLY GRADES. A deep link's topic list overrides the
    // single-select default, else the selected grade filters cross-grade links to zero
    // (regression caught by gate: 29pp pinned link printed 1 page).
    const gs = [...new Set([...state.selectedTopics].map((k) => k.split(':')[0]))];
    if (gs.length) {
      state.selectedGrades = new Set(gs);
      if (els.gradeRails) els.gradeRails.value = gs.sort((x, y) => (+x || 99) - (+y || 99))[0];  // anchor the select to a present grade (silent paint)
    }
  }

  refreshTopics();
  bindRail();
  if (state.review === null) { try { state.review = localStorage.getItem('mw-review') === '1'; } catch (_) { state.review = false; } }   // URL > mw-review > off
  if (state.guide === null) { try { state.guide = localStorage.getItem('mw-guide') === '1'; } catch (_) { state.guide = false; } }
  if (query.get('p') === null) state.paper = els.paperSize.value;   // storage ladder
  els.paperSize.value = state.paper;                                          // URL wins; never persists
  syncPaper();
  if (state.seed == null) state.seed = rollSeed();
  els.seedInput.value = state.seed;
  syncChrome();
  syncBadges(null, null);
  generate();
}

// module scripts are deferred: KaTeX (deferred too) may still be loading —
// give it one tick before deciding to use the HTML fallback.
if (TEX()) boot();
else window.addEventListener('load', boot, { once: true });
