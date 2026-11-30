const assert = require('node:assert/strict');
const { until, delay, LocalResources, installStubs, openPage } = require('./dom-harness.cjs');
async function boot(hash = '#reading', options = {}) {
  const requests = [], media = [], stored = options.progress;
  let block = !!options.block;
  const resources = new LocalResources({ intercept(name) {
    requests.push(name);
    if (name === 'comprehension-data.js' && block) { block = false; return Promise.reject(new Error('Intentional content failure')); }
  } });
  const { dom, w, d, errors } = openPage({ hash, resources, ignoreError: e => e.message.includes('Could not load script'), beforeParse(w) {
    // These checks cover the German interface (installStubs stores it; English is the default).
    installStubs(w);
    w.HTMLMediaElement.prototype.play = function () { media.push(['play', this]); return options.rejectPlay ? Promise.reject(new Error('Playback unavailable')) : Promise.resolve(); };
    w.HTMLMediaElement.prototype.pause = function () { media.push(['pause', this]); };
    w.HTMLMediaElement.prototype.load = function () { media.push(['load', this]); };
    if (stored) w.localStorage.setItem('nihongo-comprehension-v1', stored);
    if (options.session) w.sessionStorage.setItem('nihongo-workspace', options.session);
    if (options.noStorage) { w.Storage.prototype.setItem = function () { throw new Error('Storage disabled'); }; }
  } });
  await until(() => w.app && w.app.workspace && w.history.state, 'boot');
  return { dom, w, d, errors, media, requests };
}
// Expected header text, derived like workspace.js: total plus "· n je Niveau" when all levels are equal.
function expectedCount(w, skill) {
  const levels = ['N5', 'N4', 'N3', 'N2', 'N1'].map(l => w.COMPREHENSION_UNITS.filter(u => u.skill === skill && u.level === l).length);
  const total = levels.reduce((a, b) => a + b, 0);
  return total + ' Einheiten' + (levels.every(n => n === levels[0]) ? ' · ' + levels[0] + ' je Niveau' : '');
}
function levelCount(w, skill, level) { return w.COMPREHENSION_UNITS.filter(u => u.skill === skill && u.level === level).length; }
function clickText(d, text) { const button = [...d.querySelectorAll('button')].find(b => b.textContent === text && !b.closest('.hidden')); assert(button, text); button.click(); return button; }
async function run() {
  const first = await boot('#kana');
  assert(!first.requests.includes('comprehension-data.js'), 'Content must be lazy'); first.dom.window.close();
  const f = await boot(); const { w, d } = f;
  try {
    const n5 = levelCount(w, 'reading', 'N5');
    assert.equal(d.querySelectorAll('#reading-tab [data-unit]').length, n5);
    assert.equal(d.getElementById('item-count').textContent, expectedCount(w, 'reading'));
    assert(d.getElementById('reading-tab').textContent.includes(n5 + ' Einheiten auf Niveau N5'));
    assert(d.querySelector('[data-unit="reading-n5-10"]').closest('li').textContent.includes('10/' + n5));
    assert.equal(d.querySelector('#reading-tab .level-filters [aria-pressed="true"]').textContent, 'N5');
    for (const bar of d.querySelectorAll('.search-bar')) { assert(bar.querySelector('.search-field > input')); assert(bar.querySelector('.search-field > .btn-clear')); assert.equal(bar.querySelector('.bm-toggle').parentElement, bar); }
    clickText(d, 'N3'); w.scrollY = 480; d.querySelector('#reading-tab [data-unit]').click();
    assert.equal(w.location.hash, '#reading/reading-n3-1'); assert(d.querySelector('.comprehension-unit.without-furigana'));
    assert(!d.querySelector('.comprehension-feedback')); assert(d.querySelector('.comprehension-hint').hidden);
    const questions = d.querySelectorAll('#reading-tab fieldset');
    questions[0].querySelector('input[value="0"]').click(); questions[0].querySelector('input[value="2"]').click();
    assert.equal(JSON.parse(w.localStorage.getItem('nihongo-comprehension-v1'))['reading-n3-1'].answers['reading-n3-1-q1'], 2);
    d.querySelector('#reading-tab form').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true })); assert(!d.querySelector('.comprehension-feedback'), 'Incomplete submissions do not reveal answers');
    clickText(d, 'Deutsche Übersetzung'); clickText(d, 'Deutsche Übersetzung');
    assert(JSON.parse(w.localStorage.getItem('nihongo-comprehension-v1'))['reading-n3-1'].assisted, 'Closing a hint must not clear assistance');
    questions[1].querySelector('input').click(); questions[2].querySelector('input').click();
    d.querySelector('#reading-tab form').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    assert.equal(d.querySelectorAll('.comprehension-feedback').length, 12); assert(d.querySelector('.comprehension-result').textContent.includes('mit Hilfe'));
    assert([...d.querySelectorAll('#reading-tab input')].every(input => input.disabled));
    const stored = w.localStorage.getItem('nihongo-comprehension-v1');
    const refresh = await boot(w.location.hash, { progress: stored, session: w.sessionStorage.getItem('nihongo-workspace') });
    assert(refresh.d.querySelector('.comprehension-result')); refresh.dom.window.close();
    clickText(d, 'Neuer Versuch'); assert(!d.querySelector('.comprehension-feedback')); assert([...d.querySelectorAll('#reading-tab input')].every(input => !input.checked)); assert([...d.querySelectorAll('.comprehension-hint')].every(n => n.hidden));
    clickText(d, '← Zurück zu Lesen'); assert.equal(w.scrollY, 480); assert.equal(d.querySelector('#reading-tab .level-filters [aria-pressed="true"]').textContent, 'N3');
    w.history.back(); await until(() => d.querySelector('.comprehension-unit'), 'back to unit');
    w.history.forward(); await until(() => d.querySelector('#reading-tab [data-unit]'), 'forward to list');
    w.app.switchTab('listening'); await until(() => d.querySelector('#listening-tab [data-unit]'), 'listening list');
    d.querySelector('#listening-tab [data-unit]').click();
    const a = d.querySelector('audio'); assert(a); assert.equal(a.preload, 'none'); assert(!a.autoplay); assert(!f.media.some(e => e[0] === 'play'));
    assert(d.getElementById('listening-n5-1-transcript').hidden); assert(!d.querySelector('.comprehension-unit').classList.contains('without-furigana'));
    assert(!d.querySelector('.comprehension-unit').textContent.includes('Abspielen / Fortsetzen'), 'One set of play controls');
    a.currentTime = 12; clickText(d, 'Von vorn abspielen'); assert.equal(a.currentTime, 0);
    const speed = d.querySelector('.comprehension-unit select'); speed.value = '0.8'; speed.dispatchEvent(new w.Event('change')); assert.equal(a.playbackRate, .8);
    assert(JSON.parse(w.localStorage.getItem('nihongo-comprehension-v1'))['listening-n5-1'].assisted);
    a.dispatchEvent(new w.Event('error')); assert(!d.querySelector('.comprehension-unit [role="alert"]').hidden); clickText(d, 'Audio erneut laden');
    w.history.back(); await until(() => d.querySelector('#listening-tab [data-unit]'), 'history during playback'); assert(!a.hasAttribute('src'));
    w.history.forward(); await until(() => d.querySelector('#listening-tab audio'), 'forward restores recording'); assert.equal(f.media.filter(e => e[0] === 'play').length, 2, 'History must not autoplay');
    const before = f.media.filter(e => e[0] === 'pause').length; w.app.switchTab('vocab'); assert(f.media.filter(e => e[0] === 'pause').length > before); assert(!a.hasAttribute('src'));
    await w.app.ensureSectionLoaded('vocab'); await delay(20);
    assert.equal(f.errors.length, 0, f.errors.map(e => e.message).join('\n'));
  } finally { w.close(); }
  const missing = await boot('#reading/no-such-unit'); assert(missing.d.getElementById('reading-tab').textContent.includes('nicht gefunden')); missing.w.close();
  const failure = await boot('#reading', { block: true }); clickText(failure.d, 'Erneut versuchen'); await until(() => failure.d.querySelector('[data-unit]'), 'retry data'); failure.w.close();
  const disabled = await boot('#reading/reading-n5-1', { noStorage: true }); assert(disabled.d.querySelector('.comprehension-storage').textContent.includes('Speichern')); disabled.w.close();
  const corrupt = await boot('#reading/reading-n5-1', { progress: JSON.stringify({ 'reading-n5-1': { answers: {}, submitted: true, attempts: [] } }) }); assert(corrupt.d.querySelector('.comprehension-unit')); assert(!corrupt.d.querySelector('.comprehension-result')); corrupt.w.close();
  const rejected = await boot('#listening/listening-n1-5', { rejectPlay: true }); clickText(rejected.d, 'Von vorn abspielen'); await until(() => !rejected.d.querySelector('.comprehension-unit [role="alert"]').hidden, 'rejected play'); rejected.w.close();
  // A stored completion and an unfinished draft from the original five-unit library.
  const legacyProgress = {
    'reading-n3-1': { answers: { 'reading-n3-1-q1': 0, 'reading-n3-1-q2': 1, 'reading-n3-1-q3': 2 }, submitted: true, assisted: false, hints: {}, attempts: [{ score: 3, assisted: false, at: '2026-09-05T10:00:00.000Z' }] },
    'listening-n5-5': { answers: { 'listening-n5-5-q1': 3, 'listening-n5-5-q2': 1 }, submitted: false, assisted: true, hints: { transcript: true }, attempts: [] }
  };
  const legacy = await boot('#reading/reading-n3-1', { progress: JSON.stringify(legacyProgress) });
  const oldUnit = legacy.w.COMPREHENSION_UNITS.find(u => u.id === 'reading-n3-1');
  assert.equal(oldUnit.questions.filter(q => legacyProgress[oldUnit.id].answers[q.id] === q.answer).length, 3, 'Legacy saved choices still match the original answer key');
  assert(legacy.d.querySelector('.comprehension-result').textContent.startsWith('3 von 3 richtig'));
  legacy.w.app.switchTab('listening');
  await legacy.w.Comprehension.activate('listening', null, 'listening-n5-5');
  assert.equal(legacy.d.querySelector('input[name="listening-n5-5-q1"]:checked').value, '3');
  assert.equal(legacy.d.querySelector('input[name="listening-n5-5-q2"]:checked').value, '1');
  assert(!legacy.d.querySelector('#listening-tab .comprehension-result'));
  assert(!legacy.d.getElementById('listening-n5-5-transcript').hidden);
  assert.deepEqual(JSON.parse(legacy.w.localStorage.getItem('nihongo-comprehension-v1')), legacyProgress);
  // The unit lists show the saved progress: begun, and the best finished attempt with the level count.
  await legacy.w.Comprehension.activate('listening', null, null);
  const begun = legacy.d.querySelector('#listening-tab [data-unit="listening-n5-5"]').closest('li');
  assert.equal(begun.querySelector('.comprehension-status').textContent, 'Begonnen');
  assert(!begun.classList.contains('done'));
  assert(!legacy.d.querySelector('#listening-tab .comprehension-progress'), 'No count while nothing on the level is finished');
  legacy.w.app.switchTab('reading');
  await legacy.w.Comprehension.activate('reading', null, null);
  const finished = legacy.d.querySelector('#reading-tab [data-unit="reading-n3-1"]').closest('li');
  assert(finished.classList.contains('done'));
  assert.equal(finished.querySelector('.comprehension-status').textContent, '✓ Bestes Ergebnis: 3 von 3 richtig · ohne Hilfe');
  const n3Reading = legacy.w.COMPREHENSION_UNITS.filter(u => u.skill === 'reading' && u.level === 'N3').length;
  assert.equal(legacy.d.querySelector('#reading-tab .comprehension-progress').textContent, '1 von ' + n3Reading + ' Einheiten bearbeitet');
  assert.equal(legacy.d.querySelectorAll('#reading-tab .comprehension-card.done').length, 1);
  assert.deepEqual(JSON.parse(legacy.w.localStorage.getItem('nihongo-comprehension-v1')), legacyProgress, 'Listing must not rewrite progress');
  legacy.w.close();
  for (const id of ['reading-n5-10', 'listening-n1-10', 'reading-n5-20', 'reading-n4-22', 'reading-n3-22', 'reading-n2-27', 'reading-n1-27']) {
    const skill = id.split('-')[0], route = '#' + skill + '/' + id;
    const deep = await boot(route, { progress: JSON.stringify(legacyProgress) });
    const unit = deep.w.COMPREHENSION_UNITS.find(u => u.id === id);
    assert.equal(deep.d.querySelector('.comprehension-unit h2').textContent, unit.title);
    assert.equal(deep.d.getElementById('item-count').textContent, expectedCount(deep.w, skill));
    for (const q of unit.questions) deep.d.querySelector('input[name="' + q.id + '"][value="' + q.answer + '"]').click();
    deep.d.querySelector('.comprehension-unit form').dispatchEvent(new deep.w.Event('submit', { bubbles: true, cancelable: true }));
    const saved = deep.w.localStorage.getItem('nihongo-comprehension-v1');
    for (const oldId of Object.keys(legacyProgress)) assert.deepEqual(JSON.parse(saved)[oldId], legacyProgress[oldId]);
    const refreshed = await boot(route, { progress: saved });
    assert(refreshed.d.querySelector('.comprehension-result').textContent.startsWith(unit.questions.length + ' von ' + unit.questions.length + ' richtig'), id);
    refreshed.w.close();
    clickText(deep.d, '← Zurück zu ' + (skill === 'reading' ? 'Lesen' : 'Hören'));
    assert.equal(deep.d.querySelectorAll('#' + skill + '-tab [data-unit]').length, levelCount(deep.w, skill, unit.level));
    assert.equal(deep.d.activeElement.dataset.unit, id);
    deep.w.history.back(); await until(() => deep.d.querySelector('.comprehension-unit'), 'history to unit ten');
    assert.equal(deep.w.location.hash, route);
    if (skill === 'listening') assert(!deep.media.some(e => e[0] === 'play'), 'Unit ten must not autoplay on navigation');
    deep.w.close();
  }
  // A one-question draft survives refresh, and both zero and perfect scores use a denominator of one.
  const shortRoute = '#reading/reading-n5-11';
  const draft = await boot(shortRoute, { progress: JSON.stringify(legacyProgress) });
  const short = draft.w.COMPREHENSION_UNITS.find(u => u.id === 'reading-n5-11'), sq = short.questions[0];
  const wrong = (sq.answer + 1) % 4;
  draft.d.querySelector(`input[name="${sq.id}"][value="${wrong}"]`).click();
  clickText(draft.d, 'Deutsche Übersetzung');
  const savedDraft = draft.w.localStorage.getItem('nihongo-comprehension-v1');
  draft.w.close();
  const resumed = await boot(shortRoute, { progress: savedDraft });
  assert(resumed.d.querySelector(`input[name="${sq.id}"][value="${wrong}"]`).checked);
  assert(!resumed.d.querySelector('.comprehension-result'));
  assert(!resumed.d.getElementById(short.id + '-translation').hidden);
  resumed.d.querySelector('form').dispatchEvent(new resumed.w.Event('submit', { bubbles: true, cancelable: true }));
  assert(resumed.d.querySelector('.comprehension-result').textContent.startsWith('0 von 1 richtig'));
  const savedResult = resumed.w.localStorage.getItem('nihongo-comprehension-v1');
  for (const oldId of Object.keys(legacyProgress)) assert.deepEqual(JSON.parse(savedResult)[oldId], legacyProgress[oldId]);
  const zero = await boot(shortRoute, { progress: savedResult });
  assert(zero.d.querySelector('.comprehension-result').textContent.startsWith('0 von 1 richtig'));
  assert.equal(zero.d.querySelectorAll('.comprehension-feedback').length, 4);
  zero.w.close();
  clickText(resumed.d, 'Neuer Versuch');
  resumed.d.querySelector(`input[name="${sq.id}"][value="${sq.answer}"]`).click();
  resumed.d.querySelector('form').dispatchEvent(new resumed.w.Event('submit', { bubbles: true, cancelable: true }));
  assert(resumed.d.querySelector('.comprehension-result').textContent.startsWith('1 von 1 richtig'));
  assert.equal(JSON.parse(resumed.w.localStorage.getItem('nihongo-comprehension-v1'))[short.id].attempts.length, 2);
  resumed.w.close();
  // Word lookup: tokens, lookup card, assistance, keyboard, and the trip to the vocabulary card and back.
  const look = await boot('#reading/reading-n3-1');
  {
    const { w, d } = look;
    const tokens = [...d.querySelectorAll('#reading-n3-1-p1 .vocab-token')];
    assert(tokens.length > 5, 'Passage words become lookup tokens');
    assert.equal(tokens.filter(t => t.tabIndex === 0).length, 1, 'One tab stop per paragraph');
    assert(d.querySelector('.comprehension-lookup-tip'));
    const cafe = tokens.find(t => t.textContent === '喫茶店'); assert(cafe, '喫茶店 is linked as one word');
    cafe.click();
    let panel = d.getElementById('vocab-lookup');
    assert(panel); assert.equal(panel.previousElementSibling.id, 'reading-n3-1-p1');
    assert.equal(panel.querySelector('.vocab-lookup-word').textContent, '喫茶店'); assert.equal(panel.querySelector('.vocab-lookup-reading').textContent, 'きっさてん');
    assert.equal(cafe.getAttribute('aria-expanded'), 'true');
    assert(JSON.parse(w.localStorage.getItem('nihongo-comprehension-v1'))['reading-n3-1'].hints.lookup, 'A lookup counts as help');
    assert.equal(d.querySelector('.comprehension-unit [role="status"].comprehension-meta').textContent, 'Dieser Versuch: mit Hilfe');
    cafe.click(); assert(!d.getElementById('vocab-lookup'), 'Clicking the open word again closes the card');
    cafe.focus(); cafe.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); assert(d.getElementById('vocab-lookup'));
    cafe.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert(!d.getElementById('vocab-lookup')); assert.equal(d.activeElement, cafe); assert.equal(cafe.getAttribute('aria-expanded'), 'false');
    const firstToken = tokens[0]; firstToken.focus();
    firstToken.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    assert.equal(d.activeElement, tokens[1]); assert.equal(tokens[1].tabIndex, 0); assert.equal(firstToken.tabIndex, -1);
    // A word inside a ruby group keeps its reading and its link.
    const ruby = d.querySelector('#reading-n3-1-p1 ruby'); assert(ruby.closest('.vocab-token'), 'Ruby words stay linked');
    cafe.click(); panel = d.getElementById('vocab-lookup');
    [...panel.querySelectorAll('button')].find(b => b.textContent === 'Vokabelkarte öffnen →').click();
    const vocab = w.app.sections.vocab;
    await until(() => w.app.activeTab === 'vocab' && vocab.isOverlayOpen(), 'lookup opens the vocabulary card');
    assert.equal(vocab.selectedItem.word, '喫茶店');
    vocab.dom.overlay.querySelector('.detail-back').click();
    await until(() => w.app.activeTab === 'reading' && d.querySelector('.comprehension-unit'), 'Back returns to the passage');
    assert.equal(w.location.hash, '#reading/reading-n3-1');
    assert.equal(look.errors.length, 0, look.errors.map(e => e.message).join('\n'));
    w.close();
  }
  const all = await boot('#reading');
  for (const unit of all.w.COMPREHENSION_UNITS) {
    all.w.app.switchTab(unit.skill);
    await all.w.Comprehension.activate(unit.skill, null, unit.id);
    const panel = all.d.getElementById(unit.skill + '-tab');
    const choiceTotal = unit.questions.reduce((n, q) => n + q.choices.length, 0);
    assert.equal(panel.querySelectorAll('fieldset').length, unit.questions.length, unit.id); assert.equal(panel.querySelectorAll('input[type="radio"]').length, choiceTotal, unit.id);
    for (const p of unit.passages) if (p.label) assert(panel.querySelector('#' + p.id).textContent.startsWith(p.label), unit.id + ': passage label');
    // Lookup tokens must not change the text: same characters, same ruby, one token per linked word.
    for (const p of unit.passages) {
      const node = panel.querySelector('#' + p.id + ' .comprehension-japanese').cloneNode(true);
      assert.equal(node.querySelectorAll('rt').length, (p.text.match(/\{[^{}]+\|[^{}]+\}/g) || []).length, p.id + ': ruby');
      node.querySelectorAll('rt').forEach(rt => rt.remove());
      const plain = p.text.replace(/\{([^|]+)\|([^}]+)\}/g, '$1');
      assert.equal(node.textContent, plain, p.id + ': text');
      const spans = all.w.COMPREHENSION_LINKS.passages[p.id].spans;
      assert.deepEqual([...node.querySelectorAll('.vocab-token')].map(t => t.textContent), Array.from(spans, ([s, e]) => plain.slice(s, e)), p.id + ': tokens');
    }
    if (unit.format) {
      const label = { short: 'Kurzer Text', medium: 'Mittellanger Text', long: 'Langer Text', integrated: 'Zwei Texte vergleichen', 'info-search': 'Informationen suchen', 'quick-response': 'Sofort antworten', utterance: 'Was sagt man?' }[unit.format];
      assert(panel.querySelector('.comprehension-unit .comprehension-meta').textContent.endsWith('· ' + label), unit.id + ': format badge');
      assert(!panel.textContent.includes('undefined'), unit.id + ': missing format text');
    }
    assert.equal(panel.querySelectorAll('.comprehension-feedback').length, 0, unit.id);
    for (const q of unit.questions) panel.querySelector('input[name="' + q.id + '"][value="' + q.answer + '"]').click();
    panel.querySelector('form').dispatchEvent(new all.w.Event('submit', { bubbles: true, cancelable: true }));
    assert.equal(panel.querySelectorAll('.comprehension-feedback').length, choiceTotal, unit.id); assert(panel.querySelector('.comprehension-result').textContent.startsWith(unit.questions.length + ' von ' + unit.questions.length + ' richtig'), unit.id);
  }
  // An uneven future content group must not keep today's total or denominator.
  const readingTotal = all.w.COMPREHENSION_UNITS.filter(u => u.skill === 'reading').length, listeningTotal = all.w.COMPREHENSION_UNITS.filter(u => u.skill === 'listening').length;
  const nextOrder = levelCount(all.w, 'reading', 'N5') + 1, extraId = 'reading-n5-' + nextOrder;
  const extra = JSON.parse(JSON.stringify(all.w.COMPREHENSION_UNITS.find(u => u.id === 'reading-n5-10')).replace(/reading-n5-10/g, extraId));
  extra.order = nextOrder;
  all.w.COMPREHENSION_UNITS.push(extra);
  all.w.app.switchTab('reading');
  await all.w.Comprehension.activate('reading', { reading: { level: 'N5' } }, '');
  assert.equal(all.d.getElementById('item-count').textContent, (readingTotal + 1) + ' Einheiten');
  assert.equal(all.d.querySelectorAll('#reading-tab [data-unit]').length, nextOrder);
  assert(all.d.getElementById('reading-tab').textContent.includes(nextOrder + ' Einheiten auf Niveau N5'));
  assert(all.d.querySelector('[data-unit="' + extraId + '"]').closest('li').textContent.includes(nextOrder + '/' + nextOrder));
  assert.equal(all.w.Comprehension.counts('listening').total, listeningTotal);
  assert.equal(all.errors.length, 0, all.errors.map(e => e.message).join('\n')); all.w.close();
  console.log('Guided learning tests passed: all units and format labels, dynamic counts, final-unit deep links/history/refresh, one-question draft/result restoration and scoring, legacy completion and draft compatibility, lazy loading, filters/scroll, submission, hints, word lookup, retry, audio lifecycle and unavailable storage.');
}
run().catch(error => { console.error(error); process.exitCode = 1; });
