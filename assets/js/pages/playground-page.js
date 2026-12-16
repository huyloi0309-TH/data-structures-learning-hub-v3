// Playground page: brings all interactive simulators from all 6 modules into one place.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { lessons } from '../../data/lessons.js';
import { mountSimulation } from '../lesson/sims.js';

initPage();

const host = document.getElementById('playground-app');
const params = new URLSearchParams(location.search);
let currentSlug = lessons.some(l => l.slug === params.get('sim')) ? params.get('sim') : 'factorial';
let activeSim = null;

async function loadSim(slug) {
  if (activeSim?.destroy) activeSim.destroy();
  currentSlug = slug;
  const { topic } = await import(`../../data/topics/${slug}.js`);

  const sel = el('select', { id: 'sim-picker', class: 'quiz-select' },
    ...lessons.map(l => el('option', { value: l.slug }, `${l.order}. ${l.title.zh} · ${l.title.vi}`))
  );
  sel.value = slug;
  sel.addEventListener('change', () => loadSim(sel.value));

  const stageHost = el('div', {});
  const card = el('section', { class: 'card stack' },
    el('div', { class: 'quiz-field' },
      el('label', { for: 'sim-picker' }, bi(t('playground.choose'), true)),
      sel
    ),
    el('p', {}, bi(topic.visualIntro)),
    stageHost,
    el('div', { class: 'quiz-actions' },
      el('a', { class: 'btn btn-secondary', href: projectUrl(`lessons/${slug}.html`) }, bi(t('quiz.viewTheory'), true)),
      el('a', { class: 'btn', href: projectUrl(`quiz/index.html?topic=${slug}&mode=practice`) }, bi(t('lesson.doTopicQuiz'), true))
    )
  );
  host.replaceChildren(card);
  activeSim = mountSimulation(stageHost, topic.sim);
  applyLang();
}

loadSim(currentSlug);
