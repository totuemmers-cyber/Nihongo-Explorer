/* Words looked up where they stand (sentence-lookup.js). First on the real data without a browser:
   how a sentence is cut into parts and rendered (furigana groups divided between words, entries
   chosen by their furigana, a word the splitter cut through put back, grammar patterns named, the
   passages with their links). Then in the page: example sentences and notes on a vocabulary card,
   a grammar card, a lesson and a reading unit, with pointer and keyboard. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('node:assert/strict');
const { ROOT, until, installStubs, openPage } = require('./dom-harness.cjs');

// --- Without a browser ---------------------------------------------------------------------------
function data() {
  const context = { console, setTimeout, clearTimeout, Promise, document: { addEventListener() {} } };
  context.window = context;
  context.NIHONGO_STORAGE = { local: { getJSON: (key, fallback) => fallback, setJSON: () => true } };
  context.tr = text => text;
  context.app = { sections: {} };
  for (const file of ['conjugation.js', 'vocab-runtime.js', 'vocab-runtime-details.js', 'grammar-data.js', 'grammar-n2.js', 'grammar-n1.js', 'keigo-data.js',
    'kanji-data.js', 'kanji-n1.js', 'counters-data.js', 'comprehension-data.js', 'comprehension-links.js', 'same-sound-data.js', 'japanese-lookup.js', 'sentence-lookup.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), context, { filename: file });
  }
  const sources = { vocab: context.VOCAB_RUNTIME.items, grammar: context.GRAMMAR_DATA, kanji: [...context.KANJI_DATA, ...context.KANJI_N1_DATA],
    counters: context.COUNTERS_DATA.counters };
  return { context, sources, S: context.SentenceLookup, lookup: context.NIHONGO_LOOKUP };
}

function pure() {
  const { context, sources, S, lookup } = data();
  const texts = list => Array.from(list, t => t.text);
  const word = token => token.matches[0].item.word + ' ' + token.matches[0].item.reading;
  // [text, reading] pairs; a string is text without furigana.
  const segs = (...list) => list.map(x => typeof x === 'string' ? { text: x } : { text: x[0], reading: x[1] });
  const shown = made => Array.from(made.pieces, p => p.reading ? p.text + '(' + p.reading + ')' : p.text).join('|');

  // One furigana group over two words is divided by their readings; the pattern is named on its parts.
  let made = S.parts(segs(['毎日運動', 'まいにちうんどう'], 'するようにしています。'), {}, sources);
  assert.deepEqual(texts(made.tokens), ['毎日', '運動する', 'よう', 'に', 'しています', '。']);
  assert.equal(shown(made), '毎日(まいにち)|運動(うんどう)|する|よう|に|しています|。');
  assert.equal(Array.from(made.pieces, p => p.token).join(), '0,1,1,2,3,4,5');
  for (const i of [2, 3, 4]) assert.deepEqual(Array.from(made.tokens[i].patterns || [], g => g.pattern), ['～ようにする'], made.tokens[i].text);
  assert(!made.tokens[0].patterns && !made.tokens[1].patterns);

  // Furigana say which word a spelling is; without them the splitter's choice stands.
  made = S.parts(segs(['大臣', 'だいじん'], 'が', ['官邸', 'かんてい'], 'で', ['執務', 'しつむ'], 'を', ['行', 'おこな'], 'っている。'), {}, sources);
  assert.equal(word(made.tokens.find(t => t.text === '行っている')), '行う おこなう');
  made = S.parts(segs('大臣が官邸で執務を行っている。'), {}, sources);
  assert.equal(word(made.tokens.find(t => t.text === '行っている')), '行く いく');
  made = S.parts(segs('どうやら', ['雨', 'あめ'], 'が', ['降', 'ふ'], 'りそうだ。'), {}, sources);
  assert.equal(word(made.tokens.find(t => t.text === '降りそうだ')), '降る ふる');
  made = S.parts(segs(['市場', 'しじょう'], 'を', ['独占', 'どくせん'], 'しています。'), {}, sources);
  assert.equal(word(made.tokens[0]), '市場 しじょう');
  // A bare verb stem is an inflected form too: its furigana do not speak against the verb.
  made = S.parts(segs(['衣服', 'いふく'], 'に', ['付', 'つ'], 'いた', ['汚', 'よご'], 'れは、すぐに', ['洗', 'あら'], 'えば', ['落', 'お'], 'ちます。'), {}, sources);
  assert.equal(word(made.tokens.find(t => t.text === '汚れ')), word(S.parts(segs('衣服に付いた汚れは、すぐに洗えば落ちます。'), {}, sources).tokens.find(t => t.text === '汚れ')));

  // A word the splitter cut through (元 + 気になった) stands when its furigana group names it.
  assert.deepEqual(texts(S.parts(segs('早く元気になった。'), {}, sources).tokens).slice(1, 3), ['元', '気になった']);
  made = S.parts(segs(['早', 'はや'], 'く', ['元気', 'げんき'], 'になった。'), {}, sources);
  assert.deepEqual(texts(made.tokens), ['早く', '元気', 'に', 'なった', '。']);
  assert.equal(word(made.tokens[1]), '元気 げんき');

  // Readings that do not add up leave the group whole, with the parts it covers.
  made = S.parts(segs('お', ['母様', 'かあさま'], 'によろしく。'), {}, sources);
  const whole = made.pieces.find(p => p.merged);
  assert(whole && whole.text === '母様' && whole.reading === 'かあさま' && whole.merged.length === 2, shown(made));

  // A particle named on its own in running text is its grammar point; in a sentence piece, the
  // character before it decides (sources.before).
  made = S.parts(segs('を'), { inline: true }, sources);
  assert.equal(made.tokens[0].kind, 'grammar');
  assert.equal(made.tokens[0].item.pattern, 'を');
  assert.equal(S.parts(segs('なくす'), { inline: true }, sources).tokens[0].matches[0].item.word, 'なくす');
  // So is a pattern named in running text; a fragment the dictionary does not know stays plain text.
  for (const [run, pattern] of [['たら', '～たら'], ['ようにする', '～ようにする'], ['ている', '～ている']]) {
    made = S.parts(segs(run), { inline: true }, sources);
    assert.equal(made.tokens.length === 1 && made.tokens[0].kind === 'grammar' && made.tokens[0].item.pattern, pattern, run);
  }
  assert.equal(S.parts(segs('ポルンガ'), {}, sources).tokens[0].kind, 'unknown');
  assert.equal(S.parts(segs('ポルンガ'), { inline: true }, sources).tokens[0].kind, 'text');
  assert.equal(lookup.segment('を一冊', Object.assign({ before: '本' }, sources))[0].kind, 'grammar');
  assert.notEqual(lookup.segment('を一冊', sources)[0].kind, 'grammar');
  // A closing bracket starts nothing: the particle after it is a particle.
  assert.deepEqual(texts(lookup.segment('「本」が', sources)).slice(-2), ['」', 'が']);
  assert.equal(lookup.segment('「本」が', sources).slice(-1)[0].kind, 'grammar');
  assert.equal(lookup.functionWord('から', sources.grammar).pattern, 'から');
  assert.equal(lookup.functionWord('ようにする', sources.grammar), null);

  // Every example sentence of a sample: the same text, the same furigana, every piece in a part.
  const RUN = /[㐀-䶿一-鿿豈-﫿々〆〇ヶ]+/g;
  let sentences = 0, divided = 0, leftWhole = 0;
  context.VOCAB_RUNTIME_DETAILS.forEach((detail, index) => {
    if (index % 9) return;
    (detail.examples || []).forEach(example => {
      const readings = typeof example.furigana === 'string' ? example.furigana.split('|') : [], runs = example.japanese.match(RUN) || [];
      if (!readings.length || runs.length !== readings.length) return;
      const list = []; let last = 0, n = 0, match;
      RUN.lastIndex = 0;
      while ((match = RUN.exec(example.japanese))) {
        if (match.index > last) list.push({ text: example.japanese.slice(last, match.index) });
        list.push(readings[n] ? { text: match[0], reading: readings[n] } : { text: match[0] });
        n++; last = match.index + match[0].length;
      }
      if (last < example.japanese.length) list.push({ text: example.japanese.slice(last) });
      const result = S.parts(list, {}, sources);
      sentences++;
      assert.equal(texts(result.tokens).join(''), example.japanese);
      assert.equal(Array.from(result.pieces, p => p.text).join(''), example.japanese);
      assert.equal(Array.from(result.pieces, p => p.reading || '').join(''), readings.join(''), example.japanese);
      let at = 0;
      result.pieces.forEach(piece => {
        const token = result.tokens[piece.token];
        assert(token && token.start <= at && at < token.start + token.text.length, example.japanese + ': ' + piece.text);
        if (piece.merged) leftWhole++;
        at += piece.text.length;
      });
      divided += result.pieces.filter(p => p.reading).length - list.filter(s => s.reading).length;
    });
  });
  assert(sentences > 4000, 'Sentences checked: ' + sentences);
  assert(divided > 800, 'Furigana groups divided between words: ' + divided);
  // All 47,874 sentences: 1.18% (December 2026). New cards shift this sample of every ninth card; the nine
  // possible samples run from 0.96% to 1.32%, so the limit leaves room for that.
  assert(leftWhole < sentences * 0.015, 'Furigana groups left whole: ' + leftWhole + ' in ' + sentences);

  // Passages: the linked words stay the words of record and take their endings; everything else
  // between them becomes a part, so nearly all of the text can be tapped.
  const links = context.COMPREHENSION_LINKS, plain = text => text.replace(/\{([^|]+)\|([^}]+)\}/g, '$1');
  const PUNCTUATION = /[\s、。「」『』（）()…―・！？!?,.:：;〜~\-—0-9０-９A-Za-zＡ-Ｚａ-ｚ]/;
  let characters = 0, tappable = 0, endings = 0, passages = 0;
  for (const unit of context.COMPREHENSION_UNITS) for (const passage of unit.passages) {
    const list = [];
    passage.text.split(/(\{[^{}]+\|[^{}]+\})/g).forEach(part => {
      const m = /^\{([^|]+)\|([^}]+)\}$/.exec(part);
      if (m) list.push({ text: m[1], reading: m[2] }); else if (part) list.push({ text: part });
    });
    const text = plain(passage.text), link = links.passages[passage.id];
    assert(link && link.length === text.length, passage.id + ': links');
    const result = S.parts(list, { anchors: { spans: link.spans, entries: links.entries } }, sources);
    passages++;
    assert.equal(texts(result.tokens).join(''), text, passage.id);
    assert.equal(Array.from(result.pieces, p => p.text).join(''), text, passage.id);
    assert.equal(Array.from(result.pieces, p => p.reading || '').join(''), list.map(s => s.reading || '').join(''), passage.id + ': furigana');
    const linked = result.tokens.filter(t => t.anchor);
    assert.equal(linked.length, link.spans.length, passage.id + ': every link is a part');
    linked.forEach((token, n) => {
      const [start, end, entry] = link.spans[n];
      assert.equal(token.start, start, passage.id);
      assert(token.start + token.text.length >= end && token.matches[0].item.id === links.entries[entry][0], passage.id + ': ' + token.text);
      if (token.matches[0].reasons.length) endings++;
    });
    result.tokens.forEach(token => { for (const ch of token.text) if (!PUNCTUATION.test(ch)) { characters++; if (token.kind !== 'text') tappable++; } });
  }
  assert(passages > 400 && endings > 2000, 'Linked words with their ending: ' + endings);
  assert(tappable / characters > 0.99, 'Tappable characters: ' + (100 * tappable / characters).toFixed(1) + '%');
  const first = context.COMPREHENSION_UNITS.find(u => u.id === 'reading-n3-1').passages[0], firstLink = links.passages[first.id];
  made = S.parts([{ text: plain(first.text) }], { anchors: { spans: firstLink.spans, entries: links.entries } }, sources);
  const ended = made.tokens.find(t => t.text === '終わった');
  assert(ended && ended.anchor && word(ended) === '終わる おわる' && lookup.describe(ended.matches[0].reasons) === 'Vergangenheit');
  assert.equal(made.tokens.find(t => t.text === '一冊').kind, 'counter');
  return { sentences, divided, leftWhole, passages, endings, share: (100 * tappable / characters).toFixed(1) };
}

// --- In the page ------------------------------------------------------------------------------------
const bare = node => { const copy = node.cloneNode(true); copy.querySelectorAll('rt').forEach(rt => rt.remove()); return copy.textContent; };
const key = (w, target, name) => target.dispatchEvent(new w.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));

async function card(items) {
  const idOf = (word, reading) => items.find(v => v.word === word && v.reading === reading).id;
  const { w, d, errors } = openPage({ hash: '#vocab/' + encodeURIComponent(idOf('忘れる', 'わすれる')), beforeParse(w) { installStubs(w, { lang: 'en' }); } });
  try {
    const S = () => w.SentenceLookup, panel = () => d.getElementById('vocab-lookup');
    const word = () => d.getElementById('vocab-detail-word').textContent;
    const sentences = () => [...d.querySelectorAll('#vocab-detail-examples .grammar-example-jp')];
    const tokens = node => [...node.querySelectorAll('.vocab-token')];
    await until(() => w.app && w.app.workspace && w.history.state && word() === '忘れる' && sentences().length >= 2, 'card with examples', 30000);

    // Before anything is tapped: one line of help, sentences as they were, no data loaded for it.
    assert(!S().available(), 'A card alone does not load the splitter\'s data');
    assert.equal(d.querySelector('#vocab-detail-examples .tap-hint').textContent, 'Tap a Japanese word to look it up.');
    let sentence = sentences()[1];
    assert.equal(bare(sentence), 'かさを電車に忘れました。');
    assert(sentence.classList.contains('jp-tap') && sentence.tabIndex === 0 && !tokens(sentence).length);
    const rubyBefore = sentence.querySelectorAll('rt').length;

    // The first tap loads the data, says so, and splits the sentences.
    sentence.click();
    assert.equal(panel().textContent, 'Loading the dictionary …');
    assert.equal(panel().previousElementSibling, sentence);
    await until(() => S().available() && tokens(sentence).length, 'sentence split', 30000);
    S().flush();
    assert(!panel(), 'The loading note leaves when the data is there');
    assert.deepEqual(tokens(sentence).map(bare), ['かさ', 'を', '電車', 'に', '忘れました']);
    assert.equal(bare(sentence), 'かさを電車に忘れました。');
    assert.equal(sentence.querySelectorAll('rt').length, rubyBefore, 'Furigana stay');
    assert(!sentence.hasAttribute('tabindex'));
    assert.equal(tokens(sentence).filter(t => t.tabIndex === 0).length, 1, 'One Tab stop per sentence');

    // A word: entry, reading, level, meaning, the way to its card. The help line has done its job.
    const [umbrella, object, train, place, forgot] = tokens(sentence);
    train.click();
    assert.equal(panel().previousElementSibling, sentence, 'The card stands below its sentence');
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, '電車');
    assert.equal(panel().querySelector('.vocab-lookup-reading').textContent, 'でんしゃ');
    assert.equal(panel().querySelector('.detail-jlpt-badge').textContent, 'N5');
    assert.equal(panel().querySelector('.vocab-lookup-meaning').textContent, 'train');
    assert(train.classList.contains('active') && train.getAttribute('aria-expanded') === 'true');
    assert(!d.querySelector('.tap-hint'), 'The help line goes after the first lookup');
    assert.equal(w.localStorage.getItem('nihongo-word-lookup'), 'true');
    // An inflected form says what it is; a particle leads to its grammar point.
    forgot.click();
    assert(!train.classList.contains('active') && train.getAttribute('aria-expanded') === 'false');
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, '忘れる');
    assert.equal(panel().querySelector('.vocab-lookup-note').textContent, '忘れました ← Polite · Past');
    object.click();
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, 'を');
    assert.equal(panel().querySelector('.vocab-lookup-actions button').textContent, 'Open grammar point →');
    object.click();
    assert(!panel(), 'A second tap on the word closes its card');

    // Keyboard: arrows move between the parts (not between cards), Enter opens, Escape closes the
    // lookup (not the card) and gives the focus back.
    umbrella.focus();
    key(w, umbrella, 'ArrowRight');
    assert.equal(d.activeElement, object);
    assert(object.tabIndex === 0 && umbrella.tabIndex === -1);
    assert.equal(word(), '忘れる');
    key(w, object, 'Enter');
    assert(panel() && object.getAttribute('aria-expanded') === 'true');
    key(w, object, 'Escape');
    assert(!panel() && d.activeElement === object && w.app.sections.vocab.isOverlayOpen());
    key(w, place, ' ');
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, 'に');
    panel().querySelector('.vocab-lookup-close').click();
    assert(!panel());

    // Japanese in the usage note: a word opens below the note; its card replaces this one, and the
    // lookup does not stay behind on the new card.
    const note = d.getElementById('vocab-detail-notes');
    const lose = [...note.querySelectorAll('.jp-inline .vocab-token')].find(t => t.textContent === 'なくす');
    assert(lose, 'なくす in the note: ' + note.textContent);
    assert(note.textContent.includes('なくす') && !note.querySelector('[tabindex="0"]'), 'Running text adds no Tab stops');
    lose.click();
    assert.equal(panel().previousElementSibling, note);
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, 'なくす');
    panel().querySelector('.vocab-lookup-actions button').click();
    await until(() => word() === 'なくす', 'card of the word in the note');
    assert(!panel(), 'No lookup of the old card on the new one');
    w.app.sections.vocab.dom.overlay.querySelector('.detail-back').click();
    await until(() => word() === '忘れる', 'Back returns to the card');

    // A word in Latin letters is a part like any other.
    await w.app.workspace.openRelated('vocab', v => v.word === 'ATM');
    S().flush();
    sentence = sentences()[1];
    assert.deepEqual(tokens(sentence).map(bare), ['コンビニ', 'の', 'ATM', 'で', 'お金', 'を', '下ろした']);
    tokens(sentence)[2].click();
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, 'ATM');

    // A grammar card: the furigana group 毎日運動 is divided, and よう names its pattern.
    await w.app.workspace.openRelated('grammar', g => g.id === 'n4-you-ni-suru');
    S().flush();
    sentence = d.querySelector('#grammar-detail-examples .grammar-example-jp');
    assert.deepEqual(tokens(sentence).map(bare), ['毎日', '運動する', 'よう', 'に', 'しています']);
    assert.deepEqual([...sentence.querySelectorAll('ruby')].map(r => bare(r) + ' ' + r.querySelector('rt').textContent), ['毎日 まいにち', '運動 うんどう']);
    tokens(sentence)[2].click();
    const pattern = panel().querySelector('.vocab-lookup-pattern');
    assert.equal(pattern.querySelector('button').textContent, '～ようにする');
    assert.equal(pattern.textContent, 'Grammar: ～ようにする ' + w.app.sections.grammar.selectedItem.meaning);
    // The explanation's Japanese is tappable too.
    assert(d.querySelector('#grammar-detail-explanation .jp-inline .vocab-token'));
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { try { w.close(); } catch (error) { /* a resource still loading when a check failed */ } }
}

async function lesson() {
  const { w, d, errors } = openPage({ hash: '#grammar/lesson/lesson-1', beforeParse(w) { installStubs(w, { lang: 'en' }); w.localStorage.setItem('nihongo-word-lookup', 'true'); } });
  try {
    const reader = () => d.getElementById('lesson-reader'), panel = () => d.getElementById('vocab-lookup');
    await until(() => w.app && w.app.workspace && w.history.state && reader() && reader().querySelector('.gl-example-jp'), 'lesson', 30000);
    assert(!d.querySelector('.tap-hint'), 'No help line once a word has been looked up');
    const examples = [...reader().querySelectorAll('.gl-example-jp')];
    assert(examples.length > 5 && examples.every(e => e.classList.contains('jp-tap')));
    // The keyboard reaches a sentence that has no parts yet: Enter loads, splits and goes to its first part.
    examples[0].focus();
    key(w, examples[0], 'Enter');
    await until(() => w.SentenceLookup.available() && examples[0].querySelector('.vocab-token'), 'lesson sentence split', 30000);
    w.SentenceLookup.flush();
    assert.equal(d.activeElement, examples[0].querySelector('.vocab-token'));
    assert(!panel());
    assert(examples.every(e => e.querySelector('.vocab-token')), 'Every example has parts');
    // Japanese in the text: tappable, in the Japanese font, not in headings or on buttons.
    const runs = [...reader().querySelectorAll('.jp-inline')];
    assert(runs.length > 10 && runs.every(r => r.lang === 'ja'));
    assert(!reader().querySelector('h2 .jp-inline, h4 .jp-inline, button .jp-inline, .gl-example-romaji .jp-inline'));
    const topic = reader().querySelector('.gl-section-text .jp-inline .vocab-token');
    assert.equal(topic.textContent, 'は');
    topic.click();
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, 'は');
    assert(panel().previousElementSibling.classList.contains('gl-section-text'), 'Below the paragraph the word is in');
    // The grammar point opens from the lookup, and Back returns to the lesson.
    panel().querySelector('.vocab-lookup-actions button').click();
    await until(() => w.app.sections.grammar.isOverlayOpen() && w.app.sections.grammar.selectedItem.pattern === 'は', 'grammar point from the lesson');
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { try { w.close(); } catch (error) { /* a resource still loading when a check failed */ } }
}

async function passage() {
  const { w, d, errors } = openPage({ hash: '#reading/reading-n3-1', beforeParse(w) {
    installStubs(w, { lang: 'en' });
    w.HTMLMediaElement.prototype.pause = () => {}; w.HTMLMediaElement.prototype.load = () => {};
  } });
  try {
    const first = () => d.querySelector('#reading-n3-1-p1 .comprehension-japanese'), panel = () => d.getElementById('vocab-lookup');
    const token = text => [...first().querySelectorAll('.vocab-token')].find(t => bare(t) === text);
    await until(() => w.app && w.app.workspace && w.history.state && first(), 'unit', 30000);
    // The linked words work at once, without the dictionary.
    assert(!w.SentenceLookup.available() && token('喫茶店') && !token('を'));
    token('喫茶店').click();
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, '喫茶店');
    assert.equal(panel().previousElementSibling.id, 'reading-n3-1-p1');
    assert(JSON.parse(w.localStorage.getItem('nihongo-comprehension-v1'))['reading-n3-1'].hints.lookup, 'A lookup counts as help');
    // That tap also fetched the dictionary; a paragraph with an open card waits for it to close.
    await until(() => w.SentenceLookup.available(), 'dictionary loaded', 30000);
    w.SentenceLookup.flush();
    assert(panel() && !token('を'));
    key(w, token('喫茶店'), 'Escape');
    w.SentenceLookup.flush();
    assert(!panel());
    // Now the endings and what stands between the words are parts as well.
    assert(token('終わった') && token('を') && token('一冊') && token('置けば'), bare(first()));
    token('終わった').click();
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, '終わる');
    assert.equal(panel().querySelector('.vocab-lookup-note').textContent, '終わった ← Past');
    token('一冊').click();
    assert.equal(panel().querySelector('.vocab-lookup-reading').textContent, 'いっさつ');
    assert.equal(panel().querySelector('.vocab-lookup-actions button').textContent, 'Open counter →');
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { try { w.close(); } catch (error) { /* a resource still loading when a check failed */ } }
}

// A text longer than the splitter takes at once, pasted into the search: the text itself, sentence
// by sentence, with the card below the sentence.
async function longText() {
  const { w, d, errors } = openPage({ hash: '#kana', beforeParse(w) { installStubs(w, { lang: 'en' }); } });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot', 30000);
    const sentence = '駅前の喫茶店に、小さな「本の交換棚」ができた。読み終わった本を一冊置けば、気に入った本を一冊持ち帰れる。お金はかからず、店で飲み物を注文しなくても利用できる。';
    const text = sentence.repeat(5), panel = () => d.getElementById('vocab-lookup');
    assert(text.length > w.NIHONGO_LOOKUP.MAX_TEXT);
    w.app.globalSearch.open(text);
    const lines = () => [...d.querySelectorAll('#global-search-results .gs-reader-text > p')];
    await until(() => w.SentenceLookup.available() && lines().length === 15, 'long text shown', 30000);
    await until(() => { w.SentenceLookup.flush(); return lines().every(p => p.querySelector('.vocab-token')); }, 'long text split', 30000);
    assert.equal(d.getElementById('global-search-status').textContent, 'Long text: tap a word to look it up.');
    assert(!d.querySelector('#global-search-results .gs-list'), 'No row per part for a long text');
    assert.equal(lines().map(p => p.textContent).join(''), text, 'The whole text, not its first 300 characters');
    const cafe = [...lines()[0].querySelectorAll('.vocab-token')].find(t => t.textContent === '喫茶店');
    cafe.click();
    assert.equal(panel().previousElementSibling, lines()[0], 'The card stands below the sentence of the word');
    assert.equal(panel().querySelector('.vocab-lookup-word').textContent, '喫茶店');
    // Escape closes the lookup first, the dialog stays.
    key(w, cafe, 'Escape');
    assert(!panel() && w.app.globalSearch.isOpen());
    // The full card closes the dialog; Back returns to the text.
    cafe.click();
    panel().querySelector('.vocab-lookup-actions button').click();
    await until(() => !w.app.globalSearch.isOpen() && w.app.sections.vocab.isOverlayOpen() && w.app.sections.vocab.selectedItem.word === '喫茶店', 'card from the long text');
    w.app.sections.vocab.dom.overlay.querySelector('.detail-back').click();
    await until(() => w.app.globalSearch.isOpen() && lines().length === 15, 'Back reopens the text');
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { try { w.close(); } catch (error) { /* a resource still loading when a check failed */ } }
}

(async () => {
  const numbers = pure();
  const items = (() => { const context = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'vocab-runtime.js'), 'utf8'), context); return context.window.VOCAB_RUNTIME.items; })();
  await card(items);
  await lesson();
  await passage();
  await longText();
  console.log(`Sentence lookup tests passed: ${numbers.sentences} example sentences (${numbers.divided} furigana groups divided, ${numbers.leftWhole} left whole), ` +
    `${numbers.passages} passages (${numbers.share}% tappable, ${numbers.endings} linked words with their ending), card, note, grammar card, lesson, reading unit and long text in the search.`);
})().catch(error => { console.error(error); process.exit(1); });
