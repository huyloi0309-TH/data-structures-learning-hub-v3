// Pure quiz logic (no DOM): filtering, shuffling with answer-index preservation,
// grading, breakdown by module/topic, and localStorage state helpers.

export const LETTERS = ['A', 'B', 'C', 'D'];

/** Fisher-Yates shuffle returning a new array. Accepts an optional RNG for deterministic tests. */
export function shuffle(items, rng = Math.random) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Prepare a session question list.
 * Each item keeps the original question fields plus:
 *  - displayOptions: the 4 options in display order (each keeps origIndex)
 *  - correctPos: index (0..3) of the correct option inside displayOptions
 */
export function buildSessionQuestions(questions, opts = {}) {
  const {
    shuffleQuestions = true,
    shuffleOptions = true,
    limit = null,
    rng = Math.random
  } = opts;
  let pool = shuffleQuestions ? shuffle(questions, rng) : questions.slice();
  if (Number.isInteger(limit) && limit > 0 && limit < pool.length) {
    pool = pool.slice(0, limit);
  }
  return pool.map(q => {
    const tagged = q.options.map((opt, origIndex) => ({ ...opt, origIndex }));
    const displayOptions = shuffleOptions ? shuffle(tagged, rng) : tagged;
    const correctPos = typeof q.answer === 'string'
      ? displayOptions.findIndex(o => o.key === q.answer)
      : displayOptions.findIndex(o => o.origIndex === q.answer);
    if (correctPos < 0) throw new Error(`Question ${q.id}: invalid answer index ${q.answer}`);
    return { ...q, displayOptions, correctPos };
  });
}

/** Filter questions by scope: 'all-book', 'module', 'topic', 'chapter', 'wrong', 'flagged'. */
export function filterQuestions(allQuestions, lessons, scope = {}) {
  const { type = 'all-book', value = '', includeAi = false, wrongIds = [], flaggedIds = [] } = scope;
  const topicToModule = new Map(lessons.map(l => [l.slug, l.module]));
  const base = includeAi ? allQuestions : allQuestions.filter(q => q.source !== 'ai');
  if (type === 'all-book') return allQuestions.filter(q => q.source !== 'ai');
  if (type === 'module') return base.filter(q => topicToModule.get(q.topic) === value);
  if (type === 'topic') return base.filter(q => q.topic === value);
  if (type === 'chapter') return base.filter(q => q.chapter === value);
  if (type === 'wrong') {
    const set = new Set(wrongIds);
    return allQuestions.filter(q => set.has(q.id));
  }
  if (type === 'flagged') {
    const set = new Set(flaggedIds);
    return allQuestions.filter(q => set.has(q.id));
  }
  return base;
}

/** Grade a completed or in-progress session. choices is a Map or plain object { [id]: chosenPos }. */
export function gradeSession(sessionQuestions, choices, lessons = []) {
  const topicToModule = new Map(lessons.map(l => [l.slug, l.module]));
  const getChoice = id => (choices instanceof Map ? choices.get(id) : choices[id]);
  let correct = 0;
  let answered = 0;
  const wrong = [];
  const byModule = {};
  const byTopic = {};

  for (const q of sessionQuestions) {
    const chosenPos = getChoice(q.id);
    const hasAnswer = Number.isInteger(chosenPos) && chosenPos >= 0 && chosenPos < q.displayOptions.length;
    const isCorrect = hasAnswer && chosenPos === q.correctPos;
    if (hasAnswer) answered++;
    if (isCorrect) correct++;
    else {
      wrong.push({
        question: q,
        chosenPos: hasAnswer ? chosenPos : null,
        chosenOption: hasAnswer ? q.displayOptions[chosenPos] : null,
        correctPos: q.correctPos,
        correctOption: q.displayOptions[q.correctPos]
      });
    }
    const mod = topicToModule.get(q.topic) || q.chapter || 'other';
    byModule[mod] = byModule[mod] || { total: 0, correct: 0 };
    byModule[mod].total++;
    if (isCorrect) byModule[mod].correct++;

    const topicKey = q.topic || q.chapter || 'other';
    byTopic[topicKey] = byTopic[topicKey] || { total: 0, correct: 0 };
    byTopic[topicKey].total++;
    if (isCorrect) byTopic[topicKey].correct++;
  }

  const total = sessionQuestions.length;
  const unanswered = total - answered;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  return { total, answered, unanswered, correct, wrongCount: wrong.length, percent, wrong, byModule, byTopic };
}

/** Format seconds as MM:SS. */
export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
