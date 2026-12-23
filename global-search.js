/* Global search: one dialog over all reference sections and the grammar lessons. It opens with
   Ctrl+K (⌘K), with / where a section has no search of its own, and from the sidebar or the
   compact header, always in the same place: on top of the sidebar search box, as if that box
   widened, or over the compact header on narrow screens (place). Each section keeps its own matching: kanji and vocabulary use their ranked
   search, the other sections their filter (with every filter at "all"), and lessons the lesson
   search. "Show all" therefore finds exactly the same entries in the section. The data loads
   the first time the dialog opens; the vocabulary details stay for later (listOnly).
   Japanese input goes through japanese-lookup.js: an inflected form finds its dictionary form
   (in the vocabulary section's own ranking, so "show all" agrees), and a phrase or sentence
   is split into its words, each linked to its card. A text longer than the splitter takes at
   once is shown as text whose words can be tapped (sentence-lookup.js). #search/<text> opens the
   dialog with a query, for bookmarks and the browser's address bar.
   A result found outside the fields its row shows says where the query is (REASONS). Without
   a query the dialog lists the entries opened last (workspace.js: recent).
   Matching is shared with the tabs (section-configs.js: word starts for Latin queries, romaji
   spellings, several words). A sentence also lists the grammar it uses and marks what the
   dictionary lacks, with outside dictionaries offered; so does an empty result. Back from an
   entry opened here reopens the search at its row; on wide screens the sentence stays above
   the list (sentence strip).
   A phrase in the reader's language ("turn left") also finds example sentences by their translation
   (phrase-search.js); their words can be tapped. */
(function () {
  'use strict';
  var app = window.app;
  var LIMIT = 5, PHRASE_RANK = 560;
  var SOURCES = [
    { name: 'vocab', label: 'Vokabeln' },
    { name: 'kanji', label: 'Kanji' },
    { name: 'grammar', label: 'Grammatik' },
    { name: 'lessons', label: 'Lektionen' },
    { name: 'onomatopoeia', label: 'Lautmalerei' },
    { name: 'counters', label: 'Zählwörter' },
    { name: 'radicals', label: 'Radikale' }
  ];
  var overlay = document.getElementById('search-overlay');
  var panel = overlay.querySelector('.search-panel');
  var input = document.getElementById('global-search-input');
  var statusEl = document.getElementById('global-search-status');
  var resultsEl = document.getElementById('global-search-results');
  var loadState = {};
  var timer = null;
  var trigger = null;

  // --- Matching for the sections without a ranked search ---
  // Weights as in the kanji and vocabulary search: exact, prefix, contained.
  // A romaji reading matched exactly ranks below an exact meaning (ROMAJI_EXACT, section-configs.js).
  var MAIN = [1000, 800, 680], READING = [950, 760, 640], ROMAJI = [ROMAJI_EXACT, 740, 580], MEANING = [900, 720, 600];
  var ELSEWHERE = 300; // matched only in an explanation, an example or another field

  function weigh(rank, weights) { return rank ? weights[3 - rank] : 0; }
  function score(fields) {
    var best = 0;
    fields.forEach(function (field) { best = Math.max(best, weigh(field[0], field[1])); });
    return best || ELSEWHERE;
  }
  function bestRank(values, q) {
    var best = null;
    values.forEach(function (value) {
      var rank = getTextMatchRank(value, q);
      if (rank !== null && (best === null || rank > best)) best = rank;
    });
    return best;
  }
  // "direction / point in time; place" matches each part exactly as well as the whole text.
  function parts(text) {
    text = String(text || '');
    return [text].concat(text.split(/\s*[;,/、・]\s*/));
  }
  function bare(pattern) { return String(pattern || '').replace(/[〜～~]/g, '').trim(); }

  // Meanings rank by words and senses (meaningMatchScore, section-configs.js), on top of every
  // section's own score, so a short English or German query finds the word itself before longer
  // texts that happen to contain it.
  function meaningScore(values, q, weights) { return meaningMatchScore(values, q, weights); }

  var RANKERS = {
    grammar: function (g, q) {
      return Math.max(score([[bestRank(parts(bare(g.pattern)), q), MAIN], [grammarRomajiRank(g, q), ROMAJI]]), meaningScore(g.meaning, q, MEANING));
    },
    onomatopoeia: function (o, q) {
      var words = [o.word].concat(o.aliases || []);
      var folded = bestRank(words.map(normalizeOnomatopoeia), normalizeOnomatopoeia(q));
      return Math.max(score([[bestRank(words, q), MAIN], [folded, MAIN], [bestRank(parts(o.reading), q), READING],
        [getRomajiMatchRank(o.romaji, q), ROMAJI]]), meaningScore(o.meaning, q, MEANING));
    },
    counters: function (c, q) {
      return Math.max(score([[bestRank([c.kanji], q), MAIN], [bestRank(parts(c.reading), q), READING],
        [getRomajiMatchRank(c.romaji, q), ROMAJI]]), meaningScore(c.meaning, q, MEANING));
    },
    radicals: function (r, q) {
      return Math.max(score([[bestRank([r.radical], q), MAIN], [String(r.number) === q ? 3 : null, READING],
        [bestRank(parts(r.reading), q), READING], [getRomajiMatchRank(r.romaji, q), ROMAJI]]), meaningScore(r.meaning, q, MEANING));
    },
    lessons: function (lesson, q) {
      return Math.max(ELSEWHERE, meaningScore([lesson.title, lesson._titleRomaji || ''], q, MAIN), meaningScore(lesson.subtitle, q, MEANING));
    }
  };
  // Word-aware meaning scores for the two sections with their own ranked search.
  var MEANINGS = {
    vocab: function (v) { return v.meaning; },
    kanji: function (k) { return k.meanings; }
  };

  // --- Why an entry matched ---
  // A match in none of the fields the row shows: { label, text, ja } names the place, an
  // example, an explanation or a spelling variant. null when the row shows the match itself.
  function contains(text, q) { return containsText(text, q); }
  function plainText(html) { return String(html || '').replace(/<[^>]+>/g, ''); }
  // keys: the Japanese sentence, its translation and its romaji.
  function exampleReason(examples, q, keys) {
    keys = keys || ['japanese', 'german', 'romaji'];
    for (var i = 0; i < (examples || []).length; i++) {
      var ex = examples[i];
      if (contains(ex[keys[0]], q)) return { label: tr('Beispiel'), text: ex[keys[0]], ja: true };
      if (contains(ex[keys[1]], q)) return { label: tr('Beispiel'), text: ex[keys[1]] };
      if (matchesRomaji(ex[keys[2]], q)) return { label: tr('Beispiel'), text: ex[keys[2]] };
    }
    return null;
  }
  var REASONS = {
    vocab: function (v, q) {
      if (getTextMatchRank(v.word, q) !== null || getTextMatchRank(v.reading, q) !== null ||
        getRomajiMatchRank(v.romaji, q) !== null || getTextMatchRank(v.meaning, q) !== null) return null;
      var alias = (v.aliases || []).find(function (a) { return getTextMatchRank(a, q) !== null; });
      if (alias) return { label: tr('Schreibvariante'), text: alias, ja: true };
      if (vocabSpellingMatch(v, q)) return { label: tr('Schreibvariante'), text: q, ja: true };
      if (suruMeaningScore(v, q)) return null; // "to download": ダウンロード shows "download"
      var synonym = synonymMatch(v, q);
      if (synonym) return { label: tr('Sinnverwandt'), text: synonym.text };
      return getTextMatchRank(tr(v.category || ''), q) !== null ? { label: tr('Kategorie'), text: tr(v.category) } : null;
    },
    kanji: function (k, q) {
      if (getTextMatchRank(k.kanji, q) !== null || getBestArrayMatchRank(k.meanings, q) !== null ||
        getReadingFieldMatchRank(k.kun, q) !== null || getReadingFieldMatchRank(k.on, q) !== null) return null;
      var best = null, bestRank = 0;
      (k.examples || []).forEach(function (ex) {
        var rank = getBestArrayMatchRank([ex.word, ex.reading, ex.meaning], q);
        if (rank !== null && rank > bestRank) { best = ex; bestRank = rank; }
      });
      if (best) return { label: tr('Beispielwort'), text: best.word + '（' + best.reading + '）' + best.meaning, ja: true };
      return getKanjiPartMatchRank(k, q) ? { label: tr('Bestandteil'), text: q, ja: true } : null;
    },
    grammar: function (g, q) {
      if (contains(g.pattern, q) || grammarRomajiRank(g, q) !== null || contains(g.meaning, q)) return null;
      if (contains(g.formation, q)) return { label: tr('Bildung'), text: g.formation };
      return exampleReason(g.examples, q) || (contains(g.explanation, q) ? { label: tr('Erklärung'), text: g.explanation } : null);
    },
    onomatopoeia: function (o, q) {
      var folded = normalizeOnomatopoeia(q);
      var shown = [o.word, o.reading].concat(o.aliases || []).some(function (word) {
        return word && (word.indexOf(q) !== -1 || normalizeOnomatopoeia(word).indexOf(folded) !== -1);
      });
      if (shown || matchesRomaji(o.romaji, q) || contains(o.meaning, q)) return null;
      return exampleReason(o.examples, q) || (contains(o.explanation, q) ? { label: tr('Erklärung'), text: o.explanation } : null);
    },
    counters: function (c, q) {
      if (c.kanji.indexOf(q) !== -1 || c.reading.indexOf(q) !== -1 || matchesRomaji(c.romaji, q) || contains(c.meaning, q)) return null;
      var form = (c.counts || []).find(function (ct) { return ct.reading.indexOf(q) !== -1 || ct.kanji.indexOf(q) !== -1 || matchesRomaji(ct.romaji, q); });
      if (form) return { label: tr('Zählform'), text: form.kanji + '（' + form.reading + '）', ja: true };
      return contains(c.usage, q) ? { label: tr('Verwendung'), text: c.usage } : null;
    },
    radicals: function (r, q) {
      if (r.radical.indexOf(q) !== -1 || contains(r.meaning, q) || r.reading.indexOf(q) !== -1 || matchesRomaji(r.romaji, q) || String(r.number) === q) return null;
      return contains(r.explanation, q) ? { label: tr('Erklärung'), text: r.explanation } : null;
    },
    lessons: function (lesson, q) {
      if (contains(lesson.title, q) || contains(lesson.subtitle, q)) return null;
      var found = null;
      function prose(value) {
        var text = plainText(value);
        if (!found && contains(text, q)) found = { label: tr('Erklärung'), text: text };
      }
      prose(lesson.intro);
      lesson.sections.forEach(function (section) {
        if (found) return;
        prose(section.heading); prose(section.text); prose(section.tip);
        if (!found) found = exampleReason(section.examples, q, ['jp', 'de', 'romaji']);
      });
      return found;
    }
  };

  function levelRank(item) {
    var level = String(item.level || item.jlpt || '').split('/')[0];
    return LEVEL_ORDER[level] !== undefined ? LEVEL_ORDER[level] : 9;
  }

  function isReady(name) {
    if (name === 'lessons') return !!(window.__grammarLessonsInitialized && Array.isArray(window.GRAMMAR_LESSONS));
    return app.sections[name].isLoaded;
  }

  // Matches of one source: the total and the best LIMIT entries. Only the top entries are
  // ordered, so a one-letter query over 16,000 words stays cheap.
  function collect(source, q) {
    var name = source.name, items, base, compare = null;
    if (name === 'lessons') {
      items = window.GRAMMAR_LESSONS;
      // The lesson search (grammar-lessons.js) matches the lowercased lesson text.
      base = function (lesson, t) { return findText(lesson._searchText, t) !== -1 ? RANKERS.lessons(lesson, t) : null; };
    } else {
      var sec = app.sections[name], config = sec.config;
      items = sec.allItems;
      if (config.searchScoreFn) {
        // With every filter at "all", the filter only narrows by the kanji radical filter,
        // which "show all" clears.
        var meaningOf = MEANINGS[name];
        base = function (item, t) {
          var m = config.searchScoreFn(item, t, sec);
          return m ? Math.max(m.score, meaningOf ? meaningScore(meaningOf(item), t, MEANING) : 0) : null;
        };
        if (config.searchCompareFn) compare = function (a, b) { return config.searchCompareFn(a, b, sec.currentSort); };
      } else {
        var neutral = {};
        Object.keys(sec.filters).forEach(function (key) { neutral[key] = 'all'; });
        base = function (item, t) { return config.filterFn(item, t, neutral, sec) ? RANKERS[name](item, t) : null; };
      }
    }
    // The phrase, or every word of it (matchTerms, section-configs.js), as the section does.
    var several = !!searchTerms(q);
    function match(item) {
      return several ? matchTerms(q, function (t) { return base(item, t); }) : base(item, q);
    }
    function order(a, b) {
      return (b.score - a.score) || (compare ? compare(a.item, b.item) : levelRank(a.item) - levelRank(b.item)) || (a.index - b.index);
    }
    var top = [], total = 0;
    for (var i = 0; i < items.length; i++) {
      var value = match(items[i]);
      if (value === null) continue;
      total++;
      var entry = { item: items[i], index: i, score: value };
      if (top.length === LIMIT && order(entry, top[LIMIT - 1]) >= 0) continue;
      var at = top.length;
      while (at > 0 && order(entry, top[at - 1]) < 0) at--;
      top.splice(at, 0, entry);
      if (top.length > LIMIT) top.pop();
    }
    return { source: source, total: total, top: top };
  }

  // --- Rendering ---
  function rowOf(name, item, q) {
    var readings = function (list) { return (list || []).map(function (r) { return r.kana; }); };
    switch (name) {
      case 'vocab': return { main: item.word, title: item.meaning, detail: item.reading !== item.word ? item.reading : '', level: item.level,
        inflection: q ? inflectionOf(item, q) : null };
      case 'kanji': return { main: item.kanji, title: (item.meanings || []).slice(0, 3).join(', '),
        detail: readings(item.on).concat(readings(item.kun)).slice(0, 4).join('、'), level: item.jlpt };
      case 'grammar': return { main: item.pattern, title: item.meaning, detail: '', level: item.level };
      case 'lessons': return { main: String(item.number), latin: true, title: item.title, detail: item.subtitle, detailLatin: true, level: item.level };
      case 'onomatopoeia': return { main: item.word, title: item.meaning, detail: item.reading && item.reading !== item.word ? item.reading : '', level: item.level };
      case 'counters': return { main: item.kanji, title: item.meaning, detail: item.reading, level: item.level };
      case 'radicals': return { main: item.radical, title: item.meaning, detail: item.reading, badge: '#' + item.number };
    }
    return null;
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  // An inflected query: the form as typed and what was undone (食べられなかった ← potential …).
  function inflectionOf(item, q) {
    var lookup = window.NIHONGO_LOOKUP, sec = app.sections.vocab;
    var found = lookup && sec.isLoaded ? lookup.inflection(item, q, sec.allItems) : null;
    return found ? { form: q, reasons: found.reasons } : null;
  }

  function resultButton(name, entry, q) {
    var row = rowOf(name, entry.item, q);
    // An inflected form already says how it was found.
    var reason = row.inflection ? null : REASONS[name](entry.item, q);
    if (reason) row.reason = { label: reason.label, text: reason.text, ja: reason.ja, query: q };
    return rowButton(name, entry.item, name + ':' + entry.index, row);
  }

  // The text around the first match, with the match marked. A match by romaji that ignores
  // vowel length has no literal position: the text then starts at its beginning.
  function appendSnippet(host, text, q, ja) {
    text = String(text).replace(/\s+/g, ' ').trim();
    var at = findText(text.toLowerCase(), q), lead = ja ? 12 : 28, tail = ja ? 36 : 90;
    if (at === -1) {
      host.appendChild(document.createTextNode(text.length > lead + tail ? text.slice(0, lead + tail).trim() + '…' : text));
      return;
    }
    var from = Math.max(0, at - lead), to = Math.min(text.length, at + q.length + tail);
    if (!ja && from > 0) {
      // Start at a word, not inside one.
      var space = text.indexOf(' ', from);
      if (space !== -1 && space < at) from = space + 1;
    }
    host.appendChild(document.createTextNode((from > 0 ? '…' : '') + text.slice(from, at)));
    host.appendChild(el('mark', '', text.slice(at, at + q.length)));
    host.appendChild(document.createTextNode(text.slice(at + q.length, to) + (to < text.length ? '…' : '')));
  }

  // onOpen: what a click does in place of opening the entry from the dialog (the start page's rows).
  function rowButton(name, item, key, row, onOpen) {
    var btn = el('button', 'gs-result');
    btn.type = 'button';
    if (key) btn.dataset.key = key;
    var main = btn.appendChild(el('span', 'gs-main' + (row.latin ? ' gs-number' : ''), row.main));
    if (!row.latin) main.lang = 'ja';
    var text = btn.appendChild(el('span', 'gs-text'));
    text.appendChild(el('span', 'gs-title', row.title));
    if (row.detail) {
      var detail = text.appendChild(el('span', 'gs-detail', row.detail));
      if (!row.detailLatin) detail.lang = 'ja';
    }
    if (row.note) text.appendChild(el('span', 'gs-inflection', row.note));
    if (row.inflection) {
      var note = text.appendChild(el('span', 'gs-inflection'));
      note.appendChild(el('span', '', row.inflection.form)).lang = 'ja';
      var reasons = window.NIHONGO_LOOKUP.describe(row.inflection.reasons);
      if (reasons) note.appendChild(document.createTextNode(' ← ' + reasons));
    }
    if (row.reason) {
      var why = text.appendChild(el('span', 'gs-reason'));
      why.appendChild(el('span', 'gs-reason-label', row.reason.label + ': '));
      var where = why.appendChild(el('span'));
      if (row.reason.ja) where.lang = 'ja';
      appendSnippet(where, row.reason.text, row.reason.query, row.reason.ja);
    }
    var level = row.level ? String(row.level) : '';
    btn.appendChild(el('span', 'card-level ' + (level.split('/')[0] || ''), row.badge || level));
    btn.addEventListener('click', function () { if (onOpen) onOpen(name, item); else openEntry(name, item, key); });
    return btn;
  }

  // --- Sentence breakdown ---
  // Japanese text of two or more parts: the text with each part as a button, and one row per
  // part below it (more than one when a kana word has several equally likely readings).
  function breakdown(raw) {
    var lookup = window.NIHONGO_LOOKUP;
    if (!lookup || !lookup.hasJapanese(raw) || !isReady('vocab')) return null;
    var grammar = isReady('grammar') ? app.sections.grammar.allItems : null;
    var tokens = lookup.segment(raw, {
      vocab: app.sections.vocab.allItems,
      grammar: grammar,
      kanji: isReady('kanji') ? app.sections.kanji.allItems : null,
      counters: isReady('counters') ? app.sections.counters.allItems : null
    });
    var found = tokens.filter(function (token) { return token.kind !== 'text'; });
    // One part is shown only when it is a number (三百) or a number with its counter (三本, 九時半)
    // that is no word of its own: a word (一人) is the vocabulary result itself.
    var single = found.length === 1 && (found[0].kind === 'number' || (found[0].kind === 'counter' && !found[0].matches.length)) ? found[0] : null;
    if (found.length < 2 && !single) return null;
    return { tokens: tokens, parts: found.length, single: single, truncated: raw.length > lookup.MAX_TEXT,
      grammar: grammar ? lookup.grammarIn(raw, tokens, grammar) : [] };
  }

  // The entries a part links to: [{ name, item, inflection, row }]; its button opens the first.
  // A number with its counter links to the counter, its row showing the whole and its reading;
  // a word of the same spelling (一人, 十分) comes first.
  function tokenEntries(token) {
    if (token.kind === 'grammar') return [{ name: 'grammar', item: token.item }];
    if (token.kind === 'kanji') return [{ name: 'kanji', item: token.item }];
    var words = (token.matches || []).map(function (match) {
      var entry = { name: 'vocab', item: match.item, inflection: match.reasons.length ? { form: token.text, reasons: match.reasons } : null };
      // Found through another spelling (呑む for 飲む): the row says so.
      if (match.spelling && !match.reasons.length) entry.reason = { label: tr('Schreibvariante'), text: match.spelling, ja: true, query: match.spelling };
      return entry;
    });
    if (token.kind !== 'counter') return words;
    var counter = { name: 'counters', item: token.item, row: { main: token.text, title: token.item.meaning, detail: token.reading,
      level: token.item.level, note: tr('Zahl mit Zählwort {counter}', { counter: token.item.kanji }) } };
    return words.concat([counter]);
  }
  function entryRow(entry) {
    var row = entry.row ? Object.assign({}, entry.row) : rowOf(entry.name, entry.item);
    if (entry.inflection) row.inflection = entry.inflection;
    if (entry.reason) row.reason = entry.reason;
    return row;
  }
  // A number on its own (三百): its value and reading, no entry to open.
  function numberLabel(token) {
    var locale = window.NIHONGO_I18N && window.NIHONGO_I18N.locale;
    return tr('Zahl {value}', { value: token.value.toLocaleString(locale || undefined) });
  }
  function numberRow(token) {
    var row = el('div', 'gs-result gs-unknown gs-number-row');
    row.appendChild(el('span', 'gs-main', token.text)).lang = 'ja';
    var text = row.appendChild(el('span', 'gs-text'));
    text.appendChild(el('span', 'gs-title', numberLabel(token)));
    text.appendChild(el('span', 'gs-detail', token.reading)).lang = 'ja';
    return row;
  }

  function renderBreakdown(result) {
    lastBreakdown = result;
    var section = el('section', 'gs-group gs-breakdown');
    section.dataset.source = 'breakdown';
    var title = result.single ? (result.single.kind === 'number' ? tr('Zahl') : tr('Zahl mit Zählwort')) : tr('Satz zerlegt');
    var heading = section.appendChild(el('h3', 'gs-group-title', title + ' '));
    heading.id = 'gs-group-breakdown';
    if (!result.single) heading.appendChild(el('span', 'gs-group-count', String(result.parts)));
    section.setAttribute('aria-labelledby', heading.id);
    var sentence = section.appendChild(el('p', 'gs-sentence'));
    sentence.lang = 'ja';
    // A single part needs no sentence above its row.
    if (result.single) sentence.hidden = true;
    var list = el('ul', 'gs-list'), seen = new Set(), rows = 0;
    result.tokens.forEach(function (token, n) {
      if (token.kind === 'text') { sentence.appendChild(document.createTextNode(token.text)); return; }
      if (token.kind === 'unknown' || token.kind === 'name') {
        // Not in the dictionary: marked in the sentence, with a row that says so.
        var mark = sentence.appendChild(el('span', 'gs-token gs-token-unknown', token.text));
        mark.title = unknownLabel(token);
        list.appendChild(el('li')).appendChild(unknownRow(token, rows++));
        return;
      }
      if (token.kind === 'number') {
        sentence.appendChild(el('span', 'gs-token gs-token-number', token.text)).title = numberLabel(token) + ' – ' + token.reading;
        list.appendChild(el('li')).appendChild(numberRow(token));
        rows++;
        return;
      }
      var entries = tokenEntries(token), first = entries[0], firstRow = entryRow(first);
      // The rows below carry the same links for the keyboard; the text is for pointing at.
      var button = sentence.appendChild(el('button', 'gs-token gs-token-' + token.kind, token.text));
      button.type = 'button';
      button.tabIndex = -1;
      button.dataset.key = 'token:' + n;
      button.title = firstRow.main + (firstRow.title ? ' – ' + firstRow.title : '');
      button.addEventListener('click', function () { openEntry(first.name, first.item, button.dataset.key); });
      entries.forEach(function (entry, alternative) {
        // A counter appears once per form: 三本 and 五本 are two rows.
        var key = entry.name === 'counters' ? entry.item.id + ':' + token.text : entry.item;
        if (seen.has(key)) return;
        seen.add(key);
        var row = entryRow(entry);
        var li = list.appendChild(el('li'));
        // Equally likely words for the same part (降りそう: 降りる or 降る).
        if (alternative) { li.className = 'gs-alternative'; li.appendChild(el('span', 'gs-or', tr('oder'))); }
        li.appendChild(rowButton(entry.name, entry.item, 'part:' + rows++, row));
      });
    });
    section.appendChild(list);
    if (result.grammar.length) {
      section.appendChild(el('h4', 'gs-subtitle', tr('Grammatik im Satz')));
      var grammarList = section.appendChild(el('ul', 'gs-list'));
      var whole = result.tokens.map(function (t) { return t.text; }).join('');
      result.grammar.forEach(function (found, n) {
        var row = rowOf('grammar', found.item);
        row.detail = whole.slice(found.start, found.end);
        grammarList.appendChild(el('li')).appendChild(rowButton('grammar', found.item, 'grammar:' + n, row));
      });
    }
    if (result.truncated) {
      section.appendChild(el('p', 'gs-note', tr('Nur die ersten {count} Zeichen wurden zerlegt.', { count: window.NIHONGO_LOOKUP.MAX_TEXT })));
    }
    return section;
  }

  // --- Long text ---
  // More than the splitter takes at once (MAX_TEXT): the text itself with every word tappable
  // (sentence-lookup.js), in place of one row per part. An entry opened from it returns here.
  var READER_MAX = 4000;
  function isLongText(raw) {
    var lookup = window.NIHONGO_LOOKUP;
    return !!lookup && !!window.SentenceLookup && raw.length > lookup.MAX_TEXT && lookup.hasJapanese(raw);
  }
  function renderReader(raw) {
    var section = el('section', 'gs-group gs-reader');
    section.dataset.source = 'reader';
    var heading = section.appendChild(el('h3', 'gs-group-title', tr('Text')));
    heading.id = 'gs-group-reader';
    section.setAttribute('aria-labelledby', heading.id);
    // One block per sentence: the card of a word opens right below its sentence.
    var body = section.appendChild(el('div', 'gs-sentence gs-reader-text'));
    window.SentenceLookup.sentences(raw.slice(0, READER_MAX)).forEach(function (sentence) {
      if (!sentence.trim()) return;
      var line = body.appendChild(el('p', '', sentence.trim()));
      line.lang = 'ja';
      window.SentenceLookup.prepare(line, { open: function (name, predicate) {
        var item = app.sections[name].allItems.filter(predicate)[0];
        if (item) openEntry(name, item, 'reader');
      } });
    });
    if (raw.length > READER_MAX) section.appendChild(el('p', 'gs-note', tr('Nur die ersten {count} Zeichen werden gezeigt.', { count: READER_MAX })));
    return section;
  }

  // --- Words the dictionary does not have ---
  function unknownLabel(token) {
    return token.kind === 'name' ? tr('Wahrscheinlich ein Name') : tr('Nicht im Wörterbuch');
  }

  // Links to outside dictionaries; nothing leaves the page until one is clicked.
  function dictionaryLinks(text, keyPrefix) {
    var links = el('span', 'gs-external');
    var sites = window.NIHONGO_I18N && window.NIHONGO_I18N.lang === 'de'
      ? [['Wadoku', 'https://www.wadoku.de/search/'], ['Jisho', 'https://jisho.org/search/']]
      : [['Jisho', 'https://jisho.org/search/']];
    links.appendChild(document.createTextNode(tr('Nachschlagen bei:') + ' '));
    sites.forEach(function (site, n) {
      if (n) links.appendChild(document.createTextNode(' · '));
      var a = links.appendChild(el('a', '', site[0] + ' ↗'));
      a.href = site[1] + encodeURIComponent(text);
      a.target = '_blank';
      a.rel = 'noopener';
      a.dataset.key = keyPrefix + ':' + site[0];
      a.setAttribute('aria-label', tr('{text} bei {site} nachschlagen (neuer Tab)', { text: text, site: site[0] }));
    });
    return links;
  }

  // A part of a sentence without an entry: what it is, its kanji, and where to look it up.
  function unknownRow(token, n) {
    var row = el('div', 'gs-result gs-unknown');
    row.appendChild(el('span', 'gs-main', token.text)).lang = 'ja';
    var text = row.appendChild(el('span', 'gs-text'));
    text.appendChild(el('span', 'gs-title', unknownLabel(token)));
    var kanji = isReady('kanji') ? app.sections.kanji.allItems : [];
    var chars = Array.from(new Set(token.text.split(''))).map(function (ch) {
      return kanji.find(function (k) { return k.kanji === ch; });
    }).filter(Boolean);
    if (chars.length) {
      var cards = text.appendChild(el('span', 'gs-kanji-links'));
      chars.forEach(function (k) {
        var btn = cards.appendChild(el('button', 'gs-kanji-link', k.kanji));
        btn.type = 'button';
        btn.lang = 'ja';
        btn.dataset.key = 'unknown:' + n + ':' + k.kanji;
        btn.title = k.kanji + ' – ' + (k.meanings || []).slice(0, 2).join(', ');
        btn.addEventListener('click', function () { openEntry('kanji', k); });
      });
    }
    text.appendChild(dictionaryLinks(token.text, 'unknown:' + n));
    return row;
  }

  // --- Example sentences for a phrase ---
  // Several words, or one that the vocabulary lacks or has only as a further meaning: "hungry" finds
  // 貪欲 (greedy; avid, hungry), but people say お腹がすきました. The sentences (phrases-data.js, 1.3 MB
  // compressed) load with the first phrase.
  var PHRASE_FILES = ['phrase-search.js', window.NIHONGO_I18N.lang === 'de' ? 'phrases-data.js' : 'en/phrases-data.js'];
  var PHRASES_SHOWN = 5, PHRASES_MORE = 20;
  var phraseState = null, phrases = null, phrasesOpen = null;
  // "to eat", "the station", "sich freuen" are one word.
  var LEADING = /^(?:to|the|an?|be|der|die|das|den|dem|eine?[nmrs]?|sich|etwas|etw|jemande[nm]|jd[nm]) /;
  // 'phrase', 'word' or null: what kind of query for sentences this is.
  function sentenceQuery(q, groups) {
    if (!/[a-zäöüß]/.test(q) || /[\u3040-\u30ff\u3400-\u9fff]/.test(q)) return null;
    while (LEADING.test(q)) q = q.replace(LEADING, '');
    if (/ [a-zäöüß0-9]/.test(q)) return 'phrase';
    if (q.length < 4 || !isReady('vocab')) return null;
    var words = groups.filter(function (g) { return g.source.name === 'vocab'; })[0], best = words && words.top[0];
    // MEANING: the first meaning scores 900, the beginning of a word (still being typed) 720.
    return !best || (best.score > MEANING[1] && best.score < MEANING[0] && getRomajiMatchRank(best.item.romaji, q) === null) ? 'word' : null;
  }
  function loadPhrases() {
    if (phraseState === 'loading' || phraseState === 'ready') return;
    phraseState = 'loading';
    Promise.all(PHRASE_FILES.map(app.loadScript)).then(function () {
      phrases = window.PhraseSearch.create(window.PHRASES.split('\n').map(function (line) {
        var cells = line.split('\t');
        return { level: cells[0], japanese: cells[1], furigana: cells[2], romaji: cells[3], translation: cells[4] };
      }), window.NIHONGO_I18N.lang);
      window.PHRASES = null;
      phraseState = 'ready';
    }).catch(function () { phraseState = 'failed'; }).then(function () { if (isOpen()) schedule(0); });
  }
  function phraseRow(sentence, raw, n) {
    var row = el('li', 'gs-phrase'), text = row.appendChild(el('div', 'gs-phrase-text'));
    var line = appendJapaneseExample(text, 'grammar-example-jp', sentence.japanese, sentence.furigana || undefined);
    line.dataset.key = 'phrase:' + n;
    text.appendChild(el('div', 'grammar-example-romaji', sentence.romaji));
    var translation = text.appendChild(el('div', 'gs-phrase-translation'));
    phrases.marked(sentence.translation, raw).forEach(function (piece) {
      translation.appendChild(piece[1] ? el('mark', '', piece[0]) : document.createTextNode(piece[0]));
    });
    // The card of a tapped word opens below the whole row; its entry returns to this sentence.
    window.SentenceLookup.prepare(line, { after: function () { return translation; }, open: function (name, predicate) {
      var item = app.sections[name].allItems.filter(predicate)[0];
      if (item) openEntry(name, item, 'phrase:' + n);
    } });
    var speak = row.appendChild(el('button', 'btn btn-icon btn-speak'));
    speak.type = 'button';
    speak.dataset.key = 'phrase-speak:' + n;
    speak.title = tr('Aussprache');
    speak.setAttribute('aria-label', tr('„{text}“ anhören', { text: sentence.japanese }));
    speak.innerHTML = getSpeakSvgHtml(18);
    speak.addEventListener('click', function () { app.speakJP(sentence.japanese); });
    return row;
  }
  // The group of sentences, or null. Similar ones (a word is missing) say so.
  function phraseGroup(found, raw) {
    if (!found.length) return null;
    var similar = !found[0].complete, open = phrasesOpen === raw;
    var section = el('section', 'gs-group gs-phrases');
    section.dataset.source = 'phrases';
    var heading = section.appendChild(el('h3', 'gs-group-title', similar ? tr('Ähnliche Beispielsätze') : tr('Beispielsätze')));
    heading.id = 'gs-group-phrases';
    section.setAttribute('aria-labelledby', heading.id);
    if (similar) section.appendChild(el('p', 'gs-note', tr('Kein Satz enthält alle Wörter.')));
    var list = section.appendChild(el('ul', 'gs-list'));
    found.slice(0, open ? PHRASES_MORE : PHRASES_SHOWN).forEach(function (result, n) { list.appendChild(phraseRow(result.sentence, raw, n)); });
    if (!open && found.length > PHRASES_SHOWN) {
      var more = section.appendChild(el('button', 'gs-more', tr('Weitere Beispielsätze anzeigen')));
      more.type = 'button';
      more.addEventListener('click', function () {
        phrasesOpen = raw;
        render();
        focusRow('phrase:' + PHRASES_SHOWN);
      });
    }
    return section;
  }

  // --- Recently opened entries ---
  // Shown while the field is empty: what was looked up once is often looked up again.
  function renderRecent() {
    var entries = app.workspace.recent();
    if (!entries.length) return;
    var section = resultsEl.appendChild(el('section', 'gs-group gs-recent'));
    section.dataset.source = 'recent';
    var heading = section.appendChild(el('h3', 'gs-group-title', tr('Zuletzt angesehen')));
    heading.id = 'gs-group-recent';
    section.setAttribute('aria-labelledby', heading.id);
    var list = section.appendChild(el('ul', 'gs-list'));
    entries.forEach(function (entry, n) {
      list.appendChild(el('li')).appendChild(rowButton(entry.name, entry.item, 'recent:' + n, rowOf(entry.name, entry.item)));
    });
    var clear = section.appendChild(el('button', 'gs-more', tr('Verlauf löschen')));
    clear.type = 'button';
    clear.dataset.key = 'recent-clear';
    clear.addEventListener('click', function () { app.workspace.forgetRecent(); render(); input.focus(); });
  }

  // A row of buttons, one per word of the query, put first in the results. Filler words get none.
  var FILLER = ['the', 'and', 'for', 'with', 'der', 'die', 'das', 'und', 'ein', 'eine', 'mit', 'von', 'sich', 'etw', 'ich', 'mich', 'mir', 'haben', 'habe', 'have', 'you'];
  function renderTerms(terms) {
    var row = el('p', 'gs-terms', tr('Einzeln suchen:') + ' ');
    terms.forEach(function (term) {
      var btn = row.appendChild(el('button', 'gs-term', term));
      btn.type = 'button';
      btn.dataset.key = 'term:' + term;
      btn.addEventListener('click', function () { input.value = term; render(); input.focus(); });
    });
    resultsEl.insertBefore(row, resultsEl.firstChild);
  }

  function collectAll(q) {
    return SOURCES.filter(function (s) { return isReady(s.name); })
      .map(function (s) { return collect(s, q); })
      .filter(function (g) { return g.total > 0; });
  }

  // 1–9999 in kanji numerals: 3 → 三, 25 → 二十五, 100 → 百.
  function kanjiNumber(n) {
    var digits = '〇一二三四五六七八九', out = '';
    [[1000, '千'], [100, '百'], [10, '十']].forEach(function (unit) {
      var d = Math.floor(n / unit[0]);
      n %= unit[0];
      if (d) out += (d > 1 ? digits.charAt(d) : '') + unit[1];
    });
    return out + (n ? digits.charAt(n) : '');
  }
  function withKanjiNumbers(q) {
    return q.replace(/(^|[^a-z0-9])([1-9][0-9]{0,3})(?=[\u3040-\u30ff\u3400-\u9fff])/g, function (m, before, number) {
      return before + kanjiNumber(Number(number));
    });
  }

  function render() {
    clearTimeout(timer);
    timer = null;
    var raw = input.value.trim(), q = normalizeQuery(raw);
    var focusedKey = resultsEl.contains(document.activeElement) ? document.activeElement.dataset.key : null;
    resultsEl.textContent = '';
    var loading = SOURCES.some(function (s) { return loadState[s.name] === 'loading'; });
    var failed = SOURCES.filter(function (s) { return loadState[s.name] === 'failed'; });
    var status = [];

    if (failed.length) {
      var note = resultsEl.appendChild(el('div', 'gs-failed route-message'));
      note.setAttribute('role', 'alert');
      note.appendChild(el('span', '', tr('Konnte nicht geladen werden: {sections}.', {
        sections: failed.map(function (s) { return tr(s.label); }).join(', ')
      }) + ' '));
      var retry = note.appendChild(el('button', 'btn btn-pill', tr('Erneut versuchen')));
      retry.type = 'button';
      retry.dataset.key = 'retry';
      retry.addEventListener('click', function () { failed.forEach(function (s) { delete loadState[s.name]; }); load(); render(); input.focus(); });
    }

    if (!q) {
      status.push(tr('Durchsucht Vokabeln, Kanji, Grammatik, Lektionen, Lautmalerei, Zählwörter und Radikale.'));
      status.push(tr('Auch Wendungen wie „links abbiegen“.'));
      renderRecent();
    } else if (/^[a-zäöüß]$/.test(q)) {
      // One Latin letter matches nearly everything; one kana or kanji is a real query.
      status.push(tr('Bitte mindestens zwei Buchstaben eingeben.'));
    } else if (isLongText(raw)) {
      resultsEl.appendChild(renderReader(raw));
      status.push(tr('Langer Text: tippe auf ein Wort, um es nachzuschlagen.'));
    } else {
      // The breakdown shows the text as it was typed: PDF, not pdf.
      var parts = breakdown(raw.toLowerCase() === q ? raw : q);
      var groups = collectAll(q);
      // Digits before a counter: 3人 is searched as 三人 when the sections find nothing as typed
      // (the split reads digits itself: 3人 is さんにん either way).
      var numbered = withKanjiNumbers(q);
      if ((!parts || parts.single) && !groups.length && numbered !== q) {
        q = numbered;
        raw = numbered;
        parts = breakdown(q);
        groups = collectAll(q);
        status.push(tr('Gesucht als „{query}“.', { query: q }));
      }
      if (parts) {
        resultsEl.appendChild(renderBreakdown(parts));
        if (!parts.single) status.push(tr('In {count} Teile zerlegt.', { count: parts.parts }));
        else status.push(tr('{text} liest sich {reading}.', { text: parts.single.text, reading: parts.single.reading }));
      }
      // The section with the best match comes first; ties keep the order of SOURCES.
      groups.sort(function (a, b) { return (b.top[0].score - a.top[0].score) || (SOURCES.indexOf(a.source) - SOURCES.indexOf(b.source)); });
      var total = 0, asked = sentenceQuery(q, groups), found = [], sentences = null;
      if (asked) {
        if (phraseState === null) loadPhrases();
        if (phrases) found = phrases.search(raw, PHRASES_MORE);
        if (found.length && !found[0].complete) found = found.slice(0, 3);
        sentences = phraseGroup(found, raw);
      }
      // Sentences come after entries that carry the phrase itself (credit card) and before those
      // that only contain its words somewhere; similar sentences come last. For a single word they
      // follow the best group.
      var rank = found.length && found[0].complete ? PHRASE_RANK : 0;
      groups.forEach(function (group, n) {
        if (sentences && !sentences.parentNode && (group.top[0].score < rank || (asked === 'word' && rank && n === 1))) resultsEl.appendChild(sentences);
        total += group.total;
        var name = group.source.name, label = tr(group.source.label);
        var section = resultsEl.appendChild(el('section', 'gs-group'));
        section.dataset.source = name;
        var heading = section.appendChild(el('h3', 'gs-group-title', label + ' '));
        heading.id = 'gs-group-' + name;
        heading.appendChild(el('span', 'gs-group-count', String(group.total)));
        section.setAttribute('aria-labelledby', heading.id);
        var list = section.appendChild(el('ul', 'gs-list'));
        group.top.forEach(function (entry) { list.appendChild(el('li')).appendChild(resultButton(name, entry, q)); });
        if (group.total > group.top.length) {
          var more = section.appendChild(el('button', 'gs-more', tr('Alle {count} in {section} anzeigen →', { count: group.total, section: label })));
          more.type = 'button';
          more.dataset.key = 'more:' + name;
          more.addEventListener('click', function () { showAll(name, raw); });
        }
      });
      if (sentences && !sentences.parentNode) resultsEl.appendChild(sentences);
      if (asked && phraseState === 'failed') {
        var again = resultsEl.appendChild(el('p', 'gs-note', tr('Die Beispielsätze konnten nicht geladen werden.') + ' '));
        var button = again.appendChild(el('button', 'gs-more', tr('Erneut versuchen')));
        button.type = 'button';
        button.dataset.key = 'retry-phrases';
        button.addEventListener('click', function () { loadPhrases(); render(); input.focus(); });
      }
      if (found.length) status.push(found[0].complete ? tr('Beispielsätze gefunden.') : tr('Ähnliche Beispielsätze gefunden.'));
      if (total) status.push(total === 1 ? tr('1 Treffer') : tr('{count} Treffer', { count: total }));
      if (asked && phraseState === 'loading') status.push(tr('Beispielsätze werden geladen …'));
      else if (!total && !found.length && !parts) {
        status.push(tr('Keine Treffer für „{query}“.', { query: raw }));
        // Not a dead end: the word may be in a larger dictionary.
        resultsEl.appendChild(el('p', 'gs-none')).appendChild(dictionaryLinks(raw, 'none'));
      }
      if (total && !parts && window.NIHONGO_LOOKUP && window.NIHONGO_LOOKUP.hasJapanese(q) && isReady('vocab') &&
        !groups.some(function (g) { return g.source.name === 'vocab'; })) {
        // Japanese found only inside other texts (推し in 推し進めた): no word of its own here.
        var none = resultsEl.appendChild(el('p', 'gs-none', tr('Kein Wörterbucheintrag.') + ' '));
        none.appendChild(dictionaryLinks(raw, 'none'));
      }
      // Each word alone, as the words together may not name the entry (train station → station).
      var terms = (searchTerms(q) || []).filter(function (t) { return t.length > 2 && FILLER.indexOf(t) === -1; });
      if (terms.length) renderTerms(terms);
    }
    if (loading) status.push(tr('Inhalte werden geladen …'));
    statusEl.textContent = status.join(' ');

    // A background update keeps the keyboard position.
    if (focusedKey) {
      var same = resultsEl.querySelector('[data-key="' + focusedKey + '"]');
      (same || input).focus({ preventScroll: !!same });
    }
  }

  function schedule(delay) {
    clearTimeout(timer);
    timer = setTimeout(render, delay);
  }

  // --- Loading ---
  function load() {
    SOURCES.forEach(function (source) {
      var name = source.name;
      if (isReady(name) || loadState[name] === 'loading') return;
      loadState[name] = 'loading';
      var pending = name === 'lessons'
        ? app.ensureSectionLoaded('grammar', { listOnly: true }).then(function () { return app.ensureGrammarLessonsLoaded(); })
        : app.ensureSectionLoaded(name, { listOnly: true });
      pending.then(function () { loadState[name] = 'ready'; }, function () { loadState[name] = 'failed'; })
        .then(function () { if (isOpen()) schedule(0); });
    });
  }

  // --- Navigation ---
  // openRelated switches tabs without the quiz's exit question, so it is asked here, before the
  // dialog closes (a cancelled exit keeps the dialog). switchTab then finds no active test.
  function mayLeaveQuiz() {
    return app.activeTab !== 'quiz' || !window.QuizModule || !window.QuizModule.isTestActive() || window.QuizModule.requestExit();
  }

  // Opens the entry like a cross-reference: its detail has "← Back" to where the search started.
  // key: the row or sentence part it was opened from, for Back (below) and the sentence strip.
  function openEntry(name, item, key) {
    if (!mayLeaveQuiz()) return;
    var query = input.value;
    close(false);
    if (name === 'lessons') { returnTo = null; openLesson(item.id); return; }
    returnTo = { name: name, item: item, query: query, key: key || null };
    if (key && /^(token|part|grammar|unknown):/.test(key) && lastBreakdown) showStrip(lastBreakdown);
    app.workspace.openRelated(name, function (candidate) { return candidate === item; });
  }

  // --- Back to the search ---
  // An entry opened from the search: its "← Back" (workspace.js: history.back) restores the view
  // the search started from, and the search opens again there, at the row the entry came from.
  var returnTo = null, reopenAfterBack = null;
  document.addEventListener('click', function (e) {
    var back = e.target && e.target.closest ? e.target.closest('.detail-back') : null;
    if (!back || !returnTo) return;
    var sec = app.sections[returnTo.name];
    reopenAfterBack = sec && sec.selectedItem === returnTo.item ? returnTo : null;
    returnTo = null;
  }, true);
  function focusRow(key) {
    var row = key ? resultsEl.querySelector('[data-key="' + key.replace(/"/g, '') + '"]') : null;
    if (row) row.focus();
  }

  // --- Sentence strip ---
  // On wide screens, the sentence a part was opened from stays above the list: each part opens
  // its entry in the side pane, × removes the strip.
  var lastBreakdown = null, strip = null;
  function showStrip(result) {
    if (window.innerWidth < 1280) return;
    if (!strip) {
      strip = el('div', 'sentence-strip');
      strip.setAttribute('role', 'region');
      strip.setAttribute('aria-label', tr('Satz'));
      var anchor = document.getElementById('route-message');
      anchor.parentNode.insertBefore(strip, anchor);
    }
    strip.textContent = '';
    strip.hidden = false;
    var sentence = strip.appendChild(el('p', 'gs-sentence'));
    sentence.lang = 'ja';
    result.tokens.forEach(function (token) {
      if (token.kind === 'text') { sentence.appendChild(document.createTextNode(token.text)); return; }
      if (token.kind === 'unknown' || token.kind === 'name') {
        sentence.appendChild(el('span', 'gs-token gs-token-unknown', token.text)).title = unknownLabel(token);
        return;
      }
      if (token.kind === 'number') {
        sentence.appendChild(el('span', 'gs-token gs-token-number', token.text)).title = numberLabel(token) + ' – ' + token.reading;
        return;
      }
      var first = tokenEntries(token)[0], row = entryRow(first);
      var btn = sentence.appendChild(el('button', 'gs-token gs-token-' + token.kind, token.text));
      btn.type = 'button';
      btn.title = row.main + (row.title ? ' – ' + row.title : '');
      btn.addEventListener('click', function () {
        returnTo = null;
        app.workspace.openRelated(first.name, function (candidate) { return candidate === first.item; });
      });
    });
    var dismiss = strip.appendChild(el('button', 'btn-close sentence-strip-close', '×'));
    dismiss.type = 'button';
    dismiss.setAttribute('aria-label', tr('Satz ausblenden'));
    dismiss.title = tr('Satz ausblenden');
    dismiss.addEventListener('click', function () { strip.hidden = true; });
  }

  // Switches to a tab for a list view, without reopening the entry that tab last showed.
  function enterTab(name) {
    if (app.activeTab === name) { app.workspace.dismiss(); return true; }
    var sec = app.sections[name], previous = sec && sec.selectedItem;
    if (sec) sec.selectedItem = null;
    if (app.switchTab(name) === false) {
      if (sec) sec.selectedItem = previous;
      return false;
    }
    return true;
  }

  function openLesson(id) {
    if (!enterTab('grammar')) return;
    app.ensureGrammarLessonsLoaded().then(function () {
      window.Lessons.setView('lessons', true);
      window.Lessons.open(id);
    }).catch(function () {});
  }

  // The section with this query and its filters reset: the same entries the search counted.
  // starred: only the bookmarked entries (the start page's "show all").
  function showAll(name, raw, starred) {
    if (!mayLeaveQuiz()) return;
    close(false);
    if (name === 'lessons') {
      if (!enterTab('grammar')) return;
      app.ensureGrammarLessonsLoaded().then(function () {
        var state = window.Lessons.snapshot();
        state.query = raw; state.level = 'all'; state.selected = null; state.indexScroll = 0;
        window.Lessons.restore(state);
        var clear = document.getElementById('gl-clear-search');
        if (clear) clear.classList.toggle('visible', !!raw);
        finishList();
      }).catch(function () {});
      return;
    }
    if (!enterTab(name)) return;
    if (name === 'grammar' && window.Lessons && window.Lessons.view === 'lessons') window.Lessons.setView('reference', true);
    if (name === 'counters') app.workspace.showCounterList();
    var sec = app.sections[name];
    clearTimeout(sec.searchTimeout);
    Object.keys(sec.filters).forEach(function (key) { sec.filters[key] = 'all'; });
    if (starred) sec.filters.bookmarks = 'starred';
    sec.dom.search.value = raw;
    if (name === 'kanji' && app.activeRadical) app.clearRadicalFilter();
    else sec.applyFilters();
    finishList();
  }

  function finishList() {
    app.workspace.commit();
    app.updateCount();
    window.scrollTo(0, 0);
    document.getElementById('page-title').focus({ preventScroll: true });
  }

  // --- Dialog ---
  function isOpen() { return !overlay.classList.contains('hidden'); }

  // The panel opens exactly on top of the rail's search button, which seems to
  // widen (styles.css). Below 1024px it comes from the top edge.
  var sidebar = document.getElementById('sidebar');
  var sidebarBox = document.getElementById('global-search-open');
  function place() {
    var style = overlay.style;
    if (window.innerWidth < 1024) {
      ['--gs-left', '--gs-top', '--gs-from', '--gs-row'].forEach(function (name) { style.removeProperty(name); });
      return;
    }
    var box = sidebarBox.getBoundingClientRect(), side = sidebar.getBoundingClientRect();
    // A rail scrolled down on a short screen brings the button back into view first.
    if (box.top < side.top || box.bottom > side.bottom) {
      sidebar.scrollTop = 0;
      box = sidebarBox.getBoundingClientRect();
    }
    style.setProperty('--gs-left', box.left + 'px');
    style.setProperty('--gs-top', box.top + 'px');
    style.setProperty('--gs-from', box.width + 'px');
    // The panel's top border plus the row: the box's height.
    style.setProperty('--gs-row', Math.max(0, box.height - 1) + 'px');
  }
  window.addEventListener('resize', function () { if (isOpen()) place(); });

  // open(text) starts with that query; open() keeps the last one.
  function open(query) {
    if (typeof query === 'string') input.value = query;
    if (isOpen()) {
      input.focus();
      input.select();
      if (typeof query === 'string') render();
      return;
    }
    if (!document.getElementById('help-overlay').classList.contains('hidden')) return;
    trigger = document.activeElement;
    if (document.getElementById('sidebar').classList.contains('open')) {
      // On narrow screens the drawer closes; focus returns to its toggle.
      app.workspace.closeDrawer();
      if (window.innerWidth < 1024) trigger = document.getElementById('nav-toggle');
    }
    place();
    overlay.classList.remove('hidden');
    app.workspace.refreshInert();
    load();
    render();
    input.focus();
    input.select();
  }

  // restoreFocus false: a navigation follows and places the focus itself.
  function close(restoreFocus) {
    if (!isOpen()) return;
    clearTimeout(timer);
    timer = null;
    overlay.classList.add('hidden');
    app.workspace.refreshInert();
    var target = trigger;
    trigger = null;
    if (restoreFocus === false) return;
    if (!target || !target.isConnected || target === document.body || target.closest('.hidden, [hidden]')) target = document.getElementById('page-title');
    target.focus({ preventScroll: true });
  }

  function focusables() {
    return [input].concat(Array.from(resultsEl.querySelectorAll('button, a[href], .gs-phrase .grammar-example-jp[tabindex]')));
  }

  overlay.addEventListener('keydown', function (e) {
    // The page's own shortcuts (digits, r, ?, arrows in a detail) stay out of the dialog.
    e.stopPropagation();
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') { app.workspace.trap(e, panel); return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); input.focus(); input.select(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      var list = focusables(), index = list.indexOf(document.activeElement);
      if (index === -1) return;
      var next = list[index + (e.key === 'ArrowDown' ? 1 : -1)];
      e.preventDefault();
      if (next) next.focus();
      return;
    }
    if (e.key === 'Enter' && e.target === input) {
      e.preventDefault();
      if (timer) render();
      // Enter opens the best match of a query, not the first of the recent entries.
      // A sentence is no entry: there Enter moves to it, and its words open from the keyboard.
      var first = input.value.trim() ? resultsEl.querySelector('.gs-result, .gs-phrase .grammar-example-jp') : null;
      if (first && first.matches('.gs-result')) first.click();
      else if (first) first.focus();
    }
  });
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.getElementById('global-search-close').addEventListener('click', function () { close(); });
  input.addEventListener('input', function () { schedule(120); });

  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.isComposing) return;
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      open();
      return;
    }
    // Focus outside the dialog (a click on its text) still closes it with Escape.
    if (isOpen() && e.key === 'Escape') { e.preventDefault(); close(); }
  });
  // Back/Forward replaces the view under the dialog. #search/<text> typed into the address bar
  // keeps the view, puts its address back and opens the dialog with the text.
  window.addEventListener('popstate', function () {
    if (reopenAfterBack) {
      var target = reopenAfterBack;
      reopenAfterBack = null;
      Promise.resolve(app.workspace.restored).then(function () { open(target.query); focusRow(target.key); });
      return;
    }
    var query = app.workspace.searchRoute(location.hash);
    if (query === null) { close(false); return; }
    app.workspace.leaveSearchRoute();
    open(query);
  });

  document.querySelectorAll('.global-search-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () { if (app.playTick) app.playTick(); open(); });
  });
  var mac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || '');
  document.querySelectorAll('.kbd-search').forEach(function (kbd) { if (mac) kbd.textContent = '⌘ K'; });
  document.querySelectorAll('.global-search-trigger').forEach(function (btn) { btn.setAttribute('aria-keyshortcuts', mac ? 'Meta+K' : 'Control+K'); });

  var linkTemplate = document.getElementById('search-link-template');
  if (linkTemplate) linkTemplate.textContent = location.href.split('#')[0] + '#search/%s';

  // rankerFor(name): scores (item, q) for a grammar, onomatopoeia, counter or radical entry that the
  // section's filter matched; those tabs order their own search results by it (section.js).
  // row, customRow and showAll serve the start page (start.js): the same rows and the same lists.
  app.globalSearch = { open: open, close: close, isOpen: isOpen, dictionaryLinks: dictionaryLinks,
    row: function (name, item, onOpen) { return rowButton(name, item, null, rowOf(name, item), onOpen); },
    customRow: function (row, onOpen) { return rowButton(null, null, null, row, onOpen); },
    showAll: showAll,
    rankerFor: function (name) { return name !== 'lessons' && RANKERS[name] || null; } };
  // The page was opened at #search/<text>: search once the view behind it is restored.
  if (typeof app.pendingSearch === 'string') {
    var pending = app.pendingSearch;
    app.pendingSearch = null;
    Promise.resolve(app.workspace.restored).then(function () { open(pending); });
  }
})();
