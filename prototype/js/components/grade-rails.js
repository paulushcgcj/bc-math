/* <grade-rails> — control component (final batch; PLAN §17.6 reshaped 2026-12-01):
   the Grades card, now a SINGLE <select> listing every REGISTERED grade (the old
   checkbox chips multi-selected — owner asked for a dropdown of "the grades we
   have"). The label's historic dead `for="grade-select"` finally gets its target:
   label ↔ native select, no ARIA scaffolding needed. Chip/hint/load-button markup
   history: #grade-hint keeps aria-live (file loads announce), #load-data-btn + #file
   unchanged (controller owns the file-interpreter side; component only glues the
   open-picker click).
   State in: .data = catalogs (registered via window.CURRICULUMS — this component is a
   VIEW of that registry; item 7 promotes the registry itself). Setting .data keeps the
   current selection when its grade is still present, else picks the first.
   Events out: `grade-change` {grade} on user pick (single value; programmatic
   .value sets stay silent — purity). The controller maps the single grade to
   state.selectedGrades = Set([grade]) so every existing filter/generate path is
   untouched (multi-grade mixing survives for power users through ?topics=). */
import { esc } from '../helpers.js';

export class GradeRails extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) {
      this.innerHTML = `<section class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
            <div class="flex items-center justify-between">
              <label class="font-label-lg text-label-lg text-on-surface" for="grade-select">Grades on this sheet</label>
              <span class="font-label-sm text-label-sm text-primary" id="grade-hint" aria-live="polite">Loaded</span>
            </div>
            <select id="grade-select" class="w-full px-space-md py-space-sm rounded-lg bg-surface-container-lowest border border-outline-variant font-body-md text-body-md text-on-surface cursor-pointer">
            </select>
            <button
              class="text-left px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-body-md text-body-md transition-colors flex items-center gap-space-xs"
              id="load-data-btn" type="button"><span aria-hidden="true"
                class="material-symbols-outlined text-[18px]">upload_file</span>Load another grade file…</button>
            <input type="file" id="file" accept=".js" hidden>
          </section>`;
    }
    const sel = this.querySelector('#grade-select');
    if (!this.__glued) {
      const btn = this.querySelector('#load-data-btn');
      const file = this.querySelector('#file');
      if (btn && file) btn.addEventListener('click', () => file.click());
      this.__glued = true;
    }
    if (!this.__bound) {
      sel.addEventListener('change', () => {
        this.__value = sel.value;
        this.dispatchEvent(new CustomEvent('grade-change', { detail: { grade: sel.value }, bubbles: true }));
      });
      this.__bound = true;
    }
    if (this.__catalogs) this.#paint();
  }
  set data(catalogs) { this.__catalogs = catalogs; this.#paint(); }
  get data() { return this.__catalogs || []; }
  /** current grade key (string); silent set — the select repaints */
  set value(v) {
    if (this.__catalogs && this.__catalogs.some((c) => String(c.grade) === String(v))) {
      this.__value = String(v);
      const sel = this.querySelector('#grade-select');
      if (sel) sel.value = this.__value;
    }
  }
  get value() { return this.__value; }
  #paint() {
    const cs = this.__catalogs || [];
    const sel = this.querySelector('#grade-select');
    sel.innerHTML = cs.map((c) => {
      const g = String(c.grade);
      const label = c.label || (g === 'K' || g === 'k' ? 'Kindergarten' : 'Grade ' + g);
      const empty = c.templateCount === 0 ? ' — no questions yet' : '';
      return `<option value="${esc(g)}">${esc(label + empty)}</option>`;
    }).join('');
    if (!cs.some((c) => String(c.grade) === this.__value)) this.__value = cs.length ? String(cs[0].grade) : null;
    if (this.__value != null) sel.value = this.__value;
    this.querySelector('#grade-hint').textContent = `${cs.length} loaded`;
  }
}
customElements.define('grade-rails', GradeRails);
