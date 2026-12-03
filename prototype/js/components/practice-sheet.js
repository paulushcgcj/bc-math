/* <practice-sheet> — WC-3a (AM-7 + owner mode doctrine): owns the whole sheet shell —
   header card (eyebrow / #ptitle / #sheet-number), name-date-score band (#ws-head),
   instructions, and the #out mount. Markup captured byte-identically from the retired
   static block (D6: host keeps id="sheet" + class string; theme §5 selectors match
   unchanged). index.html ships this shell as STATIC content for pre-JS paint, so
   connectedCallback must NOT re-render when children exist — instead #ensureExtras adds
   the spice-batch pieces (challenge banner, boss scoreboard) idempotently to whichever
   path built the shell (spice fix 2026-12-03: template-only inserts never appeared
   because the statics-first guard short-circuited the render branch). Children render at
   UPGRADE TIME (import phase), before app.js builds the els registry — ids always resolve.
   Mode/challenge/bosses are component state: .mode claims data-print (sheet-band.css owns
   the rules); .challenge shows the banner (+ body.challenge frame CSS lives in
   css/components/practice-sheet.css); .setBossBoard fills the scoreboard. All setters are
   silent paints — no events, purity rule holds. */
const BANNER = `<div class="chal-banner" id="chal-banner" hidden><span aria-hidden="true">\u26a1</span> CHALLENGE SHEET <span aria-hidden="true">\u26a1</span></div>`;
const BOARD = `<div class="boss-board" id="boss-board" hidden><span class="bb-star" aria-hidden="true">\u2605</span><span id="boss-board-text">Bosses on this sheet: 0 \u2014 how many did you crack?</span><span class="bb-blank">____ / <b id="boss-board-n">0</b></span></div>`;

export class PracticeSheet extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) {
      this.innerHTML = `
            <div class="flex flex-col gap-space-md bg-surface-container-lowest/90 p-space-sm rounded-lg">
              <div class="flex items-center justify-between gap-space-xs">
                <div>
                  <span id="sheet-eyebrow" class="font-label-sm text-label-sm text-primary uppercase tracking-wider">BC
                    Mathematics \u2022 Practice Sheet</span>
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
    this.#ensureExtras();
  }

  /** idempotent: statics-first OR template-rendered hosts both end up complete */
  #ensureExtras() {
    if (!this.querySelector('#chal-banner')) this.insertAdjacentHTML('afterbegin', BANNER);
    if (!this.querySelector('#boss-board')) {
      const out = this.querySelector('#out');
      if (out) out.insertAdjacentHTML('beforebegin', BOARD);
      else this.insertAdjacentHTML('beforeend', BOARD);
    }
  }

  /** 'student' | 'key' — the print/school-mode claim consumed by sheet-band.css */
  set mode(m) { this.__mode = m; this.setAttribute('data-print', m === 'key' ? 'key' : 'none'); }
  get mode() { return this.__mode || 'student'; }

  /** challenge-only mode (spice C): banner visibility; frame CSS keys body.challenge */
  set challenge(on) { this.__chal = !!on; this.#ensureExtras(); this.querySelector('#chal-banner').hidden = !this.__chal; }
  get challenge() { return !!this.__chal; }

  /** mixed-mode scoreboard (spice D): count of tier-3 (boss) questions on this sheet */
  setBossBoard(count) {
    this.#ensureExtras();
    const bb = this.querySelector('#boss-board');
    bb.hidden = !(count > 0);
    this.querySelector('#boss-board-text').textContent = '\u2605 Bosses on this sheet: ' + count + ' \u2014 how many did you crack?';
    this.querySelector('#boss-board-n').textContent = String(count);
  }
}
customElements.define('practice-sheet', PracticeSheet);
