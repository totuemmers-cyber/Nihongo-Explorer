/* The start page (#home): a kanji of the day with a word that uses it, what was looked at,
   bookmarked and practised. The app opens here when the address names no section. Also the backup
   file that takes these to another device; its buttons are in the menu "Mehr".

   The pair of the day follows from the date alone, so every device shows the same one. It comes
   from start-data.js, a small file made by scripts/build-start-data.cjs; the lists of the
   sections stay unloaded until an entry is opened.

   Nothing on this page is stored by it. It shows what the app keeps already: the entries opened
   last (workspace.js), the bookmarks of the six reference sections (section-configs.js), the
   reading and listening progress (comprehension.js) and the test results (quiz.js). Every row is
   the row of the global search (global-search.js), and "show all" is that section's own list
   with "bookmarks only" set, so the page adds no second way of showing an entry.

   The rows need the entries themselves, so the lists of the sections with bookmarks or recent
   entries load when the page is shown; without any, none loads.

   The backup file holds bookmarks, recent entries, progress and test results, not the settings
   of this device (language, theme, sound, reading aids). An import adds what the file has and
   this browser lacks; it never removes or replaces anything. Each part is merged by the module
   that owns it. */
(function () {
  'use strict';
  var app = window.app;
  // The sections with bookmarks, named as in the global search.
  var SECTIONS = [['vocab', 'Vokabeln'], ['kanji', 'Kanji'], ['grammar', 'Grammatik'], ['onomatopoeia', 'Lautmalerei'], ['counters', 'Zählwörter'], ['radicals', 'Radikale']];
  var SHOWN = 6;
  var FORMAT = 'nihongo-explorer', VERSION = 1;
  var host = document.getElementById('home-content');
  var DATA_FILE = window.NIHONGO_I18N.lang === 'de' ? 'start-data.js' : 'en/start-data.js';
  var pending = {}, failed = {}, unitsPending = false;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function block(title, id) {
    var section = el('section', 'home-block');
    var heading = section.appendChild(el('h2', 'home-heading', title));
    heading.id = 'home-' + id;
    section.setAttribute('aria-labelledby', heading.id);
    return section;
  }
  function onPage() { return app.activeTab === 'home'; }
  function refresh() { if (onPage()) { render(); app.updateCount(); resume(); } }
  // After a reload the page grows as its data arrives. Until all of it is there, or the reader moves,
  // it returns to where it was.
  var resumeAt = 0;
  function resume() {
    if (!resumeAt) return;
    window.scrollTo(0, resumeAt);
    if (!dataPending && !unitsPending && !Object.keys(pending).length) resumeAt = 0;
  }
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (type) {
    window.addEventListener(type, function () { resumeAt = 0; }, { capture: true, passive: true });
  });
  function open(name, item) { app.workspace.openRelated(name, function (candidate) { return candidate === item; }); }
  // Opens an entry whose section may still have to load; the button shows that it is working.
  function openFrom(button, name, predicate) {
    var done = function () { button.removeAttribute('aria-busy'); };
    button.setAttribute('aria-busy', 'true');
    app.workspace.openRelated(name, predicate).then(done, done);
  }

  // --- What the rows need ---
  function unitsReady() { return !!window.Comprehension.counts('reading'); }
  function load() {
    var names = {};
    SECTIONS.forEach(function (section) { if (getBookmarks(section[0]).length) names[section[0]] = true; });
    app.workspace.storedRecent().forEach(function (entry) { names[entry[0]] = true; });
    Object.keys(names).forEach(function (name) {
      if (app.sections[name].isLoaded || pending[name] || failed[name]) return;
      pending[name] = true;
      app.ensureSectionLoaded(name, { listOnly: true })
        .then(function () { delete pending[name]; }, function () { delete pending[name]; failed[name] = true; })
        .then(refresh);
    });
    if (window.Comprehension.hasProgress() && !unitsReady() && !unitsPending) {
      unitsPending = true;
      window.Comprehension.load().then(function () {}, function () {}).then(function () { unitsPending = false; refresh(); });
    }
  }

  // --- The kanji of the day and a word that uses it ---
  var dayBox = document.getElementById('home-day'), dataPending = false, shownDay = null, drawing = null;
  // The number of the day on this device's calendar.
  function today() {
    var now = new Date();
    return Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  }
  function loadData() {
    if (window.START_DATA || dataPending) return;
    dataPending = true;
    dayBox.hidden = false;
    app.loadScript(DATA_FILE).then(function () { dataPending = false; renderDay(); resume(); },
      // Without the file the page has its lists.
      function () { dataPending = false; dayBox.hidden = true; });
  }
  // Redrawn only when the day has changed.
  function renderDay() {
    var day = today();
    if (!window.START_DATA || day === shownDay) return;
    shownDay = day;
    var entry = window.START_DATA[day % window.START_DATA.length];
    dayBox.replaceChildren(kanjiPart(entry), wordPart(entry));
    createSpeakButton('.home-word-head', { reading: entry.reading });
  }
  function kanjiPart(entry) {
    var part = el('div', 'home-kanji');
    part.appendChild(el('h2', 'home-day-title', tr('Kanji des Tages'))).id = 'home-day-title';
    var button = part.appendChild(el('button', 'home-kanji-open'));
    button.type = 'button';
    var sheet = button.appendChild(el('span', 'home-kanji-sheet'));
    sheet.setAttribute('role', 'img');
    sheet.setAttribute('aria-label', entry.kanji);
    sheet.lang = 'ja';
    var text = button.appendChild(el('span', 'home-kanji-text'));
    text.appendChild(el('span', 'home-kanji-meaning', entry.meanings));
    entry.readings.forEach(function (reading) {
      var line = text.appendChild(el('span', 'home-kanji-reading'));
      line.appendChild(el('span', '', reading[0])).lang = 'ja';
      line.appendChild(el('span', 'home-kanji-romaji', reading[1]));
    });
    button.addEventListener('click', function () { openFrom(button, 'kanji', function (item) { return item.kanji === entry.kanji; }); });
    var credit = part.appendChild(el('p', 'home-kanji-credit'));
    drawing = null;
    window.StrokePlayer.mount(sheet, entry.kanji).then(function (result) {
      if (!result || !sheet.isConnected) return;
      window.StrokePlayer.credit(credit, [result.source]);
      drawing = result;
      drawing.play();
    });
    return part;
  }
  function wordPart(entry) {
    var part = el('div', 'home-word');
    part.appendChild(el('h2', 'home-day-title', tr('Ein Wort damit')));
    var head = part.appendChild(el('div', 'home-word-head'));
    var button = head.appendChild(el('button', 'home-word-open' + (entry.word.length > 5 ? ' long' : '')));
    button.type = 'button';
    appendReading(button, 'home-word-reading', entry.reading, entry.pitch);
    button.appendChild(el('span', 'home-word-main', entry.word)).lang = 'ja';
    button.appendChild(el('span', 'home-word-meaning', entry.meaning));
    button.addEventListener('click', function () { openFrom(button, 'vocab', function (item) { return item.id === entry.id; }); });
    var example = part.appendChild(el('div', 'home-word-example'));
    makeTappable(appendJapaneseExample(example, 'grammar-example-jp', entry.japanese, entry.furigana));
    example.appendChild(el('div', 'grammar-example-romaji', entry.romaji));
    example.appendChild(el('div', 'grammar-example-german', entry.translation));
    return part;
  }
  // A page left open overnight.
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && onPage() && shownDay !== null && today() !== shownDay) renderDay();
  });

  // --- Blocks ---
  // Reading and listening: a unit that was begun or the next one; and the last test.
  function practiceBlock() {
    var rows = [];
    [['reading', '読', 'Lesen'], ['listening', '聴', 'Hören']].forEach(function (skill) {
      var next = window.Comprehension.resume(skill[0]);
      if (!next) return;
      rows.push(app.globalSearch.customRow({ main: skill[1], title: next.unit.title, detailLatin: true, level: next.unit.level,
        detail: tr(skill[2]) + ' · ' + (next.begun ? tr('Begonnen') : tr('Nächste Einheit')) },
        function () { app.workspace.openUnit(skill[0], next.unit.id); }));
    });
    var tests = window.QuizModule.history(), last = tests[tests.length - 1];
    if (last) {
      rows.push(app.globalSearch.customRow({ main: '試', detailLatin: true, level: last.level,
        title: Math.round(last.correct / last.total * 100) + '% · ' + tr('{correct} von {total} richtig', { correct: last.correct, total: last.total }),
        detail: tr('Letzter Test') + ' · ' + window.QuizModule.formatDate(last.at) },
        function () { window.QuizModule.openTests(); app.switchTab('quiz'); }));
    }
    var waiting = window.Comprehension.hasProgress() && !unitsReady();
    if (!rows.length && !waiting) return null;
    var section = block(tr('Üben'), 'practice'), list = section.appendChild(el('ul', 'gs-list'));
    rows.forEach(function (row) { list.appendChild(el('li')).appendChild(row); });
    if (waiting) section.appendChild(el('p', 'home-note', tr('Lädt…')));
    return section;
  }

  // One row of large characters with their meaning (styles.css); the rest is on the entry.
  function recentBlock() {
    var stored = app.workspace.storedRecent();
    if (!stored.length) return null;
    var section = block(tr('Zuletzt angesehen'), 'recent');
    section.classList.add('home-recent');
    var clear = section.appendChild(el('button', 'gs-more', tr('Verlauf löschen')));
    clear.type = 'button';
    clear.addEventListener('click', function () { app.workspace.forgetRecent(); refresh(); document.getElementById('page-title').focus({ preventScroll: true }); });
    var list = section.appendChild(el('ul', 'gs-list'));
    app.workspace.recent().forEach(function (entry) {
      list.appendChild(el('li')).appendChild(app.globalSearch.row(entry.name, entry.item, open));
    });
    if (stored.some(function (entry) { return pending[entry[0]]; })) section.appendChild(el('p', 'home-note', tr('Lädt…')));
    return section;
  }

  // The bookmarks of every section, the newest first; "show all" is the section's own list.
  function bookmarkBlock() {
    var groups = SECTIONS.map(function (section) { return { name: section[0], label: tr(section[1]), ids: getBookmarks(section[0]) }; })
      .filter(function (group) { return group.ids.length; });
    if (!groups.length) return null;
    var section = block(tr('Lesezeichen'), 'bookmarks');
    section.classList.add('home-bookmarks');
    groups.forEach(function (group) {
      var part = section.appendChild(el('section', 'gs-group'));
      var heading = part.appendChild(el('h3', 'gs-group-title', group.label + ' '));
      heading.id = 'home-bookmarks-' + group.name;
      part.setAttribute('aria-labelledby', heading.id);
      if (!app.sections[group.name].isLoaded) {
        heading.appendChild(el('span', 'gs-group-count', String(group.ids.length)));
        if (!failed[group.name]) { part.appendChild(el('p', 'home-note', tr('Lädt…'))); return; }
        var note = part.appendChild(el('p', 'home-note', tr('Konnte nicht geladen werden: {sections}.', { sections: group.label }) + ' '));
        var retry = note.appendChild(el('button', 'btn btn-pill', tr('Erneut versuchen')));
        retry.type = 'button';
        retry.addEventListener('click', function () { delete failed[group.name]; load(); refresh(); });
        return;
      }
      var items = group.ids.map(function (id) { return app.workspace.find(group.name, id); }).filter(Boolean).reverse();
      heading.appendChild(el('span', 'gs-group-count', String(items.length)));
      var list = part.appendChild(el('ul', 'gs-list'));
      items.slice(0, SHOWN).forEach(function (item) { list.appendChild(el('li')).appendChild(app.globalSearch.row(group.name, item, open)); });
      if (items.length > SHOWN) {
        var more = part.appendChild(el('button', 'gs-more', tr('Alle {count} in {section} anzeigen →', { count: items.length, section: group.label })));
        more.type = 'button';
        more.addEventListener('click', function () { app.globalSearch.showAll(group.name, '', true); });
      }
    });
    return section;
  }

  // --- Backup file ---
  function exportData() {
    var stars = {};
    SECTIONS.forEach(function (section) { stars[section[0]] = getBookmarks(section[0]); });
    return { app: FORMAT, version: VERSION, exported: new Date().toISOString(), stars: stars, recent: app.workspace.storedRecent(),
      comprehension: window.Comprehension.exportProgress(), tests: window.QuizModule.history() };
  }
  // Adds what the file has and this browser lacks: { stars, recent, units, tests } counts what was
  // added; null when the file is no backup of this app.
  function importData(data) {
    if (!data || typeof data !== 'object' || data.app !== FORMAT || data.version !== VERSION) return null;
    var stars = data.stars && typeof data.stars === 'object' ? data.stars : {}, added = { stars: 0, recent: 0, units: 0, tests: 0 };
    SECTIONS.forEach(function (section) { added.stars += addBookmarks(section[0], stars[section[0]]); });
    added.recent = app.workspace.importRecent(data.recent);
    added.units = window.Comprehension.importProgress(data.comprehension);
    added.tests = window.QuizModule.importHistory(data.tests);
    return added;
  }
  function say(text) { document.getElementById('data-status').textContent = text; }
  function download() {
    var data = exportData(), name = 'nihongo-explorer-' + data.exported.slice(0, 10) + '.json';
    var link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    say(tr('Exportiert: {file}', { file: name }));
  }
  function read(file) {
    var reader = new FileReader();
    reader.onerror = function () { say(tr('Die Datei konnte nicht gelesen werden.')); };
    reader.onload = function () {
      var data = null;
      try { data = JSON.parse(String(reader.result)); } catch (e) { data = null; }
      var added = importData(data);
      if (!added) { say(tr('Diese Datei ist keine Sicherung aus dem Nihongo Explorer.')); return; }
      var gains = [];
      if (added.stars) gains.push(tr('Lesezeichen') + ': ' + added.stars);
      if (added.recent) gains.push(tr('Zuletzt angesehen') + ': ' + added.recent);
      if (added.units) gains.push(tr('Lese- und Höreinheiten') + ': ' + added.units);
      if (added.tests) gains.push(tr('Tests') + ': ' + added.tests);
      say(gains.length ? tr('Hinzugefügt:') + ' ' + gains.join(' · ') : tr('Die Datei enthält nichts, was hier fehlt.'));
      if (onPage()) load();
      refresh();
    };
    reader.readAsText(file);
  }
  // In the menu "Mehr" (index.html), as it concerns every section.
  var fileInput = document.getElementById('data-file');
  document.getElementById('data-export').addEventListener('click', download);
  document.getElementById('data-import').addEventListener('click', function () { fileInput.click(); });
  fileInput.addEventListener('change', function () { if (fileInput.files && fileInput.files[0]) read(fileInput.files[0]); fileInput.value = ''; });

  // --- Page ---
  function render() {
    renderDay();
    host.textContent = '';
    var recent = recentBlock(), practice = practiceBlock(), bookmarks = bookmarkBlock();
    if (recent) host.appendChild(recent);
    if (practice || bookmarks) {
      // Two columns on wide screens, when there is something for both.
      var grid = host.appendChild(el('div', 'home-grid' + (practice && bookmarks ? '' : ' home-single')));
      [practice, bookmarks].filter(Boolean).forEach(function (part) { grid.appendChild(part); });
    } else if (!recent) {
      host.appendChild(el('p', 'home-empty', tr('Was du öffnest, mit einem Lesezeichen versiehst oder übst, erscheint auf dieser Seite.')));
    }
  }
  function show() {
    load();
    loadData();
    render();
    if (drawing) drawing.play();
  }
  // The line under the page title, as every section has one.
  function count() {
    var stars = SECTIONS.reduce(function (sum, section) { return sum + getBookmarks(section[0]).length; }, 0);
    var recent = app.workspace.storedRecent().length;
    if (!stars && !recent) return tr('Noch keine Einträge');
    return tr('{count} Lesezeichen', { count: stars }) + ' · ' + tr('{count} zuletzt angesehen', { count: recent });
  }

  window.StartPage = { show: show, count: count, exportData: exportData, importData: importData };
  // The first view is restored before this file runs (workspace.js).
  if (onPage()) {
    resumeAt = app.workspace.scrollOf('home');
    show();
    app.updateCount();
  }
})();
