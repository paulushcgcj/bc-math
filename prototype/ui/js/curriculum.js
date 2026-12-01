/* curriculum.js — demo topic taxonomy (real BC names arrive with the engine wiring). */
'use strict';
import { G } from './generators.js';

export const CUR = {
  6: { label: 'Grade 6 Mathematics', topics: [
    { n: 'Grade 6: Fractions, Decimals & Percentages', g: G.pct },
    { n: 'Grade 6: Ratio & Proportional Reasoning', g: G.ratio },
    { n: 'Grade 6: Patterns & Linear Relations', g: G.lin },
  ] },
  7: { label: 'Grade 7 Mathematics', topics: [
    { n: 'Grade 7: Integers — Addition & Subtraction', g: G.intAdd },
    { n: 'Grade 7: Fraction & Decimal Operations', g: G.fracDec },
    { n: 'Grade 7: Introduction to Linear Equations', g: G.twoStep },
    { n: 'Grade 7: Circle Graphs & Probability', g: G.prob },
  ] },
  8: { label: 'Grade 8 Mathematics', topics: [
    { n: 'Grade 8: Powers, Roots & Scientific Notation', g: G.pow },
    { n: 'Grade 8: Square & Cube Roots', g: G.root },
    { n: 'Grade 8: Operations with Fractions', g: G.fracOp },
    { n: 'Grade 8: Order of Operations (BEDMAS)', g: G.bedmas },
    { n: 'Grade 8: Linear Relations', g: G.twoStep },
    { n: 'Grade 8: Volume of Prisms & Cylinders', g: G.vol },
    { n: 'Grade 8: Transformations & Symmetry', g: G.trans },
  ] },
  9: { label: 'Grade 9 Mathematics', topics: [
    { n: 'Grade 9: Linear Relations & Equations', g: G.twoStep },
    { n: 'Grade 9: Systems of Linear Equations', g: G.distSol },
    { n: 'Grade 9: Exponent Laws', g: G.pow },
    { n: 'Grade 9: Factoring & Expanding', g: G.twoStepVar },
    { n: 'Grade 9: Measurement — Volume', g: G.vol },
    { n: 'Grade 9: Probability & Data Collection', g: G.prob },
  ] },
  /* Courses without demo topics render the "coming soon" note. */
  fpc10: { label: 'Foundations & Pre-Calculus 10', topics: [] },
  wm10: { label: 'Workplace Mathematics 10', topics: [] },
  pc11: { label: 'Pre-calculus 11', topics: [] },
  pc12: { label: 'Pre-calculus 12', topics: [] },
};

/** Map difficulty label -> generator difficulty (0 = mixed: alternates per index). */
export const DIFF = { Standard: 1, Challenge: 2, Mixed: 0 };

/** Topics of a grade key, falling back to Grade 9 for unknown keys. */
export function topicsOf(grade) {
  return (CUR[String(grade)] || CUR['9']).topics;
}
