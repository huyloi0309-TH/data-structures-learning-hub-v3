// Checks paths and rule violations in HTML, CSS, and JS. Run from the project root:  node tools/check-links.mjs
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const errors = [];
const SKIP = new Set(['tools', 'sources', 'node_modules', '.git']);

/** List files below a folder, skipping tools and git data. */
function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    if (SKIP.has(name)) return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk('.');
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const isHtml = file.endsWith('.html');
  const isJs = file.endsWith('.js');
  const isCss = file.endsWith('.css');
  if (!(isHtml || isJs || isCss)) continue;

  if (isHtml && /\sstyle\s*=/.test(text)) errors.push(`${file}: inline style attribute`);
  if (isHtml && /\son[a-z]+\s*=/.test(text)) errors.push(`${file}: inline event handler`);
  if (/https?:\/\/[A-Za-z0-9]/.test(text.replace(/http:\/\/www\.w3\.org\/\d+\/\w+|http:\/\/www\.flag\.com\.tw/g, ''))) errors.push(`${file}: external URL`);
  if (isCss && /#[0-9a-fA-F]{3,8}\b/.test(text) && !file.endsWith('base.css') && !file.endsWith('tokens.css')) errors.push(`${file}: hard-coded color (use a CSS variable)`);

  if (isHtml) {
    for (const m of text.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
      const target = m[1];
      if (target.startsWith('/')) errors.push(`${file}: absolute path ${target}`);
      else if (!existsSync(resolve(dirname(file), target))) errors.push(`${file}: missing target ${target}`);
    }
  }
  if (isJs) {
    for (const m of text.matchAll(/(?:from\s+|import\s*\()\s*'(\.[^']+)'/g)) {
      if (!existsSync(resolve(dirname(file), m[1]))) errors.push(`${file}: missing import ${m[1]}`);
    }
  }
}

console.log(errors.length ? errors.join('\n') : `Link checks passed (${files.length} files scanned)`);
process.exit(errors.length ? 1 : 0);
