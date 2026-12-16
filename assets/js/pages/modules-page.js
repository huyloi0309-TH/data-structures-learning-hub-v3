// Modules page: lists every module and its lessons from the registry,
// showing real learner progress (visited lessons & quiz questions answered/correct) from localStorage.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi, icon } from '../shared/dom.js';
import { modules, lessonsOf } from '../../data/lessons.js';
import { bookQuestions } from '../../data/quizzes/index.js';
import { loadProgress } from '../shared/progress.js';

const progress = loadProgress();
const visitedSet = new Set(progress.visitedLessons);

/** One row of the lesson list. Finished lessons are links; visited lessons show a check mark. */
export function lessonRow(lesson, base) {
  const title = bi(lesson.title);
  const name = lesson.status === 'done'
    ? el('a', { href: `${base}lessons/${lesson.slug}.html` }, title)
    : title;
  const pages = lesson.pages.length
    ? el('span', { class: 'lesson-pages' }, bi(t('pages.label'), true), ` tr.${lesson.pages.join('–')}`)
    : null;
  const visited = visitedSet.has(lesson.slug);
  const statusBadge = lesson.status === 'done'
    ? el('span', { class: 'badge badge-done' }, visited ? '✓ ' : '', bi(t('status.done'), true))
    : el('span', { class: `badge badge-${lesson.status}` }, bi(t(`status.${lesson.status}`), true));
  return el('li', {}, el('div', { class: 'lesson-title' }, name), pages, statusBadge);
}

/** Progress bars showing real visited lessons and real quiz accuracy for a module. */
function moduleProgress(module, items) {
  const visited = items.filter(l => visitedSet.has(l.slug)).length;
  const modSlugs = new Set(items.map(l => l.slug));
  const modQs = bookQuestions.filter(q => modSlugs.has(q.topic));
  const qDone = modQs.filter(q => progress.answered[q.id]).length;
  const qCorrect = modQs.filter(q => progress.answered[q.id]?.correct).length;
  const quizLabel = {
    zh: `已看 ${visited}/${items.length} 課 · 測驗 ${qDone}/${modQs.length}（對 ${qCorrect}）`,
    vi: `Đã xem ${visited}/${items.length} bài · Quiz ${qDone}/${modQs.length} (đúng ${qCorrect})`
  };
  return el('div', { class: 'progress' },
    bi(quizLabel, true),
    el('progress', { class: 'progress-bar', max: modQs.length || 1, value: qDone, 'aria-hidden': 'true' }));
}

function moduleCard(module, base) {
  const items = lessonsOf(module.id);
  return el('section', { class: 'card module-card', id: `m-${module.id}`, 'data-module': module.id, 'aria-labelledby': `h-${module.id}` },
    el('div', { class: 'module-head' },
      el('span', { class: 'module-icon', 'aria-hidden': 'true' }, icon(module.id, 'icon icon-lg')),
      el('h2', { id: `h-${module.id}` }, bi(module.title, true))),
    el('div', {}, bi(module.blurb)),
    moduleProgress(module, items),
    el('ul', { class: 'lesson-list' }, items.map(l => lessonRow(l, base))),
    el('div', { class: 'quiz-actions' },
      el('a', { class: 'btn btn-secondary', href: `${base}quiz/index.html?module=${module.id}&mode=practice` },
        bi(t('lesson.doTopicQuiz'), true))));
}

function jumpLinks() {
  return modules.map(m => el('li', { 'data-module': m.id },
    el('a', { href: `#m-${m.id}` }, el('span', { 'aria-hidden': 'true' }, icon(m.id, 'icon')), bi(m.title, true))));
}

initPage();
const base = projectUrl('');
document.getElementById('jump').replaceChildren(...jumpLinks());
document.getElementById('module-list').replaceChildren(...modules.map(m => moduleCard(m, base)));
applyLang();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
