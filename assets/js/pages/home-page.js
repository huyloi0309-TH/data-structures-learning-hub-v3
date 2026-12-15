// Home page: roadmap of the six modules and the hero statistics.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { modules, lessons, lessonsOf } from '../../data/lessons.js';

const QUESTION_COUNT = 127; // number of questions in the source file

function roadmapItem(module, index) {
  const count = lessonsOf(module.id).length;
  const countText = { zh: `${count} 堂課`, vi: `${count} bài` };
  const link = el('a', { class: 'module-link', href: projectUrl(`modules/index.html#m-${module.id}`) },
    el('div', { class: 'module-head' },
      el('span', { class: 'module-icon', 'aria-hidden': 'true' }, module.icon),
      el('h3', {}, `${index + 1}. `, bi(module.title, true))),
    el('div', {}, bi(module.blurb)),
    el('p', { class: 'lesson-pages' }, bi(countText, true)));
  return el('article', { class: 'card module-card roadmap-card', 'data-module': module.id }, link);
}

function stat(number, key) {
  return el('li', {}, el('span', { class: 'stat-number' }, number), bi(t(key), true));
}

initPage();
document.getElementById('stats').replaceChildren(
  stat(modules.length, 'home.stat.modules'),
  stat(lessons.length, 'home.stat.lessons'),
  stat(QUESTION_COUNT, 'home.stat.questions'));
document.getElementById('roadmap').replaceChildren(...modules.map(roadmapItem));
document.getElementById('start-link').href = projectUrl('modules/index.html');
applyLang();
