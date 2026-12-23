// Search-only meanings of vocabulary cards (December 2026): words a learner types that are not the
// word the card is translated with, so that "coworker" finds 同僚 (colleague), "fridge" 冷蔵庫
// (refrigerator), "Ellenbogen" 肘 (Ellbogen) and "kriegen" もらう (bekommen). Writes
// scripts/vocabulary-synonyms/synonyms.json, which scripts/build-vocab-runtime.cjs (German) and
// scripts/build-english.cjs (English) attach to the cards as searchMeanings. They are not shown on
// the card; the search ranks them below every exact meaning of a card (section-configs.js).
//
//   node scripts/build-vocabulary-synonyms.cjs          write the file
//   node scripts/build-vocabulary-synonyms.cjs --check  rebuild and compare with the committed file
//
// Sources, in .content-cache/ (git-ignored):
//   JMdict_e.gz                 English (EDRDG, CC BY-SA 4.0)
//   openthesaurus.txt           German synonym groups (openthesaurus.de, CC BY-SA 4.0 or LGPL)
//   dewiktionary-japanese.json  German words with Japanese translations (German Wiktionary,
//                               CC BY-SA 4.0; scripts/extract-wiktionary-japanese.py)
// JMdict's German glosses are not used: they are WaDoku's, under a licence of their own.
//   curated.json (beside the output) adds words by hand where the sources have none.
//
// Rules, English: the glosses of the JMdict entry the card's review cites (else the one entry with
//   its spelling and reading), current senses only (no archaic, obsolete, rare, vulgar, slang
//   or special-field sense), the first five; no explanations, at most five words.
// Rules, German: (1) words Wiktionary translates with the card's spelling; a kana spelling only
//   for a card headed by it, and with several cards of one spelling only the one whose reading is
//   given; (2) the other words of an OpenThesaurus group that contains two of the card's own
//   meanings, or one that is in no other group. Figurative, crude, dated, dialect and technical
//   words of a group are left out, and words of three and more parts.
// Both: only what the card's own meaning does not already find as an exact match; no phrases
//   (Yojijukugo, Redewendung, Sprichwort) and no particles.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { loadMergedVocabulary } = require('./build-vocab-runtime.cjs');
const { loadJmdictCitations } = require('./build-vocabulary-levels.cjs');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'scripts/vocabulary-synonyms');
const OUT = path.join(DIR, 'synonyms.json');
const CURATED = path.join(DIR, 'curated.json');
const CACHE = path.join(ROOT, '.content-cache');
const SKIPPED_TYPES = new Set(['Yojijukugo', 'Redewendung', 'Sprichwort', 'Partikel']);
const SKIPPED_MISC = new Set(['arch', 'obs', 'rare', 'vulg', 'X', 'dated', 'hist', 'poet']);
const MAX_SENSES = 5, MAX_WORDS = 5, MAX_GERMAN = 12;
// OpenThesaurus labels whose words are no way to look the group's meaning up.
const SKIPPED_LABELS = /\b(fig|derb|vulg|veraltet|veraltend|historisch|fachspr|Jargon|lat|griechisch|franz|ital|engl|scherzhaft|ironisch|ironisierend|Spruch|sprichwörtlich|selten|variabel|floskelhaft|Redensart|verhüllend|regional|schweiz|österr|bayr|süddt|norddeutsch|ruhrdt|berlinerisch|Abkürzung|botanisch|juristisch|negativ|abwertend)\b/;
const KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;

const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const bare = text => String(text || '').replace(/[〜～~]/g, '');
const hiragana = text => text.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const all = (text, re) => Array.from(text.matchAll(re), m => m[1]);
const decode = text => text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const sha256 = data => crypto.createHash('sha256').update(data).digest('hex');

// The browser's own matcher decides what a card already finds (section-configs.js).
function loadMatcher(lang) {
  const c = { console, tr: text => text, NIHONGO_I18N: { lang, locale: lang }, document: { addEventListener() {} } };
  c.window = c;
  vm.runInNewContext(read('section-configs.js'), c, { filename: 'section-configs.js' });
  return { query: c.normalizeQuery, score: (meaning, query) => c.meaningMatchScore(meaning, query, [900, 720, 600]) };
}
const EXACT = 860; // 900 less the largest cost of a later sense (30) and of a bracket (2), above every prefix

function parseJmdict(xml) {
  const entries = [];
  for (const [, body] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    entries.push({
      seq: /<ent_seq>(\d+)</.exec(body)[1],
      k: all(body, /<keb>(.*?)</g),
      r: all(body, /<reb>(.*?)</g),
      senses: all(body, /<sense>([\s\S]*?)<\/sense>/g).map(s => ({
        misc: all(s, /<misc>&(.*?);</g), field: all(s, /<field>&(.*?);</g),
        stagk: all(s, /<stagk>(.*?)</g), stagr: all(s, /<stagr>(.*?)</g),
        // Explanations, literal translations and trade marks are no words to look up.
        glosses: all(s, /<gloss(?: g_type="fig")?>(.*?)</g).map(decode)
      }))
    });
  }
  return entries;
}

function englishSource(items) {
  const file = path.join(CACHE, 'JMdict_e.gz');
  const gz = fs.readFileSync(file), xml = zlib.gunzipSync(gz).toString('utf8');
  const entries = parseJmdict(xml), bySeq = new Map(entries.map(e => [e.seq, e])), byForm = new Map();
  for (const e of entries) for (const f of [...e.k, ...e.r]) {
    if (!byForm.has(f)) byForm.set(f, new Set());
    byForm.get(f).add(e);
  }
  const citations = loadJmdictCitations();
  function entriesOf(item) {
    const reading = hiragana(bare(item.reading)), own = [item.word].concat(item.aliases || []).map(bare);
    const hasReading = e => e.r.some(r => hiragana(r) === reading);
    const cited = citations.get(item.id) || [], selected = cited.filter(c => c.how === 'selected');
    const chosen = (selected.length ? selected : cited).map(c => bySeq.get(c.seq)).filter(e => e && hasReading(e));
    if (chosen.length) return chosen;
    const set = new Set();
    for (const w of own) for (const e of byForm.get(w) || []) if (hasReading(e) && (!KANJI.test(w) || e.k.includes(w))) set.add(e);
    return set.size === 1 ? [...set] : [];
  }
  return {
    source: { name: 'JMdict', publisher: 'Electronic Dictionary Research and Development Group', licence: 'CC BY-SA 4.0',
      url: 'https://www.edrdg.org/jmdict/j_jmdict.html', file: 'JMdict_e.gz',
      created: (/<!-- JMdict created: ([\d-]+) -->/.exec(xml) || [])[1] || null, sha256: sha256(gz) },
    // One list per sense, in JMdict's order.
    senses: item => {
      const own = new Set([item.word].concat(item.aliases || [], item.reading).map(bare));
      return entriesOf(item).flatMap(e => e.senses.filter((s, n) =>
        !s.misc.some(m => SKIPPED_MISC.has(m)) && (n === 0 || !(s.field.length || s.misc.some(m => /sl$/.test(m)))) &&
        (!s.stagk.length || s.stagk.some(t => own.has(t))) && (!s.stagr.length || s.stagr.some(t => own.has(t)))))
        .slice(0, MAX_SENSES).map(s => s.glosses);
    }
  };
}

function germanSource(items, matcher) {
  const thesaurusText = fs.readFileSync(path.join(CACHE, 'openthesaurus.txt'), 'utf8');
  const wiktionaryText = fs.readFileSync(path.join(CACHE, 'dewiktionary-japanese.json'), 'utf8');
  const wiktionary = JSON.parse(wiktionaryText);

  // Wiktionary: Japanese spelling -> [German word, the kana readings given].
  const byForm = new Map();
  const add = (map, key, value) => { if (!map.has(key)) map.set(key, []); map.get(key).push(value); };
  for (const [word, pairs] of wiktionary.words) {
    if (/^-|-$/.test(word)) continue;
    for (const [form, note] of pairs) add(byForm, bare(form), { word, kana: (note.match(/[ぁ-ゖァ-ヺー]+/g) || []).map(hiragana) });
  }
  const readings = new Map();
  for (const item of items) for (const form of new Set([item.word].concat(item.aliases || []).map(bare))) add(readings, form, hiragana(bare(item.reading)));
  function translations(item) {
    const reading = hiragana(bare(item.reading)), found = [];
    for (const form of new Set([item.word].concat(item.aliases || []).map(bare))) {
      const several = new Set(readings.get(form)).size > 1 || readings.get(form).length > 1;
      for (const t of byForm.get(form) || []) {
        if (t.kana.length ? KANJI.test(form) && !t.kana.includes(reading) : several) continue;
        found.push(t.word);
      }
    }
    return found;
  }

  // OpenThesaurus: groups by the bare form of their words.
  const plain = term => matcher.query(term.replace(/\([^)]*\)/g, ' ')).replace(/^(sich|etwas|etw\.|jemanden|jemandem|jdn\.|jdm\.|der|die|das|ein|eine|einen) /, '');
  const groups = thesaurusText.split(/\r?\n/).filter(line => line && line[0] !== '#').map(line => line.split(';').map(term => ({
    text: term.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim(), key: plain(term), skipped: SKIPPED_LABELS.test((term.match(/\([^)]*\)/g) || []).join(' '))
  })).filter(term => term.key && !/\.\.\./.test(term.text)));
  const byWord = new Map();
  groups.forEach((group, n) => { for (const key of new Set(group.map(t => t.key))) add(byWord, key, n); });
  function synonyms(item) {
    const own = new Set(item.meaning.split(/[;,/]/).map(plain).filter(Boolean)), hits = new Map();
    for (const key of own) for (const n of byWord.get(key) || []) add(hits, n, key);
    const found = [];
    for (const [n, keys] of hits) {
      if (keys.length < 2 && byWord.get(keys[0]).length > 1) continue;
      // A noun's group gives nouns, any other card's no nouns: "leicht" is not "Leichtigkeit".
      for (const term of groups[n]) if (!term.skipped && term.key.split(' ').length <= 2 && /^[A-ZÄÖÜ]/.test(term.text) === (item.type === 'Nomen')) found.push(term.text);
    }
    return found;
  }
  return {
    sources: [
      Object.assign({ words: wiktionary.words.length }, wiktionary.source),
      { name: 'OpenThesaurus', licence: 'CC BY-SA 4.0 or LGPL 2.1', url: 'https://www.openthesaurus.de/', file: 'openthesaurus.txt',
        created: (/Automatically generated ([\d-]+)/.exec(thesaurusText) || [])[1] || null, sha256: sha256(thesaurusText) }
    ],
    senses: item => [translations(item), synonyms(item)]
  };
}

// Keeps the glosses that are short, new to the card and not yet listed: one string per list, its
// glosses joined by |. An empty list keeps its place, because the place is the rank: words added by
// hand, then JMdict's senses in order, or Wiktionary before OpenThesaurus (synonymMatchScore).
function select(senses, meaning, matcher, latin, limit = Infinity) {
  const seen = new Set(), out = [];
  let count = 0;
  for (const glosses of senses) {
    const kept = [];
    for (const gloss of glosses) {
      if (/\.\.\./.test(gloss)) continue;
      const text = gloss.replace(/\s+/g, ' ').trim(), core = text.replace(/\s*\([^)]*\)\s*/g, ' ').trim(), query = matcher.query(core);
      if (query.length < 2 || query.split(' ').length > MAX_WORDS || !latin.test(query) || seen.has(query)) continue;
      seen.add(query);
      // A short bracket stays: it finds 面接 "interview (e.g. for a job)" for "job interview", also when
      // the card has the word itself. A long one is prose.
      const bracket = text !== core && text.length <= 45;
      if (matcher.score(meaning, query) >= EXACT && !(bracket && /\((?:e\.g\. )?(?:for|of|in|on|at|from) /.test(text)) || count >= limit) continue;
      count++;
      kept.push((bracket ? text : core).replace(/\|/g, ' '));
    }
    out.push(kept.join('|'));
  }
  while (out.length && !out[out.length - 1]) out.pop();
  return out;
}

function build() {
  for (const file of ['JMdict_e.gz', 'openthesaurus.txt', 'dewiktionary-japanese.json']) {
    if (!fs.existsSync(path.join(CACHE, file))) throw new Error('Missing .content-cache/' + file + ' (see the head of this script).');
  }
  const { items } = loadMergedVocabulary(read);
  const translated = JSON.parse(read('i18n/en/vocab.json'));
  const matcher = { de: loadMatcher('de'), en: loadMatcher('en') };
  const english = englishSource(items), german = germanSource(items, matcher.de);
  const curated = fs.existsSync(CURATED) ? JSON.parse(fs.readFileSync(CURATED, 'utf8')).cards : {};
  const cards = {}, counts = { cards: 0, de: 0, en: 0, curated: 0 };
  const known = new Set(items.map(item => item.id));
  for (const id of Object.keys(curated)) if (!known.has(id)) throw new Error('curated.json: ' + id + ' has no card');
  for (const item of items) {
    const hand = curated[item.id];
    if (hand && hand.word !== item.word) throw new Error('curated.json: ' + item.id + ' names ' + hand.word + ', the card is ' + item.word);
    if (SKIPPED_TYPES.has(item.type) && !hand) continue;
    const skip = SKIPPED_TYPES.has(item.type);
    const de = select([(hand && hand.de) || []].concat(skip ? [] : german.senses(item)), item.meaning, matcher.de, /^[a-zäöüß0-9 '’.&éèà-]+$/, MAX_GERMAN);
    const en = select([(hand && hand.en) || []].concat(skip ? [] : english.senses(item)), (translated[item.id] && translated[item.id].en.meaning) || '', matcher.en, /^[a-z0-9 '’.&éèà,-]+$/);
    if (!de.length && !en.length) continue;
    cards[item.id] = { word: item.word, reading: item.reading, ...(de.length ? { de } : {}), ...(en.length ? { en } : {}) };
    counts.cards++;
    counts.de += de.join('|').split('|').filter(Boolean).length;
    counts.en += en.join('|').split('|').filter(Boolean).length;
    if (hand) counts.curated++;
  }
  return { sources: [english.source].concat(german.sources), counts, cards };
}

// One card per line keeps diffs readable.
function serialize(data) {
  const { cards, ...head } = data;
  const body = Object.keys(cards).map(id => '    ' + JSON.stringify(id) + ': ' + JSON.stringify(cards[id])).join(',\n');
  return JSON.stringify(head, null, 2).slice(0, -2) + ',\n  "cards": {\n' + body + '\n  }\n}\n';
}

function main(args) {
  const data = build(), text = serialize(data);
  if (args.includes('--check')) {
    if ((fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '') !== text) {
      console.error('scripts/vocabulary-synonyms/synonyms.json is stale: run node scripts/build-vocabulary-synonyms.cjs');
      process.exit(1);
    }
    console.log('Vocabulary synonyms are up to date.');
    return;
  }
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(OUT, text);
  console.log('Wrote ' + path.relative(ROOT, OUT) + ': ' + JSON.stringify(data.counts));
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { build, serialize, select };
