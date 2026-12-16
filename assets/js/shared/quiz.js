// Reusable Quiz Engine (supports Practice mode, Exam mode, lesson mini-quiz,
// keyboard shortcuts, aria-live announcements, and localStorage progress).
import { el, bi } from './dom.js';
import { t, applyLang } from './lang.js';
import { projectUrl } from './nav.js';
import { LETTERS, buildSessionQuestions, gradeSession, formatTime } from '../structures/quiz-core.js';
import { loadProgress, recordAnswer, toggleFlag, recordAttempt } from './progress.js';

/** Build a link or "coming soon" badge for a question's theory lesson or chapter. */
function theoryControl(q, lessons, subject) {
  if (subject === 'net' && q.chapter) {
    return el('a', { class: 'btn btn-secondary', href: projectUrl(`networks/chapter.html#${q.chapter}`) },
      bi(t('quiz.viewTheory'), true));
  }
  const lesson = lessons.find(l => l.slug === q.topic);
  if (!lesson) return null;
  if (lesson.status === 'done') {
    return el('a', { class: 'btn btn-secondary', href: projectUrl(`lessons/${lesson.slug}.html`) },
      bi(t('quiz.viewTheory'), true));
  }
  return el('span', { class: 'badge' }, bi(t('quiz.theorySoon'), true), ' · ', bi(lesson.title, true));
}

/** Build the status badges shown on every question (AI note, review warning, supplement). */
function questionBadges(q, subject) {
  const wrap = el('div', { class: 'quiz-badges' });
  if (subject !== 'net') {
    wrap.append(el('span', { class: 'badge badge-ai' }, bi(t('quiz.aiNote'), true)));
  }
  wrap.append(q.page ? el('span', { class: 'badge' }, `${q.id} · tr.${q.page}`) : el('span', { class: 'badge' }, q.id));
  if (q.source === 'ai') {
    wrap.append(el('span', { class: 'badge badge-supp' }, bi(t('quiz.aiSupplement'), true)));
  }
  if (q.confidence === 'low' || q.needsReview) {
    wrap.append(el('span', { class: 'badge badge-warn' }, '⚠ ', bi(t('quiz.reviewWarn'), true)));
  }
  return wrap;
}

/** Render explanation block: supports DS single explanation and Network per-option analysis. */
function renderExplanation(q) {
  const wrap = el('div', { class: 'quiz-explanation' });
  if (q.needsReview && q.reviewNote) {
    const srcText = q.sourceAnswer && q.sourceAnswer !== q.answer
      ? { zh: `原書解答表：${q.sourceAnswer}。`, vi: `Đáp án theo bảng của sách: ${q.sourceAnswer}. ` }
      : null;
    wrap.append(el('div', { class: 'notice' },
      srcText ? [bi(srcText, true), ' '] : '',
      bi(q.reviewNote)));
  }
  if (q.optionAnalysis) {
    const list = el('ul', { class: 'quiz-analysis-list' });
    q.displayOptions.forEach((opt, pos) => {
      const text = q.optionAnalysis[opt.key];
      if (!text) return;
      const isOk = pos === q.correctPos;
      list.append(el('li', { class: isOk ? 'is-ok' : 'is-bad' },
        el('strong', {}, `${isOk ? '✔' : '✘'} (${LETTERS[pos]}) `),
        bi(text)));
    });
    wrap.append(list);
    if (q.tip) wrap.append(el('p', { class: 'quiz-tip' }, '💡 ', bi(q.tip)));
    if (q.theoryLink) wrap.append(el('p', { class: 'quiz-theory-ref' }, '📖 ', bi(q.theoryLink)));
    return wrap;
  }
  if (q.explanation) wrap.append(bi(q.explanation));
  return wrap;
}

/**
 * Mount an interactive quiz runner inside `container`.
 * config:
 *  - questions: raw question objects
 *  - lessons, modules: from assets/data/lessons.js
 *  - mode: 'practice' | 'exam'
 *  - shuffleQuestions, shuffleOptions: booleans
 *  - limit: number | null
 *  - scopeLabel: { zh, vi }
 *  - compact: boolean (true for end-of-lesson mini-quiz)
 *  - onExit: optional callback returning to setup screen
 */
export function mountQuiz(container, config) {
  const {
    questions,
    lessons = [],
    modules = [],
    chapters = [],
    subject = 'ds',
    mode = 'practice',
    shuffleQuestions = true,
    shuffleOptions = true,
    limit = null,
    scopeLabel = { zh: '測驗', vi: 'Bài tập' },
    compact = false,
    onExit = null
  } = config;

  const session = buildSessionQuestions(questions, { shuffleQuestions, shuffleOptions, limit });
  if (!session.length) {
    container.replaceChildren(el('div', { class: 'notice' }, bi(t('quiz.emptyPool'))));
    applyLang();
    return { destroy() {} };
  }

  let index = 0;
  let finished = false;
  let confirmSubmit = false;
  const choices = new Map();
  const startedAt = Date.now();
  // Exam countdown: 45 seconds per question, minimum 5 minutes.
  const examLimitSec = Math.max(300, session.length * 45);
  let remainingSec = examLimitSec;
  let timerId = null;

  const liveRegion = el('div', { class: 'visually-hidden', 'aria-live': 'polite', 'aria-atomic': 'true' });

  function announce(bilingual) {
    liveRegion.replaceChildren(bi(bilingual, true));
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function startTimer() {
    stopTimer();
    if (mode !== 'exam') return;
    timerId = setInterval(() => {
      remainingSec--;
      const badge = container.querySelector('.quiz-timer');
      if (badge) {
        badge.textContent = formatTime(remainingSec);
        badge.classList.toggle('is-low', remainingSec <= 60);
      }
      if (remainingSec <= 0) finishQuiz();
    }, 1000);
  }

  function selectOption(pos) {
    if (finished) return;
    const q = session[index];
    if (mode === 'practice' && choices.has(q.id)) return;
    choices.set(q.id, pos);
    if (mode === 'practice') {
      const ok = pos === q.correctPos;
      recordAnswer(q.id, ok, subject);
      announce(ok ? t('quiz.correct') : t('quiz.wrong'));
    }
    render();
  }

  function finishQuiz() {
    if (finished) return;
    finished = true;
    confirmSubmit = false;
    stopTimer();
    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const result = gradeSession(session, choices, lessons);
    if (mode === 'exam') {
      for (const q of session) {
        if (choices.has(q.id)) recordAnswer(q.id, choices.get(q.id) === q.correctPos, subject);
      }
    }
    recordAttempt({
      mode,
      scopeLabel,
      score: result.correct,
      total: result.total,
      percent: result.percent,
      seconds: elapsedSec
    }, subject);
    renderResult(result, elapsedSec);
  }

  function onKeyDown(e) {
    if (finished) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    const key = e.key.toUpperCase();
    const map = { '1': 0, '2': 1, '3': 2, '4': 3, A: 0, B: 1, C: 2, D: 3 };
    if (key in map) {
      if (map[key] >= session[index].displayOptions.length) return;
      e.preventDefault();
      selectOption(map[key]);
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      if (e.key === 'Enter' && e.target?.tagName === 'BUTTON') return;
      if (index < session.length - 1) {
        e.preventDefault();
        index++;
        render();
      }
    } else if (e.key === 'ArrowLeft') {
      if (index > 0) {
        e.preventDefault();
        index--;
        render();
      }
    }
  }

  function renderResult(result, elapsedSec) {
    const modMap = new Map([...modules.map(m => [m.id, m.title]), ...chapters.map(c => [c.id, c.title])]);
    const topicMap = new Map(lessons.map(l => [l.slug, l.title]));

    const r = 40;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - (result.percent || 0) / 100);
    const svgNS = 'http://www.w3.org/2000/svg';
    const ring = document.createElementNS(svgNS, 'svg');
    ring.setAttribute('class', 'score-ring');
    ring.setAttribute('viewBox', '0 0 96 96');
    ring.setAttribute('aria-hidden', 'true');
    const c1 = document.createElementNS(svgNS, 'circle');
    c1.setAttribute('class', 'score-ring-track');
    c1.setAttribute('cx', '48'); c1.setAttribute('cy', '48'); c1.setAttribute('r', String(r));
    const c2 = document.createElementNS(svgNS, 'circle');
    c2.setAttribute('class', 'score-ring-fill');
    c2.setAttribute('cx', '48'); c2.setAttribute('cy', '48'); c2.setAttribute('r', String(r));
    c2.setAttribute('stroke-dasharray', circ.toFixed(1));
    c2.setAttribute('stroke-dashoffset', offset.toFixed(1));
    ring.append(c1, c2);

    const summaryStats = el('div', { class: 'quiz-result-hero' },
      el('div', { class: 'quiz-ring-wrap' },
        ring,
        el('span', { class: 'quiz-ring-label' }, `${result.percent}%`)),
      el('div', { class: 'quiz-stats-bar', style: false },
        el('div', { class: 'quiz-stat' }, el('strong', {}, `${result.correct}/${result.total}`), bi(t('quiz.score'), true)),
        el('div', { class: 'quiz-stat' }, el('strong', {}, `${result.percent}%`), bi(t('quiz.accuracy'), true)),
        el('div', { class: 'quiz-stat' }, el('strong', {}, formatTime(elapsedSec)), bi(t('quiz.elapsed'), true))
      )
    );

    // Module / topic breakdown table
    const rows = [];
    for (const [modId, st] of Object.entries(result.byModule)) {
      const title = modMap.get(modId) || { zh: modId, vi: modId };
      const pct = Math.round((st.correct / st.total) * 100);
      rows.push(el('tr', {},
        el('td', {}, bi(title, true)),
        el('td', {}, `${st.correct} / ${st.total}`),
        el('td', {}, `${pct}%`)
      ));
    }
    const breakdownCard = el('section', { class: 'card' },
      el('h3', {}, bi(t('quiz.breakdown'), true)),
      el('div', { class: 'quiz-table-wrap' },
        el('table', { class: 'quiz-table' },
          el('tbody', {}, ...rows)))
    );

    // Wrong & unanswered items review
    const wrongSection = el('section', { class: 'card stack' },
      el('h3', {}, bi(t('quiz.wrongList'), true)));
    if (!result.wrong.length) {
      wrongSection.append(el('p', {}, bi(t('quiz.allCorrect'))));
    } else {
      for (const item of result.wrong) {
        const q = item.question;
        const chosenText = item.chosenOption
          ? [el('strong', {}, `(${LETTERS[item.chosenPos]}) `), bi(item.chosenOption, true)]
          : [bi(t('quiz.unanswered'), true)];
        const correctText = [el('strong', {}, `(${LETTERS[item.correctPos]}) `), bi(item.correctOption, true)];
        const topicTitle = topicMap.get(q.topic) || modMap.get(q.chapter);
        const card = el('article', { class: 'quiz-wrong-item' },
          questionBadges(q, subject),
          el('div', { class: 'quiz-stem' }, bi(q.question)),
          q.code ? el('pre', { class: 'quiz-code' }, el('code', {}, q.code)) : null,
          el('p', {}, el('strong', {}, bi(t('quiz.yourAnswer'), true), ': '), ...chosenText),
          el('p', {}, el('strong', {}, bi(t('quiz.correctAnswer'), true), ': '), ...correctText),
          renderExplanation(q),
          topicTitle ? el('div', { class: 'quiz-actions' }, theoryControl(q, lessons, subject)) : null
        );
        wrongSection.append(card);
      }
    }

    const actions = el('div', { class: 'quiz-actions' });
    if (result.wrong.length) {
      const retryWrongBtn = el('button', { type: 'button', class: 'btn' }, bi(t('quiz.retryWrong'), true));
      retryWrongBtn.addEventListener('click', () => {
        destroy();
        mountQuiz(container, { ...config, questions: result.wrong.map(w => w.question), limit: null });
      });
      actions.append(retryWrongBtn);
    }
    const retryAllBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.retryAll'), true));
    retryAllBtn.addEventListener('click', () => {
      destroy();
      mountQuiz(container, config);
    });
    actions.append(retryAllBtn);
    if (onExit) {
      const backBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.backSetup'), true));
      backBtn.addEventListener('click', () => { destroy(); onExit(); });
      actions.append(backBtn);
    }

    container.replaceChildren(
      el('div', { class: 'quiz-shell' },
        el('h2', {}, bi(t('quiz.resultTitle'), true)),
        summaryStats,
        actions,
        breakdownCard,
        wrongSection,
        liveRegion)
    );
    applyLang();
  }

  function render() {
    const q = session[index];
    const chosen = choices.has(q.id) ? choices.get(q.id) : null;
    const revealed = mode === 'practice' && chosen !== null;
    const progressState = loadProgress(subject);
    const isFlagged = progressState.flaggedIds.includes(q.id);

    // Top bar: counter, timer (exam), flag button
    const flagBtn = el('button', {
      type: 'button',
      class: `btn btn-secondary btn-flag${isFlagged ? ' is-flagged' : ''}`,
      'aria-pressed': String(isFlagged)
    }, isFlagged ? '★ ' : '☆ ', bi(t(isFlagged ? 'quiz.flagged' : 'quiz.flag'), true));
    flagBtn.addEventListener('click', () => { toggleFlag(q.id, subject); render(); });

    const topBar = el('div', { class: 'quiz-topbar' },
      el('strong', {}, `${index + 1} / ${session.length}`),
      mode === 'exam' ? el('span', { class: `quiz-timer${remainingSec <= 60 ? ' is-low' : ''}` }, formatTime(remainingSec)) : null,
      el('div', { class: 'quiz-actions' }, flagBtn)
    );

    // Options list
    const optList = el('ul', { class: 'quiz-options' });
    q.displayOptions.forEach((opt, pos) => {
      let cls = 'quiz-option';
      let stateTag = null;
      if (revealed) {
        if (pos === q.correctPos) {
          cls += ' is-correct';
          stateTag = el('span', { class: 'quiz-option-state' }, '✔ ', bi({ zh: '正確', vi: 'Đúng' }, true));
        } else if (pos === chosen) {
          cls += ' is-wrong';
          stateTag = el('span', { class: 'quiz-option-state' }, '✘ ', bi({ zh: '錯誤', vi: 'Sai' }, true));
        }
      } else if (pos === chosen) {
        cls += ' is-selected';
        stateTag = el('span', { class: 'quiz-option-state' }, '● ', bi({ zh: '已選', vi: 'Đã chọn' }, true));
      }
      const btn = el('button', {
        type: 'button',
        class: cls,
        disabled: revealed,
        'aria-pressed': String(pos === chosen)
      },
        el('span', { class: 'quiz-option-key', 'aria-hidden': 'true' }, LETTERS[pos]),
        bi(opt),
        stateTag
      );
      btn.addEventListener('click', () => selectOption(pos));
      optList.append(el('li', {}, btn));
    });

    // Immediate feedback box (Practice mode only)
    let feedbackBox = null;
    if (revealed) {
      const ok = chosen === q.correctPos;
      feedbackBox = el('div', { class: `quiz-feedback ${ok ? 'is-correct' : 'is-wrong'}` },
        el('div', { class: 'quiz-feedback-title' },
          bi(t(ok ? 'quiz.correct' : 'quiz.wrong'), true),
          ok ? '' : [' — ', bi(t('quiz.correctAnswer'), true), `: (${LETTERS[q.correctPos]})`]),
        renderExplanation(q),
        compact ? null : el('div', { class: 'quiz-actions' }, theoryControl(q, lessons, subject))
      );
    }

    // Navigation buttons
    const prevBtn = el('button', { type: 'button', class: 'btn btn-secondary', disabled: index === 0 }, bi(t('quiz.prev'), true));
    prevBtn.addEventListener('click', () => { index--; confirmSubmit = false; render(); });

    const nextBtn = el('button', { type: 'button', class: 'btn', disabled: index === session.length - 1 }, bi(t('quiz.next'), true));
    nextBtn.addEventListener('click', () => { index++; confirmSubmit = false; render(); });

    const submitBtn = el('button', { type: 'button', class: 'btn' }, bi(t('quiz.submit'), true));
    submitBtn.addEventListener('click', () => {
      const unanswered = session.length - choices.size;
      if (mode === 'exam' && unanswered > 0) { confirmSubmit = true; render(); }
      else finishQuiz();
    });

    const navActions = el('div', { class: 'quiz-actions' }, prevBtn, nextBtn, submitBtn);
    if (onExit && !compact) {
      const backBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.backSetup'), true));
      backBtn.addEventListener('click', () => { destroy(); onExit(); });
      navActions.append(backBtn);
    }

    // Inline confirmation banner when exam has unanswered questions (no window.confirm)
    let confirmBox = null;
    if (confirmSubmit) {
      const yesBtn = el('button', { type: 'button', class: 'btn btn-danger' }, bi(t('quiz.confirmYes'), true));
      yesBtn.addEventListener('click', finishQuiz);
      const noBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.confirmNo'), true));
      noBtn.addEventListener('click', () => { confirmSubmit = false; render(); });
      confirmBox = el('div', { class: 'quiz-confirm-box', role: 'alert' },
        el('div', {}, bi(t('quiz.submitWarn')), ` (${session.length - choices.size}/${session.length})`),
        el('div', { class: 'quiz-actions' }, yesBtn, noBtn)
      );
    }

    // Question number navigator grid (Exam mode or multi-question sessions)
    let navGrid = null;
    if (!compact && session.length > 1) {
      const grid = el('div', { class: 'quiz-nav-grid', role: 'navigation', 'aria-label': '題號導覽 / Điều hướng câu hỏi' });
      session.forEach((item, i) => {
        let cls = 'quiz-nav-dot';
        if (i === index) cls += ' is-current';
        if (choices.has(item.id)) cls += ' is-answered';
        if (progressState.flaggedIds.includes(item.id)) cls += ' is-flagged';
        const dot = el('button', { type: 'button', class: cls, 'aria-current': i === index ? 'true' : false }, String(i + 1));
        dot.addEventListener('click', () => { index = i; confirmSubmit = false; render(); });
        grid.append(dot);
      });
      navGrid = el('section', { class: 'card' }, grid);
    }

    const card = el('article', { class: 'card' },
      questionBadges(q, subject),
      el('div', { class: 'quiz-stem' }, bi(q.question)),
      q.code ? el('pre', { class: 'quiz-code' }, el('code', {}, q.code)) : null,
      optList,
      feedbackBox,
      navActions,
      confirmBox
    );

    container.replaceChildren(
      el('div', { class: 'quiz-shell' },
        topBar,
        card,
        navGrid,
        compact ? null : el('p', { class: 'quiz-shortcuts' }, bi(t('quiz.shortcuts'), true)),
        liveRegion)
    );
    applyLang();
  }

  function destroy() {
    stopTimer();
    document.removeEventListener('keydown', onKeyDown);
  }

  document.addEventListener('keydown', onKeyDown);
  startTimer();
  render();
  return { destroy };
}
