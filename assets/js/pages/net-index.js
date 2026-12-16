// Computer Network hub page: 13 chapters overview, progress stats, and quick actions.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { networkChapters } from '../../data/networks/index.js';
import { loadProgress, clearProgress } from '../shared/progress.js';

initPage();
const host = document.getElementById('net-index');

function render() {
  const prog = loadProgress('net');
  const visitedSet = new Set(prog.visitedLessons || []);
  const answeredKeys = Object.keys(prog.answered || {});
  const totalQs = networkChapters.reduce((s, c) => s + c.questionCount, 0);
  const totalConcepts = networkChapters.reduce((s, c) => s + c.conceptCount, 0);

  const statsBar = el('div', { class: 'quiz-stats-bar' },
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${visitedSet.size}/${networkChapters.length}`), bi({ zh: '已讀章節', vi: 'Chương đã đọc' }, true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${answeredKeys.length}/${totalQs}`), bi({ zh: '已答題數', vi: 'Câu đã làm' }, true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, `${prog.bestPercent || 0}%`), bi({ zh: '測驗最高分', vi: 'Điểm cao nhất' }, true)),
    el('div', { class: 'quiz-stat' }, el('strong', {}, String(totalConcepts)), bi({ zh: '核心概念', vi: 'Khái niệm' }, true))
  );

  let confirmClear = false;
  const clearWrap = el('span', { class: 'quiz-actions' });
  const renderClear = () => {
    if (!confirmClear) {
      const btn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.clearProgress'), true));
      btn.addEventListener('click', () => { confirmClear = true; renderClear(); applyLang(); });
      clearWrap.replaceChildren(btn);
    } else {
      const yes = el('button', { type: 'button', class: 'btn btn-danger' }, bi(t('quiz.confirmYes'), true));
      yes.addEventListener('click', () => { clearProgress('net'); render(); });
      const no = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('quiz.confirmNo'), true));
      no.addEventListener('click', () => { confirmClear = false; renderClear(); applyLang(); });
      clearWrap.replaceChildren(el('span', { class: 'badge badge-warn' }, bi(t('quiz.clearConfirm'), true)), yes, no);
    }
  };
  renderClear();

  const ctaBar = el('div', { class: 'net-toolbar' },
    el('a', { class: 'btn', href: projectUrl('networks/quiz.html?scope=all') }, bi(t('net.quizAllBtn'), true)),
    el('a', { class: 'btn btn-secondary', href: projectUrl('networks/review.html') }, bi(t('net.reviewBtn'), true)),
    el('a', { class: 'btn btn-secondary', href: projectUrl('networks/glossary.html') }, bi(t('net.glossaryBtn'), true)),
    clearWrap
  );

  const cards = networkChapters.map(ch => {
    const chPrefix = `net-${ch.id}-`;
    const done = answeredKeys.filter(k => k.startsWith(chPrefix)).length;
    const isRead = visitedSet.has(ch.id);
    const meta = {
      zh: `${ch.conceptCount} 個概念 · ${ch.questionCount > 0 ? `${done}/${ch.questionCount} 題` : '無選擇題'}`,
      vi: `${ch.conceptCount} khái niệm · ${ch.questionCount > 0 ? `${done}/${ch.questionCount} câu` : 'Không có câu hỏi'}`
    };

    const badges = el('div', { class: 'quiz-badges' },
      el('span', { class: 'badge' }, `Ch${String(ch.number).padStart(2, '0')}`),
      isRead ? el('span', { class: 'badge badge-ai' }, bi({ zh: '已閱讀', vi: 'Đã đọc' }, true)) : null,
      ch.incomplete ? el('span', { class: 'badge badge-warn' }, bi(t('net.incomplete'), true)) : null
    );

    const actions = el('div', { class: 'quiz-actions' },
      el('a', { class: 'btn', href: projectUrl(`networks/chapter.html#${ch.id}`) },
        bi({ zh: '閱讀理論', vi: 'Đọc lý thuyết' }, true)),
      ch.questionCount > 0
        ? el('a', { class: 'btn btn-secondary', href: projectUrl(`networks/quiz.html?chapter=${ch.id}`) },
            bi(t('net.quizChapterBtn'), true))
        : el('span', { class: 'badge' }, bi(t('net.noQuiz'), true))
    );

    return el('article', { class: 'card net-card stack' },
      badges,
      el('h2', {}, bi(ch.title, true)),
      el('p', { class: 'lesson-pages' }, bi(meta, true)),
      ch.note ? el('p', { class: 'lesson-pages' }, bi(ch.note)) : null,
      actions
    );
  });

  host.replaceChildren(
    el('div', { class: 'stack' }, statsBar, ctaBar, el('div', { class: 'grid' }, ...cards))
  );
  applyLang();
}

render();
