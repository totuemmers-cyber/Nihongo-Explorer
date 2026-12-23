/* Guided comprehension. Content and audio are loaded only when requested. */
(function () {
  'use strict';
  var units, pending, links = null, linksPending, active = null, host, generation = 0;
  // from: the unit was opened from a vocabulary card and offers the way back to it.
  var views = { reading: { level: 'N5', selected: null, scroll: 0, from: false }, listening: { level: 'N5', selected: null, scroll: 0, from: false } };
  var progress = window.NIHONGO_STORAGE.local.getJSON('nihongo-comprehension-v1', {}, function (value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  });
  function persist() {
    if (!window.NIHONGO_STORAGE.local.setJSON('nihongo-comprehension-v1', progress)) {
      var status = host && host.querySelector('.comprehension-storage');
      if (status) status.textContent = tr('Speichern ist nicht verfügbar. Dein Fortschritt bleibt nur bis zum Neuladen dieser Seite erhalten.');
    }
  }
  var FORMAT_LABELS = { short: 'Kurzer Text', medium: 'Mittellanger Text', 'quick-response': 'Sofort antworten', utterance: 'Was sagt man?', 'info-search': 'Informationen suchen', integrated: 'Zwei Texte vergleichen', long: 'Langer Text' };
  function formatLabel(u) { return u.format ? ' · ' + tr(FORMAT_LABELS[u.format]) : ''; }
  // Content files in the active language (i18n.js); untranslated units stay German.
  function contentSrc(src) { return window.NIHONGO_I18N ? window.NIHONGO_I18N.contentSrc(src) : src; }
  function contentUrl(src) { return window.NIHONGO_I18N ? window.NIHONGO_I18N.fileUrl(contentSrc(src)) : src; }
  var contentLocalized = contentSrc('comprehension-data.js') !== 'comprehension-data.js';
  function el(tag, text, cls) { var n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; return n; }
  function button(text, fn) { var b = el('button', text); b.type = 'button'; b.onclick = fn; return b; }
  // Passage text. Its words open their entry below the paragraph (sentence-lookup.js): the words
  // linked to a vocabulary card (comprehension-links.js) at once, the rest once the dictionary is loaded.
  function japanese(text, id, onLookup) {
    var p = el('p', null, 'comprehension-japanese'); p.lang = 'ja';
    text.split(/(\{[^{}]+\|[^{}]+\})/g).forEach(function (part) {
      var m = /^\{([^|]+)\|([^}]+)\}$/.exec(part);
      if (m) { var ruby = el('ruby', m[1]); ruby.appendChild(el('rt', m[2])); p.appendChild(ruby); }
      else if (part) p.appendChild(document.createTextNode(part));
    });
    var link = links && id && links.passages[id];
    window.SentenceLookup.prepare(p, {
      anchors: link && link.length === plain(text).length ? { spans: link.spans, entries: links.entries } : null,
      after: function (node) { return node.closest('.comprehension-passage'); },
      onLookup: onLookup
    });
    return p;
  }
  function plain(text) { return text.replace(/\{([^|]+)\|([^}]+)\}/g, '$1'); }
  function counts(skill) {
    if (!units) return null;
    var result = { total: 0, byLevel: { N5: 0, N4: 0, N3: 0, N2: 0, N1: 0 } };
    units.forEach(function (u) { if (u.skill === skill) { result.total++; result.byLevel[u.level]++; } });
    return result;
  }
  function load() {
    if (units) return Promise.resolve(units);
    if (pending) return pending;
    pending = new Promise(function (resolve, reject) {
      var script = document.createElement('script'); script.src = contentUrl('comprehension-data.js');
      script.onload = function () { units = window.COMPREHENSION_UNITS; if (Array.isArray(units)) resolve(units); else { pending = null; script.remove(); reject(new Error('Missing units')); } };
      script.onerror = function () { pending = null; script.remove(); reject(new Error('Content load failed')); };
      document.head.appendChild(script);
    }); return pending;
  }
  function loadLinks() {
    if (links) return Promise.resolve(links);
    if (linksPending) return linksPending;
    // Optional: without the link file the passages simply render without lookups.
    linksPending = new Promise(function (resolve) {
      var script = document.createElement('script'); script.src = contentUrl('comprehension-links.js');
      script.onload = function () { links = window.COMPREHENSION_LINKS || null; resolve(links); };
      script.onerror = function () { linksPending = null; script.remove(); resolve(null); };
      document.head.appendChild(script);
    }); return linksPending;
  }
  function stop() { generation++; if (host) host.querySelectorAll('audio').forEach(function (a) { a.pause(); a.removeAttribute('src'); a.load(); }); active = null; }
  function attempt(u) {
    var p = progress[u.id];
    if (!p || typeof p !== 'object' || !p.answers || typeof p.answers !== 'object' || !p.hints || typeof p.hints !== 'object' || !Array.isArray(p.attempts)) p = progress[u.id] = { answers: {}, submitted: false, assisted: false, hints: {}, attempts: [] };
    p.attempts = p.attempts.filter(function (a) { return a && Number.isInteger(a.score) && a.score >= 0 && a.score <= u.questions.length && typeof a.assisted === 'boolean'; });
    u.questions.forEach(function (q) { if (!Number.isInteger(p.answers[q.id]) || p.answers[q.id] < 0 || p.answers[q.id] >= q.choices.length) delete p.answers[q.id]; });
    if (p.submitted && (!p.attempts.length || !u.questions.every(function (q) { return Number.isInteger(p.answers[q.id]); }))) p.submitted = false;
    return p;
  }
  // What the list shows for a unit, read without changing the stored progress: its best attempt
  // (most correct answers; without help before with help), the number of attempts, or that it was begun.
  function summary(u) {
    var p = progress[u.id];
    if (!p || typeof p !== 'object') return null;
    var attempts = (Array.isArray(p.attempts) ? p.attempts : []).filter(function (a) {
      return a && Number.isInteger(a.score) && a.score >= 0 && a.score <= u.questions.length && typeof a.assisted === 'boolean';
    });
    if (!attempts.length) {
      var begun = p.answers && typeof p.answers === 'object' && Object.keys(p.answers).length > 0;
      return begun ? { begun: true } : null;
    }
    var best = attempts.reduce(function (b, a) { return a.score > b.score || (a.score === b.score && b.assisted && !a.assisted) ? a : b; });
    return { best: best, attempts: attempts.length, total: u.questions.length };
  }
  function attemptText(a, total) {
    return tr('{score} von {total} richtig', { score: a.score, total: total }) + ' · ' + (a.assisted ? tr('mit Hilfe') : tr('ohne Hilfe'));
  }
  // --- For the start page (start.js) ---
  function worked(p) {
    return !!p && typeof p === 'object' && ((Array.isArray(p.attempts) && p.attempts.length > 0) || (!!p.answers && typeof p.answers === 'object' && Object.keys(p.answers).length > 0));
  }
  function hasProgress() { return Object.keys(progress).some(function (id) { return worked(progress[id]); }); }
  // What to go on with in a skill: a unit that was begun (answers, no result yet), else the first
  // unit without a result at the level of the latest attempt. null without progress, before the
  // units are loaded, or when that level is done.
  function resume(skill) {
    if (!units) return null;
    var list = units.filter(function (u) { return u.skill === skill; }), begun = null, latest = null;
    list.forEach(function (u) {
      var s = summary(u);
      if (!s) return;
      if (s.begun) { begun = begun || u; return; }
      // Attempts stored before they carried a date count as older than any dated one.
      var at = progress[u.id].attempts.reduce(function (max, a) { return a && typeof a.at === 'string' && a.at > max ? a.at : max; }, '');
      if (!latest || at >= latest.at) latest = { at: at, unit: u };
    });
    if (begun) return { unit: begun, begun: true };
    if (!latest) return null;
    var next = list.filter(function (u) { return u.level === latest.unit.level && !summary(u); }).sort(function (a, b) { return a.order - b.order; })[0];
    return next ? { unit: next, begun: false } : null;
  }
  // Progress from a backup file is added to what is stored; nothing stored is replaced. Per unit the
  // attempts of both sides are kept once each; the answers on screen stay this browser's, and with a
  // result on screen its attempt stays the last. Returns the number of units that gained something.
  function validEntry(p) {
    return !!p && typeof p === 'object' && !Array.isArray(p) && !!p.answers && typeof p.answers === 'object' && !!p.hints && typeof p.hints === 'object' && Array.isArray(p.attempts);
  }
  function validAttempt(a) { return !!a && Number.isInteger(a.score) && a.score >= 0 && typeof a.assisted === 'boolean'; }
  function attemptKey(a) { return (typeof a.at === 'string' ? a.at : '') + '|' + a.score + '|' + a.assisted; }
  function byDate(a, b) { var x = typeof a.at === 'string' ? a.at : '', y = typeof b.at === 'string' ? b.at : ''; return x < y ? -1 : x > y ? 1 : 0; }
  function importProgress(data) {
    var changed = 0;
    if (!data || typeof data !== 'object' || Array.isArray(data)) return 0;
    Object.keys(data).forEach(function (id) {
      var theirs = data[id];
      if (!validEntry(theirs) || !worked(theirs)) return;
      var incoming = theirs.attempts.filter(validAttempt).map(function (a) { return typeof a.at === 'string' ? { score: a.score, assisted: a.assisted, at: a.at } : { score: a.score, assisted: a.assisted }; });
      var mine = progress[id];
      if (!validEntry(mine) || !worked(mine)) {
        // The unit validates the answers against its questions when it is opened (attempt).
        progress[id] = { answers: Object.assign({}, theirs.answers), submitted: !!theirs.submitted && incoming.length > 0, assisted: !!theirs.assisted, hints: Object.assign({}, theirs.hints), attempts: incoming };
        changed++;
        return;
      }
      var known = {};
      mine.attempts.forEach(function (a) { if (validAttempt(a)) known[attemptKey(a)] = true; });
      var added = incoming.filter(function (a) { var key = attemptKey(a); if (known[key]) return false; known[key] = true; return true; });
      if (!added.length) return;
      var last = mine.submitted ? mine.attempts[mine.attempts.length - 1] : null;
      var rest = (last ? mine.attempts.slice(0, -1) : mine.attempts).concat(added).sort(byDate);
      mine.attempts = last ? rest.concat([last]) : rest;
      changed++;
    });
    if (changed) persist();
    return changed;
  }
  function saveView() { window.app.workspace.save(); }
  function open(id) {
    var v = views[active]; saveView(); v.scroll = window.scrollY; v.selected = id; v.from = false;
    render(); window.app.workspace.commit(); window.scrollTo(0, 0); focusHeading();
  }
  function back() {
    var v = views[active], id = v.selected; saveView(); v.selected = null; v.from = false; render(); window.app.workspace.commit();
    window.scrollTo(0, v.scroll); var b = host.querySelector('[data-unit="' + id + '"]'); if (b) b.focus({ preventScroll: true });
  }
  function focusHeading() { var h = host.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  async function activate(skill, state, id, from) {
    stop(); active = skill; host = document.getElementById(skill + '-tab'); var token = generation;
    if (state) ['reading', 'listening'].forEach(function (key) {
      if (state[key]) views[key] = { level: /^N[1-5]$/.test(state[key].level) ? state[key].level : 'N5', selected: state[key].selected || null, scroll: Number(state[key].scroll) || 0, from: !!state[key].from };
    });
    if (id !== undefined) views[skill].selected = id || null;
    if (from !== undefined) views[skill].from = !!from;
    host.replaceChildren(el('p', tr('Lerneinheiten werden geladen …'), 'loading'));
    try { await Promise.all([load(), loadLinks()]); if (token !== generation || active !== skill) return; render(); }
    catch (e) {
      if (token !== generation) return;
      host.replaceChildren(el('p', tr('Die Lerneinheiten konnten nicht geladen werden.')), button(tr('Erneut versuchen'), function () { activate(skill).catch(function () {}); }));
      throw e;
    }
  }
  function render() {
    if (!active || !units) return;
    host.querySelectorAll('audio').forEach(function (a) { a.pause(); a.removeAttribute('src'); a.load(); });
    host.replaceChildren(); var storageStatus = el('p', '', 'comprehension-storage'); storageStatus.setAttribute('role', 'status'); host.appendChild(storageStatus);
    var v = views[active], u = units.find(function (entry) { return entry.skill === active && entry.id === v.selected; });
    if (v.selected && !u) { host.appendChild(el('p', tr('Diese Einheit wurde nicht gefunden. Wähle eine Einheit aus der Liste.'), 'route-message')); v.selected = null; }
    if (u) { v.level = u.level; renderUnit(u); } else renderList();
    window.app.updateCount();
  }
  function renderList() {
    var skill = active, v = views[skill];
    var group = units.filter(function (u) { return u.skill === skill && u.level === v.level; });
    host.appendChild(el('h2', skill === 'reading' ? tr('Schritt für Schritt lesen') : tr('Schritt für Schritt hören')));
    host.appendChild(el('p', tr('{count} Einheiten auf Niveau {level}: von gezielter Orientierung bis zum selbstständigen Verstehen.', { count: group.length, level: v.level })));
    var done = group.filter(function (u) { var s = summary(u); return s && s.best; }).length;
    if (done) host.appendChild(el('p', tr('{done} von {count} Einheiten bearbeitet', { done: done, count: group.length }), 'comprehension-meta comprehension-progress'));
    var filters = el('div', null, 'level-filters comprehension-levels'); filters.setAttribute('aria-label', tr('JLPT-Niveau'));
    ['N5', 'N4', 'N3', 'N2', 'N1'].forEach(function (level) {
      var b = button(level, function () { v.level = level; v.scroll = 0; render(); saveView(); }); b.setAttribute('aria-pressed', String(level === v.level)); filters.appendChild(b);
    }); host.appendChild(filters);
    var list = el('ol', null, 'comprehension-list');
    group.forEach(function (u) {
      var li = el('li', null, 'comprehension-card'), s = summary(u);
      li.appendChild(el('span', u.level + ' · ' + u.order + '/' + group.length + ' · ' + tr('ca. {minutes} Min.', { minutes: u.minutes }) + formatLabel(u), 'comprehension-meta'));
      var b = button(u.title, function () { open(u.id); }); b.dataset.unit = u.id; li.appendChild(b);
      li.appendChild(el('p', u.objective));
      if (s && s.best) {
        li.classList.add('done');
        li.appendChild(el('p', '✓ ' + tr('Bestes Ergebnis') + ': ' + attemptText(s.best, s.total) +
          (s.attempts > 1 ? ' · ' + tr('{count} Versuche', { count: s.attempts }) : ''), 'comprehension-status'));
      } else if (s && s.begun) li.appendChild(el('p', tr('Begonnen'), 'comprehension-status begun'));
      list.appendChild(li);
    }); host.appendChild(list);
  }
  function renderUnit(u) {
    var p = attempt(u); persist();
    if (views[active].from) host.appendChild(button(tr('← Zurück'), function () { history.back(); })).className = 'comprehension-from';
    host.appendChild(button(tr('← Zurück zu {section}', { section: tr(active === 'reading' ? 'Lesen' : 'Hören') }), back)).className = 'comprehension-back';
    var article = el('article', null, 'comprehension-unit'); host.appendChild(article);
    article.appendChild(el('p', u.level + ' · ' + tr('Einheit {number}', { number: u.order }) + ' · ' + tr('ca. {minutes} Min.', { minutes: u.minutes }) + formatLabel(u), 'comprehension-meta'));
    article.appendChild(el('h2', u.title)); article.appendChild(el('p', tr('Lernziel') + ': ' + u.objective)); article.appendChild(el('p', u.introduction));
    var aidStatus = el('p', p.assisted ? tr('Dieser Versuch: mit Hilfe') : tr('Dieser Versuch: ohne Hilfe'), 'comprehension-meta'); aidStatus.setAttribute('role', 'status'); article.appendChild(aidStatus);
    function markHint(key) { if (!p.submitted) { p.assisted = true; p.hints[key] = true; persist(); aidStatus.textContent = tr('Dieser Versuch: mit Hilfe'); } }
    var supports = el('div', null, 'comprehension-supports');
    var furigana = /^N[45]$/.test(u.level) || !!p.hints.furigana;
    article.classList.toggle('without-furigana', !furigana);
    var rubyButton = button(/^N[45]$/.test(u.level) ? 'Furigana' : tr('Furigana für Schlüsselwörter'), function () { furigana = !furigana; article.classList.toggle('without-furigana', !furigana); rubyButton.setAttribute('aria-pressed', String(furigana)); if (furigana && !/^N[45]$/.test(u.level)) markHint('furigana'); });
    rubyButton.setAttribute('aria-pressed', String(furigana)); supports.appendChild(rubyButton);
    function passages(target) {
      target.appendChild(el('p', tr('Tippe auf ein Wort, um es nachzuschlagen. Nachschlagen zählt als Hilfe.'), 'comprehension-meta comprehension-lookup-tip'));
      u.passages.forEach(function (block) { var row = el('div', null, 'comprehension-passage'); row.id = block.id; if (block.speaker || block.label) row.appendChild(el('span', block.label || block.speaker, 'comprehension-meta')); row.appendChild(japanese(block.text, block.id, function () { markHint('lookup'); })); target.appendChild(row); });
    }
    if (u.skill === 'listening') {
      article.appendChild(el('p', tr('Synthetisches japanisches Audio · ohne automatischen Start'), 'comprehension-meta'));
      var audio = document.createElement('audio'); audio.controls = true; audio.preload = 'none'; audio.src = u.audio.src + '?v=' + encodeURIComponent(u.audio.revision || '1'); audio.setAttribute('aria-label', tr('{text} anhören', { text: u.title })); article.appendChild(audio);
      var controls = el('div', null, 'comprehension-supports');
      var err = el('div', null, 'route-message'); err.hidden = true; err.setAttribute('role', 'alert');
      function failed() { err.hidden = false; }
      function play() { var promise = audio.play(); if (promise) promise.catch(failed); }
      // The browser's own player plays, pauses and seeks; these add a restart and a slower speed,
      // which not every browser's player offers.
      controls.appendChild(button(tr('Von vorn abspielen'), function () { audio.currentTime = 0; play(); }));
      var speedLabel = el('label', tr('Tempo') + ' '), speed = document.createElement('select'); speed.setAttribute('aria-label', tr('Wiedergabegeschwindigkeit'));
      [1, 0.8].forEach(function (rate) { var o = el('option', rate + '×'); o.value = rate; speed.appendChild(o); });
      speed.onchange = function () { audio.playbackRate = Number(speed.value); if (Number(speed.value) < 1) markHint('slow'); }; speedLabel.appendChild(speed); controls.appendChild(speedLabel);
      audio.addEventListener('ratechange', function () { if (audio.playbackRate < 1) markHint('slow'); }); audio.addEventListener('error', failed);
      err.appendChild(el('p', tr('Audio konnte nicht abgespielt werden.')));
      err.appendChild(button(tr('Audio erneut laden'), function () { err.hidden = true; audio.load(); play(); })); article.append(controls, err);
      hint(tr('Transkript anzeigen'), 'transcript', passages);
    } else passages(article);
    article.appendChild(supports);
    function hint(label, key, fill) {
      var content = el('div', null, 'comprehension-hint'); content.hidden = !p.hints[key]; content.id = u.id + '-' + key; fill(content);
      var b = button(label, function () { content.hidden = !content.hidden; b.setAttribute('aria-expanded', String(!content.hidden)); if (!content.hidden) markHint(key); });
      b.setAttribute('aria-expanded', String(!content.hidden)); b.setAttribute('aria-controls', content.id); supports.appendChild(b); article.appendChild(content);
    }
    // The label names the language the translation is actually in.
    hint(window.NIHONGO_I18N && window.NIHONGO_I18N.lang !== 'de' && !contentLocalized ? tr('Übersetzung (Deutsch)') : tr('Deutsche Übersetzung'), 'translation', function (target) { target.appendChild(el('p', u.translation)); });
    hint(tr('Wortschatzhilfe'), 'glossary', function (target) { var dl = el('dl'); u.glossary.forEach(function (g) { dl.append(el('dt', g[0]), el('dd', g[1])); }); target.appendChild(dl); });
    var form = document.createElement('form'); article.appendChild(form);
    u.questions.forEach(function (q, qi) {
      var field = el('fieldset', null, 'comprehension-question'); field.appendChild(el('legend', (qi + 1) + '. ' + q.prompt));
      q.choices.forEach(function (c, ci) {
        var label = el('label', null, 'comprehension-choice'), input = document.createElement('input'); input.type = 'radio'; input.name = q.id; input.value = ci; input.required = true; input.checked = p.answers[q.id] === ci; input.disabled = p.submitted;
        input.onchange = function () { p.answers[q.id] = ci; persist(); }; label.append(input, el('span', c.text)); field.appendChild(label);
        if (p.submitted) field.appendChild(el('p', (ci === q.answer ? tr('Richtig:') : tr('Nicht richtig:')) + ' ' + c.explanation + ' ' + tr('(Beleg: Abschnitt {number}.)', { number: u.passages.findIndex(function (b) { return b.id === c.evidence; }) + 1 }), 'comprehension-feedback'));
      });
      if (p.submitted) {
        var evidence = u.passages.find(function (b) { return b.id === q.evidence; }); field.appendChild(el('p', tr('Beleg – Abschnitt {number}', { number: u.passages.indexOf(evidence) + 1 }) + ': „' + plain(evidence.text) + '“', 'comprehension-evidence'));
      } form.appendChild(field);
    });
    if (!p.submitted) { var submit = el('button', tr('Einheit auswerten'), 'btn-gradient'); submit.type = 'submit'; form.appendChild(submit); }
    form.onsubmit = function (event) {
      event.preventDefault(); if (p.submitted || !u.questions.every(function (q) { return Number.isInteger(p.answers[q.id]); })) return;
      p.submitted = true; p.attempts.push({ score: u.questions.filter(function (q) { return p.answers[q.id] === q.answer; }).length, assisted: p.assisted, at: new Date().toISOString() }); persist(); render();
      var result = host.querySelector('.comprehension-result'); if (result) result.focus();
    };
    if (p.submitted) {
      var last = p.attempts[p.attempts.length - 1]; var result = el('p', attemptText(last, u.questions.length), 'comprehension-result'); result.tabIndex = -1; result.setAttribute('role', 'status'); article.appendChild(result);
      if (p.attempts.length > 1) article.appendChild(el('p', tr('Frühere Versuche') + ': ' + p.attempts.slice(0, -1).map(function (a) {
        return a.score + '/' + u.questions.length + (a.assisted ? ' (' + tr('mit Hilfe') + ')' : '');
      }).join(' · '), 'comprehension-meta'));
      article.appendChild(el('p', tr('Lernhinweis') + ': ' + u.note));
      article.appendChild(button(tr('Neuer Versuch'), function () { progress[u.id] = { answers: {}, submitted: false, assisted: false, hints: {}, attempts: p.attempts }; persist(); render(); focusHeading(); }));
    }
  }
  // A unit opened from a vocabulary card (workspace.js: openUnit).
  function show(skill, id) { return activate(skill, undefined, id, true).then(function () { window.scrollTo(0, 0); focusHeading(); }); }
  window.Comprehension = { load: load, loadLinks: loadLinks, counts: counts, activate: activate, show: show, stop: stop,
    hasProgress: hasProgress, resume: resume, importProgress: importProgress,
    // The units with answers or attempts; a unit that was only opened has nothing to keep.
    exportProgress: function () { var out = {}; Object.keys(progress).forEach(function (id) { if (worked(progress[id])) out[id] = JSON.parse(JSON.stringify(progress[id])); }); return out; }, snapshot: function () { return JSON.parse(JSON.stringify(views)); }, route: function (skill) { return views[skill].selected ? '/' + encodeURIComponent(views[skill].selected) : ''; } };
})();
