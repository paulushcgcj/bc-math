/* <topic-section> — WC-2 (AM-7): composes question-blocks, owns its heading and
   print footer. Self-sufficient for its content: given .data it renders heading,
   children (creating + hydrating each <question-block> synchronously), and footer.
   WC-3b: question grid is a real <ol> (role=list for Safari's list-style:none
   semantics strip; start=first global number) with question-blocks wrapped in
   <li class="q-item"> — AT hears "item 7 of 29", pixels stay identical because
   Tailwind preflight already resets ol/li markers/padding. Root class string is byte-identical to the legacy <section class="topic…">
   output (D6) so §5/§6 print + spacing selectors keep matching. No events. */
import { esc } from '../helpers.js';
import './question-block.js';

export class TopicSection extends HTMLElement {
  /** @type {{topic:{n:string},grade:number,multi:boolean,questions:Array,sheetId:string}} */
  set data(d) { this.__d = d; this.render(); }
  get data() { return this.__d; }

  render() {
    const d = this.__d;
    if (!d) return;
    const gt = d.multi
      ? `<span class="gt font-label-sm text-label-sm text-on-primary bg-primary px-space-sm py-px rounded">${esc('Gr ' + d.grade)}</span>`
      : '';
    const ref = d.topic.code || (d.topic.standards && d.topic.standards.length)
      ? `<p class="topic-ref font-label-sm text-label-sm text-on-surface-variant flex flex-wrap items-baseline gap-space-xs">B.C. Mathematics ${esc(String(d.grade))}${d.topic.strand ? ' \u00b7 ' + esc(d.topic.strand) : ''}${d.topic.code ? ' \u00b7 ' + esc(d.topic.code) : ''}${d.topic.standards && d.topic.standards.length ? ' \u00b7 node' + (d.topic.standards.length > 1 ? 's ' : ' ') + esc(d.topic.standards.join(', ')) : ''} \u00b7 <a href="https://curriculum.gov.bc.ca/curriculum/mathematics/${esc(d.grade === 'K' || d.grade === 'k' ? 'k' : String(d.grade))}/core" rel="noopener" target="_blank">curriculum.gov.bc.ca</a></p>`
      : '';
    this.innerHTML = `<h2 class="flex items-center gap-space-sm font-label-sm text-label-sm text-primary uppercase tracking-[0.12em]">${gt}<span>${esc(d.topic.n)}</span></h2>
${ref}<ol class="qgrid list-none flex flex-col gap-space-md" role="list"${d.questions.length ? ` start="${d.questions[0].n}"` : ""}></ol>
<div class="topic-foot flex items-center justify-between pt-space-md border-t border-outline-variant"><span class="font-body-sm text-body-sm text-on-surface-variant">Aligned with the British Columbia Mathematics Curriculum</span><span class="font-label-sm text-label-sm text-on-surface-variant">Sheet #${esc(d.sheetId)}</span></div>`;
    const grid = this.querySelector('.qgrid');
    for (const q of d.questions) {
      const li = document.createElement('li');
      li.className = 'q-item break-inside-avoid';           // WC-3b: list semantics; visual zero (preflight already resets ol/li)
      const qb = document.createElement('question-block');
      qb.className = 'qa break-inside-avoid flex flex-col gap-space-sm'; // D6 class continuity
      li.appendChild(qb);
      grid.appendChild(li);
      qb.data = q; // synchronous render inside the detached tree; attach-ready
    }
  }
}
customElements.define('topic-section', TopicSection);
