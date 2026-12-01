/* <count-stepper> — control component (AM-7 batch): the whole "Questions per topic"
   control — label row, −/display/+ stepper, range slider, 1·6·12 caption. Content markup
   is captured VERBATIM from the retired static block (D6: ids cnt / inc-questions /
   dec-questions / question-count-display survive, so every #id selector in theme.css
   (hit-target §4b, focus rings) matches unchanged inside the host).
   State: value (MIN 1 / MAX 12 — app constants mirrored, range attrs are the source of
   truth for the slider). Config persists like difficulty-segment: user interaction
   (slider, ±) writes localStorage (`storage-key`, default mw-count) and bubbles `change`
   { value }; programmatic .value (URL ?n= hydration by the controller) paints without
   persisting. Clamping lives HERE (was clampCount's sibling logic in bindRail).
   Deferred-regen (AM-1): changing count never regenerates the sheet — controller listens
   to change, updates state, and the next Generate honors it. */
const MIN = 1, MAX = 12;

export class CountStepper extends HTMLElement {
  connectedCallback() {
    if (!this.__rendered) { this.innerHTML = `
              <div class="flex items-center justify-between">
                <label class="font-label-lg text-label-lg text-on-surface" for="cnt">Questions per topic</label>
                <div class="flex items-center gap-space-xs bg-surface-container-low rounded-lg px-space-xs py-space-xs">
                  <button id="dec-questions"
                    class="w-7 h-7 rounded bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container flex items-center justify-center"
                    type="button" aria-label="Fewer questions">−</button>
                  <span id="question-count-display"
                    class="font-math-md text-math-md text-on-surface w-6 text-center">5</span>
                  <button id="inc-questions"
                    class="w-7 h-7 rounded bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container flex items-center justify-center"
                    type="button" aria-label="More questions">+</button>
                </div>
              </div>
              <input type="range" id="cnt" min="1" max="12" value="5" class="w-full accent-primary"
                aria-label="Questions per topic">
              <div class="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span>1</span><span>6</span><span>12</span></div>`; this.__rendered = true; }
    if (this.__value == null) this.__value = this.#stored();
    this.#paint();
    if (!this.__bound) {
      this.querySelector('#cnt').addEventListener('input', (e) => this.#userSet(+e.target.value));
      this.querySelector('#inc-questions').addEventListener('click', () => this.#userSet(this.__value + 1));
      this.querySelector('#dec-questions').addEventListener('click', () => this.#userSet(this.__value - 1));
      this.__bound = true;
    }
  }
  get #key() { return this.getAttribute('storage-key') || 'mw-count'; }
  #stored() {
    try {
      const s = localStorage.getItem(this.#key);
      if (s !== null && Number.isFinite(+s)) return Math.min(MAX, Math.max(MIN, Math.round(+s)));
    } catch (_) { /* private mode */ }
    return 5;                                    // app default (clampCount fallback)
  }
  static #clamp(v) { return Math.min(MAX, Math.max(MIN, Math.round(+v) || 5)); }
  #userSet(v) {
    this.value = v;
    try { localStorage.setItem(this.#key, String(this.__value)); } catch (_) { /* private mode */ }
    this.dispatchEvent(new CustomEvent('change', { detail: { value: this.__value }, bubbles: true }));
  }
  set value(v) { this.__value = CountStepper.#clamp(v); this.setAttribute('value', String(this.__value)); this.#paint(); }
  get value() { return this.__value; }
  #paint() {
    const r = this.querySelector('#cnt'); if (r) r.value = String(this.__value);
    const d = this.querySelector('#question-count-display'); if (d) d.textContent = String(this.__value);
  }
}
customElements.define('count-stepper', CountStepper);
