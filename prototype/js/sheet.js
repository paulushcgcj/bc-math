/* sheet.js — renders the live sheet DOM. Class strings follow the approved
   Stitch mock (ui/builder.html) verbatim; print + dark behaviour is math.css's job. */
'use strict';
import { esc } from './helpers.js';

const GRID_STYLE =
  'background-image: linear-gradient(to right, var(--ws-grid, rgba(195,198,208,0.25)) 1px, transparent 1px), linear-gradient(to bottom, var(--ws-grid, rgba(195,198,208,0.25)) 1px, transparent 1px); background-size: 16px 16px;';

/** One question block: number + stem + workspace + (key card when in answer mode). */
function questionHtml({ n, text, marks, steps, answer, grid, keyMode }) {
  // Answer-key view replaces the writing space with the worked solution: no empty box.
  const box = keyMode
    ? ''
    : (grid
      ? `<div class="space workspace-box ml-8 h-24 rounded bg-surface-container-low/40" data-grid="1" style="${GRID_STYLE}"></div>`
      : `<div class="space workspace-box ml-8 h-24 rounded border border-outline-variant/60" data-grid="0"></div>`);
  const marksBadge = `<span class="marks font-label-sm text-label-sm text-on-surface-variant shrink-0">[${marks} mark${marks > 1 ? 's' : ''}]</span>`;
  const sol = keyMode
    ? `<div class="sol flex flex-col gap-space-sm bg-surface-container-low/30 rounded-xl p-space-md ml-8">
<div class="solution-steps pl-space-lg flex flex-col gap-space-xs text-primary">${steps.map((s) => `<div class="font-math-md text-math-md">${s}</div>`).join('')}</div>
<div class="pl-space-lg pt-space-xs flex items-center gap-space-sm"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Answer</span><span class="bg-primary-fixed text-on-primary-fixed font-math-md text-math-md px-space-md py-space-xs rounded-lg shadow-sm font-medium">${answer}</span></div>
</div>`
    : '';
  return `<div class="qa break-inside-avoid flex flex-col gap-space-sm">
<div class="flex items-start justify-between gap-space-md">
<div class="flex items-baseline gap-space-sm">
<span class="font-label-lg text-label-lg text-primary w-6 shrink-0">${n}.</span>
<p class="font-body-lg text-body-lg text-on-surface">${text}</p>
</div>
${marksBadge}
</div>
${box}
${sol}
</div>`;
}

/** A whole topic section; when multi, h2 gains the grade chip. */
export function topicSectionHtml({ topic, grade, multi, startNumber, questions, sheetId }) {
  const rows = questions
    .map((q, i) => questionHtml({ n: startNumber + i, grid: q.grid, keyMode: q.keyMode, ...q }))
    .join('');
  const gt = multi ? `<span class="gt font-label-sm text-label-sm text-on-primary bg-primary px-space-sm py-px rounded">${esc('Gr ' + grade)}</span>` : '';
  return `<section class="topic flex flex-col gap-space-md">
<h2 class="flex items-center gap-space-sm font-label-sm text-label-sm text-primary uppercase tracking-[0.12em]">${gt}<span>${esc(topic.n)}</span></h2>
<div class="qgrid flex flex-col gap-space-md">${rows}</div>
<div class="topic-foot flex items-center justify-between pt-space-md border-t border-outline-variant"><span class="font-body-sm text-body-sm text-on-surface-variant">Aligned with the British Columbia Mathematics Curriculum</span><span class="font-label-sm text-label-sm text-on-surface-variant">Sheet #${sheetId}</span></div>
</section>`;
}
