// Modules page: lists every module and its lessons from the registry.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { modules, lessonsOf } from '../../data/lessons.js';

/** One row of the lesson list. Only finished lessons are links. */
export function lessonRow(lesson, base) {
  const title = bi(lesson.title);
  const name = lesson.status === 'done'
    ? el('a', { href: `${base}lessons/${lesson.slug}.html` }, title)
    : title;
  const pages = lesson.pages.length
    ? el('span', { class: 'lesson-pages' }, bi(t('pages.label'), true), ` tr.${lesson.pages.join('–')}`)
    : null;
  const status = el('span', { class: `badge badge-${lesson.status}` }, bi(t(`status.${lesson.status}`), true));
  return el('li', {}, el('div', { class: 'lesson-title' }, name), pages, status);
}

function moduleCard(module, base) {
  const list = el('ul', { class: 'lesson-list' }, lessonsOf(module.id).map(l => lessonRow(l, base)));
  return el('section', { class: 'card', 'aria-labelledby': `m-${module.id}` },
    el('h3', { id: `m-${module.id}` }, bi(module.title)),
    el('div', {}, bi(module.blurb)),
    list);
}

initPage();
const base = projectUrl('');
document.getElementById('module-list').replaceChildren(...modules.map(m => moduleCard(m, base)));
applyLang();
