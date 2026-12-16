// Theme manager: Light/Dark mode persistence and header toggle button.
import { el } from './dom.js';

const STORAGE_KEY = 'dshub-theme';

export function getTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncThemeMeta(mode) {
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.append(meta);
  }
  meta.content = mode === 'dark' ? '#0b1020' : '#faf8f4';
}

export function setTheme(mode) {
  const next = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  syncThemeMeta(next);
  try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.setAttribute('aria-pressed', String(next === 'dark'));
    const use = btn.querySelector('use');
    if (use) use.setAttribute('href', use.getAttribute('href').replace(/#i-(sun|moon)$/, `#i-${next === 'dark' ? 'sun' : 'moon'}`));
  });
}

export function createThemeToggle(iconBaseUrl) {
  const isDark = getTheme() === 'dark';
  syncThemeMeta(isDark ? 'dark' : 'light');
  const btn = el('button', {
    type: 'button',
    class: 'theme-toggle',
    'aria-label': '切換深色 / 淺色主題 · Chuyển chế độ Sáng / Tối',
    'aria-pressed': String(isDark),
    title: 'Sáng / Tối · 淺色 / 深色'
  });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `${iconBaseUrl}#i-${isDark ? 'sun' : 'moon'}`);
  svg.append(use);
  btn.append(svg);
  btn.addEventListener('click', () => setTheme(getTheme() === 'dark' ? 'light' : 'dark'));
  return btn;
}
