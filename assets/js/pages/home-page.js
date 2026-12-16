// Home page: roadmap of the six modules, hero statistics, and live localStorage progress.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { modules, lessons, lessonsOf } from '../../data/lessons.js';
import { bookQuestions } from '../../data/quizzes/index.js';
import { codeTopics } from '../../data/code/index.js';
import { networkChapters } from '../../data/networks/index.js';
import { loadProgress } from '../shared/progress.js';

const progress = loadProgress();
const visitedSet = new Set(progress.visitedLessons);

function roadmapItem(module, index) {
  const items = lessonsOf(module.id);
  const visited = items.filter(l => visitedSet.has(l.slug)).length;
  const modSlugs = new Set(items.map(l => l.slug));
  const modQs = bookQuestions.filter(q => modSlugs.has(q.topic));
  const qDone = modQs.filter(q => progress.answered[q.id]).length;
  const qCorrect = modQs.filter(q => progress.answered[q.id]?.correct).length;

  const meta = {
    zh: `${items.length} 堂課（已看 ${visited}）· 試題 ${qDone}/${modQs.length}（對 ${qCorrect}）`,
    vi: `${items.length} bài (đã xem ${visited}) · Quiz ${qDone}/${modQs.length} (đúng ${qCorrect})`
  };
  const link = el('a', { class: 'module-link', href: projectUrl(`modules/index.html#m-${module.id}`) },
    el('div', { class: 'module-head' },
      el('span', { class: 'module-icon', 'aria-hidden': 'true' }, module.icon),
      el('h3', {}, `${index + 1}. `, bi(module.title, true))),
    el('div', {}, bi(module.blurb)),
    el('p', { class: 'lesson-pages' }, bi(meta, true)));
  return el('article', { class: 'card module-card roadmap-card', 'data-module': module.id }, link);
}

function stat(number, key) {
  return el('li', {}, el('span', { class: 'stat-number' }, number), bi(t(key), true));
}

initPage();
const totalQuizDone = bookQuestions.filter(q => progress.answered[q.id]).length;
document.getElementById('stats').replaceChildren(
  stat(modules.length, 'home.stat.modules'),
  stat(`${visitedSet.size}/${lessons.length}`, 'home.stat.lessons'),
  stat(`${totalQuizDone}/${bookQuestions.length}`, 'home.stat.questions'));
document.getElementById('roadmap').replaceChildren(...modules.map(roadmapItem));
document.getElementById('start-link').href = projectUrl('modules/index.html');
document.getElementById('codelab-hero-link').href = projectUrl('code-lab/index.html');
document.getElementById('codelab-card-link').href = projectUrl('code-lab/index.html');
const totalCodeEx = codeTopics.reduce((s, tp) => s + tp.exercises.length, 0);
const doneCodeEx = codeTopics.reduce((s, tp) =>
  s + tp.exercises.filter(ex => progress.codeLab?.exercises?.[ex.id]?.passed).length, 0);
document.getElementById('codelab-home-meta').replaceChildren(bi({
  zh: `${codeTopics.length} 個主題 · 已完成 ${doneCodeEx}/${totalCodeEx} 題練習`,
  vi: `${codeTopics.length} chủ đề · Đã hoàn thành ${doneCodeEx}/${totalCodeEx} bài tập`
}, true));
document.getElementById('net-card-link').href = projectUrl('networks/index.html');
const netProg = loadProgress('net');
const netDone = Object.keys(netProg.answered || {}).length;
const netTotal = networkChapters.reduce((s, c) => s + c.questionCount, 0);
document.getElementById('net-home-meta').replaceChildren(bi({
  zh: `${networkChapters.length} 章 · 105 個概念 · 已作答 ${netDone}/${netTotal} 題`,
  vi: `${networkChapters.length} chương · 105 khái niệm · Đã làm ${netDone}/${netTotal} câu`
}, true));
applyLang();
