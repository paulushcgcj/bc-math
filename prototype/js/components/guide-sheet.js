/* <guide-sheet> — parent guide, printed LAST on request (g=1, persisted as mw-guide).
   Why a page and not a tooltip: paper has no hover. This is the page for the parent who
   (perfectly reasonably) forgets how the sheet works between print runs. Static prose,
   owned here; not curriculum content, so it lives with the component rather than in
   content/review/. Voice: plain, warm, short sections — it must scan in under a minute.
   [N marks] stays the notation (tests + parity key on it); the guide explains it. */
const SECTIONS = [
  ['What this sheet is', 'Practice questions grouped by topic. Every topic starts on a fresh page, and every question shows its point value, like [2 marks]. The score at the top of the sheet is the sum of all of them.'],
  ['Grading without tears', 'Grade one question at a time — the bracketed marks tell you what each is worth. Partial method deserves partial marks: a right method with a slip in the arithmetic is worth most of the points.'],
  ['The graph-paper box', 'It is the working space, not decoration. Encourage writing every step inside it. When you check the work, look at the steps first and the answer last — steps reveal what is understood.'],
  ['Answer key', 'Tick Toggle Answer Key (or open the sheet URL with a=1) and the printed sheet gains worked answers under each question. Use it as a teaching guide: read a step together, then ask for the next one.'],
  ['Printing the same sheet again', 'The sheet ID and the number in the web address after s= are its seed. Same seed = the same sheet, forever. Share the whole web address to send an exact copy to the other parent.'],
  ['A new sheet', 'Press Generate New Sheet for fresh questions. Changed difficulty or question count since then? Printing still picks those changes up first — same seed, same questions, never a stale sheet.'],
  ['Paper size and review page', 'Letter or A4 changes only the print geometry, never the content. Add Topic Review Page puts a short explanation and a worked example for every topic before the exercises — the forgot-it page.'],
  ['Where the questions come from', 'Topics follow the B.C. Mathematics Curriculum. Each topic line on the sheet names its learning standard and node number, and on screen links to the curriculum page, if you want to see the official wording.'],
  ['A suggested routine', 'Fifteen minutes, three to five questions, let your kid pick which topic runs first. Praise method even when the answer misses — method is what carries to the harder ones.'],
];

export class GuideSheet extends HTMLElement {
  connectedCallback() {
    if (this.childElementCount) return;
    this.innerHTML = `<section class="guide-sheet">
<h2 class="gv-title font-headline-sm text-headline-sm text-on-surface">Parent Guide</h2>
${SECTIONS.map(([t, b]) => `<div class="gv-block break-inside-avoid"><h3 class="gv-h3 font-title-md text-title-md">${esc(t)}</h3><p class="gv-body font-body-md text-body-md">${esc(b)}</p></div>`).join('\n')}
<div class="gv-foot"><span>BC Math Studio · printable forever · curriculum.gov.bc.ca</span></div>
</section>`;
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  }
}
customElements.define('guide-sheet', GuideSheet);
