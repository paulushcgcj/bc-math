/* <app-bar> — control component (batch 3): the fixed site header. Wraps the captured
   verbatim <header class="no-print fixed…"> landmark in a visually dead host (custom
   elements cannot BE landmarks; the inner tag keeps print's .no-print hook, §4b
   .tab-btn hit targets, and the a11y tree byte-identical). The nested <theme-toggle>
   markup is part of the capture — the component only PLACES it; import order makes
   theme-toggle resolve before upgrade renders it into the tree.
   State in: .mode ('student'|'key') — paints tabs exactly as syncChrome used to
   (classList toggles, aria-current). Events out: mode-change {mode} on user tab click
   (programmatic sets stay silent — purity rule), print-request when Print/Export is
   clicked (controller owns the generate-if-empty + window.print() choreography). */
export class AppBar extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) this.innerHTML = `<header class="no-print fixed top-0 w-full z-50 bg-surface/90 border-b border-outline-variant">\n
    <div class="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between gap-gutter">
      <div class="flex items-center gap-space-sm">
        <span class="font-headline-sm text-headline-sm text-on-surface tracking-tight">BC Math Studio</span>
      </div>
      <nav class="hidden md:flex items-center gap-space-sm" aria-label="Views">
        <button type="button"
          class="tab-btn px-space-md py-space-xs rounded-lg font-label-lg text-label-lg transition-colors"
          data-key="student" aria-current="page">Student Sheet</button>
        <button type="button"
          class="tab-btn px-space-md py-space-xs rounded-lg font-label-lg text-label-lg transition-colors"
          data-key="key">Answer Key</button>
      </nav>
      <div class="flex items-center gap-space-md">
        <theme-toggle class="thm hidden sm:flex items-center gap-space-xs bg-surface-container-low rounded-lg p-space-xs" role="radiogroup"
          aria-label="Color theme"></theme-toggle>
        <button type="button" id="print-top"
          class="bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg px-space-md py-space-xs rounded-lg flex items-center gap-space-xs transition-colors"><span aria-hidden="true"
            class="material-symbols-outlined text-[18px]">print</span>Print / Export PDF</button>
      </div>
    </div>
  </header>`;
    if (!this.__bound) {
      this.querySelectorAll('.tab-btn').forEach((t) => t.addEventListener('click', () => {
        const mode = t.dataset.key === 'key' ? 'key' : 'student';
        if (mode === this.mode) return;
        this.__mode = mode;                        // paint WITHOUT firing (controller will set it back via syncChrome anyway)
        this.#paint();
        this.dispatchEvent(new CustomEvent('mode-change', { detail: { mode }, bubbles: true }));
      }));
      const pt = this.querySelector('#print-top');
      if (pt) pt.addEventListener('click', () => this.dispatchEvent(new CustomEvent('print-request', { bubbles: true })));
      this.__bound = true;
    }
    this.#paint();
  }
  set mode(m) { this.__mode = m; this.#paint(); }
  get mode() { return this.__mode || 'student'; }
  #paint() {
    this.querySelectorAll('.tab-btn').forEach((t) => {
      const active = t.dataset.key === (this.__mode || 'student');
      t.classList.toggle('bg-primary', active);
      t.classList.toggle('text-on-primary', active);
      t.classList.toggle('font-bold', active);
      t.classList.toggle('text-on-surface-variant', !active);
      t.setAttribute('aria-current', active ? 'page' : 'false');
    });
  }
}
customElements.define('app-bar', AppBar);
