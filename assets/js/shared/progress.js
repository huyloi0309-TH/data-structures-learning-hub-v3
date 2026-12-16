// LocalStorage persistence for quiz progress, wrong/flagged questions, and exam history.
// Every storage operation is wrapped in try/catch so private-browsing modes never crash.

const KEYS = {
  ds: 'dshub-quiz-progress-v1',
  net: 'net:quiz-progress-v1'
};
const storageKey = subject => KEYS[subject] || KEYS.ds;

const EMPTY = () => ({
  answered: {},    // { [questionId]: { correct: boolean, lastAt: number } }
  wrongIds: [],    // question ids most recently missed
  flaggedIds: [],  // bookmarked question ids
  visitedLessons: [], // lesson slugs the learner has opened
  history: [],     // last 30 completed attempts { date, mode, scopeLabel, score, total, percent, seconds }
  bestPercent: 0,
  codeLab: { completed: {}, attempts: {}, history: [], bestPercent: 0 }
});

export function loadProgress(subject = 'ds') {
  try {
    const raw = localStorage.getItem(storageKey(subject));
    if (!raw) return EMPTY();
    const parsed = JSON.parse(raw);
    const cl = parsed.codeLab && typeof parsed.codeLab === 'object' ? parsed.codeLab : {};
    return {
      answered: parsed.answered && typeof parsed.answered === 'object' ? parsed.answered : {},
      wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      visitedLessons: Array.isArray(parsed.visitedLessons) ? parsed.visitedLessons : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      bestPercent: typeof parsed.bestPercent === 'number' ? parsed.bestPercent : 0,
      codeLab: {
        completed: cl.completed && typeof cl.completed === 'object' ? cl.completed : {},
        attempts: cl.attempts && typeof cl.attempts === 'object' ? cl.attempts : {},
        history: Array.isArray(cl.history) ? cl.history : [],
        bestPercent: typeof cl.bestPercent === 'number' ? cl.bestPercent : 0
      }
    };
  } catch {
    return EMPTY();
  }
}

export function recordCodeExercise(exId, passed, selfMarked = false) {
  const state = loadProgress();
  state.codeLab.attempts[exId] = (state.codeLab.attempts[exId] || 0) + 1;
  state.codeLab.completed[exId] = { passed: Boolean(passed), selfMarked: Boolean(selfMarked), lastAt: Date.now() };
  saveProgress(state);
  return state;
}

export function recordCodeExam(entry) {
  const state = loadProgress();
  state.codeLab.history.unshift({ ...entry, date: Date.now() });
  if (state.codeLab.history.length > 20) state.codeLab.history.length = 20;
  if (entry.percent > state.codeLab.bestPercent) state.codeLab.bestPercent = entry.percent;
  saveProgress(state);
  return state;
}

export function clearCodeProgress() {
  const state = loadProgress();
  state.codeLab = { completed: {}, attempts: {}, history: [], bestPercent: 0 };
  saveProgress(state);
  return state;
}

/** Mark a lesson slug or chapter id as visited in localStorage. */
export function markLessonVisited(slug, subject = 'ds') {
  const state = loadProgress(subject);
  if (!state.visitedLessons.includes(slug)) {
    state.visitedLessons.push(slug);
    saveProgress(state, subject);
  }
  return state;
}

export function saveProgress(state, subject = 'ds') {
  try {
    localStorage.setItem(storageKey(subject), JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress(subject = 'ds') {
  const fresh = EMPTY();
  try { localStorage.removeItem(storageKey(subject)); } catch { /* ignore */ }
  return fresh;
}

/** Record a single answered question (used immediately in Practice mode or on Exam submit). */
export function recordAnswer(questionId, isCorrect, subject = 'ds') {
  const state = loadProgress(subject);
  state.answered[questionId] = { correct: Boolean(isCorrect), lastAt: Date.now() };
  const wrongSet = new Set(state.wrongIds);
  if (isCorrect) wrongSet.delete(questionId);
  else wrongSet.add(questionId);
  state.wrongIds = [...wrongSet];
  saveProgress(state, subject);
  return state;
}

/** Toggle bookmark flag on a question id. Returns updated boolean flagged state. */
export function toggleFlag(questionId, subject = 'ds') {
  const state = loadProgress(subject);
  const set = new Set(state.flaggedIds);
  const nowFlagged = !set.has(questionId);
  if (nowFlagged) set.add(questionId);
  else set.delete(questionId);
  state.flaggedIds = [...set];
  saveProgress(state, subject);
  return nowFlagged;
}

/** Save a completed attempt summary and update bestPercent. */
export function recordAttempt(entry, subject = 'ds') {
  const state = loadProgress(subject);
  state.history.unshift({ ...entry, date: Date.now() });
  if (state.history.length > 30) state.history.length = 30;
  if (entry.percent > state.bestPercent) state.bestPercent = entry.percent;
  saveProgress(state, subject);
  return state;
}
