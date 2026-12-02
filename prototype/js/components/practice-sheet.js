/* <practice-sheet> — WC-3a (AM-7 + owner mode doctrine): owns the whole sheet shell —
   header card (eyebrow / #ptitle / #sheet-number), name-date-score band (#ws-head),
   instructions, and the #out mount. Markup captured byte-identically from the retired
   static block (D6: host keeps id="sheet" + class string; print chains #sheet>div:last-child
   and theme §5 selectors match unchanged). Children render at UPGRADE TIME, which runs
   during app.js's import phase — before its body builds the els registry, so every id
   still exists when $id queries. Mode is component state: .mode setter claims data-print
   on the host; css/components/sheet-band.css (linked after print.css) resolves visibility. Text
   patching stays via ids (syncChrome writes els.ptitle etc. — same contract, zero churn).
   ol/li list semantics deferred to WC-3b (no structural stacks mid-baseline-transition). */
export class PracticeSheet extends HTMLElement {
  connectedCallback() {
    if (this.childElementCount) return;             // idempotent upgrade
    this.innerHTML = `
            <div class="flex flex-col gap-space-md bg-surface-container-lowest/90 p-space-sm rounded-lg">
              <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-space-xs">
                <div>
                  <span id="sheet-eyebrow" class="font-label-sm text-label-sm text-primary uppercase tracking-wider">BC
                    Mathematics • Practice Sheet</span>
                  <h1 class="font-headline-md text-headline-md text-on-surface mt-space-xs" id="ptitle">BC Grade 8 Math
                    Practice</h1>
                </div>
                <span id="sheet-number" class="font-math-sm text-math-sm text-on-surface-variant shrink-0">Sheet
                  #BC-8000</span>
              </div>
              <p class="ws-meta flex flex-wrap gap-space-lg items-baseline justify-between bg-surface-container-low/70 px-space-md py-space-sm rounded"
                id="ws-head"><span class="flex items-baseline gap-space-sm"><span
                    class="font-label-sm text-label-sm text-on-surface-variant">Name:</span><span
                    class="fill"></span></span><span class="flex items-baseline gap-space-sm"><span
                    class="font-label-sm text-label-sm text-on-surface-variant">Date:</span><span
                    class="fill"></span></span><span class="flex items-baseline gap-space-sm"><span
                    class="font-label-sm text-label-sm text-on-surface-variant">Score:</span><span
                    class="fill sc"></span>&nbsp;/&nbsp;<b class="font-math-sm text-math-sm">0</b></span></p>
            </div>
            <p class="sheet-instructions font-body-sm text-body-sm text-on-surface-variant">Show all steps clearly in
              the workspace provided. Exact answers are preferred over rounded decimals.</p>
            <div id="out" class="relative z-10 flex flex-col gap-space-lg"></div>`;
  }
  /** 'student' | 'key' — the print/school-mode claim consumed by sheet-band.css */
  set mode(m) { this.__mode = m; this.setAttribute('data-print', m === 'key' ? 'key' : 'none'); }
  get mode() { return this.__mode || 'student'; }
}
customElements.define('practice-sheet', PracticeSheet);
