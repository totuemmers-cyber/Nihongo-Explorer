// Adds kanji cards from a reviewed list (scripts/kanji-additions/<name>.json) to kanji-n1.js, the way
// scripts/complete-joyo-kanji.cjs added the missing Jōyō kanji. Idempotent: a kanji that has a card is
// left alone.
//
//   node scripts/add-kanji-cards.cjs --list=scripts/kanji-additions/2026-11-headword-kanji.json [--check]
//
// From the list: the German teaching text (meanings, kun and on readings, components, example words).
// From the sources (see CONTENT-SOURCES.md):
//   stroke diagram  KanjiVG, animated as in import-kanjivg.py (stroke-order/<code point>.svg)
//   strokes         the diagram's stroke count (reported where KANJIDIC2 gives another; these are not Jōyō)
//   primaryRadical  KanjiVG's general radical, else its traditional one; where KanjiVG names none or
//                   several, KANJIDIC2's classical radical ('KANJIDIC2 classical')
//   jlpt            N1, like every kanji outside the JLPT-era lists in the app
// --check only reports what would be added.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const cp = require('child_process');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const args = process.argv.slice(2);
const listFile = (args.find(a => a.startsWith('--list=')) || '').slice(7);
if (!listFile) throw new Error('Usage: node scripts/add-kanji-cards.cjs --list=scripts/kanji-additions/<name>.json');
const list = JSON.parse(read(listFile));

// Mirrors import-kanjivg.py and complete-joyo-kanji.cjs: KanjiVG element names for Kangxi radicals.
const RADICAL_ALIASES = Object.assign(
  Object.fromEntries(Array.from('亻氵忄扌灬犭礻衤罒艹辶釒飠糹訁阝').map((ch, i) => [ch, '人水心手火犬示衣网艸辵金食糸言阜'[i]])),
  { '王': '玉', '耂': '老', '⺮': '竹', '爫': '爪', '丬': '爿', '龸': '小', '龹': '八', '⺌': '小', '⺍': '小' },
  { '彑': '彐', '⺕': '彐', '戸': '戶', '靑': '青', '黃': '黄', '巛': '川', '麥': '麦', '黑': '黒', '龜': '亀' }
);
function pyJson(value) {
  if (Array.isArray(value)) return '[' + value.map(pyJson).join(', ') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).map(k => JSON.stringify(k) + ': ' + pyJson(value[k])).join(', ') + '}';
  return JSON.stringify(value);
}
function svgStrokeCount(svg) {
  return new Set(Array.from(svg.matchAll(/id="kvg:[0-9a-f]+-s(\d+)"/g), m => m[1])).size;
}
function kanjiVgSource(ch) {
  const name = 'kanjivg-master/kanji/' + ch.codePointAt(0).toString(16).padStart(5, '0') + '.svg';
  return cp.execFileSync('unzip', ['-p', path.join(root, '.content-cache/kanjivg.zip'), name], { encoding: 'utf8' });
}
function animateKanjiVg(raw) {
  const comments = (raw.match(/<!--[\s\S]*?-->/g) || []).join('\n');
  const body = raw.slice(raw.indexOf('<g id="kvg:StrokePaths'), raw.lastIndexOf('</svg>'));
  let index = 0;
  const animated = body.replace(/<path ([^>]*?)\s*\/>/g, (match, attrs) => {
    const begin = (index++ * 0.4).toFixed(2);
    return '<path ' + attrs + ' pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" from="1" to="0" dur="0.35s" begin="' + begin + 's" fill="freeze" /></path>';
  });
  return comments + '\n<!-- Animation added by Nihongo Explorer; CC BY-SA 3.0. -->\n' +
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:kvg="http://kanjivg.tagaini.net" width="109" height="109" viewBox="0 0 109 109">\n' +
    animated + '</svg>';
}
function kanjiVgPrimaryRadical(raw, canonical) {
  const groups = Array.from(raw.matchAll(/<g ([^>]*)>/g), m => m[1]);
  const standard = groups.some(attrs => /kvg:radical="general"/.test(attrs)) ? 'general' : 'tradit';
  const candidates = new Set();
  for (const attrs of groups) {
    if (!new RegExp('kvg:radical="' + standard + '"').test(attrs)) continue;
    for (const re of [/kvg:original="([^"]+)"/, /kvg:element="([^"]+)"/]) {
      const m = re.exec(attrs);
      const element = m && (RADICAL_ALIASES[m[1]] || m[1]);
      if (element && canonical.has(element)) { candidates.add(element); break; }
    }
  }
  return candidates.size === 1 ? { primaryRadical: [...candidates][0], primaryRadicalSource: 'KanjiVG ' + standard } : null;
}

const xml = zlib.gunzipSync(fs.readFileSync(path.join(root, '.content-cache/kanjidic2.xml.gz'))).toString('utf8');
const kanjidic = new Map();
for (const [block] of xml.matchAll(/<character>[\s\S]*?<\/character>/g)) {
  kanjidic.set(/<literal>([^<]*)</.exec(block)[1], {
    strokes: Array.from(block.matchAll(/<stroke_count>(\d+)</g), m => Number(m[1])),
    radical: Number((/<rad_value rad_type="classical">(\d+)</.exec(block) || [])[1])
  });
}
const rc = { window: {} };
vm.runInNewContext(read('kangxi-radicals-data.js'), rc);
const radicals = rc.window.KANGXI_RADICALS;
const canonical = new Set(radicals.map(r => r.radical));

const present = new Set();
for (const [file, key] of [['kanji-data.js', 'KANJI_DATA'], ['kanji-n1.js', 'KANJI_N1_DATA']]) {
  const c = { window: {} };
  vm.runInNewContext(read(file), c);
  c.window[key].forEach(k => present.add(k.kanji));
}

const additions = [], svgs = [], report = { added: [], present: [], fallbackRadical: [], unattested: [] };
for (const entry of list.kanji) {
  if (present.has(entry.kanji)) { report.present.push(entry.kanji); continue; }
  const source = kanjidic.get(entry.kanji);
  if (!source) throw new Error('Not in KANJIDIC2: ' + entry.kanji);
  const raw = kanjiVgSource(entry.kanji);
  const target = 'stroke-order/' + entry.kanji.codePointAt(0) + '.svg';
  const svg = fs.existsSync(path.join(root, target)) ? read(target) : animateKanjiVg(raw);
  const strokes = svgStrokeCount(svg);
  // The card's count follows its diagram (audit:content); KANJIDIC2 must attest it for Jōyō kanji only.
  if (!source.strokes.includes(strokes)) report.unattested.push(entry.kanji + ' ' + strokes + ' (KANJIDIC2 ' + source.strokes + ')');
  let radical = kanjiVgPrimaryRadical(raw, canonical);
  if (!radical) {
    const r = radicals.find(x => x.number === source.radical);
    if (!r) throw new Error('No radical for ' + entry.kanji);
    radical = { primaryRadical: r.radical, primaryRadicalSource: 'KANJIDIC2 classical' };
    report.fallbackRadical.push(entry.kanji);
  }
  for (const field of ['meanings', 'components', 'examples']) if (!entry[field] || !entry[field].length) throw new Error('No ' + field + ' for ' + entry.kanji);
  const item = Object.assign({
    kanji: entry.kanji,
    meanings: entry.meanings,
    kun: entry.kun.map(([kana, romaji]) => ({ kana, romaji })),
    on: entry.on.map(([kana, romaji]) => ({ kana, romaji })),
    components: entry.components.map(([radical, meaning]) => ({ radical, meaning })),
    jlpt: 'N1',
    strokes,
    examples: entry.examples.map(([word, reading, meaning]) => ({ word, reading, meaning }))
  }, radical, { editorialBatch: list.batch });
  additions.push('  ' + pyJson(item));
  if (!fs.existsSync(path.join(root, target))) svgs.push([target, svg]);
  report.added.push(entry.kanji);
}
if (!args.includes('--check') && additions.length) {
  const text = read('kanji-n1.js');
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const lines = text.split(/\r?\n/);
  const close = lines.lastIndexOf('];');
  let last = close - 1;
  while (!lines[last].trim()) last--;
  lines[last] = lines[last].replace(/,?$/, ',');
  lines.splice(last + 1, 0, ...additions.map((line, i) => i < additions.length - 1 ? line + ',' : line));
  fs.writeFileSync(path.join(root, 'kanji-n1.js'), lines.join(eol));
  for (const [file, svg] of svgs) fs.writeFileSync(path.join(root, file), svg);
}
console.log((args.includes('--check') ? 'would add ' : 'added ') + report.added.length + ' kanji, ' + svgs.length + ' stroke diagrams; ' +
  report.present.length + ' already present; radical from KANJIDIC2 for ' + report.fallbackRadical.length + (report.fallbackRadical.length ? ': ' + report.fallbackRadical.join('') : '') +
  (report.unattested.length ? '; diagram count not in KANJIDIC2: ' + report.unattested.join(', ') : ''));
