/* The start page (#home): a kanji and a word of the day, what was looked at, bookmarked and
   practised, a file to take that to another device, and the wall of all kanji. The app opens here
   when the address names no section.

   The entries of the day follow from the date alone, so every device shows the same ones. They and
   the wall come from start-data.js, a small file made by scripts/build-start-data.cjs; the lists
   of the sections stay unloaded until an entry is opened.

   Nothing on this page is stored by it. It shows what the app keeps already: the entries opened
   last and the kanji ever opened (workspace.js), the bookmarks of the six reference sections (section-configs.js), the
   reading and listening progress (comprehension.js) and the test results (quiz.js). Every row is
   the row of the global search (global-search.js), and "show all" is that section's own list
   with "bookmarks only" set, so the page adds no second way of showing an entry.

   The rows need the entries themselves, so the lists of the sections with bookmarks or recent
   entries load when the page is shown; without any, none loads.

   The backup file holds bookmarks, recent entries, opened kanji, progress and test results, not the settings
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
  var pending = {}, failed = {}, unitsPending = false, notice = '';
  // The parts of the page, each rendered on its own: the wall is built only once.
  var parts = {};
  ['word', 'lists', 'data', 'wall'].forEach(function (name) { parts[name] = host.appendChild(el('div')); });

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

  // --- The kanji and the word of the day ---
  var kanjiBox = document.getElementById('home-kanji'), dataPending = false, shownDay = null, drawing = null;
  // The number of the day on this device's calendar.
  function today() {
    var now = new Date();
    return Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  }
  function loadData() {
    if (window.START_DATA || dataPending) return;
    dataPending = true;
    kanjiBox.hidden = false;
    app.loadScript(DATA_FILE).then(function () { dataPending = false; renderData(); resume(); },
      // Without the file the page is what it was before: search, lists and backup.
      function () { dataPending = false; kanjiBox.hidden = true; });
  }
  // Redrawn only when the day has changed; the wall follows what was opened since.
  function renderData() {
    if (!window.START_DATA) return;
    var day = today();
    if (day !== shownDay) {
      shownDay = day;
      renderKanji(window.START_DATA.kanji[day % window.START_DATA.kanji.length]);
      renderWord(window.START_DATA.words[day % window.START_DATA.words.length]);
    }
    renderWall();
  }
  function renderKanji(entry) {
    kanjiBox.textContent = '';
    kanjiBox.appendChild(el('h2', 'home-kanji-title', tr('Kanji des Tages'))).id = 'home-kanji-title';
    var button = kanjiBox.appendChild(el('button', 'home-kanji-open'));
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
    var credit = kanjiBox.appendChild(el('p', 'home-kanji-credit'));
    drawing = null;
    window.StrokePlayer.mount(sheet, entry.kanji).then(function (result) {
      if (!result || !sheet.isConnected) return;
      window.StrokePlayer.credit(credit, [result.source]);
      drawing = result;
      drawing.play();
    });
  }
  function renderWord(entry) {
    var section = block(tr('Wort des Tages'), 'word');
    section.classList.add('home-word');
    var head = section.appendChild(el('div', 'home-word-head'));
    var button = head.appendChild(el('button', 'home-word-open'));
    button.type = 'button';
    // A word in kana carries the pitch line itself.
    if (/[一-鿿々A-Za-z]/.test(entry.word)) {
      appendReading(button, 'home-word-reading', entry.reading, entry.pitch);
      button.appendChild(el('span', 'home-word-main', entry.word)).lang = 'ja';
    } else appendReading(button, 'home-word-main', entry.word, entry.pitch);
    if (entry.word.length > 5) button.classList.add('long');
    button.appendChild(el('span', 'home-word-meaning', entry.meaning));
    button.addEventListener('click', function () { openFrom(button, 'vocab', function (item) { return item.id === entry.id; }); });
    var example = section.appendChild(el('div', 'home-word-example'));
    makeTappable(appendJapaneseExample(example, 'grammar-example-jp', entry.japanese, entry.furigana));
    example.appendChild(el('div', 'grammar-example-romaji', entry.romaji));
    example.appendChild(el('div', 'grammar-example-german', entry.translation));
    parts.word.replaceChildren(section);
    createSpeakButton('.home-word-head', { reading: entry.reading });
  }
  // A page left open overnight.
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && onPage() && shownDay !== null && today() !== shownDay) renderData();
  });

  // --- The wall: every kanji as a tile that lights up once its page was opened ---
  // To drop it: this part, renderWall() above, "wall" in the parts and in start-data.js, and the
  // list of opened kanji in workspace.js and in the backup file.
  var tiles = null, lit = null, wallLevel = 'N5', openedTile = null;
  function number(value) { return value.toLocaleString(window.NIHONGO_I18N.locale); }
  function buildWall() {
    var section = block(tr('Kanji-Wand'), 'wall');
    section.classList.add('home-wall');
    section.appendChild(el('p', 'home-note', tr('Jedes Kanji leuchtet auf, sobald du seine Seite geöffnet hast.') + ' ')).appendChild(el('span', 'home-wall-total'));
    // Narrow screens show one level at a time (styles.css).
    var choice = section.appendChild(el('div', 'home-wall-choice'));
    choice.setAttribute('role', 'group');
    choice.setAttribute('aria-label', tr('JLPT-Stufe'));
    tiles = {};
    window.START_DATA.wall.forEach(function (group) {
      var pick = choice.appendChild(el('button', 'filter-btn', group.level));
      pick.type = 'button';
      pick.dataset.level = group.level;
      var part = section.appendChild(el('section', 'home-wall-level'));
      part.dataset.level = group.level;
      var heading = part.appendChild(el('h3', 'home-wall-title', group.level + ' '));
      heading.id = 'home-wall-' + group.level;
      heading.appendChild(el('span', 'home-wall-count'));
      part.setAttribute('aria-labelledby', heading.id);
      var grid = part.appendChild(el('div', 'home-wall-grid'));
      Array.from(group.kanji).forEach(function (kanji, i) {
        var tile = grid.appendChild(el('button', '', kanji));
        tile.type = 'button';
        tile.title = group.meanings[i];
        // One Tab stop per level; the arrow keys move inside it.
        tile.tabIndex = i ? -1 : 0;
        tiles[kanji] = tile;
      });
      grid.addEventListener('keydown', moveInGrid);
    });
    choice.addEventListener('click', function (e) {
      var pick = e.target.closest('button');
      if (pick) { wallLevel = pick.dataset.level; showLevel(section); }
    });
    section.addEventListener('click', function (e) {
      var tile = e.target.closest('.home-wall-grid button');
      if (!tile) return;
      stopAt(tile);
      openedTile = { tile: tile, top: tile.getBoundingClientRect().top };
      openFrom(tile, 'kanji', function (item) { return item.kanji === tile.textContent; });
    });
    showLevel(section);
    parts.wall.replaceChildren(section);
  }
  function showLevel(section) {
    section.querySelectorAll('.home-wall-choice button').forEach(function (pick) { pick.setAttribute('aria-pressed', String(pick.dataset.level === wallLevel)); });
    section.querySelectorAll('.home-wall-level').forEach(function (part) { part.classList.toggle('chosen', part.dataset.level === wallLevel); });
  }
  function stopAt(tile) {
    tile.parentNode.querySelectorAll('[tabindex="0"]').forEach(function (other) { other.tabIndex = -1; });
    tile.tabIndex = 0;
  }
  // Back from a kanji opened here, its tile is where it was, though the lists above may have grown.
  function returnToTile() {
    var from = openedTile;
    openedTile = null;
    // After workspace.js has restored the position of the page.
    if (from) window.requestAnimationFrame(function () {
      if (!onPage() || !from.tile.offsetParent) return;
      window.scrollBy(0, from.tile.getBoundingClientRect().top - from.top);
      from.tile.focus({ preventScroll: true });
    });
  }
  function moveInGrid(e) {
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    var all = Array.from(this.children), at = all.indexOf(e.target), columns = 1;
    if (at === -1) return;
    while (all[columns] && all[columns].offsetTop === all[0].offsetTop) columns++;
    var to = { ArrowLeft: at - 1, ArrowRight: at + 1, ArrowUp: at - columns, ArrowDown: at + columns, Home: 0, End: all.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (!all[to]) return;
    stopAt(all[to]);
    all[to].focus();
  }
  // Lights the tiles of the opened kanji; those new since the last view do it visibly.
  function renderWall() {
    var before = lit;
    if (!tiles) buildWall();
    lit = {};
    app.workspace.seenKanji().forEach(function (kanji) { if (tiles[kanji]) lit[kanji] = true; });
    Object.keys(before || {}).forEach(function (kanji) { tiles[kanji].classList.remove('new'); });
    Object.keys(lit).forEach(function (kanji) {
      if (before && before[kanji]) return;
      tiles[kanji].classList.add('lit');
      if (before) tiles[kanji].classList.add('new');
      tiles[kanji].title += ' · ' + tr('geöffnet');
    });
    var total = 0, all = 0;
    parts.wall.querySelectorAll('.home-wall-level').forEach(function (part) {
      var size = part.querySelector('.home-wall-grid').children.length, count = part.querySelectorAll('.lit').length;
      total += count;
      all += size;
      part.querySelector('.home-wall-count').textContent = tr('{count} von {total}', { count: number(count), total: number(size) });
    });
    parts.wall.querySelector('.home-wall-total').textContent = tr('{count} von {total} geöffnet.', { count: number(total), total: number(all) });
  }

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

  function recentBlock() {
    var stored = app.workspace.storedRecent();
    if (!stored.length) return null;
    var section = block(tr('Zuletzt angesehen'), 'recent'), list = section.appendChild(el('ul', 'gs-list'));
    app.workspace.recent().forEach(function (entry) {
      list.appendChild(el('li')).appendChild(app.globalSearch.row(entry.name, entry.item, open));
    });
    if (stored.some(function (entry) { return pending[entry[0]]; })) section.appendChild(el('p', 'home-note', tr('Lädt…')));
    var clear = section.appendChild(el('button', 'gs-more', tr('Verlauf löschen')));
    clear.type = 'button';
    clear.addEventListener('click', function () { app.workspace.forgetRecent(); refresh(); document.getElementById('page-title').focus({ preventScroll: true }); });
    return section;
  }

  // The bookmarks of every section, the newest first; "show all" is the section's own list.
  function bookmarkBlock() {
    var groups = SECTIONS.map(function (section) { return { name: section[0], label: tr(section[1]), ids: getBookmarks(section[0]) }; })
      .filter(function (group) { return group.ids.length; });
    if (!groups.length) return null;
    var section = block(tr('Lesezeichen'), 'bookmarks');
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
    return { app: FORMAT, version: VERSION, exported: new Date().toISOString(), stars: stars, recent: app.workspace.storedRecent(), seenKanji: app.workspace.seenKanji(),
      comprehension: window.Comprehension.exportProgress(), tests: window.QuizModule.history() };
  }
  // Adds what the file has and this browser lacks: { stars, recent, kanji, units, tests } counts what was
  // added; null when the file is no backup of this app.
  function importData(data) {
    if (!data || typeof data !== 'object' || data.app !== FORMAT || data.version !== VERSION) return null;
    var stars = data.stars && typeof data.stars === 'object' ? data.stars : {}, added = { stars: 0, recent: 0, kanji: 0, units: 0, tests: 0 };
    SECTIONS.forEach(function (section) { added.stars += addBookmarks(section[0], stars[section[0]]); });
    added.kanji = app.workspace.addSeenKanji(data.seenKanji);
    added.recent = app.workspace.importRecent(data.recent);
    added.units = window.Comprehension.importProgress(data.comprehension);
    added.tests = window.QuizModule.importHistory(data.tests);
    return added;
  }
  function say(text) {
    notice = text;
    var status = host.querySelector('.home-status');
    if (status) status.textContent = text;
  }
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
      if (added.kanji) gains.push(tr('Geöffnete Kanji') + ': ' + added.kanji);
      if (added.units) gains.push(tr('Lese- und Höreinheiten') + ': ' + added.units);
      if (added.tests) gains.push(tr('Tests') + ': ' + added.tests);
      notice = gains.length ? tr('Hinzugefügt:') + ' ' + gains.join(' · ') : tr('Die Datei enthält nichts, was hier fehlt.');
      load();
      refresh();
    };
    reader.readAsText(file);
  }
  function dataBlock() {
    var section = block(tr('Deine Daten'), 'data');
    section.classList.add('home-data');
    section.appendChild(el('p', 'home-note', tr('Lesezeichen, zuletzt Angesehenes, geöffnete Kanji, Lese- und Hörfortschritt und Testergebnisse liegen nur in diesem Browser. Eine Datei nimmt sie auf ein anderes Gerät mit. Ein Import fügt hinzu und löscht nichts.')));
    var actions = section.appendChild(el('div', 'home-actions'));
    var save = actions.appendChild(el('button', 'btn', tr('Exportieren')));
    save.type = 'button';
    save.addEventListener('click', download);
    var input = actions.appendChild(el('input'));
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.hidden = true;
    input.setAttribute('aria-label', tr('Sicherungsdatei wählen'));
    input.addEventListener('change', function () { if (input.files && input.files[0]) read(input.files[0]); input.value = ''; });
    var pick = actions.appendChild(el('button', 'btn', tr('Importieren')));
    pick.type = 'button';
    pick.addEventListener('click', function () { input.click(); });
    var status = section.appendChild(el('p', 'home-note home-status', notice));
    status.setAttribute('role', 'status');
    return section;
  }

  // --- Page ---
  function render() {
    renderData();
    parts.lists.textContent = '';
    var left = [practiceBlock(), recentBlock()].filter(Boolean), right = bookmarkBlock();
    if (!left.length && !right) {
      parts.lists.appendChild(el('p', 'home-empty', tr('Was du öffnest, mit einem Lesezeichen versiehst oder übst, erscheint auf dieser Seite.')));
    } else {
      // Two columns on wide screens, when there is something for both.
      var grid = parts.lists.appendChild(el('div', 'home-grid' + (left.length && right ? '' : ' home-single')));
      if (left.length) { var first = grid.appendChild(el('div', 'home-column')); left.forEach(function (part) { first.appendChild(part); }); }
      if (right) grid.appendChild(el('div', 'home-column')).appendChild(right);
    }
    parts.data.replaceChildren(dataBlock());
  }
  function show() {
    load();
    loadData();
    render();
    if (drawing) drawing.play();
    returnToTile();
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
