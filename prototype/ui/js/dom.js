/* dom.js — tiny DOM helpers + card fragments.
   Class strings are copied verbatim from the Stitch captures: keep them byte-identical
   or the Tailwind CDN output drifts from the approved design. */
'use strict';
import { sheetName } from './state.js';

export const $ = (id) => document.getElementById(id);

export const eqChip = (eq) =>
  `<span class="font-math-md text-math-md bg-surface-container-low px-space-sm py-space-xs rounded">${eq}</span>`;

const GRID_STYLE = 'background-image: linear-gradient(to right, rgba(195, 198, 208, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(195, 198, 208, 0.25) 1px, transparent 1px); background-size: 16px 16px;';

export const gridBox = () =>
  `<div class="workspace-box ml-8 h-24 rounded bg-surface-container-low/40" style="${GRID_STYLE}"></div>`;

export const plainBox = () =>
  `<div class="workspace-box ml-8 h-24 rounded border border-outline-variant/60"></div>`;

export const ansChip = (ans) =>
  `<span class="font-math-sm text-math-sm bg-primary-fixed text-on-primary-fixed px-space-sm py-space-xs rounded">Ans: ${ans}</span>`;

/** Update non-header h1s (sheet titles) to the current topic name. */
export function setSheetTitles() {
  const name = sheetName();
  document.querySelectorAll('h1').forEach((h) => {
    if (!h.closest('header') && /Grade|BC Mathematics/.test(h.textContent)) h.textContent = name;
  });
}
