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

/** Progress bar showing finished lessons of a module. */
function progress(items) {
  const done = items.filter(l => l.status === 'done').length;
  return el('div', { class: 'progress' },
    bi(t('modules.progress'), true), ` ${done}/${items.length}`,
    el('progress', { class: 'progress-bar', max: items.length, value: done, 'aria-hidden': 'true' }));
}

function moduleCard(module, base) {
  const items = lessonsOf(module.id);
  return el('section', { class: 'card module-card', id: `m-${module.id}`, 'data-module': module.id, 'aria-labelledby': `h-${module.id}` },
    el('div', { class: 'module-head' },
      el('span', { class: 'module-icon', 'aria-hidden': 'true' }, module.icon),
      el('h2', { id: `h-${module.id}` }, bi(module.title, true))),
    el('div', {}, bi(module.blurb)),
    progress(items),
    el('ul', { class: 'lesson-list' }, items.map(l => lessonRow(l, base))));
}

function jumpLinks() {
  return modules.map(m => el('li', { 'data-module': m.id },
    el('a', { href: `#m-${m.id}` }, el('span', { 'aria-hidden': 'true' }, m.icon), bi(m.title, true))));
}

initPage();
const base = projectUrl('');
document.getElementById('jump').replaceChildren(...jumpLinks());
document.getElementById('module-list').replaceChildren(...modules.map(m => moduleCard(m, base)));
applyLang();
// The cards are built by script, so jump to a #hash target after they exist.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
