/* catalog.js — the multi-grade curriculum registry.
   Data files push onto window.CURRICULUMS (see curriculum-grade8.js header).
   Latest file per grade wins when loading files at runtime. */
'use strict';
import { BASE_H } from './helpers.js';

export let catalogs = [];

/** (Re)read the registry; returns the sorted list. */
export function loadCatalogs() {
  const raw = (window.CURRICULUMS || []).concat(window.CURRICULUM ? [window.CURRICULUM] : []);
  const byGrade = new Map();
  for (const c of raw) byGrade.set(c.grade || 0, c); // latest wins
  catalogs = [...byGrade.values()].sort((a, b) => a.grade - b.grade);
  return catalogs;
}

/** Merged helper namespace: engine base + every catalog's own helpers. */
export function mergedHelpers() {
  return catalogs.reduce((acc, c) => Object.assign(acc, c.helpers || {}), { ...BASE_H });
}

/** Unique topic key "grade:id". */
export const topicKey = (grade, id) => `${grade}:${id}`;

/** Resolve a topic key to { catalog, topic, items } or null. */
export function resolveTopic(key) {
  const [gradeStr, id] = key.split(':');
  const catalog = catalogs.find((c) => String(c.grade) === gradeStr);
  if (!catalog) return null;
  const topic = catalog.topics.find((t) => t.id === id);
  if (!topic) return null;
  return { catalog, topic, items: catalog.items.filter((i) => i.t === id), grade: catalog.grade };
}

/** Sheet titles for 1 vs many loaded grades. */
export function sheetTitles() {
  const many = catalogs.length > 1;
  const title = many ? 'BC Math Studio' : `${catalogs[0]?.title || 'Math Practice'} — Practice Generator`;
  const ptitle = many ? 'BC Math Practice' : `${catalogs[0]?.title || 'Math'} Practice`;
  return { title, ptitle };
}
