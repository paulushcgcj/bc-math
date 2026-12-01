/* builder.js — Worksheet Builder controller: binds the config rail to shared state
   and re-renders the live paper preview. */
'use strict';
import { topicsOf } from './curriculum.js';
import { S, currentTopic, problem, sheetName, stateQuery } from './state.js';
import { $ } from './dom.js';

const MIN_Q = 4, MAX_Q = 12;

const TOPIC_ROW = (t, i, selected) => selected
  ? `<button class="topic-btn text-left px-space-md py-space-sm rounded-lg bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg transition-colors flex items-center justify-between" data-topic="${t.n}" data-i="${i}" type="button"><span class="truncate">${t.n}</span><span class="material-symbols-outlined text-[18px] shrink-0">check_circle</span></button>`
  : `<button class="topic-btn text-left px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-body-md text-body-md transition-colors flex items-center justify-between" data-topic="${t.n}" data-i="${i}" type="button"><span class="truncate">${t.n}</span></button>`;

const SHEET_GRID_STYLE =
  'linear-gradient(to right, rgba(195,198,208,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(195,198,208,0.22) 1px, transparent 1px)';

export function initBuilder() {
  const els = {
    topicList: $('topic-list'), grade: $('grade-select'), problems: $('problems-container'),
    slider: $('question-slider'), count: $('question-count-display'), badgeCount: $('preview-badge-count'),
    badgeDiff: $('preview-badge-diff'), sheet: $('worksheet-sheet'), header: $('name-date-header'),
    title: $('sheet-title'), eyebrow: $('sheet-eyebrow'), num: $('sheet-number'),
    inc: $('inc-questions'), dec: $('dec-questions'),
    optHeader: $('opt-header'), optGrid: $('opt-grid'), optAnswers: $('opt-answers'),
    generate: $('generate-btn'), printable: $('print-view-btn'),
  };
  els.grade.value = S.grade;
  els.optHeader.checked = S.header;
  els.optGrid.checked = S.grid;
  els.optAnswers.checked = S.answers;

  function renderTopics() {
    const topics = topicsOf(S.grade);
    if (!topics.length) {
      els.topicList.innerHTML = '<div class="px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant font-body-md text-body-md">Topics for this course are coming soon.</div>';
      return;
    }
    els.topicList.innerHTML = topics.map((t, i) => TOPIC_ROW(t, i, i === S.topic)).join('');
  }

  function renderProblems() {
    let html = '';
    for (let i = 0; i < S.count; i++) {
      const p = problem(i);
      if (!p) break;
      html += `<div class="bg-surface-container-lowest/85 rounded-lg p-space-md flex flex-col justify-between min-h-[130px] shadow-sm">
        <div class="flex items-baseline gap-space-sm">
          <span class="font-label-lg text-label-lg text-primary">${i + 1}.</span>
          <span class="font-math-md text-math-md text-on-surface tracking-tight">${p.q}: ${p.eq}</span>
        </div>
        <div class="mt-space-md flex items-center justify-end">${S.answers ? `<span class="font-math-sm text-math-sm bg-primary-fixed text-on-primary-fixed px-space-sm py-space-xs rounded">Ans: ${p.ans}</span>` : ''}</div>
      </div>`;
    }
    els.problems.innerHTML = html;
    els.count.textContent = S.count;
    els.slider.value = S.count;
    els.badgeCount.textContent = `${S.count} Question${S.count > 1 ? 's' : ''}`;
    els.title.textContent = sheetName();
    if (els.eyebrow) els.eyebrow.textContent = 'BC Mathematics • Practice Sheet';
    els.num.textContent = `Sheet #BC-${S.grade}${String((S.seed * 7 + S.topic * 13) % 1000).padStart(3, '0')}`;
  }

  function renderDiff() {
    document.querySelectorAll('.diff-btn').forEach((b) => {
      const active = b.dataset.diff === S.difficulty;
      b.className = `diff-btn py-space-xs px-space-sm rounded-lg font-label-sm text-label-sm transition-colors ${active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'}`;
    });
    els.badgeDiff.textContent = S.difficulty;
  }

  function syncChrome() {
    els.sheet.style.backgroundImage = S.grid ? SHEET_GRID_STYLE : 'none';
    els.header.style.display = S.header ? 'grid' : 'none';
  }

  els.grade.addEventListener('change', () => { S.grade = els.grade.value; S.topic = 0; renderTopics(); renderProblems(); });
  els.topicList.addEventListener('click', (e) => {
    const row = e.target.closest('.topic-btn');
    if (!row) return;
    S.topic = +row.dataset.i;
    renderTopics();
    renderProblems();
  });
  document.querySelectorAll('.diff-btn').forEach((b) => b.addEventListener('click', () => { S.difficulty = b.dataset.diff; renderDiff(); renderProblems(); }));
  els.slider.addEventListener('input', () => { S.count = +els.slider.value; renderProblems(); });
  els.inc.addEventListener('click', () => { if (S.count < MAX_Q) { S.count++; renderProblems(); } });
  els.dec.addEventListener('click', () => { if (S.count > MIN_Q) { S.count--; renderProblems(); } });
  els.optHeader.addEventListener('change', () => { S.header = els.optHeader.checked; syncChrome(); });
  els.optGrid.addEventListener('change', () => { S.grid = els.optGrid.checked; syncChrome(); });
  els.optAnswers.addEventListener('change', () => { S.answers = els.optAnswers.checked; renderProblems(); });
  els.generate.addEventListener('click', () => { S.seed++; renderProblems(); });
  els.printable.addEventListener('click', () => {
    const page = S.answers ? 'answer-key.html?' : 'student-sheet.html?';
    location.href = page + stateQuery();
  });

  syncChrome();
  renderTopics();
  renderDiff();
  renderProblems();
}
