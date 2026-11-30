// Grammar points taught by each lesson. The list is kept in scripts/lesson-grammar-ids.json
// ({ lessonId: [grammarId, …] }, main patterns first) and written into the reviewedLessonPatterns
// block of grammar-lessons.js, which sets lesson.grammarIds. A lesson shows buttons to these cards;
// a grammar card lists the lessons that teach it (section-configs.js renderGrammarLessons).
// Lessons that define grammarIds inline (the N1 lessons) are not listed here.
//
//   node scripts/link-lessons.cjs     write the block
// npm run audit:content calls check(), which fails when the block and the JSON differ.
const fs = require('fs');
const path = require('path');
const { loadData } = require('./data-context.cjs');

const ROOT = path.resolve(__dirname, '..');
const FILE = path.join(ROOT, 'grammar-lessons.js');
const START = '  var reviewedLessonPatterns = ';
const END = ';\n  LESSONS.forEach(function (lesson) {\n    if (reviewedLessonPatterns[lesson.id])';

// The lessons file as it is and as the JSON says it should be; every lesson and grammar id must exist.
function linked() {
  const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'lesson-grammar-ids.json'), 'utf8'));
  const raw = fs.readFileSync(FILE, 'utf8');
  const text = raw.replace(/\r\n/g, '\n');
  const from = text.indexOf(START), to = text.indexOf(END, from);
  if (from < 0 || to < 0) throw new Error('The reviewedLessonPatterns block moved in grammar-lessons.js');
  const c = loadData(['app-constants.js', 'grammar-data.js', 'grammar-n2.js', 'grammar-n1.js', 'keigo-data.js'],
    { console, document: { readyState: 'loading', addEventListener() {} } });
  const grammarIds = new Set(c.GRAMMAR_DATA.map(g => g.id));
  const lessonIds = new Set([...text.matchAll(/^\s*id: '(lesson-[\w-]+)'|^\s*"id": "(lesson-[\w-]+)"/gm)].map(m => m[1] || m[2]));
  for (const [lesson, ids] of Object.entries(map)) {
    if (!lessonIds.has(lesson)) throw new Error('Unknown lesson ' + lesson);
    if (!Array.isArray(ids) || !ids.length) throw new Error(lesson + ': empty list');
    for (const id of ids) if (!grammarIds.has(id)) throw new Error(lesson + ': unknown grammar id ' + id);
    if (new Set(ids).size !== ids.length) throw new Error(lesson + ': duplicate id');
  }
  return { map, text, crlf: raw.includes('\r\n'), next: text.slice(0, from + START.length) + JSON.stringify(map, null, 2) + text.slice(to) };
}

function check() {
  const { map, text, next } = linked();
  if (next !== text) throw new Error('grammar-lessons.js does not match scripts/lesson-grammar-ids.json; run node scripts/link-lessons.cjs');
  return Object.keys(map).length;
}

module.exports = { check };
if (require.main === module) {
  const { map, text, crlf, next } = linked();
  if (next !== text) fs.writeFileSync(FILE, crlf ? next.replace(/\n/g, '\r\n') : next);
  console.log((next === text ? 'Unchanged: ' : 'Wrote ') + Object.keys(map).length + ' lesson links into grammar-lessons.js.');
}
