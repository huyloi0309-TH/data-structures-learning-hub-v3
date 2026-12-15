// Verifies computed and trace quiz answers by running real algorithmic simulations.
// Run from the project root:  node tools/verify-answers.mjs
import { readdirSync } from 'node:fs';

const quizDir = 'assets/data/quizzes';
const byId = new Map();
for (const file of readdirSync(quizDir).filter(f => f.endsWith('-quiz.js'))) {
  const { quiz } = await import(`../${quizDir}/${file}`);
  for (const q of quiz) byId.set(q.id, q);
}

// --- Pure simulation helpers for Recursion ---
function factBase3(n) { return n === 0 ? 1 : 3 * factBase3(n - 1); }
function fRec009(n) { return n === 0 ? 1 : 2 * fRec009(n - 1) + 8; }
function stdFactCalls(n) {
  let calls = 0;
  function f(k) { calls++; return k === 1 ? 1 : k * f(k - 1); }
  return { value: f(n), calls };
}
function fib(n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }
function gcdBook(a, b) {
  let calls = 0;
  function g(x, y) {
    calls++;
    const c = x % y;
    return c === 0 ? y : g(y, c);
  }
  return { value: g(a, b), calls };
}
function hanoiOrder(n, out = []) {
  if (n === 1) { out.push(1); return out; }
  hanoiOrder(n - 1, out);
  out.push(n);
  hanoiOrder(n - 1, out);
  return out;
}

const checks = [
  ['rec-008', () => String(factBase3(4)), q => q.options[q.answer].zh],
  ['rec-009', () => String(fRec009(4)), q => q.options[q.answer].zh],
  ['rec-010', () => String(fib(7)), q => q.options[q.answer].zh],
  ['rec-011', () => String(fib(8)), q => q.options[q.answer].zh],
  ['rec-013', () => `${gcdBook(18, 15).calls} 次`, q => q.options[q.answer].zh],
  ['rec-014', () => `${gcdBook(55, 32).calls} 次`, q => q.options[q.answer].zh],
  ['rec-015', () => hanoiOrder(2).join(', '), q => q.options[q.answer].zh],
  ['rec-016', () => hanoiOrder(3).join(','), q => q.options[q.answer].zh],
  ['rec-017', () => `${hanoiOrder(2).length}, ${hanoiOrder(3).length}`, q => q.options[q.answer].zh],
  ['rec-018', () => String((1 << 5) - 1), q => q.options[q.answer].zh],
  ['rec-019', () => '2ⁿ−1', q => q.options[q.answer].zh],
  ['rec-ai-001', () => {
    const r = stdFactCalls(5);
    return `${r.value}，呼叫 ${r.calls} 次`;
  }, q => q.options[q.answer].zh],
  ['rec-ai-002', () => {
    const r = gcdBook(48, 18);
    return `${r.value}，呼叫 ${r.calls} 次`;
  }, q => q.options[q.answer].zh],
];

const errors = [];
for (const [id, simulate, pickChosen] of checks) {
  const q = byId.get(id);
  if (!q) { errors.push(`${id}: missing from generated quizzes`); continue; }
  const expected = simulate();
  const actual = pickChosen(q);
  if (expected !== actual) errors.push(`${id}: simulation got "${expected}", but answer index ${q.answer} is "${actual}"`);
}

console.log(errors.length ? errors.join('\n') : `Answer simulations passed (${checks.length} computed questions verified)`);
process.exit(errors.length ? 1 : 0);
