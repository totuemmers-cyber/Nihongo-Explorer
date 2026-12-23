/* Lookup of Japanese text as it is written in the wild: inflected forms and whole sentences.
   - deinflect(text): rule-based reduction of an inflected form to dictionary-form candidates
     (食べられなかった → 食べる: potential or passive · negative · past). Each rule replaces an
     ending; a candidate counts only when a vocabulary entry of the right kind (ichidan, godan,
     する, 来る, い-adjective, な-adjective, other) carries that form.
   - inflection(item, query, items): the vocabulary search's view of the same (search ranking);
     romaji is read as kana first (tabemasu → たべます → 食べる).
   - segment(text, sources): splits a pasted sentence into vocabulary words, particles and
     auxiliaries (linked to their grammar points) and single kanji, as the cheapest reading.
     What the dictionary does not have is marked, not guessed: unknown words (推し, やばい,
     マジ) and probable names before an honorific (田中さん).
     A word in Latin letters is one when it has a card (ATM, Wi-Fi); other Latin text stays text.
     Of words that sound the same, the one that fits the text around it comes first: 汗をかいた is
     掻く, 手紙をかいた 書く (sameSound, with same-sound-data.js).
   - grammarIn(text, tokens, grammar): the grammar patterns a split sentence uses
     (しなければならない → ～なければならない).
   - romanize(kana) and romajiToKana(romaji): for search aliases and romaji input.
   - Other spellings from JMdict (呑む → 飲む, 國 → 国) and katakana for kana or kanji words
     (ネコ → 猫) find their card; numbers with their counter (三本 さんぼん, 九時半 くじはん) are one
     part of a sentence: parseNumber, numberReading, kanjiNumber, counterReading.
   - A noun or adverb used with する (the card's suru label) inflects as the word ＋する (電話した);
     らしい and っぽい make an adjective (春らしい); the plain copula だ, しか and けれど link to
     their nearest grammar point; a headword goes before an alias (彼 is かれ, not あれ).
   The vocabulary list (VOCAB_RUNTIME items) is enough; the details file is not needed. */
(function () {
  'use strict';

  // --- Reasons: what a rule undid, in German (translated through tr) or as a Japanese pattern ---
  var REASONS = {
    past: 'Vergangenheit',
    negative: 'Verneinung',
    polite: 'Höflich',
    te: 'て-Form',
    potential: 'Potenzial',
    passive: 'Passiv',
    potentialPassive: 'Potenzial oder Passiv',
    causative: 'Kausativ',
    causativePassive: 'Kausativ-Passiv',
    conditionalBa: 'Konditional (ば)',
    conditionalTara: 'Konditional (たら)',
    volitional: 'Volitional',
    imperative: 'Imperativ',
    prohibitive: 'Verbot',
    adverb: 'Adverb (く)',
    noun: 'Substantiv (さ)'
  };
  function reasonLabel(key) {
    if (!Object.prototype.hasOwnProperty.call(REASONS, key)) return key;
    return typeof window.tr === 'function' ? window.tr(REASONS[key]) : REASONS[key];
  }
  function describe(reasons) { return (reasons || []).map(reasonLabel).join(' · '); }

  // --- Rules ---
  // A form's type says how it can be reduced further. Dictionary kinds: v1 (ichidan), v5
  // (godan), vk (来る), vs (する), adj-i, na (な-adjective), noun, plain (any non-verb).
  // Intermediate types: te (て/で form), ta (past before ら/り), stem (連用形), neg (未然形).
  // 'raw' is the text as typed. Reasons are listed from the dictionary form outwards.
  var RULES = [];
  function rule(from, to, inTypes, outTypes, reasons, silentFor) {
    RULES.push({ from: from, to: to, inTypes: inTypes.split(' '), outTypes: outTypes.split(' '),
      reasons: reasons ? reasons.split(' ') : [], silentFor: silentFor || null });
  }
  var VERB_KINDS = 'v1 v5 vk vs vz';

  // Godan rows: dictionary ending, a-, i-, e-, o-row, て-form, past.
  var GODAN = [
    ['う', 'わ', 'い', 'え', 'お', 'って', 'った'],
    ['く', 'か', 'き', 'け', 'こ', 'いて', 'いた'],
    ['ぐ', 'が', 'ぎ', 'げ', 'ご', 'いで', 'いだ'],
    ['す', 'さ', 'し', 'せ', 'そ', 'して', 'した'],
    ['つ', 'た', 'ち', 'て', 'と', 'って', 'った'],
    ['ぬ', 'な', 'に', 'ね', 'の', 'んで', 'んだ'],
    ['ぶ', 'ば', 'び', 'べ', 'ぼ', 'んで', 'んだ'],
    ['む', 'ま', 'み', 'め', 'も', 'んで', 'んだ'],
    ['る', 'ら', 'り', 'れ', 'ろ', 'って', 'った']
  ];

  // て-form and past share their shapes; ta is the past before たら and たり, whose own rule
  // already names the form, so the past rule stays silent for it.
  [['te', 5, 'て', 'で', 'te', 'くて'], ['ta', 6, 'た', 'だ', 'past', 'かった']].forEach(function (f) {
    var type = f[0], column = f[1], plainEnd = f[2], reason = f[4], inTypes = 'raw ' + type;
    var seen = {};
    GODAN.forEach(function (row) {
      var key = row[column] + '>' + row[0];
      if (seen[key]) return;
      seen[key] = true;
      rule(row[column], row[0], inTypes, 'v5', reason, type);
    });
    rule(plainEnd, 'る', inTypes, 'v1', reason, type);
    rule('行っ' + plainEnd, '行く', inTypes, 'v5', reason, type);
    rule('いっ' + plainEnd, 'いく', inTypes, 'v5', reason, type);
    rule('し' + plainEnd, 'する', inTypes, 'vs', reason, type);
    rule('き' + plainEnd, 'くる', inTypes, 'vk', reason, type);
    rule(f[5], 'い', inTypes, 'adj-i', reason, type);
  });
  rule('たら', 'た', 'raw', 'ta', 'conditionalTara');
  rule('だら', 'だ', 'raw', 'ta', 'conditionalTara');
  rule('たり', 'た', 'raw', 'ta', '～たり');
  rule('だり', 'だ', 'raw', 'ta', '～たり');

  // Polite forms leave the stem.
  rule('ます', '', 'raw', 'stem', 'polite');
  rule('ました', '', 'raw', 'stem', 'polite past');
  rule('ません', '', 'raw', 'stem', 'polite negative');
  rule('ませんでした', '', 'raw', 'stem', 'polite negative past');
  rule('ましょう', '', 'raw', 'stem', 'polite volitional');
  rule('まして', '', 'raw', 'stem', 'polite te');
  rule('ませ', '', 'raw', 'stem', 'polite imperative');
  // Auxiliaries on the stem.
  rule('たい', '', 'raw adj-i', 'stem', '～たい');
  rule('たがる', '', 'raw v5', 'stem', '～たがる');
  rule('ながら', '', 'raw', 'stem', '～ながら');
  rule('そう', '', 'raw na', 'stem', '～そう');
  rule('すぎる', '', 'raw v1', 'stem', '～すぎる');
  rule('やすい', '', 'raw adj-i', 'stem', '～やすい');
  rule('にくい', '', 'raw adj-i', 'stem', '～にくい');
  rule('なさい', '', 'raw', 'stem', '～なさい');
  rule('方', '', 'raw', 'stem', '～方');
  rule('かた', '', 'raw', 'stem', '～方');
  // Stem → dictionary form. A bare stem is a form too: 食べ、… or 取りに行く.
  rule('', 'る', 'raw stem', 'v1');
  GODAN.forEach(function (row) { rule(row[2], row[0], 'raw stem', 'v5'); });
  rule('し', 'する', 'raw stem', 'vs');
  rule('き', 'くる', 'raw stem', 'vk');
  // Honorific verbs: なさいます, いらっしゃいます, くださいます, ございます.
  rule('さい', 'さる', 'raw stem', 'v5');
  rule('ゃい', 'ゃる', 'raw stem', 'v5');
  rule('ざい', 'ざる', 'raw stem', 'v5');
  rule('仰い', '仰る', 'raw stem', 'v5');
  // ずる verbs conjugate through their じる form: 演じます → 演じる → 演ずる.
  rule('じる', 'ずる', 'raw v1', 'vz');
  rule('ずれば', 'ずる', 'raw', 'vz', 'conditionalBa');

  // Negative forms leave the 未然形.
  rule('ない', '', 'raw adj-i', 'neg', 'negative');
  rule('ず', '', 'raw', 'neg', '～ず');
  rule('ずに', '', 'raw', 'neg', '～ずに');
  rule('ないで', '', 'raw', 'neg', '～ないで');
  rule('なきゃ', '', 'raw', 'neg', '～なきゃ');
  rule('なくちゃ', '', 'raw', 'neg', '～なくちゃ');
  rule('ぬ', '', 'raw', 'neg', 'negative');
  rule('らん', 'ら', 'raw', 'neg', 'negative');
  rule('かん', 'か', 'raw', 'neg', 'negative');
  rule('', 'る', 'neg', 'v1');
  GODAN.forEach(function (row) { rule(row[1], row[0], 'neg', 'v5'); });
  rule('し', 'する', 'neg', 'vs');
  rule('せ', 'する', 'neg', 'vs');
  rule('こ', 'くる', 'neg', 'vk');

  // Potential, passive and causative forms are ichidan verbs themselves (in: raw or v1).
  GODAN.forEach(function (row) {
    rule(row[3] + 'る', row[0], 'raw v1', 'v5', 'potential');
    rule(row[1] + 'れる', row[0], 'raw v1', 'v5', 'passive');
    rule(row[1] + 'せる', row[0], 'raw v1', 'v5', 'causative');
    rule(row[1] + 'せられる', row[0], 'raw v1', 'v5', 'causativePassive');
    if (row[0] !== 'す') rule(row[1] + 'される', row[0], 'raw v1', 'v5', 'causativePassive');
    rule(row[3] + 'ば', row[0], 'raw', 'v5', 'conditionalBa');
    rule(row[3], row[0], 'raw', 'v5', 'imperative');
    rule(row[4] + 'う', row[0], 'raw', 'v5', 'volitional');
  });
  rule('られる', 'る', 'raw v1', 'v1', 'potentialPassive');
  rule('れる', 'る', 'raw v1', 'v1', 'potential');
  rule('させる', 'る', 'raw v1', 'v1', 'causative');
  rule('させられる', 'る', 'raw v1', 'v1', 'causativePassive');
  rule('れば', 'る', 'raw', 'v1', 'conditionalBa');
  rule('よう', 'る', 'raw', 'v1', 'volitional');
  rule('ろ', 'る', 'raw', 'v1', 'imperative');
  rule('よ', 'る', 'raw', 'v1', 'imperative');
  rule('できる', 'する', 'raw v1', 'vs', 'potential');
  rule('される', 'する', 'raw v1', 'vs', 'passive');
  rule('させる', 'する', 'raw v1', 'vs', 'causative');
  rule('させられる', 'する', 'raw v1', 'vs', 'causativePassive');
  rule('すれば', 'する', 'raw', 'vs', 'conditionalBa');
  rule('しよう', 'する', 'raw', 'vs', 'volitional');
  rule('しろ', 'する', 'raw', 'vs', 'imperative');
  rule('せよ', 'する', 'raw', 'vs', 'imperative');
  rule('こられる', 'くる', 'raw v1', 'vk', 'potentialPassive');
  rule('これる', 'くる', 'raw v1', 'vk', 'potential');
  rule('こさせる', 'くる', 'raw v1', 'vk', 'causative');
  rule('くれば', 'くる', 'raw', 'vk', 'conditionalBa');
  rule('こよう', 'くる', 'raw', 'vk', 'volitional');
  rule('こい', 'くる', 'raw', 'vk', 'imperative');
  rule('な', '', 'raw', VERB_KINDS, 'prohibitive');

  // Auxiliaries after the て-form. Contractions: てる, とく, ちゃう.
  [['いる', 'v1', '～ている'], ['ある', 'v5', '～てある'], ['おく', 'v5', '～ておく'], ['おる', 'v5', '～ておる'], ['しまう', 'v5', '～てしまう'],
    ['みる', 'v1', '～てみる'], ['いく', 'v5', '～ていく'], ['行く', 'v5', '～ていく'], ['くる', 'vk', '～てくる'],
    ['来る', 'v1', '～てくる'], ['あげる', 'v1', '～てあげる'], ['くれる', 'v1', '～てくれる'], ['もらう', 'v5', '～てもらう'],
    ['いただく', 'v5', '～ていただく'], ['ほしい', 'adj-i', '～てほしい'], ['ください', '', '～てください'],
    ['下さい', '', '～てください'], ['も', '', '～ても'], ['から', '', '～てから'], ['は', '', '～ては']
  ].forEach(function (aux) { rule(aux[0], '', ('raw ' + aux[1]).trim(), 'te', aux[2]); });
  rule('てる', 'て', 'raw v1', 'te', '～ている');
  rule('でる', 'で', 'raw v1', 'te', '～ている');
  rule('とく', 'て', 'raw v5', 'te', '～ておく');
  rule('どく', 'で', 'raw v5', 'te', '～ておく');
  rule('ちゃう', 'て', 'raw v5', 'te', '～ちゃう');
  rule('じゃう', 'で', 'raw v5', 'te', '～ちゃう');

  // い-adjectives (their て-form and past come from the table above).
  rule('くない', 'い', 'raw adj-i', 'adj-i', 'negative');
  rule('くありません', 'い', 'raw', 'adj-i', 'polite negative');
  rule('くありませんでした', 'い', 'raw', 'adj-i', 'polite negative past');
  rule('ければ', 'い', 'raw', 'adj-i', 'conditionalBa');
  rule('く', 'い', 'raw', 'adj-i', 'adverb');
  rule('さ', 'い', 'raw', 'adj-i', 'noun');
  rule('そう', 'い', 'raw na', 'adj-i', '～そう');
  rule('すぎる', 'い', 'raw v1', 'adj-i', '～すぎる');
  rule('くなる', 'い', 'raw v5', 'adj-i', '～くなる');
  rule('くする', 'い', 'raw vs', 'adj-i', '～くする');
  rule('がる', 'い', 'raw v5', 'adj-i', '～がる');

  // Copula and particles after な-adjectives and nouns. Single kana only for な-adjectives:
  // さかな is not 坂 + な.
  rule('な', '', 'raw', 'na', '＋な');
  rule('に', '', 'raw', 'na', '＋に');
  rule('で', '', 'raw', 'na', '＋で');
  rule('だ', '', 'raw', 'na', '＋だ');
  rule('です', '', 'raw', 'plain na adj-i', '＋です');
  rule('でした', '', 'raw', 'plain na', '＋でした');
  rule('だった', '', 'raw', 'plain na', '＋だった');
  rule('じゃない', '', 'raw adj-i', 'plain na', '＋じゃない');
  rule('ではない', '', 'raw adj-i', 'plain na', '＋ではない');
  rule('じゃありません', '', 'raw', 'plain na', '＋じゃありません');
  rule('ではありません', '', 'raw', 'plain na', '＋ではありません');
  rule('でしょう', '', 'raw', 'plain na adj-i ' + VERB_KINDS, '＋でしょう');
  rule('だろう', '', 'raw', 'plain na adj-i ' + VERB_KINDS, '＋だろう');
  rule('んです', '', 'raw', 'adj-i ' + VERB_KINDS, '＋んです');
  rule('のです', '', 'raw', 'adj-i ' + VERB_KINDS, '＋のです');
  // After a noun or な-adjective with な: 友達なんです.
  ['なんです', 'なのです', 'なんだ', 'なのだ'].forEach(function (end) { rule(end, '', 'raw', 'noun na', '＋' + end); });
  rule('かったです', 'い', 'raw', 'adj-i', 'past ＋です');
  rule('なら', '', 'raw', 'plain na adj-i ' + VERB_KINDS, '～なら');
  rule('べき', '', 'raw na plain', VERB_KINDS, '～べき');
  // らしい and っぽい make an い-adjective: 春らしい, 子供っぽい, 行くらしい, 行ったらしい ("apparently");
  // raw: the form before らしい reduces further (密告したらしく → 密告した → 密告する).
  rule('らしい', '', 'raw adj-i', 'raw plain na adj-i ' + VERB_KINDS, '～らしい');
  rule('っぽい', '', 'raw adj-i', 'plain na', '～っぽい');

  // Rules by the last character of their ending; rules with an empty ending apply to any form.
  var BY_LAST = {}, EMPTY = [];
  RULES.forEach(function (r) {
    if (!r.from) { EMPTY.push(r); return; }
    var last = r.from.charAt(r.from.length - 1);
    (BY_LAST[last] = BY_LAST[last] || []).push(r);
  });
  var FINAL = { v1: 1, v5: 1, vk: 1, vs: 1, vz: 1, 'adj-i': 1, na: 1, noun: 1, plain: 1 };
  var MAX_STEPS = 7, MAX_FORMS = 400;

  // All reductions of text: [{ term, type, reasons }], the text itself excluded.
  function deinflect(text) {
    text = String(text || '');
    var results = [{ term: text, type: 'raw', reasons: [] }];
    var seen = Object.create(null);
    for (var i = 0; i < results.length && results.length < MAX_FORMS; i++) {
      var source = results[i];
      if (source.reasons.length >= MAX_STEPS || !source.term) continue;
      var last = source.term.charAt(source.term.length - 1);
      var candidates = (BY_LAST[last] || []).concat(EMPTY);
      for (var j = 0; j < candidates.length; j++) {
        var r = candidates[j];
        if (r.inTypes.indexOf(source.type) === -1) continue;
        var term = source.term;
        if (r.from && term.slice(-r.from.length) !== r.from) continue;
        var next = term.slice(0, term.length - r.from.length) + r.to;
        if (!next) continue;
        var reasons = r.silentFor === source.type ? source.reasons : r.reasons.concat(source.reasons);
        for (var k = 0; k < r.outTypes.length; k++) {
          var key = next + '|' + r.outTypes[k];
          if (seen[key]) continue;
          seen[key] = true;
          results.push({ term: next, type: r.outTypes[k], reasons: reasons });
        }
      }
    }
    return results.slice(1);
  }

  // --- Vocabulary index ---
  var GROUP_KIND = { godan: 'v5', ichidan: 'v1', suru: 'vs', kuru: 'vk', aru: 'v5', zuru: 'vz' };
  var JAPANESE = /[぀-ヺー-ヿ㐀-䶿一-鿿豈-﫿々〆ヵヶー]/;
  var KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
  var KANA_ONLY = /^[぀-ヿー]+$/;
  var KATAKANA = /[ァ-ヺー-ヿ]/;
  var U_ROW = 'うくぐすつぬぶむる';
  function hasJapanese(text) { return JAPANESE.test(String(text || '')); }

  // Dictionary kinds of an entry: its conjugation group, or inferred from the ending for
  // expressions without one (気に入る). Every non-verb is also 'plain'.
  function kindsOf(item) {
    var kinds = {};
    var group = item.verbGroup || (item.conjugation && item.conjugation.verbGroup);
    var word = String(item.word || ''), reading = String(item.reading || '');
    if (group && GROUP_KIND[group]) kinds[GROUP_KIND[group]] = 1;
    // 来る in kanji writes 来ない, 来ます, 来た like an ichidan verb.
    if (group === 'kuru' && /来る$/.test(word)) kinds.v1 = 1;
    if (!group && (item.type === 'Verb' || /^(Ausdruck|Redewendung|Sprichwort)$/.test(item.type))) {
      if (/する$/.test(reading)) kinds.vs = 1;
      else if (/(来る|くる)$/.test(word) && /くる$/.test(reading)) kinds.vk = 1;
      else if (/る$/.test(reading)) { kinds.v1 = 1; kinds.v5 = 1; }
      else if (U_ROW.indexOf(reading.slice(-1)) !== -1) kinds.v5 = 1;
    }
    if (item.type !== 'Verb') kinds.plain = 1;
    if (item.type === 'Nomen') kinds.noun = 1;
    // A noun or adverb used with する (scripts/build-vocabulary-labels.cjs, or the group suru: 不足)
    // inflects only as the word ＋する (電話した, のんびりして), never on its own: 失礼な is not
    // the prohibitive of 失礼する.
    if (item.type !== 'Verb' && !/する$/.test(word) && (item.suru || kinds.vs)) { delete kinds.vs; kinds.suru = 1; }
    // An adjective inflects like an い-adjective by its label (scripts/build-vocabulary-labels.cjs):
    // きれい and 嫌い are な-adjectives; without a label, by the ending.
    if (item.type === 'Adjektiv') {
      kinds.na = 1;
      if (item.adjective ? item.adjective === 'i' : /い$/.test(reading) && /い$/.test(word)) kinds['adj-i'] = 1;
    }
    return kinds;
  }

  function bareWord(word) { return String(word || '').replace(/[〜～~]/g, ''); }

  // Other spellings from JMdict (spellings shown on the card, searchSpellings only searched;
  // scripts/build-vocabulary-spellings.cjs) find their card like an alias, ranked after it. Spellings
  // in hiragana are other readings (あったかい for 暖かい) and rank like a reading.
  var HIRAGANA_ONLY = /^[ぁ-ゖー]+$/;
  function spellingsOf(item) {
    return (item.spellings || []).concat(item.searchSpellings || []);
  }

  var indexCache = null;
  function vocabularyIndex(items) {
    if (indexCache && indexCache.items === items) return indexCache;
    var byWord = new Map(), byReading = new Map(), kinds = new Map(), order = new Map();
    var bySpelling = new Map(), byKanaSpelling = new Map(), bySuru = new Map(), bySuruReading = new Map(), stems = new Map();
    function add(map, key, item) {
      if (!key) return;
      var list = map.get(key);
      if (!list) map.set(key, list = []);
      if (list.indexOf(item) === -1) list.push(item);
    }
    (items || []).forEach(function (item, index) {
      order.set(item, index);
      var k = kindsOf(item);
      kinds.set(item, k);
      var words = [item.word].concat(item.aliases || []);
      words.forEach(function (w) {
        add(byWord, w, item);
        // Prefixes and suffixes (〜円, お〜) also match without their tilde.
        if (/[〜～~]/.test(w)) add(byWord, bareWord(w), item);
      });
      add(byReading, bareWord(item.reading), item);
      // A な-adjective stored with its な (過小な) is also its stem: 過小に, 過小だ.
      if (k.na && item.adjective !== 'pn' && /[^な]な$/.test(bareWord(item.word)) && /な$/.test(item.reading)) {
        add(byWord, bareWord(item.word).slice(0, -1), item);
        add(byReading, bareWord(item.reading).slice(0, -1), item);
        stems.set(item, { kind: 'na', word: bareWord(item.word).slice(0, -1), reading: bareWord(item.reading).slice(0, -1) });
      }
      // A する verb (称賛する) is also its noun (称賛に値する), after a card of the noun itself.
      if (item.type === 'Verb' && /^[^ぁ-ゖ]{2,}する$/.test(bareWord(item.word)) && /する$/.test(item.reading)) {
        add(byWord, bareWord(item.word).slice(0, -2), item);
        add(byReading, bareWord(item.reading).slice(0, -2), item);
        stems.set(item, { kind: 'suru', word: bareWord(item.word).slice(0, -2), reading: bareWord(item.reading).slice(0, -2) });
      }
      var spellings = spellingsOf(item);
      spellings.forEach(function (s) { add(HIRAGANA_ONLY.test(s) ? byKanaSpelling : bySpelling, s, item); });
      // Nouns and adverbs used with する (不足, 電話, のんびり) also carry their verb: 不足する. It is
      // found as the word ＋する, after a card of the verb itself. A card typed Verb without する
      // in its headword (進行, group suru) is that verb: 進行する is the card.
      if (k.suru) {
        words.concat(spellings.filter(function (s) { return !HIRAGANA_ONLY.test(s); })).forEach(function (w) { add(bySuru, bareWord(w) + 'する', item); });
        add(bySuruReading, bareWord(item.reading) + 'する', item);
      } else if (k.vs && !/する$/.test(item.word)) {
        words.forEach(function (w) { add(byWord, bareWord(w) + 'する', item); });
        add(byReading, bareWord(item.reading) + 'する', item);
        spellings.forEach(function (s) { add(HIRAGANA_ONLY.test(s) ? byKanaSpelling : bySpelling, s + 'する', item); });
      }
    });
    indexCache = { items: items, byWord: byWord, byReading: byReading, bySpelling: bySpelling, byKanaSpelling: byKanaSpelling,
      bySuru: bySuru, bySuruReading: bySuruReading, stems: stems, kinds: kinds, order: order };
    return indexCache;
  }

  // Words written with Latin letters (ATM, Wi-Fi, Tシャツ, W杯), by their spelling in half-width capitals:
  // Ｙシャツ, wi-fi and WiFi find their card too.
  var LATIN = /[A-Za-zＡ-Ｚａ-ｚ]/, LATIN_WORD = /[A-Za-zＡ-Ｚａ-ｚ0-9０-９]/;
  function latinKey(text) {
    return String(text).replace(/[！-～]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); }).replace(/[-‐‑–.]/g, '').toUpperCase();
  }
  var latinCache = { items: null, map: null, longest: 0 };
  function latinIndex(items) {
    if (latinCache.items === items) return latinCache;
    var map = new Map(), longest = 0;
    (items || []).forEach(function (item) {
      [item.word].concat(item.aliases || [], spellingsOf(item)).forEach(function (form, n) {
        if (!LATIN.test(form)) return;
        var key = latinKey(form), list = map.get(key) || [];
        if (!list.some(function (m) { return m.item === item; })) list.push(n ? { item: item, reasons: [], tier: 1, spelling: form } : { item: item, reasons: [], tier: 1 });
        map.set(key, list);
        longest = Math.max(longest, form.length);
      });
    });
    latinCache = { items: items, map: map, longest: longest };
    return latinCache;
  }

  function levelRank(item) {
    var order = { N5: 0, N4: 1, N3: 2, N2: 3, N1: 4 };
    var level = String(item.level || '').split('/')[0];
    return order[level] !== undefined ? order[level] : 9;
  }

  // Matches of a whole text against the vocabulary, best first: [{ item, reasons, tier, spelling }].
  // Tiers: 1 headword or alias, 2 inflected headword, 3 reading, 4 inflected reading. A match through
  // one of the card's other spellings (呑む for 飲む) carries that spelling and ranks after a match
  // through the headword in its tier. A word in katakana is also read as the hiragana word or
  // reading it spells (ネコ → 猫, キレイ → きれい), like a reading; noKatakana turns that off.
  var KATAKANA_ONLY = /^[ァ-ヺー]+$/, SURU = '＋する';
  function vocabularyMatches(text, items, options) {
    options = options || {};
    var idx = vocabularyIndex(items), found = new Map();
    // key: the form looked up among headwords and aliases, to tell an alias match (alias); readingKey:
    // the form looked up among readings. Either tells a match through a stem (stem).
    function take(list, tier, reasons, type, spelling, key, readingKey) {
      (list || []).forEach(function (item) {
        if (type && !idx.kinds.get(item)[type]) return;
        var prior = found.get(item);
        if (prior && (prior.tier < tier || (prior.tier === tier && (!prior.spelling || spelling) && prior.reasons.length <= reasons.length))) return;
        var m = spelling ? { item: item, reasons: reasons, tier: tier, spelling: spelling } : { item: item, reasons: reasons, tier: tier };
        if (key && bareWord(item.word) !== key) m.alias = true;
        // The stem of a な-adjective or する-verb card (過小 of 過小な), not one of its spellings. A
        // する-verb's stem is a noun and does not inflect: 運転な is no prohibitive of 運転する.
        var stem = idx.stems.get(item);
        if (stem && ((key && key === stem.word && (item.aliases || []).indexOf(key) === -1) || (readingKey && readingKey === stem.reading))) {
          if (stem.kind === 'suru' && reasons.length) return;
          m.stem = true;
        }
        found.set(item, m);
      });
    }
    var kana = KANA_ONLY.test(text), readings = kana && !options.noReadings;
    take(idx.byWord.get(text), 1, [], null, null, text);
    take(idx.bySpelling.get(text), 1, [], null, text);
    take(idx.bySuru.get(text), 2, [SURU], 'suru');
    if (readings) {
      take(idx.byReading.get(text), 3, [], null, null, null, text);
      take(idx.bySuruReading.get(text), 4, [SURU], 'suru');
      take(idx.byKanaSpelling.get(text), 3, [], null, text);
      if (!options.noKatakana && text.length >= 2 && KATAKANA_ONLY.test(text)) {
        var plain = toHiragana(text);
        take(idx.byWord.get(plain), 3, [], null);
        take(idx.byReading.get(plain), 3, [], null);
      }
    }
    // Only text ending in kana is inflected, except a lone kanji as a verb stem (stemKanji).
    if (!options.rawOnly && (/[぀-ヿ]$/.test(text) || options.stemKanji)) {
      deinflect(text).forEach(function (form) {
        if (!FINAL[form.type]) return;
        take(idx.byWord.get(form.term), 2, form.reasons, form.type, null, form.term);
        take(idx.bySpelling.get(form.term), 2, form.reasons, form.type, form.term);
        if (form.type === 'vs') take(idx.bySuru.get(form.term), 2, [SURU].concat(form.reasons), 'suru');
        if (readings && form.term.length >= 2) {
          take(idx.byReading.get(form.term), 4, form.reasons, form.type, null, null, form.term);
          take(idx.byKanaSpelling.get(form.term), 4, form.reasons, form.type, form.term);
          if (form.type === 'vs') take(idx.bySuruReading.get(form.term), 4, [SURU].concat(form.reasons), 'suru');
        }
      });
    }
    var list = Array.from(found.values());
    // Spellings fill gaps: an inflected spelling (行った as 行る, a rare spelling of やる) stays out
    // when a headword, alias or reading explains the text.
    if (list.some(function (m) { return !m.spelling; })) {
      list = list.filter(function (m) { return !m.spelling || !m.reasons.length; });
    }
    // Within a tier the headword comes before an alias: 彼 is かれ before あれ (alias 彼).
    list.sort(function (a, b) {
      return (a.tier - b.tier) || (!!a.spelling - !!b.spelling) || (!!a.alias - !!b.alias) || (a.reasons.length - b.reasons.length) ||
        (/[〜～~]/.test(a.item.word) - /[〜～~]/.test(b.item.word)) ||
        (levelRank(a.item) - levelRank(b.item)) || (idx.order.get(a.item) - idx.order.get(b.item));
    });
    return list;
  }

  // --- Romaji ---
  // romanize(kana): Hepburn without macrons, for search aliases (ている → teiru).
  var KANA_ROMAJI = (function () {
    var table = {};
    var rows = { '': 'あいうえお', k: 'かきくけこ', g: 'がぎぐげご', s: 'さしすせそ', z: 'ざじずぜぞ', t: 'たちつてと',
      d: 'だぢづでど', n: 'なにぬねの', h: 'はひふへほ', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', m: 'まみむめも',
      y: 'や ゆ よ', r: 'らりるれろ', w: 'わ   を' };
    Object.keys(rows).forEach(function (c) {
      for (var i = 0; i < 5; i++) if (rows[c][i] && rows[c][i] !== ' ') table[rows[c][i]] = c + 'aiueo'[i];
    });
    var fixes = { 'し': 'shi', 'ち': 'chi', 'つ': 'tsu', 'ふ': 'fu', 'じ': 'ji', 'ぢ': 'ji', 'づ': 'zu', 'を': 'o', 'ん': 'n', 'ゔ': 'vu' };
    Object.keys(fixes).forEach(function (k) { table[k] = fixes[k]; });
    'きぎにひびぴみり'.split('').forEach(function (k) {
      var c = table[k].slice(0, -1);
      table[k + 'ゃ'] = c + 'ya'; table[k + 'ゅ'] = c + 'yu'; table[k + 'ょ'] = c + 'yo';
    });
    [['し', 'sh'], ['ち', 'ch'], ['じ', 'j'], ['ぢ', 'j']].forEach(function (p) {
      table[p[0] + 'ゃ'] = p[1] + 'a'; table[p[0] + 'ゅ'] = p[1] + 'u'; table[p[0] + 'ょ'] = p[1] + 'o'; table[p[0] + 'ぇ'] = p[1] + 'e';
    });
    ['ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ'].forEach(function (small, i) { table['ふ' + small] = 'f' + 'aiueo'[i]; table[small] = 'aiueo'[i]; });
    table['てぃ'] = 'ti'; table['でぃ'] = 'di';
    return table;
  })();
  function toHiragana(text) {
    return String(text || '').replace(/[ァ-ヶ]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0x60); });
  }
  function romanize(kana) {
    var text = toHiragana(kana), out = '', double = false;
    for (var i = 0; i < text.length;) {
      var two = KANA_ROMAJI[text.substr(i, 2)], one = KANA_ROMAJI[text.charAt(i)], ch = text.charAt(i);
      var piece = two || one;
      if (ch === 'っ') { double = true; i++; continue; }
      if (ch === 'ー') { piece = out.slice(-1); i++; out += /[aiueo]/.test(piece) ? piece : ''; continue; }
      if (!piece) { piece = ch; }
      if (double) { out += piece.charAt(0) === 'c' ? 't' : piece.charAt(0); double = false; }
      out += piece;
      i += two ? 2 : 1;
    }
    return out;
  }

  // romajiToKana(text): what an input method makes of romaji, as hiragana. A macron vowel has
  // two spellings (ō: おう or おお), so the result is a list (at most four), or null when the
  // text is not romaji (an English word such as "station").
  var ROMAJI_KANA = (function () {
    var table = {};
    Object.keys(KANA_ROMAJI).forEach(function (kana) { if (!table[KANA_ROMAJI[kana]]) table[KANA_ROMAJI[kana]] = kana; });
    var input = { si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', wo: 'を', n: null,
      sya: 'しゃ', syu: 'しゅ', syo: 'しょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
      jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ', she: 'しぇ', che: 'ちぇ', je: 'じぇ' };
    Object.keys(input).forEach(function (key) { if (input[key]) table[key] = input[key]; else delete table[key]; });
    table.o = 'お';
    return table;
  })();
  var MACRON = { 'ā': ['ああ'], 'ī': ['いい'], 'ū': ['うう'], 'ē': ['えい', 'ええ'], 'ō': ['おう', 'おお'],
    '\u00e2': ['ああ'], 'î': ['いい'], 'û': ['うう'], 'ê': ['えい', 'ええ'], 'ô': ['おう', 'おお'] };
  function romajiToKana(text) {
    text = String(text || '').toLowerCase().normalize('NFC').replace(/[\s’]/g, '');
    if (!text || /[^a-zāīūēō\u00e2îûêô']/.test(text)) return null;
    var results = [''];
    for (var i = 0; i < text.length;) {
      var ch = text.charAt(i), next = text.charAt(i + 1), pieces = null, used = 1;
      if (MACRON[ch]) pieces = MACRON[ch];
      else if (ch === "'") { i++; continue; }
      else if (ch === 'n' && (next === "'" || !next || !/[aiueoyāīūēō\u00e2îûêô]/.test(next))) {
        pieces = ['ん']; used = next === "'" ? 2 : (next === 'n' && !/[aiueoy]/.test(text.charAt(i + 2)) ? 2 : 1);
      } else if (ch === next && /[bcdfghjkmpqrstvwz]/.test(ch)) pieces = ['っ'];
      else if (ch === 't' && text.substr(i + 1, 2) === 'ch') pieces = ['っ'];
      else {
        for (var len = 3; len >= 1 && !pieces; len--) {
          var kana = ROMAJI_KANA[text.substr(i, len)];
          if (kana) { pieces = [kana]; used = len; }
        }
        // ā written as a plain vowel followed by its macron vowel table entry is covered above.
      }
      if (!pieces) return null;
      var grown = [];
      results.forEach(function (r) { pieces.forEach(function (p) { if (grown.length < 4) grown.push(r + p); }); });
      results = grown;
      i += used;
    }
    return results;
  }

  // The vocabulary search: does query reach item only as an inflected form? Computed once per
  // query and item list. The score sits just below an exact reading; when the query is itself
  // a word, its inflected readings rank below the prefix matches of that word. Romaji is read
  // as kana first (tabemasu → たべます), and ranks below an exact meaning ("kite" finds 凧 first).
  // One entry per query: a query of several words is tested as a whole and word by word.
  var inflectionCache = { items: null, queries: new Map() };
  function inflection(item, query, items) {
    if (inflectionCache.items !== items) inflectionCache = { items: items, queries: new Map() };
    var cached = inflectionCache.queries.get(query);
    if (!cached) {
      var map = new Map(), exact = false;
      var texts = query && query.length <= 40 ? (hasJapanese(query) ? [query] : (query.replace(/\s/g, '').length >= 3 ? romajiToKana(query) || [] : [])) : [];
      texts.forEach(function (text) {
        vocabularyMatches(text, items).forEach(function (match) {
          if (match.tier === 1 || match.tier === 3) { exact = true; return; }
          var prior = map.get(match.item);
          if (!prior || prior.reasons.length > match.reasons.length) map.set(match.item, match);
        });
      });
      var romaji = !!texts.length && !hasJapanese(query);
      cached = { map: map, score: exact ? 790 : (romaji ? 880 : 940) };
      if (inflectionCache.queries.size > 16) inflectionCache.queries.clear();
      inflectionCache.queries.set(query, cached);
    }
    var match = cached.map.get(item);
    return match ? { reasons: match.reasons, score: cached.score } : null;
  }

  // --- Numbers and counters ---
  // parseNumber(text): the value of a number written in digits (2026, 1,000), in kanji numerals
  // (三百, 二十五, 一万二千, 3万) or digit by digit with 〇 (二〇二六); null for anything else,
  // such as two digits side by side (二三日 is "two or three days").
  var DIGIT = { '〇': 0, '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
  var UNIT = { '十': 10, '百': 100, '千': 1000 }, BIG = { '万': 1e4, '億': 1e8 };
  var NUMERAL = /[0-9０-９〇零一二三四五六七八九十百千万億]/;
  function asciiDigits(text) {
    return String(text || '').replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); });
  }
  function parseNumber(text) {
    text = asciiDigits(text);
    if (/^[0-9]{1,3}(,[0-9]{3})+$/.test(text)) text = text.replace(/,/g, '');
    if (/^[0-9]+$/.test(text)) return text.length <= 12 ? Number(text) : null;
    if (/^[〇零一二三四五六七八九]+$/.test(text)) {
      if (text.length === 1) return DIGIT[text];
      return /[〇零]/.test(text) ? Number(text.split('').map(function (c) { return DIGIT[c]; }).join('')) : null;
    }
    var total = 0, section = 0, digit = null, lastUnit = 1e4, lastBig = 1e12;
    for (var i = 0; i < text.length;) {
      var ch = text.charAt(i), run = /^[0-9]+/.exec(text.slice(i));
      if (run) {
        if (digit !== null) return null;
        digit = Number(run[0]); i += run[0].length; continue;
      }
      if (DIGIT[ch] !== undefined) {
        if (digit !== null) return null;
        digit = DIGIT[ch];
      } else if (UNIT[ch]) {
        if (UNIT[ch] >= lastUnit || (digit !== null && digit > 9) || digit === 0) return null;
        section += (digit === null ? 1 : digit) * UNIT[ch];
        lastUnit = UNIT[ch]; digit = null;
      } else if (BIG[ch]) {
        section += digit || 0;
        if (!section || BIG[ch] >= lastBig) return null;
        total += section * BIG[ch];
        lastBig = BIG[ch]; section = 0; digit = null; lastUnit = 1e4;
      } else return null;
      i++;
    }
    return total + section + (digit || 0);
  }

  // numberReading(n): 300 → さんびゃく, 8000 → はっせん, 12000 → いちまんにせん (up to 億).
  var DIGIT_READING = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
  var HUNDREDS = { 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' };
  var THOUSANDS = { 1: 'せん', 3: 'さんぜん', 8: 'はっせん' };
  function smallReading(n) {
    var th = Math.floor(n / 1000), h = Math.floor(n % 1000 / 100), t = Math.floor(n % 100 / 10), u = n % 10;
    return (th ? THOUSANDS[th] || DIGIT_READING[th] + 'せん' : '') + (h ? HUNDREDS[h] || DIGIT_READING[h] + 'ひゃく' : '') +
      (t ? (t > 1 ? DIGIT_READING[t] : '') + 'じゅう' : '') + DIGIT_READING[u];
  }
  function numberReading(n) {
    if (n === 0) return 'ゼロ';
    var oku = Math.floor(n / 1e8), man = Math.floor(n % 1e8 / 1e4), rest = n % 1e4;
    return (oku ? smallReading(oku) + 'おく' : '') + (man ? smallReading(man) + 'まん' : '') + (rest ? smallReading(rest) : '');
  }
  // kanjiNumber(n): 25 → 二十五, 10000 → 一万, the spelling the vocabulary uses.
  function kanjiNumber(n) {
    var digits = '〇一二三四五六七八九';
    function small(m, lead) {
      var out = '';
      [[1000, '千'], [100, '百'], [10, '十']].forEach(function (u) {
        var d = Math.floor(m / u[0]); m %= u[0];
        if (d) out += (d > 1 ? digits.charAt(d) : '') + u[1];
      });
      return out + (m ? digits.charAt(m) : '') || (lead ? '一' : '');
    }
    if (n === 0) return '〇';
    var oku = Math.floor(n / 1e8), man = Math.floor(n % 1e8 / 1e4), rest = n % 1e4;
    return (oku ? small(oku, true) + '億' : '') + (man ? (man === 1 ? '一' : small(man)) + '万' : '') + (rest ? small(rest) : '');
  }

  // counterReading(counter, n): the reading of n with a counter of counters-data.js. The counter's
  // own table answers 1–10 and its special counts (二十歳 はたち, 十四日 じゅうよっか); other numbers
  // are built from it as the counter's sound changes go: the last digit as in the table (二十一本:
  // にじゅう + いっぽん), tens as ten (二十本: に + じゅっぽん), hundreds and 億 as six (百本: ひゃっぽん,
  // like ろっぽん), thousands and 万 as three (千本: せんぼん, like さんぼん). A table form in native
  // numbers (ひとり, みっか) is not built on: those take the Sino-Japanese number and the counter's
  // base reading (十一人: じゅういちにん). つ counts only to ten.
  var SINO = { 1: ['いち', 'いっ'], 2: ['に'], 3: ['さん'], 4: ['よん', 'よ', 'し'], 5: ['ご'], 6: ['ろく', 'ろっ'],
    7: ['なな', 'しち'], 8: ['はち', 'はっ'], 9: ['きゅう', 'く'], 10: ['じゅう', 'じゅっ', 'じっ'] };
  var PLAIN_DIGIT = { 1: 'いち', 2: 'に', 3: 'さん', 4: 'よん', 5: 'ご', 6: 'ろく', 7: 'しち', 8: 'はち', 9: 'く', 10: 'じゅう' };
  function alternatives(text) { return String(text || '').split(/\s*\/\s*/).filter(Boolean); }
  function unitForms(counter, d) {
    var entry = (counter.counts || []).find(function (c) { return c.num === d; });
    var forms = entry ? alternatives(entry.reading).filter(function (r) {
      return SINO[d].some(function (p) { return r.indexOf(p) === 0; });
    }) : [];
    return forms.length ? forms : [PLAIN_DIGIT[d] + alternatives(counter.reading)[0]];
  }
  function counterReading(counter, n) {
    var special = (counter.specialCounts || []).find(function (s) { return s.num === n && s.kanji === kanjiNumber(n) + counter.kanji; });
    // 三十分 also lists はん (半), another word for the same time.
    if (special) return alternatives(special.reading).filter(function (r) { return r !== 'はん'; }).join(' / ');
    var entry = n >= 1 && n <= 10 && (counter.counts || []).find(function (c) { return c.num === n; });
    if (entry) return alternatives(entry.reading).join(' / ');
    if (counter.id === 'tsu' || n < 1 || n >= 1e12) return null;
    var term, forms;
    function tail(base, d, from) {
      return unitForms(counter, d).map(function (r) {
        var rest = r.slice(SINO[d].find(function (p) { return r.indexOf(p) === 0; }).length);
        return (from === 'っ' && /^[ろい]っ/.test(r) ? base.replace(/く$/, 'っ') : base) + rest;
      });
    }
    if (n % 10) { term = n % 10; forms = unitForms(counter, term); }
    else if (n % 100) {
      term = n % 100;
      var tens = term / 10;
      forms = unitForms(counter, 10).map(function (r) { return (tens > 1 ? DIGIT_READING[tens] : '') + r; });
    } else if (n % 1000) { term = n % 1000; forms = tail(numberReading(term), 6, 'っ'); }
    else if (n % 1e4) { term = n % 1e4; forms = tail(numberReading(term), 3); }
    else if (n % 1e8) { term = n % 1e8; forms = tail(numberReading(term), 3); }
    else { term = n; forms = tail(numberReading(term), 6, 'っ'); }
    var head = n - term ? numberReading(n - term) : '';
    return forms.map(function (f) { return head + f; }).join(' / ');
  }

  // Counters by the way they are written after a number; ヶ月 also as ヵ月, か月, カ月, ケ月, 箇月.
  // 第 (第三) comes before its number and is handled apart.
  var counterCache = { items: null, map: null, longest: 0 };
  function counterIndex(items) {
    if (counterCache.items === items) return counterCache;
    var map = new Map(), longest = 0, prefix = null;
    (items || []).forEach(function (c) {
      if (c.kanji === '第') { prefix = c; return; }
      var forms = [c.kanji];
      if (c.kanji.charAt(0) === 'ヶ') ['ヵ', 'か', 'カ', 'ケ', '箇'].forEach(function (v) { forms.push(v + c.kanji.slice(1)); });
      forms.forEach(function (f) { if (!map.has(f)) map.set(f, c); longest = Math.max(longest, f.length); });
    });
    counterCache = { items: items, map: map, longest: longest, prefix: prefix };
    return counterCache;
  }

  // --- Sentences ---
  var MAX_TEXT = 300, MAX_TOKEN = 12;
  // Particles, the copula and other function words: linked to their grammar point when one
  // has exactly this pattern.
  var FUNCTION_WORDS = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'や', 'か', 'ね', 'よ', 'わ', 'から', 'まで',
    'より', 'ので', 'のに', 'けど', 'けれど', 'けれども', 'です', 'でした', 'でしょう', 'だ', 'だった', 'だろう', 'ます',
    'って', 'だけ', 'しか', 'ばかり', 'など', 'くらい', 'ぐらい', 'ほど', 'ながら', 'さん',
    'な', 'なの', 'んだ', 'んです', 'こそ', 'さえ', 'すら', 'つつ', 'べき', 'なら', 'とか', 'たる', 'にとって', 'において', 'における', 'だけでなく'];
  // After a word written in kanji or katakana, one of these starts a particle, never a word
  // read in kana: 私はしごと is 私 + は + しごと, not 私 + はしご + と.
  var PARTICLE_START = 'はがをにでへとものやか';
  // Function words without a grammar point of exactly their pattern link to the nearest one:
  // the plain copula だ to です, しか to ～しか～ない, けれど to ～けど / ～けれども.
  var FUNCTION_LINKS = { 'だ': 'desu', 'だった': 'deshita', 'しか': 'shika-nai', 'けれど': 'kedo', 'な': 'na-adj-present', 'なの': 'n-desu',
    'んだ': 'n-desu', 'べき': 'n4-beki-da', 'における': 'n3-ni-oite' };

  // Particles that never follow another one: 汗をかいた is not を + か, 安いものに not も + のに.
  var NEVER_AFTER = { 'を': 'はがをにでへとものやか', 'が': 'はがをにでへとものやか', 'は': 'はがをにでへとものやか', 'も': 'はがをにでへとものやか', 'に': 'がをにでへのやか' };
  // な before these kana is the start of a word (なし, ない, なら), not the copula.
  var NOT_NA = 'どしいくけかさっがらりるれきぜおぁあ';
  // Endings that are words only by accident (ました: 増す, たい: 鯛).
  var ENDINGS = ['ます', 'ました', 'ません', 'まして', 'たり', 'たら', 'たい'];
  // After a verb or adjective, 温かいうちに is 内 and 見るたびに is 度.
  var AFTER_VERB = { 'うち': '内', 'たび': '度' };
  // Nouns of grammar, written in kana as a rule.
  var FORMAL = ['もの', 'とき', 'ほう', 'ころ', 'ところ', 'あと', 'わけ'];

  var grammarCache = { items: null, map: null };
  function grammarByPattern(items) {
    if (grammarCache.items === items) return grammarCache.map;
    var map = Object.create(null);
    (items || []).forEach(function (g, index) {
      var whole = bareWord(g.pattern).trim();
      whole.split(/\s*[;,/、・]\s*/).forEach(function (part) {
        if (FUNCTION_WORDS.indexOf(part) === -1) return;
        var exact = part === whole ? 0 : 1, prior = map[part];
        var rank = [exact, levelRank(g), index];
        if (!prior || rank[0] < prior.rank[0] || (rank[0] === prior.rank[0] && (rank[1] < prior.rank[1] || (rank[1] === prior.rank[1] && rank[2] < prior.rank[2])))) {
          map[part] = { item: g, rank: rank };
        }
      });
    });
    Object.keys(FUNCTION_LINKS).forEach(function (word) {
      if (map[word]) return;
      var g = (items || []).filter(function (x) { return x.id === FUNCTION_LINKS[word]; })[0];
      if (g) map[word] = { item: g, rank: [2, 0, 0] };
    });
    grammarCache = { items: items, map: map };
    return map;
  }

  var kanjiCache = { items: null, map: null };
  function kanjiByChar(items) {
    if (kanjiCache.items === items) return kanjiCache.map;
    var map = Object.create(null);
    (items || []).forEach(function (k) { map[k.kanji] = k; });
    kanjiCache = { items: items, map: map };
    return map;
  }

  // Splitting is a cheapest path through the text: every token has a cost, so a reading of
  // the sentence with fewer and better-attested words wins. A headword costs 1, an inflected
  // headword 1.1, a word found by its kana reading 1.5 (inflected 1.7); rarer levels, prefix
  // and suffix entries cost a little more. A single kanji without a word costs 2 (it links to
  // its kanji card), any other character 3.
  // What the dictionary does not know is said, not guessed (kind 'unknown'): a run of kanji
  // with its okurigana (推し), a katakana word (マジ), or a run of hiragana (やばい) that
  // would otherwise fall apart into rare words found by their reading. A kanji run before an
  // honorific (田中さん) is probably a name (kind 'name').
  var TIER_COST = { 1: 1, 2: 1.1, 3: 1.5, 4: 1.7 };
  // An unknown kanji run costs 2 + 0.4 per kanji: more than known words that cover it (電子辞書),
  // less than single kanji read as words (田中 is not 田 + 中).
  var UNKNOWN_KANJI = 2, PER_KANJI = 0.4, NAME = 1.2;
  // What makes a reading of the text a guess, as extra cost. Measured on the app's 50,034 sentences
  // against MeCab/UniDic and the furigana, and with cards hidden to see what an unknown word turns
  // into (CONTENT-SOURCES.md, "How sentences are split").
  var GUESS = {
    // A word in kana that its card writes in kanji (しんど for 震度), in a text that uses kanji:
    KANA: 0.1, KANA_NOUN: 0.2,
    AFTER_NOUN: 0.3,          // ... right after a noun, without a particle
    SHORT_VERB: 0.75,         // ... of two kana, inflected: でない is で + ない before 出る
    CHAIN: 0.8,               // ... next to another such word: 震度 + いる
    FORMAL_NOUN: 0.7,         // less for もの, とき ..., which are written in kana as a rule
    // A word in kana that starts like a particle, after a kanji: 三十分かかる, but 私はしごと.
    AFTER_KANJI: 0.5, AFTER_KANJI_HEAD: 0.3,
    PARTICLE_PAIR: 1,         // a particle after one it never follows (NEVER_AFTER)
    NA: 0.9,                  // な after a noun or な-adjective
    PROHIBITIVE: 0.6,         // ような is not "do not get drunk"
    ENDING: 1.5,              // ました is not 増す
    ONE_KANA: 0.6,            // い is not 居る
    OKURIGANA: 0.6,           // 苦い is not 苦 + 居る
    CUT_COMPOUND: 0.8,        // 発注して is not 発 + 注して
    LONE_STEM: 0.8,           // 敬って is not 敬 + って
    POLITE_PREFIX: 0.5,       // less for お and ご right before a kanji
    // An unknown word in kana: a base, per character, inside a run of kana, starting like a
    // particle, per particle inside it.
    UNKNOWN: 2.6, PER_CHAR: 0.35, MID_RUN: 0.4, PARTICLE_FIRST: 1.2, PARTICLE_INSIDE: 0.6,
    INFLECTED: 0.5, PART_OF_RUN: 0.4, // an unknown word in kanji with okurigana, or a part of a kanji run
    KANA_NAME: 1.8            // a name in kana before さん
  };
  var HONORIFICS = ['さん', 'さま', '様', '君', 'くん', 'ちゃん', '氏', '先生'];
  // Kana suffixes after a noun, never okurigana of an unknown word.
  var NOUN_SUFFIXES = ['たち', 'ぶり', 'がち', 'ごと', 'だらけ', 'まみれ', 'らしい', 'っぽい', 'さん', 'さま', 'ちゃん', 'くん'];
  // Prefix and suffix entries (〜円, お〜) cost more, except a suffix right after a number.
  var NUMBER = /[0-9０-９一二三四五六七八九十百千万億何数]/;
  function matchCost(match, afterNumber) {
    var affix = /[〜～~]/.test(match.item.word) ? (afterNumber && /^[〜～~]/.test(match.item.word) ? -0.3 : 0.6) : 0;
    // A word found only by its kana reading is a guess, the more so the rarer the word:
    // ほうが is not 萌芽 (N1).
    var perLevel = match.tier >= 3 ? 0.4 : 0.1;
    // A word found only as the stem of another card (運動 of 運動する) costs a little more than its own card.
    return TIER_COST[match.tier] + affix + perLevel * Math.min(levelRank(match.item), 5) + 0.02 * match.reasons.length + (match.stem ? 0.45 : 0);
  }

  // --- Words that sound the same ---
  // Written in kana, かいた is 書く, 掻く, 描く or 欠く. The split only finds the word; which card comes
  // first is decided afterwards from the text around it (sameSound), with same-sound-data.js.
  // How well a card fits, lower is better: a rarer level costs more, a common word less, and so does
  // what the grammar around it speaks against. The numbers were set on one half of the test
  // sentences and checked on the other (CONTENT-SOURCES.md); the result hardly depends on them.
  var FIT = {
    LEVEL: 0.25, USUAL: -0.3,
    KANA_HEAD: -1, KANA_VERB: -0.5, AFFIX: -0.8, // cards headed in kana are written that way: みたい is not 見たい
    INFLECTED: 0.15, BESIDE_EXACT: 0.15, // 急に, 痛み have cards of their own beside 急, 痛む
    STEM: 0.5, POLITE_STEM: -0.8,     // a bare verb stem; お持ちします
    INTRANSITIVE_POTENTIAL: 0.3,
    BEFORE_WO: 1.5, BEFORE_PARTICLE: 0.7, BEFORE_GA: 0.2, // a verb in front of を, は, が
    AFTER_DEMONSTRATIVE: 1.5, AFTER_NO: 0.6, // ... after この, after の or な
    NOUN_AFTER_WO: 1, NOUN_BEFORE_KANA: 0.6,
    INTRANSITIVE_WO: 0.8, TRANSITIVE_GA: 0.15,
    COMPANY: -1.6, FOLLOWED: -1.28, VERB_FOLLOWED: -0.8, FORM: -0.4, NEVER: 1.5
  };
  // Forms that make a reading less likely: いれる is 入れる before "can be there" (potential of いる),
  // いぬ the dog before an old negative of いる.
  var UNLIKELY = { potential: 0.5, potentialPassive: 0.3, passive: 0.3, causative: 0.5, causativePassive: 0.4, imperative: 1,
    '～がる': 0.8, noun: 0.3, '～ず': 0.6, '～くする': 0.8, '～すぎる': 0.3 };
  // Intransitive verbs that take を all the same: 道を通る.
  var WITH_WO = ['通る', '歩く', '渡る', '飛ぶ', '出る', '降りる', '下りる', '曲がる', '過ぎる', '越える', '走る', '離れる', '登る', '上る',
    '回る', '発つ', '下る', '行く', '帰る', '向く', '笑う', '喜ぶ'];
  // Within this distance of the best card, others are offered as "other words it may be".
  var ALSO = 0.8;
  // Characters looked at on either side.
  var CONTEXT = 16;

  // same-sound-data.js, its lines as patterns: { usual: Set, rules: Map }; null while it is not loaded.
  var soundCache = null;
  function sameSoundData() {
    if (soundCache || !window.SAME_SOUND_DATA) return soundCache;
    var company = window.SAME_SOUND_DATA.company, rules = new Map();
    var particles = { 'を': '[をもはが]', 'が': '[がもはの]', 'に': '(?:に|へ)[もはの]?', 'で': 'で[はも]?', 'と': 'と[はも]?', 'から': 'から' };
    Object.keys(company).forEach(function (word) {
      var rule = { before: [], after: [], form: [], only: null, never: null };
      company[word].forEach(function (line) {
        var at = line.indexOf(' '), kind = line.slice(0, at), rest = line.slice(at + 1);
        if (kind === '<') rule.before.push(new RegExp(rest));
        else if (kind === '>') rule.after.push(new RegExp('^(?:' + rest + ')'));
        else if (kind === '=') rule.form.push(new RegExp(rest));
        else if (kind === '!') rule.only = new RegExp(rest);
        else if (kind === '-') rule.never = new RegExp(rest);
        else {
          // A few kana may stand between: 汗をたくさんかいた.
          var nouns = rest.split(' ');
          rule.before.push(new RegExp('(?:' + nouns.join('|') + ')' + particles[kind] + '[^、。「」をがに]{0,5}$'));
          if (kind !== 'に') rule.after.push(new RegExp('^(?:' + nouns.filter(function (noun) { return noun.length > 1 || KANJI.test(noun); }).join('|') + ')'));
        }
      });
      rules.set(word, rule);
    });
    soundCache = { usual: new Set(window.SAME_SOUND_DATA.usual), rules: rules };
    return soundCache;
  }
  // The cards a word in kana may be, best first: those that fit the text around it before the
  // others. kept: what the split found; it stays first when no other card fits better.
  function sameSound(text, before, after, vocab, kept) {
    var sounds = sameSoundData();
    if (!sounds) return kept;
    var list = vocabularyMatches(text, vocab).filter(function (m) { return !m.spelling && (!/[〜～~]/.test(m.item.word) || m.item === kept[0].item); });
    if (list.length < 2) return kept;
    var kinds = vocabularyIndex(vocab).kinds, last = before.slice(-1);
    var exact = list.some(function (m) { return !m.reasons.length && m.tier !== 4 && !m.stem; });
    // A card headed by this very text in kana (いやらしい) goes before a form of another (いや + らしい).
    var kanaHead = list.some(function (m) { return m.tier === 1 && !m.alias && !KANJI.test(m.item.word); });
    var particle = /^(?:は(?!じ)|も(?![のうらっ]))/.test(after), te = /[てで]$/.test(text);
    // 泣き続ける, 会いに来る: a bare stem that something is joined to.
    var joined = /^(?:、|続|つづ|始|はじ|終|過|すぎ|出|直|合|込|切|きれ|きら|なが|なさ|に(?:行|い[くきっ]|来|き))/.test(after);
    var polite = /[おご]$/.test(before) && /^(?:し|に|くだ|下さ|いた|頂|でき|申)/.test(after);
    function some(patterns, part) { return patterns.some(function (pattern) { return pattern.test(part); }); }
    function has(m, reason) { return m.reasons.indexOf(reason) !== -1; }
    function fit(m) {
      var item = m.item, intransitive = item.transitivity === 'i', inKana = !KANJI.test(item.word);
      if (/[〜～~]/.test(item.word)) return FIT.AFFIX;
      var noun = !m.reasons.length && (item.type === 'Nomen' || m.stem || (kinds.get(item).vs && !/する$/.test(item.word)));
      var verb = !noun && (item.type === 'Verb' || m.reasons.length > 0), stem = verb && !m.reasons.length && m.tier === 4;
      var level = FIT.LEVEL * Math.min(levelRank(item), 5), cost;
      if (inKana && m.tier === 1 && !m.alias) cost = FIT.KANA_HEAD + level;
      else {
        cost = sounds.usual.has(item.word) || sounds.usual.has(item.word + '|' + item.reading) ? FIT.USUAL : level;
        if (inKana && m.tier <= 2 && !kanaHead && !m.reasons.some(function (reason) { return UNLIKELY[reason]; })) cost += FIT.KANA_VERB;
      }
      if (m.alias) cost += 0.1;
      if (m.stem) cost += 0.3;
      if (item.type === 'Partikel') cost += 0.5;
      m.reasons.forEach(function (reason) { cost += UNLIKELY[reason] || 0; });
      if (/[ぬん]$/.test(text) && has(m, 'negative')) cost += 1;
      if (intransitive && has(m, 'potential')) cost += FIT.INTRANSITIVE_POTENTIAL;
      if (stem) cost += polite ? FIT.POLITE_STEM : joined ? 0 : FIT.STEM;
      else if (m.tier === 4) cost += FIT.INFLECTED;
      if (exact && (m.tier === 4 || m.reasons.length)) cost += FIT.BESIDE_EXACT;
      if (verb) {
        if (after.charAt(0) === 'を') cost += FIT.BEFORE_WO;
        else if (te ? /^(?:[がにと]|の(?!は))/.test(after) : particle && !(stem && joined)) cost += FIT.BEFORE_PARTICLE;
        else if (/^[がの]/.test(after)) cost += stem ? FIT.BEFORE_PARTICLE : FIT.BEFORE_GA;
        if (/(?:この|その|あの|どの|こんな|そんな)$/.test(before)) cost += FIT.AFTER_DEMONSTRATIVE;
        else if (/[^んる]の$|[^んい]な$/.test(before)) cost += FIT.AFTER_NO;
      }
      if (noun) {
        if (last === 'を' && after.charAt(0) !== 'に') cost += FIT.NOUN_AFTER_WO;
        if (/^[ぁ-ゖ]/.test(after) && !/^(?:[がはをもにへとのやかで]|だ|から|まで|より|じゃ|さ|し|す|ね|よ|な|って|くらい|ぐらい|ほど|しか|ばかり)/.test(after)) cost += FIT.NOUN_BEFORE_KANA;
      }
      if (last === 'を' && intransitive && WITH_WO.indexOf(item.word) === -1) cost += FIT.INTRANSITIVE_WO;
      if (last === 'が' && item.transitivity === 't') cost += FIT.TRANSITIVE_GA;
      [sounds.rules.get(item.word), sounds.rules.get(item.word + '|' + item.reading)].forEach(function (rule) {
        if (!rule || (rule.only && !rule.only.test(text))) return;
        if (rule.never && rule.never.test(text)) { cost += FIT.NEVER; return; }
        if (some(rule.form, text)) cost += FIT.FORM;
        if (some(rule.before, before)) cost += FIT.COMPANY / (m.reasons.some(function (r) { return /potential|causative/i.test(r); }) ? 2 : 1);
        if (some(rule.after, after)) cost += item.type === 'Verb' ? FIT.VERB_FOLLOWED : FIT.FOLLOWED;
      });
      return cost;
    }
    // Equals stay in the order of vocabularyMatches; the card found by the split needs a little less.
    var ranked = list.map(function (m, n) { return { m: m, n: n, cost: fit(m) - (m.item === kept[0].item ? 0.05 : 0) }; })
      .sort(function (a, b) { return a.cost - b.cost || a.n - b.n; });
    return ranked.filter(function (r) { return r.cost <= ranked[0].cost + ALSO; }).slice(0, 3).map(function (r) { return r.m; });
  }

  // A number with its counter (三本, 300円, 十一人, 九時半, 第三課) is one part, read as a whole and
  // linked to the counter; a word of that spelling (一人, 十分 "enough") is offered as well, first.
  // A number of two or more characters without a counter (三百, 二十五) is a part of its own with
  // its reading; spellings that are words (八百屋, 万一) stay words. Between kanji a counter part
  // costs more: 同一人物 is 同一 + 人物, not 同 + 一人 + 物.
  var COUNTER_COST = 0.5, IN_COMPOUND = 0.8, NUMBER_COST = 1.6;
  function numberParts(text, i, sources, words, relax, base) {
    var counters = counterIndex(sources.counters), before = i > 0 ? text.charAt(i - 1) : String(sources.before || '').slice(-1);
    if (/[0-9０-９.,．，]/.test(before) || NUMERAL.test(before)) return;
    var start = i, ordinal = false;
    if (text.charAt(i) === '第' && counters.prefix && NUMERAL.test(text.charAt(i + 1))) { ordinal = true; i++; }
    var end = i;
    while (end < text.length && (NUMERAL.test(text.charAt(end)) ||
      (/[,，]/.test(text.charAt(end)) && /[0-9０-９]/.test(text.charAt(end - 1)) && /[0-9０-９]/.test(text.charAt(end + 1))))) end++;
    var question = !ordinal && end === i && text.charAt(i) === '何';
    if (question) end = i + 1;
    if (end === i) return;
    var written = text.slice(i, end), value = question ? null : parseNumber(written);
    if (!question && value === null) return;
    var penalty = KANJI.test(before) ? IN_COMPOUND : 0;
    function exactWords(form) {
      var forms = [form];
      if (/[0-9０-９]/.test(written) && value !== null) forms.push(form.replace(written, kanjiNumber(value)));
      var list = [];
      forms.forEach(function (f) {
        (words.get(f) || []).forEach(function (item) { if (list.indexOf(item) === -1) list.push(item); });
      });
      return list.map(function (item) { return { item: item, reasons: [], tier: 1 }; });
    }
    var found = false;
    for (var len = Math.min(counters.longest, text.length - end); len >= 1; len--) {
      var counter = counters.map.get(text.substr(end, len));
      if (!counter) continue;
      var reading;
      if (question) reading = counter.questionWord && counter.questionWord.kanji === '何' + counter.kanji ? counter.questionWord.reading : null;
      else reading = counterReading(counter, value);
      if (!reading) continue;
      var stop = end + len;
      if (ordinal) reading = 'だい' + reading;
      // 九時半, 一時間半, 二年半: and a half.
      if (text.charAt(stop) === '半') { stop++; reading = alternatives(reading).map(function (r) { return r + 'はん'; }).join(' / '); }
      var whole = text.slice(start, stop);
      relax(stop, base + COUNTER_COST + penalty, { text: whole, kind: 'counter', item: counter, value: value, reading: reading,
        ordinal: ordinal, matches: exactWords(whole) }, start);
      found = true;
    }
    if (question) return;
    if (ordinal) {
      if (found) return;
      var whole2 = text.slice(start, end);
      var plain = value <= 10 ? counterReading(counters.prefix, value) : 'だい' + numberReading(value);
      relax(end, base + COUNTER_COST + penalty, { text: whole2, kind: 'counter', item: counters.prefix, value: value, reading: plain,
        ordinal: true, matches: exactWords(whole2) }, start);
      return;
    }
    if ((end - i >= 2 || /[0-9０-９]/.test(written)) && !words.get(written)) {
      relax(end, base + NUMBER_COST + penalty, { text: written, kind: 'number', value: value, reading: numberReading(value) }, start);
    }
  }

  // Kana that can end an unknown word written in kanji: what a verb or adjective leaves when it is
  // inflected (焼|きましょう from 焼く, 敬|って from 敬う), or the stem of one (尊|み, 推|し).
  var okuriganaCache = Object.create(null);
  function isOkurigana(tail) {
    if (okuriganaCache[tail] !== undefined) return okuriganaCache[tail];
    var ok = /^(?:[いきぎしじちにびみりえけげせてねべめれ]|[らやわ]か[にな]?|し[いく]|[さき])$/.test(tail) && tail !== 'に' && tail !== 'て';
    if (!ok && (PARTICLE_START.indexOf(tail.charAt(0)) === -1 || /^[がかも]/.test(tail))) {
      ok = deinflect('漢' + tail).concat([{ term: '漢' + tail, type: 'raw', reasons: [] }]).some(function (form) {
        var okuri = form.term.slice(1);
        if (form.term.charAt(0) !== '漢' || !okuri || form.reasons.some(function (r) { return /^＋|なら|らしい|prohibitive/.test(r); })) return false;
        if (form.type === 'v5' || (form.type === 'raw' && okuri.length < 3)) return /^(?:[うくぐすつぬぶむる]|(?:[まらやかわがばさた][うくすむる]|な[うする]))$/.test(okuri);
        if (form.type === 'v1') return /^[いきぎしじちにびみりえけげせてねべめれ]る$/.test(okuri);
        if (form.type === 'adj-i') return /^(?:い|しい|[なたさか]い|[たか]しい)$/.test(okuri);
        return false;
      });
    }
    return okuriganaCache[tail] = !!ok;
  }

  // Text in the usual spelling, with kanji: there a word in kana that is normally written in kanji is
  // suspicious. In a text for beginners (わたしのへやは小さいです) it is not.
  function isMixed(text) {
    var han = (text.match(/[㐀-䶿一-鿿々〆]/g) || []).length, kana = (text.match(/[ぁ-ゖ]/g) || []).length;
    return han > 0 && han * 6 >= kana;
  }

  // Splits text into tokens: { text, kind: 'vocab' | 'grammar' | 'kanji' | 'counter' | 'number' |
  // 'unknown' | 'name' | 'text', matches, item }. A vocabulary token carries its best match and up
  // to two near alternatives; a counter token its counter (item), value and reading, and the words
  // of the same spelling (matches); a number token its value and reading. sources.counters (the
  // counters of counters-data.js) is optional. sources.before and sources.after are what stands around
  // a text that is a piece of a longer one (sentence-lookup.js splits the text between linked words):
  // after 本, を is the particle although the piece starts with it.
  function segment(text, sources) {
    sources = sources || {};
    text = String(text || '').slice(0, MAX_TEXT);
    var lead = String(sources.before || '').slice(-1);
    var vocab = sources.vocab || [], grammar = grammarByPattern(sources.grammar), kanji = kanjiByChar(sources.kanji);
    var words = vocabularyIndex(vocab).byWord;
    var n = text.length, best = new Array(n + 1), mixed = isMixed(text);
    best[0] = { cost: 0 };
    function relax(end, cost, token, start) {
      if (!best[end] || cost < best[end].cost - 1e-9) best[end] = { cost: cost, token: token, start: start };
    }
    // atStart: a single-kana particle cannot open a sentence (や in やばい is not "and").
    // inCompound: a single kanji between kanji is rarely a word of its own (田中 is not 田 + 中).
    // wholeRun: s is a whole katakana run, the only katakana read as hiragana (ネコ, not マン in
    // スーパーマン).
    // Of the part before (prev): afterNoun, afterVerb, loneBefore (a lone kanji) and chain (1: a word in
    // kana, 2: a noun found only by its reading). next is the character after s.
    function candidate(s, place, next, wholeRun) {
      var particleNext = place.particleNext, afterNumber = place.afterNumber, atStart = place.atStart, prev = place.prev;
      var single = s.length === 1, kanaWord = KANA_ONLY.test(s);
      var fn = FUNCTION_WORDS.indexOf(s) !== -1 && grammar[s] && !(atStart && single) && !(s === 'な' && next && NOT_NA.indexOf(next) !== -1) ? grammar[s].item : null;
      // A single kanji may be the stem of an ichidan verb: 見 in 見に行く is 見る.
      var matches = vocabularyMatches(s, vocab, { noReadings: s.length < 2, stemKanji: single && KANJI.test(s), noKatakana: !wholeRun });
      // A one-character spelling (午 for 昼, 邦 for 国) is no word of its own inside a sentence.
      if (single) matches = matches.filter(function (m) { return !m.spelling; });
      // After a word in kanji or katakana, は, が, に … start a particle, not a word in kana.
      if (atStart && single) matches = matches.filter(function (m) { return m.item.type !== 'Partikel'; });
      // Numbers and counters after them are words of their own: 三 + 人.
      var penalty = place.inCompound && single && KANJI.test(s) && !afterNumber && !NUMBER.test(s) ? 0.5 : 0;
      // A spelling that is a word plus a particle (今日は for こんにちは) is, in running text,
      // that word and the particle: 今日はいい天気.
      var particleSpelling = s.length > 1 && PARTICLE_START.indexOf(s.slice(-1)) !== -1 && words.get(s.slice(0, -1));
      var wholeWord = function (m) { return s.length >= 3 && m.tier === 1 && !m.alias && !m.spelling && m.item.word === s ? 1 : 0; };
      matches = matches.map(function (m) {
        var alias = particleSpelling && m.item.word !== s && bareWord(m.item.word) !== s && (s.length > 2 || (KANJI.test(s) && !m.reasons.length && /[のでが]$/.test(s))) ? 1.2 : 0;
        // お and ご right before a kanji are the polite prefix.
        var guess = (s === 'お' || s === 'ご') && KANJI.test(next || '') && /[〜～~]$|^御$/.test(m.item.word) ? -GUESS.POLITE_PREFIX : 0;
        // The rest of a kanji run after a lone kanji: 発注して is not 発 + 注して.
        if (prev && prev.kind === 'kanji' && KANJI.test(s.charAt(0)) && !KANJI.test(s.charAt(1))) guess += GUESS.CUT_COMPOUND;
        if (kanaWord) {
          if (single && m.item.type !== 'Partikel' && s !== 'し') guess += GUESS.ONE_KANA;
          if (place.afterVerb) {
            // 温かいうちに is 内, not 家; 見るたびに is 度; あったからだ is から + だ, not 体.
            if (AFTER_VERB[s.slice(0, 2)] === m.item.word) guess -= 0.5;
            if (m.tier >= 3 && /^からだ/.test(s)) guess += 1;
          }
          // Endings of verbs are no words: ました is not 増す, した after a noun is する, not 下.
          if (ENDINGS.indexOf(s) !== -1 || (/^し(?:た|て|ます|ました)$/.test(s) && m.item.reading !== 'する')) guess += GUESS.ENDING;
          // Kana right after a lone kanji are its okurigana before they are a verb: 苦い is not 苦 + い(る).
          if (place.loneBefore && m.tier > 1 && isOkurigana(s)) guess += GUESS.OKURIGANA;
          var written = KANJI.test(m.item.word);
          if (particleNext) guess += m.tier >= 3 ? GUESS.AFTER_KANJI : GUESS.AFTER_KANJI_HEAD;
          if (m.tier === 3 && FORMAL.indexOf(s) !== -1) guess -= GUESS.FORMAL_NOUN;
          else if (m.tier >= 3 && written && mixed) {
            guess += GUESS.KANA + (m.item.type === 'Nomen' ? GUESS.KANA_NOUN : 0);
            if (place.afterNoun) guess += GUESS.AFTER_NOUN;
            // Two kana leave one for the stem: でない is で + ない before it is 出る, にすぎない not 似る.
            if (m.tier === 4 && m.item.reading.length === 2) guess += GUESS.SHORT_VERB;
          }
          // Two words known only by their kana side by side are a guess: しんど (震度) + い (いる).
          if (mixed && !KATAKANA.test(s) && (place.chain === 2 || (place.chain && m.tier >= 3 && written)) && m.item.type !== 'Partikel') guess += GUESS.CHAIN;
          if (m.reasons[0] === 'prohibitive' || m.reasons[m.reasons.length - 1] === 'prohibitive') guess += GUESS.PROHIBITIVE;
        }
        return { match: m, cost: matchCost(m, afterNumber) + penalty + alias + guess };
      })
        // A text of three or more characters that is a headword (いやらしい) goes before an inflected
        // reading of it (いや ＋らしい); short ones keep the cheapest (着 is the stem of 着る).
        .sort(function (a, b) { return (wholeWord(b.match) - wholeWord(a.match)) || (a.cost - b.cost); });
      if (fn && (!matches.length || matches[0].cost >= 1 || matches[0].match.item.type === 'Partikel')) {
        var never = prev && prev.kind === 'grammar' && NEVER_AFTER[prev.text];
        return { cost: (s === 'な' ? GUESS.NA + (place.afterNoun ? 0 : 1) : 1) + (never && never.indexOf(s.charAt(0)) !== -1 && (single || /^の[にで]/.test(s)) ? GUESS.PARTICLE_PAIR : 0), token: { text: s, kind: 'grammar', item: fn } };
      }
      if (!matches.length) return null;
      var top = matches[0].cost;
      return { cost: top, token: { text: s, kind: 'vocab', matches: matches.filter(function (m) { return m.cost <= top + 0.15; })
        .slice(0, 3).map(function (m) { return m.match; }) } };
    }
    function isWord(s) { return vocabularyMatches(s, vocab, { noReadings: true }).some(function (m) { return !m.spelling && !/[〜～~]/.test(m.item.word); }); }
    // たくさん is no name with さん, nor is にはたくさん.
    function endsInWord(name, title) {
      for (var j = 0; j < name.length; j++) if (vocabularyMatches(name.slice(j) + title, vocab, { rawOnly: true }).length) return true;
      return false;
    }
    // An unknown run does not swallow a word at its end: 年々増えている is 年々 + 増えている.
    function knownTail(from, end, k) {
      for (var j = from + 1; j < end; j++) {
        if (isWord(text.slice(j, end + k))) return true;
      }
      return false;
    }
    for (var i = 0; i < n; i++) {
      if (!best[i]) continue;
      var base = best[i].cost, ch = text.charAt(i);
      if (sources.counters && (NUMERAL.test(ch) || ch === '第' || ch === '何')) numberParts(text, i, sources, words, relax, base);
      var before = i > 0 ? text.charAt(i - 1) : lead;
      if (LATIN_WORD.test(ch) && !LATIN_WORD.test(before)) {
        // The longest word of the vocabulary that starts here and does not stop inside a Latin word.
        var latin = latinIndex(vocab);
        for (var size = Math.min(latin.longest + 1, n - i); size >= 1; size--) {
          var piece = text.substr(i, size), known = /[-‐‑–.]$/.test(piece) ? null : latin.map.get(latinKey(piece));
          if (!known || (LATIN_WORD.test(piece.slice(-1)) && LATIN_WORD.test(text.charAt(i + size)))) continue;
          relax(i + size, base - 1, { text: piece, kind: 'vocab', matches: known }, i);
          break;
        }
      }
      if (!JAPANESE.test(ch)) { relax(i + 1, base, null, i); continue; }
      var particleNext = (KANJI.test(before) || KATAKANA.test(before) || LATIN.test(before)) && PARTICLE_START.indexOf(ch) !== -1;
      var afterNumber = NUMBER.test(before);
      // A closing bracket does not start anything: 「本の交換棚」が is … + が.
      var atStart = !before || /[\s。、．，！？!?,.「『（(…・：:]/.test(before);
      var inCompound = KANJI.test(before) || KANJI.test(text.charAt(i + 1));
      var runStart = KATAKANA.test(ch) && !KATAKANA.test(before);
      var prev = best[i].token, prevItem = prev && prev.matches && prev.matches[0] ? prev.matches[0] : null;
      var chain = prevItem && KANA_ONLY.test(prev.text) && !KATAKANA.test(prev.text) && prevItem.item.type === 'Nomen' && !prevItem.reasons.length && FORMAL.indexOf(prev.text) === -1 ?
        (prevItem.tier >= 3 && KANJI.test(prevItem.item.word) ? 2 : 1) : 0;
      var afterVerb = !!prevItem && (prevItem.item.type === 'Verb' || (prevItem.item.type === 'Adjektiv' && prevItem.item.adjective !== 'na') || /い$|た$/.test(prev.text) && prevItem.reasons.length > 0);
      var loneBefore = !!prev && prev.text.length === 1 && KANJI.test(prev.text) && prev.kind !== 'counter';
      var afterNoun = !!prev && (prev.kind === 'unknown' || prev.kind === 'counter' || prev.kind === 'number' ||
        (prevItem && (prevItem.item.type === 'Nomen' || prevItem.item.adjective === 'na') && !prevItem.reasons.length));
      var place = { particleNext: particleNext, afterNumber: afterNumber, atStart: atStart, inCompound: inCompound, prev: prev,
        afterNoun: afterNoun, afterVerb: afterVerb, loneBefore: loneBefore, chain: chain };
      for (var length = 1; length <= MAX_TOKEN && i + length <= n; length++) {
        if (!JAPANESE.test(text.charAt(i + length - 1))) break;
        var wholeRun = runStart && !KATAKANA.test(text.charAt(i + length)) && /^[゠-ヿー]+$/.test(text.substr(i, length));
        var found = candidate(text.substr(i, length), place, text.charAt(i + length), wholeRun);
        if (found) relax(i + length, base + found.cost, found.token, i);
      }
      var end = i;
      if (KATAKANA.test(ch)) {
        // An unknown loanword stays one piece.
        while (end < n && KATAKANA.test(text.charAt(end))) end++;
        relax(end, base + 2, { text: text.slice(i, end), kind: 'unknown' }, i);
        // So does a foreign name in several parts (レオナルド・ダ・ヴィンチ); two known words stay two.
        for (var parts = 1; !KATAKANA.test(before) && text.charAt(end) === '・' && KATAKANA.test(text.charAt(end + 1)); ) {
          end++;
          while (end < n && KATAKANA.test(text.charAt(end))) end++;
          parts++;
          relax(end, base + 1.5 * parts + 0.5, { text: text.slice(i, end), kind: 'unknown' }, i);
        }
      }
      if (KANJI.test(ch) && !KANJI.test(before)) {
        while (end < n && KANJI.test(text.charAt(end))) end++;
        // A name before an honorific: 田中さん, 山田先生.
        for (var len = 1; len <= Math.min(4, end - i); len++) {
          var name = text.substr(i, len), rest = text.slice(i + len);
          if (!words.get(name) && HONORIFICS.some(function (h) { return rest.indexOf(h) === 0; })) relax(i + len, base + NAME, { text: name, kind: 'name' }, i);
        }
        // The whole run with its okurigana; particles are never okurigana.
        // Nor are suffixes: 研究者たち is 研究者 + たち.
        var suffixNext = NOUN_SUFFIXES.some(function (s) { return text.substr(end, s.length) === s; });
        var run = base + UNKNOWN_KANJI + PER_KANJI * (end - i);
        for (var part = i + 1; part < end; part++) relax(part, base + UNKNOWN_KANJI + PER_KANJI * (part - i) + GUESS.PART_OF_RUN, { text: text.slice(i, part), kind: 'unknown' }, i);
        relax(end, run, { text: text.slice(i, end), kind: 'unknown' }, i);
        var knownRun = isWord(text.slice(i, end));
        for (var k = 1; k <= MAX_TOKEN && end + k <= n && /[ぁ-ゖ]/.test(text.charAt(end + k - 1)); k++) {
          if (suffixNext) break;
          var tail = text.substr(end, k);
          if (PARTICLE_START.indexOf(tail.charAt(0)) !== -1 && (knownRun || end - i > 1)) break;
          if (end - i > 1 && /^[しさすせ]/.test(tail)) break;
          if (k > 1 && isWord(text.slice(i, end + k - 1))) break;
          if (!isOkurigana(tail) || knownTail(i, end, k)) continue;
          relax(end + k, run + GUESS.INFLECTED, { text: text.slice(i, end + k), kind: 'unknown' }, i);
        }
      }
      var inRun = /[ぁ-ゖー]/.test(before);
      if (/[ぁ-ゖ]/.test(ch) && ch !== 'を' && ch !== 'ん' && !/[ぁぃぅぇぉっゃゅょゎ]/.test(ch) && (!inRun || (prev && prev.kind === 'grammar'))) {
        // A name in kana before an honorific: たなかさん.
        for (var c = 2; !particleNext && c <= 5 && /[ぁ-ゖー]/.test(text.charAt(i + c - 1)); c++) {
          var title = /^(?:さん|くん|ちゃん|さま)/.exec(text.slice(i + c));
          if (title && !vocabularyMatches(text.substr(i, c), vocab).length && !endsInWord(text.substr(i, c), title[0])) relax(i + c, base + GUESS.KANA_NAME, { text: text.substr(i, c), kind: 'name' }, i);
        }
        // A run of hiragana the dictionary has no word for.
        var open = base + GUESS.UNKNOWN + (mixed ? 0 : 2) + (inRun ? GUESS.MID_RUN : 0) + (particleNext ? GUESS.PARTICLE_FIRST : 0);
        for (var h = i + 2; h <= Math.min(n, i + 10) && /[ぁ-ゖー]/.test(text.charAt(h - 1)); h++) {
          if (/[ぁぃぅぇぉっゃゅょゎんー]/.test(text.charAt(h) || '')) continue;
          if (text.charAt(h - 1) === 'を') break;
          relax(h, open + GUESS.PER_CHAR * (h - i) + GUESS.PARTICLE_INSIDE * (text.slice(i + 1, h).match(/[はがにでともの]/g) || []).length, { text: text.slice(i, h), kind: 'unknown' }, i);
        }
      }
      if (KANJI.test(ch) && kanji[ch]) {
        // A lone kanji before kana that are no particle is the stem of a word: 敬って is not 敬 + って.
        var bound = /[ぁ-ゖ]/.test(text.charAt(i + 1)) && PARTICLE_START.indexOf(text.charAt(i + 1)) === -1 && 'なださ'.indexOf(text.charAt(i + 1)) === -1;
        relax(i + 1, base + 2 + (bound ? GUESS.LONE_STEM : 0), { text: ch, kind: 'kanji', item: kanji[ch] }, i);
      }
      relax(i + 1, base + 3, null, i);
    }
    var tokens = [];
    for (var at = n; at > 0; at = best[at].start) {
      var step = best[at], piece = step.token || { text: text.slice(step.start, at), kind: 'text' };
      var first = tokens[0];
      if (piece.kind === 'text' && first && first.kind === 'text') first.text = piece.text + first.text;
      else tokens.unshift(piece);
    }
    // Which of the words that sound the same a word in kana is, from the text on both sides.
    var left = String(sources.before || ''), whole = left + text + String(sources.after || ''), from = left.length;
    tokens.forEach(function (token) {
      var to = from + token.text.length;
      if (token.kind === 'vocab' && token.text.length > 1 && HIRAGANA_ONLY.test(token.text)) {
        token.matches = sameSound(token.text, whole.slice(Math.max(0, from - CONTEXT), from), whole.slice(to, to + CONTEXT), vocab, token.matches);
      }
      from = to;
    });
    return tokens;
  }

  // --- Grammar in a sentence ---
  // Patterns of three or more kana, written in kana alone (～なければならない, ～ほうがいい,
  // ～ている), with their で/だ forms for て/た patterns. Longest first.
  // A pattern that ends in one of these verbs is also found with the verb inflected (verb):
  // ～ようにする in 運動するようにしています, ～ことができる in 読むことができます.
  var TAIL_VERBS = ['できる', 'いただく', 'もらう', 'くれる', 'あげる', 'する', 'なる', 'ある', 'いる'];
  var coreCache = { items: null, list: null };
  function grammarCores(items) {
    if (coreCache.items === items) return coreCache.list;
    var list = [], seen = Object.create(null);
    (items || []).forEach(function (g, index) {
      bareWord(String(g.pattern || '').replace(/[（(][^）)]*[）)]/g, ' ')).split(/\s*[;,/、・]\s*/).forEach(function (part) {
        part = part.trim();
        if (part.length < 3 || !/^[ぁ-ゖ]+$/.test(part)) return;
        var cores = [part];
        if (/^[てた]/.test(part)) cores.push((part.charAt(0) === 'て' ? 'で' : 'だ') + part.slice(1));
        var verb = TAIL_VERBS.filter(function (v) { return part.length - v.length >= 2 && part.slice(-v.length) === v; })[0];
        cores.forEach(function (core) {
          var rank = levelRank(g) * 10000 + index;
          [[core, null], verb ? [core.slice(0, -verb.length), verb] : null].forEach(function (form) {
            if (!form) return;
            var key = form[0] + (form[1] ? '+' + form[1] : ''), prior = seen[key];
            if (prior && prior.rank <= rank) return;
            if (prior) list.splice(list.indexOf(prior), 1);
            seen[key] = { core: form[0], verb: form[1], size: core.length, item: g, rank: rank };
            list.push(seen[key]);
          });
        });
      });
    });
    list.sort(function (a, b) { return (b.size - a.size) || (a.rank - b.rank); });
    coreCache = { items: items, list: list };
    return list;
  }

  // The grammar points a split sentence uses: [{ start, end, item }], in sentence order. A
  // pattern must end where a part ends and start where one starts or inside an inflected word
  // (しなければならない: なければならない starts inside しなければ). Particles that are a part of
  // their own are not repeated; a pattern inside a longer one found is left out. A pattern ending
  // in a verb (TAIL_VERBS) reaches to the end of the part that is that verb, however inflected.
  function grammarIn(text, tokens, items) {
    text = String(text || '').slice(0, MAX_TEXT);
    var starts = {}, ends = {}, inflected = [], own = {}, at = 0;
    (tokens || []).forEach(function (t) {
      starts[at] = t;
      if (t.kind === 'vocab' && t.matches[0] && t.matches[0].reasons.length) inflected.push([at, at + t.text.length]);
      if (t.kind === 'grammar') own[at + ':' + (at + t.text.length)] = true;
      at += t.text.length;
      ends[at] = true;
    });
    var found = [];
    grammarCores(items).forEach(function (c) {
      for (var pos = text.indexOf(c.core); pos !== -1; pos = text.indexOf(c.core, pos + 1)) {
        var end = pos + c.core.length;
        if (c.verb) {
          var next = starts[end];
          if (!next || next.kind !== 'vocab' || !next.matches[0] || bareWord(next.matches[0].item.reading) !== c.verb) continue;
          end += next.text.length;
        }
        if (!ends[end] || own[pos + ':' + end]) continue;
        if (!starts[pos] && !inflected.some(function (r) { return r[0] < pos && pos < r[1]; })) continue;
        if (found.some(function (f) { return f.item === c.item || (f.start <= pos && end <= f.end); })) continue;
        found.push({ start: pos, end: end, item: c.item });
      }
    });
    return found.sort(function (a, b) { return a.start - b.start; });
  }

  // The grammar point of a particle or other function word named on its own (を, から, です), or null.
  function functionWord(text, items) {
    var found = FUNCTION_WORDS.indexOf(text) !== -1 ? grammarByPattern(items)[text] : null;
    return found ? found.item : null;
  }

  window.NIHONGO_LOOKUP = {
    deinflect: deinflect,
    vocabularyMatches: vocabularyMatches,
    inflection: inflection,
    segment: segment,
    functionWord: functionWord,
    grammarIn: grammarIn,
    describe: describe,
    reasonLabel: reasonLabel,
    hasJapanese: hasJapanese,
    kindsOf: kindsOf,
    romanize: romanize,
    romajiToKana: romajiToKana,
    toHiragana: toHiragana,
    parseNumber: parseNumber,
    numberReading: numberReading,
    kanjiNumber: kanjiNumber,
    counterReading: counterReading,
    MAX_TEXT: MAX_TEXT
  };
})();
