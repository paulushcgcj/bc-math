/* <grade-rails> — control component (final batch): the Grades card. Renders the
   captured <section> landmark verbatim (label row, #grade-chips, #load-data-btn,
   #file — ids/classes intact for §3/§5 CSS and the controller's file-loading hook)
   and paints the grade chips from .data: catalogs are DATA, this component owns
   their PRESENTATION only. Chip labels + "N loaded" hint byte-identical to the
   retired renderGradeChips template (D6). NOTE: #curricula-chip lives in the
   Sheet Configuration heading, OUTSIDE this card — the controller keeps that
   writer. Emits `grade-toggle` {grade,on} adopting the live checkbox (user path —
   no stale-field repaints, the paper-options lesson). The load button opens the
   file picker (self-contained glue); interpreting the loaded file stays in the
   controller — data layer, not presentation.
   Setting .data (catalog (re)load) paints every chip CHECKED, preserving the
   original renderGradeChips semantics: a reload resets grade selection to all. */
import { esc } from '../helpers.js';

export class GradeRails extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) {
      this.innerHTML = `<section class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
            <div class="flex items-center justify-between">
              <span class="font-label-lg text-label-lg text-on-surface" id="grade-group-label">Grades on this sheet</span>
              <span class="font-label-sm text-label-sm text-primary" id="grade-hint" aria-live="polite">Loaded</span>
            </div>
            <div id="grade-chips" class="flex flex-wrap gap-space-xs" role="group" aria-labelledby="grade-group-label"></div>
            <button
              class="text-left px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-body-md text-body-md transition-colors flex items-center gap-space-xs"
              id="load-data-btn" type="button"><span aria-hidden="true"
                class="material-symbols-outlined text-[18px]">upload_file</span>Load another grade file…</button>
            <input type="file" id="file" accept=".js" hidden>
          </section>`;
    }
    if (!this.__glued) {
      const btn = this.querySelector('#load-data-btn');
      const file = this.querySelector('#file');
      if (btn && file) btn.addEventListener('click', () => file.click());
      this.__glued = true;
    }
    if (!this.__bound) {
      this.addEventListener('change', (e) => {
        const inp = e.target.closest('input[name="grd"]');
        if (!inp) return;
        this.dispatchEvent(new CustomEvent('grade-toggle', { detail: { grade: inp.value, on: inp.checked }, bubbles: true }));
      });
      this.__bound = true;
    }
    if (this.__catalogs) this.#paint();
  }
  set data(catalogs) { this.__catalogs = catalogs; this.#paint(); }
  get data() { return this.__catalogs || []; }
  #paint() {
    const cs = this.__catalogs || [];
    this.querySelector('#grade-chips').innerHTML = cs.map((c) =>
      `<label class="grade-chip flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg cursor-pointer"><input type="checkbox" name="grd" value="${esc(String(c.grade))}" checked class="sr-check">${esc('Grade ' + c.grade)}</label>`).join('');
    this.querySelector('#grade-hint').textContent = `${cs.length} loaded`;
  }
}
customElements.define('grade-rails', GradeRails);
