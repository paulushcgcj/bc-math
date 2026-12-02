/* <app-bar> — control component (batch 3; slimmed by owner decision 2026-12-01,
   PLAN §17.5): the fixed site header is BRAND + THEME only. The Student/Answer-Key
   tabs and the header Print/Export button were REMOVED as duplicates — answer-key
   toggling lives in <paper-options> (and the a= URL param), printing in
   <sheet-actions> (print-request). The component no longer paints modes or emits
   events; it stays as the owner of the <header> landmark capture (.no-print hook,
   §4b hit targets) and the theme-toggle placement. */
export class AppBar extends HTMLElement {
  connectedCallback() {
    if (!this.childElementCount) this.innerHTML = `<header class="no-print fixed top-0 w-full z-50 bg-surface/90 border-b border-outline-variant">
    <div class="h-16 max-w-7xl mx-auto px-margin flex items-center justify-between gap-gutter">
      <div class="flex items-center gap-space-sm">
        <span class="font-headline-sm text-headline-sm text-on-surface tracking-tight">BC Math Studio</span>
      </div>
      <div class="flex items-center gap-space-md">
        <theme-toggle class="thm hidden sm:flex items-center gap-space-xs bg-surface-container-low rounded-lg p-space-xs" role="radiogroup"
          aria-label="Color theme"></theme-toggle>
      </div>
    </div>
  </header>`;
  }
}
customElements.define('app-bar', AppBar);
