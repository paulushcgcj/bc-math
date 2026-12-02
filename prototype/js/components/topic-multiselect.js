/* <topic-multiselect> — control component (final batch): the Topics card. Renders the
   captured <section> verbatim (header row + #tps) and paints the topic list from
   .rows = [{key, name, variants, selected}] — resolving catalogs stays in the
   controller (catalog knowledge out of components); this file owns PRESENTATION:
   selected rows (check_circle), unselected rows ("N variants"), the All/None tools
   and the empty state — all byte-identical to the retired renderTopicList (D6).
   Emits `topic-toggle` {key} and `topics-select` {mode:'all'|'none'}; controller
   mutates state.selectedTopics, recomputes rows, re-sets .rows (one-way flow).
   Focus is restored across repaints (keyboard users never lose their place).
   `all` selects exactly the CURRENT rows' keys — event payloads, never DOM
   iteration, so the old phantom-button "undefined key" footgun is structurally
   impossible here. */
import { esc } from '../helpers.js';

export class TopicMultiselect extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) {
      this.innerHTML = `<section class="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
            <div class="flex items-center justify-between">
              <span class="font-label-lg text-label-lg text-on-surface">Topics <span
                  class="text-on-surface-variant font-body-sm text-body-sm">(select any — each starts a new
                  page)</span></span>
              <span aria-hidden="true" class="material-symbols-outlined text-on-surface-variant text-[18px]">menu_book</span>
            </div>
            <button type="button" id="tp-trigger" class="tp-trigger w-full text-left px-space-md py-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container font-label-lg text-label-lg text-on-surface flex items-center justify-between gap-space-xs transition-colors" aria-expanded="false" aria-controls="tps">
              <span id="tp-summary">Topics</span><span aria-hidden="true" class="material-symbols-outlined text-[18px] shrink-0">expand_more</span>
            </button>
            <div class="tp-panel flex flex-col gap-space-xs hidden" id="tps"></div>
          </section>`;
    }
    const panel = this.querySelector('#tps');
    const trigger = this.querySelector('#tp-trigger');
    if (!this.__bound) {
      const setOpen = (on) => {
        this.__open = on;
        panel.classList.toggle('hidden', !on);
        trigger.setAttribute('aria-expanded', String(on));
        if (!on) trigger.focus();
      };
      this.__setOpen = setOpen;
      trigger.addEventListener('click', () => setOpen(!this.__open));
      panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
      document.addEventListener('click', (e) => {
        // composedPath (frozen at dispatch) not contains(target): a row click triggers a
        // controller repaint that DETACHES the clicked button mid-bubble — contains() then
        // lies and the panel would close on itself (probe-caught, 2026-12-01).
        if (this.__open && !e.composedPath().includes(this)) setOpen(false);
      });
      panel.addEventListener('click', (e) => {
        const tool = e.target.closest('[data-tp]');
        if (tool) { this.dispatchEvent(new CustomEvent('topics-select', { detail: { mode: tool.dataset.tp }, bubbles: true })); return; }
        const b = e.target.closest('.topic-btn');
        if (b && b.dataset.key !== undefined) this.dispatchEvent(new CustomEvent('topic-toggle', { detail: { key: b.dataset.key }, bubbles: true }));
      });
      this.__bound = true;
    }
    if (this.__rows) this.#paint();
  }
  set rows(v) { this.__rows = v; this.#paint(); }
  get rows() { return this.__rows || []; }
  #paint() {
    const focusKey = document.activeElement?.dataset?.key;
    const box = this.querySelector('#tps');
    const rs = this.__rows || [];
    const sel = rs.filter((r) => r.selected).length;
    const sum = this.querySelector('#tp-summary');
    if (sum) sum.textContent = rs.length ? sel + ' of ' + rs.length + ' topics selected' : 'No topics loaded';
    const tools = `<div class="flex gap-space-xs pb-space-xs">
<button type="button" data-tp="all" class="font-label-sm text-label-sm text-primary hover:underline">All topics</button>
<button type="button" data-tp="none" class="font-label-sm text-label-sm text-on-surface-variant hover:underline">None</button></div>`;
    box.innerHTML = tools + (this.__rows.length ? this.__rows.map((r) => r.selected
      ? `<button type="button" aria-pressed="true" class="topic-btn selected text-left px-space-md py-space-sm rounded-lg bg-primary-fixed text-on-primary-fixed font-label-lg text-label-lg transition-colors flex items-center justify-between" data-key="${esc(r.key)}"><span class="truncate" title="${esc(r.name)}">${esc(r.name)}</span><span aria-hidden="true" class="material-symbols-outlined text-[18px] shrink-0">check_circle</span></button>`
      : `<button type="button" aria-pressed="false" class="topic-btn text-left px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-body-md text-body-md transition-colors flex items-center justify-between" data-key="${esc(r.key)}"><span class="truncate" title="${esc(r.name)}">${esc(r.name)}</span><span class="font-label-sm text-label-sm shrink-0 whitespace-nowrap">${r.variants} variants</span></button>`).join('')
      : '<div class="px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface-variant font-body-md text-body-md">No topics — load a curriculum file.</div>');
    if (focusKey) {
      const restored = box.querySelector(`.topic-btn[data-key="${CSS.escape(focusKey)}"]`);
      if (restored) restored.focus();
    }
  }
}
customElements.define('topic-multiselect', TopicMultiselect);
