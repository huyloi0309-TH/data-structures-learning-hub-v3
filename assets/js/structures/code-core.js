// Pure Code Lab logic (no DOM): line normalization, answer matching, diff tokens, and exam pool builder.

/**
 * Normalize a single line of C code for comparison.
 * Always trims outer whitespace, collapses internal whitespace runs to one space, and preserves case.
 * When ignoreAllWhitespace is true, removes all whitespace characters.
 */
export function normalizeCodeLine(line, { ignoreAllWhitespace = false } = {}) {
  const s = String(line ?? '').trim().replace(/\s+/g, ' ');
  return ignoreAllWhitespace ? s.replace(/\s+/g, '') : s;
}

/**
 * Tokenize a code line into words, operators/punctuation, and whitespace-collapsed chunks
 * so mismatches can be highlighted clearly.
 */
export function diffTokens(userLine, expectedLine) {
  const tok = s => String(s ?? '').trim().match(/[A-Za-z_]\w*|\d+|[^\s\w]/g) || [];
  const uToks = tok(userLine);
  const eToks = tok(expectedLine);
  const maxLen = Math.max(uToks.length, eToks.length);
  const userMarked = [];
  const expMarked = [];
  for (let i = 0; i < maxLen; i++) {
    const u = uToks[i];
    const e = eToks[i];
    const same = u !== undefined && e !== undefined && u === e;
    if (u !== undefined) userMarked.push({ text: u, ok: same });
    if (e !== undefined) expMarked.push({ text: e, ok: same });
  }
  return { userMarked, expMarked };
}

/** Check one user-entered line against all accepted answer variants. */
export function checkCodeLine(userInput, acceptedVariants, opts = {}) {
  const normUser = normalizeCodeLine(userInput, opts);
  const matched = Boolean(normUser) && acceptedVariants.some(v => normalizeCodeLine(v, opts) === normUser);
  const expected = acceptedVariants[0] || '';
  return {
    matched,
    normUser,
    expected,
    diff: matched ? null : diffTokens(userInput, expected)
  };
}

/** Grade a full exercise (1 to 3 hidden lines). */
export function checkExercise(exercise, userInputs, opts = {}) {
  const slots = exercise.hidden.map((lineNo, idx) => {
    const res = checkCodeLine(userInputs[idx] ?? '', exercise.answers[idx] || [], opts);
    return { lineNo, slotIndex: idx + 1, userInput: userInputs[idx] ?? '', ...res };
  });
  return {
    allMatched: slots.every(s => s.matched),
    slots
  };
}

/** Build a shuffled exam pool of exercises filtered by module, topic, and level. */
export function buildCodeExamPool(topics, { moduleId = 'all', topicId = 'all', level = 'mix', count = 10, rng = Math.random } = {}) {
  const items = [];
  for (const t of topics) {
    if (moduleId !== 'all' && t.chapter !== moduleId) continue;
    if (topicId !== 'all' && t.topicId !== topicId) continue;
    for (const ex of t.exercises) {
      if (level !== 'mix' && ex.level !== Number(level)) continue;
      items.push({ topic: t, exercise: ex });
    }
  }
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return count > 0 && count < out.length ? out.slice(0, count) : out;
}
