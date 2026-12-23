// Other spellings of vocabulary cards, from JMdict (November 2026): the kanji and kana forms
// JMdict lists for the entry a card's review cites, so that 呑む finds 飲む, 判る finds 分かる,
// ネコ in a sentence finds 猫 and 國 finds 国. Writes scripts/vocabulary-spellings/spellings.json,
// which scripts/build-vocab-runtime.cjs attaches to the cards (spellings, searchSpellings).
//
//   node scripts/build-vocabulary-spellings.cjs          write the file
//   node scripts/build-vocabulary-spellings.cjs --check  rebuild and compare with the committed file
//
// Needs .content-cache/JMdict_e.gz (git-ignored; EDRDG, CC BY-SA 4.0). Rules:
//   entry     the JMdict entries the card's latest review cites (build-vocabulary-levels.cjs:
//             loadJmdictCitations) that have the card's reading; without a citation, the one
//             entry with the card's spelling and reading (none when several have it)
//   forms     every kanji form the card's reading may be written with (re_restr), and every
//             kana form the card's spelling allows, other than the card's own reading
//   new only  a form is kept only if the lookup finds nothing for it today (no headword, alias,
//             reading or inflected form of any card): what already works keeps working as before;
//             the katakana fallback of the lookup (ネコ as ねこ) does not count as found; a demonstrative
//             with 言う (そう言う) is left out: in a sentence it is the verb
//   left out phrases (Yojijukugo, Redewendung, Sprichwort), forms with digits or Latin letters
//             except the ones in LATIN_FORMS (FAX for ファックス), which are written in half width
//   shown     forms without a JMdict tag, and old (oK), rare (rK), ateji, gikun and irregular-
//             okurigana (io) forms, appear on the card as "Also written"; search-only (sK, sk),
//             irregular (iK, ik), outdated kana (ok) and rare kana (rk) forms only find the card
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { loadMergedVocabulary } = require('./build-vocab-runtime.cjs');
const { loadJmdictCitations } = require('./build-vocabulary-levels.cjs');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'scripts/vocabulary-spellings/spellings.json');
const JMDICT = path.join(ROOT, '.content-cache/JMdict_e.gz');
const SEARCH_ONLY = new Set(['sK', 'sk', 'iK', 'ik', 'ok', 'rk']);
const PHRASE_TYPES = new Set(['Yojijukugo', 'Redewendung', 'Sprichwort']);
const KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
// Spellings in Latin letters that signs, shops and messages use. Others JMdict lists are left out, because
// in running text they are mostly something else (OUT, VAN, x) or rare (QQ車, 準V).
const LATIN_FORMS = new Set(['FAX', 'PETボトル', 'BBQ', 'NEET', 'UNESCO', 'Gパン', 'OFF']);
// Forms of a cited entry that belong to another of its senses: 榎 and 朴 are the tree, the card is the mushroom.
const OTHER_SENSE = { 'えのき': ['榎', '朴'] };

const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const bare = text => String(text || '').replace(/[〜～~]/g, '');
const hiragana = text => text.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));

function parseJmdict(xml) {
  const all = (text, re) => Array.from(text.matchAll(re), m => m[1]);
  const entries = [];
  for (const [, body] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    entries.push({
      seq: /<ent_seq>(\d+)</.exec(body)[1],
      k: all(body, /<k_ele>([\s\S]*?)<\/k_ele>/g).map(s => ({ text: /<keb>(.*?)</.exec(s)[1], tags: all(s, /<ke_inf>&(.*?);</g) })),
      r: all(body, /<r_ele>([\s\S]*?)<\/r_ele>/g).map(s => ({ text: /<reb>(.*?)</.exec(s)[1], tags: all(s, /<re_inf>&(.*?);</g),
        restr: all(s, /<re_restr>(.*?)</g), noKanji: /<re_nokanji/.test(s) }))
    });
  }
  return entries;
}

// A form is left out when the lookup already finds something for it (the katakana fallback, ネコ read
// as ねこ, does not count: an attested spelling ranks higher), and when it is a demonstrative with 言う
// (そう言う, こう言った): in running text that is nearly always the verb, not a spelling of そういう.
const SAYS = /^(こう|そう|ああ|どう)(言|云)/;
function loadLookup(items) {
  const c = { console }; c.window = c;
  vm.runInNewContext(read('japanese-lookup.js'), c, { filename: 'japanese-lookup.js' });
  return text => SAYS.test(text) || c.NIHONGO_LOOKUP.vocabularyMatches(text, items, { noKatakana: true }).length > 0;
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
    if (!byForm.has(f.text)) byForm.set(f.text, new Set());
    byForm.get(f.text).add(e);
  }
  const { items } = loadMergedVocabulary(read);
  const found = loadLookup(items);
  const citations = loadJmdictCitations();

  const cards = {}, counts = { cards: 0, shown: 0, searchOnly: 0, cited: 0, uncited: 0, noEntry: 0 };
  for (const item of items) {
    if (PHRASE_TYPES.has(item.type)) continue;
    const reading = hiragana(bare(item.reading));
    const own = [bare(item.word)].concat((item.aliases || []).map(bare));
    const hasReading = e => e.r.some(r => hiragana(r.text) === reading);
    let chosen = (citations.get(item.id) || []).map(c => bySeq.get(c.seq)).filter(e => e && hasReading(e));
    if (chosen.length) counts.cited++;
    else {
      const set = new Set();
      for (const w of own) for (const e of byForm.get(w) || []) {
        if (hasReading(e) && (KANJI.test(w) ? e.k.some(k => k.text === w) : true)) set.add(e);
      }
      chosen = set.size === 1 ? [...set] : [];
      if (chosen.length) counts.uncited++;
    }
    if (!chosen.length) { counts.noEntry++; continue; }

    const forms = new Map();
    for (const e of chosen) {
      // Readings that are the card's: a kanji form counts when one of them may be written with it.
      const mine = e.r.filter(r => hiragana(r.text) === reading && !r.noKanji);
      for (const k of e.k) {
        if (mine.some(r => !r.restr.length || r.restr.includes(k.text)) && !forms.has(k.text)) forms.set(k.text, k.tags);
      }
      for (const r of e.r) {
        if (r.text === bare(item.reading) || forms.has(r.text)) continue;
        if (KANJI.test(item.word) && r.restr.length && !r.restr.some(t => own.includes(t))) continue;
        if (KANJI.test(item.word) && r.noKanji && hiragana(r.text) !== reading) continue;
        forms.set(r.text, r.tags);
      }
    }
    const shown = [], search = [];
    for (const [listed, tags] of forms) {
      const latin = LATIN_FORMS.has(listed.normalize('NFKC')), form = latin ? listed.normalize('NFKC') : listed;
      if (own.includes(form) || (OTHER_SENSE[item.word] || []).includes(form) || (!latin && /[0-9０-９A-Za-zＡ-Ｚａ-ｚ]/.test(form)) || found(form)) continue;
      (tags.some(t => SEARCH_ONLY.has(t)) ? search : shown).push(form);
    }
    if (!shown.length && !search.length) continue;
    cards[item.id] = { word: item.word, reading: item.reading, seq: chosen.map(e => e.seq), ...(shown.length ? { shown } : {}), ...(search.length ? { search } : {}) };
    counts.cards++;
    counts.shown += shown.length;
    counts.searchOnly += search.length;
  }
  return {
    source: { name: 'JMdict', publisher: 'Electronic Dictionary Research and Development Group', licence: 'CC BY-SA 4.0',
      url: 'https://www.edrdg.org/jmdict/j_jmdict.html', file: 'JMdict_e.gz', created, sha256: crypto.createHash('sha256').update(gz).digest('hex') },
    counts,
    cards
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
  const text = serialize(build());
  if (args.includes('--check')) {
    const committed = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') : '';
    if (committed !== text) {
      console.error('scripts/vocabulary-spellings/spellings.json is stale: run node scripts/build-vocabulary-spellings.cjs');
      process.exit(1);
    }
    console.log('Vocabulary spellings are up to date.');
    return;
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, text);
  const counts = JSON.parse(text).counts;
  console.log('Wrote ' + path.relative(ROOT, OUT) + ': ' + JSON.stringify(counts));
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { build, serialize };
