// Glossary page: live search across Traditional Chinese, Vietnamese, and English terms.
import { initPage } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { glossary } from '../../data/glossary.js';

initPage();

const host = document.getElementById('glossary-app');
const searchIn = el('input', {
  type: 'search',
  id: 'glossary-q',
  class: 'sim-input sim-input-wide',
  placeholder: '遞迴 / đệ quy / recursion / FIFO / O(log n)...'
});
const listWrap = el('div', { class: 'grid' });

function render(query) {
  const q = query.trim().toLowerCase();
  const items = glossary.filter(item =>
    !q ||
    item.zh.toLowerCase().includes(q) ||
    item.vi.toLowerCase().includes(q) ||
    item.en.toLowerCase().includes(q) ||
    item.def.zh.toLowerCase().includes(q) ||
    item.def.vi.toLowerCase().includes(q)
  );
  if (!items.length) {
    listWrap.replaceChildren(el('div', { class: 'notice' }, bi(t('glossary.empty'))));
  } else {
    listWrap.replaceChildren(...items.map(item =>
      el('article', { class: 'card module-card', 'data-module': item.module },
        el('h3', {}, bi({ zh: item.zh, vi: item.vi })),
        el('p', { class: 'lesson-pages' }, item.en),
        el('p', {}, bi(item.def))
      )
    ));
  }
  applyLang();
}

searchIn.addEventListener('input', () => render(searchIn.value));

host.replaceChildren(
  el('div', { class: 'stack' },
    el('div', { class: 'card quiz-field' },
      el('label', { for: 'glossary-q' }, bi(t('glossary.search'), true)),
      searchIn
    ),
    listWrap
  )
);
render('');
