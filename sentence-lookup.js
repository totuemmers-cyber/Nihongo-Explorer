/* Words looked up where they stand: every Japanese sentence the app shows can be tapped. A word
   opens a small card below its sentence with the entry, the form it stands in (忘れました ← polite ·
   past) and the way to the full card; a particle or pattern opens its grammar point, a lone kanji
   its kanji card, a number with its counter the counter. What the dictionary lacks says so and
   offers the outside dictionaries.

   prepare(el) registers a sentence: example sentences on cards (section-configs.js), lesson examples
   (grammar-lessons.js), reading passages and listening transcripts (comprehension.js) and a long
   text pasted into the search (global-search.js). inline(root) does the same for the Japanese
   inside running text (usage notes, explanations, lesson prose).

   The sentence is split by japanese-lookup.js, the splitter of the search. That needs the
   vocabulary list, grammar, kanji and counters; they load on the first sign of interest (pointer
   over a sentence, focus, or the tap itself), never just because a card is open. A sentence is
   rebuilt with one <span class="vocab-token"> per part once the data is there. The text itself
   does not change: no markers, the same characters, the same furigana. A furigana group over two
   words (毎日運動) is divided by the words' readings; where they do not add up it stays one group
   and the tap position picks the word. Furigana also settles which word a spelling is (行った read
   い is 行く, not 行う).

   Passages bring their own word links (comprehension-links.js, built with MeCab in context). Those
   work at once, without the data, and stay the word of record: the splitter only adds the endings
   that inflect them (終わっ + た) and whatever stands between them (particles, grammar, numbers).

   Keyboard: a sentence is one Tab stop, ←/→ move between its parts, Enter or Space opens the card,
   Escape closes it. Japanese inside running text is for the pointer only: a note would otherwise
   become a row of Tab stops. */
(function () {
  'use strict';
  var app = window.app, lookup = window.NIHONGO_LOOKUP, store = window.NIHONGO_STORAGE.local;
  var NEEDS = ['vocab', 'grammar', 'kanji', 'counters'];
  var USED_KEY = 'nihongo-word-lookup';
  var HIRAGANA = /[ぁ-ゖー]/, KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
  var JAPANESE_RUN = /[぀-ヿ㐀-䶿一-鿿豈-﫿々〆]+/;
  var SENTENCE_END = /[。！？!?\n]/;
  var MAX_TAIL = 10;
  var states = new WeakMap();

  function make(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function kana(text) { return lookup.toHiragana(String(text || '')); }
  function readingOf(item) { return kana(item.reading).replace(/[〜～~\s]/g, ''); }

  // --- Data ---
  function available() { return NEEDS.every(function (name) { return app.sections[name] && app.sections[name].isLoaded; }); }
  function sources() {
    return { vocab: app.sections.vocab.allItems, grammar: app.sections.grammar.allItems, kanji: app.sections.kanji.allItems,
      counters: app.sections.counters.allItems };
  }
  var loading = null;
  function ready() {
    if (available()) return Promise.resolve();
    if (!loading) {
      loading = Promise.all(NEEDS.map(function (name) { return app.ensureSectionLoaded(name, { listOnly: true }); }))
        .then(function () { loading = null; upgradeAll(); }, function (error) { loading = null; throw error; });
    }
    return loading;
  }
  function warm() { if (!available()) ready().catch(function () {}); }

  // --- Text to parts ---
  // The splitter takes one sentence at a time (MAX_TEXT); a passage is cut at its sentence ends.
  function sentences(text) {
    var list = [], start = 0;
    for (var i = 0; i < text.length; i++) {
      if (SENTENCE_END.test(text.charAt(i)) || i - start + 1 >= lookup.MAX_TEXT) { list.push(text.slice(start, i + 1)); start = i + 1; }
    }
    if (start < text.length) list.push(text.slice(start));
    return list;
  }
  // before, after: what stands in front of a text that continues a sentence, and behind one that goes on.
  function split(text, data, before, after) {
    var list = [], at = 0;
    sentences(text).forEach(function (sentence, n, all) {
      var around = { before: n ? '' : before || '', after: n < all.length - 1 ? '' : after || '' };
      lookup.segment(sentence, Object.assign(around, data)).forEach(function (token) {
        token.start = at;
        at += token.text.length;
        list.push(token);
      });
    });
    return list;
  }

  var idCache = { items: null, map: null };
  function vocabById(items) {
    if (idCache.items !== items) {
      idCache = { items: items, map: new Map() };
      items.forEach(function (item) { idCache.map.set(item.id, item); });
    }
    return idCache.map;
  }
  // A linked word without the vocabulary list: what the link file knows about it.
  function linked(entry) { return { id: entry[0], word: entry[1], reading: entry[2], meaning: entry[3], level: entry[4] }; }

  // The passage's own links alone: the linked words, the rest plain text.
  function linkedOnly(text, anchors) {
    var list = [], at = 0;
    anchors.spans.forEach(function (span) {
      var entry = anchors.entries[span[2]];
      if (!entry || span[0] < at) return;
      if (span[0] > at) list.push({ text: text.slice(at, span[0]), kind: 'text', start: at });
      list.push({ text: text.slice(span[0], span[1]), kind: 'vocab', start: span[0], anchor: true, matches: [{ item: linked(entry), reasons: [], tier: 1 }] });
      at = span[1];
    });
    if (at < text.length) list.push({ text: text.slice(at), kind: 'text', start: at });
    return list;
  }

  // The links with the data: a linked word takes the ending that inflects it (the longest that
  // does, up to the next link), and the text between the words is split like any sentence.
  function withLinks(text, anchors, data) {
    var list = [], at = 0, ids = vocabById(data.vocab);
    function between(to) {
      if (to <= at) return;
      split(text.slice(at, to), data, text.slice(0, at).split(SENTENCE_END).pop(), text.slice(to).split(SENTENCE_END)[0]).forEach(function (token) { token.start += at; list.push(token); });
      at = to;
    }
    anchors.spans.forEach(function (span, n) {
      var entry = anchors.entries[span[2]];
      if (!entry || span[0] < at) return;
      between(span[0]);
      var item = ids.get(entry[0]), end = span[1], reasons = [];
      if (item) {
        var limit = Math.min(n + 1 < anchors.spans.length ? anchors.spans[n + 1][0] : text.length, span[1] + MAX_TAIL), stop = span[1];
        while (stop < limit && HIRAGANA.test(text.charAt(stop))) stop++;
        for (; stop >= span[1]; stop--) {
          var form = text.slice(span[0], stop);
          var match = lookup.vocabularyMatches(form, data.vocab).filter(function (m) { return m.item === item && m.reasons.length; })[0];
          if (match) { end = stop; reasons = match.reasons; break; }
        }
      }
      list.push({ text: text.slice(span[0], end), kind: 'vocab', start: span[0], anchor: true,
        matches: [{ item: item || linked(entry), reasons: reasons, tier: 1 }] });
      at = end;
    });
    between(text.length);
    return list;
  }

  // --- Parts and furigana ---
  // The readings an entry gives the kanji at the end of part t: its own, without する for the noun
  // of a する verb, without る for a lone kanji that is a verb stem (見 of 見る).
  function readingsOf(token) {
    var list = [];
    if (token.kind === 'vocab' || token.kind === 'counter') (token.matches || []).forEach(function (match) {
      var reading = readingOf(match.item);
      list.push(reading);
      if (/する$/.test(reading)) list.push(reading.slice(0, -2));
      if (token.text.length === 1 && /る$/.test(reading)) list.push(reading.slice(0, -1));
    });
    if (token.reading) String(token.reading).split(' / ').forEach(function (reading) { list.push(kana(reading)); });
    return list;
  }

  // A furigana group over several parts, divided by their readings: 毎日運動 (まいにちうんどう) is
  // 毎日 (まいにち) + 運動 (うんどう). The last part takes what is left. null when a reading does
  // not fit, so nothing is guessed.
  function divide(segment, start, tokens, first, last, read) {
    var rest = segment.reading, parts = [], cursor = start;
    for (var i = first; i <= last; i++) {
      var token = tokens[i], to = Math.min(token.start + token.text.length, start + segment.text.length);
      var text = segment.text.slice(cursor - start, to - start);
      cursor = to;
      if (!text) return null;
      if (i === last) {
        if (!rest) return null;
        parts.push({ text: text, reading: rest, token: i });
        break;
      }
      var lead = kana(read[i] || ''), ahead = kana(rest), length = 0;
      readingsOf(token).some(function (reading) {
        if (reading.indexOf(lead) !== 0) return false;
        var part = reading.slice(lead.length);
        if (!part || ahead.indexOf(part) !== 0) return false;
        length = part.length;
        return true;
      });
      if (!length || length >= rest.length) return null;
      parts.push({ text: text, reading: rest.slice(0, length), token: i });
      rest = rest.slice(length);
    }
    return parts;
  }

  // segments: the sentence as rendered, [{ text, reading }] (reading: furigana over text).
  // tokens: its parts with their start. Returns the pieces to render, each in one part
  // ({ text, reading, token }), and per part how it reads as far as the furigana tell (read) and
  // whether furigana cover it (ruby). A group that cannot be divided stays whole: merged lists
  // its parts, from is where it starts.
  function plan(segments, tokens) {
    var pieces = [], read = [], ruby = [], pos = 0, at = 0;
    function end(i) { return tokens[i].start + tokens[i].text.length; }
    function push(piece) {
      pieces.push(piece);
      if (read[piece.token] !== null) read[piece.token] = (read[piece.token] || '') + (piece.reading || piece.text);
      if (piece.reading) ruby[piece.token] = true;
    }
    segments.forEach(function (segment) {
      var start = pos, stop = pos + segment.text.length;
      pos = stop;
      if (!segment.text || !tokens.length) return;
      while (at < tokens.length - 1 && end(at) <= start) at++;
      var first = at, last = at;
      while (last < tokens.length - 1 && end(last) < stop) last++;
      if (!segment.reading) {
        for (var i = first; i <= last; i++) {
          var from = Math.max(start, tokens[i].start), to = Math.min(stop, end(i));
          if (to > from) push({ text: segment.text.slice(from - start, to - start), token: i });
        }
        return;
      }
      if (first === last) { push({ text: segment.text, reading: segment.reading, token: first }); return; }
      var parts = divide(segment, start, tokens, first, last, read);
      if (parts) { parts.forEach(push); return; }
      var merged = [];
      for (var k = first; k <= last; k++) { merged.push(k); read[k] = null; }
      pieces.push({ text: segment.text, reading: segment.reading, token: first, merged: merged, from: start });
    });
    return { pieces: pieces, read: read, ruby: ruby };
  }

  // Does the entry read the way the furigana read the part? 1 yes, -1 no, 0 cannot tell (する and
  // 来る change their stem). An inflected form keeps all but the last two kana of its reading.
  function fits(match, surface) {
    var reading = readingOf(match.item), shown = kana(surface);
    // Tiers 2 and 4 are inflected forms, also the bare stem (汚れ of 汚れる), which names no reason.
    if (!match.reasons.length && match.tier !== 2 && match.tier !== 4) {
      return shown === reading || (match.stem && reading.indexOf(shown) === 0) ? 1 : -1;
    }
    var common = 0;
    while (common < reading.length && common < shown.length && reading.charAt(common) === shown.charAt(common)) common++;
    if (reading.length <= 2) {
      if (common) return 1;
      var kinds = lookup.kindsOf(match.item);
      return kinds.vs || kinds.vk ? 0 : -1;
    }
    return common >= reading.length - 2 ? 1 : -1;
  }
  // Furigana decide between entries of one spelling: an entry that reads as written stands, and
  // those that read otherwise are dropped (降りそう read ふ is 降る, not also 降りる). When none of the
  // splitter's entries fits, one it left out as less likely may.
  function prefer(tokens, planned, vocab) {
    tokens.forEach(function (token, i) {
      var surface = planned.read[i];
      if (token.kind !== 'vocab' || token.anchor || !planned.ruby[i] || !surface || KANJI.test(surface)) return;
      var marks = token.matches.map(function (match) { return fits(match, surface); });
      function marked(value) { return token.matches.filter(function (match, n) { return marks[n] === value; }); }
      if (marks.indexOf(1) !== -1) { token.matches = marked(1).concat(marked(0)); return; }
      if (marks[0] !== -1) return;
      var other = lookup.vocabularyMatches(token.text, vocab).filter(function (match) { return fits(match, surface) === 1; })[0];
      if (other) token.matches = [other].concat(marked(0));
    });
  }

  // --- Sentence element ---
  // The sentence as it stands: its text and the furigana groups, whatever spans wrap them.
  function readSegments(el) {
    var list = [];
    (function walk(node) {
      Array.prototype.forEach.call(node.childNodes, function (child) {
        if (child.nodeType === 3) { if (child.nodeValue) list.push({ text: child.nodeValue }); return; }
        if (child.nodeType !== 1) return;
        if (child.tagName !== 'RUBY') { walk(child); return; }
        var base = '', reading = '';
        Array.prototype.forEach.call(child.childNodes, function (part) {
          if (part.nodeType === 1 && part.tagName === 'RT') reading += part.textContent;
          else if (!(part.nodeType === 1 && part.tagName === 'RP')) base += part.textContent;
        });
        list.push({ text: base, reading: reading });
      });
    })(el);
    return list;
  }

  function build(el, state) {
    var fragment = document.createDocumentFragment(), span = null, open = -1, first = true;
    state.pieces.forEach(function (piece) {
      var token = state.tokens[piece.token], node;
      if (piece.reading) {
        node = make('ruby');
        node.appendChild(document.createTextNode(piece.text));
        node.appendChild(make('rt', '', piece.reading));
      } else node = document.createTextNode(piece.text);
      if (token.kind === 'text' && !piece.merged) { fragment.appendChild(node); open = -1; return; }
      if (piece.merged || piece.token !== open) {
        span = fragment.appendChild(make('span', 'vocab-token'));
        span.dataset.token = String(piece.token);
        if (piece.merged) { span.dataset.merged = piece.merged.join(','); span.dataset.from = String(piece.from); }
        span.setAttribute('role', 'button');
        span.setAttribute('aria-expanded', 'false');
        span.tabIndex = first && !state.opts.inline ? 0 : -1;
        first = false;
        open = piece.merged ? -1 : piece.token;
      }
      span.appendChild(node);
    });
    el.textContent = '';
    el.appendChild(fragment);
    // The sentence was the Tab stop while it had no parts.
    el.removeAttribute('tabindex');
    // Nothing to look up (a lone kana in running text): no pointer cursor.
    el.classList.toggle('jp-none', first && state.level === 'full');
  }

  // Grammar points by the patterns they name (～たら, ～ようにする; ～ている for 〜ている / 〜てる), the
  // lowest level first.
  var patternCache = { items: null, map: null };
  function patternNamed(text, grammar) {
    if (patternCache.items !== grammar) {
      var map = Object.create(null), order = { N5: 0, N4: 1, N3: 2, N2: 3, N1: 4 };
      (grammar || []).forEach(function (point) {
        var rank = order[String(point.level || '').split('/')[0]];
        String(point.pattern || '').replace(/[（(][^）)]*[）)]/g, ' ').replace(/[〜～~]/g, '').split(/\s*[;,/、・]\s*/).forEach(function (part) {
          part = part.trim();
          if (part && (!map[part] || rank < map[part].rank)) map[part] = { item: point, rank: rank === undefined ? 9 : rank };
        });
      });
      patternCache = { items: grammar, map: map };
    }
    return patternCache.map[text] ? patternCache.map[text].item : null;
  }

  function tokensOf(text, opts, data) {
    if (opts.anchors) return withLinks(text, opts.anchors, data);
    if (!opts.inline) return split(text, data, '');
    // Japanese named in running text: a particle or pattern on its own (を, たら, ようにする) is its
    // grammar point. A fragment the dictionary does not know (a stem, an ending) is left as text:
    // a card that only says so would be noise there.
    var point = lookup.functionWord(text, data.grammar) || patternNamed(text, data.grammar);
    if (point) return [{ text: text, kind: 'grammar', item: point, start: 0 }];
    return split(text, data, '').map(function (token) {
      return token.kind === 'unknown' || token.kind === 'name' ? { text: token.text, kind: 'text', start: token.start } : token;
    });
  }
  // The grammar a sentence uses beyond its particles (～ようにする, ～なければならない): each part a
  // pattern covers carries it (patterns), so its card can name the pattern and lead to it.
  function patterns(text, tokens, grammar) {
    var from = 0, at = 0;
    sentences(text).forEach(function (sentence) {
      var to = from + sentence.length, own = [];
      while (at < tokens.length && tokens[at].start < to) own.push(tokens[at++]);
      // Parts end at sentence ends; one that does not (a linked word across a line break) is left out.
      if (own.length && own[0].start === from && own[own.length - 1].start + own[own.length - 1].text.length === to) {
        lookup.grammarIn(sentence, own, grammar).forEach(function (found) {
          own.forEach(function (token) {
            var start = token.start - from, end = start + token.text.length;
            if (token.kind === 'text' || end <= found.start || start >= found.end) return;
            // A pattern inside one word is its inflection, which the card names already (読んでいる ← ～ている).
            if (start <= found.start && found.end <= end) return;
            if (token.kind === 'grammar' && token.item === found.item) return;
            (token.patterns = token.patterns || []).push(found.item);
          });
        });
      }
      from = to;
    });
  }

  // A furigana group the parts could not share (元気 げんき over 元 + 気になった) that is itself a
  // word read as written: the splitter cut through that word. It stands, and the text of the parts
  // around it is split again (元気 + に + なった). true when a group was repaired.
  function repair(text, tokens, planned, data) {
    return planned.pieces.some(function (piece) {
      if (!piece.merged || piece.merged.some(function (i) { return tokens[i].anchor; })) return false;
      var shown = kana(piece.reading);
      var words = lookup.vocabularyMatches(piece.text, data.vocab, { rawOnly: true }).filter(function (match) {
        return match.tier === 1 && readingOf(match.item) === shown;
      });
      if (!words.length) return false;
      var first = tokens[piece.merged[0]], last = tokens[piece.merged[piece.merged.length - 1]];
      var from = piece.from, to = from + piece.text.length, end = last.start + last.text.length, list = [];
      split(text.slice(first.start, from), data, text.charAt(first.start - 1)).forEach(function (token) { token.start += first.start; list.push(token); });
      list.push({ text: piece.text, kind: 'vocab', start: from, matches: words.slice(0, 3) });
      split(text.slice(to, end), data, text.charAt(to - 1)).forEach(function (token) { token.start += to; list.push(token); });
      Array.prototype.splice.apply(tokens, [piece.merged[0], piece.merged.length].concat(list));
      return true;
    });
  }

  // A sentence's parts and the pieces to render them, from its segments and the data alone.
  function parts(segments, opts, data) {
    var text = segments.map(function (segment) { return segment.text; }).join('');
    var tokens = tokensOf(text, opts || {}, data);
    var planned = plan(segments, tokens);
    for (var round = 0; round < 6 && repair(text, tokens, planned, data); round++) planned = plan(segments, tokens);
    prefer(tokens, planned, data.vocab);
    if (!(opts && opts.inline)) patterns(text, tokens, data.grammar);
    return { tokens: tokens, pieces: planned.pieces };
  }

  // Rebuilds a sentence with all its parts. The focus stays on the word it was on.
  function tokenize(el) {
    var state = states.get(el);
    if (!state || state.level === 'full' || !available()) return;
    if (current && current.el === el) return;
    var active = document.activeElement, focused = active && el.contains(active) ? active : null, offset = -1;
    if (focused && focused !== el && focused.dataset.token && state.tokens) offset = state.tokens[Number(focused.dataset.token)].start;
    var made = parts(readSegments(el), state.opts, sources()), tokens = made.tokens;
    state.tokens = tokens;
    state.pieces = made.pieces;
    state.level = 'full';
    build(el, state);
    if (!focused) return;
    var spans = Array.prototype.slice.call(el.querySelectorAll('.vocab-token'));
    var target = offset < 0 ? spans[0] : spans.filter(function (span) {
      var token = tokens[Number(span.dataset.token)];
      return token.start <= offset && offset < token.start + token.text.length;
    })[0] || spans[0];
    if (!target) return;
    spans.forEach(function (span) { if (span.tabIndex === 0) span.tabIndex = -1; });
    target.tabIndex = 0;
    target.focus({ preventScroll: true });
  }

  // Sentences are rebuilt a few at a time, between frames: opening a long passage stays instant.
  var queue = [], timer = null;
  function enqueue(el) {
    if (queue.indexOf(el) === -1) queue.push(el);
    if (!timer) timer = setTimeout(work, 0);
  }
  function work() {
    timer = null;
    var started = Date.now();
    while (queue.length && Date.now() - started < 12) {
      var el = queue.shift();
      if (el.isConnected) tokenize(el);
    }
    if (queue.length) timer = setTimeout(work, 0);
  }
  function flush() {
    clearTimeout(timer);
    timer = null;
    while (queue.length) tokenize(queue.shift());
  }
  function upgradeAll() {
    Array.prototype.forEach.call(document.querySelectorAll('.jp-tap'), function (el) {
      var state = states.get(el);
      if (state && state.level !== 'full') enqueue(el);
    });
  }

  // opts.anchors: { spans, entries } of comprehension-links.js for this text. opts.after(el): the
  // element the card goes below (default: the sentence). opts.onLookup(): a card was opened.
  // opts.open(name, predicate): opens the full entry (default: workspace.openRelated).
  // opts.inline: Japanese inside running text.
  function prepare(el, opts) {
    sweep();
    if (!el || !lookup || !JAPANESE_RUN.test(el.textContent)) return el;
    var state = { opts: opts || {}, level: 'plain', tokens: null, pieces: null };
    states.set(el, state);
    el.classList.add('jp-tap');
    if (state.opts.anchors) {
      var segments = readSegments(el);
      state.tokens = linkedOnly(segments.map(function (segment) { return segment.text; }).join(''), state.opts.anchors);
      state.pieces = plan(segments, state.tokens).pieces;
      state.level = 'links';
      build(el, state);
    } else if (!state.opts.inline) el.tabIndex = 0;
    if (available()) enqueue(el);
    return el;
  }

  // The Japanese inside running text: each run becomes a sentence of its own. Headings, links,
  // buttons and text already marked as Japanese are left alone.
  var SKIP = '.jp-tap, [lang="ja"], ruby, button, a, h1, h2, h3, h4, h5, h6, .gl-example-romaji, .vocab-lookup, .tap-hint';
  function inline(root) {
    sweep();
    if (!root || !lookup) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [], node;
    while ((node = walker.nextNode())) {
      if (JAPANESE_RUN.test(node.nodeValue) && node.parentElement && !node.parentElement.closest(SKIP)) nodes.push(node);
    }
    nodes.forEach(function (text) {
      var fragment = document.createDocumentFragment(), rest = text.nodeValue, found;
      while ((found = JAPANESE_RUN.exec(rest))) {
        if (found.index) fragment.appendChild(document.createTextNode(rest.slice(0, found.index)));
        var run = fragment.appendChild(make('span', 'jp-inline', found[0]));
        run.lang = 'ja';
        prepare(run, { inline: true });
        rest = rest.slice(found.index + found[0].length);
      }
      if (rest) fragment.appendChild(document.createTextNode(rest));
      text.parentNode.replaceChild(fragment, text);
    });
  }

  // --- The card ---
  var panel = null, current = null;

  function levelBadge(level) {
    level = String(level || '');
    return level ? make('span', 'detail-jlpt-badge ' + level.split('/')[0], level) : null;
  }
  function numberLabel(token) {
    var locale = window.NIHONGO_I18N && window.NIHONGO_I18N.locale;
    return tr('Zahl {value}', { value: token.value.toLocaleString(locale || undefined) });
  }

  // What a part can be, most likely first: [{ name, item, word, reading, level, meaning, form, note, action }].
  function views(token) {
    function word(match) {
      var item = match.item, view = { name: 'vocab', item: item, word: item.word, reading: item.reading !== item.word ? item.reading : '',
        level: item.level, meaning: item.meaning, action: tr('Vokabelkarte öffnen →') };
      if (match.reasons.length) view.form = { text: token.text, reasons: match.reasons };
      else if (match.spelling) view.note = tr('Schreibvariante') + ': ' + match.spelling;
      return view;
    }
    if (token.kind === 'grammar') return [{ name: 'grammar', item: token.item, word: token.item.pattern, level: token.item.level,
      meaning: token.item.meaning, action: tr('Grammatikpunkt öffnen →') }];
    if (token.kind === 'kanji') {
      var readings = (token.item.on || []).concat(token.item.kun || []).slice(0, 4).map(function (r) { return r.kana; });
      return [{ name: 'kanji', item: token.item, word: token.item.kanji, reading: readings.join('、'), level: token.item.jlpt,
        meaning: (token.item.meanings || []).slice(0, 3).join(', '), action: tr('Kanji öffnen →') }];
    }
    if (token.kind === 'number') return [{ word: token.text, reading: token.reading, meaning: numberLabel(token) }];
    if (token.kind === 'unknown' || token.kind === 'name') return [{ word: token.text, unknown: true,
      meaning: token.kind === 'name' ? tr('Wahrscheinlich ein Name') : tr('Nicht im Wörterbuch') }];
    var list = (token.matches || []).map(word);
    if (token.kind === 'counter') list.push({ name: 'counters', item: token.item, word: token.text, reading: token.reading, level: token.item.level,
      meaning: token.item.meaning, note: tr('Zahl mit Zählwort {counter}', { counter: token.item.kanji }), action: tr('Zählwort öffnen →') });
    return list;
  }

  function openEntry(state, view, button) {
    var open = state.opts.open || function (name, predicate) { return app.workspace.openRelated(name, predicate); };
    var item = view.item;
    button.disabled = true;
    button.textContent = tr('Wird geöffnet …');
    // A linked word is known by its id before the vocabulary list is loaded.
    function done() { if (button.isConnected) { button.disabled = false; button.textContent = view.action; } }
    Promise.resolve(open(view.name, view.name === 'vocab' ? function (candidate) { return candidate.id === item.id; } : function (candidate) { return candidate === item; }))
      .then(done, done);
  }

  function fill(state, token, list, shown) {
    var view = list[shown];
    panel.textContent = '';
    var head = panel.appendChild(make('div', 'vocab-lookup-head'));
    head.appendChild(make('span', 'vocab-lookup-word', view.word)).lang = 'ja';
    if (view.reading) head.appendChild(make('span', 'vocab-lookup-reading', view.reading)).lang = 'ja';
    var badge = levelBadge(view.level);
    if (badge) head.appendChild(badge);
    var shut = head.appendChild(make('button', 'vocab-lookup-close', '×'));
    shut.type = 'button';
    shut.setAttribute('aria-label', tr('Nachschlagen schließen'));
    shut.addEventListener('click', function () { close(true); });
    panel.appendChild(make('p', 'vocab-lookup-meaning', view.meaning)).setAttribute('role', 'status');
    if (view.form) {
      var form = panel.appendChild(make('p', 'vocab-lookup-note'));
      form.appendChild(make('span', '', view.form.text)).lang = 'ja';
      var reasons = lookup.describe(view.form.reasons);
      if (reasons) form.appendChild(document.createTextNode(' ← ' + reasons));
    }
    if (view.note) panel.appendChild(make('p', 'vocab-lookup-note', view.note));
    if (view.unknown) {
      var extra = panel.appendChild(make('p', 'vocab-lookup-note'));
      var cards = available() ? Array.from(new Set(token.text.split(''))).map(function (ch) {
        return app.sections.kanji.allItems.filter(function (k) { return k.kanji === ch; })[0];
      }).filter(Boolean) : [];
      if (cards.length) {
        var chips = extra.appendChild(make('span', 'gs-kanji-links'));
        cards.forEach(function (k) {
          var chip = chips.appendChild(make('button', 'gs-kanji-link', k.kanji));
          chip.type = 'button';
          chip.lang = 'ja';
          chip.title = k.kanji + ' – ' + (k.meanings || []).slice(0, 2).join(', ');
          chip.addEventListener('click', function () { openEntry(state, { name: 'kanji', item: k, action: k.kanji }, chip); });
        });
      }
      if (app.globalSearch) extra.appendChild(app.globalSearch.dictionaryLinks(token.text, 'lookup'));
    }
    // The pattern the part belongs to (よう in ～ようにする), with the way to its grammar point.
    (token.patterns || []).forEach(function (point) {
      var line = panel.appendChild(make('p', 'vocab-lookup-note vocab-lookup-pattern', tr('Grammatik') + ': '));
      var link = line.appendChild(make('button', 'vocab-lookup-other', point.pattern));
      link.type = 'button';
      link.lang = 'ja';
      link.addEventListener('click', function () { openEntry(state, { name: 'grammar', item: point, action: point.pattern }, link); });
      line.appendChild(document.createTextNode(' ' + point.meaning));
    });
    // Other words the part may be (降りそう: 降りる or 降る): one line, each a way to switch.
    if (list.length > 1) {
      var others = panel.appendChild(make('p', 'vocab-lookup-note vocab-lookup-others', tr('Auch möglich:') + ' '));
      list.forEach(function (other, n) {
        if (n === shown) return;
        var pick = others.appendChild(make('button', 'vocab-lookup-other'));
        pick.type = 'button';
        pick.appendChild(make('span', '', other.word)).lang = 'ja';
        if (other.reading) pick.appendChild(make('span', 'vocab-lookup-other-reading', ' ' + other.reading)).lang = 'ja';
        pick.addEventListener('click', function () { fill(state, token, list, n); panel.querySelector('.vocab-lookup-others button').focus(); });
      });
    }
    if (view.action) {
      var open = panel.appendChild(make('div', 'vocab-lookup-actions')).appendChild(make('button', '', view.action));
      open.type = 'button';
      open.addEventListener('click', function () { openEntry(state, view, open); });
    }
  }

  // Below the sentence; for Japanese inside running text below its paragraph, list item or table.
  function place(el, state) {
    if (state.opts.after) { state.opts.after(el).after(panel); return; }
    if (!state.opts.inline) { el.after(panel); return; }
    var table = el.closest('table');
    if (table) { (table.closest('.lesson-table-region') || table).after(panel); return; }
    var item = el.closest('li');
    if (item) { item.appendChild(panel); return; }
    (el.closest('p, div, dd, blockquote') || el).after(panel);
  }

  function newPanel(el, state) {
    panel = make('div', 'vocab-lookup');
    panel.id = 'vocab-lookup';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', tr('Wort nachschlagen'));
    place(el, state);
  }

  function close(refocus) {
    if (!panel) return;
    var was = current;
    panel.remove();
    panel = null;
    current = null;
    if (!was) return;
    was.spans.forEach(function (span) {
      span.classList.remove('active');
      span.setAttribute('aria-expanded', 'false');
      span.removeAttribute('aria-controls');
    });
    if (refocus && was.origin && was.origin.isConnected) was.origin.focus();
    var state = states.get(was.el);
    if (state && state.level !== 'full' && available()) enqueue(was.el);
  }

  // A card whose sentence is gone (the view below it was rendered anew) goes with it.
  function sweep() { if (panel && current && !current.el.isConnected) close(false); }

  function spansOf(el, index) {
    return Array.prototype.filter.call(el.querySelectorAll('.vocab-token'), function (span) {
      return span.dataset.merged ? span.dataset.merged.split(',').indexOf(String(index)) !== -1 : Number(span.dataset.token) === index;
    });
  }

  // The part a tap means: in a furigana group that could not be divided, the one under the pointer.
  function indexOf(span, state, x) {
    if (!span.dataset.merged) return Number(span.dataset.token);
    var list = span.dataset.merged.split(',').map(Number), rect = span.getBoundingClientRect();
    if (typeof x !== 'number' || !rect.width) return list[0];
    var from = Number(span.dataset.from), length = span.textContent.length - span.querySelector('rt').textContent.length;
    var offset = from + Math.min(length - 1, Math.max(0, Math.floor((x - rect.left) / rect.width * length)));
    return list.filter(function (i) { return state.tokens[i].start <= offset && offset < state.tokens[i].start + state.tokens[i].text.length; })[0] || list[0];
  }

  function show(el, index, origin) {
    var state = states.get(el), token = state.tokens[index];
    if (current && current.el === el && current.index === index) { close(false); return; }
    close(false);
    var list = views(token);
    if (!list.length) return;
    newPanel(el, state);
    fill(state, token, list, 0);
    var spans = spansOf(el, index);
    spans.forEach(function (span) {
      span.classList.add('active');
      span.setAttribute('aria-expanded', 'true');
      span.setAttribute('aria-controls', panel.id);
    });
    current = { el: el, index: index, spans: spans, origin: origin || spans[0] };
    // A card that opens below the edge of the screen (or of its dialog) comes into view.
    if (panel.scrollIntoView) panel.scrollIntoView({ block: 'nearest' });
    used();
    if (state.opts.onLookup) state.opts.onLookup(token);
    warm();
  }

  // A message in place of the card: the data is loading, or did not load.
  function message(el, text, retry) {
    var state = states.get(el);
    close(false);
    newPanel(el, state);
    panel.appendChild(make('p', 'vocab-lookup-meaning', text)).setAttribute('role', 'status');
    if (retry) {
      var again = panel.appendChild(make('div', 'vocab-lookup-actions')).appendChild(make('button', '', tr('Erneut versuchen')));
      again.type = 'button';
      again.addEventListener('click', retry);
    }
    current = { el: el, index: -1, spans: [], origin: null };
  }

  // A tap or key on a sentence that has not all its parts yet. point: where the tap was, relative
  // to the sentence then ({ x, y, rect }); keyboard: the focus goes to the first part.
  function activate(el, point, keyboard) {
    function finish() {
      if (current && current.el === el && current.index === -1) close(false);
      var at = queue.indexOf(el);
      if (at !== -1) queue.splice(at, 1);
      tokenize(el);
      var state = states.get(el);
      if (!state || state.level !== 'full') return;
      if (point && document.elementFromPoint) {
        var rect = el.getBoundingClientRect(), x = point.x - point.rect.left + rect.left;
        var hit = document.elementFromPoint(x, point.y - point.rect.top + rect.top);
        var span = hit && hit.closest ? hit.closest('.vocab-token') : null;
        if (span && el.contains(span)) show(el, indexOf(span, state, x), span);
      } else if (keyboard) {
        var first = el.querySelector('.vocab-token');
        if (first) first.focus();
      }
    }
    if (available()) { finish(); return; }
    message(el, tr('Wörterbuch wird geladen …'));
    ready().then(finish, function () {
      if (!el.isConnected) return;
      message(el, tr('Das Wörterbuch konnte nicht geladen werden.'), function () { activate(el, point, keyboard); });
    });
  }

  // --- First use ---
  // One line says that words can be tapped, until one has been.
  function known() { return store.getJSON(USED_KEY, false, function (value) { return value === true; }); }
  function used() {
    if (known()) return;
    store.setJSON(USED_KEY, true);
    Array.prototype.forEach.call(document.querySelectorAll('.tap-hint'), function (node) { node.remove(); });
  }
  function hint() {
    return known() ? null : make('p', 'tap-hint', tr('Tippe auf ein japanisches Wort, um es nachzuschlagen.'));
  }

  // --- Pointer and keyboard ---
  function sentenceOf(target) {
    var el = target && target.closest ? target.closest('.jp-tap') : null;
    return el && states.get(el) ? el : null;
  }
  document.addEventListener('click', function (event) {
    var el = sentenceOf(event.target);
    if (!el) return;
    // Marking text to copy it is not a lookup.
    var selection = window.getSelection ? window.getSelection() : null;
    if (selection && !selection.isCollapsed && el.contains(selection.anchorNode)) return;
    var state = states.get(el), span = event.target.closest('.vocab-token');
    if (span && el.contains(span)) { show(el, indexOf(span, state, event.clientX), span); return; }
    if (state.level === 'full') return;
    activate(el, { x: event.clientX, y: event.clientY, rect: el.getBoundingClientRect() }, false);
  });
  document.addEventListener('pointerover', function (event) { if (sentenceOf(event.target)) warm(); }, { passive: true });
  document.addEventListener('focusin', function (event) { if (sentenceOf(event.target)) warm(); });

  // The card belongs to the view it is in: a dialog opened over that view keeps Escape for itself.
  function covered() {
    var search = document.getElementById('search-overlay'), help = document.getElementById('help-overlay');
    return (help && !help.classList.contains('hidden')) || (search && !search.classList.contains('hidden') && !search.contains(panel));
  }
  document.addEventListener('keydown', function (event) {
    if (event.isComposing || event.keyCode === 229 || event.ctrlKey || event.altKey || event.metaKey) return;
    function take() { event.preventDefault(); event.stopPropagation(); }
    if (event.key === 'Escape') {
      if (!panel || !panel.isConnected || covered()) return;
      take();
      close(true);
      return;
    }
    var el = sentenceOf(event.target);
    if (!el) return;
    var span = event.target.closest('.vocab-token'), enter = event.key === 'Enter' || event.key === ' ';
    if (!span) {
      if (event.target === el && enter) { take(); activate(el, null, true); }
      return;
    }
    if (enter) { take(); show(el, Number(span.dataset.token), span); return; }
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    take();
    var all = Array.prototype.slice.call(el.querySelectorAll('.vocab-token'));
    var next = all[all.indexOf(span) + (event.key === 'ArrowRight' ? 1 : -1)];
    if (!next) return;
    span.tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  }, true);

  window.SentenceLookup = { prepare: prepare, inline: inline, hint: hint, ready: ready, available: available, flush: flush,
    close: function () { close(false); }, parts: parts, plan: plan, sentences: sentences };
})();
