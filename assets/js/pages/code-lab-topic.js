// Code Lab Topic Page (code-lab/topic.html?topic=<slug> or #<slug>):
// Three modes: (a) Learn Code (line-by-line bilingual notes + copy), (b) Fill Blanks, (c) Paper Exam self-grading.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { highlightC } from '../shared/c-highlight.js';
import { codeTopics, codeTopicsBySlug } from '../../data/code/index.js';
import { checkExercise } from '../structures/code-core.js';
import { loadProgress, recordCodeExercise } from '../shared/progress.js';

initPage();
const host = document.getElementById('codelab-topic');

const params = new URLSearchParams(location.search);
const slug = params.get('topic') || location.hash.replace('#', '') || codeTopics[0]?.topicId;
const topic = codeTopicsBySlug[slug] || codeTopics[0];

let mode = 'learn'; // 'learn' | 'fill' | 'paper'
let selectedLine = topic?.lines[0]?.n ?? 1;
let copied = false;
let exIndex = 0;
let hintLevel = 0; // 0: none, 1: text hint, 2: first-token clue
let showAnswer = false;
let ignoreAllWhitespace = false;
let userInputs = [];
let checkResult = null;
let paperRevealed = false;
let paperMarked = null; // null | 'right' | 'wrong'

function resetExerciseState() {
  hintLevel = 0;
  showAnswer = false;
  userInputs = [];
  checkResult = null;
  paperRevealed = false;
  paperMarked = null;
}

function renderDiffTokenList(tokens) {
  return el('div', { class: 'cl-diff-line' },
    ...tokens.map(tk => el('span', { class: tk.ok ? 'cl-tok-ok' : 'cl-tok-bad' }, tk.text))
  );
}

function renderLearnMode() {
  const codeBox = el('div', { class: 'cl-code-wrap' });
  for (const line of topic.lines) {
    const isSel = line.n === selectedLine;
    const btn = el('button', { type: 'button', class: 'cl-code-btn', 'aria-pressed': String(isSel) });
    highlightC(btn, line.code || ' ');
    btn.addEventListener('click', () => { selectedLine = line.n; render(); });
    codeBox.append(el('div', { class: `cl-line${isSel ? ' is-selected' : ''}` },
      el('span', { class: 'cl-ln' }, String(line.n)),
      btn
    ));
  }

  const activeLine = topic.lines.find(l => l.n === selectedLine) || topic.lines[0];
  const notePanel = el('div', { class: 'cl-note-panel', 'aria-live': 'polite' },
    el('strong', {}, `Line ${activeLine.n}: `),
    el('code', {}, activeLine.code.trim()),
    el('p', {}, bi(activeLine.note))
  );

  const copyBtn = el('button', { type: 'button', class: 'btn btn-secondary' },
    bi(t(copied ? 'codelab.copied' : 'codelab.copy'), true));
  copyBtn.addEventListener('click', async () => {
    const full = topic.lines.map(l => l.code).join('\n');
    try { await navigator.clipboard.writeText(full); } catch { /* clipboard unavailable */ }
    copied = true;
    render();
    setTimeout(() => { copied = false; }, 1800);
  });

  let traceBox = null;
  if (topic.trace?.steps?.length) {
    traceBox = el('div', { class: 'card' },
      el('h3', {}, bi(t('codelab.traceTitle'), true), ` (${topic.trace.input})`),
      el('ol', { class: 'cl-trace-list' }, ...topic.trace.steps.map(st => el('li', {}, bi(st))))
    );
  }

  const codeFrame = el('div', { class: 'cl-code-frame' },
    el('div', { class: 'cl-code-head' },
      el('span', { class: 'cl-code-filename' }, `${topic.topicId}.c`),
      copyBtn),
    codeBox
  );

  return el('div', { class: 'stack' },
    el('p', { class: 'lesson-pages' }, bi(t('codelab.clickLineHint'), true)),
    codeFrame,
    notePanel,
    traceBox
  );
}

function renderExercisePicker(progress) {
  const pills = el('div', { class: 'cl-ex-pills' });
  topic.exercises.forEach((ex, i) => {
    const done = progress.codeLab.completed[ex.id]?.passed;
    const cls = `cl-ex-pill${i === exIndex ? ' is-current' : ''}${done ? ' is-done' : ''}`;
    const btn = el('button', { type: 'button', class: cls }, `#${i + 1} (L${ex.level})`);
    btn.addEventListener('click', () => { exIndex = i; resetExerciseState(); render(); });
    pills.append(btn);
  });
  return pills;
}

function renderFillMode(progress) {
  const ex = topic.exercises[exIndex];
  const hiddenMap = new Map(ex.hidden.map((ln, idx) => [ln, idx]));
  const inputs = [];

  const codeBox = el('div', { class: 'cl-code-wrap' });
  for (const line of topic.lines) {
    if (!hiddenMap.has(line.n)) {
      codeBox.append(el('div', { class: 'cl-line' },
        el('span', { class: 'cl-ln' }, String(line.n)),
        highlightC(el('span', { class: 'cl-code-text' }), line.code || ' ')
      ));
    } else {
      const slotIdx = hiddenMap.get(line.n);
      const slotRes = checkResult?.slots[slotIdx];
      let cls = 'cl-input';
      if (slotRes) cls += slotRes.matched ? ' is-ok' : ' is-diff';
      const ta = el('textarea', {
        class: cls,
        rows: '1',
        'aria-label': `Line ${line.n} (${slotIdx + 1})`,
        placeholder: `(${slotIdx + 1}) ...`
      });
      ta.value = userInputs[slotIdx] ?? '';
      ta.addEventListener('input', () => { userInputs[slotIdx] = ta.value; });
      ta.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          runCheck();
        }
      });
      inputs.push(ta);
      codeBox.append(el('div', { class: 'cl-line is-blank' },
        el('span', { class: 'cl-ln' }, String(line.n)),
        el('div', { class: 'cl-slot-wrap' },
          el('span', { class: 'cl-slot-num' }, `(${slotIdx + 1})`),
          ta
        )
      ));
    }
  }

  function runCheck() {
    checkResult = checkExercise(ex, userInputs, { ignoreAllWhitespace });
    if (checkResult.allMatched) recordCodeExercise(ex.id, true, false);
    else recordCodeExercise(ex.id, false, false);
    render();
  }

  const wsChk = el('input', { type: 'checkbox', checked: ignoreAllWhitespace });
  wsChk.addEventListener('change', () => { ignoreAllWhitespace = wsChk.checked; });

  const hintBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('codelab.hint'), true));
  hintBtn.addEventListener('click', () => { hintLevel = Math.min(2, hintLevel + 1); render(); });

  const checkBtn = el('button', { type: 'button', class: 'btn' }, bi(t('codelab.check'), true));
  checkBtn.addEventListener('click', runCheck);

  const ansBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('codelab.showAns'), true));
  ansBtn.addEventListener('click', () => { showAnswer = !showAnswer; render(); });

  const nextBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('codelab.nextEx'), true));
  nextBtn.addEventListener('click', () => {
    exIndex = (exIndex + 1) % topic.exercises.length;
    resetExerciseState();
    render();
  });

  let hintBox = null;
  if (hintLevel > 0) {
    const clue = hintLevel >= 2
      ? ex.answers.map((a, i) => `(${i + 1}) ${a[0].slice(0, Math.min(14, a[0].length))}...`).join('  |  ')
      : null;
    hintBox = el('div', { class: 'cl-note-panel' },
      el('p', {}, bi(ex.hint)),
      clue ? el('p', {}, el('code', {}, clue)) : null
    );
  }

  let resultPanel = null;
  if (checkResult) {
    const cards = checkResult.slots.map(s => {
      if (s.matched) {
        return el('div', { class: 'cl-diff-card is-ok' },
          el('strong', {}, `(${s.slotIndex}) Line ${s.lineNo} — `, bi(t('quiz.correct'), true)),
          el('code', {}, s.userInput)
        );
      }
      return el('div', { class: 'cl-diff-card' },
        el('strong', {}, `(${s.slotIndex}) Line ${s.lineNo}`),
        el('div', {}, bi(t('codelab.yourCode'), true), renderDiffTokenList(s.diff.userMarked)),
        el('div', {}, bi(t('codelab.stdCode'), true), renderDiffTokenList(s.diff.expMarked))
      );
    });

    const selfOkBtn = !checkResult.allMatched
      ? el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('codelab.selfOk'), true))
      : null;
    if (selfOkBtn) {
      selfOkBtn.addEventListener('click', () => {
        recordCodeExercise(ex.id, true, true);
        checkResult = { ...checkResult, allMatched: true };
        render();
      });
    }

    resultPanel = el('div', { class: 'stack', 'aria-live': 'polite' },
      ...cards,
      el('div', { class: 'cl-note-panel' },
        el('p', {}, bi(ex.explanation)),
        ex.commonMistakes?.length ? el('p', {}, el('strong', {}, bi(t('codelab.mistakes'), true), ': '), bi(ex.commonMistakes[0])) : null,
        selfOkBtn
      )
    );
  }

  let answerPanel = null;
  if (showAnswer) {
    answerPanel = el('div', { class: 'cl-note-panel' },
      el('strong', {}, bi(t('codelab.stdCode'), true)),
      el('ul', { class: 'cl-trace-list' }, ...ex.answers.map((a, i) =>
        el('li', {}, el('strong', {}, `(${i + 1}) Line ${ex.hidden[i]}: `), el('code', {}, a[0]))
      )),
      el('p', {}, bi(ex.explanation))
    );
  }

  return el('div', { class: 'stack' },
    renderExercisePicker(progress),
    codeBox,
    el('label', { class: 'quiz-check' }, wsChk, bi(t('codelab.ignoreWs'), true)),
    el('div', { class: 'quiz-actions' }, checkBtn, hintBtn, ansBtn, nextBtn),
    el('p', { class: 'quiz-shortcuts' }, bi(t('codelab.shortcuts'), true)),
    hintBox,
    resultPanel,
    answerPanel
  );
}

function renderPaperMode(progress) {
  const ex = topic.exercises[exIndex];
  const hiddenMap = new Map(ex.hidden.map((ln, idx) => [ln, idx]));

  const codeBox = el('div', { class: 'cl-code-wrap' });
  for (const line of topic.lines) {
    if (!hiddenMap.has(line.n)) {
      codeBox.append(el('div', { class: 'cl-line' },
        el('span', { class: 'cl-ln' }, String(line.n)),
        highlightC(el('span', { class: 'cl-code-text' }), line.code || ' ')
      ));
    } else {
      const slotIdx = hiddenMap.get(line.n);
      const blankMsg = {
        zh: t('codelab.paperBlank').zh.replace('{n}', String(line.n)),
        vi: t('codelab.paperBlank').vi.replace('{n}', String(line.n))
      };
      codeBox.append(el('div', { class: 'cl-line is-blank' },
        el('span', { class: 'cl-ln' }, String(line.n)),
        el('div', { class: 'cl-slot-wrap' },
          el('span', { class: 'cl-slot-num' }, `(${slotIdx + 1})`),
          el('div', { class: 'cl-paper-blank' }, bi(blankMsg, true))
        )
      ));
    }
  }

  const revealBtn = el('button', { type: 'button', class: 'btn' }, bi(t('codelab.showAns'), true));
  revealBtn.addEventListener('click', () => { paperRevealed = true; render(); });

  const nextBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('codelab.nextEx'), true));
  nextBtn.addEventListener('click', () => {
    exIndex = (exIndex + 1) % topic.exercises.length;
    resetExerciseState();
    render();
  });

  let answerCard = null;
  if (paperRevealed) {
    const rightBtn = el('button', { type: 'button', class: 'btn' }, bi(t('codelab.paperRight'), true));
    rightBtn.addEventListener('click', () => { paperMarked = 'right'; recordCodeExercise(ex.id, true, true); render(); });
    const wrongBtn = el('button', { type: 'button', class: 'btn btn-danger' }, bi(t('codelab.paperWrong'), true));
    wrongBtn.addEventListener('click', () => { paperMarked = 'wrong'; recordCodeExercise(ex.id, false, true); render(); });

    answerCard = el('div', { class: 'cl-note-panel stack' },
      el('strong', {}, bi(t('codelab.stdCode'), true)),
      el('ul', { class: 'cl-trace-list' }, ...ex.answers.map((a, i) =>
        el('li', {}, el('strong', {}, `(${i + 1}) Line ${ex.hidden[i]}: `), el('code', {}, a[0]))
      )),
      el('p', {}, bi(ex.explanation)),
      el('div', { class: 'quiz-actions' }, rightBtn, wrongBtn),
      paperMarked ? el('p', {}, bi(t(paperMarked === 'right' ? 'quiz.correct' : 'quiz.wrong'), true)) : null
    );
  }

  return el('div', { class: 'stack' },
    renderExercisePicker(progress),
    codeBox,
    el('div', { class: 'quiz-actions' }, revealBtn, nextBtn),
    answerCard
  );
}

function render() {
  if (!topic) {
    host.replaceChildren(el('div', { class: 'notice' }, bi(t('codelab.soon'))));
    applyLang();
    return;
  }
  const progress = loadProgress();
  document.title = `${topic.title.zh} · ${topic.title.vi} — Code Lab`;

  const srcBadge = topic.source === 'ai'
    ? el('span', { class: 'badge badge-supp' }, bi(t('codelab.aiBadge'), true))
    : el('span', { class: 'badge badge-ai' }, bi(t('codelab.bookBadge'), true));

  const header = el('header', { class: 'card cl-header' },
    el('div', { class: 'cl-header-main' },
      el('div', { class: 'quiz-badges' }, srcBadge),
      el('h1', { class: 'page-title' }, bi(topic.title))),
    el('div', { class: 'quiz-actions' },
      el('a', { class: 'btn btn-secondary', href: projectUrl('code-lab/index.html') }, bi(t('codelab.backList'), true)),
      el('a', { class: 'btn btn-secondary', href: projectUrl(`lessons/${topic.topicId}.html`) }, bi(t('quiz.viewTheory'), true))
    )
  );

  const tabs = el('div', { class: 'cl-tabs', role: 'tablist' },
    ...['learn', 'fill', 'paper'].map(m => {
      const btn = el('button', { type: 'button', class: 'cl-tab', role: 'tab', 'aria-selected': String(mode === m) },
        bi(t(`codelab.mode.${m}`), true));
      btn.addEventListener('click', () => { mode = m; render(); });
      return btn;
    })
  );

  const body = mode === 'learn'
    ? renderLearnMode()
    : mode === 'fill' ? renderFillMode(progress) : renderPaperMode(progress);

  host.replaceChildren(el('div', { class: 'cl-shell' }, header, tabs, el('section', { class: 'card' }, body)));
  applyLang();
}

render();
