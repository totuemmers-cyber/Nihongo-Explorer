// Which reading of a kanji a word uses (kanji-readings.js), and the readings stored on the kanji cards.
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const context = {};
context.window = context;
vm.createContext(context);
for (const file of ['vocab-runtime.js', 'kanji-data.js', 'kanji-n1.js', 'kanji-readings.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}
const { split, group, wordOf } = context.KanjiReadings;
const cards = [...context.KANJI_DATA, ...context.KANJI_N1_DATA], byKanji = Object.create(null);
cards.forEach(card => { byKanji[card.kanji] = card; });

// --- One word at a time -----------------------------------------------------------------------------
const show = (word, reading) => {
  const parts = split(word, reading, byKanji);
  return parts && Array.from(parts, part => part.kanji + (part.reading ? part.reading.kana : '?')).join(' ');
};
const cases = [
  // The okurigana decides between readings with the same stem.
  ['生まれる', 'うまれる', '生う.まれる'], ['生む', 'うむ', '生う.む'], ['生きる', 'いきる', '生い.きる'], ['生かす', 'いかす', '生い.かす'],
  ['上がる', 'あがる', '上あ.がる'], ['上げる', 'あげる', '上あ.げる'], ['開く', 'あく', '開あ.く'], ['開く', 'ひらく', '開ひら.く'],
  // Inflected and noun forms, with or without their kana.
  ['生き物', 'いきもの', '生い.きる 物もの'], ['生まれ', 'うまれ', '生う.まれる'], ['見方', 'みかた', '見み.る 方かた'],
  ['受付', 'うけつけ', '受う.ける 付つ.ける'], ['売上', 'うりあげ', '売う.る 上あ.げる'], ['高さ', 'たかさ', '高たか.い'],
  // Sound changes inside a word.
  ['学校', 'がっこう', '学ガク 校コウ'], ['手紙', 'てがみ', '手て 紙かみ'], ['花火', 'はなび', '花はな 火ひ'], ['一杯', 'いっぱい', '一イチ 杯ハイ'],
  ['反応', 'はんのう', '反ハン 応オウ'], ['鼻血', 'はなぢ', '鼻はな 血ち'], ['人々', 'ひとびと', '人ひと 人ひと'], ['酔っ払い', 'よっぱらい', '酔よ.う 払はら.う'],
  // Katakana, a counter with ヶ, an affix.
  ['生ビール', 'なまびーる', '生なま'], ['二人', 'ふたり', '二ふた 人-り'],
  // Read as a whole: none of the kanji has a reading, not even where one kana happens to fit.
  ['今日', 'きょう', '今? 日?'], ['明日', 'あした', '明? 日?'], ['大人', 'おとな', '大? 人?'], ['梅雨', 'つゆ', '梅? 雨?'],
  // One known reading next to a kanji that has none here.
  ['息子', 'むすこ', '息? 子こ']
];
for (const [word, reading, expected] of cases) assert.equal(show(word, reading), expected, word + ' ' + reading);
assert.equal(show('食べる', 'のむ'), null, 'A reading that is not the word\'s gives nothing');

// --- Groups on a card -------------------------------------------------------------------------------
const HAS_KANJI = /[\u3400-\u9fff\uf900-\ufaff]/;
const spellings = item => [item.word].concat(item.aliases || []).filter(form => HAS_KANJI.test(form));
const words = context.VOCAB_RUNTIME.items, byChar = Object.create(null);
words.forEach(item => new Set(spellings(item).join('')).forEach(ch => { if (byKanji[ch]) (byChar[ch] = byChar[ch] || []).push(item); }));
const groups = kanji => group(byKanji[kanji], byChar[kanji] || [], byKanji, spellings);

const life = groups('生');
assert.deepEqual(Array.from(life, g => g.reading && g.reading.kana).slice(-1), [null], 'Whole-word readings come last');
assert.deepEqual(Array.from(life, g => g.reading).filter(Boolean).map(r => r.kana),
  Array.from(byKanji['生'].kun.concat(byKanji['生'].on), r => r.kana), 'The groups follow the order of the card');
assert.equal(life.reduce((n, g) => n + g.words.length, 0), byChar['生'].length, 'Every word is in one group');
assert(life.find(g => g.reading && g.reading.kana === 'セイ').words.some(w => w.word === '学生'));

// The meaning beside a reading comes from the word that is this reading alone.
const meaning = (kanji, kana) => {
  const card = byKanji[kanji], word = wordOf(card, card.kun.concat(card.on).find(r => r.kana === kana), byChar[kanji], spellings);
  return word && word.word + ' ' + word.reading;
};
assert.equal(meaning('上', 'あ.げる'), '上げる あげる');
assert.equal(meaning('開', 'あ.く'), '開く あく');
assert.equal(meaning('家', 'うち'), '家 うち');
assert.equal(meaning('本', 'ホン'), '本 ほん');
assert.equal(meaning('帽', 'ボウ'), null, 'A reading that is no word of its own has no meaning');

// --- All cards --------------------------------------------------------------------------------------
let pairs = 0, whole = 0;
for (const card of cards) for (const g of groups(card.kanji).slice()) { pairs += g.words.length; if (!g.reading) whole += g.words.length; }
assert(pairs > 30000, 'Words checked: ' + pairs);
// 2.4% in December 2026, nearly all read as a whole. More means that cards lack readings their words use.
assert(whole < pairs * 0.028, 'Words whose reading is not on the kanji card: ' + whole + ' of ' + pairs);

const key = kana => kana.replace(/[-.]/g, '').replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const problems = [];
for (const card of cards) {
  const seen = new Set();
  for (const [type, list] of [['kun', card.kun], ['on', card.on]]) for (const r of list) {
    if ((r.kana.match(/\./g) || []).length !== (r.romaji.match(/\./g) || []).length) problems.push(card.kanji + ' ' + r.kana + ': the dot before the okurigana is missing in ' + (r.kana.includes('.') ? 'romaji' : 'kana'));
    if (type === 'on' && !/^-?[ァ-ヺー]+$/.test(r.kana)) problems.push(card.kanji + ' ' + r.kana + ': an on reading is written in katakana');
    if ('rare' in r && r.rare !== true) problems.push(card.kanji + ' ' + r.kana + ': rare is true or absent');
    if (seen.has(r.kana)) problems.push(card.kanji + ' ' + r.kana + ': twice on the card');
    seen.add(r.kana);
  }
  if (card.kun[0] && card.kun[0].rare || card.on[0] && card.on[0].rare) problems.push(card.kanji + ': the quiz asks for the first reading, which must not be rare');
}
assert.deepEqual(problems, []);
// A verb or adjective reading shows where its okurigana begins (や.く, not やく): its word is written with it.
const undotted = [];
for (const card of cards) for (const r of card.kun) {
  if (r.kana.includes('.') || !/[うくぐすつぬぶむるい]$/.test(r.kana)) continue;
  const kana = key(r.kana);
  const word = (byChar[card.kanji] || []).find(w => /^(Verb|Adjektiv)$/.test(w.type) && key(w.reading) === kana && spellings(w).some(s => s[0] === card.kanji && s.length > 1 && s.length <= 5 && /^[ぁ-ゖ]+$/.test(s.slice(1)) && kana.endsWith(s.slice(1))));
  if (word && !(byChar[card.kanji] || []).some(w => key(w.reading) === kana && spellings(w).includes(card.kanji))) undotted.push(card.kanji + ' ' + r.kana + ' (' + word.word + ')');
}
assert.deepEqual(undotted, []);
console.log('Kanji readings tests passed: ' + cases.length + ' words, ' + pairs + ' pairs of word and kanji (' + whole + ' read as a whole).');
