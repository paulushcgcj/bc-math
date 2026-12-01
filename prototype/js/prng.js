/* prng.js — streams used by the template engine.
   The engine's data expressions call R/P/until, which read RNG.f. A sheet
   generation swaps RNG.f to a seeded stream, making sheets reproducible. */
'use strict';

export const RNG = { f: Math.random };

/** Integer in [a, b] from the active stream. */
export const R = (a, b) => Math.floor(RNG.f() * (b - a + 1)) + a;
/** Pick an element from an array. */
export const P = (arr) => arr[R(0, arr.length - 1)];

/** Install a seeded stream (mulberry32) for the given numeric seed. */
export function seedStream(seed) {
  let h = Math.imul(seed ^ 0x9E3779B9, 0x85EBCA6B) >>> 0;
  RNG.f = () => {
    h = Math.imul(h ^ (h >>> 15), 0x2c1e2b23) | 0;
    h ^= h >>> 13;
    h = Math.imul(h, 0x27d4eb2d) | 0;
    h >>>= 0;
    return h / 4294967296;
  };
}

/** Reroll g() until ok(value) or 500 tries. */
export const until = (g, ok) => {
  for (let i = 0; i < 500; i++) {
    const x = g();
    if (ok(x)) return x;
  }
  return g();
};
