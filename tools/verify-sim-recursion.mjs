// Verifies Recursion visualizers match real mathematical results.
// Run from project root:  node tools/verify-sim-recursion.mjs
import { traceFactorial, traceSum, traceFibonacci, traceGcd } from '../assets/js/structures/recursion.js';
import { traceHanoi } from '../assets/js/structures/hanoi.js';

function assert(cond, msg) { if (!cond) throw new Error(msg); }

const f5 = traceFactorial(5);
assert(f5.result === 120 && f5.calls === 5 && f5.muls === 4, `fact(5) failed: ${JSON.stringify(f5)}`);
// Confirm call stack grows to depth 5 then unwinds to 0
assert(Math.max(...f5.steps.map(s => s.stack.length)) === 5, 'fact(5) max stack depth should be 5');
assert(f5.steps[f5.steps.length - 1].stack.length === 0, 'fact(5) final stack must be empty');

const s4 = traceSum(4);
assert(s4.result === 10 && s4.calls === 4, 'sum(4) must equal 10 in 4 calls');

const fib6 = traceFibonacci(6);
assert(fib6.result === 8 && fib6.calls === 25, `fib(6) expected 8 in 25 calls, got ${fib6.result}/${fib6.calls}`);

const g1 = traceGcd(18, 15);
assert(g1.result === 3 && g1.calls === 2, `gcd(18,15) expected 3 in 2 calls, got ${g1.result}/${g1.calls}`);
const g2 = traceGcd(55, 32);
assert(g2.result === 1 && g2.calls === 6, `gcd(55,32) expected 1 in 6 calls, got ${g2.result}/${g2.calls}`);

const h3 = traceHanoi(3);
assert(h3.moves === 7 && h3.order.join(',') === '1,2,1,3,1,2,1', `hanoi(3) mismatch: ${h3.order.join(',')}`);
const h5 = traceHanoi(5);
assert(h5.moves === 31, `hanoi(5) moves expected 31, got ${h5.moves}`);

console.log('Recursion simulation checks passed (fact, sum, fib, gcd, hanoi)');
