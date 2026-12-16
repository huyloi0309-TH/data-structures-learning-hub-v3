// Code Lab Exam Page (code-lab/exam.html): filter by chapter/topic/level, count (5/10/20),
// optional timer, grading with side-by-side diffs, links to Learn Code, and retry wrong items.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { highlightC } from '../shared/c-highlight.js';
import { modules } from '../../data/lessons.js';
import { codeTopics } from '../../data/code/index.js';
import { buildCodeExamPool, checkExercise } from '../structures/code-core.js';
import { formatTime } from '../structures/quiz-core.js';
import { recordCodeExercise, recordCodeExam } from '../shared/progress.js';

initPage();
const host = document.getElementById('codelab-exam');

let selModule = 'all';
let selTopic = 'all';
let selLevel = 'mix';
let selCount = 5;
let useTimer = true;
let ignoreAllWhitespace = false;

let session = []; // [{ topic, exercise }]
let answersMap = new Map(); // exId -> string[]
let timerId = null;
let remainingSec = 0;
let startedAt = 0;
let confirmEmpty = false;

function stopTimer() {
  if (timerId) { clearInterval(timerId); timerId = null; }
}

function renderSetup() {
  stopTimer();
  const modSel = el('select', { class: 'quiz-select' },
    el('option', { value: 'all' }, '全部單元 · Tất cả chương'),
    ...modules.map(m => el('option', { value: m.id }, `${m.title.zh} · ${m.title.vi}`))
  );
  modSel.value = selModule;
  modSel.addEventListener('change', () => { selModule = modSel.value; selTopic = 'all'; renderSetup(); });

  const topicPool = selModule === 'all' ? codeTopics : codeTopics.filter(tp => tp.chapter === selModule);
  const topSel = el('select', { class: 'quiz-select' },
    el('option', { value: 'all' }, '全部主題 · Tất cả chủ đề'),
    ...topicPool.map(tp => el('option', { value: tp.topicId }, `${tp.title.zh} · ${tp.title.vi}`))
  );
  topSel.value = selTopic;
  topSel.addEventListener('change', () => { selTopic = topSel.value; renderSetup(); });

  const lvlSel = el('select', { class: 'quiz-select' },
    el('option', { value: 'mix' }, '混合 1–3 行 · Trộn 1–3 dòng'),
    el('option', { value: '1' }, 'Level 1 (1 dòng)'),
    el('option', { value: '2' }, 'Level 2 (2 dòng)'),
    el('option', { value: '3' }, 'Level 3 (3 dòng)')
  );
  lvlSel.value = selLevel;
  lvlSel.addEventListener('change', () => { selLevel = lvlSel.value; renderSetup(); });

  const cntSel = el('select', { class: 'quiz-select' },
    el('option', { value: '5' }, '5'),
    el('option', { value: '10' }, '10'),
    el('option', { value: '20' }, '20')
  );
  cntSel.value = String(selCount);
  cntSel.addEventListener('change', () => { selCount = Number(cntSel.value); });

  const timerChk = el('input', { type: 'checkbox', checked: useTimer });
  timerChk.addEventListener('change', () => { useTimer = timerChk.checked; });

  const pool = buildCodeExamPool(codeTopics, { moduleId: selModule, topicId: selTopic, level: selLevel, count: 0 });
  const startBtn = el('button', { type: 'button', class: 'btn', disabled: pool.length === 0 },
    bi(t('quiz.start'), true), ` (${Math.min(selCount, pool.length)})`);
  startBtn.addEventListener('click', () => {
    session = buildCodeExamPool(codeTopics, { moduleId: selModule, topicId: selTopic, level: selLevel, count: selCount });
    startSession();
  });

  host.replaceChildren(
    el('div', { class: 'cl-shell' },
      el('section', { class: 'card quiz-form' },
        el('div', { class: 'quiz-field' }, el('label', {}, bi(t('quiz.scope.module'), true)), modSel),
        el('div', { class: 'quiz-field' }, el('label', {}, bi(t('quiz.scope.topic'), true)), topSel),
        el('div', { class: 'quiz-field' }, el('label', {}, bi(t('codelab.levelLabel'), true)), lvlSel),
        el('div', { class: 'quiz-field' }, el('label', {}, bi(t('quiz.count'), true)), cntSel),
        el('label', { class: 'quiz-check' }, timerChk, bi(t('codelab.timerOpt'), true)),
        el('div', { class: 'quiz-actions' },
          startBtn,
          el('a', { class: 'btn btn-secondary', href: projectUrl('code-lab/index.html') }, bi(t('codelab.backList'), true)))
      )
    )
  );
  applyLang();
}

function startSession() {
  stopTimer();
  answersMap = new Map();
  confirmEmpty = false;
  startedAt = Date.now();
  remainingSec = Math.max(180, session.length * 90);
  if (useTimer) {
    timerId = setInterval(() => {
      remainingSec--;
      const badge = host.querySelector('.quiz-timer');
      if (badge) {
        badge.textContent = formatTime(remainingSec);
        badge.classList.toggle('is-low', remainingSec <= 60);
      }
      if (remainingSec <= 0) submitExam();
    }, 1000);
  }
  renderExam();
}

function renderExam() {
  const topBar = el('div', { class: 'quiz-topbar' },
    el('strong', {}, `${session.length} `, bi(t('quiz.count'), true)),
    useTimer ? el('span', { class: `quiz-timer${remainingSec <= 60 ? ' is-low' : ''}` }, formatTime(remainingSec)) : null
  );

  const cards = session.map(({ topic, exercise }, qIdx) => {
    const hiddenMap = new Map(exercise.hidden.map((ln, idx) => [ln, idx]));
    const arr = answersMap.get(exercise.id) || [];
    const codeBox = el('div', { class: 'cl-code-wrap' });
    for (const line of topic.lines) {
      if (!hiddenMap.has(line.n)) {
        codeBox.append(el('div', { class: 'cl-line' },
          el('span', { class: 'cl-ln' }, String(line.n)),
          highlightC(el('span', { class: 'cl-code-text' }), line.code || ' ')
        ));
      } else {
        const slotIdx = hiddenMap.get(line.n);
        const ta = el('textarea', { class: 'cl-input', rows: '1', placeholder: `(${slotIdx + 1}) ...` });
        ta.value = arr[slotIdx] || '';
        ta.addEventListener('input', () => {
          const cur = answersMap.get(exercise.id) || [];
          cur[slotIdx] = ta.value;
          answersMap.set(exercise.id, cur);
        });
        codeBox.append(el('div', { class: 'cl-line is-blank' },
          el('span', { class: 'cl-ln' }, String(line.n)),
          el('div', { class: 'cl-slot-wrap' },
            el('span', { class: 'cl-slot-num' }, `(${slotIdx + 1})`),
            ta
          )
        ));
      }
    }
    return el('article', { class: 'card stack' },
      el('div', { class: 'quiz-badges' },
        el('span', { class: 'badge' }, `#${qIdx + 1} · Level ${exercise.level}`),
        el('span', { class: 'badge badge-ai' }, bi(topic.title, true))
      ),
      codeBox
    );
  });

  const submitBtn = el('button', { type: 'button', class: 'btn' }, bi(t('quiz.submit'), true));
  submitBtn.addEventListener('click', () => {
    const emptyCount = session.filter(({ exercise }) => {
      const a = answersMap.get(exercise.id) || [];
      return exercise.hidden.some((_, i) => !(a[i] || '').trim());
    }).length;
    if (emptyCount > 0 && !confirmEmpty) {
      confirmEmpty = true;
      renderExam();
    } else {
      submitExam();
    }
  });

  let confirmBox = null;
  if (confirmEmpty) {
    const yesBtn = el('button', { type: 'button', class: 'btn btn-danger' }, bi(t('quiz.confirmYes'), true));
    yesBtn.addEventListener('click', submitExam);
    const noBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.confirmNo'), true));
    noBtn.addEventListener('click', () => { confirmEmpty = false; renderExam(); });
    confirmBox = el('div', { class: 'quiz-confirm-box', role: 'alert' },
      el('div', {}, bi(t('quiz.submitWarn'))),
      el('div', { class: 'quiz-actions' }, yesBtn, noBtn)
    );
  }

  host.replaceChildren(
    el('div', { class: 'cl-shell' },
      topBar,
      ...cards,
      el('div', { class: 'quiz-actions' }, submitBtn),
      confirmBox
    )
  );
  applyLang();
}

function submitExam() {
  stopTimer();
  const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
  let correct = 0;
  const wrongItems = [];
  for (const item of session) {
    const userArr = answersMap.get(item.exercise.id) || [];
    const res = checkExercise(item.exercise, userArr, { ignoreAllWhitespace });
    recordCodeExercise(item.exercise.id, res.allMatched, false);
    if (res.allMatched) correct++;
    else wrongItems.push({ ...item, res });
  }
  const percent = session.length ? Math.round((correct / session.length) * 100) : 0;
  recordCodeExam({ score: correct, total: session.length, percent, seconds: elapsed });

  const stats = el('div', { class: 'quiz-stats-bar' },
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${correct}/${session.length}`), bi(t('quiz.score'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${percent}%`), bi(t('quiz.accuracy'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, formatTime(elapsed)), bi(t('quiz.elapsed'), true))
  );

  const wrongCards = wrongItems.map(({ topic, exercise, res }) =>
    el('article', { class: 'quiz-wrong-item' },
      el('strong', {}, bi(topic.title, true), ` (${exercise.id})`),
      ...res.slots.filter(s => !s.matched).map(s =>
        el('div', {},
          el('p', {}, `Line ${s.lineNo} — `, bi(t('codelab.yourCode'), true), ': ', el('code', {}, s.userInput || '(empty)')),
          el('p', {}, bi(t('codelab.stdCode'), true), ': ', el('code', {}, s.expected))
        )
      ),
      el('div', { class: 'quiz-actions' },
        el('a', { class: 'btn btn-secondary', href: projectUrl(`code-lab/topic.html?topic=${topic.topicId}`) },
          bi(t('codelab.mode.learn'), true)))
    )
  );

  const actions = el('div', { class: 'quiz-actions' });
  if (wrongItems.length) {
    const retryWrong = el('button', { type: 'button', class: 'btn' }, bi(t('quiz.retryWrong'), true));
    retryWrong.addEventListener('click', () => {
      session = wrongItems.map(w => ({ topic: w.topic, exercise: w.exercise }));
      startSession();
    });
    actions.append(retryWrong);
  }
  const backBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.backSetup'), true));
  backBtn.addEventListener('click', renderSetup);
  actions.append(backBtn);

  host.replaceChildren(
    el('div', { class: 'cl-shell' },
      el('h2', {}, bi(t('quiz.resultTitle'), true)),
      stats,
      actions,
      wrongCards.length ? el('section', { class: 'card stack' }, ...wrongCards) : el('div', { class: 'notice' }, bi(t('quiz.allCorrect')))
    )
  );
  applyLang();
}

renderSetup();
