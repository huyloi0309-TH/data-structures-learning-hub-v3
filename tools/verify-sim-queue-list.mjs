// Verifies Queue & List simulation structures match real data structure behavior.
// Run from project root:  node tools/verify-sim-queue-list.mjs
import { traceLinearQueue, traceCircularQueue } from '../assets/js/structures/queue.js';
import { traceArrayInsert, traceMemoryFit, traceLinkedList } from '../assets/js/structures/linked-list.js';

function assert(cond, msg) { if (!cond) throw new Error(msg); }

const q1 = traceLinearQueue([
  { type: 'enqueue', val: 'A' }, { type: 'dequeue' },
  { type: 'enqueue', val: 'B' }, { type: 'enqueue', val: 'C' },
  { type: 'enqueue', val: 'D' }, { type: 'dequeue' }
], 6);
assert(q1.items.join('') === 'CD', `Linear queue expected CD, got ${q1.items.join('')}`);

// Circular queue of 8 slots must hold at most 7 items
const cqOps = Array.from({ length: 8 }, (_, i) => ({ type: 'enqueue', val: i + 1 }));
const cq = traceCircularQueue(cqOps, 8);
assert(cq.items.length === 7, `Circular queue(8) must store max 7 items, got ${cq.items.length}`);

// Ordered array insert 12 into [1,4,10,15,30] -> 2 shifts
const ins = traceArrayInsert([1, 4, 10, 15, 30], 12);
assert(ins.shifts === 2 && ins.result.join(',') === '1,4,10,12,15,30', `Array insert failed: ${ins.result}`);

// Memory fit strategies on [120, 50, 200, 80, 150] requesting 70 KB
assert(traceMemoryFit([120, 50, 200, 80, 150], 70, 'first-fit').chosen === 0, 'First fit must pick 120 (idx 0)');
assert(traceMemoryFit([120, 50, 200, 80, 150], 70, 'best-fit').chosen === 3, 'Best fit must pick 80 (idx 3)');
assert(traceMemoryFit([120, 50, 200, 80, 150], 70, 'worst-fit').chosen === 2, 'Worst fit must pick 200 (idx 2)');

// Linked list operations
const ll = traceLinkedList(['A', 'B'], [
  { type: 'insertHead', val: 'X' },
  { type: 'insertTail', val: 'Y' },
  { type: 'deleteHead' }
]);
assert(ll.result.join(',') === 'A,B,Y', `Linked list expected A,B,Y, got ${ll.result.join(',')}`);

console.log('Queue & List simulation checks passed (linear, circular, array-shift, memory-fit, linked-list)');
