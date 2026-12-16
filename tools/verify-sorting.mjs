// Verifies computed and trace quiz answers for Chapter 8 (Sorting) by running real algorithms.
// Run from the project root:  node tools/verify-sorting.mjs
import { quiz as bubbleQuiz } from '../assets/data/quizzes/bubble-sort-quiz.js';
import { quiz as selQuiz } from '../assets/data/quizzes/selection-sort-quiz.js';

const byId = new Map([...bubbleQuiz, ...selQuiz].map(q => [q.id, q]));

const checks = [
  ['srt-012', () => {
    const a = [21, 19, 37, 5, 2];
    for (let j = 0; j < a.length - 1; j++) {
      if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; break; }
    }
    return a.join(', ');
  }],
  ['srt-013', () => {
    const a = [30, 50, 20, 60, 40];
    for (let j = 0; j < a.length - 1; j++) {
      if (a[j] < a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];
    }
    return a.join(', ');
  }],
  ['srt-016', () => {
    const a = [10, 5, 25, 30, 15];
    let cmp = 0;
    for (let i = 0; i < a.length - 1; i++) {
      let max = i;
      for (let j = i + 1; j < a.length; j++) { cmp++; if (a[j] > a[max]) max = j; }
      [a[i], a[max]] = [a[max], a[i]];
    }
    return String(cmp);
  }],
  ['srt-017', () => {
    const a = [22, 35, 62, 15, 47];
    for (let i = 0; i < 2; i++) {
      let max = i;
      for (let j = i + 1; j < a.length; j++) if (a[j] > a[max]) max = j;
      [a[i], a[max]] = [a[max], a[i]];
    }
    return a.join(', ');
  }],
  ['srt-018', () => `${10 - 1} 次`],
  ['srt-019', () => String(30 - 1)],
  ['srt-020', () => {
    const a = [24, 57, 48, 37, 12, 92, 86, 34];
    for (let i = 0; i < 2; i++) {
      let max = i;
      for (let j = i + 1; j < a.length; j++) if (a[j] > a[max]) max = j;
      [a[i], a[max]] = [a[max], a[i]];
    }
    return a.join(', ');
  }]
];

const errors = [];
for (const [id, simulate] of checks) {
  const q = byId.get(id);
  if (!q) { errors.push(`${id}: missing`); continue; }
  const expected = simulate();
  const actual = q.options[q.answer].zh;
  if (expected !== actual) errors.push(`${id}: got "${expected}", answer is "${actual}"`);
}
console.log(errors.length ? errors.join('\n') : `Sorting simulations passed (${checks.length} computed questions verified)`);
process.exit(errors.length ? 1 : 0);
