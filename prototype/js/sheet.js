/* sheet.js — section scaffolds. Since WC-1 the question markup itself lives in
   <question-block> (js/components/question-block.js); this file only lays the
   topic skeleton and the placeholders the controller hydrates afterwards.
   Class strings byte-identical to pre-WC markup (D6). */
import { esc } from './helpers.js';

/** A topic section: heading, N empty question-block placeholders, print footer. */
export function topicSectionHtml({ topic, grade, multi, count, sheetId }) {
  const gt = multi ? `<span class="gt font-label-sm text-label-sm text-on-primary bg-primary px-space-sm py-px rounded">${esc('Gr ' + grade)}</span>` : '';
  const placeholders = '<question-block class="qa break-inside-avoid flex flex-col gap-space-sm"></question-block>'.repeat(count);
  return `<section class="topic flex flex-col gap-space-md">
<h2 class="flex items-center gap-space-sm font-label-sm text-label-sm text-primary uppercase tracking-[0.12em]">${gt}<span>${esc(topic.n)}</span></h2>
<div class="qgrid flex flex-col gap-space-md">${placeholders}</div>
<div class="topic-foot flex items-center justify-between pt-space-md border-t border-outline-variant"><span class="font-body-sm text-body-sm text-on-surface-variant">Aligned with the British Columbia Mathematics Curriculum</span><span class="font-label-sm text-label-sm text-on-surface-variant">Sheet #${sheetId}</span></div>
</section>`;
}
