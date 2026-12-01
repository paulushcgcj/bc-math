/* state.js — shared sheet state, URL-synced so pages exchange a sheet via query string. */
'use strict';
import { topicsOf, DIFF } from './curriculum.js';
import { rngFor } from './prng.js';

const MIN_QUESTIONS = 4;
const MAX_QUESTIONS = 12;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const bool = (param, dflt) => param === null ? dflt : param === '1';

const query = new URLSearchParams(location.search);

export const S = {
  grade: query.get('g') || '9',
  topic: +(query.get('t') || 0),
  difficulty: query.get('d') || 'Standard',
  count: clamp(+(query.get('n') || 8), MIN_QUESTIONS, MAX_QUESTIONS),
  answers: query.get('a') === '1',
  seed: +(query.get('s') || 0),
  grid: bool(query.get('grid'), true),
  header: bool(query.get('h'), true),
};

/** Current topic object, or null when the course has no topics yet. */
export function currentTopic() {
  const topics = topicsOf(S.grade);
  if (!topics.length || !topics[S.topic]) S.topic = 0;
  return topics[S.topic] || null;
}

/** The problem for slot i — deterministic from (topic, seed, i, difficulty). */
export function problem(i) {
  const topic = currentTopic();
  if (!topic) return null;
  const rnd = rngFor(S.topic * 997 + S.seed * 131 + i * 17 + 7);
  const difficulty = DIFF[S.difficulty] || (i % 2 + 1); // Mixed alternates 1/2
  return topic.g(rnd, difficulty);
}

/** Sheet title derived from the topic name ("Grade 8: X" -> "Grade 8 — X"). */
export function sheetName() {
  const topic = currentTopic();
  return topic ? topic.n.replace(':', ' —') : 'BC Mathematics';
}

/** Serialize the full state for cross-page navigation. */
export function stateQuery() {
  const p = new URLSearchParams();
  p.set('g', S.grade); p.set('t', S.topic);
  p.set('d', S.difficulty); p.set('n', S.count);
  p.set('a', S.answers ? '1' : '0'); p.set('s', S.seed);
  p.set('grid', S.grid ? '1' : '0'); p.set('h', S.header ? '1' : '0');
  return p.toString();
}
