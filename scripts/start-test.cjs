/* The start page (start.js): the view the app opens on, the kanji and the word of the day, the wall
   of all kanji, the blocks from what is stored (practice, recently viewed, bookmarks), the ways from a row to its entry or list and back, and the backup
   file, whose import adds and never removes. */
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT, ORIGIN, until, LocalResources, installStubs, openPage } = require('./dom-harness.cjs');

function load(file, name) {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), context, { filename: file });
  return context.window[name];
}
const vocab = load('vocab-runtime.js', 'VOCAB_RUNTIME').items;
const units = load('comprehension-data.js', 'COMPREHENSION_UNITS');
const plain = value => JSON.parse(JSON.stringify(value));
const daily = plain(load('en/start-data.js', 'START_DATA')), dailyGerman = plain(load('start-data.js', 'START_DATA'));
const dayOf = date => Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
const ofDay = (list, day) => list[day % list.length];
const idOf = word => vocab.find(v => v.word === word).id;
const unit = id => units.find(u => u.id === id);
const key = (w, name) => w.document.dispatchEvent(new w.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
const test = (level, at, correct) => ({ level, at, correct, total: 90, seconds: 2400, sections: [{ name: 'Sprachwissen (Wortschatz)', score: correct - 20, count: 50 }, { name: 'Sprachwissen (Grammatik)', score: 20, count: 40 }] });
const answers = (u, correct) => Object.fromEntries(u.questions.map(q => [q.id, correct ? q.answer : (q.answer + 1) % q.choices.length]));

// What one device holds: bookmarks in three sections, three recent entries, a reading unit begun,
// a listening unit done, two tests.
const STARS = { vocab: ['忘れる', '電車', '図書館', '喫茶店', '終わる', '交換', '注文', '利用'].map(idOf), kanji: ['持', '待'], grammar: ['n4-you-ni-suru'] };
const RECENT = [['vocab', idOf('なくす')], ['kanji', '忘'], ['grammar', 'n4-you-ni-naru']];
const reading = unit('reading-n3-2'), listening = unit('listening-n5-1');
const PROGRESS = {
  [reading.id]: { answers: { [reading.questions[0].id]: 0 }, submitted: false, assisted: false, hints: {}, attempts: [] },
  [listening.id]: { answers: answers(listening, true), submitted: true, assisted: false, hints: {}, attempts: [{ score: listening.questions.length, assisted: false, at: '2026-11-29T18:00:00.000Z' }] }
};
const TESTS = [test('N4', '2026-11-20T10:00:00.000Z', 61), test('N4', '2026-11-28T10:00:00.000Z', 70)];
function seed(w, { stars = {}, recent = [], progress = null, tests = [], seen = null } = {}) {
  if (seen) w.localStorage.setItem('nihongo-seen-kanji', JSON.stringify(seen));
  for (const [name, ids] of Object.entries(stars)) w.localStorage.setItem('nihongo-bookmarks-' + name, JSON.stringify(ids));
  if (recent.length) w.localStorage.setItem('nihongo-recent', JSON.stringify(recent));
  if (progress) w.localStorage.setItem('nihongo-comprehension-v1', JSON.stringify(progress));
  if (tests.length) w.localStorage.setItem('nihongo-quiz-v1', JSON.stringify({ tests }));
}
function boot(hash, data, { prepare, resources } = {}) {
  const page = openPage({ hash, resources, beforeParse(w) {
    installStubs(w, { lang: 'en' });
    w.HTMLMediaElement.prototype.pause = () => {}; w.HTMLMediaElement.prototype.load = () => {};
    if (data) seed(w, data);
    if (prepare) prepare(w);
  } });
  return until(() => page.w.app && page.w.app.workspace && page.w.StartPage && page.w.history.state, 'boot', 30000).then(() => page);
}
const closing = w => { try { w.close(); } catch (error) { /* a resource still loading when a check failed */ } };
const rows = (d, id) => [...d.getElementById('home-' + id).parentNode.querySelectorAll('.gs-result')];
const mains = list => list.map(row => row.querySelector('.gs-main').textContent);

// Nothing stored: the app opens on the start page, which says so and loads no list.
async function fresh() {
  const { w, d, errors } = await boot('');
  try {
    assert.equal(w.location.hash, '#home');
    assert.equal(w.app.activeTab, 'home');
    assert.equal(d.getElementById('page-title').textContent, 'Start');
    assert.equal(d.getElementById('item-count').textContent, 'No entries yet');
    assert(!d.getElementById('home-tab').classList.contains('hidden') && d.getElementById('kana-tab').classList.contains('hidden'));
    const start = d.querySelector('.tab-btn[data-tab="home"]');
    assert(start.classList.contains('active') && start.getAttribute('aria-current') === 'page');
    assert.equal(d.querySelector('.home-empty').textContent, 'What you open, bookmark or practise appears on this page.');
    assert(!d.querySelector('.home-grid') && !d.querySelector('#home-content .gs-result'));
    assert.deepEqual([...d.querySelectorAll('.home-actions button')].map(b => b.textContent), ['Export', 'Import']);
    await until(() => w.START_DATA && d.getElementById('home-word') && d.getElementById('home-wall'), 'entries of the day and the wall');
    assert(Object.values(w.app.sections).every(sec => !sec.isLoaded) && !w.COMPREHENSION_UNITS && !w.VOCAB_RUNTIME && !w.KANJI_DATA, 'An empty start page loads no lists');
    assert.deepEqual([...d.querySelectorAll('#home-content .home-heading')].map(h => h.textContent), ['Word of the day', 'Your data', 'Kanji wall']);
    // The start page's search field opens the one search.
    d.querySelector('.home-search').click();
    assert(w.app.globalSearch.isOpen());
    w.app.globalSearch.close();
    // The ten sections keep their number keys; the start page has none.
    key(w, '1');
    assert.equal(w.app.activeTab, 'kana');
    assert(d.getElementById('home-tab').classList.contains('hidden'));
    key(w, '4');
    assert.equal(w.app.activeTab, 'kanji');
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { closing(w); }
  // An address that names no section of the app leads to the start page and says so.
  const lost = await boot('#nowhere');
  try {
    assert.equal(lost.w.app.activeTab, 'home');
    await until(() => lost.d.getElementById('route-message').textContent, 'message for an unknown address');
    assert.equal(lost.d.getElementById('route-message').textContent, 'This section was not found. You are on the start page.');
  } finally { closing(lost.w); }
}

async function filled() {
  const { w, d, errors } = await boot('', { stars: STARS, recent: RECENT, progress: PROGRESS, tests: TESTS });
  try {
    const home = () => w.app.activeTab === 'home' && w.location.hash === '#home';
    await until(() => rows(d, 'recent').length === 3 && rows(d, 'bookmarks').length === 9 && rows(d, 'practice').length === 3, 'rows of the start page', 30000);
    assert.equal(d.getElementById('item-count').textContent, '11 bookmarks · 3 recently viewed');
    // Only what the rows need was loaded (the kanji bring their radicals along).
    assert(w.app.sections.vocab.isLoaded && w.app.sections.kanji.isLoaded && w.app.sections.grammar.isLoaded);
    assert(!w.app.sections.onomatopoeia.isLoaded && !w.app.sections.counters.isLoaded && !w.app.vocabDetailsLoaded);

    // Practice: the unit that was begun, the next unit after the one done, the last test.
    const next = units.filter(u => u.skill === 'listening' && u.level === 'N5' && u.id !== listening.id).sort((a, b) => a.order - b.order)[0];
    const practice = rows(d, 'practice');
    assert.deepEqual(mains(practice), ['読', '聴', '試']);
    assert.deepEqual(practice.map(r => r.querySelector('.gs-detail').textContent), ['Reading · Started', 'Listening · Next unit', 'Last test · ' + w.QuizModule.formatDate(TESTS[1].at)]);
    assert.equal(practice[2].querySelector('.gs-title').textContent, '78% · 70 of 90 correct');
    assert.deepEqual(practice.map(r => r.querySelector('.card-level').textContent), ['N3', 'N5', 'N4']);
    assert(practice[0].querySelector('.gs-title').textContent && practice[1].querySelector('.gs-title').textContent);
    // Recently viewed: the list of the search dialog, in its order.
    assert.deepEqual(mains(rows(d, 'recent')), ['なくす', '忘', '～ようになる']);
    // Bookmarks: every section with any, the newest first, six at most, then the way to all.
    const groups = [...d.getElementById('home-bookmarks').parentNode.querySelectorAll('.gs-group')];
    assert.deepEqual(groups.map(g => g.querySelector('.gs-group-title').textContent), ['Vocabulary 8', 'Kanji 2', 'Grammar 1']);
    assert.deepEqual(mains([...groups[0].querySelectorAll('.gs-result')]), ['利用', '注文', '交換', '終わる', '喫茶店', '図書館']);
    assert.deepEqual(groups.map(g => (g.querySelector('.gs-more') || {}).textContent || ''), ['Show all 8 in Vocabulary →', '', '']);
    assert.deepEqual([...d.querySelectorAll('#home-content .home-heading')].map(h => h.textContent), ['Word of the day', 'Practice', 'Recently viewed', 'Bookmarks', 'Your data', 'Kanji wall']);

    // A row opens its entry; Back returns to the start page.
    rows(d, 'recent')[0].click();
    const vocabSection = w.app.sections.vocab;
    await until(() => w.app.activeTab === 'vocab' && vocabSection.isOverlayOpen() && vocabSection.selectedItem.word === 'なくす', 'entry from a row');
    vocabSection.dom.overlay.querySelector('.detail-back').click();
    await until(() => home() && rows(d, 'recent').length === 3, 'Back to the start page');
    // "Show all" is the section's own list with only the bookmark filter set.
    [...d.querySelectorAll('#home-content .gs-more')].find(b => b.textContent === 'Show all 8 in Vocabulary →').click();
    await until(() => w.app.activeTab === 'vocab' && !vocabSection.isOverlayOpen(), 'bookmark list');
    assert.equal(vocabSection.filters.bookmarks, 'starred');
    assert.equal(vocabSection.filteredItems.length, 8);
    assert.equal(d.querySelector('#vocab-controls .bm-toggle').getAttribute('aria-pressed'), 'true');
    w.history.back();
    await until(home, 'Back from the list');
    // The unit that was begun opens with the way back.
    rows(d, 'practice')[0].click();
    await until(() => w.app.activeTab === 'reading' && d.querySelector('#reading-tab .comprehension-unit'), 'unit from the start page');
    assert.equal(w.location.hash, '#reading/' + reading.id);
    assert(d.querySelector('#reading-tab .comprehension-from'));
    d.querySelector('#reading-tab .comprehension-from').click();
    await until(home, 'Back from the unit');
    assert.equal(rows(d, 'practice')[1].querySelector('.gs-title').textContent, w.COMPREHENSION_UNITS.find(u => u.id === next.id).title);
    // The last test leads to the tests with their history, not to the quiz's first screen.
    rows(d, 'practice')[2].click();
    await until(() => w.app.activeTab === 'quiz' && d.querySelector('#quiz-content .quiz-history'), 'tests with their history', 60000);
    w.app.switchTab('home');
    await until(() => home() && rows(d, 'recent').length === 3, 'start page again');
    assert.deepEqual(mains(rows(d, 'recent')), ['なくす', '忘', '～ようになる'], 'Units and tests are no entries of the history');
    // Clearing the history removes the block; the rest stays.
    [...d.getElementById('home-recent').parentNode.querySelectorAll('button')].find(b => b.textContent === 'Clear history').click();
    assert(!d.getElementById('home-recent') && rows(d, 'bookmarks').length === 9);
    assert.equal(w.localStorage.getItem('nihongo-recent'), '[]');
    assert.equal(d.getElementById('item-count').textContent, '11 bookmarks · 0 recently viewed');
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { closing(w); }
}

// The backup file: what one device holds, added to what another holds.
async function backup() {
  const source = await boot('', { stars: STARS, recent: RECENT, progress: PROGRESS, tests: TESTS });
  let file;
  try {
    const { w, d } = source;
    const data = w.StartPage.exportData();
    assert.deepEqual([data.app, data.version, typeof data.exported], ['nihongo-explorer', 1, 'string']);
    assert.deepEqual(JSON.parse(JSON.stringify(data.stars)), { vocab: STARS.vocab, kanji: STARS.kanji, grammar: STARS.grammar, onomatopoeia: [], counters: [], radicals: [] });
    assert.deepEqual(JSON.parse(JSON.stringify(data.recent)), RECENT);
    assert.deepEqual(JSON.parse(JSON.stringify(data.seenKanji)), ['忘'], 'The kanji of the history count as opened');
    assert.deepEqual(JSON.parse(JSON.stringify(data.comprehension)), PROGRESS);
    assert.deepEqual(JSON.parse(JSON.stringify(data.tests)), TESTS);
    // The button saves that as a dated file and says so.
    const saved = [];
    w.URL.createObjectURL = () => 'blob:backup'; w.URL.revokeObjectURL = () => {};
    w.HTMLAnchorElement.prototype.click = function () { saved.push([this.getAttribute('href'), this.download]); };
    [...d.querySelectorAll('.home-actions button')].find(b => b.textContent === 'Export').click();
    assert.equal(saved.length, 1);
    assert.match(saved[0][1], /^nihongo-explorer-\d{4}-\d{2}-\d{2}\.json$/);
    assert.equal(d.querySelector('.home-status').textContent, 'Exported: ' + saved[0][1]);
    file = JSON.stringify(data);
    assert.equal(source.errors.length, 0, source.errors.map(e => e.message).join('\n'));
  } finally { closing(source.w); }

  // The other device has data of its own, partly the same.
  const own = {
    stars: { vocab: [idOf('電車'), idOf('最初')], radicals: ['9'] },
    recent: [['kanji', '持'], ['vocab', idOf('なくす')]],
    progress: {
      [reading.id]: { answers: { [reading.questions[0].id]: 1, [reading.questions[1].id]: 0 }, submitted: false, assisted: true, hints: { glossary: true }, attempts: [] },
      [listening.id]: { answers: answers(listening, false), submitted: true, assisted: true, hints: { transcript: true }, attempts: [
        { score: listening.questions.length, assisted: false, at: '2026-11-29T18:00:00.000Z' }, { score: 0, assisted: true, at: '2026-11-25T09:00:00.000Z' }] }
    },
    tests: [test('N4', '2026-11-28T10:00:00.000Z', 70), test('N5', '2026-11-27T10:00:00.000Z', 60)]
  };
  const { w, d, errors } = await boot('', own);
  try {
    const stored = name => JSON.parse(w.localStorage.getItem(name));
    const status = () => d.querySelector('.home-status').textContent;
    const choose = (text, name = 'backup.json') => {
      const input = d.querySelector('.home-actions input[type="file"]');
      Object.defineProperty(input, 'files', { configurable: true, value: [new w.File([text], name, { type: 'application/json' })] });
      input.dispatchEvent(new w.Event('change', { bubbles: true }));
    };
    await until(() => rows(d, 'bookmarks').length === 3, 'rows before the import', 30000);
    assert(d.querySelector('.home-actions input[type="file"]').hidden);

    // A file that is no backup changes nothing and says so.
    const before = JSON.stringify(Object.fromEntries(Object.keys(w.localStorage).filter(k => k.startsWith('nihongo-')).sort().map(k => [k, w.localStorage.getItem(k)])));
    const unchanged = () => JSON.stringify(Object.fromEntries(Object.keys(w.localStorage).filter(k => k.startsWith('nihongo-')).sort().map(k => [k, w.localStorage.getItem(k)])));
    for (const bad of ['not json', '[]', JSON.stringify({ app: 'something-else', version: 1, stars: { vocab: ['x'] } }), JSON.stringify({ app: 'nihongo-explorer', version: 2 })]) {
      choose(bad);
      await until(() => status() === 'This file is not a backup from Nihongo Explorer.', 'refusal of ' + bad.slice(0, 12));
      assert.equal(unchanged(), before);
      d.querySelector('.home-status').textContent = '';
    }

    choose(file);
    await until(() => /^Added:/.test(status()), 'import', 30000);
    // 7 new vocabulary bookmarks, 2 kanji, 1 grammar; 2 recent entries; one test. No unit gains
    // anything: one has answers of its own, the other already holds the file's attempt.
    assert.equal(status(), 'Added: Bookmarks: 10 · Recently viewed: 2 · Opened kanji: 1 · Tests: 1');
    // Opened kanji: those here first; the wall lights both at once.
    assert.deepEqual(stored('nihongo-seen-kanji'), ['持', '忘']);
    assert.deepEqual([...d.querySelectorAll('.home-wall-grid .lit')].map(tile => tile.textContent), ['持', '忘']);
    // Bookmarks: this device's first, then the file's new ones; nothing removed.
    assert.deepEqual(stored('nihongo-bookmarks-vocab'), own.stars.vocab.concat(STARS.vocab.filter(id => !own.stars.vocab.includes(id))));
    assert.deepEqual(stored('nihongo-bookmarks-kanji'), STARS.kanji);
    assert.deepEqual(stored('nihongo-bookmarks-grammar'), STARS.grammar);
    assert.deepEqual(stored('nihongo-bookmarks-radicals'), ['9']);
    // Recent entries: this device's order, then the file's that were not here.
    assert.deepEqual(stored('nihongo-recent'), [['kanji', '持'], ['vocab', idOf('なくす')], ['kanji', '忘'], ['grammar', 'n4-you-ni-naru']]);
    // Progress: answers on screen stay this device's; attempts of both sides once each, by date,
    // and with a result on screen its attempt stays the last.
    const progress = stored('nihongo-comprehension-v1');
    assert.deepEqual(progress[reading.id], own.progress[reading.id], 'A unit with answers here keeps them');
    assert.deepEqual(progress[listening.id].answers, own.progress[listening.id].answers);
    assert.deepEqual(progress[listening.id].attempts, [own.progress[listening.id].attempts[0], own.progress[listening.id].attempts[1]], 'The same attempt is not added twice');
    // Tests: both sides once each, oldest first.
    assert.deepEqual(stored('nihongo-quiz-v1').tests.map(t => t.level + ' ' + t.at.slice(0, 10)), ['N4 2026-11-20', 'N5 2026-11-27', 'N4 2026-11-28']);
    // The page shows the merged state at once.
    await until(() => rows(d, 'bookmarks').length === 6 + 2 + 1 + 1 && rows(d, 'recent').length === 4, 'page after the import', 30000);
    assert.equal(d.getElementById('item-count').textContent, '13 bookmarks · 4 recently viewed');
    assert.equal(d.querySelector('#home-bookmarks-vocab').textContent, 'Vocabulary 9');

    // The same file again has nothing to add.
    const after = unchanged();
    choose(file);
    await until(() => status() === 'The file has nothing that is missing here.', 'second import');
    assert.equal(unchanged(), after);

    // An attempt the file has and this device lacks joins the unit's attempts; the result on screen stays last.
    const more = JSON.parse(file);
    more.comprehension = { [listening.id]: { answers: {}, submitted: false, assisted: false, hints: {}, attempts: [{ score: 1, assisted: false, at: '2026-11-30T08:00:00.000Z' }] },
      'reading-n5-1': { answers: {}, submitted: false, assisted: false, hints: {}, attempts: [{ score: 2, assisted: true, at: '2026-11-26T08:00:00.000Z' }] },
      broken: { answers: [] }, 'reading-n5-2': { answers: {}, submitted: false, assisted: false, hints: {}, attempts: [] } };
    more.stars = { vocab: [idOf('電車'), 7, '', idOf('駅')], nowhere: ['x'] };
    more.recent = [['nowhere', 'x'], ['kanji', '駅'], 'x'];
    more.seenKanji = ['持', '海', '海', 'x', '食べ', 7, null];
    more.tests = Array.from({ length: 25 }, (v, n) => test('N3', '2026-10-' + String(n + 1).padStart(2, '0') + 'T10:00:00.000Z', 50 + n)).concat([{ level: 'N9' }, null]);
    choose(JSON.stringify(more));
    await until(() => /^Added:/.test(status()) && /Tests: 20/.test(status()), 'third import', 30000);
    assert.equal(status(), 'Added: Bookmarks: 1 · Recently viewed: 1 · Opened kanji: 1 · Reading and listening units: 2 · Tests: 20');
    assert.deepEqual(stored('nihongo-seen-kanji'), ['持', '忘', '海'], 'Only single kanji, each once');
    const merged = stored('nihongo-comprehension-v1');
    assert.deepEqual(merged[listening.id].attempts.map(a => a.at.slice(0, 10)), ['2026-11-29', '2026-11-30', '2026-11-25'], 'Added by date, before the result on screen (the attempt of 25 November)');
    assert.deepEqual(merged['reading-n5-1'].attempts, [{ score: 2, assisted: true, at: '2026-11-26T08:00:00.000Z' }]);
    assert(!merged.broken && !merged['reading-n5-2'], 'Nothing invalid or empty is taken');
    assert.equal(stored('nihongo-bookmarks-vocab').slice(-1)[0], idOf('駅'));
    assert.equal(w.localStorage.getItem('nihongo-bookmarks-nowhere'), null);
    assert.deepEqual(stored('nihongo-recent').slice(-1)[0], ['kanji', '駅']);
    // The limit per level holds: the 20 newest of the 25.
    const n3 = stored('nihongo-quiz-v1').tests.filter(t => t.level === 'N3');
    assert.equal(n3.length, 20);
    assert.equal(n3[0].at.slice(0, 10), '2026-10-06');
    assert.equal(stored('nihongo-quiz-v1').tests.filter(t => t.level !== 'N3').length, 3);
    // The unit on screen still shows this device's result.
    w.app.workspace.openUnit('listening', listening.id);
    await until(() => w.app.activeTab === 'listening' && d.querySelector('#listening-tab .comprehension-result'), 'unit after the import');
    assert.match(d.querySelector('#listening-tab .comprehension-result').textContent, new RegExp('^0 of ' + listening.questions.length + ' correct'));
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { closing(w); }
}

// The kanji and the word of the day: the same for everyone on that date, the next ones the day after.
async function entriesOfTheDay() {
  // Both languages choose the same entries, and no entry comes twice in a round.
  for (const list of ['kanji', 'words']) {
    const name = entry => entry.id || entry.kanji;
    assert.deepEqual(daily[list].map(name), dailyGerman[list].map(name));
    assert.equal(new Set(daily[list].map(name)).size, daily[list].length);
    assert(daily[list].length >= 365, 'More than a year of ' + list);
  }
  assert(daily.words.every(w => vocab.some(v => v.id === w.id && v.word === w.word)));
  assert(daily.kanji.every(k => ['N5', 'N4', 'N3'].includes(k.level) && k.meanings && k.readings.length));
  // A clock the test sets: one minute before midnight on New Year's Eve.
  let clock = new Date(2026, 11, 31, 23, 59).getTime();
  const { w, d, errors } = await boot('', null, { prepare: win => {
    const Real = win.Date;
    win.Date = class extends Real { constructor(...args) { if (args.length) super(...args); else super(clock); } };
  } });
  try {
    await until(() => d.getElementById('home-word'), 'word of the day');
    const shown = () => [d.querySelector('.home-kanji-sheet').textContent, d.querySelector('.home-word-meaning').textContent, d.querySelector('.home-word-example .grammar-example-german').textContent];
    const expected = day => { const k = ofDay(daily.kanji, day), v = ofDay(daily.words, day); return [k.kanji, v.meaning, v.translation]; };
    const day = dayOf(new Date(clock));
    assert.deepEqual(shown(), expected(day));
    const kanji = ofDay(daily.kanji, day), word = ofDay(daily.words, day);
    assert.equal(d.querySelector('.home-kanji-meaning').textContent, kanji.meanings);
    assert.deepEqual([...d.querySelectorAll('.home-kanji-reading > [lang="ja"]')].map(r => r.textContent), kanji.readings.map(r => r[0]));
    assert(d.querySelector('.home-word-open .pitch-line'), 'The word carries its pitch line');
    assert(d.querySelector('.home-word-head .btn-speak'));
    // Left open past midnight, the page changes when it is looked at again.
    clock += 2 * 60e3;
    d.dispatchEvent(new w.Event('visibilitychange'));
    assert.deepEqual(shown(), expected(day + 1));
    assert.notDeepEqual(expected(day), expected(day + 1));
    // Both open their entry, whose list loads only then.
    d.querySelector('.home-word-open').click();
    assert.equal(d.querySelector('.home-word-open').getAttribute('aria-busy'), 'true');
    await until(() => w.app.activeTab === 'vocab' && w.app.sections.vocab.isOverlayOpen(), 'word of the day opened', 60000);
    assert.equal(w.app.sections.vocab.selectedItem.id, ofDay(daily.words, day + 1).id);
    assert.notEqual(ofDay(daily.words, day + 1).id, word.id);
    w.history.back();
    await until(() => w.app.activeTab === 'home', 'Back from the word');
    assert(!d.querySelector('#home-content [aria-busy], .home-kanji [aria-busy]'));
    d.querySelector('.home-kanji-open').click();
    await until(() => w.app.activeTab === 'kanji' && w.app.sections.kanji.isOverlayOpen(), 'kanji of the day opened', 60000);
    assert.equal(w.app.sections.kanji.selectedItem.kanji, ofDay(daily.kanji, day + 1).kanji);
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { closing(w); }
}

// The wall: every kanji once; opened ones are lit, also those reached by paging.
async function wall() {
  const all = daily.wall.flatMap(group => Array.from(group.kanji));
  assert.equal(new Set(all).size, all.length);
  assert.deepEqual(daily.wall.map(group => group.level), ['N5', 'N4', 'N3', 'N2', 'N1']);
  const { w, d, errors } = await boot('', { recent: RECENT }, { prepare: win => { win.history.scrollRestoration = 'auto'; } });
  try {
    await until(() => d.getElementById('home-wall'), 'wall');
    assert.equal(w.history.scrollRestoration, 'manual', 'Only the app restores the position on Back');
    const lit = () => [...d.querySelectorAll('.home-wall-grid .lit')].map(tile => tile.textContent);
    const tile = kanji => [...d.querySelectorAll('.home-wall-grid button')].find(button => button.textContent === kanji);
    const seen = () => JSON.parse(w.localStorage.getItem('nihongo-seen-kanji'));
    assert.equal(d.querySelectorAll('.home-wall-grid button').length, all.length);
    assert.deepEqual(lit(), ['忘'], 'The history before the wall existed counts');
    assert.equal(d.querySelector('.home-wall-total').textContent, '1 of ' + all.length.toLocaleString('en') + ' opened.');
    assert.equal(tile('食').title, 'to eat');
    // One Tab stop per level, arrow keys inside it.
    assert.equal(d.querySelectorAll('.home-wall-grid [tabindex="0"]').length, 5);
    const first = d.querySelector('.home-wall-grid button');
    first.focus();
    first.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
    assert.equal(d.activeElement, first.nextSibling);
    d.activeElement.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'End', bubbles: true, cancelable: true }));
    assert.equal(d.activeElement, first.parentNode.lastChild);
    assert.equal(d.querySelectorAll('.home-wall-grid [tabindex="0"]').length, 5);
    assert.equal(w.app.activeTab, 'home');
    // The level on screen where only one fits.
    [...d.querySelectorAll('.home-wall-choice button')].find(b => b.textContent === 'N3').click();
    assert.deepEqual([...d.querySelectorAll('.home-wall-level.chosen')].map(part => part.dataset.level), ['N3']);
    // A tile opens its page; back on the start page it is lit, as is the next kanji, reached by paging.
    tile('食').click();
    const section = w.app.sections.kanji;
    await until(() => w.app.activeTab === 'kanji' && section.isOverlayOpen() && section.selectedItem.kanji === '食', 'kanji from the wall', 60000);
    section.navigateDetail(1);
    const next = section.selectedItem.kanji;
    assert.notEqual(next, '食');
    assert.deepEqual(seen(), ['忘', '食', next]);
    w.app.switchTab('home');
    assert.deepEqual(new Set(lit()), new Set(['忘', '食', next]));
    assert.equal(tile('食').title, 'to eat · opened');
    assert(tile('食').classList.contains('new') && !tile('忘').classList.contains('new'), 'Only the new ones light up visibly');
    assert.equal(d.querySelectorAll('.home-wall-grid button').length, all.length);
    assert.deepEqual([...d.querySelectorAll('.home-wall-level.chosen')].map(part => part.dataset.level), ['N3'], 'The level stays chosen');
    // Clearing the history leaves the wall.
    [...d.querySelectorAll('#home-content button')].find(b => b.textContent === 'Clear history').click();
    assert.equal(lit().length, 3);
    assert.equal(errors.length, 0, errors.map(e => e.message).join('\n'));
  } finally { closing(w); }

  // Clearing the history first, before any kanji was opened, keeps its kanji on the wall.
  const other = await boot('', { recent: RECENT });
  try {
    await until(() => other.d.getElementById('home-wall') && other.d.getElementById('home-recent'), 'wall and history');
    [...other.d.querySelectorAll('#home-content button')].find(b => b.textContent === 'Clear history').click();
    assert.deepEqual(JSON.parse(other.w.localStorage.getItem('nihongo-seen-kanji')), ['忘']);
    assert.equal(other.d.querySelectorAll('.home-wall-grid .lit').length, 1);
  } finally { closing(other.w); }
}

// Without start-data.js the page has its search, lists and backup.
async function withoutData() {
  const { w, d } = await boot('', { stars: { kanji: ['持'] } }, { resources: new LocalResources({
    intercept: name => name === 'en/start-data.js' ? Promise.reject(new Error('Not found')) : null }) });
  try {
    await until(() => d.getElementById('home-kanji').hidden, 'missing data file');
    await until(() => rows(d, 'bookmarks').length === 1, 'bookmarks without the data file', 30000);
    assert(!d.getElementById('home-word') && !d.getElementById('home-wall'));
    assert.deepEqual([...d.querySelectorAll('.home-actions button')].map(b => b.textContent), ['Export', 'Import']);
  } finally { closing(w); }
}

(async () => {
  await fresh();
  await entriesOfTheDay();
  await wall();
  await withoutData();
  await filled();
  await backup();
  console.log('Start page tests passed: opening view, empty state, entries of the day, kanji wall, missing data file, number keys, unknown address, practice, recently viewed and bookmark rows, ways to entries, lists, units and tests and back, export, import that adds and never removes, refused files, limits.');
})().catch(error => { console.error(error); process.exit(1); });
