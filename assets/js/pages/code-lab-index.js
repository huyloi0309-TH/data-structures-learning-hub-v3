// Code Lab Index Page: lists all 6 chapters, Code Lab topics, progress bars, Exam CTA, and inline reset.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi, icon } from '../shared/dom.js';
import { modules } from '../../data/lessons.js';
import { codeTopics } from '../../data/code/index.js';
import { loadProgress, clearCodeProgress } from '../shared/progress.js';

initPage();
const host = document.getElementById('codelab-index');
let showResetConfirm = false;

function render() {
  const progress = loadProgress().codeLab;
  const allEx = codeTopics.flatMap(tp => tp.exercises);
  const doneTotal = allEx.filter(ex => progress.completed[ex.id]?.passed).length;

  const statsBar = el('div', { class: 'quiz-stats-bar' },
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${codeTopics.length}`), bi({ zh: '程式碼主題', vi: 'Chủ đề code C' }, true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${doneTotal}/${allEx.length}`), bi(t('quiz.statDone'), true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${progress.bestPercent}%`), bi(t('quiz.statBest'), true))
  );

  const resetBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.resetBtn'), true));
  resetBtn.addEventListener('click', () => { showResetConfirm = true; render(); });

  let confirmBox = null;
  if (showResetConfirm) {
    const yesBtn = el('button', { type: 'button', class: 'btn btn-danger' }, bi(t('quiz.resetYes'), true));
    yesBtn.addEventListener('click', () => { clearCodeProgress(); showResetConfirm = false; render(); });
    const noBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.resetNo'), true));
    noBtn.addEventListener('click', () => { showResetConfirm = false; render(); });
    confirmBox = el('div', { class: 'quiz-confirm-box', role: 'alert' },
      el('div', {}, bi(t('quiz.resetAsk'))),
      el('div', { class: 'quiz-actions' }, yesBtn, noBtn)
    );
  }

  const topActions = el('div', { class: 'quiz-actions' },
    el('a', { class: 'btn', href: projectUrl('code-lab/exam.html') }, bi(t('codelab.examBtn'), true)),
    resetBtn
  );

  const modCards = modules.map(m => {
    const items = codeTopics.filter(tp => tp.chapter === m.id);
    const list = items.length
      ? el('ul', { class: 'lesson-list' }, ...items.map(tp => {
          const done = tp.exercises.filter(ex => progress.completed[ex.id]?.passed).length;
          const srcBadge = tp.source === 'ai'
            ? el('span', { class: 'badge badge-supp' }, bi(t('codelab.aiBadge'), true))
            : el('span', { class: 'badge badge-ai' }, bi(t('codelab.bookBadge'), true));
          const progBadge = el('span', { class: `badge${done === tp.exercises.length ? ' badge-done' : ''}` }, `${done}/${tp.exercises.length}`);
          return el('li', {},
            el('div', { class: 'lesson-title' },
              el('a', { href: projectUrl(`code-lab/topic.html?topic=${tp.topicId}`) }, bi(tp.title))),
            srcBadge,
            progBadge
          );
        }))
      : el('p', { class: 'lesson-pages' }, bi(t('codelab.soon'), true));

    return el('section', { class: 'card module-card', 'data-module': m.id },
      el('div', { class: 'module-head' },
        el('span', { class: 'module-icon', 'aria-hidden': 'true' }, icon(m.id, 'icon icon-lg')),
        el('h2', {}, bi(m.title, true))),
      list
    );
  });

  host.replaceChildren(
    el('div', { class: 'cl-shell' },
      statsBar,
      topActions,
      confirmBox,
      el('div', { class: 'grid' }, ...modCards)
    )
  );
  applyLang();
}

render();
