// Home page: roadmap of the six modules.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { modules, lessonsOf } from '../../data/lessons.js';

function roadmapItem(module, index) {
  const count = lessonsOf(module.id).length;
  const countText = { zh: `${count} 堂課`, vi: `${count} bài` };
  return el('article', { class: 'card' },
    el('h3', {}, `${index + 1}. `, bi(module.title, true)),
    el('div', {}, bi(module.blurb)),
    el('p', { class: 'lesson-pages' }, bi(countText, true)));
}

initPage();
document.getElementById('roadmap').replaceChildren(...modules.map(roadmapItem));
document.getElementById('start-link').href = projectUrl('modules/index.html');
applyLang();
