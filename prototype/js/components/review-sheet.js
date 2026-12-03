/* <review-sheet> — S-G content component: the optional "explain it first" page printed
   BEFORE the exercises (r=1). Receives presentation-ready data, owns its markup:
   .data = {grade, title, entries:[{n, review}], sheetId} where review is one
   content/review JSON block (what/watch/example/try/tryAnswer, engine ref reserved).
   Entries are looked up by the CONTROLLER (catalog knowledge stays out of components —
   same split as topic-multiselect rows). Topics whose review code is missing degrade to
   just their name — the page never breaks, and T18 audits the shipped prose separately.
   Voice: this file renders; the prose lives in content/review/*.json (single source,
   also read by the MATH docs lane). */
import { esc } from '../helpers.js';

export class ReviewSheet extends HTMLElement {
  connectedCallback() {
    // upgrade-race guard (practice-sheet lesson): if .data was set while this element
    // was still an unknown node (pre-define), render now.
    if (this.__d && !this.childElementCount) this.render();
  }
  set data(d) { this.__d = d; this.render(); }
  get data() { return this.__d; }
  render() {
    const d = this.__d;
    if (!d) return;
    const blocks = d.entries.map((e, i) => {
      const r = e.review;
      if (!r) return '';   // goldfish M2: nulls are filtered upstream; never print apologies
      return `<div class="rv-block break-inside-avoid">
<h3 class="rv-h3 font-title-md text-title-md">${i + 1}. ${esc(e.n)}</h3>${r.title && r.title !== e.n ? `<p class="rv-sub">${esc(r.title)}</p>` : ''}
<p class="rv-what">${esc(r.what)}</p>
<p class="rv-watch"><span class="rv-watch-label">Watch for:</span> ${esc(r.watch)}</p>
<div class="rv-example"><span class="rv-tag">Worked example</span><p class="rv-q">${esc(r.example.q)}</p><ol class="rv-steps">${r.example.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><p class="rv-a">Answer: ${esc(r.example.a)}</p></div>
<div class="rv-try"><span class="rv-tag">Try one</span><p class="rv-q">${esc(r.try)}</p></div>
</div>`;
    }).join('\n');
    const withAns = d.entries.filter((e) => e.review && e.review.tryAnswer);   // numbering matches BLOCKS (goldfish M2)
    this.innerHTML = `<section class="review-sheet">
<h2 class="rv-title font-headline-sm text-headline-sm text-on-surface">Topic Review — ${esc(String(d.grade))}</h2>
${blocks}
${withAns.length ? `<div class="rv-answers break-inside-avoid"><span class="rv-tag">Try-one answers</span><ol class="rv-ans-lines">${withAns.map((e) => `<li>${esc(e.review.tryAnswer)}</li>`).join('')}</ol></div>` : ''}
<div class="rv-foot"><span>Adapted from the B.C. Mathematics Curriculum · curriculum.gov.bc.ca · Sheet #${esc(d.sheetId)}</span></div>
</section>`;
  }
}
customElements.define('review-sheet', ReviewSheet);
