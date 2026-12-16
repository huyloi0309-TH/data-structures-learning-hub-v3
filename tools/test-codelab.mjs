// Unit tests for assets/js/structures/code-core.js
import assert from 'node:assert/strict';
import {
  normalizeCodeLine,
  diffTokens,
  checkCodeLine,
  checkExercise,
  buildCodeExamPool
} from '../assets/js/structures/code-core.js';
import { codeTopics } from '../assets/data/code/index.js';

// 1. normalizeCodeLine
assert.equal(normalizeCodeLine('   return   n * fact( n - 1 );  '), 'return n * fact( n - 1 );');
assert.equal(normalizeCodeLine('\tFront\t=\tFront + 1;\n'), 'Front = Front + 1;');
assert.equal(normalizeCodeLine('return n*fact(n-1);', { ignoreAllWhitespace: false }), 'return n*fact(n-1);');
assert.equal(normalizeCodeLine('return n * fact(n - 1);', { ignoreAllWhitespace: true }), 'returnn*fact(n-1);');
assert.notEqual(normalizeCodeLine('return N;'), normalizeCodeLine('return n;'), 'Must preserve case');

// 2. checkCodeLine: whitespace differences vs real differences
const variants = ['return n * fact(n - 1);', 'return (n * fact(n - 1));'];
assert.equal(checkCodeLine('  return   n * fact(n - 1);  ', variants).matched, true);
assert.equal(checkCodeLine('return (n * fact(n - 1));', variants).matched, true);
assert.equal(checkCodeLine('return n*fact(n-1);', variants, { ignoreAllWhitespace: false }).matched, false);
assert.equal(checkCodeLine('return n*fact(n-1);', variants, { ignoreAllWhitespace: true }).matched, true);

// Real errors must be rejected even with ignoreAllWhitespace: true
assert.equal(checkCodeLine('return n * fact(n - 1)', variants, { ignoreAllWhitespace: true }).matched, false, 'Missing semicolon');
assert.equal(checkCodeLine('return m * fact(n - 1);', variants, { ignoreAllWhitespace: true }).matched, false, 'Wrong variable');
assert.equal(checkCodeLine('return n + fact(n - 1);', variants, { ignoreAllWhitespace: true }).matched, false, 'Wrong operator');
assert.equal(checkCodeLine('return N * fact(n - 1);', variants, { ignoreAllWhitespace: true }).matched, false, 'Wrong case');
assert.equal(checkCodeLine('   ', variants).matched, false, 'Empty input');

const mismatch = checkCodeLine('return n + fact(n - 1);', variants);
assert.equal(mismatch.matched, false);
assert.ok(mismatch.diff && mismatch.diff.userMarked.some(t => !t.ok), 'Diff marks wrong operator token');

// 3. diffTokens sanity
const d = diffTokens('Front = Front - 1;', 'Front = Front + 1;');
assert.equal(d.userMarked.find(t => t.text === '-')?.ok, false);
assert.equal(d.userMarked.find(t => t.text === 'Front')?.ok, true);

// 4. checkExercise (multi-line)
const sampleEx = {
  id: 'test-ex',
  level: 2,
  hidden: [2, 4],
  answers: [
    ['if (n <= 1) return 1;', 'if (n == 0 || n == 1) return 1;'],
    ['return n * fact(n - 1);']
  ]
};
const partial = checkExercise(sampleEx, ['if (n <= 1) return 1;', 'return n * fact(n);']);
assert.equal(partial.allMatched, false);
assert.equal(partial.slots[0].matched, true);
assert.equal(partial.slots[1].matched, false);

const full = checkExercise(sampleEx, ['  if (n == 0 || n == 1)   return 1; ', 'return n * fact(n - 1);']);
assert.equal(full.allMatched, true);
assert.equal(full.slots.length, 2);

// 5. buildCodeExamPool
const poolAll = buildCodeExamPool(codeTopics, { moduleId: 'all', topicId: 'all', level: 'mix', count: 0 });
assert.equal(poolAll.length, codeTopics.reduce((s, t) => s + t.exercises.length, 0));

const poolRecLvl1 = buildCodeExamPool(codeTopics, { moduleId: 'recursion', level: 1, count: 0 });
assert.ok(poolRecLvl1.length >= 5);
assert.ok(poolRecLvl1.every(item => item.topic.chapter === 'recursion' && item.exercise.level === 1));

const poolCapped = buildCodeExamPool(codeTopics, { count: 7, rng: () => 0.5 });
assert.equal(poolCapped.length, 7);

console.log('Code Lab unit tests passed (normalizeCodeLine, diffTokens, checkCodeLine, checkExercise, buildCodeExamPool)');
