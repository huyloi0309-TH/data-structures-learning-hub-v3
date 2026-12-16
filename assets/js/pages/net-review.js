// Computer Network quick review page: aggregates all 13 chapters' 重點整理 / Cần nhớ boxes.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { networkChapters, loadNetworkChapter } from '../../data/networks/index.js';

initPage();
const host = document.getElementById('net-review');

async function init() {
  host.replaceChildren(el('p', {}, bi({ zh: '載入重點整理中…', vi: 'Đang tải tổng hợp Cần nhớ…' }, true)));
  const chapters = await Promise.all(networkChapters.map(c => loadNetworkChapter(c.id)));

  const searchInput = el('input', {
    type: 'search',
    class: 'net-search',
    'aria-label': 'Tìm kiếm Cần nhớ',
    placeholder: `${t('net.searchReview').zh} / ${t('net.searchReview').vi}`
  });
  const printBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('net.print'), true));
  printBtn.addEventListener('click', () => window.print());
  const backLink = el('a', { class: 'btn btn-secondary', href: projectUrl('networks/index.html') }, bi(t('net.backIndex'), true));

  const toolbar = el('div', { class: 'net-toolbar' }, searchInput, printBtn, backLink);

  const sections = chapters.map((ch, i) => {
    const meta = networkChapters[i];
    return el('article', { class: 'net-keypoints stack' },
      el('div', { class: 'quiz-actions' },
        el('h2', {}, `Ch${String(meta.number).padStart(2, '0')} · `, bi(ch.title, true)),
        el('a', { class: 'btn btn-secondary', href: projectUrl(`networks/chapter.html#${ch.id}`) }, bi(t('quiz.viewTheory'), true))
      ),
      el('pre', { class: 'net-pre', lang: 'zh-Hant' }, ch.keyPoints.zh),
      el('pre', { class: 'net-pre', lang: 'vi' }, ch.keyPoints.vi)
    );
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    sections.forEach((sec, i) => {
      const ch = chapters[i];
      const hay = `${ch.title.zh} ${ch.title.vi} ${ch.keyPoints.zh} ${ch.keyPoints.vi}`.toLowerCase();
      sec.hidden = Boolean(q && !hay.includes(q));
    });
  });

  host.replaceChildren(el('div', { class: 'stack' }, toolbar, ...sections));
  applyLang();
}

init();
