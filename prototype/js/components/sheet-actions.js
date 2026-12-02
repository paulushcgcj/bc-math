/* <sheet-actions> — control component (batch 3): the rail's action card (Generate New
   Sheet / Print this sheet). Stateless by design — it exists so the buttons' markup and
   event plumbing live together and the els bus loses two refs. Events out:
   `generate-request`, `print-request` (bubbling; the controller owns seed mutation,
   generate-if-empty, and window.print()). */
export class SheetActions extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) this.innerHTML = `<section class="flex flex-col gap-space-sm">
<seed-input></seed-input>
            <button id="generate-btn"
              class="w-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg py-space-sm px-space-md rounded-lg shadow-sm flex items-center justify-center gap-space-sm transition-colors"
              type="button"><span aria-hidden="true" class="material-symbols-outlined text-[18px]">refresh</span>Generate New
              Sheet</button>
            <button id="print-btn"
              class="w-full bg-surface-container-lowest border border-outline-variant hover:bg-surface-container-low text-on-surface font-label-lg text-label-lg py-space-sm px-space-md rounded-lg flex items-center justify-center gap-space-sm transition-colors"
              type="button"><span aria-hidden="true" class="material-symbols-outlined text-[18px]">print</span>Print this sheet</button>
          </section>`;
    if (!this.__bound) {
      const fire = (name, id) => {
        const b = this.querySelector('#' + id);
        if (b) b.addEventListener('click', () => this.dispatchEvent(new CustomEvent(name, { bubbles: true })));
      };
      fire('generate-request', 'generate-btn');
      fire('print-request', 'print-btn');
      this.__bound = true;
    }
  }
}
customElements.define('sheet-actions', SheetActions);
