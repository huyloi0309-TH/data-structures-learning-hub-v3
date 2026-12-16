// Validates data files. Run from the project root:  node tools/check-data.mjs
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { modules, lessons } from '../assets/data/lessons.js';
import { ui } from '../assets/data/i18n.js';

const errors = [];
const isBilingual = v => v && typeof v.zh === 'string' && v.zh.trim() && typeof v.vi === 'string' && v.vi.trim();

// 1. Registry
const slugs = new Set();
const moduleIds = new Set(modules.map(m => m.id));
for (const m of modules) {
  if (!isBilingual(m.title)) errors.push(`module ${m.id}: title needs zh and vi`);
  if (!isBilingual(m.blurb)) errors.push(`module ${m.id}: blurb needs zh and vi`);
}
for (const l of lessons) {
  if (slugs.has(l.slug)) errors.push(`duplicate slug ${l.slug}`);
  slugs.add(l.slug);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(l.slug)) errors.push(`${l.slug}: slug must be lowercase with hyphens`);
  if (!moduleIds.has(l.module)) errors.push(`${l.slug}: unknown module ${l.module}`);
  if (!isBilingual(l.title)) errors.push(`${l.slug}: title needs zh and vi`);
  if (!['planned', 'in-progress', 'done'].includes(l.status)) errors.push(`${l.slug}: bad status ${l.status}`);
  if (l.status === 'done') {
    if (!existsSync(`lessons/${l.slug}.html`)) errors.push(`${l.slug}: done but lessons/${l.slug}.html is missing`);
    if (!existsSync(`assets/data/topics/${l.slug}.js`)) errors.push(`${l.slug}: done but topic data is missing`);
    if (!existsSync(`assets/data/quizzes/${l.slug}-quiz.js`)) errors.push(`${l.slug}: done but quiz data is missing`);
  }
}
if (lessons.length !== 24) errors.push(`expected 24 lessons, found ${lessons.length}`);

// 2. UI strings
for (const [key, value] of Object.entries(ui)) {
  if (!isBilingual(value)) errors.push(`i18n ${key}: needs zh and vi`);
}
const htmlFiles = ['index.html', ...['modules', 'playground', 'practice', 'quiz', 'glossary', 'lessons'].filter(existsSync)
  .flatMap(d => readdirSync(d).filter(f => f.endsWith('.html')).map(f => `${d}/${f}`))];
for (const file of htmlFiles) {
  for (const m of readFileSync(file, 'utf8').matchAll(/data-i18n="([^"]+)"/g)) {
    if (!ui[m[1]]) errors.push(`${file}: unknown data-i18n key ${m[1]}`);
  }
}

// 3. Quizzes (checked as they appear)
const quizDir = 'assets/data/quizzes';
let quizCount = 0;
if (existsSync(quizDir)) {
  for (const file of readdirSync(quizDir).filter(f => f.endsWith('-quiz.js'))) {
    const slug = file.replace('-quiz.js', '');
    const { quiz } = await import(`../${quizDir}/${file}`);
    if (!slugs.has(slug)) errors.push(`${file}: no lesson with slug ${slug}`);
    quiz.forEach(q => {
      quizCount++;
      const at = `${file} ${q.id}`;
      if (q.topic !== slug) errors.push(`${at}: topic ${q.topic} differs from file slug`);
      if (!isBilingual(q.question)) errors.push(`${at}: question needs zh and vi`);
      if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${at}: needs 4 options`);
      else q.options.forEach((o, i) => { if (!isBilingual(o)) errors.push(`${at}: option ${i} needs zh and vi`); });
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) errors.push(`${at}: answer must be 0 to 3`);
      if (!isBilingual(q.explanation)) errors.push(`${at}: explanation needs zh and vi`);
      if (!['high', 'medium', 'low'].includes(q.confidence)) errors.push(`${at}: bad confidence`);
      if (!['book', 'ai'].includes(q.source)) errors.push(`${at}: bad source`);
    });
    const done = lessons.find(l => l.slug === slug)?.status === 'done';
    if (done && quiz.length < 3) errors.push(`${file}: a done lesson needs at least 3 questions`);
  }
}

// 4. Topic theory files (checked as they appear)
const topicDir = 'assets/data/topics';
let topicCount = 0;
if (existsSync(topicDir)) {
  for (const file of readdirSync(topicDir).filter(f => f.endsWith('.js'))) {
    const slug = file.replace('.js', '');
    const { topic } = await import(`../${topicDir}/${file}`);
    topicCount++;
    const at = `topics/${file}`;
    if (!slugs.has(slug)) errors.push(`${at}: no lesson with slug ${slug}`);
    if (!topic || topic.slug !== slug) errors.push(`${at}: topic.slug must match filename`);
    if (!isBilingual(topic.title)) errors.push(`${at}: title needs zh and vi`);
    if (!isBilingual(topic.summary)) errors.push(`${at}: summary needs zh and vi`);
    if (!Array.isArray(topic.definition) || !topic.definition.length) errors.push(`${at}: missing definition`);
    else topic.definition.forEach((p, i) => { if (!isBilingual(p)) errors.push(`${at}: definition[${i}] needs zh and vi`); });
    if (!Array.isArray(topic.traits) || !topic.traits.length) errors.push(`${at}: missing traits`);
    else topic.traits.forEach((p, i) => { if (!isBilingual(p)) errors.push(`${at}: traits[${i}] needs zh and vi`); });
    if (!isBilingual(topic.visualIntro)) errors.push(`${at}: visualIntro needs zh and vi`);
    if (topic.incomplete && !isBilingual(topic.incompleteNote)) errors.push(`${at}: incomplete=true requires bilingual incompleteNote`);
    if (!Array.isArray(topic.codeExamples) || !topic.codeExamples.length) errors.push(`${at}: missing codeExamples`);
    else topic.codeExamples.forEach((ex, i) => {
      if (!isBilingual(ex.title)) errors.push(`${at}: codeExamples[${i}].title needs zh and vi`);
      if (typeof ex.code !== 'string' || !ex.code.trim()) errors.push(`${at}: codeExamples[${i}].code empty`);
      (ex.annotations || []).forEach((a, j) => { if (!isBilingual(a)) errors.push(`${at}: codeExamples[${i}].annotations[${j}] needs zh and vi`); });
    });
    if (!topic.comparison || !isBilingual(topic.comparison.title)) errors.push(`${at}: comparison.title needs zh and vi`);
    else {
      const cols = topic.comparison.headers?.length || 0;
      if (cols < 2) errors.push(`${at}: comparison needs >= 2 headers`);
      topic.comparison.headers.forEach((h, i) => { if (!isBilingual(h)) errors.push(`${at}: comparison.headers[${i}] needs zh and vi`); });
      (topic.comparison.rows || []).forEach((row, r) => {
        if (row.length !== cols) errors.push(`${at}: comparison.rows[${r}] has ${row.length} cells, expected ${cols}`);
        row.forEach((cell, c) => { if (!isBilingual(cell)) errors.push(`${at}: comparison.rows[${r}][${c}] needs zh and vi`); });
      });
    }
    if (!Array.isArray(topic.complexity) || !topic.complexity.length) errors.push(`${at}: missing complexity`);
    else topic.complexity.forEach((c, i) => {
      if (!isBilingual(c.operation) || !isBilingual(c.note)) errors.push(`${at}: complexity[${i}] needs bilingual operation and note`);
    });
    if (!Array.isArray(topic.applications) || topic.applications.length < 2) errors.push(`${at}: needs >= 2 applications`);
    else topic.applications.forEach((a, i) => {
      if (!isBilingual(a.title) || !isBilingual(a)) errors.push(`${at}: applications[${i}] needs bilingual title and body`);
    });
  }
}

console.log(errors.length ? errors.join('\n') : `Data checks passed (${lessons.length} lessons, ${topicCount} topics, ${Object.keys(ui).length} UI strings, ${quizCount} quiz questions)`);
process.exit(errors.length ? 1 : 0);
