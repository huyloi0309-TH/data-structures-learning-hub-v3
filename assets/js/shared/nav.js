// Shared header, footer, and page start-up. Every page calls initPage() once.
import { el, bi, icon } from './dom.js';
import { t, applyLang, applyI18n, createSwitcher } from './lang.js';
import { createThemeToggle } from './theme.js';

// The project root, found from this file's own location (works on any sub-path).
const ROOT = new URL('../../../', import.meta.url);
const ICONS_URL = new URL('../../img/icons.svg', import.meta.url).href;

const LINKS = [
  { key: 'nav.home', path: 'index.html', ic: 'home' },
  { key: 'nav.modules', path: 'modules/index.html', ic: 'book' },
  { key: 'nav.codelab', path: 'code-lab/index.html', ic: 'code' },
  { key: 'nav.playground', path: 'playground/index.html', ic: 'play' },
  { key: 'nav.practice', path: 'quiz/index.html', ic: 'check' },
  { key: 'nav.glossary', path: 'glossary/index.html', ic: 'glossary' },
  { key: 'nav.networks', path: 'networks/index.html', ic: 'network' }
];

/** Build an absolute URL string for a project-relative path. */
export function projectUrl(path) {
  return new URL(path, ROOT).href;
}

function isCurrent(path) {
  const target = new URL(path, ROOT).pathname;
  const current = location.pathname;
  if (current === target || (path === 'index.html' && current.endsWith('/'))) return true;
  if (path === 'modules/index.html' && current.includes('/lessons/')) return true;
  if (path.endsWith('/index.html')) {
    const dir = target.slice(0, -'index.html'.length);
    if (current.startsWith(dir)) return true;
  }
  return false;
}

function renderHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const brand = el('a', { class: 'brand', href: projectUrl('index.html') },
    el('span', { class: 'brand-mark', 'aria-hidden': 'true' }, '{ }'),
    el('span', { class: 'brand-text' }, bi(t('site.title'), true)));

  const nav = el('nav', { class: 'nav', id: 'primary-nav', 'aria-label': '主選單 / Điều hướng chính' });
  for (const item of LINKS) {
    const attrs = { href: projectUrl(item.path), class: 'nav-link' };
    if (isCurrent(item.path)) attrs['aria-current'] = 'page';
    nav.append(el('a', attrs, icon(item.ic, 'icon nav-icon'), bi(t(item.key), true)));
  }

  const menuBtn = el('button', {
    type: 'button',
    class: 'nav-toggle',
    'aria-expanded': 'false',
    'aria-controls': 'primary-nav',
    'aria-label': '選單 / Menu'
  }, icon('menu'));

  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    const use = menuBtn.querySelector('use');
    if (use) use.setAttribute('href', `${ICONS_URL}#i-${open ? 'close' : 'menu'}`);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      const use = menuBtn.querySelector('use');
      if (use) use.setAttribute('href', `${ICONS_URL}#i-menu`);
      menuBtn.focus();
    }
  });

  const controls = el('div', { class: 'header-controls' },
    createSwitcher(),
    createThemeToggle(ICONS_URL),
    menuBtn
  );

  header.replaceChildren(el('div', { class: 'header-inner' }, brand, nav, controls));
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.replaceChildren(el('div', { class: 'footer-inner' }, bi(t('footer.text'))));
}

export function refreshReveal() {
  const targets = document.querySelectorAll('.hero, .card, .lesson-section, .net-concept, .reveal');
  if (!targets.length) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof IntersectionObserver === 'undefined') {
    targets.forEach(t => t.classList.add('is-visible'));
    return;
  }
  const vh = window.innerHeight || 800;
  const io = new IntersectionObserver(entries => {
    for (const ent of entries) {
      if (ent.isIntersecting) {
        ent.target.classList.add('is-visible');
        io.unobserve(ent.target);
      }
    }
  }, { threshold: 0.02 });
  targets.forEach(t => {
    t.classList.add('reveal');
    if (t.getBoundingClientRect().top < vh * 0.98) {
      t.classList.add('is-visible');
    } else {
      io.observe(t);
    }
  });
}

function initReveal() {
  refreshReveal();
  queueMicrotask(refreshReveal);
}

function ensureFavicon() {
  if (document.querySelector('link[rel="icon"]')) return;
  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/svg+xml';
  link.href = projectUrl('assets/img/favicon.svg');
  document.head.append(link);
}

/** Call once per page after its DOM exists. */
export function initPage() {
  ensureFavicon();
  renderHeader();
  renderFooter();
  applyI18n();
  applyLang();
  initReveal();
}
