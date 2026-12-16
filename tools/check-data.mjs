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
const htmlFiles = ['index.html', ...['modules', 'playground', 'practice', 'quiz', 'code-lab', 'glossary', 'lessons'].filter(existsSync)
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
    if (done && quiz.length < 1) errors.push(`${file}: a done lesson needs at least 1 question`);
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

// 5. Code Lab topic files (checked as they appear)
const codeDir = 'assets/data/code';
let codeTopicCount = 0;
let codeExCount = 0;
const exIds = new Set();
if (existsSync(codeDir)) {
  for (const file of readdirSync(codeDir).filter(f => f.endsWith('.js') && f !== 'index.js')) {
    const { codeTopic } = await import(`../${codeDir}/${file}`);
    codeTopicCount++;
    const at = `code/${file}`;
    if (!codeTopic || !slugs.has(codeTopic.topicId)) errors.push(`${at}: unknown topicId ${codeTopic?.topicId}`);
    if (!['book', 'ai'].includes(codeTopic?.source)) errors.push(`${at}: source must be book or ai`);
    if (!isBilingual(codeTopic?.title)) errors.push(`${at}: title needs zh and vi`);
    const lineNums = new Set();
    (codeTopic?.lines || []).forEach(l => {
      lineNums.add(l.n);
      if (!isBilingual(l.note)) errors.push(`${at}: line ${l.n} note needs zh and vi`);
    });
    const exs = codeTopic?.exercises || [];
    if (exs.length < 5) errors.push(`${at}: needs at least 5 exercises, has ${exs.length}`);
    const levels = new Set(exs.map(e => e.level));
    for (const reqLvl of [1, 2, 3]) {
      if (!levels.has(reqLvl)) errors.push(`${at}: missing level ${reqLvl} exercise`);
    }
    exs.forEach(ex => {
      codeExCount++;
      if (exIds.has(ex.id)) errors.push(`${at}: duplicate exercise id ${ex.id}`);
      exIds.add(ex.id);
      if (![1, 2, 3].includes(ex.level)) errors.push(`${at} ${ex.id}: level must be 1..3`);
      if (!Array.isArray(ex.hidden) || ex.hidden.length !== ex.level) errors.push(`${at} ${ex.id}: hidden length must match level ${ex.level}`);
      ex.hidden.forEach(ln => { if (!lineNums.has(ln)) errors.push(`${at} ${ex.id}: hidden line ${ln} not found`); });
      if (!Array.isArray(ex.answers) || ex.answers.length !== ex.hidden.length) errors.push(`${at} ${ex.id}: answers length mismatch`);
      if (!isBilingual(ex.hint)) errors.push(`${at} ${ex.id}: hint needs zh and vi`);
      if (!isBilingual(ex.explanation)) errors.push(`${at} ${ex.id}: explanation needs zh and vi`);
      (ex.commonMistakes || []).forEach((m, i) => { if (!isBilingual(m)) errors.push(`${at} ${ex.id}: commonMistakes[${i}] needs zh and vi`); });
    });
  }
}

// 6. Computer Network data validation
const netDir = 'assets/data/networks';
let netChaptersCount = 0;
let netConceptCount = 0;
let netQuestionCount = 0;
let netReviewCount = 0;
if (existsSync(netDir)) {
  const { networkChapters, loadNetworkChapter } = await import(`../${netDir}/index.js`);
  const expectedNet = {
    ch01: [8, 25], ch02: [9, 25], ch03: [8, 25], ch05: [9, 25], ch07: [9, 25],
    ch08: [8, 25], ch09: [8, 18], ch10: [8, 25], ch11: [9, 25], ch12: [8, 25],
    ch13: [8, 25], ch14: [9, 25], ch15: [4, 0]
  };
  if (networkChapters.length !== 13) errors.push(`networks: expected 13 chapters, got ${networkChapters.length}`);
  const netConceptIds = new Set();
  const netQIds = new Set();
  for (const meta of networkChapters) {
    netChaptersCount++;
    const ch = await loadNetworkChapter(meta.id);
    const exp = expectedNet[meta.id];
    if (!exp) { errors.push(`networks: unexpected chapter ${meta.id}`); continue; }
    if (ch.concepts.length !== exp[0]) errors.push(`networks/${meta.id}: expected ${exp[0]} concepts, got ${ch.concepts.length}`);
    if (ch.questions.length !== exp[1]) errors.push(`networks/${meta.id}: expected ${exp[1]} questions, got ${ch.questions.length}`);
    if (!isBilingual(ch.title)) errors.push(`networks/${meta.id}: title needs zh and vi`);
    if (!isBilingual(ch.keyPoints)) errors.push(`networks/${meta.id}: keyPoints needs zh and vi`);
    for (const c of ch.concepts) {
      netConceptCount++;
      if (netConceptIds.has(c.id)) errors.push(`networks/${meta.id}: duplicate concept id ${c.id}`);
      netConceptIds.add(c.id);
      if (!isBilingual(c.title)) errors.push(`networks ${c.id}: title needs zh and vi`);
      if (!isBilingual(c.definition)) errors.push(`networks ${c.id}: definition needs zh and vi`);
      if (!isBilingual(c.why)) errors.push(`networks ${c.id}: why needs zh and vi`);
      if (!isBilingual(c.content)) errors.push(`networks ${c.id}: content needs zh and vi`);
    }
    for (const q of ch.questions) {
      netQuestionCount++;
      if (netQIds.has(q.id)) errors.push(`networks/${meta.id}: duplicate question id ${q.id}`);
      netQIds.add(q.id);
      if (!isBilingual(q.question)) errors.push(`networks ${q.id}: question needs zh and vi`);
      const keys = (q.options || []).map(o => o.key);
      if (!keys.includes(q.answer)) errors.push(`networks ${q.id}: answer ${q.answer} not in options ${keys.join(',')}`);
      for (const opt of q.options || []) {
        if (!isBilingual(opt)) errors.push(`networks ${q.id}: option ${opt.key} needs zh and vi`);
        if (!isBilingual(q.optionAnalysis?.[opt.key])) errors.push(`networks ${q.id}: optionAnalysis[${opt.key}] needs zh and vi`);
      }
      if (q.needsReview) {
        netReviewCount++;
        if (!isBilingual(q.reviewNote)) errors.push(`networks ${q.id}: needsReview requires reviewNote`);
      }
    }
  }
  if (netConceptCount !== 105) errors.push(`networks: expected 105 concepts total, got ${netConceptCount}`);
  if (netQuestionCount !== 293) errors.push(`networks: expected 293 questions total, got ${netQuestionCount}`);
  if (netReviewCount !== 2) errors.push(`networks: expected 2 flagged questions, got ${netReviewCount}`);
}

console.log(errors.length ? errors.join('\n') : `Data checks passed (${lessons.length} lessons, ${topicCount} topics, ${Object.keys(ui).length} UI strings, ${quizCount} quiz questions, ${codeTopicCount} code topics / ${codeExCount} exercises, ${netChaptersCount} net chapters / ${netConceptCount} concepts / ${netQuestionCount} net questions)`);
process.exit(errors.length ? 1 : 0);
