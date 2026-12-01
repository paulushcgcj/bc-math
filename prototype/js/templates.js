/* templates.js — the data-file template engine.
   A template item is { t, lv, mx, marks?, v?, ok?, q, s[], a } or { ..., r }
   where r is an expression returning {q,s,a}. {expr} fragments inside q/s/a
   are evaluated with `with(H){with(S)}` — H is the helpers namespace, S the
   rolled variables. This evaluator is intentional, documented, and the one
   place dynamic code execution exists; data files are trusted local content. */
'use strict';

const RETRY_LIMIT = 300;

function evaluate(expr, H, S) {
  return new Function('H', 'S', `with(H){with(S){return (${expr})}}`)(H, S);
}

function interpolate(text, H, S) {
  return String(text).replace(/\{([^{}]+)\}/g, (_, expr) => {
    const value = evaluate(expr, H, S);
    return Array.isArray(value) ? value.join(', ') : String(value);
  });
}

/** Roll one item at difficulty d. Returns {q, s, a, marks} or null on failure. */
export function make(item, d, H) {
  const marks = item.marks || 2;
  for (let attempt = 0; attempt < RETRY_LIMIT; attempt++) {
    const S = { d };
    try {
      for (const key in item.v || {}) S[key] = evaluate(item.v[key], H, S);
      if (item.ok && !evaluate(item.ok, H, S)) continue;
      if (item.r) {
        const out = evaluate(item.r, H, S);
        return { ...out, marks };
      }
      return { q: interpolate(item.q, H, S), s: item.s.map((x) => interpolate(x, H, S)), a: interpolate(item.a, H, S), marks };
    } catch (err) {
      console.error('Bad template', item, err);
      return null;
    }
  }
  return null;
}
