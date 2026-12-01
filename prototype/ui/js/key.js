/* key.js — Answer Key view: worked solutions with marks, answer chips, step toggling. */
'use strict';
import { S, problem } from './state.js';
import { $, setSheetTitles } from './dom.js';

const MARKS_PER_QUESTION = 2; // demo; real marks arrive with the engine data

function cardHtml(i, p) {
  const steps = p.steps.map((s) => `<div class="font-math-md text-math-md">${s}</div>`).join('');
  return `<div class="flex flex-col gap-space-sm bg-surface-container-low/30 rounded-xl p-space-md">
<div class="flex items-start justify-between gap-space-md">
<div class="flex items-baseline gap-space-sm">
<span class="font-math-md text-math-md text-primary font-medium">${String(i + 1).padStart(2, '0')}.</span>
<p class="font-body-lg text-body-lg text-on-surface">${p.q}: <span class="font-math-md text-math-md ml-1">${p.eq}</span></p>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant shrink-0">[${MARKS_PER_QUESTION} marks]</span>
</div>
<div class="solution-steps pl-space-lg flex flex-col gap-space-xs text-primary">${steps}</div>
<div class="pl-space-lg pt-space-xs flex items-center">
<span class="bg-primary-fixed text-on-primary-fixed font-math-md text-math-md px-space-md py-space-xs rounded-lg shadow-sm font-medium">${p.ans}</span>
</div>
</div>`;
}

function renderProblems() {
  const box = $('problems');
  if (!box) return;
  const html = [];
  for (let i = 0; i < S.count; i++) {
    const p = problem(i);
    if (!p) break;
    html.push(cardHtml(i, p));
  }
  box.innerHTML = html.join('') || '<p class="text-on-surface-variant">No topics for this course yet.</p>';
  setSheetTitles();
}

function bindToolbar() {
  let stepsVisible = true;
  const stepsBtn = $('toggle-steps-btn');
  if (stepsBtn) stepsBtn.addEventListener('click', () => {
    stepsVisible = !stepsVisible;
    document.querySelectorAll('.solution-steps').forEach((el) => el.classList.toggle('hidden', !stepsVisible));
  });

  const gridBtn = $('toggle-grid-btn');
  const overlay = $('paper-grid-overlay');
  if (gridBtn && overlay) gridBtn.addEventListener('click', () => overlay.classList.toggle('hidden'));

  const printBtn = [...document.querySelectorAll('button')].find((b) => /Print Answer Key/i.test(b.textContent));
  if (printBtn) printBtn.addEventListener('click', () => window.print());
}

export function initKey() {
  bindToolbar();
  renderProblems();
}
