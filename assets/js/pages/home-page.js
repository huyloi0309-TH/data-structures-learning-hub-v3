// Home page: roadmap of the six modules, hero statistics, continue card, and live localStorage progress.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi, icon } from '../shared/dom.js';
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
    vi: `${items.length} bài (đã xem ${visited}) · Quiz ${qDone}/${modQs.length} (đúng ${qCorrect})`,
    en: `${items.length} lessons (${visited} viewed) · Quiz ${qDone}/${modQs.length} (${qCorrect} correct)`
  };
  const link = el('a', { class: 'module-link', href: projectUrl(`modules/index.html#m-${module.id}`) },
    el('div', { class: 'module-head' },
      el('span', { class: 'module-icon', 'aria-hidden': 'true' }, icon(module.id, 'icon icon-lg')),
      el('h3', {}, `${index + 1}. `, bi(module.title, true))),
    el('div', {}, bi(module.blurb)),
    el('p', { class: 'lesson-pages' }, bi(meta, true)));
  return el('article', { class: 'card module-card roadmap-card reveal', 'data-module': module.id }, link);
}

function renderContinueCard() {
  const slot = document.getElementById('continue-slot');
  if (!slot) return;
  const visitedArr = progress.visitedLessons || [];
  const lastSlug = visitedArr.length ? visitedArr[visitedArr.length - 1] : null;
  const lastLesson = lastSlug ? lessons.find(l => l.slug === lastSlug) : null;
  if (lastLesson) {
    slot.replaceChildren(el('article', { class: 'card continue-card reveal' },
      el('div', {},
        el('span', { class: 'badge badge-ai' }, bi({ zh: '繼續學習', vi: 'Tiếp tục học', en: 'Continue Learning' }, true)),
        el('h2', {}, bi(lastLesson.title, true)),
        el('p', { class: 'lesson-pages' }, bi({
          zh: `已瀏覽 ${visitedArr.length}/${lessons.length} 堂課 · 點擊回到最近一課`,
          vi: `Đã xem ${visitedArr.length}/${lessons.length} bài · Nhấn để quay lại bài gần nhất`,
          en: `Viewed ${visitedArr.length}/${lessons.length} lessons · Click to resume`
        }, true))),
      el('a', { class: 'btn', href: projectUrl(`lessons/${lastLesson.slug}.html`) },
        bi({ zh: '繼續閱讀 →', vi: 'Học tiếp →', en: 'Resume →' }, true))));
  } else {
    const first = lessons[0];
    if (!first) return;
    slot.replaceChildren(el('article', { class: 'card continue-card reveal' },
      el('div', {},
        el('span', { class: 'badge badge-ai' }, bi({ zh: '推薦起點', vi: 'Bắt đầu ngay', en: 'Recommended Start' }, true)),
        el('h2', {}, bi(first.title, true)),
        el('p', { class: 'lesson-pages' }, bi({
          zh: '從第一課開始，搭配互動動畫與隨堂測驗逐步掌握。',
          vi: 'Bắt đầu từ bài đầu tiên với minh họa tương tác và câu hỏi trắc nghiệm.',
          en: 'Start from lesson 1 with interactive step animations and quick quizzes.'
        }, true))),
      el('a', { class: 'btn', href: projectUrl(`lessons/${first.slug}.html`) },
        bi({ zh: '開始第一課 →', vi: 'Học bài đầu tiên →', en: 'Start Lesson 1 →' }, true))));
  }
}

function stat(number, key) {
  const numEl = el('span', { class: 'stat-number', 'data-stat': String(number) }, String(number));
  return el('li', {}, numEl, bi(t(key), true));
}

function animateStats() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.stat-number[data-stat]').forEach(node => {
    const raw = node.dataset.stat;
    const match = /^(\d+)(\/\d+)?$/.exec(raw);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2] || '';
    if (!target) return;
    const start = performance.now();
    const dur = 420;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
      node.textContent = `${val}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    node.textContent = `0${suffix}`;
    requestAnimationFrame(tick);
  });
}

initPage();
const totalQuizDone = bookQuestions.filter(q => progress.answered[q.id]).length;
const totalCodeEx = codeTopics.reduce((s, tp) => s + tp.exercises.length, 0);
const doneCodeEx = codeTopics.reduce((s, tp) =>
  s + tp.exercises.filter(ex => progress.codeLab?.exercises?.[ex.id]?.passed).length, 0);
const netProg = loadProgress('net');
const netDone = Object.keys(netProg.answered || {}).length;
const netTotal = networkChapters.reduce((s, c) => s + c.questionCount, 0);

document.getElementById('stats').replaceChildren(
  stat(modules.length, 'home.stat.modules'),
  stat(`${visitedSet.size}/${lessons.length}`, 'home.stat.lessons'),
  stat(`${totalQuizDone}/${bookQuestions.length}`, 'home.stat.questions'),
  stat(`${doneCodeEx}/${totalCodeEx}`, 'home.stat.codelab'),
  stat(`${netDone}/${netTotal}`, 'home.stat.network'));
animateStats();

renderContinueCard();
document.getElementById('roadmap').replaceChildren(...modules.map(roadmapItem));
document.getElementById('start-link').href = projectUrl('modules/index.html');
document.getElementById('codelab-hero-link').href = projectUrl('code-lab/index.html');
document.getElementById('net-hero-link').href = projectUrl('networks/index.html');
document.getElementById('ds-card-link').href = projectUrl('modules/index.html');
document.getElementById('codelab-card-link').href = projectUrl('code-lab/index.html');
document.getElementById('net-card-link').href = projectUrl('networks/index.html');

document.getElementById('ds-home-meta').replaceChildren(bi({
  zh: `${modules.length} 大模組 · ${lessons.length} 堂課 · ${bookQuestions.length} 題練習`,
  vi: `${modules.length} chương · ${lessons.length} bài học · ${bookQuestions.length} câu trắc nghiệm`,
  en: `${modules.length} modules · ${lessons.length} lessons · ${bookQuestions.length} questions`
}, true));
document.getElementById('codelab-home-meta').replaceChildren(bi({
  zh: `${codeTopics.length} 個主題 · 已完成 ${doneCodeEx}/${totalCodeEx} 題練習`,
  vi: `${codeTopics.length} chủ đề · Đã hoàn thành ${doneCodeEx}/${totalCodeEx} bài tập`,
  en: `${codeTopics.length} topics · ${doneCodeEx}/${totalCodeEx} exercises passed`
}, true));
document.getElementById('net-home-meta').replaceChildren(bi({
  zh: `${networkChapters.length} 章 · 105 個概念 · 已作答 ${netDone}/${netTotal} 題`,
  vi: `${networkChapters.length} chương · 105 khái niệm · Đã làm ${netDone}/${netTotal} câu`,
  en: `${networkChapters.length} chapters · 105 concepts · ${netDone}/${netTotal} answered`
}, true));
applyLang();
