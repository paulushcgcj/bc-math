/* question-block.css.js — style the CE ships for itself (owner doctrine 2026-12-01:
   mode-handling is component-internal). Injected once into <head>; @media print
   applies to the real print pipeline AND headless --print-to-pdf, so the
   name/date/score row is hidden on screen and visible on paper WITHOUT any
   global math.css rule. The controller sets data-print="none" while the answer
   key is showing: the row must never fight the worked solutions for the title. */
export function ensureStyle() {
  if (document.getElementById('qb-style')) return;
  const st = document.createElement('style');
  st.id = 'qb-style';
  st.textContent = `
    @media screen { .ws-meta { display: none !important; } }
    @media print  { .ws-meta { display: flex !important; } [data-print="key"] .ws-meta { display: none !important; } }`;
  document.head.appendChild(st);
}
