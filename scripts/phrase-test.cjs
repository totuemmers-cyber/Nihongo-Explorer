/* Example sentences for a phrase: the matching (phrase-search.js) against small lists and the real
   sentences (phrases-data.js, both languages), then the group in the search dialog
   (global-search.js): loading with the first phrase, order, marks, similar sentences, tapped words
   and the way back, keyboard, a failed load. */
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { delay, until, installStubs, openPage, LocalResources } = require('./dom-harness.cjs');
const { create } = require('../phrase-search.js');
const ROOT = path.resolve(__dirname, '..');

function load(file) {
  const window = {};
  new Function('window', fs.readFileSync(path.join(ROOT, file), 'utf8'))(window);
  return window.PHRASES.split('\n').map(line => line.split('\t'))
    .map(cells => { assert.equal(cells.length, 5, cells.join('|')); return { level: cells[0], japanese: cells[1], furigana: cells[2], romaji: cells[3], translation: cells[4] }; });
}

function matching() {
  const of = (lang, ...texts) => create(texts.map(translation => ({ translation, level: 'N5' })), lang);
  const found = (engine, query) => engine.search(query).map(r => r.sentence.translation);
  // Forms of a word, English and German.
  for (const [lang, query, sentence] of [
    ['en', 'wear a hat', 'She wore two hats.'], ['en', 'run away', 'He is running away.'], ['en', 'study at night', 'I studied last night.'],
    ['en', 'take a photo', 'We took some photos.'], ['en', 'where is the toilet', 'Where is the restroom?'], ['en', 'my head hurts', 'I have a headache.'],
    ['en', 'put on a coat', 'He wears a coat.'], ['en', 'what time does it open', 'When do you open?'], ['en', "I can't swim", 'I cannot swim.'],
    ['de', 'links abbiegen', 'Dort biege ich links ab.'], ['de', 'links abbiegen', 'Wir sind links abgebogen.'], ['de', 'früh aufstehen', 'Er versucht, früh aufzustehen.'],
    ['de', 'wann macht es auf', 'Wann öffnen Sie?'], ['de', 'einen Brief schreiben', 'Ich schrieb viele Briefe.'], ['de', 'mir tut der Kopf weh', 'Ich habe Kopfschmerzen.'],
    ['de', 'die Reservierung ändern', 'Ich ändere die Hotelreservierung.'], ['de', 'Zähne putzen', 'Ich putze mir die Zähne.'], ['de', 'Äpfel essen', 'Er isst einen Apfel.']
  ]) {
    const [best] = of(lang, sentence, lang === 'en' ? 'The weather is fine.' : 'Das Wetter ist schön.').search(query);
    assert(best && best.sentence.translation === sentence && best.complete, query + ' → ' + sentence);
  }
  // Words that only look alike, and the opposite of what was asked.
  assert.equal(of('en', 'This job is quite hard.').search('quit my job')[0].complete, false);
  assert.equal(found(of('en', 'I get on the train.', 'I got off the train early today.'), 'get off the train')[0], 'I got off the train early today.');
  assert.equal(found(of('de', 'Ich wasche mein Gesicht.', 'Ich wasche heute die ganze Wäsche.'), 'Wäsche waschen')[0], 'Ich wasche heute die ganze Wäsche.');
  assert.equal(found(of('en', 'My shoes are worn out.', 'I put on my new shoes.'), 'put on shoes')[0], 'I put on my new shoes.');
  for (const [query, other, right] of [['wear a hat', 'I hate to wear it.', 'I wear a hat.'], ['plan a trip', 'A plane trip is fun.', 'We planned a trip.'], ['take a nap', 'I take my nape.', 'I took a nap.'], ['take notes', 'I do not take it.', 'He is taking notes.']]) {
    assert.deepEqual(of('en', other, right).search(query).filter(r => r.complete).map(r => r.sentence.translation), [right], query);
  }
  // A sentence without the "not" of the query is only similar, and gives way to one that has it.
  assert.equal(of('de', 'Ich mag Fisch.').search('ich mag keinen Fisch')[0].complete, false);
  assert.deepEqual(found(of('de', 'Ich mag Fisch.', 'Er mag keinen Fisch.'), 'ich mag keinen Fisch'), ['Er mag keinen Fisch.']);
  // All words before some; similar ones are marked; nothing in common gives nothing.
  const eggs = of('en', 'I am allergic to shrimp.', 'I eat eggs.');
  assert.deepEqual(eggs.search('allergic to milk').map(r => [r.sentence.translation, r.complete]), [['I am allergic to shrimp.', false]]);
  assert.deepEqual(eggs.search('purple elephant'), []);
  assert.deepEqual(eggs.search('?!'), []);
  assert.deepEqual(eggs.search('the of a'), []);
  // Common words alone have to stand together.
  assert.deepEqual(found(of('de', 'Bitte noch einmal.', 'Einmal ist er noch da.'), 'noch einmal bitte'), ['Bitte noch einmal.']);
  // The short sentence first; the easier level first when all else is equal.
  assert.equal(found(of('en', 'Because it was so late I took a taxi home.', 'I took a taxi.'), 'take a taxi')[0], 'I took a taxi.');
  assert.equal(create([{ translation: 'I buy bread.', level: 'N2' }, { translation: 'I buy bread!', level: 'N5' }], 'en').search('buy bread')[0].sentence.level, 'N5');
  // The marks.
  const marks = (lang, text, query) => of(lang, text).marked(text, query).filter(p => p[1]).map(p => p[0]);
  assert.deepEqual(marks('de', 'An der Ecke biege ich links ab.', 'links abbiegen'), ['biege', 'links', 'ab']);
  assert.deepEqual(marks('en', "He isn't wearing a hat.", 'to wear a hat'), ['wearing', 'hat']);
  const whole = 'Ich habe „Nein“ gesagt – zweimal!';
  assert.equal(of('de', whole).marked(whole, 'nein sagen').map(p => p[0]).join(''), whole);
}

// Everyday phrases against the real sentences: one of the first three says it.
const EVERYDAY = {
  en: { 'wear a hat': '帽子', 'turn left': '左に曲が', 'the train is late': '電車が遅', 'have a headache': '頭が痛い', "I'm lost": '道に迷', 'be on time': '時間どおり|時刻表どおり', 'miss the train': '乗り遅れ',
    'where is the toilet': 'トイレはどこ', 'can I pay by credit card': 'カード', 'please speak slowly': 'ゆっくり話', 'I lost my wallet': '財布をなく', 'call an ambulance': '救急車を呼', 'turn off the light': '電気を消', 'get off the train': '降り',
    'take out the trash': 'ゴミを出', 'nice to meet you': 'はじめまして', "I don't understand": 'わかりません|分かりません', 'my stomach hurts': '胃が痛|お腹が痛', 'renew my passport': 'パスポートを更新', 'what do you recommend': 'おすすめ',
    'to put on clothes': '服を着', "I can't eat": '食べられない|食べられません', hungry: 'お腹がす|お腹が空', 'I feel dizzy': 'めまい', 'split the bill': '割り勘' },
  de: { 'einen Hut tragen': '帽子', 'links abbiegen': '左に曲が', 'der Zug hat Verspätung': '電車が遅', 'Kopfschmerzen haben': '頭が痛い', 'ich habe mich verlaufen': '道に迷', 'pünktlich sein': '正確|時間どおり', 'den Zug verpassen': '乗り遅れ',
    'wo ist die Toilette': 'トイレはどこ', 'kann ich mit Karte zahlen': 'カードで払', 'das Licht ausschalten': '電気を消', 'den Müll rausbringen': 'ゴミを出', 'noch einmal bitte': 'もう一度|もう一回', 'Geschirr spülen': '皿|食器', 'Wäsche waschen': '洗濯',
    'das Zimmer aufräumen': '部屋を片付け', 'durch die Prüfung fallen': '試験に落ち', 'mach dir keine Sorgen': '気にしないで|心配しないで', 'was bedeutet das': '意味', 'sich die Haare schneiden lassen': '髪を切', 'getrennt zahlen': '別々',
    'ist dieser Platz frei': '席は空いて', 'eine Pause machen': '休憩', 'mir ist schwindelig': 'めまい', 'ich habe keine Zeit': '時間が', 'früh aufstehen': '早く起き' }
};
function everyday() {
  const files = { en: load('en/phrases-data.js'), de: load('phrases-data.js') };
  assert.deepEqual(files.en.map(s => s.japanese), files.de.map(s => s.japanese), 'The same sentences in both languages');
  assert.equal(new Set(files.de.map(s => s.japanese)).size, files.de.length, 'Every sentence once');
  assert(files.de.length > 15000 && files.de.length < 22000, files.de.length + ' sentences');
  for (const lang of ['en', 'de']) {
    const engine = create(files[lang], lang);
    for (const [query, wanted] of Object.entries(EVERYDAY[lang])) {
      const first = engine.search(query, 3);
      assert(first.some(r => new RegExp(wanted).test(r.sentence.japanese) && r.complete), lang + ': ' + query + ' → ' + first.map(r => r.sentence.japanese).join(' '));
    }
    const started = process.hrtime.bigint();
    for (let i = 0; i < 4; i++) Object.keys(EVERYDAY[lang]).forEach(query => engine.search(query, 20));
    const each = Number(process.hrtime.bigint() - started) / 1e6 / 100;
    assert(each < 25, 'A phrase takes ' + each.toFixed(1) + ' ms');
  }
}

function dialog(w, d) {
  const input = d.getElementById('global-search-input');
  const key = (target, k) => target.dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
  const search = async text => { input.value = text; input.dispatchEvent(new w.Event('input', { bubbles: true })); await delay(170); };
  const order = () => [...d.querySelectorAll('#global-search-results .gs-group')].map(g => g.dataset.source);
  const translations = () => [...d.querySelectorAll('.gs-phrase-translation')].map(x => x.textContent);
  const status = () => d.getElementById('global-search-status').textContent;
  return { input, key, search, order, translations, status };
}
const ready = w => ['vocab', 'kanji', 'grammar', 'onomatopoeia', 'counters', 'radicals'].every(n => w.app.sections[n].isLoaded) && w.__grammarLessonsInitialized;

async function inTheSearch() {
  const requested = [];
  const { w, d, errors } = openPage({ hash: '#kana', resources: new LocalResources({ intercept: name => { requested.push(name); return null; } }), beforeParse: w => installStubs(w, { lang: 'en' }) });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot');
    const s = dialog(w, d), wants = () => requested.filter(name => /phrase/.test(name));
    w.app.globalSearch.open('');
    await until(() => ready(w), 'all sections and the lessons load', 30000);
    assert.match(s.status(), /Phrases such as “turn left” work too\./);
    // One word, a form of it in Japanese, or an article before it need no sentences.
    for (const query of ['promise', 'to eat', 'the station', '水', '食べました', 'taberu', 'promi']) {
      await s.search(query);
      assert.equal(d.querySelector('.gs-phrases'), null, query);
    }
    assert.deepEqual(wants(), [], 'The sentences load with the first phrase');
    await s.search('turn left');
    await until(() => d.querySelector('.gs-phrases'), 'sentences', 30000);
    assert.deepEqual(wants().sort(), ['en/phrases-data.js', 'phrase-search.js']);
    // The sentences come before lessons that only contain the words.
    assert.equal(s.order()[0], 'phrases');
    assert.match(s.status(), /^Example sentences found\./);
    assert.equal(s.translations()[0], 'I turn left at the next corner.');
    assert.deepEqual([...d.querySelector('.gs-phrase-translation').querySelectorAll('mark')].map(m => m.textContent), ['turn', 'left']);
    assert.equal(d.querySelector('.gs-phrases .gs-group-title').textContent, 'Example sentences');
    const line = d.querySelector('.gs-phrase .grammar-example-jp');
    assert.equal(line.lang, 'ja');
    assert(line.querySelector('ruby rt'), 'Furigana');
    assert(d.querySelector('.gs-phrase .grammar-example-romaji').textContent.startsWith('Tsugi no kado'));
    // The speech button says the sentence.
    const spoken = [];
    w.app.speakJP = text => spoken.push(text);
    d.querySelector('.gs-phrase .btn-speak').click();
    assert.deepEqual(spoken, ['次の角を左に曲がります。']);
    assert.equal(d.querySelector('.gs-phrase .btn-speak').getAttribute('aria-label'), 'Listen to “次の角を左に曲がります。”');
    // Enter in the field moves to the first sentence, the arrows pass through it.
    s.input.focus();
    s.key(s.input, 'Enter');
    assert(w.app.globalSearch.isOpen());
    assert(d.querySelector('.gs-phrase').contains(d.activeElement), 'Enter goes to the first sentence');
    // A word of the sentence opens its card below, the full card, and Back returns to the search.
    await until(() => d.querySelector('.gs-phrase .vocab-token'), 'words of the sentence', 30000);
    [...d.querySelectorAll('.gs-phrase:first-child .vocab-token')].find(t => /左|ひだり/.test(t.textContent)).click();
    await until(() => d.querySelector('.gs-phrase .vocab-lookup'), 'word card');
    assert(d.querySelector('.gs-phrase-translation').compareDocumentPosition(d.querySelector('.gs-phrase .vocab-lookup')) & w.Node.DOCUMENT_POSITION_FOLLOWING, 'The card is below the translation');
    [...d.querySelectorAll('.gs-phrase .vocab-lookup button')].pop().click();
    await until(() => w.app.activeTab === 'vocab' && w.app.sections.vocab.selectedItem, 'entry', 30000);
    assert.equal(w.app.sections.vocab.selectedItem.word, '左');
    assert(!w.app.globalSearch.isOpen());
    d.querySelector('#vocab-detail-overlay .detail-back').click();
    await until(() => w.app.globalSearch.isOpen(), 'the search opens again', 10000);
    assert.equal(s.input.value, 'turn left');
    assert(d.querySelector('.gs-phrases'));
    assert(d.querySelector('.gs-phrase').contains(d.activeElement), 'Back returns to the sentence');

    // An entry with the phrase itself comes before the sentences.
    await s.search('credit card');
    assert.equal(s.order()[0], 'vocab');
    assert(s.order().includes('phrases'));
    // One word that the vocabulary has only as a further meaning (貪欲): the sentences come second.
    await s.search('hungry');
    assert(s.translations().includes("I'm hungry."));
    assert.equal(s.order()[1], 'phrases');
    // Similar sentences say so, three at most, after everything else.
    await s.search('allergic to concrete');
    assert.equal(d.querySelector('.gs-phrases .gs-group-title').textContent, 'Similar example sentences');
    assert.equal(d.querySelector('.gs-phrases .gs-note').textContent, 'No sentence contains every word.');
    assert(s.translations().length <= 3);
    assert.equal(s.order().at(-1), 'phrases');
    // More than five: a button shows the rest and moves to the first new one.
    await s.search('take a picture');
    assert.equal(s.translations().length, 5);
    const more = [...d.querySelectorAll('.gs-phrases .gs-more')].find(b => b.textContent === 'Show more example sentences');
    more.click();
    assert(s.translations().length > 5 && s.translations().length <= 20);
    assert.equal(d.activeElement.closest('.gs-phrase'), d.querySelectorAll('.gs-phrase')[5]);
    await s.search('zxqwv blorf');
    assert.equal(d.querySelector('.gs-phrases'), null);
    assert.match(s.status(), /No results/);
    // Loaded once.
    assert.equal(wants().length, 2);
    assert.deepEqual(errors.map(e => e.message), []);
  } finally {
    w.close();
  }
}

async function failedLoad() {
  let fail = true;
  const { w, d } = openPage({ hash: '#kana', resources: new LocalResources({ intercept: name => fail && name === 'phrases-data.js' ? Promise.reject(new Error('offline')) : null }), beforeParse: w => installStubs(w, { lang: 'de' }) });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot');
    const s = dialog(w, d);
    w.app.globalSearch.open('links abbiegen');
    await until(() => d.querySelector('[data-key="retry-phrases"]'), 'message', 30000);
    await until(() => ready(w), 'the sections load all the same', 30000);
    fail = false;
    d.querySelector('[data-key="retry-phrases"]').click();
    await until(() => s.translations().length, 'sentences after the second try', 30000);
    assert.equal(s.translations()[0], 'An der nächsten Ecke biege ich links ab.');
    assert.equal(d.querySelector('[data-key="retry-phrases"]'), null);
  } finally {
    w.close();
  }
}

async function run() {
  matching();
  everyday();
  await Promise.all([inTheSearch(), failedLoad()]);
  console.log('Phrase test passed: word forms, separated verbs, synonyms, negation, similar sentences, 50 everyday phrases, the group in the search, tapped words and back, keyboard, retry.');
}
run().catch(e => { console.error(e); process.exitCode = 1; });
