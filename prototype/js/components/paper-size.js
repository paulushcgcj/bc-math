/* <paper-size> — nested control component: Letter ↔ A4 paper format.
   Affects REAL output, three ways, and the component owns all of it:
   1. print geometry: injects <style id="page-size-style"> with `@page { size: … }`
      — later @page blocks merge over print.css's Letter default (CSS cascade),
      so browser repaginates: questions per page, break placement, margins as-is.
   2. config persistence: localStorage (`storage-key`, default mw-paper) — paper is
      device/printer reality like theme/difficulty, unlike grid/answers (URL-only).
   3. `paper-change` event out: the controller updates the screen label (outside this
      component's subtree — the live-sheet bar) and syncUrl; precedence ladder is the
      controller's (URL ?p= wins, then this component's stored value, then letter).
   Segment visual = the ratified difficulty-segment primitive (same classes, 2-col).
   Purity rule again: user click persists + fires; programmatic .value applies style +
   paints WITHOUT persisting/firing. */
const FORMATS = [['letter', 'US Letter'], ['a4', 'A4']];
const SIZE = { letter: 'Letter portrait', a4: 'A4 portrait' };
// A4 QA 2026-12-01: gutters narrow 3mm per side on A4 so BOTH formats keep the
// 180mm writing measure = 36 full 5mm graph columns (never rescale the grid, move the gutter).
const MARGIN = { letter: '19mm 18mm 20mm', a4: '19mm 15mm 20mm' };
const BTN = 'paper-btn py-space-xs px-space-sm rounded-lg font-label-sm text-label-sm transition-colors text-center';

export class PaperSize extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) {
      this.innerHTML = `<div class="grid grid-cols-2 gap-space-xs bg-surface-container-low p-space-xs rounded-lg">` +
        FORMATS.map(([v, label]) => `<button class="${BTN}" data-paper="${v}" type="button">${label}</button>`).join('') +
        `</div>`;
      this.setAttribute('role', 'group');
      this.setAttribute('aria-label', 'Paper size');
    }
    if (this.__value == null) this.__value = this.#stored();
    this.#apply();
    if (!this.__bound) {
      this.addEventListener('click', (e) => {
        const b = e.target.closest('.paper-btn');
        if (!b) return;
        this.value = b.dataset.paper;
        try { localStorage.setItem(this.#key, this.__value); } catch (_) { /* private mode */ }
        this.dispatchEvent(new CustomEvent('paper-change', { detail: { value: this.__value }, bubbles: true }));
      });
      this.__bound = true;
    }
  }
  get #key() { return this.getAttribute('storage-key') || 'mw-paper'; }
  #stored() {
    try {
      const s = localStorage.getItem(this.#key);
      if (s === 'a4' || s === 'letter') return s;
    } catch (_) { /* private mode */ }
    return 'letter';   // the ratified default (US Letter 8.5×11 sheet design)
  }
  set value(v) { this.__value = SIZE[v] ? v : 'letter'; this.setAttribute('value', this.__value); this.#apply(); }
  get value() { return this.__value || 'letter'; }
  #apply() {
    let st = document.getElementById('page-size-style');
    if (!st) { st = document.createElement('style'); st.id = 'page-size-style'; document.head.appendChild(st); }
    st.textContent = `@media print { @page { size: ${SIZE[this.value]}; margin: ${MARGIN[this.value]}; } }`;
    this.querySelectorAll('.paper-btn').forEach((x) => {
      const active = x.dataset.paper === this.value;
      x.setAttribute('aria-pressed', String(active));
      x.className = `${BTN} ${active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'}`;
    });
  }
}
customElements.define('paper-size', PaperSize);
