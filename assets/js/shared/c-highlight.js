// Lightweight, safe C syntax highlighter (pure DOM nodes, no innerHTML).
const KEYWORDS = new Set([
  'if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue',
  'switch', 'case', 'default', 'struct', 'typedef', 'sizeof', 'NULL'
]);
const TYPES = new Set(['int', 'char', 'void', 'float', 'double', 'long', 'short', 'unsigned', 'Node', 'BNode', 'BST', 'Queue']);

const TOKEN_RE = /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[A-Za-z_]\w*|\b\d+\b|\b[A-Za-z_]\w*\b)/gm;

/** Append syntax-highlighted spans for a C code string into target element. */
export function highlightC(target, code) {
  const str = String(code ?? '');
  let last = 0;
  for (const m of str.matchAll(TOKEN_RE)) {
    if (m.index > last) {
      target.append(document.createTextNode(str.slice(last, m.index)));
    }
    const tok = m[0];
    let cls = '';
    if (tok.startsWith('//') || tok.startsWith('/*')) cls = 'tok-cmt';
    else if (tok.startsWith('"') || tok.startsWith("'")) cls = 'tok-str';
    else if (tok.startsWith('#')) cls = 'tok-prep';
    else if (/^\d/.test(tok)) cls = 'tok-num';
    else if (KEYWORDS.has(tok)) cls = 'tok-kw';
    else if (TYPES.has(tok)) cls = 'tok-type';

    if (cls) {
      const span = document.createElement('span');
      span.className = cls;
      span.textContent = tok;
      target.append(span);
    } else {
      target.append(document.createTextNode(tok));
    }
    last = m.index + tok.length;
  }
  if (last < str.length) {
    target.append(document.createTextNode(str.slice(last)));
  }
  return target;
}
