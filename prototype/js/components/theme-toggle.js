/* <theme-toggle> — control component (AM-7 batch with count-stepper): the Auto/Light/Dark
   radiogroup. Fully autonomous by design: there is no URL dimension for theme (it is device
   chrome, not sheet content), so the component owns the whole loop — hydrate from localStorage
   (`storage-key`, default mw-theme — the SAME key app.js used before this slice), paint the
   radios, write html[data-theme] (theme.css §5 hooks, untouched), persist on user interaction.
   Labels markup byte-identical to the retired static block (D6); the host element carries the
   old span.thm class/role/aria verbatim so every .thm selector in theme.css still matches.
   Purity rule shared with difficulty-segment: programmatic .value sets paint + apply WITHOUT
   persisting (future deep-link/iframe hosts can drive it without tainting user config). */
const OPTS = [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']];

export class ThemeToggle extends HTMLElement {
  connectedCallback() {
    if (!this.__rendered) {
      this.innerHTML = OPTS.map(([v, label]) =>
        `<label class="thm-opt"><input type="radio" name="thm" value="${v}">${label}</label>`).join('');
      this.__rendered = true;
    }
    if (this.__value == null) this.__value = this.#stored();
    this.#apply();
    if (!this.__bound) {
      this.addEventListener('change', (e) => {
        const input = e.target.closest('input[name="thm"]');
        if (!input) return;
        this.value = input.value;
        try { localStorage.setItem(this.#key, this.__value); } catch (_) { /* private mode */ }
        // re-broadcast only our own value changes; radios fire native change that bubbles too
        this.dispatchEvent(new CustomEvent('theme-change', { detail: { value: this.__value }, bubbles: true }));
      });
      this.__bound = true;
    }
  }
  get #key() { return this.getAttribute('storage-key') || 'mw-theme'; }
  #stored() {
    try {
      const s = localStorage.getItem(this.#key);
      if (s === 'light' || s === 'dark') return s;
      if (s === 'auto' || s === null) return 'auto';  // auto = no dataset override; §5 media hooks follow the system (old initTheme semantics)
    } catch (_) { /* ignore */ }
    return 'auto';
  }
  set value(v) { this.__value = v; this.setAttribute('value', v); this.#apply(); }
  get value() { return this.__value; }
  #apply() {
    if (this.__value === 'light' || this.__value === 'dark') document.documentElement.dataset.theme = this.__value;
    else delete document.documentElement.dataset.theme;                 // auto: follow system via §5 media hooks
    this.querySelectorAll('input[name="thm"]').forEach((r) => { r.checked = r.value === this.__value; });
  }
}
customElements.define('theme-toggle', ThemeToggle);
