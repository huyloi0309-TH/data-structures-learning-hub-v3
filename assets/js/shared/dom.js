// Small DOM helpers shared by all pages.

/** Create an element. attrs: plain attributes; children: nodes or strings. */
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (value === false || value == null) continue;
    node.setAttribute(name, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

const ICONS_URL = new URL('../../img/icons.svg', import.meta.url).href;

/** Create an inline SVG sprite icon referencing assets/img/icons.svg. */
export function icon(name, cls = 'icon') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', cls);
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `${ICONS_URL}#i-${name}`);
  svg.append(use);
  return svg;
}

/** Safely render inline `code` and **bold** spans without innerHTML. */
function appendFormatted(target, raw) {
  const str = String(raw ?? '');
  const parts = str.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      target.append(el('code', { class: 'inline-code' }, part.slice(1, -1)));
    } else if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      target.append(el('strong', {}, part.slice(2, -2)));
    } else {
      target.append(document.createTextNode(part));
    }
  }
}

/**
 * Build a bilingual element from { zh, vi }.
 * inline=true gives a single-line version (buttons, nav, badges).
 */
export function bi(text, inline = false) {
  const wrapper = el('span', { class: inline ? 'bi bi-inline' : 'bi' });
  const zhEl = el('span', { class: 'zh', lang: 'zh-Hant' });
  const viEl = el('span', { class: 'vi', lang: 'vi' });
  if (inline) {
    zhEl.textContent = text.zh;
    viEl.textContent = text.vi;
  } else {
    appendFormatted(zhEl, text.zh);
    appendFormatted(viEl, text.vi);
  }
  wrapper.append(zhEl, viEl);
  if (text.en) {
    const enEl = el('span', { class: 'en', lang: 'en' });
    if (inline) enEl.textContent = text.en;
    else appendFormatted(enEl, text.en);
    wrapper.append(enEl);
  }
  return wrapper;
}
