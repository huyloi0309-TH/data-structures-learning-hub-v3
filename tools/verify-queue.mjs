// Verifies computed and trace quiz answers for Chapter 4 (Queue) by running real simulations.
// Run from the project root:  node tools/verify-queue.mjs
import { quiz as queueQuiz } from '../assets/data/quizzes/queue-quiz.js';
import { quiz as arrayQueueQuiz } from '../assets/data/quizzes/array-queue-quiz.js';

const byId = new Map([...queueQuiz, ...arrayQueueQuiz].map(q => [q.id, q]));

/** Pure linear array queue matching textbook section 4-2 (Front = Rear = -1, size N). */
class ArrayQueue {
  constructor(size) {
    this.size = size;
    this.data = new Array(size);
    this.front = -1;
    this.rear = -1;
  }
  isFull() { return this.rear === this.size - 1; }
  isEmpty() { return this.front === this.rear; }
  add(item) {
    if (this.isFull()) return false;
    this.data[++this.rear] = item;
    return true;
  }
  delete() {
    if (this.isEmpty()) return null;
    return this.data[++this.front];
  }
  items() {
    return this.data.slice(this.front + 1, this.rear + 1);
  }
}

const checks = [
  ['que-005', () => {
    // Circular queue of capacity 8 reserves 1 empty slot to distinguish full vs empty => max 7 items
    const N = 8;
    let front = 0, rear = 0, count = 0;
    while ((rear + 1) % N !== front) { rear = (rear + 1) % N; count++; }
    return count === 7 ? '以上皆是' : 'mismatch';
  }],
  ['que-006', () => {
    const q = new ArrayQueue(10);
    q.add('A'); q.delete(); q.add('B'); q.add('C'); q.add('D'); q.delete();
    return q.items().join('');
  }],
  ['que-007', () => {
    const q = new ArrayQueue(10);
    q.add(1); q.add(2); q.add(3); q.delete(); q.add(4);
    return q.items().join(' ');
  }],
  ['que-013', () => {
    const q = new ArrayQueue(10);
    q.add('A'); q.add('B'); q.add('C'); q.delete(); q.add('D');
    return String(q.delete());
  }],
  ['que-014', () => {
    const stack = [];
    for (const x of [1, 2, 3, 4]) stack.push(x);
    const q = new ArrayQueue(10);
    for (let i = 0; i < 3; i++) q.add(stack.pop());
    q.delete(); // 1st dequeue
    return String(q.delete()); // 2nd dequeue
  }],
  ['que-015', () => {
    const N = 5;
    const q = new ArrayQueue(N);
    for (let i = 0; i < N; i++) q.add(i);
    return q.isFull() && q.rear === N - 1 ? 'Rear = N−1' : 'mismatch';
  }],
  ['que-016', () => {
    const q = new ArrayQueue(5);
    return q.isEmpty() && q.front === -1 && q.rear === -1 ? 'Front = Rear = −1' : 'mismatch';
  }]
];

const errors = [];
for (const [id, simulate] of checks) {
  const q = byId.get(id);
  if (!q) { errors.push(`${id}: missing from queue quiz files`); continue; }
  const expected = simulate();
  const actual = q.options[q.answer].zh;
  if (expected !== actual) errors.push(`${id}: simulation got "${expected}", but answer index ${q.answer} is "${actual}"`);
}

console.log(errors.length ? errors.join('\n') : `Queue simulations passed (${checks.length} computed/trace questions verified)`);
process.exit(errors.length ? 1 : 0);
