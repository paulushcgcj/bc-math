/* student.js — Student Sheet (printable view): renders questions from shared state,
   toolbar toggles stay local to the page. */
'use strict';
import { S, problem } from './state.js';
import { $, eqChip, gridBox, plainBox, ansChip, setSheetTitles } from './dom.js';

function renderProblems() {
  const box = $('problems');
  if (!box) return;
  const html = [];
  for (let i = 0; i < S.count; i++) {
    const p = problem(i);
    if (!p) break;
    html.push(`<section class="flex flex-col gap-space-sm">
<div class="flex items-baseline gap-space-sm">
<span class="font-label-lg text-label-lg text-primary w-6 shrink-0">${i + 1}.</span>
<p class="font-body-lg text-body-lg text-on-surface">${p.q}: ${eqChip(p.eq)}</p>
</div>
${S.grid ? gridBox() : plainBox()}
${S.answers ? `<div class="ml-8 self-start">${ansChip(p.ans)}</div>` : ''}
</section>`);
  }
  box.innerHTML = html.join('') || '<p class="text-on-surface-variant">No topics for this course yet.</p>';
  setSheetTitles();
}

function bindToolbar() {
  const gridToggle = $('gridlinesToggle');
  if (gridToggle) gridToggle.addEventListener('click', () => {
    S.grid = !S.grid;
    gridToggle.setAttribute('aria-pressed', String(S.grid));
    gridToggle.classList.toggle('bg-primary-fixed', S.grid);
    gridToggle.classList.toggle('text-on-primary-fixed', S.grid);
    gridToggle.classList.toggle('bg-surface-container-low', !S.grid);
    gridToggle.classList.toggle('text-on-surface', !S.grid);
    renderProblems();
  });

  for (const id of ['downloadPdfBtn', 'printSheetBtn']) {
    const btn = $(id);
    if (btn) btn.addEventListener('click', () => window.print());
  }

  const paperBtn = $('paperSizeBtn');
  if (paperBtn) paperBtn.addEventListener('click', () => {
    const label = $('paperSizeLabel');
    label.textContent = label.textContent.includes('A4') ? 'Letter (8.5" × 11")' : 'A4 (210 × 297 mm)';
  });
}

export function initStudent() {
  bindToolbar();
  renderProblems();
}
