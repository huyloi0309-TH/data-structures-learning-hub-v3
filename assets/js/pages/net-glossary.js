// Computer Network trilingual glossary (繁體中文 / Tiếng Việt / English), extracted from chapter concepts.
import { initPage, projectUrl } from '../shared/nav.js';
import { applyLang, t } from '../shared/lang.js';
import { el, bi } from '../shared/dom.js';
import { networkChapters, loadNetworkChapter } from '../../data/networks/index.js';

initPage();
const host = document.getElementById('net-glossary');

function splitTitle(titleStr) {
  const m = titleStr.match(/^(.+?)\s*\(([^()]+)\)\s*$/);
  if (!m) return { main: titleStr.trim(), en: '' };
  return { main: m[1].trim(), en: m[2].trim() };
}

function buildEntries(chapters) {
  const entries = [];
  const seen = new Set();

  chapters.forEach((ch, idx) => {
    const meta = networkChapters[idx];
    for (const c of ch.concepts) {
      const z = splitTitle(c.title.zh);
      const v = splitTitle(c.title.vi);
      const en = v.en || z.en || '—';
      const key = `${z.main}|${v.main}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        entries.push({
          chapterId: ch.id,
          chapterLabel: `Ch${String(meta.number).padStart(2, '0')}`,
          conceptId: c.id,
          zh: z.main,
          vi: v.main,
          en
        });
      }
      // Also extract bold/parenthesized English acronyms/terms from key tables (first column)
      for (const tbl of c.tables || []) {
        const zRows = tbl.zh?.rows || [];
        const vRows = tbl.vi?.rows || [];
        for (let r = 0; r < Math.min(zRows.length, vRows.length); r++) {
          const zCell = (zRows[r][0] || '').trim();
          const vCell = (vRows[r][0] || '').trim();
          if (!zCell || !vCell || zCell.length > 48 || vCell.length > 64) continue;
          const mEn = vCell.match(/\(([A-Za-z0-9][A-Za-z0-9\s/+-]{1,40})\)/) || zCell.match(/\(([A-Za-z0-9][A-Za-z0-9\s/+-]{1,40})\)/);
          if (!mEn) continue;
          const tKey = `${zCell}|${vCell}`.toLowerCase();
          if (seen.has(tKey)) continue;
          seen.add(tKey);
          entries.push({
            chapterId: ch.id,
            chapterLabel: `Ch${String(meta.number).padStart(2, '0')}`,
            conceptId: c.id,
            zh: zCell,
            vi: vCell,
            en: mEn[1].trim()
          });
        }
      }
    }
  });
  return entries;
}

async function init() {
  host.replaceChildren(el('p', {}, bi({ zh: '載入術語表中…', vi: 'Đang tải bảng thuật ngữ…' }, true)));
  const chapters = await Promise.all(networkChapters.map(c => loadNetworkChapter(c.id)));
  const entries = buildEntries(chapters);

  const searchInput = el('input', {
    type: 'search',
    class: 'net-search',
    'aria-label': 'Tìm thuật ngữ',
    placeholder: `${t('net.searchGlossary').zh} / ${t('net.searchGlossary').vi}`
  });
  const countEl = el('span', { class: 'badge' }, String(entries.length));
  const backLink = el('a', { class: 'btn btn-secondary', href: projectUrl('networks/index.html') }, bi(t('net.backIndex'), true));
  const toolbar = el('div', { class: 'net-toolbar' }, searchInput, countEl, backLink);

  const tbody = el('tbody', {});
  const tableWrap = el('div', { class: 'net-table-wrap' },
    el('table', { class: 'net-table' },
      el('thead', {},
        el('tr', {},
          el('th', {}, bi({ zh: '章節', vi: 'Chương' }, true)),
          el('th', {}, bi({ zh: '繁體中文', vi: 'Tiếng Trung' }, true)),
          el('th', {}, bi({ zh: '越南語', vi: 'Tiếng Việt' }, true)),
          el('th', {}, bi({ zh: '英文術語', vi: 'Tiếng Anh' }, true))
        )
      ),
      tbody
    )
  );

  function renderRows(q) {
    const query = q.trim().toLowerCase();
    const filtered = query
      ? entries.filter(e => `${e.zh} ${e.vi} ${e.en} ${e.chapterLabel}`.toLowerCase().includes(query))
      : entries;
    countEl.textContent = `${filtered.length} / ${entries.length}`;
    tbody.replaceChildren(...filtered.map(e =>
      el('tr', {},
        el('td', {}, el('a', { href: projectUrl(`networks/chapter.html#${e.chapterId}`) }, e.chapterLabel)),
        el('td', { lang: 'zh-Hant' }, e.zh),
        el('td', { lang: 'vi' }, e.vi),
        el('td', {}, e.en)
      )
    ));
    applyLang();
  }

  searchInput.addEventListener('input', () => renderRows(searchInput.value));
  host.replaceChildren(el('div', { class: 'stack' }, toolbar, tableWrap));
  renderRows('');
}

init();
