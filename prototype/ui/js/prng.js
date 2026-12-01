/* prng.js — deterministic pseudo-random helpers.
   Every sheet is reproducible: rngFor(key) gives an independent stream per
   question slot, keyed by (topic, seed, index). */
'use strict';

/** Create a seeded integer stream. Returns a fn: (lo, hi) => int in [lo, hi]. */
export function rngFor(key) {
  let h = Math.imul(key ^ 0x9E3779B9, 0x85EBCA6B) >>> 0;
  return (lo, hi) => {
    h = Math.imul(h ^ (h >>> 15), 0x2c1e2b23) | 0;
    h ^= h >>> 13;
    h = Math.imul(h, 0x27d4eb2d) | 0;
    h >>>= 0;
    return lo + h % (hi - lo + 1);
  };
}

/** Greatest common divisor (sign-insensitive). */
export function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}

/** Random lowercase variable letter from a stream. */
export function letter(rnd) {
  return String.fromCharCode(97 + rnd(0, 25));
}
