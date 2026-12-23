/* Which of a kanji's readings a word uses (kanji card: "more words with …" grouped by reading).
   A word is laid over its reading: kana stand for themselves, each kanji takes one of the readings
   on its card, in the shapes readings have inside words (かわ → がわ, ガク → ガッ, う.ける → うけ in
   受付). The cheapest fit wins. A kanji none of whose readings fits takes any kana, which costs the
   most; a word read as a whole (今日 きょう, 大人 おとな) therefore has no reading of the kanji. */
(function (root) {
  'use strict';
  var KANJI = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff々〆]/;
  var FREE = 10;          // a kanji without a fitting reading
  var LOOSE = 3;          // a reading whose okurigana is not the word's (生 い.かす in 生ける)
  var MAX_FREE_KANA = 6;
  var VOICED = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ',
    た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ' };
  var HALF_VOICED = { は: 'ぱ', ひ: 'ぴ', ふ: 'ぷ', へ: 'ぺ', ほ: 'ぽ' };
  var AFTER_N = { あ: 'な', い: 'に', う: 'ぬ', え: 'ね', お: 'の' }; // 反応 はんのう
  // The kana a godan ending becomes: 読む → 読ま, 読み, 読め, 読も, 読ん.
  var GODAN = { う: 'わいえおっ', く: 'かきけこいっ', ぐ: 'がぎげごい', す: 'さしせそ', つ: 'たちてとっ', ぬ: 'なにねのん',
    ぶ: 'ばびべぼん', む: 'まみめもん', る: 'らりれろっ' };
  var GODAN_STEM = { う: 'い', く: 'き', ぐ: 'ぎ', す: 'し', つ: 'ち', ぬ: 'に', ぶ: 'び', む: 'み', る: 'り' };

  var I_OR_E = /[いきぎしじちにひびみりえけげせぜてでねへべめれ]$/;

  function hiragana(text) {
    return String(text || '').replace(/[ァ-ヶ]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0x60); });
  }
  // う.まれる → { stem: う, ending: まれる }; affix marks (-かた, ひと-) are not part of a reading.
  function parse(kana) {
    var parts = hiragana(kana).replace(/[-～〜]/g, '').split('.');
    return { stem: parts[0], ending: parts[1] || '' };
  }

  // How many kana after the kanji belong to this reading's ending; -1 when the ending does not fit.
  function endingLength(ending, after) {
    if (after.indexOf(ending) === 0) return ending.length;
    var fixed = ending.slice(0, -1), last = ending.slice(-1), next = after.charAt(fixed.length);
    if (after.indexOf(fixed) !== 0) return -1;
    if (last === 'い') return next && 'さくかけげみめ'.indexOf(next) !== -1 ? ending.length : fixed.length; // 高さ, 楽しげ
    if (GODAN[last] && next && GODAN[last].indexOf(next) !== -1) return ending.length;
    if (last === 'る' && I_OR_E.test(fixed)) return fixed.length;             // 生まれ
    return -1;
  }
  // The forms a word writes without the ending: う.ける → うけ (受付), と.る → とり (取引), み.る → み
  // (見方), たか.い → たか (円高). A る after い or え can be either kind of verb.
  function unwritten(reading) {
    var stem = reading.stem, ending = reading.ending, last = ending.slice(-1), fixed = ending.slice(0, -1), forms = [];
    if (last === 'い') return fixed ? [] : [stem];
    if (last === 'る' && I_OR_E.test(stem + fixed)) forms.push(stem + fixed);
    if (GODAN_STEM[last]) forms.push(stem + fixed + GODAN_STEM[last]);
    return forms;
  }

  // The forms with the sound changes they undergo inside a word: { kana, cost }. inside: the kanji is
  // not the last character, so an on reading may end in っ (学校 がっこう).
  function shapes(forms, on, inside) {
    var out = [];
    function push(text, cost) {
      out.push({ kana: text, cost: cost });
      var first = text.charAt(0), rest = text.slice(1), voiced = VOICED[first];
      if (voiced) out.push({ kana: voiced + rest, cost: cost + 1 });
      if (voiced === 'ぢ') out.push({ kana: 'じ' + rest, cost: cost + 1 });
      if (voiced === 'づ') out.push({ kana: 'ず' + rest, cost: cost + 1 });
      if (HALF_VOICED[first]) out.push({ kana: HALF_VOICED[first] + rest, cost: cost + 1 });
      if (on && AFTER_N[first]) out.push({ kana: AFTER_N[first] + rest, cost: cost + 2 });
    }
    forms.forEach(function (form) {
      push(form.text, form.cost);
      if (on && inside && /.[くきちつ]$/.test(form.text)) push(form.text.slice(0, -1) + 'っ', form.cost + 1);
    });
    return out;
  }

  // Every way the kanji can be read before the kana `after`: { reading, kana, cost, weak }.
  function options(entry, after, last) {
    var list = [];
    function add(source, on) {
      var r = parse(source.kana);
      if (!r.stem) return;
      var forms = [], weak = false;
      // Before kana a reading whose okurigana fits comes first: 高さ is たか.い, not たか.
      if (!r.ending) forms.push({ text: r.stem, cost: after ? 0.5 : 0 });
      else {
        var fits = endingLength(r.ending, after);
        // A longer ending says more: 生まれる is う.まれる, not う.む.
        if (fits > 0) forms.push({ text: r.stem, cost: 0.5 - 0.05 * Math.min(fits, 9) });
        else {
          var nouns = unwritten(r);
          nouns.forEach(function (text) { forms.push({ text: text, cost: 1 }); });
          if (nouns.indexOf(r.stem) === -1) forms.push({ text: r.stem, cost: LOOSE });
          weak = r.stem.length < 2;
        }
      }
      shapes(forms, on, !last).forEach(function (shape) {
        list.push({ reading: source, kana: shape.kana, cost: shape.cost, weak: weak && shape.kana.length < 2 });
      });
    }
    (entry.kun || []).forEach(function (r) { add(r, false); });
    (entry.on || []).forEach(function (r) { add(r, true); });
    return list;
  }

  // The reading object (from the card) of each kanji in the word, null where none fits; or null
  // when word and reading do not fit together. byKanji: kanji → card.
  function split(word, reading, byKanji) {
    var chars = Array.from(String(word || '').replace(/[〜～・\s]/g, '')), kana = hiragana(reading).replace(/[〜～・\s]/g, '');
    var memo = Object.create(null);
    function kanaAfter(i) {
      var text = '';
      for (var j = i + 1; j < chars.length && !KANJI.test(chars[j]); j++) text += hiragana(chars[j]);
      return text;
    }
    function best(i, p) {
      if (i === chars.length) return p === kana.length ? { cost: 0, parts: null } : null;
      var key = i + ':' + p;
      if (key in memo) return memo[key];
      var found = null, ch = chars[i];
      function take(length, cost, part) {
        var rest = p + length <= kana.length ? best(i + 1, p + length) : null;
        if (rest && (!found || rest.cost + cost < found.cost - 1e-9)) found = { cost: rest.cost + cost, parts: { part: part, next: rest.parts } };
      }
      if (!KANJI.test(ch)) {
        var own = hiragana(ch);
        if (kana.charAt(p) === own) take(1, 0, null);
        else if ((own === 'ヶ' || own === 'ゖ' || own === 'け') && /[かがこ]/.test(kana.charAt(p))) take(1, 0, null); // 一ヶ月
      } else {
        var source = ch;
        for (var back = i; source === '々' && back > 0;) source = chars[--back];
        var entry = byKanji[source];
        if (entry) options(entry, kanaAfter(i), i === chars.length - 1).forEach(function (option) {
          if (kana.substr(p, option.kana.length) === option.kana) take(option.kana.length, option.cost, { kanji: source, reading: option.reading, weak: option.weak });
        });
        for (var n = 1; n <= MAX_FREE_KANA; n++) take(n, FREE, { kanji: source, reading: null });
      }
      memo[key] = found;
      return found;
    }
    var result = best(0, 0);
    if (!result) return null;
    var parts = [], node;
    for (node = result.parts; node; node = node.next) if (node.part) parts.push(node.part);
    // One kana of a verb stem next to a kanji nothing explains is chance (明日 あした, not あ.ける).
    if (parts.some(function (part) { return !part.reading; })) parts.forEach(function (part) { if (part.weak) part.reading = null; });
    return parts;
  }

  // The words of a kanji by the reading they use, in the order of the card (kun, then on); words that
  // use none of them come last, with reading null. spellings(word): its written forms.
  function group(card, words, byKanji, spellings) {
    var groups = (card.kun || []).concat(card.on || []).map(function (reading) { return { reading: reading, words: [] }; });
    var other = { reading: null, words: [] };
    words.forEach(function (word) {
      var target = other;
      spellings(word).some(function (spelling) {
        if (spelling.indexOf(card.kanji) === -1) return false;
        var part = (split(spelling, word.reading, byKanji) || []).find(function (p) { return p.kanji === card.kanji && p.reading; });
        if (part) target = groups.find(function (g) { return g.reading === part.reading; });
        return !!part;
      });
      target.words.push(word);
    });
    return groups.concat(other).filter(function (g) { return g.words.length; });
  }

  // The word that is nothing but this reading (上げる for あ.げる, 本 for ホン); its card has the meaning.
  function wordOf(card, reading, words, spellings) {
    var r = parse(reading.kana), text = card.kanji + r.ending;
    return words.find(function (word) { return hiragana(word.reading) === r.stem + r.ending && spellings(word).indexOf(text) !== -1; }) || null;
  }

  root.KanjiReadings = { split: split, group: group, wordOf: wordOf, parse: parse };
})(typeof window !== 'undefined' ? window : this);
