// Applies a reviewed list of readings (scripts/kanji-additions/<name>.json) to the kanji cards in
// kanji-data.js and kanji-n1.js. Idempotent: a reading that is there keeps its place.
//
//   node scripts/add-kanji-readings.cjs --list=scripts/kanji-additions/2026-12-readings.json [--check]
//
// Per kanji, in this order:
//   fix     [stored kana, kana, romaji]: mostly the dot before the okurigana (やく → や.く)
//   remove  [stored kana, reason]
//   add     { reading, romaji, after?, rare?, basis, word }: katakana goes to `on`, all else to `kun`,
//           behind the reading named in `after` or at the end. The first reading of a card therefore
//           never changes; it is the one the quiz asks for.
// --check fails when a card differs from the list.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const listFile = (args.find(a => a.startsWith('--list=')) || '').slice(7);
if (!listFile) throw new Error('Usage: node scripts/add-kanji-readings.cjs --list=scripts/kanji-additions/<name>.json [--check]');
const check = args.includes('--check');
const list = JSON.parse(fs.readFileSync(path.join(root, listFile), 'utf8'));
const byKanji = new Map(list.kanji.map(entry => [entry.kanji, entry]));

// One card per line, in the spacing of the file (Python's json.dumps or JSON.stringify).
function spaced(value) {
  if (Array.isArray(value)) return '[' + value.map(spaced).join(', ') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).map(k => JSON.stringify(k) + ': ' + spaced(value[k])).join(', ') + '}';
  return JSON.stringify(value);
}

function apply(card, entry) {
  for (const [stored, kana, romaji] of entry.fix || []) {
    const reading = card.kun.find(r => r.kana === stored) || card.kun.find(r => r.kana === kana);
    if (!reading) throw new Error(card.kanji + ': no reading ' + stored);
    reading.kana = kana;
    reading.romaji = romaji;
  }
  for (const [stored] of entry.remove || []) card.kun = card.kun.filter(r => r.kana !== stored);
  for (const item of entry.add || []) {
    const readings = /^[ァ-ヺー]+$/.test(item.reading) ? card.on : card.kun;
    const stored = readings.find(r => r.kana === item.reading);
    if (stored) { stored.romaji = item.romaji; continue; }
    const after = item.after ? readings.findIndex(r => r.kana === item.after) : readings.length - 1;
    if (item.after && after === -1) throw new Error(card.kanji + ': no reading ' + item.after + ' before ' + item.reading);
    readings.splice(after + 1, 0, Object.assign({ kana: item.reading, romaji: item.romaji }, item.rare ? { rare: true } : {}));
  }
}

const done = new Set(), changed = [], files = [];
for (const file of ['kanji-data.js', 'kanji-n1.js']) {
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const next = text.split('\n').map(line => {
    const match = /^(\s*)(\{"(?:kanji|meanings)".*\})(,?\r?)$/.exec(line);
    if (!match) return line;
    const card = JSON.parse(match[2]), write = /^\{"\w+": /.test(match[2]) ? spaced : JSON.stringify;
    if (write(card) !== match[2]) throw new Error(file + ': unexpected spacing at ' + card.kanji);
    const entry = byKanji.get(card.kanji);
    if (!entry) return line;
    done.add(card.kanji);
    apply(card, entry);
    const out = write(card);
    if (out !== match[2]) changed.push(card.kanji);
    return match[1] + out + match[3];
  }).join('\n');
  if (next !== text) files.push([file, next]);
}
const missing = [...byKanji.keys()].filter(kanji => !done.has(kanji));
if (missing.length) throw new Error('No card for ' + missing.join(' '));
if (!check) for (const [file, text] of files) fs.writeFileSync(path.join(root, file), text);
if (check && changed.length) {
  console.error(changed.length + ' kanji cards differ from ' + listFile + ': ' + changed.slice(0, 40).join(' '));
  process.exit(1);
}
console.log(changed.length ? 'Updated ' + changed.length + ' kanji cards from ' + listFile : 'The kanji cards match ' + listFile);
