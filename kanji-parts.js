/* Finding a kanji you cannot type (kanji tab): pick the parts you see in it, or filter by its
   stroke count. A kanji's parts are its components in kanji-data.js plus its main radical
   (kanjiPartSet, section-configs.js); the filter keeps the kanji that have every chosen part.
   The picker groups the parts that occur in two or more kanji by stroke count: a part's own
   count when it is a kanji or radical, the usual count for variant forms (氵 3), or worked out
   from a kanji of exactly two parts whose other part is known (海 9 − 毎 6 = 氵 3). Parts that
   no kanji has together with the current choice are dimmed. */
(function () {
  'use strict';
  var app = window.app;
  // Variant forms of radicals that are no kanji of their own.
  var VARIANT_STROKES = { '氵': 3, '亻': 2, '扌': 3, '辶': 3, '艹': 3, '刂': 2, '礻': 4, '衤': 5, '忄': 3, '犭': 3, '灬': 4,
    '阝': 3, '攵': 4, '耂': 4, '爫': 4, '⺼': 4, '⺌': 3, '⺈': 2, '丷': 2, '乚': 1, 'ム': 2, 'ナ': 2, 'メ': 2, 'ヨ': 3,
    '彑': 3, '丩': 2, '乂': 2, '冖': 2, '宀': 3, '疒': 5, '癶': 5, '罒': 5, '⺷': 6 };
  var MAX_STROKES = 24;
  var details = document.getElementById('kanji-parts');
  var groupsEl = details.querySelector('.parts-groups');
  var chosenEl = details.querySelector('.parts-chosen');
  var strokesSelect = document.getElementById('kanji-strokes-select');
  var built = null, buttons = [];

  function section() { return app.sections.kanji; }
  function chosen() {
    var value = section().filters.parts;
    return value && value !== 'all' ? Array.from(value) : [];
  }

  // Parts with their stroke counts, from the loaded kanji.
  function build(items) {
    var strokes = new Map();
    Object.keys(VARIANT_STROKES).forEach(function (part) { strokes.set(part, VARIANT_STROKES[part]); });
    items.forEach(function (k) { if (!strokes.has(k.kanji)) strokes.set(k.kanji, k.strokes); });
    (window.KANGXI_RADICALS || []).forEach(function (r) { if (!strokes.has(r.radical)) strokes.set(r.radical, r.strokes); });
    var count = new Map();
    items.forEach(function (k) {
      kanjiPartSet(k).forEach(function (part) { count.set(part, (count.get(part) || 0) + 1); });
    });
    // Unknown counts from kanji of two parts: the most frequent difference wins.
    for (var round = 0; round < 3; round++) {
      var votes = new Map();
      items.forEach(function (k) {
        var parts = Array.from(new Set((k.components || []).map(function (c) { return c.radical; })));
        if (parts.length !== 2) return;
        [[parts[0], parts[1]], [parts[1], parts[0]]].forEach(function (pair) {
          if (strokes.has(pair[0]) || !strokes.has(pair[1])) return;
          var value = k.strokes - strokes.get(pair[1]);
          if (value < 1) return;
          var tally = votes.get(pair[0]) || {};
          tally[value] = (tally[value] || 0) + 1;
          votes.set(pair[0], tally);
        });
      });
      votes.forEach(function (tally, part) {
        var best = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; })[0];
        strokes.set(part, Number(best));
      });
    }
    var parts = [];
    count.forEach(function (n, part) {
      if (n >= 2 && Array.from(part).length === 1) parts.push({ part: part, strokes: strokes.get(part) || 0, count: n });
    });
    parts.sort(function (a, b) { return ((a.strokes || 99) - (b.strokes || 99)) || (b.count - a.count); });
    return { parts: parts };
  }

  function render() {
    var sec = section();
    if (!sec.isLoaded) return;
    built = build(sec.allItems);
    groupsEl.textContent = '';
    buttons = [];
    var group = null, current = null;
    built.parts.forEach(function (p) {
      var key = p.strokes || 0;
      if (key !== current) {
        current = key;
        group = groupsEl.appendChild(document.createElement('div'));
        group.className = 'parts-group';
        var label = group.appendChild(document.createElement('span'));
        label.className = 'parts-strokes';
        label.textContent = key ? String(key) : tr('Weitere Teile');
        if (key) label.title = tr('{count} Striche', { count: key });
      }
      var btn = group.appendChild(document.createElement('button'));
      btn.type = 'button';
      btn.className = 'part-btn';
      btn.lang = 'ja';
      btn.textContent = p.part;
      btn.dataset.part = p.part;
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () { toggle(p.part); });
      buttons.push(btn);
    });
    update();
  }

  function toggle(part) {
    var sec = section(), parts = chosen();
    var at = parts.indexOf(part);
    if (at === -1) parts.push(part);
    else parts.splice(at, 1);
    sec.filters.parts = parts.length ? parts.join('') : 'all';
    if (app.playTick) app.playTick();
    sec.applyFilters();
    if (app.workspace) app.workspace.commit();
  }

  // Pressed and dimmed states after any filter change (workspace.js collectionChanged).
  function update() {
    var sec = section();
    if (!built || !sec.isLoaded) return;
    var parts = chosen();
    // The parts that still combine: those of the kanji that have every chosen part.
    var possible = null;
    if (parts.length) {
      possible = new Set();
      sec.allItems.forEach(function (k) {
        var have = kanjiPartSet(k);
        if (parts.every(function (p) { return have.has(p); })) have.forEach(function (p) { possible.add(p); });
      });
    }
    buttons.forEach(function (btn) {
      var part = btn.dataset.part, on = parts.indexOf(part) !== -1;
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('active', on);
      btn.classList.toggle('dim', !on && !!possible && !possible.has(part));
    });
    chosenEl.textContent = parts.length ? parts.join(' ') + ' · ' + tr('{count} Kanji', { count: sec.filteredItems.length }) : '';
    if (parts.length) details.open = true;
  }

  // Stroke counts 1–24, then 25 and more.
  for (var n = 1; n <= MAX_STROKES; n++) {
    var option = strokesSelect.appendChild(document.createElement('option'));
    option.value = String(n);
    option.textContent = tr('{count} Striche', { count: n });
  }
  var many = strokesSelect.appendChild(document.createElement('option'));
  many.value = '25+';
  many.textContent = tr('{count} Striche oder mehr', { count: 25 });
  strokesSelect.addEventListener('change', function () {
    var sec = section();
    sec.filters.strokes = this.value;
    sec.applyFilters();
    if (app.workspace) app.workspace.commit();
  });

  var sec = section();
  if (!sec.filters.parts) sec.filters.parts = 'all';
  if (!sec.filters.strokes) sec.filters.strokes = 'all';
  // The parts appear once the kanji are loaded and the picker is opened (or a choice restored).
  details.addEventListener('toggle', function () { if (details.open && !built) render(); });

  app.kanjiParts = {
    update: function () {
      if (!built && (details.open || chosen().length) && section().isLoaded) render();
      else update();
    }
  };
})();
