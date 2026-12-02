/* <seed-input> — control component (PLAN §17.1/2): the sheet seed, surfaced and typeable.
   The seed was always real (state.seed → seedStream → ?s=); what was missing was a way to
   SEE and SET it — 'Sheet #BC-8-456' was a lossy cosmetic (seed % 1000). This component is
   the identity control, not a config control: NO localStorage (a seed is sheet content,
   which the URL already owns — see PLAN §17 note), value lives in ?s= and state.seed.

   Contract (same purity rules as every sibling):
   - .value property (string of digits); programmatic set paints silently.
   - USER commits — Enter/blur (native input 'change') or the re-roll button — fire
     `seed-change` {value} | {rerolled:true}; the controller regenerates immediately, which
     is a DELIBERATE AM-1 exception (same class as tab-switch/file-load): typing a seed IS
     an explicit "give me this sheet" act, not a passing rail tweak. Invalid/empty input
     reverts to the last good seed (loud no-op, never a half-applied state).
   - Lives nested inside <sheet-actions> (placement decision: seed and Generate are one
     thought — 'what sheet?' then 'make it'). */
export const MAX_SEED = 999999;
/** one roll rule for the whole app: 1..MAX_SEED inclusive (goldfish S1: %MAX missed the top value, %1e6 produced 0) */
export function rollSeed() { return (Date.now() % MAX_SEED) + 1; }

export class SeedInput extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) {
      this.innerHTML = `<div class="seed-field flex flex-col gap-space-xs">
        <label class="font-label-lg text-label-lg text-on-surface" for="seed-value">Sheet seed</label>
        <div class="flex items-center gap-space-xs">
          <input id="seed-value" class="min-w-0 flex-1 px-space-md py-space-sm rounded-lg bg-surface-container-lowest border border-outline-variant font-math-md text-math-md text-on-surface" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" maxlength="6" aria-describedby="seed-help">
          <button type="button" id="seed-reroll" class="w-9 h-9 shrink-0 rounded bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container flex items-center justify-center transition-colors" aria-label="Roll a new seed"><span aria-hidden="true" class="material-symbols-outlined text-[18px]">autorenew</span></button>
        </div>
        <span id="seed-help" class="font-label-sm text-label-sm text-on-surface-variant">Same seed = same sheet — type or share it.</span>
      </div>`;
    }
    const inp = this.querySelector('#seed-value');
    if (!this.__bound) {
      this.querySelector('#seed-reroll').addEventListener('mousedown', () => { this.__rerolling = true; });
      inp.addEventListener('change', () => {
        if (this.__rerolling) { this.__rerolling = false; return; }   // the pending click will commit its own roll — no double regenerate (S2)
        const clean = (inp.value || '').replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '');
        const v = clean && Number(clean) >= 1 && Number(clean) <= MAX_SEED ? clean : null;
        if (v === null) { inp.value = this.__committed ?? String(rollSeed()); return; }   // loud revert, never half-applied (N2)
        this.__committed = v;
        inp.value = v;
        this.dispatchEvent(new CustomEvent('seed-change', { detail: { value: v }, bubbles: true }));
      });
      this.querySelector('#seed-reroll').addEventListener('click', () => {
        const v = String(rollSeed());
        this.__committed = v;
        inp.value = v;
        this.dispatchEvent(new CustomEvent('seed-change', { detail: { value: v, rerolled: true }, bubbles: true }));
      });
      this.__bound = true;
    }
    if (this.__committed != null) inp.value = this.__committed;
  }
  /** silent programmatic paint — boot (?s=) and post-generate sync */
  set value(v) { this.__committed = String(v); const i = this.querySelector('#seed-value'); if (i) { i.value = this.__committed; i.setAttribute('value', this.__committed); } }  // attr mirror: DOM-serializable (property-vs-attribute trap, T8-era lesson)
  get value() { return this.__committed; }
}
customElements.define('seed-input', SeedInput);
