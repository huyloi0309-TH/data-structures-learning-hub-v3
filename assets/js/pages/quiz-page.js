// Quiz hub page (quiz/index.html): scope selector, practice/exam launcher,
// progress overview, attempt history, and inline reset confirmation.
import { initPage } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { modules, lessons } from '../../data/lessons.js';
import { allQuestions, bookQuestions } from '../../data/quizzes/index.js';
import { filterQuestions, formatTime } from '../structures/quiz-core.js';
import { loadProgress, clearProgress } from '../shared/progress.js';
import { mountQuiz } from '../shared/quiz.js';

initPage();

const app = document.getElementById('quiz-app');
let activeRunner = null;
let showResetConfirm = false;

// Read optional URL query params (?topic=factorial&mode=practice or ?module=recursion)
const params = new URLSearchParams(location.search);
let selectedScopeType = params.get('topic') ? 'topic' : params.get('module') ? 'module' : 'all-book';
let selectedScopeValue = params.get('topic') || params.get('module') || '';
let selectedMode = params.get('mode') === 'exam' ? 'exam' : 'practice';
let selectedLimit = 'all';
let optShuffleQ = true;
let optShuffleO = true;

function getScopeLabel(type, value) {
  if (type === 'all-book') return t('quiz.scope.all');
  if (type === 'wrong') return t('quiz.scope.wrong');
  if (type === 'flagged') return t('quiz.scope.flagged');
  if (type === 'module') return modules.find(m => m.id === value)?.title || t('quiz.scope.module');
  if (type === 'topic') return lessons.find(l => l.slug === value)?.title || t('quiz.scope.topic');
  return t('quiz.scope.all');
}

function renderProgressCard(progress) {
  const doneCount = Object.keys(progress.answered).filter(id => bookQuestions.some(q => q.id === id)).length;
  const stats = el('div', { class: 'quiz-stats-bar' },
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${doneCount}/${bookQuestions.length}`), bi(t('quiz.statDone'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, String(progress.wrongIds.length)), bi(t('quiz.statWrong'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, String(progress.flaggedIds.length)), bi(t('quiz.statFlagged'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${progress.bestPercent}%`), bi(t('quiz.statBest'), true))
  );

  const histWrap = el('div', {});
  if (!progress.history.length) {
    histWrap.append(el('p', { class: 'lesson-pages' }, bi(t('quiz.noHistory'), true)));
  } else {
    const rows = progress.history.slice(0, 8).map(h => el('tr', {},
      el('td', {}, h.scopeLabel ? bi(h.scopeLabel, true) : '-'),
      el('td', {}, `${h.score}/${h.total} (${h.percent}%)`),
      el('td', {}, formatTime(h.seconds || 0))
    ));
    histWrap.append(el('div', { class: 'quiz-table-wrap' },
      el('table', { class: 'quiz-table' }, el('tbody', {}, ...rows))));
  }

  const resetBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.resetBtn'), true));
  resetBtn.addEventListener('click', () => { showResetConfirm = true; renderSetup(); });

  let confirmBox = null;
  if (showResetConfirm) {
    const yesBtn = el('button', { type: 'button', class: 'btn btn-danger' }, bi(t('quiz.resetYes'), true));
    yesBtn.addEventListener('click', () => { clearProgress(); showResetConfirm = false; renderSetup(); });
    const noBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.resetNo'), true));
    noBtn.addEventListener('click', () => { showResetConfirm = false; renderSetup(); });
    confirmBox = el('div', { class: 'quiz-confirm-box', role: 'alert' },
      el('div', {}, bi(t('quiz.resetAsk'))),
      el('div', { class: 'quiz-actions' }, yesBtn, noBtn)
    );
  }

  return el('section', { class: 'card stack' },
    el('h2', {}, bi(t('quiz.progressTitle'), true)),
    stats,
    el('h3', {}, bi(t('quiz.history'), true)),
    histWrap,
    el('div', { class: 'quiz-actions' }, resetBtn),
    confirmBox
  );
}

function renderSetup() {
  if (activeRunner) { activeRunner.destroy(); activeRunner = null; }
  const progress = loadProgress();

  // Scope select
  const scopeSelect = el('select', { id: 'scope-type', class: 'quiz-select' },
    el('option', { value: 'all-book' }, '全部 127 題原題 · Toàn bộ 127 câu gốc'),
    el('option', { value: 'module' }, '依單元 · Theo chương'),
    el('option', { value: 'topic' }, '依主題 · Theo chủ đề (bài học)'),
    el('option', { value: 'wrong' }, `只練錯題 · Chỉ câu đã làm sai (${progress.wrongIds.length})`),
    el('option', { value: 'flagged' }, `只練已標記 · Chỉ câu đã đánh dấu (${progress.flaggedIds.length})`)
  );
  scopeSelect.value = selectedScopeType;

  // Sub-scope select (module or topic)
  let subField = null;
  if (selectedScopeType === 'module') {
    if (!modules.some(m => m.id === selectedScopeValue)) selectedScopeValue = modules[0].id;
    const modSelect = el('select', { id: 'scope-sub', class: 'quiz-select' },
      ...modules.map(m => {
        const cnt = filterQuestions(allQuestions, lessons, { type: 'module', value: m.id }).length;
        return el('option', { value: m.id }, `${m.title.zh} · ${m.title.vi} (${cnt})`);
      })
    );
    modSelect.value = selectedScopeValue;
    modSelect.addEventListener('change', () => { selectedScopeValue = modSelect.value; renderSetup(); });
    subField = el('div', { class: 'quiz-field' },
      el('label', { for: 'scope-sub' }, bi(t('quiz.scope.module'), true)),
      modSelect
    );
  } else if (selectedScopeType === 'topic') {
    if (!lessons.some(l => l.slug === selectedScopeValue)) selectedScopeValue = lessons[0].slug;
    const topSelect = el('select', { id: 'scope-sub', class: 'quiz-select' },
      ...lessons.map(l => {
        const cnt = filterQuestions(allQuestions, lessons, { type: 'topic', value: l.slug }).length;
        return el('option', { value: l.slug }, `${l.order}. ${l.title.zh} · ${l.title.vi} (${cnt})`);
      })
    );
    topSelect.value = selectedScopeValue;
    topSelect.addEventListener('change', () => { selectedScopeValue = topSelect.value; renderSetup(); });
    subField = el('div', { class: 'quiz-field' },
      el('label', { for: 'scope-sub' }, bi(t('quiz.scope.topic'), true)),
      topSelect
    );
  }

  scopeSelect.addEventListener('change', () => {
    selectedScopeType = scopeSelect.value;
    selectedScopeValue = '';
    renderSetup();
  });

  // Mode radio buttons
  const modePractice = el('input', { type: 'radio', name: 'mode', value: 'practice', checked: selectedMode === 'practice' });
  const modeExam = el('input', { type: 'radio', name: 'mode', value: 'exam', checked: selectedMode === 'exam' });
  modePractice.addEventListener('change', () => { selectedMode = 'practice'; renderSetup(); });
  modeExam.addEventListener('change', () => { selectedMode = 'exam'; renderSetup(); });

  // Count selector
  const countSelect = el('select', { id: 'quiz-count', class: 'quiz-select' },
    el('option', { value: 'all' }, '全部 · Toàn bộ'),
    el('option', { value: '10' }, '10'),
    el('option', { value: '20' }, '20'),
    el('option', { value: '40' }, '40')
  );
  countSelect.value = selectedLimit;
  countSelect.addEventListener('change', () => { selectedLimit = countSelect.value; });

  // Shuffle checkboxes
  const chkQ = el('input', { type: 'checkbox', checked: optShuffleQ });
  const chkO = el('input', { type: 'checkbox', checked: optShuffleO });
  chkQ.addEventListener('change', () => { optShuffleQ = chkQ.checked; });
  chkO.addEventListener('change', () => { optShuffleO = chkO.checked; });

  const pool = filterQuestions(allQuestions, lessons, {
    type: selectedScopeType,
    value: selectedScopeValue,
    includeAi: false,
    wrongIds: progress.wrongIds,
    flaggedIds: progress.flaggedIds
  });

  const startBtn = el('button', { type: 'button', class: 'btn', disabled: pool.length === 0 },
    bi(t('quiz.start'), true), ` (${pool.length})`);
  startBtn.addEventListener('click', () => {
    const limitNum = selectedLimit === 'all' ? null : Number(selectedLimit);
    activeRunner = mountQuiz(app, {
      questions: pool,
      lessons,
      modules,
      mode: selectedMode,
      shuffleQuestions: optShuffleQ,
      shuffleOptions: optShuffleO,
      limit: limitNum,
      scopeLabel: getScopeLabel(selectedScopeType, selectedScopeValue),
      onExit: renderSetup
    });
  });

  const setupCard = el('section', { class: 'card quiz-form' },
    el('div', { class: 'quiz-badges' }, el('span', { class: 'badge badge-ai' }, bi(t('quiz.aiNote'), true))),
    el('div', { class: 'quiz-field' },
      el('label', { for: 'scope-type' }, bi(t('quiz.scope'), true)),
      scopeSelect
    ),
    subField,
    el('div', { class: 'quiz-field' },
      el('fieldset', {},
        el('legend', {}, bi(t('quiz.mode'), true)),
        el('div', { class: 'quiz-checks' },
          el('label', { class: 'quiz-check' }, modePractice, bi(t('quiz.mode.practice'), true)),
          el('label', { class: 'quiz-check' }, modeExam, bi(t('quiz.mode.exam'), true))
        )
      )
    ),
    el('div', { class: 'quiz-field' },
      el('label', { for: 'quiz-count' }, bi(t('quiz.count'), true)),
      countSelect
    ),
    el('div', { class: 'quiz-checks' },
      el('label', { class: 'quiz-check' }, chkQ, bi(t('quiz.shuffleQ'), true)),
      el('label', { class: 'quiz-check' }, chkO, bi(t('quiz.shuffleO'), true))
    ),
    pool.length === 0 ? el('div', { class: 'notice' }, bi(t('quiz.emptyPool'))) : null,
    el('div', { class: 'quiz-actions' }, startBtn)
  );

  app.replaceChildren(el('div', { class: 'quiz-shell' }, setupCard, renderProgressCard(progress)));
  applyLang();
}

renderSetup();
