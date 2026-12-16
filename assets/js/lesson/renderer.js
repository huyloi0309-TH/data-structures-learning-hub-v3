// Lesson Page Renderer: builds every lesson/<slug>.html from assets/data/topics/<slug>.js
// and assets/data/quizzes/<slug>-quiz.js in the exact order required by AGENTS.md.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi, icon } from '../shared/dom.js';
import { highlightC } from '../shared/c-highlight.js';
import { modules, lessons, neighbors } from '../../data/lessons.js';
import { codeTopicsBySlug } from '../../data/code/index.js';
import { mountSimulation } from './sims.js';
import { mountQuiz } from '../shared/quiz.js';
import { markLessonVisited } from '../shared/progress.js';

function renderCodeCard(ex) {
  const ann = el('ul', { class: 'code-annotations' },
    ...(ex.annotations || []).map(a => el('li', {},
      el('span', { class: 'code-marker' }, a.marker),
      bi(a)
    ))
  );
  const codeEl = el('code', {});
  highlightC(codeEl, ex.code);
  return el('div', { class: 'code-card' },
    el('div', { class: 'code-card-head' }, bi(ex.title, true)),
    el('pre', { class: 'code-pre' }, codeEl),
    ex.annotations?.length ? ann : null
  );
}

function renderComparisonTable(cmp) {
  if (!cmp) return null;
  const thead = el('thead', {}, el('tr', {}, ...cmp.headers.map(h => el('th', {}, bi(h, true)))));
  const tbody = el('tbody', {}, ...cmp.rows.map(row => el('tr', {}, ...row.map(c => el('td', {}, bi(c))))));
  return el('div', { class: 'stack' },
    el('h3', {}, bi(cmp.title, true)),
    el('div', { class: 'data-table-wrap' }, el('table', { class: 'data-table' }, thead, tbody))
  );
}

function renderComplexityTable(list) {
  if (!list?.length) return null;
  const thead = el('thead', {}, el('tr', {},
    el('th', {}, bi(t('lesson.complexity.op'), true)),
    el('th', {}, bi(t('lesson.complexity.time'), true)),
    el('th', {}, bi(t('lesson.complexity.space'), true)),
    el('th', {}, bi(t('lesson.complexity.note'), true))
  ));
  const tbody = el('tbody', {}, ...list.map(c => el('tr', {},
    el('td', {}, bi(c.operation, true)),
    el('td', {}, el('code', {}, c.time)),
    el('td', {}, el('code', {}, c.space)),
    el('td', {}, bi(c.note))
  )));
  return el('div', { class: 'data-table-wrap' }, el('table', { class: 'data-table' }, thead, tbody));
}

function renderFooterNav(slug) {
  const { prev, next } = neighbors(slug);
  const nav = el('nav', { class: 'lesson-footer-nav', 'aria-label': '課程前後導覽 / Điều hướng bài học' });
  nav.append(
    prev && prev.status === 'done'
      ? el('a', { class: 'btn btn-secondary', href: projectUrl(`lessons/${prev.slug}.html`) }, '← ', bi(t('lesson.prev'), true), ': ', bi(prev.title, true))
      : el('span', {}),
    el('a', { class: 'btn btn-secondary', href: projectUrl('modules/index.html') }, bi(t('lesson.backModules'), true)),
    next && next.status === 'done'
      ? el('a', { class: 'btn', href: projectUrl(`lessons/${next.slug}.html`) }, bi(t('lesson.next'), true), ': ', bi(next.title, true), ' →')
      : el('span', {})
  );
  return nav;
}

/** Main entry point called by each lessons/<slug>.html stub. */
export async function renderLesson(slug) {
  initPage();
  const root = document.getElementById('lesson-root');
  if (!root) return;

  const [{ topic }, { quiz }] = await Promise.all([
    import(`../../data/topics/${slug}.js`),
    import(`../../data/quizzes/${slug}-quiz.js`)
  ]);
  markLessonVisited(slug);

  const mod = modules.find(m => m.id === topic.module);
  document.title = `${topic.title.zh} · ${topic.title.vi}`;

  // Reading progress bar
  const readFill = el('div', { class: 'lesson-read-fill' });
  const readTrack = el('div', { class: 'lesson-read-track', 'aria-hidden': 'true' }, readFill);
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    readFill.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });

  // Header
  const header = el('header', { class: 'lesson-header', 'data-module': topic.module },
    el('div', { class: 'lesson-meta' },
      mod ? el('span', { class: 'badge' }, icon(mod.id, 'icon'), bi(mod.title, true)) : null,
      topic.pages?.length ? el('span', { class: 'badge' }, bi(t('pages.label'), true), ` tr.${topic.pages.join('–')}`) : null,
      topic.incomplete ? el('span', { class: 'badge badge-warn badge-multiline' }, icon('alert', 'icon'), bi(t('lesson.incomplete'), true)) : null
    ),
    el('h1', { class: 'page-title' }, bi(topic.title)),
    el('p', {}, bi(topic.summary)),
    topic.incomplete && topic.incompleteNote
      ? el('div', { class: 'notice' }, bi(topic.incompleteNote))
      : null,
    el('div', { class: 'quiz-actions' },
      el('a', { class: 'btn', href: projectUrl(`quiz/index.html?topic=${slug}&mode=practice`) }, bi(t('lesson.doTopicQuiz'), true)),
      el('a', { class: 'btn btn-secondary', href: projectUrl(`playground/index.html?sim=${slug}`) }, bi(t('lesson.openPlayground'), true))
    )
  );

  // 1. Definition & Traits
  const secDef = el('section', { class: 'lesson-section', id: 'sec-definition' },
    el('h2', {}, bi(t('lesson.sec.definition'), true)),
    el('div', { class: 'lesson-def-callout' },
      ...topic.definition.map(p => el('p', {}, bi(p))),
      el('ul', { class: 'trait-list' }, ...topic.traits.map(tr => el('li', {}, bi(tr))))
    )
  );

  // 2 & 3 & 4. Visual Explanation + Step-by-step Animation + Interactive Operations
  const simHost = el('div', {});
  const secVisual = el('section', { class: 'lesson-section', id: 'sec-visual' },
    el('h2', {}, bi(t('lesson.sec.visual'), true)),
    el('p', {}, bi(topic.visualIntro)),
    simHost
  );

  // Code examples with bilingual annotations
  const secCode = el('section', { class: 'lesson-section', id: 'sec-code' },
    el('h2', {}, bi(t('lesson.sec.code'), true)),
    ...topic.codeExamples.map(renderCodeCard)
  );

  // Comparison + Complexity
  const secCmp = el('section', { class: 'lesson-section', id: 'sec-comparison' },
    el('h2', {}, bi(t('lesson.sec.comparison'), true)),
    renderComparisonTable(topic.comparison),
    renderComplexityTable(topic.complexity)
  );

  // 5. Real-world Applications
  const secApps = el('section', { class: 'lesson-section', id: 'sec-apps', 'data-module': topic.module },
    el('h2', {}, bi(t('lesson.sec.apps'), true)),
    el('div', { class: 'app-grid' }, ...topic.applications.map(a =>
      el('article', { class: 'app-card' },
        el('h3', {}, bi(a.title, true)),
        el('p', {}, bi(a)))
    ))
  );

  // 6. Practice & Knowledge Check (mini-quiz using shared quiz.js)
  const quizHost = el('div', {});
  const codeAction = codeTopicsBySlug[slug]
    ? el('a', { class: 'btn btn-primary', href: projectUrl(`code-lab/topic.html?topic=${slug}`) }, bi(t('codelab.practiceBtn'), true))
    : el('span', { class: 'badge badge-soon' }, bi(t('codelab.soon'), true));
  const secQuiz = el('section', { class: 'lesson-section', id: 'sec-quiz' },
    el('h2', {}, bi(t('lesson.sec.quiz'), true)),
    el('div', { class: 'quiz-actions' },
      el('a', { class: 'btn btn-secondary', href: projectUrl(`quiz/index.html?topic=${slug}&mode=practice`) }, bi(t('lesson.doTopicQuiz'), true)),
      codeAction
    ),
    quizHost
  );

  const toc = el('nav', { class: 'lesson-toc', 'aria-label': '章節目錄 / Mục lục bài học' },
    el('h2', { class: 'lesson-toc-title' }, bi({ zh: '本課目錄', vi: 'Mục lục', en: 'On this page' }, true)),
    el('ol', { class: 'lesson-toc-list' },
      el('li', {}, el('a', { href: '#sec-definition' }, bi(t('lesson.sec.definition'), true))),
      el('li', {}, el('a', { href: '#sec-visual' }, bi(t('lesson.sec.visual'), true))),
      el('li', {}, el('a', { href: '#sec-code' }, bi(t('lesson.sec.code'), true))),
      el('li', {}, el('a', { href: '#sec-comparison' }, bi(t('lesson.sec.comparison'), true))),
      el('li', {}, el('a', { href: '#sec-apps' }, bi(t('lesson.sec.apps'), true))),
      el('li', {}, el('a', { href: '#sec-quiz' }, bi(t('lesson.sec.quiz'), true)))
    )
  );

  const mainCol = el('div', { class: 'lesson-main-col' },
    secDef, secVisual, secCode, secCmp, secApps, secQuiz, renderFooterNav(slug)
  );

  root.replaceChildren(readTrack, header, el('div', { class: 'lesson-layout' }, mainCol, toc));
  updateProgress();
  mountSimulation(simHost, topic.sim);
  mountQuiz(quizHost, {
    questions: quiz,
    lessons,
    modules,
    mode: 'practice',
    shuffleQuestions: false,
    shuffleOptions: true,
    scopeLabel: topic.title,
    compact: true
  });
  applyLang();
}

// Auto-run when the stub sets <main data-lesson-slug="...">
const slug = document.getElementById('lesson-root')?.dataset.lessonSlug;
if (slug) renderLesson(slug);
