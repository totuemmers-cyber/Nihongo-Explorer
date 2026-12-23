/* Global search (global-search.js): opening and closing, results per section, "show all" with the
   same entries as the section, opening entries and lessons, loading without the vocabulary
   details, a failed load with retry, the reason a result outside its row matched, and the
   entries opened last. */
const assert = require('node:assert/strict');
const { delay, until, installStubs, openPage, LocalResources } = require('./dom-harness.cjs');

const SECTIONS = ['vocab', 'kanji', 'grammar', 'onomatopoeia', 'counters', 'radicals'];

function helpers(w, d) {
  const overlay = d.getElementById('search-overlay');
  const input = d.getElementById('global-search-input');
  const key = (target, k, options = {}) =>
    target.dispatchEvent(new w.KeyboardEvent('keydown', Object.assign({ key: k, bubbles: true, cancelable: true }, options)));
  const isOpen = () => !overlay.classList.contains('hidden');
  const loaded = () => SECTIONS.every(n => w.app.sections[n].isLoaded) && w.__grammarLessonsInitialized;
  async function search(text) {
    input.value = text;
    input.dispatchEvent(new w.Event('input', { bubbles: true }));
    await delay(160);
  }
  const group = name => d.querySelector('.gs-group[data-source="' + name + '"]');
  const count = name => Number(group(name).querySelector('.gs-group-count').textContent);
  const mains = name => [...group(name).querySelectorAll('.gs-main')].map(el => el.textContent);
  const status = () => d.getElementById('global-search-status').textContent;
  return { overlay, input, key, isOpen, loaded, search, group, count, mains, status };
}

async function english() {
  const requested = [];
  const resources = new LocalResources({ intercept: name => { requested.push(name); return null; } });
  const { w, d, errors } = openPage({ hash: '#kana', resources, beforeParse: w => installStubs(w, { lang: 'en' }) });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot');
    const s = helpers(w, d);

    // "/" on a tab without its own search opens the dialog; the data loads in the background.
    d.getElementById('page-title').focus();
    s.key(d.activeElement, '/');
    assert(s.isOpen(), '/ on the kana tab opens the global search');
    assert.equal(d.activeElement, s.input);
    // The panel opens in place of the sidebar box: no heading, its name only for screen readers.
    assert.equal(d.querySelector('.search-panel').getAttribute('aria-label'), 'Search everything');
    assert.equal(d.querySelector('.search-panel h2'), null);
    assert.match(s.status(), /^Searches vocabulary, kanji, grammar, lessons, onomatopoeia, counters and radicals\./);
    await until(s.loaded, 'all sections and the lessons load', 30000);
    await until(() => !/Loading content/.test(s.status()), 'loading note clears');
    // The list is enough; the 18 MB of vocabulary details stay for a card or the tab.
    assert.equal(w.app.vocabDetailsLoaded, false);
    assert(!requested.some(name => /vocab-runtime-details/.test(name)), 'vocabulary details were not requested');
    assert.equal(w.app.activeTab, 'kana', 'Loading does not change the view');

    // One query, every section: the exact matches come first.
    await s.search('水');
    assert.equal(d.querySelector('.gs-group').dataset.source, 'vocab', 'Ties keep the section order');
    assert.equal(s.mains('vocab')[0], '水');
    assert.equal(s.mains('kanji')[0], '水');
    assert.equal(s.mains('radicals')[0], '水');
    assert(d.querySelectorAll('.gs-group .gs-result').length <= 5 * 7);
    for (const g of d.querySelectorAll('.gs-group')) assert(g.querySelectorAll('.gs-result').length <= 5);
    assert.match(s.status(), /^\d+ results$/);
    assert.equal(d.querySelector('.gs-group-title').firstChild.textContent.trim(), 'Vocabulary');

    // Arrow keys move from the field through the results and back.
    s.key(s.input, 'ArrowDown');
    assert.equal(d.activeElement, d.querySelector('.gs-result'));
    s.key(d.activeElement, 'ArrowUp');
    assert.equal(d.activeElement, s.input);
    // Page shortcuts stay out of the dialog: a digit does not switch the section.
    s.key(s.input, '3');
    assert.equal(w.app.activeTab, 'kana');

    // Meanings rank by words: "to eat" before "treatment" or "Seattle".
    await s.search('eat');
    assert.equal(d.querySelector('.gs-group').dataset.source, 'vocab');
    assert.equal(s.mains('vocab')[0], '食べる');
    assert.equal(s.mains('kanji')[0], '食');
    // Latin queries match at word starts only: no "death", "meat" or "feather" for "eat".
    const titles = name => [...s.group(name).querySelectorAll('.gs-title')].map(el => el.textContent);
    assert(!titles('kanji').some(t => /death|meat|feather/.test(t)), 'eat only at word starts');
    // A meaning before the same letters as romaji (take: 取る before 竹), the main sense before a
    // later one (fast: 速い before 早い "early; fast"), a plain meaning before one with a bracket
    // (取る "to take" before 撮る "to take (a photo)"), the card before its duplicate spelling (川, 河).
    for (const [query, word, kanji] of [['take', '取る', '取'], ['go', '行く', '行'], ['do', 'する'], ['rain', '雨', '雨'], ['fast', '速い'],
      ['river', '川', '川'], ['time', '時']]) {
      await s.search(query);
      assert.equal(s.mains('vocab')[0], word, query);
      if (kanji) assert.equal(s.mains('kanji')[0], kanji, query + ' (kanji)');
    }
    await s.search('take');
    assert(s.mains('vocab').indexOf('撮る') > s.mains('vocab').indexOf('取る'), 'take: plain meaning first');
    // The section's own search ranks the same way.
    const page = w.app.sections.vocab;
    page.dom.search.value = 'take';
    page.applyFilters();
    assert.deepEqual(Array.from(page.filteredItems.slice(0, 5), v => v.word), s.mains('vocab'), 'take: vocabulary tab as the dialog');
    page.dom.search.value = '';
    page.applyFilters();

    // Learner input: romaji forms and other spellings, full-width letters, kana in the other
    // script, vowel length, and a word that is also English.
    for (const [query, word] of [['tabemasu', '食べる'], ['tabeta', '食べる'], ['tabete imasu', '食べる'], ['shimbun', '新聞'],
      ['tukue', '机'], ['syasin', '写真'], ['ｔａｂｅｒｕ', '食べる'], ['すまほ', 'スマホ'], ['ookii', '大きい'], ['kite', '凧']]) {
      await s.search(query);
      assert.equal(s.group('vocab') && s.mains('vocab')[0], word, query);
    }
    await s.search('tabemasu');
    assert.match(s.group('vocab').querySelector('.gs-inflection').textContent, /tabemasu ← Polite/);
    // Grammar terms in Latin letters; several words: the phrase or every word.
    await s.search('te form');
    assert.equal(titles('lessons')[0], 'The て-form');
    await s.search('nakereba naranai');
    assert.equal(s.mains('grammar')[0], '～なければならない');
    await s.search('train station');
    const vocabTotal = s.count('vocab');
    const vocabSection = w.app.sections.vocab;
    vocabSection.dom.search.value = 'train station';
    vocabSection.applyFilters();
    assert.equal(vocabSection.filteredItems.length, vocabTotal, 'The tab finds the same words');
    vocabSection.dom.search.value = '';
    vocabSection.applyFilters();
    // Each word alone is one click away.
    assert.deepEqual([...d.querySelectorAll('.gs-term')].map(el => el.textContent), ['train', 'station']);
    d.querySelectorAll('.gs-term')[1].click();
    assert.equal(s.input.value, 'station');
    assert.equal(s.mains('vocab')[0], '駅');
    // One Latin letter is no query; one kanji is.
    await s.search('a');
    assert.equal(d.querySelectorAll('.gs-group').length, 0);
    assert.equal(s.status(), 'Please type at least two letters.');
    await s.search('水');

    // "Show all" opens the section with the query and the filters reset: the same entries.
    const kanjiTotal = s.count('kanji');
    assert(kanjiTotal > 5, 'Enough kanji contain 水 for "show all": ' + kanjiTotal);
    s.group('kanji').querySelector('.gs-more').click();
    assert(!s.isOpen());
    await until(() => w.app.activeTab === 'kanji', 'kanji tab');
    assert.equal(w.app.sections.kanji.dom.search.value, '水');
    assert.equal(w.app.sections.kanji.filteredItems.length, kanjiTotal);
    assert.equal(w.location.hash, '#kanji');

    // A section that filters by substring: grammar, with a level filter set beforehand.
    d.querySelector('.tab-btn[data-tab="grammar"]').click();
    d.querySelector('.grammar-level[data-glevel="N1"]').click();
    assert.equal(w.app.sections.grammar.filters.level, 'N1');
    s.key(d.body, 'k', { ctrlKey: true });
    assert(s.isOpen(), 'Ctrl+K opens the search');
    await s.search('から');
    assert.equal(s.mains('grammar')[0], 'から', 'The pattern itself ranks first');
    const grammarTotal = s.count('grammar');
    s.group('grammar').querySelector('.gs-more').click();
    await until(() => w.app.sections.grammar.dom.search.value === 'から', 'grammar query');
    assert.equal(w.app.sections.grammar.filters.level, 'all', 'The level filter was reset');
    assert.equal(w.app.sections.grammar.filteredItems.length, grammarTotal);
    assert.equal(w.app.sections.grammar.filteredItems[0].pattern, 'から', 'The tab ranks its search like the dialog');

    // Enter opens the best match like a cross-reference; "← Back" returns to the search's origin.
    s.key(d.body, 'k', { ctrlKey: true });
    await s.search('taberu');
    assert.equal(d.querySelector('.gs-group').dataset.source, 'vocab');
    assert.equal(s.mains('vocab')[0], '食べる');
    s.key(s.input, 'Enter');
    await until(() => w.app.activeTab === 'vocab' && !w.app.sections.vocab.dom.overlay.classList.contains('hidden'), 'vocab detail');
    assert(!s.isOpen());
    assert.equal(d.getElementById('vocab-detail-word').textContent, '食べる');
    await until(() => w.app.vocabDetailsLoaded && d.querySelector('#vocab-detail-examples .grammar-example, #vocab-detail-examples div'), 'details load for the card', 30000);
    const back = w.app.sections.vocab.dom.overlay.querySelector('.detail-back');
    assert(!back.hidden, 'The detail offers the way back');
    back.click();
    await until(() => w.app.activeTab === 'grammar', 'back to grammar');
    assert.equal(w.app.sections.grammar.dom.search.value, 'から');
    // ...and the search opens again where the entry was found, at its row.
    await until(() => s.isOpen() && s.input.value === 'taberu', 'search reopens after Back');
    await until(() => d.activeElement === s.group('vocab').querySelector('.gs-result'), 'focus on the row it came from');
    s.key(d.activeElement, 'Escape');
    assert(!s.isOpen());

    // Nothing found is not a dead end: an outside dictionary, and digits as kanji numerals.
    s.key(d.body, 'k', { ctrlKey: true });
    await s.search('ぴえん');
    assert.equal(d.querySelector('.gs-none a').href, 'https://jisho.org/search/' + encodeURIComponent('ぴえん'));
    // Found only inside other texts: no word of its own, so the outside dictionary is offered too.
    await s.search('スターフルーツ');
    assert(s.group('grammar'), 'Found inside a grammar example');
    assert.match(d.querySelector(".gs-none").textContent, /^No dictionary entry. Look up in: Jisho/);
    await s.search('3人');
    // A number with its counter is one part, read as a whole (japanese-lookup.js: counterReading).
    assert.equal(s.status(), 'Searched as “三人”. 三人 is read さんにん. 7 results');
    assert.equal(d.querySelector('.gs-breakdown .gs-group-title').textContent.trim(), 'Number with counter');
    s.key(s.input, 'Escape');
    // A tab's empty result offers the global search and the outside dictionary.
    const grammarSection = w.app.sections.grammar;
    grammarSection.dom.search.value = 'zzzqqq';
    grammarSection.applyFilters();
    const more = grammarSection.dom.noResults.querySelector('.no-results-more');
    assert(!more.hidden);
    assert.equal(more.querySelector('button').textContent, 'Search everything for “zzzqqq”');
    more.querySelector('button').click();
    assert(s.isOpen() && s.input.value === 'zzzqqq');
    s.key(s.input, 'Escape');
    grammarSection.dom.search.value = 'から';
    grammarSection.applyFilters();

    // Lessons: a title finds its lesson, which opens in the lesson reader.
    const lesson = w.GRAMMAR_LESSONS[12];
    s.key(d.body, 'k', { ctrlKey: true });
    await s.search(lesson.title);
    const result = [...s.group('lessons').querySelectorAll('.gs-result')].find(b => b.querySelector('.gs-title').textContent === lesson.title);
    assert(result, 'Lesson result for ' + lesson.title);
    assert.equal(s.group('lessons').querySelector('.gs-title').textContent, lesson.title, 'The exact title ranks first');
    result.click();
    await until(() => d.querySelector('#lesson-reader h2') && d.querySelector('#lesson-reader h2').textContent === lesson.title, 'lesson reader');
    assert.equal(w.Lessons.view, 'lessons');
    assert.equal(w.location.hash, '#grammar/lesson/' + lesson.id);

    // "Show all" lessons: the lesson index with the same query and count.
    s.key(d.body, 'k', { ctrlKey: true });
    await s.search('verb');
    const lessonTotal = s.count('lessons');
    assert(lessonTotal > 5, 'Enough lessons mention verbs: ' + lessonTotal);
    s.group('lessons').querySelector('.gs-more').click();
    await until(() => !d.getElementById('grammar-lessons').classList.contains('hidden'), 'lesson index');
    assert.equal(d.getElementById('gl-search').value, 'verb');
    assert.equal(w.Lessons.count, lessonTotal);
    assert.equal(d.getElementById('gl-count').textContent, lessonTotal + ' lessons');
    // In the lesson view, / goes to the lesson search, not to the dialog.
    d.getElementById('page-title').focus();
    s.key(d.activeElement, '/');
    assert(!s.isOpen());
    assert.equal(d.activeElement, d.getElementById('gl-search'));

    // No results, and Escape returns the focus to the button that opened the dialog.
    const opener = d.getElementById('global-search-open');
    opener.focus();
    opener.click();
    await s.search('zzzqqq');
    assert.equal(d.querySelectorAll('.gs-group').length, 0);
    assert.equal(s.status(), 'No results for “zzzqqq”.');
    s.key(s.input, 'Escape');
    assert(!s.isOpen());
    assert.equal(d.activeElement, opener);
    assert.equal(w.document.body.style.overflow, '');
    // The Esc button in the input row closes it the same way.
    opener.click();
    assert(s.isOpen());
    d.getElementById('global-search-close').click();
    assert(!s.isOpen());
    assert.equal(d.activeElement, opener);

    // A kanji you cannot type: a part finds the kanji built from it, and the picker in the kanji
    // tab narrows by every chosen part; parts that no longer combine are dimmed.
    opener.click();
    await s.search('氵');
    const sea = [...s.group('kanji').querySelectorAll('.gs-result')].find(r => r.querySelector('.gs-main').textContent !== '氵');
    assert.match(sea.querySelector('.gs-reason').textContent, /^Component: 氵/);
    s.key(s.input, 'Escape');
    d.querySelector('.tab-btn[data-tab="kanji"]').click();
    await delay(50);
    const kanji = w.app.sections.kanji;
    kanji.dom.search.value = '';
    kanji.applyFilters();
    const picker = d.getElementById('kanji-parts');
    picker.open = true;
    picker.dispatchEvent(new w.Event('toggle'));
    const part = p => picker.querySelector('.part-btn[data-part="' + p + '"]');
    assert(part('氵') && part('毎'), 'Parts in the picker');
    part('氵').click();
    assert(kanji.filteredItems.length > 100 && kanji.filteredItems.some(k => k.kanji === '海'));
    assert(picker.querySelectorAll('.part-btn.dim').length > 0, 'Parts that no longer combine are dimmed');
    part('毎').click();
    assert.deepEqual([...kanji.filteredItems].map(k => k.kanji), ['海']);
    assert.equal(part('毎').getAttribute('aria-pressed'), 'true');
    // The stroke count filter, and Reset clears both.
    const strokeSelect = d.getElementById('kanji-strokes-select');
    strokeSelect.value = '9';
    strokeSelect.dispatchEvent(new w.Event('change'));
    assert.deepEqual([...kanji.filteredItems].map(k => k.kanji), ['海'], '海 has nine strokes');
    strokeSelect.value = '2';
    strokeSelect.dispatchEvent(new w.Event('change'));
    assert.equal(kanji.filteredItems.length, 0);
    part('氵').click();
    part('毎').click();
    assert(kanji.filteredItems.length > 0 && kanji.filteredItems.every(k => k.strokes === 2));
    d.querySelector('.filter-summary[data-section="kanji"] .filter-reset').click();
    assert.equal(kanji.filters.strokes, 'all');
    assert.equal(kanji.filters.parts, 'all');
    assert.equal(strokeSelect.value, 'all');

    const missing = Array.from(w.NIHONGO_I18N.missing()).filter(k => /[A-Za-zÄÖÜäöüß]/.test(k) && !/^N[1-5]$/.test(k));
    assert.deepEqual(missing, [], 'tr() keys without English');
    assert.deepEqual(errors.map(e => e.message), []);
  } finally {
    w.close();
  }
}

async function failedLoad() {
  const { w, d, errors } = openPage({ hash: '#reading', beforeParse: w => installStubs(w, { lang: 'de' }) });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot');
    const s = helpers(w, d);
    w.__NIHONGO_TEST_BLOCK_SCRIPTS = ['counters-data.js'];
    d.querySelector('.compact-header .global-search-trigger').click();
    assert(s.isOpen(), 'The compact header button opens the search');
    await until(() => d.querySelector('.gs-failed'), 'failure note', 30000);
    assert.match(d.querySelector('.gs-failed').textContent, /Konnte nicht geladen werden: Zählwörter\./);
    await until(() => SECTIONS.filter(n => n !== 'counters').every(n => w.app.sections[n].isLoaded), 'other sections');
    // The other sections are searchable meanwhile.
    await s.search('個');
    assert(s.group('kanji'), 'Kanji results while counters failed');
    assert(!s.group('counters'));
    delete w.__NIHONGO_TEST_BLOCK_SCRIPTS;
    d.querySelector('.gs-failed button').click();
    await until(() => w.app.sections.counters.isLoaded && s.group('counters'), 'counters after retry');
    assert(!d.querySelector('.gs-failed'));
    assert.equal(s.mains('counters')[0], '個');
    assert.equal(d.querySelector('.gs-group[data-source="counters"] .gs-group-title').firstChild.textContent.trim(), 'Zählwörter');
    // From the reading tab, an entry opens and the dialog leaves the page usable.
    s.group('counters').querySelector('.gs-result').click();
    await until(() => w.app.activeTab === 'counters' && !w.app.sections.counters.dom.overlay.classList.contains('hidden'), 'counter detail');
    assert.equal(d.getElementById('counter-detail-kanji').textContent, '個');
    assert.equal(d.querySelector('.workspace').inert, false);
    assert.deepEqual(errors.map(e => e.message), []);
  } finally {
    w.close();
  }
}

// Japanese as it is written (japanese-lookup.js): an inflected form, a sentence, and the
// #search/<text> address at start-up and typed into the address bar.
async function lookup() {
  const { w, d, errors } = openPage({ hash: '#search/' + encodeURIComponent('食べられなかった'), beforeParse: w => installStubs(w, { lang: 'en' }) });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot');
    const s = helpers(w, d);
    // The address opens the dialog with its text over the restored view, and returns to the view's address.
    await until(() => s.isOpen(), 'dialog from #search/…');
    assert.equal(s.input.value, '食べられなかった');
    assert.equal(d.activeElement, s.input);
    assert.equal(w.app.activeTab, 'home');
    assert.equal(w.location.hash, '#home');
    await until(s.loaded, 'all sections and the lessons load', 30000);
    await until(() => s.group('vocab'), 'vocabulary results');
    assert.equal(d.querySelector('.gs-group').dataset.source, 'vocab');
    assert.equal(s.mains('vocab')[0], '食べる');
    assert.equal(s.group('vocab').querySelector('.gs-inflection').textContent, '食べられなかった ← Potential or passive · Negative · Past');
    assert(!s.group('breakdown'), 'One inflected word is no sentence');
    const total = s.count('vocab');
    s.key(s.input, 'Enter');
    await until(() => w.app.activeTab === 'vocab' && d.getElementById('vocab-detail-word').textContent === '食べる', 'vocab detail');
    // The vocabulary tab's own search ranks the same way, so "show all" agrees.
    const vocab = w.app.sections.vocab;
    vocab.dom.search.value = '食べられなかった';
    vocab.applyFilters();
    assert.equal(vocab.filteredItems[0].word, '食べる');
    assert.equal(vocab.filteredItems.length, total);

    // A sentence: its parts in order, each a link, with one row per part.
    s.key(d.body, 'k', { ctrlKey: true });
    // What the dictionary does not have is marked, not guessed: its kanji and outside
    // dictionaries are offered instead. A kanji run before さん is probably a name.
    await s.search('尊みの写真');
    const unknown = s.group('breakdown').querySelector('.gs-unknown');
    assert.equal(s.group('breakdown').querySelector('.gs-token-unknown').textContent, '尊み');
    assert.equal(unknown.querySelector('.gs-title').textContent, 'Not in the dictionary');
    assert.deepEqual([...unknown.querySelectorAll('.gs-kanji-link')].map(b => b.textContent), ['尊']);
    const jisho = unknown.querySelector('.gs-external a');
    assert.equal(jisho.href, 'https://jisho.org/search/' + encodeURIComponent('尊み'));
    assert.equal(jisho.target, '_blank');
    await s.search('田中さんは来ない');
    assert.equal(s.group('breakdown').querySelector('.gs-unknown .gs-title').textContent, 'Probably a name');
    // A grammar pattern across the parts is named: しなければ + ならない is "must".
    await s.search('しなければならない');
    assert.deepEqual([...s.group('breakdown').querySelectorAll('.gs-list')[1].querySelectorAll('.gs-main')].map(el => el.textContent), ['～なければならない']);
    // Words in Latin letters are words of the sentence and stay as typed; of the words that sound
    // the same, the one that fits comes first.
    await s.search('PDFを3Dプリンターで印刷する');
    assert.deepEqual([...s.group('breakdown').querySelectorAll('.gs-token')].map(b => b.textContent), ['PDF', 'を', '3D', 'プリンター', 'で', '印刷する']);
    await s.search('汗をかいた');
    assert.deepEqual([...s.group('breakdown').querySelectorAll('.gs-result .gs-main')].map(el => el.textContent).slice(0, 4), ['汗', 'を', '掻く', '書く']);
    await s.search('昨日は雨が降っていました。');
    const parts = s.group('breakdown');
    assert(parts, 'Sentence breakdown');
    assert.equal(d.querySelector('.gs-group').dataset.source, 'breakdown', 'The breakdown comes first');
    assert.equal(parts.querySelector('.gs-sentence').textContent, '昨日は雨が降っていました。');
    assert.deepEqual([...parts.querySelectorAll('.gs-token')].map(b => b.textContent), ['昨日', 'は', '雨', 'が', '降っていました']);
    assert.equal(s.status(), 'Split into 5 parts.');
    const rows = [...parts.querySelector('.gs-list').querySelectorAll('.gs-result')];
    assert.deepEqual(rows.map(r => r.querySelector('.gs-main').textContent), ['昨日', 'は', '雨', 'が', '降る']);
    assert.equal(rows[4].querySelector('.gs-inflection').textContent, '降っていました ← ～ている · Polite · Past');
    // Below the parts, the grammar the sentence uses.
    assert.equal(parts.querySelector('.gs-subtitle').textContent, 'Grammar in this sentence');
    assert.deepEqual([...parts.querySelectorAll('.gs-list')[1].querySelectorAll('.gs-main')].map(el => el.textContent), ['～ました']);
    // The words in the text are for pointing; the keyboard uses the rows (arrows reach both).
    assert(parts.querySelectorAll('.gs-token').length && [...parts.querySelectorAll('.gs-token')].every(b => b.tabIndex === -1));
    s.key(s.input, 'ArrowDown');
    assert.equal(d.activeElement, parts.querySelector('.gs-token'));
    s.key(s.input, 'Escape');
    assert(!s.isOpen());
    s.key(d.body, 'k', { ctrlKey: true });
    // Reopened, the dialog shows the same breakdown. A particle opens its grammar point.
    assert.equal(s.input.value, '昨日は雨が降っていました。');
    assert(s.group('breakdown') && s.group('breakdown') !== parts, 'Rendered again on opening');
    s.group('breakdown').querySelectorAll('.gs-token')[1].click();
    await until(() => w.app.activeTab === 'grammar' && !w.app.sections.grammar.dom.overlay.classList.contains('hidden'), 'grammar detail');
    assert.equal(d.getElementById('grammar-detail-pattern').textContent, 'は');
    const grammarHash = w.location.hash;

    // #search/<text> typed into the address bar while the page is open: the view stays.
    w.location.hash = '#search/' + encodeURIComponent('見せて');
    await until(() => s.isOpen() && s.input.value === '見せて', 'dialog from a typed address');
    assert.equal(w.app.activeTab, 'grammar');
    assert.equal(w.location.hash, grammarHash);
    await until(() => s.group('vocab') && s.mains('vocab')[0] === '見せる', '見せる for 見せて');
    // Browsers that fill in %s may write spaces as +.
    assert.equal(w.app.workspace.searchRoute('#search/to+eat'), 'to eat');
    assert.equal(w.app.workspace.searchRoute('#search/%E9%A3%9F'), '食');
    assert.equal(w.app.workspace.searchRoute('#searching'), null);
    // The help names the address to register as a search engine.
    assert.match(d.getElementById('search-link-template').textContent, /\/index\.html#search\/%s$/);

    const missing = Array.from(w.NIHONGO_I18N.missing()).filter(k => /[A-Za-zÄÖÜäöüß]/.test(k) && !/^N[1-5]$/.test(k));
    assert.deepEqual(missing, [], 'tr() keys without English');
    assert.deepEqual(errors.map(e => e.message), []);
  } finally {
    w.close();
  }
}

// A result found outside the fields its row shows says where, and the empty dialog lists the
// entries opened last (workspace.js: recent).
async function reasonsAndRecent() {
  const { w, d, errors } = openPage({ hash: '#kana', beforeParse: w => installStubs(w, { lang: 'en' }) });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot');
    const s = helpers(w, d);
    const stored = () => JSON.parse(w.localStorage.getItem('nihongo-recent') || '[]');
    const reason = row => row.querySelector('.gs-reason');
    const row = (name, main) => [...s.group(name).querySelectorAll('.gs-result')].find(r => r.querySelector('.gs-main').textContent === main);
    s.key(d.body, 'k', { ctrlKey: true });
    await until(s.loaded, 'all sections and the lessons load', 30000);
    assert(!s.group('recent'), 'Nothing was opened yet');

    // An inflected form: the vocabulary row says how it was found; the grammar points only
    // contain the form in an example and show that sentence with the match marked.
    await s.search('食べました');
    assert(s.group('vocab').querySelector('.gs-inflection'));
    assert(!reason(s.group('vocab').querySelector('.gs-result')), 'The inflection note is the reason');
    const grammarRows = [...s.group('grammar').querySelectorAll('.gs-result')];
    assert(grammarRows.length > 0, 'Grammar points with 食べました in an example');
    for (const r of grammarRows) {
      assert(reason(r), 'Reason for ' + r.querySelector('.gs-main').textContent);
      assert.match(reason(r).textContent, /^Example: .*食べました/);
      assert.equal(reason(r).querySelector('mark').textContent, '食べました');
      assert.equal(reason(r).querySelector('[lang="ja"]').contains(reason(r).querySelector('mark')), true);
    }
    for (const r of s.group('lessons').querySelectorAll('.gs-result')) assert(reason(r), 'Lesson reason');

    // A match the row shows needs no reason.
    await s.search('から');
    assert(!reason(row('grammar', 'から')));
    await s.search('eat');
    assert(!reason(row('vocab', '食べる')));
    assert(!reason(row('kanji', '食')));

    // A spelling variant finds the headword and names the variant.
    await s.search('子ども');
    assert.equal(reason(row('vocab', '子供')).textContent, 'Spelling variant: 子ども');
    // So does another spelling from JMdict, first among the words (scripts/vocabulary-spellings).
    await s.search('呑む');
    assert.equal(s.mains('vocab')[0], '飲む');
    assert.equal(reason(row('vocab', '飲む')).textContent, 'Spelling variant: 呑む');
    await s.search('判る');
    assert.equal(s.mains('vocab')[0], '分かる');
    // A word that is not the card's translation finds it and is named (scripts/vocabulary-synonyms).
    await s.search('coworker');
    assert.equal(s.mains('vocab')[0], '同僚');
    assert.equal(reason(row('vocab', '同僚')).textContent, 'Similar meaning: coworker');
    await s.search('colleague');
    assert.equal(s.mains('vocab')[0], '同僚', "A card's own meaning goes before a similar one");
    assert(!reason(row('vocab', '同僚')));
    await s.search('fridge');
    assert.equal(s.mains('vocab')[0], '冷蔵庫');
    await s.search('pregnant');
    assert(row('vocab', '妊娠する'), 'A word added by hand (curated.json)');
    // "to" before a noun that is used with する; its row shows the noun, so no reason.
    await s.search('to download');
    assert.equal(s.mains('vocab')[0], 'ダウンロード');
    assert(!reason(row('vocab', 'ダウンロード')));
    // The vocabulary tab finds the same words.
    for (const query of ['coworker', 'to download', 'job interview', 'to run out of']) {
      await s.search(query);
      const vocab = w.app.sections.vocab;
      vocab.dom.search.value = query;
      vocab.applyFilters();
      assert.equal(vocab.filteredItems.length, s.count('vocab'), query);
    }
    // In a sentence the part's row names the spelling; katakana for a kanji word finds it too.
    await s.search('ネコが玉子を食べた');
    const spelledRows = [...s.group('breakdown').querySelector('.gs-list').querySelectorAll('.gs-result')];
    assert.deepEqual(spelledRows.map(r => r.querySelector('.gs-main').textContent), ['猫', 'が', '卵', 'を', '食べる']);
    assert.equal(reason(spelledRows[2]).textContent, 'Spelling variant: 玉子');
    // A number with its counter is one part: its reading, and the counter it opens.
    await s.search('ペンを三本買った');
    const countedRow = [...s.group('breakdown').querySelectorAll('.gs-result')].find(r => r.querySelector('.gs-main').textContent === '三本');
    assert.equal(countedRow.querySelector('.gs-detail').textContent, 'さんぼん');
    assert.equal(countedRow.querySelector('.gs-inflection').textContent, 'Number with the counter 本');
    // A number alone is read but opens nothing.
    await s.search('三百');
    assert.equal(s.group('breakdown').querySelector('.gs-group-title').textContent.trim(), 'Number');
    assert.equal(s.group('breakdown').querySelector('.gs-title').textContent, 'Number 300');
    assert.equal(s.status().split('. ')[0], '三百 is read さんびゃく');
    await s.search('九時半');
    assert.equal(s.group('breakdown').querySelector('.gs-detail').textContent, 'くじはん');
    await s.search('ペンを三本買った');
    [...s.group('breakdown').querySelectorAll('.gs-result')].find(r => r.querySelector('.gs-main').textContent === '三本').click();
    await until(() => w.app.activeTab === 'counters', 'counter opens');
    await until(() => w.app.sections.counters.selectedItem && w.app.sections.counters.selectedItem.kanji === '本', 'counter 本 selected');
    // The recent entries below start empty again.
    w.app.workspace.forgetRecent();
    s.key(d.body, 'k', { ctrlKey: true });
    // A category finds its words.
    await s.search('everyday life');
    const byCategory = [...s.group('vocab').querySelectorAll('.gs-result')].filter(r => !r.querySelector('.gs-title').textContent.toLowerCase().includes('everyday life') &&
      !/^Similar meaning: /.test((reason(r) || {}).textContent));
    assert(byCategory.length > 0, 'Words found by their category only');
    for (const r of byCategory) assert.equal(reason(r).textContent, 'Category: Everyday life');
    // A kanji found through one of its example words names the word.
    await s.search('きもち');
    assert.match(reason(row('kanji', '持')).textContent, /^Example word: 気持ち（きもち）/);
    assert.equal(reason(row('kanji', '持')).querySelector('mark').textContent, 'きもち');
    // A long explanation is cut around the match.
    await s.search('nicht-vorhandenes-wort');
    assert.equal(d.querySelectorAll('.gs-reason').length, 0);
    const longText = w.app.sections.grammar.allItems.find(g => g.explanation.length > 300 && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(g.explanation.slice(-30)));
    if (longText) {
      const tail = longText.explanation.slice(-24).trim().toLowerCase();
      await s.search(tail);
      const hit = [...d.querySelectorAll('.gs-result')].map(reason).find(node => node && /^Explanation: …/.test(node.textContent));
      assert(hit, 'A match at the end of a long explanation starts with an ellipsis');
      assert(hit.textContent.length < 200);
    }

    // Recent entries: opened from the search, newest first.
    await s.search('taberu');
    s.key(s.input, 'Enter');
    await until(() => w.app.activeTab === 'vocab' && d.getElementById('vocab-detail-word').textContent === '食べる', 'vocab detail');
    s.key(d.body, 'k', { ctrlKey: true });
    await s.search('水');
    row('kanji', '水').click();
    await until(() => w.app.activeTab === 'kanji' && !w.app.sections.kanji.dom.overlay.classList.contains('hidden'), 'kanji detail');
    assert.deepEqual(stored().map(e => e[0]), ['kanji', 'vocab']);
    // Paging through the list with the arrows is browsing, not a lookup.
    w.app.sections.kanji.navigateDetail(1);
    assert.notEqual(w.app.sections.kanji.selectedItem.kanji, '水');
    assert.equal(stored().length, 2);

    s.key(d.body, 'k', { ctrlKey: true });
    await s.search('');
    assert.deepEqual(s.mains('recent'), ['水', '食べる']);
    assert.equal(s.group('recent').querySelector('.gs-group-title').textContent, 'Recently viewed');
    assert.match(s.status(), /^Searches vocabulary/);
    // Enter in the empty field opens nothing; the arrows reach the list.
    s.key(s.input, 'Enter');
    assert(s.isOpen());
    s.key(s.input, 'ArrowDown');
    assert.equal(d.activeElement, s.group('recent').querySelector('.gs-result'));
    // A recent entry opens like a result and moves to the front.
    s.group('recent').querySelectorAll('.gs-result')[1].click();
    await until(() => w.app.activeTab === 'vocab' && d.getElementById('vocab-detail-word').textContent === '食べる', 'recent entry opens');
    assert(!s.isOpen());
    s.key(d.body, 'k', { ctrlKey: true });
    assert.deepEqual(s.mains('recent'), ['食べる', '水']);
    // A reload restores the view without counting it again, and keeps the list.
    assert.equal(stored().length, 2);
    // An entry that no longer exists is left out.
    w.localStorage.setItem('nihongo-recent', JSON.stringify([['grammar', 'no-such-entry'], ['nowhere', 'x'], 7].concat(stored())));
    await s.search('x1');
    await s.search('');
    assert.deepEqual(s.mains('recent'), ['食べる', '水']);
    // Typing replaces the list; clearing the history removes it and keeps the dialog.
    await s.search('水');
    assert(!s.group('recent'));
    await s.search('');
    s.group('recent').querySelector('.gs-more').click();
    assert(!s.group('recent'));
    assert(s.isOpen());
    assert.equal(d.activeElement, s.input);
    assert.deepEqual(stored(), []);

    const missing = Array.from(w.NIHONGO_I18N.missing()).filter(k => /[A-Za-zÄÖÜäöüß]/.test(k) && !/^N[1-5]$/.test(k));
    assert.deepEqual(missing, [], 'tr() keys without English');
    assert.deepEqual(errors.map(e => e.message), []);
  } finally {
    w.close();
  }
}

// German meanings: the main sense first (groß: 大きい before 高い "hoch; teuer; groß"), a meaning
// before romaji (Auto: 車 before アウト), and romaji that is no meaning still finds its word.
async function german() {
  const { w, d, errors } = openPage({ hash: '#kana', beforeParse: w => installStubs(w, { lang: 'de' }) });
  try {
    await until(() => w.app && w.app.workspace && w.app.globalSearch && w.history.state, 'boot');
    const s = helpers(w, d);
    w.app.globalSearch.open('');
    await until(s.loaded, 'all sections and the lessons load', 30000);
    for (const [query, word] of [['groß', '大きい'], ['Freund', '友達'], ['schnell', '速い'], ['Fluss', '川'], ['Auto', '車'], ['essen', '食べる'],
      ['taberu', '食べる'], ['kirei', 'きれい'], ['toukyou', '東京']]) {
      await s.search(query);
      assert.equal(s.mains('vocab')[0], word, query);
    }
    await s.search('groß');
    assert(s.mains('vocab').indexOf('高い') === -1 || s.mains('vocab').indexOf('高い') > s.mains('vocab').indexOf('大きな'), 'groß: 高い after the words that mean it first');
    assert.deepEqual(errors.map(e => e.message), []);
  } finally {
    w.close();
  }
}

async function run() {
  await english();
  await german();
  await failedLoad();
  await lookup();
  await reasonsAndRecent();
  console.log('Global search test passed: keyboard, results per section, show all, entries, lessons, deferred details, retry, ' +
    'inflected forms, sentences, #search/ addresses, match reasons, recent entries, ranking by sense and frequency.');
}
run().catch(e => { console.error(e); process.exitCode = 1; });
