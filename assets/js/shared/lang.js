// Language mode (both / zh / vi): stored in localStorage and applied to <html data-lang>.
import { ui } from '../../data/i18n.js';
import { el, bi } from './dom.js';

const STORAGE_KEY = 'dshub-lang';
const MODES = ['both', 'zh', 'vi', 'en'];

/** Read the saved mode; fall back to "both" if missing or storage is blocked. */
export function getLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return MODES.includes(saved) ? saved : 'both';
  } catch {
    return 'both';
  }
}

/** Apply a mode to the page and remember it. */
export function setLang(mode) {
  if (!MODES.includes(mode)) return;
  try { localStorage.setItem(STORAGE_KEY, mode); } catch { /* storage blocked: keep mode for this page only */ }
  applyLang(mode);
}

export function applyLang(mode = getLang()) {
  const root = document.documentElement;
  root.dataset.lang = mode;
  root.lang = mode === 'zh' ? 'zh-Hant' : mode === 'en' ? 'en' : 'vi';
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === mode));
  });
}

/** Look up a UI string. A missing key is a bug, so fail loudly. */
export function t(key) {
  if (!ui[key]) throw new Error(`Missing i18n key: ${key}`);
  return ui[key];
}

/** Fill every element that has data-i18n (use data-i18n-inline for one-line text). */
export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(node => {
    node.replaceChildren(bi(t(node.dataset.i18n), node.hasAttribute('data-i18n-inline')));
  });
}

/** Build the four-button language switcher. */
export function createSwitcher() {
  const labels = { both: '中+越', zh: '中文', vi: 'Việt', en: 'EN' };
  const group = el('div', { class: 'lang-switch', role: 'group', 'aria-label': '語言 / Ngôn ngữ / Language' });
  group.append(...MODES.map(mode =>
    el('button', { type: 'button', 'data-mode': mode, 'aria-pressed': 'false' }, labels[mode])));
  group.addEventListener('click', event => {
    const btn = event.target.closest('button[data-mode]');
    if (btn) setLang(btn.dataset.mode);
  });
  return group;
}
