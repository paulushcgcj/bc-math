/* <difficulty-segment> — controls slice 1 (AM-7): the Difficulty Level segmented button group.
   Self-sufficient content (renders Standard/Challenge/Mixed itself, class strings byte-identical
   to the retired static block + paintDiff, D6) and SELF-CONFIGURING STATE: the chosen level
   persists through localStorage (`storage-key` attribute, default mw-difficulty) — same browser
   API pattern as mw-theme. Resolution ladder lives in the controller (deep-link ?d= wins, then
   this component's stored value, then Mixed-Standard default 1? no: 0=Mixed) because the URL is
   app knowledge, not component knowledge. Interaction contract: user click -> paint + persist +
   bubble a `change` CustomEvent with detail.value; programmatic .value sets paint WITHOUT
   persisting or firing (controller-driven URL hydration must not masquerade as user intent). */
const LEVELS = [[1, 'Standard'], [3, 'Challenge'], [0, 'Mixed']];
const BTN = 'diff-btn py-space-xs px-space-sm rounded-lg font-label-sm text-label-sm transition-colors text-center';  // style N1: explicit centering (was riding the UA button default); paper-size parity

export class DifficultySegment extends HTMLElement {
  connectedCallback() {
    if (!this.__rendered) {
      this.innerHTML = LEVELS.map(([v, label]) =>
        `<button class="${BTN}" data-diff="${v}" type="button">${label}</button>`).join('');
      this.setAttribute('role', 'group');
      this.setAttribute('aria-label', 'Difficulty level');
      this.__rendered = true;
    }
    if (this.__value == null) this.__value = this.#stored();
    this.#paint();
    if (!this.__bound) {
      this.addEventListener('click', (e) => {
        const b = e.target.closest('.diff-btn');
        if (!b) return;
        this.value = +b.dataset.diff;
        try { localStorage.setItem(this.#key, String(this.__value)); } catch (_) { /* private mode */ }
        this.dispatchEvent(new CustomEvent('change', { detail: { value: this.__value }, bubbles: true }));
      });
      this.__bound = true;
    }
  }
  get #key() { return this.getAttribute('storage-key') || 'mw-difficulty'; }
  #stored() {
    try {
      const s = localStorage.getItem(this.#key);
      if (s !== null && LEVELS.some(([v]) => v === +s)) return +s;
    } catch (_) { /* private mode */ }
    return 0; // Mixed — preserves the pre-component app default
  }
  set value(v) { this.__value = +v; this.setAttribute('value', String(this.__value)); this.#paint(); }
  get value() { return this.__value; }
  #paint() {
    this.querySelectorAll('.diff-btn').forEach((x) => {
      const active = +x.dataset.diff === this.__value;
      x.setAttribute('aria-pressed', String(active));
      x.className = `${BTN} ${active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'}`;
    });
  }
}
customElements.define('difficulty-segment', DifficultySegment);
