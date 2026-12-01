/* helpers.js — content builders shared by data files (the `H` namespace).
   LaTeX policy: fr/pw/rt emit KaTeX `\( … \)` when KaTeX is loaded and
   plain-HTML fallbacks otherwise, so sheets stay readable offline. */
'use strict';
import { R, P, until, RNG as RNGSTREAM } from './prng.js';
/** Template-callable stream (legacy global-RNG contract, e.g. fl sort trick). */
const RNG = () => RNGSTREAM.f();

/* ===== basics ===== */
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a, b) => a / gcd(a, b) * b;
export const N = (x) => String(+x.toFixed(2));
export const sg = (n) => (n < 0 ? `−${-n}` : `${n}`);
export const sum = (arr) => arr.reduce((x, y) => x + y, 0);
export const usd = (c) => '$' + (c / 100).toFixed(2);

/** True when KaTeX auto-render is available. */
export const TEX = () => !!window.renderMathInElement;

/** Escape for safe innerHTML interpolation of plain text. */
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ===== math notation ===== */
export const fr = (n, d) => TEX() ? `\\(\\frac{${n}}{${d}}\\)` : `<span class="fr"><i>${n}</i><b>${d}</b></span>`;
export const pw = (b, e) => TEX() ? `\\(${b}^{${e}}\\)` : `${b}<sup>${e}</sup>`;
export const rt = (i, x) => TEX()
  ? (i === 2 ? `\\(\\sqrt{${x}}\\)` : i === 3 ? `\\(\\sqrt[3]{${x}}\\)` : x)
  : (i === 2 ? `√${x}` : `∛${x}`);
export const fm = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? `${n}` : fr(n, d); };
export const mix = (n, d) => {
  const g = gcd(n, d); n /= g; d /= g;
  if (d === 1) return `${n}`;
  const w = Math.floor(n / d), r = n % d;
  return w ? `${w}${fr(r, d)}` : fr(r, d);
};

/* ===== prime factorization ===== */
export const pf = (n) => {
  const f = [];
  for (let p = 2; p * p <= n; p++) while (n % p === 0) { f.push(p); n /= p; }
  if (n > 1) f.push(n);
  return f;
};
export const pfc = (n) => {
  const c = {};
  pf(n).forEach((x) => { c[x] = (c[x] || 0) + 1; });
  return c;
};
export const pfStr = (n) => Object.entries(pfc(n)).map(([p, e]) => (e > 1 ? pw(p, e) : p)).join(' × ');

/* ===== structural ===== */
export const tbl = (xs, ys) =>
  `<div class="tbl-wrap"><table class="t"><tr><th>x</th>${xs.map((x) => `<td>${x}</td>`).join('')}</tr><tr><th>y</th>${ys.map((y) => `<td>${y}</td>`).join('')}</tr></table></div>`;
export const eq = (m, b) => `y = ${m === 1 ? '' : m}x${b ? (b > 0 ? ` + ${b}` : ` − ${-b}`) : ''}`;
export const tri = (a, b, c) =>
  `<br><svg class="tri" viewBox="-14 0 170 105" width="170"><polygon points="10,90 120,90 10,20" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 80h10v10" fill="none" stroke="currentColor"/><text x="50" y="102" font-size="11" fill="currentColor">${a}</text><text x="-14" y="55" font-size="11" fill="currentColor">${b}</text><text x="72" y="45" font-size="11" fill="currentColor">${c}</text></svg>`;

/* ===== composite question generators (used via data r: expressions) ===== */
export function fracQ(d) {
  const dens = [2, 3, 4, 5, 6, 8, 10, 12];
  const mixd = d === 3;
  const op = P(d === 1 ? ['+', '−'] : ['+', '−', '×', '÷']);
  const mk = () => {
    const q = P(dens), n = R(1, q - 1), w = mixd ? R(1, 4) : 0;
    return { n: w * q + n, d: q, disp: mixd ? `${w}${fr(n, q)}` : fr(n, q) };
  };
  let A = mk(), B = mk();
  if (op === '−' && A.n * B.d < B.n * A.d) [A, B] = [B, A];
  const s = [];
  let rn, rd;
  if (mixd) s.push(`Write as improper fractions: ${A.disp} = ${fr(A.n, A.d)} and ${B.disp} = ${fr(B.n, B.d)}`);
  if (op === '+' || op === '−') {
    const L = lcm(A.d, B.d), an = A.n * L / A.d, bn = B.n * L / B.d;
    s.push(`Common denominator is ${L}: ${fr(an, L)} ${op} ${fr(bn, L)}`);
    rn = op === '+' ? an + bn : an - bn; rd = L;
    s.push(`${op === '+' ? 'Add' : 'Subtract'} the numerators: ${fr(rn, rd)}`);
  } else if (op === '×') {
    rn = A.n * B.n; rd = A.d * B.d;
    s.push(`Multiply numerators and denominators: ${fr(rn, rd)}`);
  } else {
    rn = A.n * B.d; rd = A.d * B.n;
    s.push(`Dividing = multiplying by the reciprocal: ${fr(A.n, A.d)} × ${fr(B.d, B.n)} = ${fr(rn, rd)}`);
  }
  s.push(`Simplify${rn > rd ? ' / write as a mixed number' : ''}: ${mix(rn, rd)}`);
  return { q: `Calculate: ${A.disp} ${op} ${B.disp}`, s, a: mix(rn, rd) };
}

export function statsQ() {
  const n = R(5, 7);
  const a = Array.from({ length: n }, () => R(3, 20));
  a[1] = a[0];
  a[n - 1] += (n - sum(a) % n) % n;
  const s = [...a].sort((x, y) => x - y);
  const t = sum(s);
  const count = {};
  s.forEach((x) => { count[x] = (count[x] || 0) + 1; });
  const mx = Math.max(...Object.values(count));
  const modes = Object.keys(count).filter((k) => count[k] === mx);
  const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  return {
    q: `Data set: ${a.join(', ')}. Find the mean, median, mode and range.`,
    s: [`Sorted: ${s.join(', ')}`, `Mean = ${fr(t, n)} = ${t / n}`, `Median = ${n % 2 ? 'the middle value' : 'the average of the two middle values'} = ${med}`, `Mode = most frequent = ${modes.join(', ')}`, `Range = ${s[n - 1]} − ${s[0]} = ${s[n - 1] - s[0]}`],
    a: `Mean ${t / n}, median ${med}, mode ${modes.join(', ')}, range ${s[n - 1] - s[0]}`,
  };
}

/** The namespace data expressions see (before per-file helpers merge). */
export const BASE_H = { R, P, RNG, until, gcd, lcm, N, sg, sum, usd, fr, pw, rt, fm, mix, pf, pfc, pfStr, tbl, eq, tri, fracQ, statsQ };
