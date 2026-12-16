// Exhaustive automated quiz test (Phase E):
// 1) Verifies 127 exact book questions, unique IDs, valid answers (0..3), 4 bilingual options, bilingual explanations.
// 2) Runs 1,000 shuffle-and-grade rounds on all 127 book questions verifying 100% grading accuracy.
// Run from project root:  node tools/test-quiz.mjs
import { allQuestions, bookQuestions } from '../assets/data/quizzes/index.js';
import { lessons } from '../assets/data/lessons.js';
import { buildSessionQuestions, gradeSession, filterQuestions } from '../assets/js/structures/quiz-core.js';

function assert(cond, msg) { if (!cond) throw new Error(msg); }
const isBi = v => v && typeof v.zh === 'string' && v.zh.trim() && typeof v.vi === 'string' && v.vi.trim();

assert(bookQuestions.length === 127, `Expected 127 book questions, got ${bookQuestions.length}`);

const ids = new Set();
for (const q of allQuestions) {
  assert(!ids.has(q.id), `Duplicate question id: ${q.id}`);
  ids.add(q.id);
  assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3, `${q.id}: invalid answer ${q.answer}`);
  assert(isBi(q.question), `${q.id}: question missing zh/vi`);
  assert(isBi(q.explanation), `${q.id}: explanation missing zh/vi`);
  assert(Array.isArray(q.options) && q.options.length === 4, `${q.id}: needs 4 options`);
  q.options.forEach((o, i) => assert(isBi(o), `${q.id}: option ${i} missing zh/vi`));
}

// Verify filter 'all-book' returns exact 127 book questions
assert(filterQuestions(allQuestions, lessons, { type: 'all-book' }).length === 127, 'all-book filter must return 127');

// 1000 rounds of shuffling both question order and option order
for (let r = 0; r < 1000; r++) {
  const session = buildSessionQuestions(bookQuestions, { shuffleQuestions: true, shuffleOptions: true });
  assert(session.length === 127, `Round ${r}: length mismatch`);
  const allCorrectChoices = new Map();
  for (const sq of session) {
    // Confirm the option at correctPos has the exact original answer text
    const expectedText = sq.options[sq.answer].zh;
    assert(sq.displayOptions[sq.correctPos].zh === expectedText, `Round ${r} ${sq.id}: option mapping corrupted`);
    allCorrectChoices.set(sq.id, sq.correctPos);
  }
  const res = gradeSession(session, allCorrectChoices, lessons);
  assert(res.correct === 127 && res.percent === 100 && res.wrongCount === 0, `Round ${r}: grading mismatch`);
}

// Verify wrong-answer grading
const sample = buildSessionQuestions(bookQuestions.slice(0, 10), { shuffleQuestions: false, shuffleOptions: true });
const wrongChoices = new Map(sample.map(q => [q.id, (q.correctPos + 1) % 4]));
const wrongRes = gradeSession(sample, wrongChoices, lessons);
assert(wrongRes.correct === 0 && wrongRes.wrongCount === 10 && wrongRes.percent === 0, 'Wrong choice grading failed');

console.log(`Quiz tests passed: 127 book questions + ${allQuestions.length - 127} AI supplements verified across 1000 shuffle rounds`);
