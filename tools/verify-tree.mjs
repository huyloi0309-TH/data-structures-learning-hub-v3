// Verifies computed and trace quiz answers for Chapter 6 (Tree) by real calculations/simulations.
// Run from the project root:  node tools/verify-tree.mjs
import { quiz as treeQuiz } from '../assets/data/quizzes/tree-quiz.js';
import { quiz as reprQuiz } from '../assets/data/quizzes/tree-representation-quiz.js';
import { quiz as binQuiz } from '../assets/data/quizzes/binary-tree-quiz.js';

const byId = new Map([...treeQuiz, ...reprQuiz, ...binQuiz].map(q => [q.id, q]));

function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }
function catalan(n) { return fact(2 * n) / (fact(n + 1) * fact(n)); }

const checks = [
  ['tre-005', () => {
    const adj = { A: ['B', 'C'], B: ['D'], D: ['H'], H: [], C: ['E', 'F', 'G'], E: [], F: [], G: [] };
    return String(Object.values(adj).filter(c => c.length === 0).length);
  }],
  ['tre-011', () => {
    // k = 2 waste ratio = (k - 1) / k
    return `${2 - 1}/${2}`;
  }],
  ['tre-012', () => String(2 ** (4 - 1))],
  ['tre-013', () => String(2 ** 4 - 1)],
  ['tre-014', () => String(Math.floor(Math.log2(25)) + 1)],
  ['tre-016', () => String(catalan(4))],
  ['tre-017', () => String(Math.floor(Math.log2(300)) + 1)]
];

const errors = [];
for (const [id, simulate] of checks) {
  const q = byId.get(id);
  if (!q) { errors.push(`${id}: missing`); continue; }
  const expected = simulate();
  const actual = q.options[q.answer].zh;
  if (expected !== actual) errors.push(`${id}: got "${expected}", answer is "${actual}"`);
}
console.log(errors.length ? errors.join('\n') : `Tree simulations passed (${checks.length} computed questions verified)`);
process.exit(errors.length ? 1 : 0);
