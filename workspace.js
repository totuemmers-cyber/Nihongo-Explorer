/* Navigation and presentation. Section continues to own data, filtering and batching. */
(function () {
  'use strict';
  var app = window.app;
  var sections = app.sections;
  var titles = { home: 'Start', reading: 'Lesen', listening: 'Hören', kana: 'Kana', radicals: 'Radikale', kanji: 'Kanji', vocab: 'Vokabeln', onomatopoeia: 'Lautmalerei', grammar: 'Grammatik', counters: 'Zahlen', quiz: 'Quiz' };
  var descriptions = {
    home: 'Weitermachen, wo du aufgehört hast.',
    reading: 'Japanische Texte verstehen, mit gezielter Unterstützung.',
    listening: 'Zuhören, Zusammenhänge erkennen und Entscheidungen verstehen.',
    kana: 'Die japanischen Silbenschriften entdecken und anhören.',
    radicals: 'Die Bausteine der Kanji kennenlernen.',
    kanji: 'Zeichen, Lesungen und Zusammenhänge entdecken.',
    vocab: 'Das passende Wort finden. Seinen Gebrauch verstehen.',
    onomatopoeia: 'Geräusche, Gefühle und Bewegungen in Worte fassen.',
    grammar: 'Muster nachschlagen oder Schritt für Schritt lernen.',
    counters: 'Mengen ausdrücken und richtig zählen.',
    quiz: 'Wissen festigen, in deinem eigenen Tempo.'
  };
  var workspace = document.querySelector('.workspace');
  var sidebar = document.getElementById('sidebar');
  var current = null;
  var restoring = false;
  var revision = 0;
  var historyIndex = 0;
  var counterView = 'counters';
  var savedScroll = {};
  var relatedBack = false;
  var helpTrigger = null;
  var lastHash = '';
  var returnTargets = {};
  var priorSnapshot = null;
  var topbar = document.getElementById('topbar');
  var summaries = document.getElementById('filter-summaries');
  var moreToggle = document.getElementById('more-toggle');
  var morePanel = document.getElementById('more-panel');
  // From this width the bar has room for every filter; below it they are in a menu.
  var WIDE_BAR = 1400;

  function idOf(sec, item) {
    if (!item) return null;
    if (sec.name === 'kanji') return item.kanji;
    if (sec.name === 'radicals') return String(item.number);
    return String(getItemId(item, item.word + (sec.name === 'vocab' ? '|' + (item.reading || '') : '')));
  }
  function resolveId(sec, id) {
    return sec.name === 'vocab' && window.resolveVocabularyId ? window.resolveVocabularyId(id) : id;
  }
  function findById(sec, id) {
    if (id === null || id === undefined) return null;
    var target = resolveId(sec, id);
    return sec.allItems.find(function (item) { return idOf(sec, item) === target; })
      // Consolidated entries keep their former IDs for deep links and restored sessions.
      || sec.allItems.find(function (item) { return (item.legacyIds || []).indexOf(target) !== -1; })
      || null;
  }
  // --- Recently opened entries, newest first, for the global search (global-search.js) ---
  var RECENT_KEY = 'nihongo-recent', RECENT_MAX = 15;
  function storedRecent() {
    return window.NIHONGO_STORAGE.local.getJSON(RECENT_KEY, [], Array.isArray).filter(function (entry) {
      return Array.isArray(entry) && sections[entry[0]] && typeof entry[1] === 'string' && entry[1];
    });
  }
  function remember(sec, item) {
    var id = idOf(sec, item);
    if (!id) return;
    var list = storedRecent().filter(function (entry) { return entry[0] !== sec.name || resolveId(sec, entry[1]) !== id; });
    list.unshift([sec.name, id]);
    window.NIHONGO_STORAGE.local.setJSON(RECENT_KEY, list.slice(0, RECENT_MAX));
  }
  // Entries from a backup file (start.js) follow those stored here, each once, up to the limit;
  // nothing stored is dropped for them. Returns how many were added.
  function importRecent(list) {
    var stored = storedRecent(), added = 0;
    (Array.isArray(list) ? list : []).forEach(function (entry) {
      if (stored.length >= RECENT_MAX || !Array.isArray(entry) || !sections[entry[0]] || typeof entry[1] !== 'string' || !entry[1]) return;
      if (stored.some(function (own) { return own[0] === entry[0] && own[1] === entry[1]; })) return;
      stored.push([entry[0], entry[1]]);
      added++;
    });
    if (added) window.NIHONGO_STORAGE.local.setJSON(RECENT_KEY, stored);
    return added;
  }
  // --- Every kanji whose page was opened, for the wall on the start page (start.js) ---
  // The history above is short and can be cleared; this list only grows. It starts with the kanji
  // of the history, so that those opened before the wall existed count too.
  var SEEN_KEY = 'nihongo-seen-kanji';
  function oneKanji(value) { return typeof value === 'string' && /^(?:[㐀-鿿豈-﫿]|[\ud840-\ud87f][\udc00-\udfff])$/.test(value); }
  function seenKanji() {
    var stored = window.NIHONGO_STORAGE.local.getJSON(SEEN_KEY, null, Array.isArray);
    if (stored) return stored.filter(oneKanji);
    return storedRecent().filter(function (entry) { return entry[0] === 'kanji' && oneKanji(entry[1]); }).map(function (entry) { return entry[1]; });
  }
  // Adds kanji to the list, each once; returns how many were new.
  function addSeenKanji(list) {
    var seen = seenKanji(), count = seen.length;
    (Array.isArray(list) ? list : []).forEach(function (kanji) { if (oneKanji(kanji) && seen.indexOf(kanji) === -1) seen.push(kanji); });
    window.NIHONGO_STORAGE.local.setJSON(SEEN_KEY, seen);
    return seen.length - count;
  }
  // [{ name, item }] of the loaded sections; entries that no longer exist are left out.
  function recent() {
    return storedRecent().map(function (entry) {
      var sec = sections[entry[0]];
      return { name: sec.name, item: sec.isLoaded ? findById(sec, entry[1]) : null };
    }).filter(function (entry) { return entry.item; });
  }
  function route() {
    var name = app.activeTab;
    if (name === "reading" || name === "listening") return "#" + name + window.Comprehension.route(name);
    if (current) return '#' + name + '/' + encodeURIComponent(idOf(current, current.selectedItem));
    if (name === 'grammar' && window.Lessons && window.Lessons.view === 'lessons') {
      return '#grammar/lesson' + (window.Lessons.selected ? '/' + encodeURIComponent(window.Lessons.selected) : '');
    }
    if (name === 'counters' && counterView === 'numbers') return '#counters/numbers';
    return '#' + name;
  }
  function snapshot() {
    var state = { sections: {}, tab: app.activeTab, scroll: Object.assign({}, savedScroll), counterView: counterView, back: relatedBack };
    state.scroll[app.activeTab] = window.scrollY;
    Object.keys(sections).forEach(function (name) {
      var sec = sections[name];
      state.sections[name] = {
        filters: Object.assign({}, sec.filters), query: sec.dom.search.value,
        sort: sec.currentSort, count: sec.renderedCount, selected: idOf(sec, sec.selectedItem) || sec._pendingSelectionId,
        returnId: sec._returnId || null, open: current === sec,
        detailScroll: sec.dom.overlay.querySelector('.detail-panel').scrollTop
      };
    });
    state.kanjiRadical = app.activeRadical ? { radical: app.activeRadical, meaning: app.activeRadicalMeaning || '' } : null;
    state.comprehension = window.Comprehension.snapshot();
    if (window.Lessons) state.lessons = window.Lessons.snapshot();
    return state;
  }
  function storeSession(state) {
    window.NIHONGO_STORAGE.session.setJSON('nihongo-workspace', state);
  }
  function writeHistory(replace, state, hash) {
    try {
      history[replace ? 'replaceState' : 'pushState'](state, '', hash);
    } catch (error) {
      // Some file: implementations reject even same-document History API URLs.
      // Keep the static-file workflow functional using native fragment navigation.
      if (location.protocol !== 'file:' || error.name !== 'SecurityError') throw error;
      if (location.hash !== hash) {
        if (replace) location.replace(hash);
        else location.hash = hash;
      }
      history.replaceState(state, '');
    }
  }
  function save() {
    if (restoring) return;
    var state = snapshot();
    writeHistory(true, { workspace: state, index: historyIndex }, lastHash || route());
    storeSession(state);
  }
  function commit() {
    if (restoring) return;
    var hash = route();
    var state = snapshot();
    if (hash === lastHash) writeHistory(true, { workspace: state, index: historyIndex }, hash);
    else writeHistory(false, { workspace: state, index: ++historyIndex }, hash);
    lastHash = hash;
    priorSnapshot = state;
    storeSession(state);
  }
  function message(text) {
    var el = document.getElementById('route-message');
    el.textContent = text;
    el.classList.toggle('hidden', !text);
  }
  function visibleFocusable(host) {
    return Array.from(host.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), summary, [tabindex="0"]')).filter(function (el) {
      return !el.closest('.hidden, [hidden], [inert], .conjugation-body.collapsed, .counters-numbers-body.collapsed') && !el.closest('details:not([open]) > :not(summary)');
    });
  }
  function trap(event, host) {
    if (event.key !== 'Tab') return;
    var els = visibleFocusable(host);
    var first = els[0], last = els[els.length - 1];
    if (event.shiftKey && (document.activeElement === first || !els.includes(document.activeElement))) {
      event.preventDefault(); if (last) last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !els.includes(document.activeElement))) {
      event.preventDefault(); if (first) first.focus();
    }
  }
  function searchOpen() { return !!(app.globalSearch && app.globalSearch.isOpen()); }
  // How an open entry is shown: a kanji as a 'page' beside the rail, the others as a 'pane' beside
  // their list; where there is no room for that, as a 'dialog' over everything.
  function detailMode(sec) {
    if (sec.name === 'kanji' && window.innerWidth >= 1024) return 'page';
    return window.innerWidth >= 1280 ? 'pane' : 'dialog';
  }
  function setInert() {
    // The help and the global search are modal over everything, including an open detail.
    var help = !document.getElementById('help-overlay').classList.contains('hidden') || searchOpen();
    var drawer = sidebar.classList.contains('open') && window.innerWidth < 1024;
    var mode = current ? detailMode(current) : null;
    // A page covers the list but not the rail.
    workspace.inert = !!(help || drawer || mode === 'dialog' || mode === 'page');
    sidebar.inert = !!(help || mode === 'dialog');
    document.querySelector('.compact-header').inert = !!(help || drawer || mode === 'dialog');
    Object.keys(sections).forEach(function (name) { sections[name].dom.overlay.inert = !!help; });
    document.body.style.overflow = help || drawer || mode === 'dialog' || mode === 'page' ? 'hidden' : '';
    document.documentElement.classList.toggle('page-open', mode === 'page');
  }
  function adaptDetail() {
    var mode = current ? detailMode(current) : null;
    workspace.classList.toggle('with-detail', mode === 'pane');
    if (current) {
      var panel = current.dom.overlay.querySelector('.detail-panel');
      current.dom.overlay.classList.toggle('as-pane', mode === 'pane');
      current.dom.overlay.classList.toggle('as-page', mode === 'page');
      panel.setAttribute('role', mode === 'pane' ? 'complementary' : mode === 'page' ? 'region' : 'dialog');
      if (mode === 'dialog') panel.setAttribute('aria-modal', 'true');
      else panel.removeAttribute('aria-modal');
      var covered = mode === 'dialog' ? !panel.contains(document.activeElement) : mode === 'page' && workspace.contains(document.activeElement);
      if (covered) current.dom.closeBtn.focus({ preventScroll: true });
    }
    setInert();
  }
  function hideDetail() {
    if (!current) return;
    current.dom.overlay.classList.add('hidden');
    current = null;
    workspace.classList.remove('with-detail');
    setInert();
  }
  function markSelection(sec) {
    var id = idOf(sec, sec.selectedItem);
    sec.dom.grid.querySelectorAll('[data-item-id]').forEach(function (card) {
      var selected = card.dataset.itemId === id;
      card.classList.toggle('selected', selected);
      var button = card.querySelector('.entry-open');
      if (selected) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }
  function updateNavigation(sec) {
    var index = sec.filteredItems.indexOf(sec.selectedItem), count = sec.filteredItems.length;
    sec.currentDetailIndex = index;
    if (index >= 0) sec._gapIndex = -1;
    // gap: the position of an open entry that just left the list (section-configs.js bookmarkchange).
    var gap = index < 0 && sec._gapIndex >= 0 ? Math.min(sec._gapIndex, count) : -1;
    sec.dom.prevBtn.disabled = index >= 0 ? index <= 0 : gap <= 0;
    sec.dom.nextBtn.disabled = index >= 0 ? index >= count - 1 : gap < 0 || gap >= count;
    sec.dom.overlay.querySelector('.detail-position').textContent = index >= 0 ? (index + 1) + ' / ' + count
      : gap >= 0 ? tr('Nicht mehr in der Liste') : tr('Verknüpfter Eintrag');
    var back = sec.dom.overlay.querySelector('.detail-back');
    back.hidden = !relatedBack;
    back.textContent = window.Lessons && window.Lessons.view === 'lessons' ? tr('← Zurück zur Lektion') : tr('← Zurück');
    // The kanji page has one way out, named by where it leads.
    if (sec.name === 'kanji') sec.dom.closeBtn.textContent = relatedBack ? back.textContent : tr('← Alle Kanji');
    markSelection(sec);
  }
  function present(sec, item, options) {
    options = options || {};
    sec._gapIndex = -1;
    var wasOpen = current === sec;
    if (!wasOpen && !options.related && !restoring) {
      var trigger = sec._triggerEl;
      if (!trigger || !trigger.isConnected || trigger.closest('.detail-overlay')) trigger = document.activeElement;
      returnTargets[sec.name] = trigger;
      var card = trigger && trigger.closest('[data-item-id]');
      sec._returnId = card ? card.dataset.itemId : idOf(sec, item);
      relatedBack = false;
    }
    if (!restoring && !options.skipSave) save();
    if (options.related) relatedBack = true;
    if (current && current !== sec) hideDetail();
    sec.selectedItem = item;
    sec._pendingSelectionId = null;
    sec.currentDetailIndex = sec.filteredItems.indexOf(item);
    sec.config.openDetail(item, sec.dom, sec);
    current = sec;
    sec.dom.overlay.classList.remove('hidden');
    var panel = sec.dom.overlay.querySelector('.detail-panel');
    var title = sec.dom.overlay.querySelector('.reader-label');
    title.textContent = tr(sec.name === 'counters' ? 'Zählwörter' : titles[sec.name]) + ' · ' + (item.kanji || item.radical || item.word || item.pattern);
    // Every reference shares the same actions, including sections that had none.
    if (!panel.querySelector('.detail-bookmark-btn')) createDetailBookmark('#' + sec.dom.overlay.id + ' .reader-actions', sec.name, idOf(sec, item));
    var detailBookmark = panel.querySelector('.detail-bookmark-btn');
    detailBookmark.dataset.bookmarkId = idOf(sec, item);
    if (sec.name === 'grammar' || sec.name === 'counters' || sec.name === 'radicals') {
      detailBookmark.remove();
      createDetailBookmark('#' + sec.dom.overlay.id + ' .reader-actions', sec.name, idOf(sec, item));
      createSpeakButton('#' + sec.dom.overlay.id + ' .reader-actions', { reading: item.reading || item.pattern || item.kanji });
    }
    panel.scrollTop = 0;
    updateNavigation(sec);
    accessibleContent(panel);
    adaptDetail();
    if (!options.noFocus && !wasOpen) sec.dom.closeBtn.focus({ preventScroll: true });
    if (!options.noFocus && wasOpen && !panel.contains(document.activeElement)) title.focus({ preventScroll: true });
    commit();
    // An entry opened on purpose: from a list, the search or a cross-reference. Restored views,
    // a tab's last entry and paging with the arrows are not lookups.
    // The list of opened kanji first: it may still have to take over the history as it was.
    if (sec.name === 'kanji') addSeenKanji([item.kanji]);
    if (!restoring && !options.noFocus && !options.paging) remember(sec, item);
  }
  function close(sec) {
    if (relatedBack) { history.back(); return; }
    save();
    sec.selectedItem = null;
    sec.currentDetailIndex = -1;
    hideDetail();
    markSelection(sec);
    commit();
    restoreFocus(sec);
  }
  function dismiss() {
    if (current) { current.selectedItem = null; current.currentDetailIndex = -1; markSelection(current); }
    relatedBack = false;
    hideDetail();
  }
  function restoreFocus(sec) {
    var target = returnTargets[sec.name];
    if (!target || !target.isConnected || target.closest('.hidden, [hidden]')) {
      var card = Array.from(sec.dom.grid.querySelectorAll('[data-item-id]')).find(function (el) { return el.dataset.itemId === sec._returnId; });
      target = card && card.querySelector('.entry-open');
    }
    if (!target || !target.isConnected || target.closest('.detail-overlay')) target = sec.dom.search;
    target.focus({ preventScroll: true });
  }
  function syncFilters(sec) {
    (sec.config.filterGroups || []).forEach(function (group) {
      sec.dom.controls.querySelectorAll(group.selector).forEach(function (btn) {
        var active = btn.getAttribute(group.dataAttr) === sec.filters[group.stateKey];
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    });
    var bm = sec.dom.controls.querySelector('.bm-toggle');
    bm.dataset.bm = sec.filters.bookmarks || 'all';
    bm.textContent = sec.filters.bookmarks === 'starred' ? '★' : '☆';
    bm.classList.toggle('active', sec.filters.bookmarks === 'starred');
    bm.setAttribute('aria-pressed', String(sec.filters.bookmarks === 'starred'));
    if (sec.dom.sort) sec.dom.sort.value = sec.currentSort;
    if (sec.name === 'vocab') {
      document.getElementById('vocab-type-select').value = sec.filters.type || 'all';
      document.getElementById('vocab-evidence-select').value = sec.filters.evidence || 'all';
    }
    if (sec.name === 'counters') document.getElementById('counter-cat-select').value = sec.filters.category || 'all';
    if (sec.name === 'kanji') document.getElementById('kanji-strokes-select').value = sec.filters.strokes || 'all';
    sec.dom.clearSearch.classList.toggle('visible', !!sec.dom.search.value);
  }
  function reset(sec) {
    clearTimeout(sec.searchTimeout);
    sec.dom.search.value = '';
    Object.keys(sec.filters).forEach(function (key) { sec.filters[key] = 'all'; });
    sec.currentSort = sec.config.defaultSort || null;
    if (sec.name === 'kanji') app.clearRadicalFilter();
    syncFilters(sec);
    sec.applyFilters();
  }
  // An empty search result is not a dead end: search every section, or an outside dictionary.
  function updateEmptyState(sec) {
    if (!sec.dom.noResults) return;
    var more = sec.dom.noResults.querySelector('.no-results-more');
    if (!more) { more = document.createElement('p'); more.className = 'no-results-more'; sec.dom.noResults.appendChild(more); }
    var query = sec.dom.search.value.trim();
    more.textContent = '';
    more.hidden = !query || sec.filteredItems.length > 0 || !app.globalSearch;
    if (more.hidden) return;
    var everywhere = document.createElement('button');
    everywhere.type = 'button';
    everywhere.className = 'btn btn-pill';
    everywhere.textContent = tr('Überall nach „{query}“ suchen', { query: query });
    everywhere.onclick = function () { app.globalSearch.open(query); };
    more.appendChild(everywhere);
    more.appendChild(app.globalSearch.dictionaryLinks(query, 'empty'));
  }
  function collectionChanged(sec) {
    if (sec._pendingSelectionId && sec.isLoaded) {
      sec.selectedItem = findById(sec, sec._pendingSelectionId);
      sec._pendingSelectionId = null;
    }
    syncFilters(sec);
    updateEmptyState(sec);
    if (sec.name === 'kanji' && app.kanjiParts) app.kanjiParts.update();
    var filters = Object.keys(sec.filters).filter(function (key) { return sec.filters[key] && sec.filters[key] !== 'all'; }).map(function (key) {
      if (key === 'bookmarks') return tr('Nur Lesezeichen');
      if (key === 'evidence') return sec.filters[key] === 'backed' ? tr('Belegte Level') : tr('Geschätzte Level');
      if (key === 'strokes') return strokeCountLabel(sec.filters[key]);
      if (key === 'parts') return tr('Teile: {parts}', { parts: Array.from(sec.filters[key]).join(' ') });
      // Filter values are German data keys (levels, categories, word types).
      return /^N[1-5]$|^\d+$/.test(sec.filters[key]) ? sec.filters[key] : tr(sec.filters[key]);
    });
    if (sec.dom.search.value) filters.unshift(tr('„{query}“', { query: sec.dom.search.value }));
    if (sec.name === 'kanji' && app.activeRadical) filters.push(tr('Radikal {radical}', { radical: app.activeRadical }));
    // One line under the bar, only while something is filtered.
    sec.dom.summary.hidden = !filters.length;
    sec.dom.summary.querySelector('.filter-summary-text').textContent = filters.join(' · ');
    sec.dom.summary.querySelector('.filter-summary-count').textContent = sec.isLoaded ? entryCountLabel(sec) : '';
    // The filter menu shows that one of its choices is active.
    var menu = sec.dom.controls.querySelector('.secondary-filters');
    if (menu) menu.classList.toggle('has-active', ['type', 'evidence', 'category', 'strokes'].some(function (key) { return sec.filters[key] && sec.filters[key] !== 'all'; }) || sec.currentSort !== (sec.config.defaultSort || null));
    if (sec.dom.noResults) {
      sec.dom.noResults.querySelector('p').textContent = sec.filters.bookmarks === 'starred' && !getBookmarks(sec.name).length
        ? tr('Noch keine Lesezeichen. Mit dem Stern kannst du Einträge für später speichern.')
        : tr('Keine passenden Einträge. Ändere deine Suche oder setze die Filter zurück.');
      sec.dom.noResults.classList.toggle('hidden', !sec.isLoaded || !!sec.filteredItems.length);
    }
    if (current === sec) updateNavigation(sec);
    if (!restoring) save();
  }
  function beforeSwitch(tab) {
    if (!titles[tab]) return false;
    if (restoring) { window.Comprehension.stop(); hideDetail(); return true; }
    revision++;
    if (app.activeTab === 'quiz' && tab !== 'quiz' && !window.QuizModule.requestExit()) return false;
    save();
    // Choosing the section that is already open leads from an entry back to its list.
    if (current && tab === app.activeTab) dismiss();
    window.Comprehension.stop();
    savedScroll[app.activeTab] = window.scrollY;
    hideDetail();
    relatedBack = false;
    return true;
  }
  function afterSwitch(tab) {
    document.getElementById('page-title').textContent = tr(titles[tab]);
    document.getElementById('page-description').textContent = tr(descriptions[tab]);
    workspace.dataset.tab = tab;
    document.getElementById('kana-controls').classList.toggle('hidden', tab !== 'kana');
    Array.from(summaries.children).forEach(function (row) { row.classList.toggle('hidden', row.dataset.section !== tab); });
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      if (btn.dataset.tab === tab) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    // The bottom bar has the three most used sections; the others are behind "Mehr".
    var direct = false;
    document.querySelectorAll('[data-go]').forEach(function (btn) {
      if (btn.dataset.go === tab) { btn.setAttribute('aria-current', 'page'); direct = true; }
      else btn.removeAttribute('aria-current');
    });
    document.getElementById('nav-toggle').classList.toggle('current', !direct);
    closeMenus();
    setMore(false);
    setDrawer(false);
    message('');
    ['reading', 'listening'].forEach(function (skill) { document.getElementById(skill + '-tab').classList.toggle('hidden', tab !== skill); });
    if (!restoring) {
      if (tab === 'reading' || tab === 'listening') window.Comprehension.activate(tab).catch(function () {});
      var sec = sections[tab];
      // Beside its list the last entry opens again; where it would cover the list, the list comes first.
      if (sec && sec.selectedItem && detailMode(sec) === 'pane') present(sec, sec.selectedItem, { noFocus: true, skipSave: true });
      else if (sec) { sec.selectedItem = null; sec.currentDetailIndex = -1; markSelection(sec); }
      commit();
      document.getElementById('page-title').focus({ preventScroll: true });
      window.scrollTo(0, savedScroll[tab] || 0);
    }
    app.updateCount();
  }
  async function openRelated(name, predicate) {
    save();
    var origin = current;
    var expected = ++revision;
    try {
      if (!sections[name].isLoaded) await app.ensureSectionLoaded(name);
      if (expected !== revision) return;
      var item = sections[name].allItems.find(predicate);
      if (!item) { message(tr('Dieser verknüpfte Eintrag ist nicht verfügbar.')); return; }
      if (app.activeTab !== name) {
        restoring = true;
        app.switchTab(name);
        restoring = false;
      }
      if (origin) returnTargets[name] = returnTargets[origin.name];
      present(sections[name], item, { related: true, skipSave: true });
    } catch (e) { message(tr('Der verknüpfte Eintrag konnte nicht geladen werden. Bitte erneut versuchen.')); }
    finally { restoring = false; }
  }
  // A reading or listening unit as a cross-reference: Back returns to the entry it came from.
  async function openUnit(skill, id) {
    save();
    var expected = ++revision;
    relatedBack = false;
    // The tab switches without its own history entry; the unit is the next view.
    restoring = true;
    app.switchTab(skill);
    restoring = false;
    try {
      await window.Comprehension.show(skill, id);
      if (expected === revision) commit();
    } catch (e) { message(tr('Die Einheit konnte nicht geladen werden. Bitte erneut versuchen.')); }
  }
  async function restore(hash, state) {
    var version = ++revision;
    var failed = false;
    restoring = true;
    hideDetail();
    var parts;
    try { parts = hash.replace(/^#/, '').split('/').map(decodeURIComponent); } catch (e) { parts = ['home']; }
    var tab = titles[parts[0]] ? parts[0] : 'home';
    var invalidSection = !titles[parts[0]] && !!parts[0];
    relatedBack = !!(state && state.back);
    if (state) {
      savedScroll = Object.assign({}, state.scroll);
      counterView = state.counterView || 'counters';
      var radical = state.kanjiRadical;
      if (radical && radical.radical) { if (app.activeRadical !== radical.radical) app.setRadicalFilter(radical.radical, radical.meaning); }
      else if (app.activeRadical) app.clearRadicalFilter();
      Object.keys(sections).forEach(function (name) {
        var saved = state.sections[name];
        if (!saved) return;
        var sec = sections[name];
        clearTimeout(sec.searchTimeout);
        sec.filters = Object.assign({}, saved.filters);
        sec.dom.search.value = saved.query;
        sec.currentSort = saved.sort;
        sec._returnId = saved.returnId;
        sec._pendingSelectionId = saved.selected;
        sec.selectedItem = findById(sec, saved.selected);
        syncFilters(sec);
        if (sec.isLoaded) sec.applyFilters();
      });
    }
    app.switchTab(tab);
    try {
      await app.ensureSectionLoaded(tab);
      if (version !== revision) return;
      if (tab === 'reading' || tab === 'listening') {
        await window.Comprehension.activate(tab, state && state.comprehension, parts[1] || null);
        if (version !== revision) return;
      }
      if (tab === 'grammar' && (parts[1] === 'lesson' || (state && state.back && state.tab === tab && state.lessons && state.lessons.view === 'lessons' && state.sections.grammar.selected === parts[1]))) {
        await app.ensureGrammarLessonsLoaded();
        if (version !== revision) return;
        window.Lessons.restore(state && state.lessons, parts[1] === 'lesson' ? parts[2] : null);
      } else if (window.Lessons && tab === 'grammar') window.Lessons.setView('reference', true);
      if (tab === 'counters') setCounterView(parts[1] === 'numbers' ? 'numbers' : 'counters', true);
      var sec = sections[tab];
      if (sec && parts[1] && parts[1] !== 'lesson' && !(tab === 'counters' && parts[1] === 'numbers')) {
        var item = findById(sec, parts[1]);
        if (item) present(sec, item, { noFocus: true, related: relatedBack });
        else { sec.selectedItem = null; message(tr('Dieser Eintrag wurde nicht gefunden. Du bist wieder in der Sammlung.')); }
      } else if (sec) { sec.selectedItem = null; sec.currentDetailIndex = -1; markSelection(sec); }
      if (sec && state && state.sections[tab]) {
        var saved = state.sections[tab];
        while (sec.batchSize && sec.renderedCount < Math.min(saved.count, sec.filteredItems.length)) sec.renderBatch();
        sec.dom.overlay.querySelector('.detail-panel').scrollTop = saved.detailScroll || 0;
        if (!current && saved.returnId) restoreFocus(sec);
      }
      if (invalidSection) message(tr('Dieser Bereich wurde nicht gefunden. Du bist auf der Startseite.'));
      app.updateCount();
      if (current) current.dom.closeBtn.focus({ preventScroll: true });
      window.scrollTo(0, savedScroll[tab] || 0);
    } catch (e) {
      failed = true;
      message(tr('Der Eintrag konnte nicht geladen werden.'));
      var retry = document.createElement('button');
      retry.textContent = tr('Link erneut öffnen');
      retry.addEventListener('click', function () { restore(hash, state); });
      document.getElementById('route-message').appendChild(retry);
    } finally {
      if (version === revision) {
        restoring = false;
        lastHash = failed ? hash : route();
        writeHistory(true, { workspace: snapshot(), index: historyIndex }, lastHash);
        priorSnapshot = snapshot();
      }
    }
  }
  function setDrawer(open) {
    sidebar.classList.toggle('open', open);
    if (open && window.innerWidth < 1024) { sidebar.setAttribute('role', 'dialog'); sidebar.setAttribute('aria-modal', 'true'); }
    else { sidebar.removeAttribute('role'); sidebar.removeAttribute('aria-modal'); }
    document.getElementById('nav-toggle').setAttribute('aria-expanded', String(open));
    document.getElementById('nav-backdrop').classList.toggle('hidden', !open);
    if (open) sidebar.querySelector('[aria-current="page"]').focus();
    setInert();
  }
  // Language and settings beside the rail; on narrow screens they are part of the sheet.
  function setMore(open) {
    morePanel.classList.toggle('open', open);
    moreToggle.setAttribute('aria-expanded', String(open));
  }
  function moreOpen() { return morePanel.classList.contains('open') && window.innerWidth >= 1024; }
  function openMenu() { return window.innerWidth < WIDE_BAR ? topbar.querySelector('.secondary-filters[open]') : null; }
  function closeMenus() { if (window.innerWidth < WIDE_BAR) topbar.querySelectorAll('.secondary-filters[open]').forEach(function (menu) { menu.open = false; }); }
  function toggleHelp() {
    var overlay = document.getElementById('help-overlay');
    var opening = overlay.classList.contains('hidden');
    if (opening) helpTrigger = document.activeElement;
    overlay.classList.toggle('hidden', !opening);
    setInert();
    if (opening) document.getElementById('help-close').focus();
    else if (helpTrigger && helpTrigger.isConnected) helpTrigger.focus();
  }
  function accessibleContent(host) {
    host.querySelectorAll('button[title]:not([aria-label])').forEach(function (btn) { btn.setAttribute('aria-label', btn.title); });
    host.querySelectorAll('.conjugation-header, .component-tag, .radical-link').forEach(function (el) {
      if (el.tagName === 'BUTTON' || el._keyboardReady) return;
      el._keyboardReady = true; el.tabIndex = 0; el.setAttribute('role', 'button');
      el.addEventListener('keydown', function (e) { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); el.click(); } });
      if (el.matches('.conjugation-header')) {
        var body = el.nextElementSibling;
        el.setAttribute('aria-controls', body.id);
        el.setAttribute('aria-expanded', String(!body.classList.contains('collapsed')));
        el.addEventListener('click', function () { el.setAttribute('aria-expanded', String(!body.classList.contains('collapsed'))); });
      }
    });
    host.querySelectorAll('.counter-table-wrap, .conjugation-container, .conjugation-table-wrapper, .conjugation-table-wrap').forEach(function (el) {
      el.tabIndex = 0; el.setAttribute('role', 'region'); el.setAttribute('aria-label', tr('Lesetabelle, horizontal scrollbar'));
    });
  }
  function setCounterView(view, silent) {
    if (!silent) { save(); dismiss(); }
    counterView = view;
    workspace.classList.toggle('numbers-open', view === 'numbers');
    document.getElementById('counters-tab').classList.toggle('numbers-view', view === 'numbers');
    document.getElementById('counters-controls').classList.toggle('numbers-view', view === 'numbers');
    document.querySelectorAll('[data-counter-view]').forEach(function (btn) { btn.classList.toggle('active', btn.dataset.counterView === view); btn.setAttribute('aria-pressed', String(btn.dataset.counterView === view)); });
    app.renderBasicNumbers(); app.updateCount();
    if (!silent) commit();
  }
  function isReadingView() { return (app.activeTab === 'counters' && counterView === 'numbers') || (app.activeTab === 'grammar' && window.Lessons && window.Lessons.view === 'lessons'); }
  function updateSpecialCount() {
    var count = document.getElementById('item-count');
    if (app.activeTab === 'reading' || app.activeTab === 'listening') {
      var totals = window.Comprehension.counts(app.activeTab);
      if (!totals) { count.textContent = tr('Lädt…'); return true; }
      var levels = Object.values(totals.byLevel);
      count.textContent = tr('{count} Einheiten', { count: totals.total }) + (levels.every(function (n) { return n === levels[0]; }) ? ' · ' + tr('{count} je Niveau', { count: levels[0] }) : '');
      return true;
    }
    if (app.activeTab === 'grammar' && window.Lessons && window.Lessons.view === 'lessons') { count.textContent = tr('{count} Lektionen', { count: window.Lessons.count }); return true; }
    if (app.activeTab === 'counters' && counterView === 'numbers') { count.textContent = tr('Grundzahlen · Referenz'); return true; }
    if (app.activeTab === 'home') { count.textContent = window.StartPage ? window.StartPage.count() : ''; return true; }
    return false;
  }
  app.workspace = { beforeSwitch: beforeSwitch, afterSwitch: afterSwitch, present: present, close: close, dismiss: dismiss, collectionChanged: collectionChanged, openRelated: openRelated, toggleHelp: toggleHelp, save: save, commit: commit, message: message, updateSpecialCount: updateSpecialCount, isReadingView: isReadingView, idOf: idOf, accessibleContent: accessibleContent,
    // For the global search (global-search.js).
    refreshInert: setInert, trap: trap,
    closeDrawer: function () { if (sidebar.classList.contains('open')) setDrawer(false); },
    showCounterList: function () { if (counterView !== 'counters') setCounterView('counters', true); },
    searchRoute: searchRoute,
    recent: recent, openUnit: openUnit,
    seenKanji: seenKanji, addSeenKanji: addSeenKanji,
    scrollOf: function (tab) { return savedScroll[tab] || 0; },
    forgetRecent: function () { addSeenKanji([]); window.NIHONGO_STORAGE.local.setJSON(RECENT_KEY, []); },
    // For the start page and its backup file (start.js).
    storedRecent: storedRecent, importRecent: importRecent,
    find: function (name, id) { return sections[name] && sections[name].isLoaded ? findById(sections[name], id) : null; },
    // #search/<text> is no view: the address returns to the view behind the dialog.
    leaveSearchRoute: function () { writeHistory(true, { workspace: snapshot(), index: historyIndex }, lastHash || route()); } };
  // The query of a #search/<text> address, or null. Browsers that fill in %s may write spaces as +.
  function searchRoute(hash) {
    var m = /^#search(?:\/(.*))?$/.exec(hash || '');
    if (!m) return null;
    var text = (m[1] || '').replace(/\+/g, ' ');
    try { return decodeURIComponent(text); } catch (e) { return text; }
  }

  Object.keys(sections).forEach(function (name) {
    var sec = sections[name];
    var controls = sec.dom.controls;
    var searchLabel = document.createElement('label');
    searchLabel.htmlFor = sec.dom.search.id; searchLabel.className = 'field-label'; searchLabel.textContent = tr('{section} durchsuchen', { section: tr(titles[name]) });
    controls.insertBefore(searchLabel, sec.dom.search.closest('.search-bar'));
    controls.querySelectorAll('select').forEach(function (select) {
      var label = document.createElement('label'); label.className = 'select-field';
      var text = document.createElement('span'); text.textContent = select.dataset.label || tr(select.id.includes('sort') ? 'Sortierung' : select.id.includes('type') ? 'Wortart' : 'Kategorie');
      select.before(label); label.appendChild(text); label.appendChild(select);
    });
    var filters = controls.querySelector('.filters');
    var secondary = document.createElement('details'); secondary.className = 'secondary-filters'; secondary.open = window.innerWidth >= WIDE_BAR;
    var summary = document.createElement('summary'); summary.title = tr('Weitere Filter & Sortierung'); summary.setAttribute('aria-label', summary.title);
    summary.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/></svg><span>' + tr('Filter') + '</span>';
    var menu = document.createElement('div'); menu.className = 'filter-menu'; secondary.append(summary, menu);
    Array.from(filters.children).forEach(function (el, index) {
      if (el.classList.contains('level-filters')) {
        var primary = index === 0;
        var field = document.createElement('div'); field.className = 'filter-field';
        var label = document.createElement('span'); label.className = 'filter-group-label';
        label.textContent = primary ? (name === 'radicals' ? tr('Striche') : 'JLPT') : tr('Kategorie');
        label.id = name + (primary ? '-primary-filter-label' : '-category-filter-label');
        el.setAttribute('role', 'group'); el.setAttribute('aria-labelledby', label.id);
        el.before(field); field.append(label, el);
        if (!primary) { field.classList.add('category-field'); menu.appendChild(field); }
      } else menu.appendChild(el);
    });
    if (menu.children.length) filters.appendChild(secondary);
    var bookmarks = controls.querySelector('.bm-toggle');
    bookmarks.title = tr('Nur Lesezeichen'); bookmarks.setAttribute('aria-label', bookmarks.title);
    var summaryRow = document.createElement('div'); summaryRow.className = 'filter-summary hidden'; summaryRow.dataset.section = name; summaryRow.hidden = true;
    summaryRow.innerHTML = '<span class="filter-summary-count" aria-hidden="true"></span><span class="filter-summary-text"></span><button type="button" class="filter-reset">' + tr('Filter zurücksetzen') + '</button>';
    summaries.appendChild(summaryRow);
    sec.dom.summary = summaryRow;
    summaryRow.querySelector('button').onclick = function () { reset(sec); sec.dom.search.focus(); };
    var recovery = document.createElement('button'); recovery.textContent = tr('Filter zurücksetzen'); recovery.onclick = function () { reset(sec); sec.dom.search.focus(); }; sec.dom.noResults.appendChild(recovery);
    sec.dom.noResults.setAttribute('role', 'status');
    var panel = sec.dom.overlay.querySelector('.detail-panel');
    var label = document.createElement('h2'); label.id = 'reader-label-' + name; label.className = 'reader-label'; label.tabIndex = -1;
    panel.prepend(label); panel.setAttribute('aria-labelledby', label.id);
    var actions = document.createElement('div'); actions.className = 'reader-actions'; panel.querySelector('.detail-content').prepend(actions);
    var nav = panel.querySelector('.detail-nav');
    var back = document.createElement('button'); back.className = 'detail-back'; back.textContent = tr('← Zurück'); back.hidden = true; back.onclick = function () { history.back(); }; nav.prepend(back);
    var position = document.createElement('span'); position.className = 'detail-position'; nav.appendChild(position);
    sec.dom.overlay.addEventListener('keydown', function (e) { if (detailMode(sec) === 'dialog') trap(e, panel); });
    syncFilters(sec);
  });
  var counterToggle = document.createElement('div'); counterToggle.className = 'gl-view-toggle counter-view-toggle'; counterToggle.innerHTML = '<button class="active" data-counter-view="counters" aria-pressed="true">' + tr('Zählwörter') + '</button><button data-counter-view="numbers" aria-pressed="false">' + tr('Grundzahlen') + '</button>';
  document.getElementById('counters-controls').prepend(counterToggle);
  counterToggle.onclick = function (e) { if (e.target.dataset.counterView) setCounterView(e.target.dataset.counterView); };
  var jumps = document.createElement('nav'); jumps.className = 'kana-jumps'; jumps.setAttribute('aria-label', tr('Kana-Tabellen'));
  ['Basis', 'Dakuten', 'Kombinationen', 'Sonderzeichen'].forEach(function (text, i) {
    var button = document.createElement('button'); button.textContent = tr(text);
    button.onclick = function () {
      // The extended-katakana section only exists in katakana mode, so the last jump finds its section by content.
      var target = i === 3 ? document.querySelector('.kana-special-table').closest('.kana-section') : document.querySelectorAll('.kana-section')[i];
      target.tabIndex = -1; target.focus(); target.scrollIntoView({ block: 'start' });
    };
    jumps.appendChild(button);
  });
  document.querySelector('.kana-toggle').after(jumps);
  var kanaNote = document.createElement('p'); kanaNote.className = 'kana-note'; kanaNote.textContent = tr('Wähle ein Zeichen, um die Aussprache zu hören.'); document.getElementById('kana-content').before(kanaNote);
  // "Schließen" is the text of the kanji page's button (updateNavigation), not a name beside it.
  sections.kanji.dom.closeBtn.removeAttribute('title');
  var helpPanel = document.querySelector('.help-panel'); helpPanel.setAttribute('role', 'dialog'); helpPanel.setAttribute('aria-modal', 'true'); helpPanel.querySelector('h2').id = 'help-title'; helpPanel.setAttribute('aria-labelledby', 'help-title');
  helpPanel.addEventListener('keydown', function (e) { trap(e, helpPanel); });
  document.getElementById('help-open').onclick = function () {
    // The panel closes; the focus returns to its button after the help.
    if (moreOpen()) { setMore(false); moreToggle.focus(); }
    toggleHelp();
  };
  moreToggle.onclick = function () { setMore(!morePanel.classList.contains('open')); };
  document.querySelectorAll('[data-go]').forEach(function (btn) { btn.onclick = function () { app.switchTab(btn.dataset.go); }; });
  // A click beside an open menu closes it.
  document.addEventListener('pointerdown', function (e) {
    if (moreOpen() && !e.target.closest('#more-panel, #more-toggle')) setMore(false);
    if (openMenu() && !e.target.closest('.secondary-filters')) closeMenus();
  });
  document.getElementById('nav-toggle').onclick = function () { setDrawer(!sidebar.classList.contains('open')); };
  document.getElementById('nav-backdrop').onclick = function () { setDrawer(false); document.getElementById('nav-toggle').focus(); };
  var drawerClose = document.createElement('button'); drawerClose.id = 'nav-close'; drawerClose.className = 'btn-close'; drawerClose.textContent = '×'; drawerClose.title = tr('Navigation schließen'); drawerClose.onclick = function () { setDrawer(false); document.getElementById('nav-toggle').focus(); }; sidebar.prepend(drawerClose);
  document.querySelector('.skip-link').onclick = function (e) { e.preventDefault(); var main = document.getElementById('main-content'); main.focus(); main.scrollIntoView(); };
  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('help-overlay').classList.contains('hidden') && e.key === 'Escape') {
      toggleHelp(); e.preventDefault(); e.stopImmediatePropagation(); return;
    }
    if (searchOpen()) return;
    var menu = openMenu();
    if (e.key === 'Escape' && (moreOpen() || menu)) {
      if (moreOpen()) { setMore(false); moreToggle.focus(); }
      else { closeMenus(); menu.querySelector('summary').focus(); }
      e.preventDefault(); e.stopImmediatePropagation(); return;
    }
    if (sidebar.classList.contains('open') && window.innerWidth < 1024) {
      if (e.key === 'Escape') { setDrawer(false); document.getElementById('nav-toggle').focus(); e.preventDefault(); e.stopImmediatePropagation(); }
      else trap(e, sidebar);
    }
  }, true);
  function preferences() {
    var dark = document.documentElement.dataset.theme === 'dark';
    document.querySelector('#theme-toggle span').textContent = dark ? tr('Helles Design') : tr('Dunkles Design');
    var sound = document.getElementById('sound-toggle'); var enabled = sound.classList.contains('active');
    sound.setAttribute('aria-pressed', String(enabled)); sound.querySelector('.sound-state').textContent = enabled ? tr('An') : tr('Aus');
  }
  document.getElementById('theme-toggle').addEventListener('click', preferences);
  document.getElementById('sound-toggle').addEventListener('click', preferences);
  preferences(); accessibleContent(document);
  var wideFilters = window.innerWidth >= WIDE_BAR;
  // The bar's height, for what starts below it: the detail pane and jump targets (styles.css).
  function measureBar() { document.documentElement.style.setProperty('--bar', topbar.offsetHeight + 'px'); }
  if (window.ResizeObserver) new ResizeObserver(measureBar).observe(topbar);
  measureBar();
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1024) setDrawer(false);
    else setMore(false);
    if ((window.innerWidth >= WIDE_BAR) !== wideFilters) {
      wideFilters = window.innerWidth >= WIDE_BAR;
      document.querySelectorAll('.secondary-filters').forEach(function (details) { details.open = wideFilters; });
    }
    adaptDetail();
  });
  // The app restores the position itself, with the view. The browser would do it a second time, with
  // a position it noted when the view had already changed, and leave Back in the wrong place.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('popstate', function (event) {
    if (location.hash === lastHash) return;
    // #search/<text> keeps the view; the global search opens the dialog (global-search.js).
    if (searchRoute(location.hash) !== null) return;
    if (app.activeTab === 'quiz' && window.QuizModule.isTestActive() && !window.QuizModule.requestExit()) {
      var delta = event.state && typeof event.state.index === 'number' ? historyIndex - event.state.index : 0;
      if (delta) history.go(delta);
      else writeHistory(true, { workspace: priorSnapshot, index: historyIndex }, lastHash);
      return;
    }
    historyIndex = event.state && event.state.index || 0;
    // global-search.js waits for this before it reopens the search after Back.
    app.workspace.restored = restore(location.hash, event.state && event.state.workspace);
  });
  window.addEventListener('pagehide', function () { save(); window.Comprehension.stop(); });
  var scrollTimer;
  window.addEventListener('scroll', function () { clearTimeout(scrollTimer); scrollTimer = setTimeout(save, 150); }, { passive: true });
  var session = window.NIHONGO_STORAGE.session.getJSON('nihongo-workspace', null, function (value) {
    function record(item) { return item !== null && typeof item === 'object' && !Array.isArray(item); }
    return record(value) && record(value.sections) && Object.keys(value.sections).every(function (name) {
      var saved = value.sections[name];
      return record(saved) && record(saved.filters) && typeof saved.query === 'string';
    });
  });
  var startHash = location.hash || '#home', startState = history.state && history.state.workspace || session;
  // Opening the site starts on the start page, also when the address still names a section
  // (a bookmark or a browser suggestion such as #kana). A reload, Back/Forward and a link to
  // an entry (#vocab/…), a unit or a search keep their view.
  var navigation = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (navigation && navigation.type === 'navigate' && /^#[a-z]+$/.test(startHash) && startHash !== '#home') {
    startHash = '#home';
    startState = null;
  }
  // Opened at #search/<text>: restore the last view (or the start page), then global-search.js opens
  // the dialog with the text once app.workspace.restored settles.
  var startSearch = searchRoute(startHash);
  if (startSearch !== null) {
    app.pendingSearch = startSearch;
    startHash = '#' + (startState && titles[startState.tab] && startState.tab !== 'quiz' ? startState.tab : 'home');
  }
  app.workspace.restored = restore(startHash, startState);
})();
