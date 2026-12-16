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

/**
 * Build a bilingual element from { zh, vi }.
 * inline=true gives a single-line version (buttons, nav, badges).
 */
export function bi(text, inline = false) {
  const wrapper = el('span', { class: inline ? 'bi bi-inline' : 'bi' });
  wrapper.append(
    el('span', { class: 'zh', lang: 'zh-Hant' }, text.zh),
    el('span', { class: 'vi', lang: 'vi' }, text.vi)
  );
  return wrapper;
}
