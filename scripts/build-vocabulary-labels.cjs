// Grammar labels and antonyms of vocabulary cards (November 2026): whether a verb is transitive,
// what kind of adjective a word is (い, な, の, 連体詞, たる), and the cards JMdict names as its
// antonyms; whether a noun or adverb is also used with する. Writes scripts/vocabulary-labels/labels.json,
// which scripts/build-vocab-runtime.cjs attaches to the cards (transitivity, adjective, suru, antonyms).
//
//   node scripts/build-vocabulary-labels.cjs          write the file
//   node scripts/build-vocabulary-labels.cjs --check  rebuild and compare with the committed file
//
// Needs .content-cache/JMdict_e.gz (git-ignored; EDRDG, CC BY-SA 4.0). Rules:
//   entry         the JMdict entries the card's latest review cites (loadJmdictCitations) that have the
//                 card's reading; without a citation, the one entry with the card's spelling and reading;
//                 for 心配する, 丈夫な, 別の, 凛とした the one entry of the stem with that use (vs,
//                 adj-na, adj-no, adj-t), and only its senses with that part of speech
//   senses        those of the entry that apply to the card's spelling and reading (stagk, stagr), less
//                 archaic, obsolete, rare and obscure ones
//   transitivity  verbs: t when every tagged sense is vt, i when every one is vi; when JMdict has both or
//                 neither, the reviewed decision in scripts/vocabulary-labels/transitivity.json (t, i, ti,
//                 or null: does not apply); a verb pair (vocab-verb-pairs.js) must agree
//   adjective     Adjektiv cards: i (adj-i, adj-ix; the reading ends in い), na (adj-na), pn (adj-pn,
//                 連体詞), taru (adj-t), no (adj-no), in that order; nouns get no label (JMdict tags
//                 many nouns adj-na that are hardly used with な: 大人, 本当, 黄色)
//   suru          a word that is not a verb card but is used with する (vs): its first sense, or any sense
//                 of an adverb (のんびりする), when no card has the する verb (電話 → 電話した, 料理しない)
//   antonyms      JMdict <ant> of those senses, from an entry whose first spelling is the card's own,
//                 that name exactly one other card (its headword, else an alias; the reading when
//                 given; 反対する finds 賛成する before 賛成), in both directions
//   frequencyBand how common the word is by JMdict's priority marks, for the search order among equal
//                 matches: 1 for a mark of the first half of any list (news1, ichi1, spec1, gai1; nf01–
//                 nf24 come with news1), 2 for the second half only (news2, ichi2, spec2, gai2); the
//                 marks of the card's spelling in the entry, of its reading for a word in kana; the
//                 better band when several entries apply; none without a mark. Two bands, not the 48
//                 nf steps: those count newspaper text, where verbs (食べる, 飲む) rank far below nouns
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { loadMergedVocabulary } = require('./build-vocab-runtime.cjs');
const { loadJmdictCitations } = require('./build-vocabulary-levels.cjs');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'scripts/vocabulary-labels/labels.json');
const DECISIONS = path.join(ROOT, 'scripts/vocabulary-labels/transitivity.json');
const JMDICT = path.join(ROOT, '.content-cache/JMdict_e.gz');
const PHRASE_TYPES = new Set(['Yojijukugo', 'Redewendung', 'Sprichwort']);
const DEAD = new Set(['arch', 'obs', 'rare', 'obsc']);
const KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
const STEM_USE = { 'する': /^vs/, 'な': /^adj-na$/, 'の': /^adj-no$/, 'とした': /^adj-t$/, 'たる': /^adj-t$/ };

const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const bare = text => String(text || '').replace(/[〜～~]/g, '');
const hiragana = text => text.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));

function parseJmdict(xml) {
  const all = (text, re) => Array.from(text.matchAll(re), m => m[1]);
  const entries = [];
  for (const [, body] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    let pos = [];
    const pri = re => Array.from(body.matchAll(re), m => all(m[1], /<[kr]e_pri>(.*?)</g));
    entries.push({
      seq: /<ent_seq>(\d+)</.exec(body)[1],
      k: all(body, /<keb>(.*?)</g),
      r: all(body, /<reb>(.*?)</g),
      kpri: pri(/<k_ele>([\s\S]*?)<\/k_ele>/g),
      rpri: pri(/<r_ele>([\s\S]*?)<\/r_ele>/g),
      senses: all(body, /<sense>([\s\S]*?)<\/sense>/g).map(s => {
        // A sense without <pos> keeps the previous sense's.
        const own = all(s, /<pos>&(.*?);</g);
        if (own.length) pos = own;
        return { pos, misc: all(s, /<misc>&(.*?);</g), ant: all(s, /<ant>(.*?)</g), stagk: all(s, /<stagk>(.*?)</g), stagr: all(s, /<stagr>(.*?)</g) };
      })
    });
  }
  return entries;
}

// The frequency band of one spelling's priority marks (see the header), or null.
function frequencyBand(marks) {
  if (!marks || !marks.length) return null;
  if (marks.some(m => /^(news|ichi|spec|gai)1$/.test(m))) return 1;
  return marks.some(m => /^(news|ichi|spec|gai)2$/.test(m)) ? 2 : null;
}

function loadDecisions() {
  return fs.existsSync(DECISIONS) ? JSON.parse(fs.readFileSync(DECISIONS, 'utf8')).cards || {} : {};
}

function loadPairs() {
  const c = { window: {} };
  vm.runInNewContext(read('vocab-verb-pairs.js'), c);
  return c.window.VOCAB_VERB_PAIRS;
}

function build() {
  if (!fs.existsSync(JMDICT)) throw new Error('Missing ' + path.relative(ROOT, JMDICT) + ' (JMdict_e.gz from EDRDG).');
  const gz = fs.readFileSync(JMDICT);
  const xml = zlib.gunzipSync(gz).toString('utf8');
  const created = (/<!-- JMdict created: ([\d-]+) -->/.exec(xml) || [])[1] || null;
  const entries = parseJmdict(xml);
  const bySeq = new Map(entries.map(e => [e.seq, e]));
  const byForm = new Map();
  for (const e of entries) for (const f of [...e.k, ...e.r]) {
    if (!byForm.has(f)) byForm.set(f, new Set());
    byForm.get(f).add(e);
  }
  const { items } = loadMergedVocabulary(read);
  const citations = loadJmdictCitations();
  const decisions = loadDecisions();
  const problems = [];

  // The senses of each card (see the header).
  const senses = new Map(), heads = new Map(), frequency = new Map();
  for (const item of items) {
    if (PHRASE_TYPES.has(item.type)) continue;
    const reading = hiragana(bare(item.reading));
    const own = [bare(item.word)].concat((item.aliases || []).map(bare));
    const hasReading = (e, r) => e.r.some(x => hiragana(x) === r);
    const unique = (forms, r, use) => {
      const set = new Set();
      for (const w of forms) for (const e of byForm.get(w) || []) {
        if (hasReading(e, r) && (KANJI.test(w) ? e.k.includes(w) : true) && (!use || e.senses.some(s => s.pos.some(p => use.test(p))))) set.add(e);
      }
      return set.size === 1 ? [...set] : [];
    };
    let chosen = (citations.get(item.id) || []).map(c => bySeq.get(c.seq)).filter(e => e && hasReading(e, reading));
    let forms = own, r = reading, use = null, suffix = '';
    if (!chosen.length) chosen = unique(own, reading, null);
    if (!chosen.length) {
      const m = /^(.+?)(する|な|の|とした|たる)$/.exec(bare(item.word));
      if (m && reading.endsWith(m[2])) {
        forms = [m[1]]; r = reading.slice(0, -m[2].length); use = STEM_USE[m[2]]; suffix = m[2];
        chosen = unique(forms, r, use);
      }
    }
    const list = chosen.flatMap(e => e.senses.filter(s => !s.misc.some(m => DEAD.has(m)) &&
      (!use || s.pos.some(p => use.test(p))) &&
      (!s.stagk.length || s.stagk.some(t => forms.includes(t))) && (!s.stagr.length || s.stagr.some(t => hiragana(t) === r))));
    if (list.length) senses.set(item.id, list);
    const spelling = e => forms.map(w => e.k.indexOf(w)).find(i => i >= 0);
    const band = chosen.map(e => frequencyBand(KANJI.test(forms[0]) ? e.kpri[spelling(e)] : e.rpri[e.r.findIndex(x => hiragana(x) === r)]))
      .filter(Boolean).sort((a, b) => a - b)[0];
    if (band) frequency.set(item.id, band);
    // Antonyms come only from an entry whose first spelling is the card's own: 揚がる shares the
    // entry of 上がる, whose antonym 下がる is not 揚がる's.
    const main = chosen.filter(e => (e.k.length ? e.k[0] : e.r[0]) === forms[0]);
    heads.set(item.id, { suffix, senses: list.filter(s => main.some(e => e.senses.includes(s))) });
  }

  const cards = {};
  const entry = item => cards[item.id] || (cards[item.id] = { word: item.word, reading: item.reading });
  const counts = { transitive: 0, intransitive: 0, both: 0, decided: 0, undecided: 0, adjectiveI: 0, adjectiveNa: 0, adjectiveOther: 0, suru: 0, antonymCards: 0, frequencyBand: 0 };
  const byId = new Map(items.map(item => [item.id, item]));
  const suruCards = new Set(items.flatMap(item => [item.word].concat(item.aliases || []).map(bare)));

  for (const item of items) {
    const list = senses.get(item.id);
    if (item.type === 'Verb') {
      const decided = decisions[item.id];
      let value;
      if (decided && decided.word === item.word) { value = decided.value; counts.decided++; }
      else {
        if (decided) problems.push('transitivity.json: ' + item.id + ' names ' + decided.word + ', the card is ' + item.word);
        const t = (list || []).some(s => s.pos.includes('vt')), i = (list || []).some(s => s.pos.includes('vi'));
        value = t && !i ? 't' : i && !t ? 'i' : undefined;
        if (value === undefined) counts.undecided++;
      }
      if (value) {
        entry(item).transitivity = value;
        counts[{ t: 'transitive', i: 'intransitive', ti: 'both' }[value]]++;
      }
    }
    if (list && item.type === 'Adjektiv') {
      const pos = new Set(list.flatMap(s => s.pos));
      const i = (pos.has('adj-i') || pos.has('adj-ix')) && /い$/.test(bare(item.reading));
      const value = i ? 'i' : pos.has('adj-na') ? 'na' : pos.has('adj-pn') ? 'pn' : pos.has('adj-t') ? 'taru' : pos.has('adj-no') ? 'no' : null;
      if (value) { entry(item).adjective = value; counts[value === 'i' ? 'adjectiveI' : value === 'na' ? 'adjectiveNa' : 'adjectiveOther']++; }
    }
    // する: the word is also a verb with する (電話する, のんびりする) and has no card of its own for it.
    if (list && item.type !== 'Verb' && !suruCards.has(bare(item.word) + 'する')) {
      const suru = s => s.pos.some(p => /^vs/.test(p));
      if (suru(list[0]) || (item.type === 'Adverb' && list.some(suru))) { entry(item).suru = true; counts.suru++; }
    }
  }
  for (const item of items) if (frequency.has(item.id)) { entry(item).frequencyBand = frequency.get(item.id); counts.frequencyBand++; }
  for (const id of Object.keys(decisions)) if (!byId.has(id)) problems.push('transitivity.json lists ' + id + ', which is not live');

  // Antonyms, in both directions. The antonym is the card with that headword, the same kind first
  // (反対する → 賛成する before 賛成), else the one card that lists it as an alias.
  const byHead = new Map(), byAlias = new Map();
  const add = (map, key, item) => { if (!map.has(key)) map.set(key, []); if (!map.get(key).includes(item)) map.get(key).push(item); };
  for (const item of items) {
    if (PHRASE_TYPES.has(item.type)) continue;
    add(byHead, bare(item.word), item);
    for (const w of item.aliases || []) add(byAlias, bare(w), item);
  }
  const antonyms = new Map();
  const link = (a, b) => { if (!antonyms.has(a.id)) antonyms.set(a.id, new Set()); antonyms.get(a.id).add(b.id); };
  for (const item of items) {
    const { suffix, senses: list } = heads.get(item.id) || { suffix: '', senses: [] };
    for (const s of list) for (const ref of s.ant) {
      const [form, second] = ref.split('・');
      const reading = second && !/^\d+$/.test(second) ? hiragana(second) : null;
      const fits = (c, tail) => c !== item && (!reading || hiragana(bare(c.reading)) === reading + tail);
      const tries = [suffix ? (byHead.get(form + suffix) || []).filter(c => fits(c, suffix)) : [],
        (byHead.get(form) || []).filter(c => fits(c, '')), (byAlias.get(form) || []).filter(c => fits(c, ''))];
      const hits = tries.find(list => list.length) || [];
      if (hits.length !== 1) continue;
      link(item, hits[0]);
      link(hits[0], item);
    }
  }
  const LEVEL = { N5: 0, N4: 1, N3: 2, N2: 3, N1: 4 };
  for (const [id, set] of antonyms) {
    entry(byId.get(id)).antonyms = [...set].sort((a, b) => LEVEL[byId.get(a).level] - LEVEL[byId.get(b).level] || a.localeCompare(b, 'en', { numeric: true }));
    counts.antonymCards++;
  }

  // A verb pair must agree with the labels.
  for (const [tw, tr, iw, ir] of loadPairs()) {
    const find = (w, r) => items.find(item => item.type === 'Verb' && item.reading === r && (item.word === w || (item.aliases || []).includes(w)));
    const t = find(tw, tr), i = find(iw, ir);
    if (t && cards[t.id] && cards[t.id].transitivity === 'i') problems.push('verb pair ' + tw + '/' + iw + ': ' + tw + ' is labelled intransitive');
    if (i && cards[i.id] && cards[i.id].transitivity === 't') problems.push('verb pair ' + tw + '/' + iw + ': ' + iw + ' is labelled transitive');
  }

  const ordered = {};
  for (const item of items) if (cards[item.id]) ordered[item.id] = cards[item.id];
  return {
    data: {
      source: { name: 'JMdict', publisher: 'Electronic Dictionary Research and Development Group', licence: 'CC BY-SA 4.0',
        url: 'https://www.edrdg.org/jmdict/j_jmdict.html', file: 'JMdict_e.gz', created, sha256: crypto.createHash('sha256').update(gz).digest('hex'),
        decisions: path.relative(ROOT, DECISIONS).replace(/\\/g, '/') },
      counts,
      cards: ordered
    },
    problems
  };
}

// One card per line keeps diffs readable.
function serialize(data) {
  const { cards, ...head } = data;
  const body = Object.keys(cards).map(id => '    ' + JSON.stringify(id) + ': ' + JSON.stringify(cards[id])).join(',\n');
  const top = JSON.stringify(head, null, 2);
  return top.slice(0, -2) + ',\n  "cards": {\n' + body + '\n  }\n}\n';
}

function main(args) {
  const { data, problems } = build();
  if (problems.length) {
    console.error(problems.length + ' problems:\n' + problems.slice(0, 40).join('\n'));
    process.exit(1);
  }
  const text = serialize(data);
  if (args.includes('--check')) {
    const committed = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
    if (committed !== text) {
      console.error('scripts/vocabulary-labels/labels.json is stale: run node scripts/build-vocabulary-labels.cjs');
      process.exit(1);
    }
    console.log('Vocabulary labels are up to date.');
    return;
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, text);
  console.log('Wrote ' + path.relative(ROOT, OUT) + ': ' + JSON.stringify(data.counts));
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { build, serialize };
