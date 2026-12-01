/* generators.js — demo question generators.
   Signature: g(rnd, difficulty) -> { q, eq, steps[], ans }
   rnd comes from prng.rngFor; difficulty: 1 = Standard, 2 = Challenge.
   (The real engine replaces these with curriculum templates + KaTeX.) */
'use strict';
import { gcd, letter } from './prng.js';

const PERCENTS = [10, 15, 20, 25, 50, 75];
const FRACTION_DECIMALS = [[0.5, '1/2'], [0.25, '1/4'], [0.75, '3/4'], [0.2, '1/5'], [0.125, '1/8']];

export const G = {
  twoStep(rnd, d) {
    const v = letter(rnd);
    const k = rnd(d > 1 ? 4 : 2, d > 1 ? 12 : 9);
    const b = rnd(1, 15);
    const x = rnd(-8, 12);
    const c = k * x + b;
    return { q: 'Solve for', eq: `${k}${v} + ${b} = ${c}`, steps: [`${k}${v} = ${c} − ${b} = ${c - b}`, `${v} = ${c - b} ÷ ${k}`], ans: `${v} = ${x}` };
  },
  twoStepVar(rnd) {
    const v = letter(rnd);
    const k = rnd(2, 6), b = rnd(1, 9), x = rnd(-6, 10);
    const c = k * (x + b);
    return { q: 'Solve for', eq: `${k}(${v} + ${b}) = ${c}`, steps: [`${v} + ${b} = ${c} ÷ ${k} = ${c / k}`, `${v} = ${c / k} − ${b}`], ans: `${v} = ${x}` };
  },
  distSol(rnd) {
    const v = letter(rnd);
    const a = rnd(2, 5), k = a + rnd(1, 3), b = rnd(1, 6), x = rnd(-6, 8);
    const rhs = a * b + x * (a - k);
    return {
      q: 'Solve for', eq: `${a}(${v} + ${b}) = ${k}${v} + ${rhs}`,
      steps: [`${a}${v} + ${a * b} = ${k}${v} + ${rhs}`, `(${a} − ${k})${v} = ${rhs} − ${a * b} = ${rhs - a * b}`, `${a - k}${v} = ${rhs - a * b} → ${v} = ${rhs - a * b} ÷ ${a - k}`],
      ans: `${v} = ${x}`,
    };
  },
  intAdd(rnd, d) {
    const a = rnd(2, 19), b = rnd(2, d > 1 ? 29 : 19);
    const firstNeg = rnd(0, 1);
    const res = firstNeg ? a - b : b - a;
    return {
      q: 'Evaluate', eq: firstNeg ? `(${a}) + (−${b})` : `(−${a}) + (${b})`,
      steps: [`Different signs — compare |${a}| and |${b}|`, `${Math.max(a, b)} − ${Math.min(a, b)} = ${Math.abs(a - b)}`, `Sign follows the larger absolute value${a === b ? ' (equal → 0)' : ''}`],
      ans: res < 0 ? `(${res})` : `${res}`,
    };
  },
  fracOp(rnd) {
    const q = rnd(3, 12);
    let n1 = rnd(1, q - 1), n2 = rnd(1, q - 1);
    let op = rnd(0, 1) ? '+' : '−';
    if (op === '−' && n1 < n2) [n1, n2] = [n2, n1];
    const rr = op === '+' ? n1 + n2 : n1 - n2;
    const g = gcd(rr, q) || 1;
    return {
      q: 'Calculate with fractions', eq: `${n1}/${q} ${op} ${n2}/${q}`,
      steps: [`Same denominator — ${op === '+' ? 'add' : 'subtract'} numerators: ${n1} ${op} ${n2} = ${rr}`, rr ? `Simplify by ${g}: ${rr / g}/${q / g}` : 'the numerators cancel — result is 0'],
      ans: rr === 0 ? '0' : rr === q ? '1' : g > 1 ? `${rr / g}/${q / g}` : `${rr}/${q}`,
    };
  },
  fracDec(rnd) {
    const [dec, frac] = FRACTION_DECIMALS[rnd(0, FRACTION_DECIMALS.length - 1)];
    const m = rnd(1, 8) / 10;
    const v = Math.round(dec * m * 1000) / 1000;
    return { q: 'Convert, then multiply', eq: `${frac} × ${m}`, steps: [`${frac} = ${dec}`, `${dec} × ${m} = ${v}`], ans: `${v}` };
  },
  ratio(rnd) {
    const a = rnd(2, 9), b = rnd(1, 9), k = rnd(2, 8);
    const g = gcd(a, b) || 1;
    return { q: 'Simplify the ratio', eq: `${a * k} : ${b * k}`, steps: [`GCF of ${a * k} and ${b * k} is ${k * g}`, `Divide both terms by ${k * g}`], ans: `${a / g} : ${b / g}` };
  },
  pct(rnd) {
    const p = PERCENTS[rnd(0, PERCENTS.length - 1)];
    const n = rnd(4, 80) / 2;
    const v = Math.round(p * n) / 100;
    return { q: 'Calculate the percentage', eq: `${p}% of ${n}`, steps: [`${p}% = ${p / 100}`, `${p / 100} × ${n} = ${v}`], ans: `${v}` };
  },
  pow(rnd, d) {
    const base = rnd(2, d > 1 ? 9 : 5), e = rnd(2, 3);
    return { q: 'Evaluate the power', eq: `${base}^${e}`, steps: [`${base}^${e} = ${Array(e).fill(base).join(' × ')}`], ans: `${base ** e}` };
  },
  root(rnd) {
    const k = rnd(2, 12), isSquare = rnd(0, 1);
    const v = isSquare ? k * k : k ** 3;
    return {
      q: `Find the ${isSquare ? 'square' : 'cube'} root`, eq: `${isSquare ? '√' : '∛'}${v}`,
      steps: [`Which number ${isSquare ? 'multiplied by itself' : 'used three times as a factor'} gives ${v}?`],
      ans: `${k}`,
    };
  },
  bedmas(rnd, d) {
    const a = rnd(2, 9), b = rnd(2, d > 1 ? 12 : 6), c = rnd(2, 5);
    return { q: 'Evaluate using BEDMAS', eq: `${a} + ${b} × ${c}`, steps: [`Multiply first: ${b} × ${c} = ${b * c}`, `Then add: ${a} + ${b * c} = ${a + b * c}`], ans: `${a + b * c}` };
  },
  lin(rnd) {
    const m = rnd(2, 5), b = rnd(-6, 6), x = rnd(1, 4);
    const y = m * x + b;
    return { q: 'Find the slope through the points', eq: `(${x}, ${y}) and (${x + 2}, ${y + 2 * m})`, steps: [`m = (y₂ − y₁) ÷ (x₂ − x₁) = (${y + 2 * m} − ${y}) ÷ (${x + 2} − ${x})`], ans: `m = ${m}` };
  },
  vol(rnd) {
    const l = rnd(2, 12), w = rnd(2, 9), h = rnd(2, 10);
    return { q: 'Find the volume of a rectangular prism', eq: `${l} cm × ${w} cm × ${h} cm`, steps: [`V = l × w × h = ${l} × ${w} × ${h}`], ans: `${l * w * h} cm³` };
  },
  prob(rnd) {
    const red = rnd(2, 8), blue = rnd(2, 8), green = rnd(1, 5);
    const total = red + blue + green;
    const g = gcd(red, total) || 1;
    return {
      q: `A bag has ${red} red, ${blue} blue and ${green} green marbles. Find P(red)`, eq: `P(red) = ${red}/${total}`,
      steps: [`Total = ${red} + ${blue} + ${green} = ${total}`, `Simplify by ${g}`],
      ans: `${red / g}/${total / g}`,
    };
  },
  trans(rnd) {
    const x = rnd(-4, 4), y = rnd(-4, 4);
    return { q: 'Translate the point 3 right and 2 up', eq: `(${x}, ${y}) → (x + 3, y + 2)`, steps: ['Add 3 to the x-coordinate and 2 to the y-coordinate'], ans: `(${x + 3}, ${y + 2})` };
  },
};
