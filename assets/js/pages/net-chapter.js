// Computer Network chapter reader: dynamic chapter loading via #chXX, TOC, search, collapsible concepts, and tables.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { networkChapters, networkChaptersById, loadNetworkChapter } from '../../data/networks/index.js';
import { markLessonVisited } from '../shared/progress.js';

initPage();
const host = document.getElementById('net-chapter');

function getChapterId() {
  const hash = location.hash.replace(/^#/, '').toLowerCase();
  if (networkChaptersById[hash]) return hash;
  const param = new URLSearchParams(location.search).get('ch')?.toLowerCase();
  if (param && networkChaptersById[param]) return param;
  return networkChapters[0].id;
}

function renderTable(tbl) {
  const mkTable = (data, langAttr) => {
    if (!data || !data.headers || !data.headers.length) return null;
    const thead = el('thead', {}, el('tr', {}, ...data.headers.map(h => el('th', {}, h))));
    const tbody = el('tbody', {}, ...data.rows.map(r => el('tr', {}, ...r.map(c => el('td', {}, c)))));
    return el('div', { class: 'net-table-wrap', lang: langAttr },
      el('table', { class: 'net-table' }, thead, tbody)
    );
  };
  return el('div', { class: 'stack' },
    mkTable(tbl.zh, 'zh-Hant'),
    mkTable(tbl.vi, 'vi')
  );
}

async function renderChapter() {
  const chId = getChapterId();
  const meta = networkChaptersById[chId];
  const idx = networkChapters.findIndex(c => c.id === chId);
  const prevCh = idx > 0 ? networkChapters[idx - 1] : null;
  const nextCh = idx < networkChapters.length - 1 ? networkChapters[idx + 1] : null;

  host.replaceChildren(el('p', {}, bi({ zh: '載入章節中…', vi: 'Đang tải chương…' }, true)));
  const ch = await loadNetworkChapter(chId);
  markLessonVisited(chId, 'net');

  const header = el('div', { class: 'stack' },
    el('div', { class: 'quiz-badges' },
      el('span', { class: 'badge' }, `Ch${String(meta.number).padStart(2, '0')}`),
      meta.incomplete ? el('span', { class: 'badge badge-warn' }, bi(t('net.incomplete'), true)) : null
    ),
    el('h1', { class: 'page-title' }, bi(ch.title)),
    ch.note ? el('div', { class: 'notice' }, bi(ch.note)) : null
  );

  const searchInput = el('input', {
    type: 'search',
    class: 'net-search',
    'aria-label': 'Tìm khái niệm',
    placeholder: `${t('net.searchCh').zh} / ${t('net.searchCh').vi}`
  });
  const expandBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('net.expandAll'), true));
  const collapseBtn = el('button', { type: 'button', class: 'btn btn-secondary' }, bi(t('net.collapseAll'), true));
  const quizBtn = meta.questionCount > 0
    ? el('a', { class: 'btn', href: projectUrl(`networks/quiz.html?chapter=${chId}`) }, bi(t('net.quizChapterBtn'), true))
    : el('span', { class: 'badge' }, bi(t('net.noQuiz'), true));

  const toolbar = el('div', { class: 'net-toolbar' }, searchInput, expandBtn, collapseBtn, quizBtn);

  const toc = el('nav', { 'aria-label': 'Mục lục khái niệm' },
    el('h2', {}, bi(t('net.toc'), true)),
    el('ul', { class: 'net-toc' }, ...ch.concepts.map(c =>
      el('li', {}, el('a', { href: `#${c.id}` }, `${c.no}. `, bi(c.title, true)))
    ))
  );

  const conceptEls = ch.concepts.map(c => {
    const body = el('div', { class: 'net-concept-body' },
      el('div', {},
        el('div', { class: 'net-block-label' }, bi(t('net.def'), true)),
        bi(c.definition)
      ),
      el('div', { class: 'net-why' },
        el('div', { class: 'net-block-label' }, bi(t('net.why'), true)),
        bi(c.why)
      ),
      el('div', {},
        el('div', { class: 'net-block-label' }, bi(t('net.content'), true)),
        el('div', {},
          el('pre', { class: 'net-pre', lang: 'zh-Hant' }, c.content.zh),
          el('pre', { class: 'net-pre', lang: 'vi' }, c.content.vi)
        )
      ),
      ...c.tables.map(renderTable)
    );

    return el('details', { class: 'net-concept', id: c.id, open: '' },
      el('summary', {}, el('span', {}, `${c.no}. `, bi(c.title, true))),
      body
    );
  });

  const keyPointsBox = (ch.keyPoints?.zh || ch.keyPoints?.vi)
    ? el('section', { class: 'net-keypoints stack' },
        el('h2', {}, bi(t('net.keyPoints'), true)),
        el('div', {},
          el('pre', { class: 'net-pre', lang: 'zh-Hant' }, ch.keyPoints.zh),
          el('pre', { class: 'net-pre', lang: 'vi' }, ch.keyPoints.vi)
        )
      )
    : null;

  const footerNav = el('div', { class: 'quiz-actions' },
    prevCh ? el('a', { class: 'btn btn-secondary', href: `#${prevCh.id}` }, '← ', bi(t('net.prevCh'), true), ` (Ch${String(prevCh.number).padStart(2, '0')})`) : null,
    el('a', { class: 'btn btn-secondary', href: projectUrl('networks/index.html') }, bi(t('net.backIndex'), true)),
    nextCh ? el('a', { class: 'btn btn-secondary', href: `#${nextCh.id}` }, bi(t('net.nextCh'), true), ` (Ch${String(nextCh.number).padStart(2, '0')}) →`) : null
  );

  expandBtn.addEventListener('click', () => conceptEls.forEach(d => { d.open = true; }));
  collapseBtn.addEventListener('click', () => conceptEls.forEach(d => { d.open = false; }));
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    conceptEls.forEach((d, i) => {
      const c = ch.concepts[i];
      const hay = `${c.title.zh} ${c.title.vi} ${c.definition.zh} ${c.definition.vi} ${c.content.zh} ${c.content.vi}`.toLowerCase();
      d.hidden = Boolean(q && !hay.includes(q));
    });
  });

  host.replaceChildren(el('div', { class: 'stack' }, header, toolbar, toc, ...conceptEls, keyPointsBox, footerNav));
  applyLang();
  window.scrollTo({ top: 0 });
}

window.addEventListener('hashchange', renderChapter);
renderChapter();
