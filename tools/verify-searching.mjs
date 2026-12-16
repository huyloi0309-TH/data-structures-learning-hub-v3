// Verifies computed and trace quiz answers for Chapter 9 (Searching) by running real algorithms.
// Run from the project root:  node tools/verify-searching.mjs
import { quiz as seqQuiz } from '../assets/data/quizzes/sequential-search-quiz.js';
import { quiz as binQuiz } from '../assets/data/quizzes/binary-search-quiz.js';
import { quiz as bstQuiz } from '../assets/data/quizzes/binary-tree-search-quiz.js';

const byId = new Map([...seqQuiz, ...binQuiz, ...bstQuiz].map(q => [q.id, q]));

function binarySearchCount(arr, key) {
  let l = 0, h = arr.length - 1, cmp = 0;
  while (l <= h) {
    cmp++;
    const m = Math.floor((l + h) / 2);
    if (arr[m] === key) return { found: true, cmp };
    if (key > arr[m]) l = m + 1; else h = m - 1;
  }
  return { found: false, cmp };
}

function bstSearchCount(values, key) {
  let root = null;
  for (const v of values) {
    const node = { v, l: null, r: null };
    if (!root) { root = node; continue; }
    let p = root;
    while (true) {
      if (v < p.v) { if (!p.l) { p.l = node; break; } p = p.l; }
      else { if (!p.r) { p.r = node; break; } p = p.r; }
    }
  }
  let p = root, cmp = 0;
  while (p) { cmp++; if (p.v === key) return cmp; p = key < p.v ? p.l : p.r; }
  return cmp;
}

const checks = [
  ['sch-005', () => String(1000)],
  ['sch-006', () => String((15 + 1) / 2)],
  ['sch-007', () => String(1)],
  ['sch-008', () => String(1)],
  ['sch-013', () => String((45 + 1) / 2)],
  ['sch-016', () => `${binarySearchCount([5, 13, 29, 33, 42], 33).cmp} 次`],
  ['sch-017', () => String(binarySearchCount(Array.from({ length: 15 }, (_, i) => i + 1), 15).cmp)],
  ['sch-019', () => String(Math.floor(Math.log2(1000)) + 1)],
  ['sch-026', () => `${Math.floor(Math.log2(144)) + 1} 次`],
  ['sch-027', () => String(Math.floor(Math.log2(1024)) + 1)],
  ['sch-028', () => `${Math.floor(Math.log2(9)) + 1} 次`],
  ['sch-031', () => {
    const a = [3, 7, 12, 37, 41, 45, 62, 69, 80];
    return `${(a.indexOf(41) + 1) - binarySearchCount(a, 41).cmp} 次`;
  }],
  ['sch-032', () => String(binarySearchCount([1, 3, 5, 7, 9, 11, 13, 15, 17], 14).cmp)],
  ['sch-036', () => String(bstSearchCount([5, 7, 9, 2, 1, 4], 9))]
];

const errors = [];
for (const [id, simulate] of checks) {
  const q = byId.get(id);
  if (!q) { errors.push(`${id}: missing`); continue; }
  const expected = simulate();
  const actual = q.options[q.answer].zh;
  if (expected !== actual) errors.push(`${id}: got "${expected}", answer is "${actual}"`);
}
console.log(errors.length ? errors.join('\n') : `Searching simulations passed (${checks.length} computed questions verified)`);
process.exit(errors.length ? 1 : 0);
