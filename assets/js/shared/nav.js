// Shared header, footer, and page start-up. Every page calls initPage() once.
import { el, bi } from './dom.js';
import { t, applyLang, applyI18n, createSwitcher } from './lang.js';

// The project root, found from this file's own location (works on any sub-path).
const ROOT = new URL('../../../', import.meta.url);

const LINKS = [
  { key: 'nav.home', path: 'index.html' },
  { key: 'nav.modules', path: 'modules/index.html' },
  { key: 'nav.codelab', path: 'code-lab/index.html' },
  { key: 'nav.playground', path: 'playground/index.html' },
  { key: 'nav.practice', path: 'quiz/index.html' },
  { key: 'nav.glossary', path: 'glossary/index.html' },
  { key: 'nav.networks', path: 'networks/index.html' }
];

/** Build an absolute URL string for a project-relative path. */
export function projectUrl(path) {
  return new URL(path, ROOT).href;
}

function isCurrent(path) {
  const target = new URL(path, ROOT).pathname;
  const here = location.pathname.endsWith('/') ? location.pathname + 'index.html' : location.pathname;
  return target === here;
}

function buildHeader() {
  const list = el('ul');
  for (const link of LINKS) {
    const a = el('a', { href: projectUrl(link.path) }, bi(t(link.key), true));
    if (isCurrent(link.path)) a.setAttribute('aria-current', 'page');
    list.append(el('li', {}, a));
  }
  const brand = el('a', { class: 'brand', href: projectUrl('index.html') },
    el('span', { class: 'brand-logo', 'aria-hidden': 'true' }, '{ }'), bi(t('site.title')));
  const nav = el('nav', { class: 'main-nav', 'aria-label': '主選單 / Menu chính' }, list);
  return el('div', { class: 'header-inner' }, brand, nav, createSwitcher());
}

function buildFooter() {
  return el('div', { class: 'footer-inner' }, bi(t('footer.text')));
}

/** Keep --header-offset slightly larger than the sticky header height. */
function syncHeaderOffset() {
  const header = document.getElementById('site-header');
  if (!header) return;
  document.documentElement.style.setProperty('--header-offset', `${header.offsetHeight + 16}px`);
}

/** Render header and footer, apply the saved language, fill data-i18n text. */
export function initPage() {
  document.getElementById('site-header')?.replaceChildren(buildHeader());
  document.getElementById('site-footer')?.replaceChildren(buildFooter());
  applyI18n();
  applyLang();
  syncHeaderOffset();
  window.addEventListener('resize', syncHeaderOffset);
}
