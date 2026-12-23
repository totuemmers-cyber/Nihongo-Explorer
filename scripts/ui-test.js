/* Behavioral regression tests. Layout and native browser input still require visual QA. */
const assert = require('node:assert/strict');
const { delay, until, installStubs, openPage } = require('./dom-harness.cjs');
async function boot(hash = '#kana', session = null, dark = false) {
  const spoken = [], intervals = new Set();
  // These checks cover the German interface (installStubs stores it; English is the default).
  const { dom, w, d, errors } = openPage({ hash, beforeParse(w) {
    installStubs(w, { spoken, dark });
    const set = w.setInterval.bind(w), clear = w.clearInterval.bind(w);
    w.setInterval = (fn, ms) => { const id = set(fn, ms); intervals.add(id); return id; };
    w.clearInterval = id => { intervals.delete(id); clear(id); };
    if (session) w.sessionStorage.setItem('nihongo-workspace', session);
  } });
  await until(() => w.app && w.app.workspace && w.history.state && w.history.state.workspace, 'workspace ready');
  return { dom, w, d, errors, spoken, intervals };
}
function key(w, target, name, options = {}) {
  target.focus();
  const event = new w.KeyboardEvent('keydown', Object.assign({ key: name, bubbles: true, cancelable: true }, options));
  target.dispatchEvent(event);
  return event;
}
// jsdom does not implement the native button default action. Simulate it after dispatch,
// so propagation bugs (such as opening the parent from a bookmark's Enter) remain detectable.
function activate(w, target) { const e = key(w, target, 'Enter'); if (!e.defaultPrevented) target.click(); }
async function run() {
  const fixture = await boot();
  const { dom, w, d, errors, spoken, intervals } = fixture;
  try {
    const app = w.app;
    // The start page and the ten sections.
    assert.equal(d.querySelectorAll('.tab-btn').length, 11);
    assert(d.getElementById('random-btn').hidden);
    assert.equal(d.getElementById('sound-toggle').getAttribute('aria-pressed'), 'false');
    assert.equal(d.querySelectorAll('button.kana-cell-inner').length, 107);
    activate(w, d.querySelector('.kana-cell-inner'));
    await until(() => spoken.length, 'keyboard Kana pronunciation');
    assert.equal(app.activeTab, 'kana');
    for (const input of d.querySelectorAll('input, select')) assert(input.labels.length || input.hasAttribute('aria-label'), 'Unlabeled control: ' + input.id);

    app.switchTab('kanji'); await app.ensureSectionLoaded('kanji');
    const sec = app.sections.kanji;
    const firstOpen = sec.dom.grid.querySelector('.entry-open');
    const firstStar = sec.dom.grid.querySelector('.bookmark-btn');
    activate(w, firstStar);
    assert(!sec.isOverlayOpen(), 'Enter on bookmark opened the entry');
    assert.equal(firstStar.getAttribute('aria-pressed'), 'true');
    activate(w, firstOpen);
    assert(sec.isOverlayOpen());
    // A kanji opens as a page beside the navigation: the list behind it is out of reach, the navigation is not.
    assert.equal(sec.dom.overlay.querySelector('.detail-panel').getAttribute('role'), 'region');
    assert(sec.dom.overlay.classList.contains('as-page') && d.documentElement.classList.contains('page-open'));
    assert.equal(d.querySelector('.workspace').inert, true);
    assert(!d.getElementById('sidebar').inert);
    const firstId = sec.selectedItem.kanji;
    assert.equal(decodeURIComponent(w.location.hash), '#kanji/' + firstId);
    d.querySelector('#detail-overlay .detail-bookmark-btn').click();
    assert.equal(firstStar.getAttribute('aria-pressed'), 'false', 'Detail bookmark did not update original result');
    // The arrow keys step through the list, also from the button that has the focus after opening.
    sec.dom.closeBtn.focus();
    key(w, sec.dom.closeBtn, 'ArrowRight');
    assert.equal(sec.selectedItem, sec.filteredItems[1], 'ArrowRight did not open the next entry');
    key(w, d.activeElement, 'ArrowLeft');
    assert.equal(sec.selectedItem.kanji, firstId);
    d.querySelector('.stroke-slider').focus();
    key(w, d.activeElement, 'ArrowRight');
    assert.equal(sec.selectedItem.kanji, firstId, 'The slider keeps its arrow keys');
    sec.dom.nextBtn.focus(); sec.dom.nextBtn.click();
    assert.notEqual(sec.selectedItem.kanji, firstId);
    sec.closeDetail();
    assert.equal(d.querySelector('.workspace').inert, false);
    assert.equal(d.activeElement, firstOpen, 'Next/close lost original focus target');
    for (let i = 0; i < 2; i++) {
      sec.openDetail(i);
      // The stroke player itself: scripts/stroke-player-test.cjs
      assert.equal(d.getElementById('stroke-sheet').getAttribute('aria-label'), sec.selectedItem.kanji);
      assert.equal(d.querySelectorAll('#detail-overlay .stroke-play').length, 1, 'Reopening repeats the stroke controls');
      sec.closeDetail();
    }

    // A real history traversal restores the entry, query, batching, and return target.
    sec.dom.search.value = 'か'; sec.applyFilters();
    const query = sec.dom.search.value;
    sec.renderBatch();
    const count = sec.renderedCount;
    const searchOpen = sec.dom.grid.querySelector('.entry-open');
    searchOpen.focus(); searchOpen.click();
    const selected = sec.selectedItem.kanji;
    w.scrollY = 240;
    app.workspace.save();
    app.switchTab('vocab'); await app.ensureSectionLoaded('vocab'); await app.ensureVocabDetailsLoaded();
    // Romaji search ignores vowel length: doubled, macron and plain spellings find 東京.
    for (const q of ['toukyou', 'tōkyō', 'tokyo', 'TŌKYŌ']) {
      app.sections.vocab.dom.search.value = q; app.sections.vocab.applyFilters();
      assert(app.sections.vocab.filteredItems.some(v => v.word === '東京'), 'romaji search finds 東京 for ' + q);
    }
    // The reviewed proper name keeps its capitalization and Hepburn macrons.
    const tokyo = app.sections.vocab.allItems.find(v => v.word === '東京');
    assert.equal(tokyo.romaji, 'Tōkyō');
    app.sections.vocab.dom.search.value = 'Wasser'; app.sections.vocab.applyFilters();
    w.history.back();
    await until(() => app.activeTab === 'kanji' && sec.isOverlayOpen(), 'history restores Kanji');
    assert.equal(sec.dom.search.value, query);
    assert.equal(sec.selectedItem.kanji, selected);
    assert.equal(sec.renderedCount, count);
    assert.equal(w.scrollY, 240);
    w.history.forward();
    await until(() => app.activeTab === 'vocab' && app.sections.vocab.dom.search.value === 'Wasser', 'history restores vocabulary query');
    assert.equal(d.querySelectorAll('.detail-overlay:not(.hidden)').length, 0);

    const vocab = app.sections.vocab;
    const origin = vocab.dom.grid.querySelector('.entry-open');
    origin.focus(); origin.click();
    const originId = vocab.selectedItem.id;
    vocab.dom.overlay.querySelector('.detail-panel').scrollTop = 175;
    const target = sec.allItems.find(item => item.kanji === '水');
    await app.workspace.openRelated('kanji', item => item === target);
    assert.equal(sec.selectedItem.kanji, '水');
    assert.equal(sec.dom.search.value, 'か', 'Related entry reset saved filters');
    assert.equal(sec.dom.prevBtn.disabled, true, 'Out-of-filter reference navigation must be disabled');
    sec.dom.overlay.querySelector('.detail-back').click();
    await until(() => app.activeTab === 'vocab' && vocab.isOverlayOpen(), 'related reference Back');
    assert.equal(vocab.selectedItem.id, originId);
    assert.equal(vocab.dom.search.value, 'Wasser');
    assert.equal(vocab.dom.overlay.querySelector('.detail-panel').scrollTop, 175);
    vocab.closeDetail();
    assert(d.activeElement.matches('.entry-open'), 'Related return closed onto a hidden control');

    // Kanji pages link their example words and further words to the vocabulary cards.
    await app.workspace.openRelated('kanji', item => item.kanji === '水');
    const exampleLinks = d.querySelectorAll('#detail-examples .example-link');
    assert(exampleLinks.length, 'Kanji examples link to vocabulary cards');
    assert.equal(exampleLinks.length + d.querySelectorAll('#detail-examples .example-item:not(.example-link)').length, sec.selectedItem.examples.length);
    assert(d.getElementById('detail-vocab-heading').textContent.startsWith('Weitere Wörter mit 水 ('));
    const firstWords = d.querySelectorAll('#detail-vocab .kanji-vocab-link');
    assert([...firstWords].every(b => b.querySelector('.kanji-vocab-word').textContent.includes('水')));
    // They are grouped by the reading they use, a few per reading; every group can be opened.
    const readingGroups = [...d.querySelectorAll('#detail-vocab .reading-group')];
    const groupNames = readingGroups.map(g => (g.querySelector('.reading-group-title .kana') || g.querySelector('.reading-group-title')).textContent);
    assert.deepEqual(groupNames.slice(0, 2), ['みず', 'スイ']);
    for (const group of readingGroups) {
      const count = Number(group.querySelector('.reading-group-count').textContent);
      assert(group.querySelectorAll('.kanji-vocab-link').length <= Math.min(count, 5));
      const expand = [...group.querySelectorAll('button')].find(b => b.textContent.startsWith('Alle '));
      if (expand) {
        expand.click();
        assert(d.activeElement.matches('.kanji-vocab-link') && group.contains(d.activeElement), 'Expanding moves focus to the first added word');
      }
      assert.equal(group.querySelectorAll('.kanji-vocab-link').length, count);
    }
    assert.equal(d.querySelectorAll('#detail-vocab .kanji-vocab-link').length, Number(/\((\d+)\)/.exec(d.getElementById('detail-vocab-heading').textContent)[1]));
    // A reading that is a word of its own shows that word's meaning; みず is 水.
    const firstReading = d.querySelector('#detail-kun .reading-item');
    assert.equal(firstReading.querySelector('.kana').textContent, 'みず');
    assert.equal(firstReading.querySelector('.reading-meaning').textContent, vocab.allItems.find(v => v.word === '水' && v.reading === 'みず').meaning.split(';')[0]);
    const exampleWord = exampleLinks[0].querySelector('.example-word').textContent;
    exampleLinks[0].click();
    await until(() => app.activeTab === 'vocab' && vocab.isOverlayOpen() && vocab.selectedItem.word === exampleWord, 'Kanji example opens its vocabulary card');
    vocab.dom.overlay.querySelector('.detail-back').click();
    await until(() => app.activeTab === 'kanji' && sec.isOverlayOpen() && sec.selectedItem.kanji === '水', 'vocabulary card returns to the Kanji page');
    // Verbs that differ only in transitivity say so.
    await app.workspace.openRelated('kanji', item => item.kanji === '開');
    const verbs = Object.fromEntries([...d.querySelectorAll('#detail-kun .reading-item')].map(row => [row.querySelector('.kana').textContent, (row.querySelector('.reading-grammar') || {}).textContent]));
    assert.deepEqual([verbs['あ.ける'], verbs['あ.く']], [' · transitiv', ' · intransitiv']);
    sec.dom.overlay.querySelector('.detail-back').click();
    await until(() => sec.isOverlayOpen() && sec.selectedItem.kanji === '水' && d.querySelector('#detail-vocab .kanji-vocab-link'), 'Back from another Kanji page');
    d.querySelector('#detail-vocab .kanji-vocab-link').click();
    await until(() => app.activeTab === 'vocab' && vocab.isOverlayOpen() && vocab.selectedItem.word.includes('水'), 'listed word opens its vocabulary card');
    w.history.back();
    await until(() => app.activeTab === 'kanji' && sec.isOverlayOpen(), 'second return to the Kanji page');
    sec.dom.overlay.querySelector('.detail-back').click();
    await until(() => app.activeTab === 'vocab' && !vocab.isOverlayOpen(), 'Kanji page returns to the vocabulary list');

    // The same selection survives all requested responsive breakpoints.
    vocab.dom.grid.querySelector('.entry-open').click();
    const resizeId = vocab.selectedItem.id;
    for (const width of [1920, 1440, 1024, 768, 390, 320, 1440]) {
      w.innerWidth = width; w.dispatchEvent(new w.Event('resize'));
      const panel = vocab.dom.overlay.querySelector('.detail-panel');
      assert.equal(vocab.selectedItem.id, resizeId);
      assert.equal(panel.getAttribute('role'), width >= 1280 ? 'complementary' : 'dialog');
      assert.equal(panel.getAttribute('aria-modal'), width >= 1280 ? null : 'true');
      assert.equal(d.querySelector('.workspace').inert, width < 1280);
    }
    w.innerWidth = 390; w.dispatchEvent(new w.Event('resize'));
    const buttons = Array.from(vocab.dom.overlay.querySelectorAll('button:not(:disabled)')).filter(el => !el.closest('.hidden, [hidden]'));
    const last = buttons[buttons.length - 1];
    const tab = key(w, last, 'Tab'); assert(tab.defaultPrevented, 'Dialog did not contain Tab focus');
    assert.equal(d.activeElement, vocab.dom.closeBtn);
    key(w, vocab.dom.closeBtn, 'Escape');
    assert(!vocab.isOverlayOpen());
    d.getElementById('nav-toggle').click(); assert(d.getElementById('sidebar').classList.contains('open'));
    key(w, d.querySelector('.tab-btn[aria-current]'), 'Escape');
    assert.equal(d.activeElement.id, 'nav-toggle');
    assert(!d.getElementById('sidebar').classList.contains('open'));
    w.innerWidth = 1440; w.dispatchEvent(new w.Event('resize'));

    vocab.dom.grid.querySelector('.entry-open').click();
    d.getElementById('help-open').click();
    key(w, d.getElementById('help-close'), 'Escape');
    assert(vocab.isOverlayOpen(), 'Closing Help also closed the reference');
    vocab.closeDetail();

    // Un-starring the open entry under "bookmarks only": previous and next step from where it was.
    vocab.dom.search.value = ''; vocab.filters.bookmarks = 'all'; vocab.applyFilters();
    const [starA, starB, starC] = vocab.filteredItems.slice(0, 3);
    w.localStorage.setItem('nihongo-bookmarks-vocab', JSON.stringify([starA.id, starB.id, starC.id]));
    vocab.filters.bookmarks = 'starred'; vocab.applyFilters();
    vocab.dom.grid.querySelectorAll('.entry-open')[1].click();
    vocab.dom.overlay.querySelector('.detail-bookmark-btn').click();
    assert.equal(vocab.filteredItems.length, 2);
    assert.equal(vocab.dom.overlay.querySelector('.detail-position').textContent, 'Nicht mehr in der Liste');
    assert(!vocab.dom.prevBtn.disabled && !vocab.dom.nextBtn.disabled, 'Un-starring stopped previous/next');
    vocab.dom.nextBtn.click();
    assert.equal(vocab.selectedItem, starC);
    assert.equal(vocab.dom.overlay.querySelector('.detail-position').textContent, '2 / 2');
    vocab.closeDetail();

    // Removing the last filtered bookmark keeps the detail valid and provides recovery.
    vocab.dom.search.value = ''; vocab.filters.bookmarks = 'all'; vocab.applyFilters();
    const item = vocab.filteredItems[0];
    w.localStorage.setItem('nihongo-bookmarks-vocab', JSON.stringify([item.id]));
    vocab.filters.bookmarks = 'starred'; vocab.applyFilters();
    vocab.dom.grid.querySelector('.entry-open').click();
    vocab.dom.overlay.querySelector('.detail-bookmark-btn').click();
    assert.equal(vocab.filteredItems.length, 0);
    assert(vocab.dom.noResults.textContent.includes('Noch keine Lesezeichen'));
    assert(vocab.isOverlayOpen()); vocab.closeDetail();
    assert.equal(d.activeElement, vocab.dom.search);
    vocab.dom.summary.querySelector('.filter-reset').click();

    app.switchTab('grammar'); await app.ensureSectionLoaded('grammar'); await app.ensureGrammarLessonsLoaded();
    w.Lessons.setView('lessons');
    d.getElementById('gl-search').value = 'Vorwand';
    d.getElementById('gl-search').dispatchEvent(new w.Event('input', { bubbles: true }));
    w.Lessons.open('lesson-n1-pretext');
    assert.equal(d.getElementById('grammar-lessons').classList.contains('hidden'), true);
    assert(d.getElementById('lesson-reader').textContent.includes('Muster nachschlagen'));
    w.scrollY = 420;
    d.querySelector('#lesson-reader [data-grammar-reference]').click();
    assert(app.sections.grammar.isOverlayOpen());
    assert.equal(d.querySelector('#grammar-detail-overlay .detail-back').textContent, '← Zurück zur Lektion');
    app.sections.grammar.closeDetail();
    await until(() => !app.sections.grammar.isOverlayOpen(), 'lesson reference Back');
    assert.equal(w.Lessons.selected, 'lesson-n1-pretext');
    assert.equal(w.scrollY, 420);
    assert.equal(d.getElementById('gl-search').value, 'Vorwand');
    // Lesson and grammar examples take furigana from example-furigana.js.
    assert(d.querySelector('#lesson-reader .gl-example-jp.has-furigana ruby rt'), 'Lesson example without furigana');
    const grammarWithFurigana = app.sections.grammar.allItems.find(g => g.examples.some(ex => w.EXAMPLE_FURIGANA[ex.japanese]));
    app.sections.grammar.config.openDetail(grammarWithFurigana, app.sections.grammar.dom, app.sections.grammar);
    assert(d.querySelector('#grammar-detail-examples .grammar-example-jp.has-furigana rt'), 'Grammar example without furigana');

    app.switchTab('vocab');
    await app.ensureVocabDetailsLoaded();
    const parcel = vocab.allItems.find(v => v.word === '届く');
    vocab.config.openDetail(parcel, vocab.dom, vocab);
    const parcelExample = d.querySelector('#vocab-detail-examples .grammar-example-jp.has-furigana');
    assert(parcelExample, 'Vocabulary example without furigana');
    const baseText = parcelExample.cloneNode(true);
    baseText.querySelectorAll('rt').forEach(rt => rt.remove());
    assert.equal(baseText.textContent, parcel.examples[0].japanese, 'Ruby changed the sentence text');
    assert.deepEqual([...parcelExample.querySelectorAll('ruby')].map(r => r.firstChild.textContent + ':' + r.querySelector('rt').textContent),
      parcel.examples[0].furigana.split('|').map((reading, i) => parcel.examples[0].japanese.match(/[㐀-䶿一-鿿豈-﫿々〆〇ヶ]+/g)[i] + ':' + reading));
    assert.equal(parcelExample.lang, 'ja');
    // Readings that no longer line up with an edited sentence show the plain sentence.
    assert.equal(w.getFuriganaSegments('日本語', 'に|ほん'), null);
    const romajiLine = d.querySelector('#vocab-detail-examples .grammar-example-romaji');
    for (const aid of ['furigana', 'romaji']) {
      const toggle = d.getElementById(aid + '-toggle');
      assert.equal(toggle.getAttribute('aria-pressed'), 'true');
      toggle.click();
      assert.equal(d.documentElement.getAttribute('data-' + aid), 'off');
      assert.equal(toggle.getAttribute('aria-pressed'), 'false');
      assert.equal(toggle.querySelector('.sound-state').textContent, 'Aus');
      assert.equal(w.localStorage.getItem('nihongo-example-' + aid), 'off');
      toggle.click();
      assert.equal(d.documentElement.getAttribute('data-' + aid), null);
      assert.equal(w.localStorage.getItem('nihongo-example-' + aid), 'on');
    }
    assert(romajiLine.isConnected, 'Toggling a reading aid re-rendered the examples');
    const conjugationFixtures = [
      ['愛する', 'potential', 'あいせる'], ['問う', 'te', 'とうて'],
      ['発表', 'polite', 'はっぴょうします'], ['揺する', 'polite', 'ゆすります'],
      ['演ずる', 'polite', 'えんじます'], ['ある', 'negative', 'ない'],
      ['宥す', 'te', 'ゆるして'], ['なだめる', 'polite', 'なだめます']
    ];
    for (const [word, form, expected] of conjugationFixtures) {
      const item = vocab.allItems.find(v => v.word === word);
      assert(item, word);
      vocab.config.openDetail(item, vocab.dom, vocab);
      d.getElementById('conjugation-header').click();
      assert.equal(d.querySelector('[data-conjugation-form="' + form + '"] .conj-form').textContent, expected);
      if (word === 'ある') assert(!d.querySelector('[data-conjugation-form="potential"]'));
      if (word === '愛する') assert(d.querySelector('[data-conjugation-form="negative"] .conj-form').textContent.includes('あいしない'));
    }
    for (const word of ['今すぐ']) {
      vocab.config.openDetail(vocab.allItems.find(v => v.word === word), vocab.dom, vocab);
      assert(d.getElementById('vocab-conjugation-section').classList.contains('hidden'));
    }
    const forgiving=vocab.allItems.find(v=>v.id==='vocab-n1:2987');
    assert.equal(forgiving.reading,'ゆるす');
    vocab.dom.search.value='ゆるす'; vocab.filters.level='N1'; vocab.applyFilters();
    assert(vocab.filteredItems.some(v=>v.id===forgiving.id),'Corrected reading missing from search');
    vocab.dom.search.value='いくつ'; vocab.filters.level='N5'; vocab.applyFilters();
    const quantity=vocab.allItems.find(v=>v.id==='vocab-n3:2933');
    assert(vocab.filteredItems.includes(quantity),'Corrected level/alias missing');
    vocab.config.openDetail(vocab.allItems.find(v=>v.pitch==null&&!v.pitchNote&&!v.pitchBase&&!v.pitchParts),vocab.dom,vocab);
    assert(d.getElementById('vocab-detail-pitch').classList.contains('hidden'),'Unknown pitch diagram visible');
    vocab.config.openDetail(vocab.allItems.find(v=>v.word==='明るい'),vocab.dom,vocab);
    assert.equal(d.querySelectorAll('#vocab-detail-pitch .pitch-svg').length,2,'Attested alternative missing');
    assert(d.getElementById('vocab-detail-pitch').textContent.includes('Auch belegt'));
    const pitchBase = vocab.allItems.find(v=>v.word==='明るい');
    const pitchEvidence = patterns => [{ match: { word: pitchBase.word, reading: pitchBase.reading }, patterns }];
    const pitchCases = [
      [{ pitch: 0, pitchVariants: [], pitchProvenance: pitchEvidence([0]) }, 1, false, false, true],
      [{ pitch: 0, pitchVariants: [1, 2, 1, 99], pitchProvenance: pitchEvidence([0, 1, 99]) }, 2, false, false, true],
      [{ pitch: 0, pitchProvenance: [] }, 0, true, false, false],
      [{ pitch: 0, pitchProvenance: [{ match: { word: '別', reading: pitchBase.reading }, patterns: [0] }] }, 0, true, false, false],
      [{ pitch: 0, pitchProvenance: [{ match: { word: pitchBase.word, reading: 'べつ' }, patterns: [0] }] }, 0, true, false, false],
      [{ pitch: 0, pitchProvenance: pitchEvidence([1]), pitchVariants: [1] }, 1, true, false, false],
      ...[99, -1, 1.5, '0'].map(pitch => [{ pitch, pitchProvenance: pitchEvidence([pitch]) }, 0, true, false, false]),
      [{ pitch: 0, reading: '', pitchProvenance: [{ match: { word: pitchBase.word, reading: '' }, patterns: [0] }] }, 0, true, false, false],
      [{ pitch: null }, 0, false, true, false],
      [{ pitch: undefined }, 0, false, true, false],
      [{ pitch: 0, pitchVariants: [], pitchProvenance: pitchEvidence([0]) }, 1, false, false, true]
    ];
    for (const [changes, diagrams, unverified, hidden, badge] of pitchCases) {
      const item = Object.assign({}, pitchBase, { pitchVariants: [] }, changes);
      vocab.config.openDetail(item, vocab.dom, vocab);
      const container = d.getElementById('vocab-detail-pitch');
      assert.equal(container.querySelectorAll('.pitch-svg').length, diagrams);
      assert.equal(container.textContent.includes('Tonhöhenakzent nicht verifiziert.'), unverified);
      assert.equal(container.classList.contains('hidden'), hidden);
      assert.equal(container.querySelectorAll('.pitch-alternative').length, diagrams - (badge ? 1 : 0));
      assert.equal(!!vocab.config.createCard(item, 0, vocab).querySelector('.pitch-line'), badge);
    }
    // Cards without a pitch of their own (scripts/vocabulary-pitch/notes.json): a note for bound pieces, the
    // labelled base-word accent for X+する; a verified pitch of the card itself still wins.
    const unknownPitch = Object.assign({}, pitchBase, { pitch: null, pitchVariants: [], pitchProvenance: [] });
    vocab.config.openDetail(Object.assign({}, unknownPitch, { pitchNote: 'particle' }), vocab.dom, vocab);
    let pitchPanel = d.getElementById('vocab-detail-pitch');
    assert(!pitchPanel.classList.contains('hidden') && pitchPanel.querySelector('.pitch-note').textContent.startsWith('Partikel:'), 'Particle pitch note missing');
    assert.equal(pitchPanel.querySelectorAll('.pitch-svg').length, 0);
    vocab.config.openDetail(Object.assign({}, unknownPitch, { pitchBase: { word: '検問', reading: 'けんもん', patterns: [0, 1] } }), vocab.dom, vocab);
    assert.equal(pitchPanel.querySelector('.pitch-base-label').textContent, 'Akzent des Grundworts 検問 (ohne する):');
    assert.equal(pitchPanel.querySelectorAll('.pitch-svg').length, 2, 'Base accent and its alternative missing');
    vocab.config.openDetail(Object.assign({}, unknownPitch, { pitchNote: 'unknown-kind' }), vocab.dom, vocab);
    assert(pitchPanel.classList.contains('hidden'), 'Unknown pitch note kind shown');
    // Phrases (scripts/vocabulary-pitch/parts.json): the accents of their words, each linking to its card.
    vocab.config.openDetail(Object.assign({}, unknownPitch, { pitchParts: [{ id: pitchBase.id, word: pitchBase.word, reading: pitchBase.reading, patterns: [0] }, { id: 'x', word: '気', reading: 'き', patterns: [0] }] }), vocab.dom, vocab);
    assert(pitchPanel.querySelector('.pitch-base-label').textContent.startsWith('Akzente der Wörter darin'), 'Phrase part label missing');
    assert.deepEqual([...pitchPanel.querySelectorAll('.pitch-part-word')].map(b => b.textContent), [pitchBase.word, '気']);
    assert.equal(pitchPanel.querySelectorAll('.pitch-svg').length, 2, 'Phrase part accents missing');
    vocab.config.openDetail(Object.assign({}, pitchBase, { pitchNote: 'particle' }), vocab.dom, vocab);
    assert(!pitchPanel.querySelector('.pitch-note') && pitchPanel.querySelectorAll('.pitch-svg').length >= 1, 'Own pitch hidden by a note');
    // Old saved IDs and deep links resolve through an explicit merge redirect.
    const retired='vocab-n1:retired-fixture';
    w.VOCAB_RUNTIME.completionRedirects[retired]=forgiving.id;
    w.localStorage.setItem('nihongo-bookmarks-vocab',JSON.stringify([retired]));
    assert(w.isBookmarked('vocab',forgiving.id));
    w.toggleBookmark('vocab',forgiving.id);
    assert(!w.isBookmarked('vocab',forgiving.id));
    w.location.hash='#vocab/'+encodeURIComponent(retired);
    await until(()=>vocab.selectedItem?.id===forgiving.id && vocab.isOverlayOpen(),'retired vocabulary deep link');
    delete w.VOCAB_RUNTIME.completionRedirects[retired];
    vocab.closeDetail(); vocab.filters.level='all'; vocab.dom.search.value=''; vocab.applyFilters();
    // A mixed source group must remain two independently navigable study entries.
    const roe=vocab.allItems.find(v=>v.id==='vocab-n5:correction:ikura-roe');
    const price=vocab.allItems.find(v=>v.id==='vocab-n3:2932');
    assert(roe && price && roe!==price);
    vocab.dom.search.value='いくら';vocab.applyFilters();
    assert(vocab.filteredItems.includes(roe) && vocab.filteredItems.includes(price),'Homophone search lost a distinct sense');
    // Each sense keeps its own level on independent evidence: the price question is N5 on the
    // JLPT list, the roe card N4 by editorial level (scripts/vocabulary-levels/editorial.json).
    vocab.filters.level='N5';vocab.applyFilters();
    assert(!vocab.filteredItems.includes(roe) && vocab.filteredItems.includes(price),'Calibrated N5 sense missing');
    vocab.filters.level='N4';vocab.applyFilters();
    assert(vocab.filteredItems.includes(roe),'Editorial N4 sense missing');
    vocab.filters.level='all';vocab.applyFilters();
    const evidenceSelect=d.getElementById('vocab-evidence-select');
    assert.equal(evidenceSelect.closest('label').querySelector('span').textContent,'Level-Beleg');
    evidenceSelect.value='estimate';evidenceSelect.dispatchEvent(new w.Event('change',{bubbles:true}));
    assert(vocab.filteredItems.includes(roe) && !vocab.filteredItems.includes(price),'Separate level evidence was collapsed');
    assert(d.querySelector('.filter-summary[data-section="vocab"] .filter-summary-text').textContent.includes('Geschätzte Level'));
    evidenceSelect.value='backed';evidenceSelect.dispatchEvent(new w.Event('change',{bubbles:true}));
    assert(!vocab.filteredItems.includes(roe) && vocab.filteredItems.includes(price),'Backed-level filter is wrong');
    evidenceSelect.value='all';evidenceSelect.dispatchEvent(new w.Event('change',{bubbles:true}));
    vocab.config.openDetail(price,vocab.dom,vocab);
    assert(d.getElementById('vocab-detail-level-source').textContent.startsWith('Level-Quelle: '),'Level source missing');
    assert(!d.getElementById('vocab-detail-level').classList.contains('estimated'));
    vocab.config.openDetail(roe,vocab.dom,vocab);
    assert(d.getElementById('vocab-detail-level-source').textContent.includes('geschätzt'),'Estimate note missing');
    assert(d.getElementById('vocab-detail-level').classList.contains('estimated'));
    vocab.closeDetail();
    w.location.hash='#vocab/'+encodeURIComponent(roe.id);
    await until(()=>vocab.selectedItem?.id===roe.id && vocab.isOverlayOpen(),'new addition deep link');
    assert.equal(d.querySelectorAll('#vocab-detail-pitch .pitch-svg').length,2);
    vocab.dom.overlay.querySelector('.detail-bookmark-btn').click();
    assert(w.isBookmarked('vocab',roe.id) && !w.isBookmarked('vocab',price.id),'Bookmark crossed homonymous senses');
    vocab.dom.overlay.querySelector('.detail-bookmark-btn').click();
    vocab.closeDetail();vocab.filters.level='all';vocab.dom.search.value='';vocab.applyFilters();

    app.switchTab('counters'); await app.ensureSectionLoaded('counters');
    assert(!d.getElementById('counters-tab').classList.contains('numbers-view'));
    d.querySelector('[data-counter-view="numbers"]').click();
    assert(d.getElementById('counters-tab').classList.contains('numbers-view'));
    assert(d.getElementById('random-btn').hidden);
    activate(w, d.querySelector('.counters-numbers-header'));
    assert.equal(d.querySelector('.counters-numbers-header').getAttribute('aria-expanded'), 'false');

    app.switchTab('quiz'); await app.ensureSectionLoaded('quiz');
    await until(() => d.querySelector('.quiz-home-card.browse'), 'quiz home');
    activate(w, d.querySelector('.quiz-home-card.browse'));
    await delay(10);
    const choices = d.querySelectorAll('.quiz-choice-btn');
    activate(w, choices[0]); activate(w, choices[1]);
    assert(!choices[0].classList.contains('selected'));
    assert(choices[1].classList.contains('selected'));
    assert(!choices[1].disabled);
    const type = d.getElementById('quiz-type-select');
    assert(!key(w, type, '1').defaultPrevented, 'Quiz stole a select key');
    assert(!key(w, type, 'Enter', { isComposing: true }).defaultPrevented);
    assert(!d.querySelector('.quiz-feedback'));
    const tally = d.getElementById('quiz-session-tally');
    assert(tally.hidden, 'No session tally before an answer');
    d.getElementById('quiz-reveal-btn').click();
    assert(d.querySelector('.quiz-feedback').textContent.includes('Richtige Antwort:'));
    assert(!tally.hidden && /^In dieser Sitzung: [01] von 1 richtig$/.test(tally.textContent), tally.textContent);
    assert(choices[1].disabled);
    assert.equal(d.activeElement.id, 'quiz-next-btn');
    // After answering, digits still belong to the question instead of switching sections.
    assert(key(w, d.body, '1').defaultPrevented); assert.equal(app.activeTab, 'quiz');
    d.getElementById('quiz-next-btn').click(); await delay(10);
    assert(d.activeElement.matches('.quiz-prompt'), 'New question focus was not announced');
    type.value = 'conjugation'; type.dispatchEvent(new w.Event('change', { bubbles: true }));
    await delay(10);
    assert.equal(d.querySelectorAll('.quiz-choice-btn').length, 4);
    d.getElementById('quiz-reveal-btn').click();
    assert(/ von 1 richtig$/.test(tally.textContent), 'Revealing without an answer is not counted');
    assert(d.querySelector('.quiz-explanation').textContent.trim());
    assert(!/[\u3400-\u9faf]/.test(d.querySelector('.quiz-explanation').textContent));
    // Gap answers explain every wrong choice with its reviewed reason, and only once resolved.
    d.getElementById('quiz-next-btn').click(); await delay(10);
    type.value = 'grammarCloze'; type.dispatchEvent(new w.Event('change', { bubbles: true }));
    await delay(10);
    assert(!d.querySelector('.quiz-choice-notes'), 'Reasons were shown before the answer');
    d.getElementById('quiz-reveal-btn').click();
    const notes = d.querySelectorAll('.quiz-choice-notes li');
    assert.equal(notes.length, 3, 'Every wrong gap answer needs its reason');
    const correctChoice = d.querySelector('.quiz-choice-btn.correct .quiz-choice-text').textContent;
    assert(![...notes].some(li => li.querySelector('.quiz-choice-note-answer').textContent === correctChoice));
    assert(notes[0].textContent.split(' — ')[1].trim(), 'Empty reason');
    d.getElementById('quiz-next-btn').click(); await delay(10);
    assert(!d.querySelector('.quiz-choice-notes'), 'Next question inherited the previous reasons');
    d.querySelector('.quiz-btn-back').click();
    activate(w, d.querySelector('.quiz-home-card.test'));
    activate(w, d.querySelector('.quiz-test-level-card'));
    assert.equal(intervals.size, 0);
    assert(!w.QuizModule.isTestActive());
    activate(w, d.getElementById('quiz-start-test'));
    assert(w.QuizModule.isTestActive()); assert.equal(intervals.size, 1);
    w.confirm = () => false;
    d.querySelector('.quiz-exit').click();
    assert(w.QuizModule.isTestActive()); assert.equal(intervals.size, 1);
    app.switchTab('kana'); assert.equal(app.activeTab, 'quiz');
    w.history.back(); await delay(150);
    assert.equal(app.activeTab, 'quiz'); assert.equal(w.location.hash, '#quiz'); assert.equal(intervals.size, 1);
    w.confirm = () => true;
    app.switchTab('kana');
    assert.equal(app.activeTab, 'kana'); assert(!w.QuizModule.isTestActive()); assert.equal(intervals.size, 0);
    app.switchTab('quiz');
    d.querySelector('.quiz-home-card.test').click(); d.getElementById('quiz-start-test').click();
    w.history.back();
    await until(() => app.activeTab === 'kana', 'confirmed timed exit through history');
    assert.equal(intervals.size, 0);
    assert.equal(w.localStorage.getItem('nihongo-quiz-v1'), null, 'A test ended early is not saved; practice stores nothing');

    // The JLPT sort starts at N5; number keys follow the sidebar, also beside the open kanji page.
    const kanjiSection = app.sections.kanji;
    app.switchTab('kanji'); await app.ensureSectionLoaded('kanji');
    Object.keys(kanjiSection.filters).forEach(name => { kanjiSection.filters[name] = 'all'; });
    kanjiSection.dom.search.value = ''; kanjiSection.currentSort = 'jlpt'; kanjiSection.applyFilters();
    assert(kanjiSection.filteredItems.some(k => k.jlpt === 'N1'), 'Sort check needs every level');
    assert.equal(kanjiSection.filteredItems[0].jlpt, 'N5', 'JLPT sort must start with N5');
    kanjiSection.dom.grid.querySelector('.entry-open').click();
    assert(kanjiSection.isOverlayOpen() && kanjiSection.dom.overlay.classList.contains('as-page'));
    key(w, d.body, '3'); assert.equal(app.activeTab, 'counters');
    key(w, d.body, '8'); assert.equal(app.activeTab, 'reading');
    key(w, d.body, '0'); assert.equal(app.activeTab, 'quiz');
    app.switchTab('kana');

    // Curated examples remain readable without a full kanji entry and link only known entries.
    app.switchTab('radicals'); await app.ensureSectionLoaded('radicals');
    const radicalSection=app.sections.radicals;
    const affected=radicalSection.allItems.filter(r=>r.exampleDetails);
    assert.equal(affected.length,13);
    for(const radical of affected){
      const index=radicalSection.filteredItems.findIndex(r=>r.number===radical.number);
      radicalSection.openDetail(index);
      const examples=d.getElementById('radical-detail-examples');
      assert(!d.getElementById('radical-detail-examples-section').classList.contains('hidden'));
      assert.equal(examples.children.length,radical.examples.length);
      for(const character of radical.examples){
        const detail=radical.exampleDetails[character];
        assert(examples.textContent.includes(detail.reading));assert(examples.textContent.includes(detail.meaning));
        const button=examples.querySelector('[data-kanji="'+character+'"]');
        const exists=kanjiSection.allItems.some(k=>k.kanji===character);
        assert.equal(Boolean(button),exists,'Unknown example creates a broken link: '+character);
      }
    }
    radicalSection.openDetail(radicalSection.filteredItems.findIndex(r=>r.number===193));
    const linkedExample=d.querySelector('#radical-detail-examples [data-kanji="隔"]');
    activate(w,linkedExample);
    await until(()=>app.activeTab==='kanji'&&kanjiSection.selectedItem?.kanji==='隔','curated radical keyboard link');
    app.switchTab('radicals');
    radicalSection.openDetail(radicalSection.filteredItems.findIndex(r=>r.number===1));
    assert(d.getElementById('radical-detail-examples-section').classList.contains('hidden'),'Previous radical metadata leaked');
    assert.equal(d.getElementById('radical-detail-examples').children.length,0);
    app.switchTab('kana');

    // Shortcut modifiers and Japanese IME composition must never change sections.
    key(w, d.body, '3', { ctrlKey: true }); key(w, d.body, '4', { isComposing: true });
    assert.equal(app.activeTab, 'kana');
    assert.equal(errors.length, 0, errors.map(String).join('\n'));

    app.setRadicalFilter('氵', 'Wasser');
    app.switchTab('vocab'); vocab.dom.search.value = 'Wasser'; vocab.applyFilters(); vocab.dom.grid.querySelector('.entry-open').click();
    const refreshHash = w.location.hash, refreshId = vocab.selectedItem.id;
    app.workspace.save();
    const refreshed = await boot(refreshHash, w.sessionStorage.getItem('nihongo-workspace'), true);
    try {
      assert.equal(refreshed.w.app.activeTab, 'vocab');
      assert.equal(refreshed.w.app.sections.vocab.selectedItem.id, refreshId);
      assert.equal(refreshed.w.app.sections.vocab.dom.search.value, 'Wasser');
      assert.equal(refreshed.d.documentElement.dataset.theme, 'dark');
      assert.equal(refreshed.w.app.activeRadical, '氵', 'The kanji component filter survives a refresh');
      assert.equal(refreshed.errors.length, 0);
    } finally { refreshed.dom.window.close(); }
    const invalid = await boot('#kanji/missing-entry');
    try {
      assert.equal(invalid.w.app.activeTab, 'kanji');
      assert.equal(invalid.w.location.hash, '#kanji');
      assert(!invalid.w.app.sections.kanji.isOverlayOpen());
      assert(invalid.d.getElementById('route-message').textContent.includes('nicht gefunden'));
    } finally { invalid.dom.window.close(); }
    // A consolidated grammar point still answers to its retired ID.
    const legacy = await boot('#grammar/n1-kiwamari-nai');
    try {
      await until(() => legacy.w.app.sections.grammar.selectedItem?.id === 'n1-kiwamarinai', 'retired grammar deep link');
      assert(!legacy.d.getElementById('route-message').textContent.includes('nicht gefunden'));
    } finally { legacy.dom.window.close(); }
  } finally { dom.window.close(); }
  console.log('UI regressions passed: bookmarks, native controls, focus, history, related entries, Kanji-to-vocabulary links, lessons, responsive semantics, timed exit and refresh.');
}
run().catch(e => { console.error(e.stack); process.exitCode = 1; });
