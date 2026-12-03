/* <question-block> — WC-1 (AM-7 atom).
   Self-sufficient for its content (owner principle 2): consumes ONE property,
   renders its DOM synchronously on set (H5 KaTeX/print-race contract), never
   reads globals. State flows only through .data (property API, never attrs — L1).
   Class strings are byte-identical to the legacy sheet.js template so every
   math.css §3/§5/§6 selector keeps matching (D6). No events: it has no user input. */
export const GRID_STYLE =
  'background-image: linear-gradient(to right, var(--ws-grid, rgba(195,198,208,0.25)) 1px, transparent 1px), linear-gradient(to bottom, var(--ws-grid, rgba(195,198,208,0.25)) 1px, transparent 1px); background-size: 16px 16px;';

export class QuestionBlock extends HTMLElement {
  /** @type {{n:number,text:string,marks:number,steps:string[],answer:string,grid:boolean,keyMode:boolean,tier?:number}} */
  set data(d) { this.__d = d; this.render(); }
  get data() { return this.__d; }

  render() {
    const d = this.__d;
    if (!d) return;
    const box = d.keyMode ? '' : (d.grid
      ? `<div class="space workspace-box ml-8 h-24 rounded bg-surface-container-low/40" data-grid="1" style="${GRID_STYLE}"></div>`
      : `<div class="space workspace-box ml-8 h-24 rounded border border-outline-variant/60" data-grid="0"></div>`);
    const sol = d.keyMode
      ? `<div class="sol flex flex-col gap-space-sm bg-surface-container-low/30 rounded-xl p-space-md ml-8">
<div class="solution-steps pl-space-lg flex flex-col gap-space-xs text-primary">${d.steps.map((s) => `<div class="font-math-md text-math-md">${s}</div>`).join('')}</div>
<div class="pl-space-lg pt-space-xs flex items-center gap-space-sm"><span class="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">Answer</span><span class="bg-primary-fixed text-on-primary-fixed font-math-md text-math-md px-space-md py-space-xs rounded-lg shadow-sm font-medium">${d.answer}</span></div>
</div>`
      : '';
    this.innerHTML = `<div class="flex items-start justify-between gap-space-md">
<div class="flex items-baseline gap-space-sm">
<span class="font-label-lg text-label-lg text-primary w-6 shrink-0">${d.n}.</span>
<p class="font-body-lg text-body-lg text-on-surface">${d.text}</p>
</div>
<span class="marks font-label-sm text-label-sm text-on-surface-variant shrink-0">[${d.marks} mark${d.marks > 1 ? 's' : ''}]</span>${d.tier >= 3 ? `<span class="stars" role="img" aria-label="Boss question, three stars">★★★</span>` : d.tier === 2 ? `<span class="stars" role="img" aria-label="Spicy question, two stars">★★</span>` : ''}
</div>
${box}
${sol}`;
  }
}
customElements.define('question-block', QuestionBlock);
