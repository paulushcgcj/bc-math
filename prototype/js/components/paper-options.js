/* <paper-options> — control component (batch 3): the Show Name/Date, Workspace Grid,
   Answer Key checkbox card. Same wrapper pattern (host is layout-dead; the captured
   <section> landmark + all three label rows are verbatim — #opt-header/#opt-grid/
   #opt-answers ids survive for CSS and test hooks).
   State in: .values = {header,grid,answers} (programmatic, silent — boot/syncChrome).
   Events out: `options-change` {header,grid,answers} on user interaction ONLY.
   These are SHEET-content settings — the URL IS their storage (?h= ?grid= ?a=). One exception,
   ratified with S-G: the review toggle also persists as mw-review via the CONTROLLER
   (parent preference = config class); this component still never touches storage itself.
   Which option changed decides regeneration, and that policy stays in the controller
   (grid => generate now; answers => syncChrome+generate; header => chrome only) —
   the component ships state, not app rules. */
export class PaperOptions extends HTMLElement {
  static IDS = ['opt-header', 'opt-grid', 'opt-answers', 'opt-review', 'opt-guide'];
  connectedCallback() {
    if (!this.childElementCount) this.innerHTML = `<section class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
            <span class="font-label-lg text-label-lg text-on-surface">Paper Options</span>
            <div class="flex flex-col gap-space-xs"><span class="font-body-md text-body-md text-on-surface">Paper Size</span><paper-size storage-key="mw-paper"></paper-size></div>
            <label class="flex items-center justify-between gap-space-md py-space-xs cursor-pointer"><span
                class="font-body-md text-body-md text-on-surface">Show Name / Date Header</span><input type="checkbox"
                id="opt-header" class="w-4 h-4 accent-primary" checked></label>
            <label class="flex items-center justify-between gap-space-md py-space-xs cursor-pointer"><span
                class="font-body-md text-body-md text-on-surface">Include Workspace Grid</span><input type="checkbox"
                id="opt-grid" class="w-4 h-4 accent-primary" checked></label>
            <label class="flex items-center justify-between gap-space-md py-space-xs cursor-pointer"><span
                class="font-body-md text-body-md text-on-surface">Toggle Answer Key</span><input type="checkbox"
                id="opt-answers" class="w-4 h-4 accent-primary"></label>
            <label class="flex items-center justify-between gap-space-md py-space-xs cursor-pointer"><span
                class="font-body-md text-body-md text-on-surface">Add Topic Review Page</span><input type="checkbox"
                id="opt-review" class="w-4 h-4 accent-primary"></label>
            <label class="flex items-center justify-between gap-space-md py-space-xs cursor-pointer"><span
                class="font-body-md text-body-md text-on-surface">Add Parent Guide Page</span><input type="checkbox"
                id="opt-guide" class="w-4 h-4 accent-primary"></label>
          </section>`;
    if (!this.__bound) {
      this.addEventListener('change', (e) => {
        const inp = e.target.closest('input[type="checkbox"]');
        if (!inp) return;
        // USER path: adopt the live DOM state (never repaint from stale fields over
        // the click that just happened — that bug ate every toggle silently).
        this.__header = this.querySelector('#opt-header').checked;
        this.__grid = this.querySelector('#opt-grid').checked;
        this.__answers = this.querySelector('#opt-answers').checked;
        this.__review = this.querySelector('#opt-review').checked;
        this.__guide = this.querySelector('#opt-guide').checked;
        this.dispatchEvent(new CustomEvent('options-change', { detail: this.values, bubbles: true }));
      });
      this.__bound = true;
    }
    if (this.__header == null && this.__grid == null && this.__answers == null && this.__review == null && this.__guide == null) {
      // first connect: adopt the static markup state as fields (defaults survive upgrade)
      this.__header = this.querySelector('#opt-header').checked;
      this.__grid = this.querySelector('#opt-grid').checked;
      this.__answers = this.querySelector('#opt-answers').checked;
      this.__review = this.querySelector('#opt-review').checked;
      this.__guide = this.querySelector('#opt-guide').checked;
    } else this.#sync();
  }
  get values() { return { header: this.__header !== false, grid: this.__grid !== false, answers: this.__answers === true, review: this.__review === true, guide: this.__guide === true }; }
  set values(v) {
    this.__header = v.header !== false; this.__grid = v.grid !== false; this.__answers = v.answers === true; this.__review = v.review === true; this.__guide = v.guide === true;
    this.#sync();
  }
  #sync() {
    const set = (id, on) => { const el = this.querySelector('#' + id); if (el) el.checked = !!on; };
    set('opt-header', this.__header !== false);
    set('opt-grid', this.__grid !== false);
    set('opt-answers', this.__answers === true);
    set('opt-review', this.__review === true);
    set('opt-guide', this.__guide === true);
  }
}
customElements.define('paper-options', PaperOptions);
