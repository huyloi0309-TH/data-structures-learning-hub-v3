// Computer Network quiz page: setup screen + shared quiz runner with subject:'net'.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { networkChapters, loadNetworkChapter } from '../../data/networks/index.js';
import { filterQuestions } from '../structures/quiz-core.js';
import { mountQuiz } from '../shared/quiz.js';
import { loadProgress, clearProgress } from '../shared/progress.js';

initPage();
const host = document.getElementById('net-quiz-host');
let allQuestions = [];
let runner = null;

async function ensureQuestions() {
  if (allQuestions.length) return allQuestions;
  const loaded = await Promise.all(
    networkChapters.filter(c => c.questionCount > 0).map(c => loadNetworkChapter(c.id))
  );
  allQuestions = loaded.flatMap(ch => ch.questions);
  return allQuestions;
}

function getScopeLabel(type, value) {
  if (type === 'chapter') {
    const ch = networkChapters.find(c => c.id === value);
    return ch ? ch.title : { zh: value, vi: value };
  }
  if (type === 'wrong') return t('quiz.scope.wrong');
  if (type === 'flagged') return t('quiz.scope.flagged');
  return t('net.scopeAll');
}

async function renderSetup() {
  if (runner) { runner.destroy(); runner = null; }
  await ensureQuestions();
  const prog = loadProgress('net');
  const answeredCount = Object.keys(prog.answered || {}).length;

  let scopeType = 'all-book';
  let scopeVal = networkChapters.find(c => c.questionCount > 0)?.id || 'ch01';
  let mode = 'practice';
  let limit = 'all';
  let shuffleOn = true;
  let confirmClear = false;

  const scopeSel = el('select', { class: 'quiz-select', 'aria-label': 'Scope' },
    el('option', { value: 'all-book' }, `${t('net.scopeAll').zh} / ${t('net.scopeAll').vi}`),
    el('option', { value: 'chapter' }, `${t('net.scopeChapter').zh} / ${t('net.scopeChapter').vi}`),
    el('option', { value: 'wrong' }, `${t('quiz.scope.wrong').zh} / ${t('quiz.scope.wrong').vi} (${prog.wrongIds.length})`),
    el('option', { value: 'flagged' }, `${t('quiz.scope.flagged').zh} / ${t('quiz.scope.flagged').vi} (${prog.flaggedIds.length})`)
  );

  const chSel = el('select', { class: 'quiz-select', 'aria-label': 'Chapter' },
    ...networkChapters.filter(c => c.questionCount > 0).map(c =>
      el('option', { value: c.id }, `Ch${String(c.number).padStart(2, '0')} · ${c.title.zh} / ${c.title.vi} (${c.questionCount})`)
    )
  );
  chSel.hidden = true;

  const modeSel = el('select', { class: 'quiz-select', 'aria-label': 'Mode' },
    el('option', { value: 'practice' }, `${t('quiz.mode.practice').zh} / ${t('quiz.mode.practice').vi}`),
    el('option', { value: 'exam' }, `${t('quiz.mode.exam').zh} / ${t('quiz.mode.exam').vi}`)
  );

  const limitSel = el('select', { class: 'quiz-select', 'aria-label': 'Limit' },
    el('option', { value: 'all' }, `${t('quiz.count.all').zh} / ${t('quiz.count.all').vi}`),
    el('option', { value: '10' }, '10'),
    el('option', { value: '25' }, '25'),
    el('option', { value: '50' }, '50')
  );

  const shuffleChk = el('input', { type: 'checkbox', checked: 'checked' });
  const countPreview = el('p', { class: 'lesson-pages' });
  const startBtn = el('button', { type: 'button', class: 'btn' }, bi(t('quiz.start'), true));

  function getPool() {
    return filterQuestions(allQuestions, [], {
      type: scopeType,
      value: scopeVal,
      wrongIds: prog.wrongIds,
      flaggedIds: prog.flaggedIds
    });
  }

  function refresh() {
    chSel.hidden = scopeType !== 'chapter';
    const n = getPool().length;
    countPreview.replaceChildren(bi({ zh: `符合條件的題目：${n} 題`, vi: `Số câu phù hợp: ${n} câu` }, true));
    startBtn.disabled = n === 0;
    applyLang();
  }

  scopeSel.addEventListener('change', () => { scopeType = scopeSel.value; refresh(); });
  chSel.addEventListener('change', () => { scopeVal = chSel.value; refresh(); });
  modeSel.addEventListener('change', () => { mode = modeSel.value; });
  limitSel.addEventListener('change', () => { limit = limitSel.value; });
  shuffleChk.addEventListener('change', () => { shuffleOn = shuffleChk.checked; });

  startBtn.addEventListener('click', () => {
    const pool = getPool();
    const lim = limit === 'all' ? null : Number(limit);
    runner = mountQuiz(host, {
      questions: pool,
      chapters: networkChapters,
      subject: 'net',
      mode,
      shuffleQuestions: shuffleOn,
      shuffleOptions: shuffleOn,
      limit: lim,
      scopeLabel: getScopeLabel(scopeType, scopeVal),
      onExit: renderSetup
    });
  });

  const clearWrap = el('div', { class: 'quiz-actions' });
  const renderClear = () => {
    if (!confirmClear) {
      const btn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.resetBtn'), true));
      btn.addEventListener('click', () => { confirmClear = true; renderClear(); applyLang(); });
      clearWrap.replaceChildren(btn);
    } else {
      const yes = el('button', { type: 'button', class: 'btn btn-danger' }, bi(t('quiz.resetYes'), true));
      yes.addEventListener('click', () => { clearProgress('net'); renderSetup(); });
      const no = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.resetNo'), true));
      no.addEventListener('click', () => { confirmClear = false; renderClear(); applyLang(); });
      clearWrap.replaceChildren(el('span', { class: 'badge badge-warn' }, bi(t('quiz.resetAsk'), true)), yes, no);
    }
  };
  renderClear();

  const statsBar = el('div', { class: 'quiz-stats-bar' },
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${answeredCount}/${allQuestions.length}`), bi(t('quiz.statDone'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, String(prog.wrongIds.length)), bi(t('quiz.statWrong'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, String(prog.flaggedIds.length)), bi(t('quiz.statFlagged'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${prog.bestPercent || 0}%`), bi(t('quiz.statBest'), true))
  );

  const setupCard = el('section', { class: 'card net-card stack' },
    el('div', { class: 'quiz-field' }, el('label', {}, bi(t('quiz.scope'), true)), scopeSel, chSel),
    el('div', { class: 'quiz-field' }, el('label', {}, bi(t('quiz.mode'), true)), modeSel),
    el('div', { class: 'quiz-field' }, el('label', {}, bi(t('quiz.count'), true)), limitSel),
    el('label', { class: 'quiz-check' }, shuffleChk, bi(t('quiz.shuffleO'), true)),
    countPreview,
    el('div', { class: 'quiz-actions' },
      startBtn,
      el('a', { class: 'btn btn-secondary', href: projectUrl('networks/index.html') }, bi(t('net.backIndex'), true))
    )
  );

  host.replaceChildren(el('div', { class: 'stack' }, statsBar, setupCard, clearWrap));
  refresh();
}

async function init() {
  const params = new URLSearchParams(location.search);
  const chParam = params.get('chapter');
  const scopeParam = params.get('scope');
  const modeParam = params.get('mode') === 'exam' ? 'exam' : 'practice';

  if (chParam || scopeParam === 'all') {
    await ensureQuestions();
    const pool = chParam
      ? filterQuestions(allQuestions, [], { type: 'chapter', value: chParam })
      : filterQuestions(allQuestions, [], { type: 'all-book' });
    if (pool.length) {
      runner = mountQuiz(host, {
        questions: pool,
        chapters: networkChapters,
        subject: 'net',
        mode: modeParam,
        shuffleQuestions: true,
        shuffleOptions: true,
        scopeLabel: getScopeLabel(chParam ? 'chapter' : 'all-book', chParam || ''),
        onExit: renderSetup
      });
      return;
    }
  }
  await renderSetup();
}

init();
