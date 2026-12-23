// === Section Config Objects ===
// Each config defines section-specific behavior for the generic Section class.

var SECTION_CONFIGS = {};

function normalizeOnomatopoeia(word) {
  return word.normalize('NFKC').replace(/[ァ-ヶ]/g, function (c) {
    return String.fromCharCode(c.charCodeAt(0) - 96);
  });
}

// === Shared Constants & Helpers ===

var LEVEL_ORDER = { 'N5': 0, 'N4': 1, 'N3': 2, 'N2': 3, 'N1': 4 };

// Lazy-built lookup indexes for O(1) access (built once on first use)
var _kanjiByChar = null;
var _radicalSet = null;
var _kanjiByRadical = null;

function getAppConstants() {
  return window.NIHONGO_CONSTANTS || {
    VOCAB_TYPES: ['Nomen', 'Verb', 'Adjektiv', 'Adverb', 'Ausdruck', 'Partikel', 'Yojijukugo', 'Redewendung', 'Sprichwort'],
    COUNTER_CATEGORIES: ['Menschen', 'Objekte', 'Tiere', 'Zeit', 'Essen & Trinken', 'Gebäude & Räume', 'Transport', 'Sprache & Schrift', 'Gruppen & Mengen', 'Ereignisse', 'Natur', 'Medizin', 'Reihenfolge', 'Maße & Einheiten'],
    CANONICAL_RADICAL_COUNT: 214
  };
}

function getKanjiByChar() {
  if (!_kanjiByChar) {
    _kanjiByChar = {};
    var items = window.app && window.app.sections.kanji ? window.app.sections.kanji.allItems : [];
    for (var i = 0; i < items.length; i++) _kanjiByChar[items[i].kanji] = items[i];
  }
  return _kanjiByChar;
}

function getRadicalSet() {
  if (!_radicalSet) {
    _radicalSet = {};
    var items = window.app && window.app.sections.radicals ? window.app.sections.radicals.allItems : [];
    for (var i = 0; i < items.length; i++) _radicalSet[items[i].radical] = true;
  }
  return _radicalSet;
}

function getKanjiByRadical() {
  if (!_kanjiByRadical) {
    _kanjiByRadical = {};
    var items = window.app && window.app.sections.kanji ? window.app.sections.kanji.allItems : [];
    for (var i = 0; i < items.length; i++) {
      var k = items[i];
      var primary = window.getPrimaryKanjiRadical ? window.getPrimaryKanjiRadical(k) : null;
      if (!primary) continue;
      if (!_kanjiByRadical[primary.radical]) _kanjiByRadical[primary.radical] = [];
      _kanjiByRadical[primary.radical].push(k);
    }
  }
  return _kanjiByRadical;
}

window.resetSectionLookups = function () {
  _kanjiByChar = null;
  _radicalSet = null;
  _kanjiByRadical = null;
};

// === Bookmark Utilities ===

function getBookmarks(sectionName) {
  var bookmarks = window.NIHONGO_STORAGE.local.getJSON('nihongo-bookmarks-' + sectionName, [], Array.isArray);
  return bookmarks.filter(function (id) { return typeof id === 'string' && id.length > 0; }).map(function (id) {
    return sectionName === 'vocab' && window.resolveVocabularyId ? window.resolveVocabularyId(id) : id;
  }).filter(function (id, index, all) { return all.indexOf(id) === index; });
}

// Bookmarks from a backup file (start.js) are added to those stored; none is removed. Open lists
// and cards follow through the same event as a single bookmark. Returns how many were added.
function addBookmarks(sectionName, ids) {
  var stored = getBookmarks(sectionName), added = [];
  (Array.isArray(ids) ? ids : []).forEach(function (id) {
    if (typeof id !== 'string' || !id) return;
    if (sectionName === 'vocab' && window.resolveVocabularyId) id = window.resolveVocabularyId(id);
    if (stored.indexOf(id) === -1 && added.indexOf(id) === -1) added.push(id);
  });
  if (!added.length) return 0;
  window.NIHONGO_STORAGE.local.setJSON('nihongo-bookmarks-' + sectionName, stored.concat(added));
  added.forEach(function (id) {
    document.dispatchEvent(new CustomEvent('bookmarkchange', { detail: { section: sectionName, id: id, starred: true } }));
  });
  return added.length;
}

function isBookmarked(sectionName, itemId) {
  if (sectionName === 'vocab' && window.resolveVocabularyId) itemId = window.resolveVocabularyId(itemId);
  return getBookmarks(sectionName).indexOf(itemId) !== -1;
}

function toggleBookmark(sectionName, itemId) {
  if (sectionName === 'vocab' && window.resolveVocabularyId) itemId = window.resolveVocabularyId(itemId);
  var bk = getBookmarks(sectionName);
  var idx = bk.indexOf(itemId);
  if (idx === -1) bk.push(itemId);
  else bk.splice(idx, 1);
  window.NIHONGO_STORAGE.local.setJSON('nihongo-bookmarks-' + sectionName, bk);
  document.dispatchEvent(new CustomEvent('bookmarkchange', { detail: { section: sectionName, id: itemId, starred: idx === -1 } }));
  return idx === -1;
}

function getItemId(item, fallback) {
  if (item && item.id) return item.id;
  return fallback;
}

// --- Search matching, shared by the tab searches and the global search (global-search.js) ---
// Latin queries match at the start of a word: "eat" finds "to eat" and "eating", not "death"
// or "meat". Japanese queries match anywhere. A query of several words matches when the whole
// phrase does or, failing that, every word does (matchTerms).

function normalizeSearchText(text) {
  return String(text || '').trim().toLowerCase();
}

// The query as typed, made comparable: full-width Latin letters and digits become ASCII,
// half-width katakana full-width, a hyphen between Latin letters a space ("te-form" = "te form").
// ～ and full-width brackets stay: grammar patterns are written with them.
function normalizeQuery(text) {
  return String(text || '')
    .replace(/[０-９Ａ-Ｚａ-ｚ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); })
    .replace(/[｡-ﾟ]+/g, function (run) { return run.normalize('NFKC'); })
    .replace(/　/g, ' ')
    .trim().toLowerCase()
    .replace(/([a-zà-ɏ])-(?=[a-zà-ɏ])/g, '$1 ')
    .replace(/\s+/g, ' ');
}

var SEARCH_JAPANESE = /[぀-ヿ㐀-䶿一-鿿豈-﫿々〆ー]/;
var SEARCH_WORD_CHAR = /[a-z0-9À-ɏ]/;
var _latinQueries = new Map();
function isLatinQuery(query) {
  var latin = _latinQueries.get(query);
  if (latin === undefined) {
    latin = /[a-z]/.test(query) && !SEARCH_JAPANESE.test(query);
    if (_latinQueries.size > 200) _latinQueries.clear();
    _latinQueries.set(query, latin);
  }
  return latin;
}

// While matchTerms tests the words of a query, a word of one or two letters ("te" in
// "te form") must be a whole word, or it would start half the texts.
var _wholeWord = false;

// Position of query in value (both lower case), or -1. Latin queries only at a word start; in
// German content a query of five or more letters also inside a word (Bahnhof in Hauptbahnhof).
function findText(value, query) {
  if (!query) return -1;
  if (!isLatinQuery(query)) return value.indexOf(query);
  if (query.indexOf(' ') !== -1) value = value.replace(/-/g, ' ');
  var whole = _wholeWord && query.length <= 2;
  var infix = -1;
  for (var at = value.indexOf(query); at !== -1; at = value.indexOf(query, at + 1)) {
    if (whole && SEARCH_WORD_CHAR.test(value.charAt(at + query.length))) continue;
    if (at === 0 || !SEARCH_WORD_CHAR.test(value.charAt(at - 1))) return at;
    if (infix === -1) infix = at;
  }
  return infix !== -1 && !whole && query.length >= 5 && germanContent() ? infix : -1;
}

function germanContent() {
  return !!(window.NIHONGO_I18N && window.NIHONGO_I18N.lang === 'de');
}

function containsText(text, query) {
  return findText(String(text || '').toLowerCase(), query) !== -1;
}

function toHiraganaText(text) {
  return text.replace(/[ァ-ヶ]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0x60); });
}
var _hiraganaQuery = { query: null, value: null };

function getTextMatchRank(text, query) {
  var value = normalizeSearchText(text);
  if (!value || !query) return null;
  if (isLatinQuery(query) && query.indexOf(' ') !== -1) value = value.replace(/-/g, ' ');
  if (value === query) return 3;
  var at = findText(value, query);
  if (at === 0) return 2;
  if (at > 0) return 1;
  // Kana in either script, one step lower: すまほ finds スマホ.
  if (/[ァ-ヶ]/.test(value) || /[ァ-ヶ]/.test(query)) {
    if (_hiraganaQuery.query !== query) _hiraganaQuery = { query: query, value: toHiraganaText(query) };
    var q = _hiraganaQuery.value, v = toHiraganaText(value);
    if (v === q) return 2;
    if (v.indexOf(q) !== -1 && /[ぁ-ゖ]/.test(q)) return 1;
  }
  return null;
}

// A vocabulary card's other spellings from JMdict (spellings shown on the card, searchSpellings
// only searched; scripts/build-vocabulary-spellings.cjs) match only when typed in full, so 呑 alone
// does not list every card with a rare spelling in 呑.
function vocabSpellingMatch(v, query) {
  return !!query && ((v.spellings && v.spellings.indexOf(query) !== -1) || (v.searchSpellings && v.searchSpellings.indexOf(query) !== -1));
}

// Romaji in one spelling: Kunrei and Hepburn (si/shi, tu/tsu, syo/sho), m or n before b/m/p,
// apostrophes, and every way of writing a long vowel (ō, ô, ou, oo) as a macron. Cached: the
// same texts are compared on every keystroke.
var _romajiCache = new Map();
function canonRomaji(text) {
  text = String(text || '');
  var cached = _romajiCache.get(text);
  if (cached !== undefined) return cached;
  var value = text.trim().toLowerCase().normalize('NFC')
    .replace(/[\u00e2à]/g, 'ā').replace(/[îì]/g, 'ī').replace(/[ûù]/g, 'ū').replace(/[êè]/g, 'ē').replace(/[ôò]/g, 'ō')
    .replace(/['’.]/g, '')
    .replace(/m(?=[bmp])/g, 'n')
    .replace(/sy(?=[aueo])/g, 'sh').replace(/ty(?=[aueo])/g, 'ch').replace(/[zj]y(?=[aueo])/g, 'j')
    .replace(/si/g, 'shi').replace(/ti/g, 'chi').replace(/tu/g, 'tsu').replace(/(^|[^sc])hu/g, '$1fu')
    .replace(/[zd]i/g, 'ji').replace(/du/g, 'zu').replace(/(^|\s)wo(?=\s|$)/g, '$1o')
    .replace(/o[ou]/g, 'ō').replace(/aa/g, 'ā').replace(/ii/g, 'ī').replace(/uu/g, 'ū').replace(/ee/g, 'ē');
  if (_romajiCache.size > 60000) _romajiCache.clear();
  _romajiCache.set(text, value);
  return value;
}

// Romaji search also ignores vowel length, so tokyo, toukyou and tōkyō find the same entry.
function foldRomaji(text) {
  return canonRomaji(text).replace(/[āīūēō]/g, function (c) { return 'aiueo'['āīūēō'.indexOf(c)]; });
}

// The spelled vowel length first; a match only without it ranks one step lower, so ookii
// finds 大きい (ōkii) before 沖 (oki).
function getRomajiMatchRank(text, query) {
  var rank = getTextMatchRank(canonRomaji(text), canonRomaji(query));
  if (rank !== null) return rank;
  rank = getTextMatchRank(foldRomaji(text), foldRomaji(query));
  return rank === null ? null : Math.max(1, rank - 1);
}

function matchesRomaji(text, query) {
  var folded = foldRomaji(query);
  return !!folded && findText(foldRomaji(text), folded) !== -1;
}

// The words of a Latin query of several words, in the order typed, or null.
function searchTerms(query) {
  if (!query || query.indexOf(' ') === -1 || !isLatinQuery(query)) return null;
  var terms = query.split(' ').filter(Boolean);
  return terms.length > 1 ? terms : null;
}

// test(text) returns a score (number), true, or null/false. The phrase decides when it
// matches; otherwise every word must match, and the weakest word sets the score.
function matchTerms(query, test) {
  var phrase = test(query);
  if (phrase || phrase === 0) return phrase;
  var terms = searchTerms(query);
  if (!terms) return phrase;
  // The longest word first: it fails most entries soonest.
  terms = terms.slice().sort(function (a, b) { return b.length - a.length; });
  var worst = null;
  _wholeWord = true;
  try {
    for (var i = 0; i < terms.length; i++) {
      var result = test(terms[i]);
      if (!result && result !== 0) return null;
      if (typeof result === 'number') worst = worst === null ? result : Math.min(worst, result);
      else if (worst === null) worst = result;
    }
  } finally {
    _wholeWord = false;
  }
  return typeof worst === 'number' ? worst - 40 : worst;
}

// Meanings rank by words: "eat" is exact for "to eat", starts "eating", and is only contained
// in "treatment"; weights are [exact, prefix, contained]. The main sense counts most: each later
// sense (after ";", or a later item of a list of meanings) costs 10 points and each later
// synonym (after "," "/" "、" "・") 3, at most 30. So "groß" finds 大きい (groß; laut) before 高い
// (hoch; teuer; groß), while a later sense matched exactly still ranks above a prefix.
var MEANING_LEADING = /^(?:to|a|an|the|sich|etw\.|etwas|jdn\.|jdm\.)\s+/;
var MEANING_COST_LIMIT = 30;
function escapeRegExp(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function meaningMatchScore(values, q, weights) {
  if (!q) return 0;
  var wordStart = new RegExp('(^|[^a-z0-9äöüß])' + escapeRegExp(q));
  var spaced = isLatinQuery(q) && q.indexOf(' ') !== -1;
  var best = 0;
  function test(text, cost, whole) {
    var part = String(text || '').trim().toLowerCase();
    if (spaced) part = part.replace(/-/g, ' ');
    if (!part) return;
    // "to eat (polite)" is exact for "eat", two points below a plain "to eat" (取る "to take" before
    // 撮る "to take (a photo)"); the bracket still counts as text below.
    var stripped = part.replace(/\s*\([^)]*\)\s*/g, ' ').trim(), core = stripped.replace(MEANING_LEADING, '');
    var points = 0;
    if (core === q || stripped === q) points = weights[0] - (stripped === part ? 0 : 2);
    else if (core.indexOf(q) === 0) points = weights[1];
    // The whole text only as a whole ("to take, to pick up" for a query with its comma).
    else if (whole) return;
    else if (wordStart.test(part)) points = weights[1] - 60;
    // Inside a word only for Japanese (and long German queries: findText).
    else if (findText(part, q) !== -1) points = weights[2];
    if (points) best = Math.max(best, points - Math.min(MEANING_COST_LIMIT, cost));
  }
  (Array.isArray(values) ? values : [values]).forEach(function (value, n) {
    value = String(value || '');
    test(value, 10 * n, true);
    value.split(/\s*;\s*/).forEach(function (sense, s) {
      sense.split(/\s*[,/、・]\s*/).forEach(function (part, k) { test(part, 10 * (n + s) + 3 * k, false); });
    });
  });
  return best;
}

// Words that find a vocabulary card without being its translation: "coworker" 同僚 (colleague),
// "kriegen" もらう (bekommen). From JMdict, OpenThesaurus and Wiktionary, never shown on the card
// (searchMeanings, scripts/build-vocabulary-synonyms.cjs). A synonym typed in full ranks below every
// exact meaning and exact romaji reading and above the beginnings of meanings; its own beginning
// ranks below those. Inside a synonym only single words of a longer query match ("job interview":
// 面接, "interview (e.g. for a job)"). The lists are ordered by rank: 10 points for each.
var SYNONYM_EXACT = 850, SYNONYM_PREFIX = 560, SYNONYM_WORD = 500;
function synonymMatch(v, query) {
  if (!v.searchMeanings || query.length < 2 || !isLatinQuery(query)) return null;
  if (v._synonyms === undefined) v._synonyms = v.searchMeanings.join('\n').toLowerCase().replace(/-/g, ' ');
  if (v._synonyms.indexOf(query) === -1) return null;
  var best = null;
  v.searchMeanings.forEach(function (list, n) {
    list.split('|').forEach(function (text) {
      var part = text.toLowerCase().replace(/-/g, ' ');
      if (part.indexOf(query) === -1) return;
      var stripped = part.replace(/\s*\([^)]*\)\s*/g, ' ').trim(), core = stripped.replace(MEANING_LEADING, '');
      var score = core === query || stripped === query ? SYNONYM_EXACT
        : query.length > 2 && (core.indexOf(query) === 0 || (MEANING_LEADING.test(query) && stripped.indexOf(query) === 0)) ? SYNONYM_PREFIX
        : _wholeWord && findText(part, query) !== -1 ? SYNONYM_WORD : 0;
      if (score) score -= Math.min(MEANING_COST_LIMIT, 10 * n);
      if (score && (!best || score > best.score)) best = { score: score, text: text };
    });
  });
  return best;
}

// "to download" is what ダウンロード (download, also with する) means as a verb.
var SURU_VERB_EXACT = 840;
function suruMeaningScore(v, query) {
  if (!v.suru || germanContent() || query.indexOf('to ') !== 0) return 0;
  var noun = query.slice(3), synonym = synonymMatch(v, noun);
  return meaningMatchScore(v.meaning, noun, [SURU_VERB_EXACT, 0, 0]) || (synonym && synonym.score > SYNONYM_PREFIX ? synonym.score - 10 : 0);
}

// A query in Latin letters that is a romaji reading (take: 竹) ranks below the same text as an
// exact meaning (to take: 取る), and above every prefix; a romaji query that is no meaning
// (taberu, kirei) finds its word first all the same.
var ROMAJI_EXACT = 860;
var VOCAB_MEANING_WEIGHTS = [900, 720, 600], KANJI_MEANING_WEIGHTS = [900, 720, 600];

// A grammar pattern in Latin letters: ～ている → teiru, ～て (linking) → te. Only patterns
// written in kana alone; empty otherwise.
function grammarRomaji(g) {
  if (g._romaji !== undefined) return g._romaji;
  var romanize = window.NIHONGO_LOOKUP && window.NIHONGO_LOOKUP.romanize;
  var parts = String(g.pattern || '').replace(/[（(][^）)]*[）)]/g, ' ').replace(/[〜～~]/g, '')
    .split(/\s*[;,/、・]\s*/).map(function (part) { return part.trim(); })
    .filter(function (part) { return part && /^[ぁ-ゖァ-ヺー]+$/.test(part); });
  g._romaji = romanize ? parts.map(romanize).join(' / ') : '';
  return g._romaji;
}

// Grammar matched by its romanised pattern, also without the spaces a learner types
// ("nakereba naranai" for なければならない).
function grammarRomajiRank(g, query) {
  var romaji = grammarRomaji(g);
  if (!romaji || !isLatinQuery(query)) return null;
  var rank = getRomajiMatchRank(romaji, query);
  var joined = query.replace(/ /g, '');
  if (joined !== query) {
    var whole = getRomajiMatchRank(romaji, joined);
    if (whole !== null && (rank === null || whole > rank)) rank = whole;
  }
  return rank;
}

function getBestArrayMatchRank(values, query) {
  if (!values || !values.length) return null;
  var best = null;
  for (var i = 0; i < values.length; i++) {
    var rank = getTextMatchRank(values[i], query);
    if (rank !== null && (best === null || rank > best)) best = rank;
  }
  return best;
}

function getReadingFieldMatchRank(readings, query) {
  if (!readings || !readings.length) return null;
  var best = null;
  for (var i = 0; i < readings.length; i++) {
    var reading = readings[i];
    var kanaRank = getTextMatchRank(reading.kana, query);
    var romajiRank = getRomajiMatchRank(reading.romaji, query);
    // With its okurigana (た.べる as たべる, ta.beru as taberu) one step lower: the word itself
    // (食べる) comes before its kanji.
    if (/\./.test(reading.kana || '')) {
      var whole = getTextMatchRank(String(reading.kana).replace(/\./g, ''), query);
      if (whole !== null) kanaRank = Math.max(kanaRank || 0, Math.max(1, whole - 1));
      if (romajiRank !== null) romajiRank = Math.max(1, romajiRank - 1);
    }
    var rank = kanaRank;
    if (romajiRank !== null && (rank === null || romajiRank > rank)) rank = romajiRank;
    if (rank !== null && (best === null || rank > best)) best = rank;
  }
  return best;
}

// The parts a kanji is built from (its components) and its main radical: 海 has 氵, 毎 and 水.
// Used by the parts picker and the part search (kanji-parts.js).
function kanjiPartSet(k) {
  if (!k._parts) {
    var parts = new Set();
    (k.components || []).forEach(function (c) { if (c.radical && c.radical !== k.kanji) parts.add(c.radical); });
    var primary = window.getPrimaryKanjiRadical ? window.getPrimaryKanjiRadical(k) : null;
    if (primary && primary.radical && primary.radical !== k.kanji) parts.add(primary.radical);
    k._parts = parts;
  }
  return k._parts;
}

// A query of one character that is a part of the kanji (氵 finds 海).
function getKanjiPartMatchRank(k, query) {
  return query && Array.from(query).length === 1 && query !== k.kanji && kanjiPartSet(k).has(query) ? 1 : null;
}

function getKanjiExampleMatchRank(examples, query) {
  if (!examples || !examples.length) return null;
  var best = null;
  for (var i = 0; i < examples.length; i++) {
    var ex = examples[i];
    var rank = getBestArrayMatchRank([ex.word, ex.reading, ex.meaning], query);
    if (rank !== null && (best === null || rank > best)) best = rank;
  }
  return best;
}

function compareKanjiSearchItems(a, b) {
  var la = LEVEL_ORDER[a.jlpt] !== undefined ? LEVEL_ORDER[a.jlpt] : 9;
  var lb = LEVEL_ORDER[b.jlpt] !== undefined ? LEVEL_ORDER[b.jlpt] : 9;
  if (la !== lb) return la - lb;
  if (a.strokes !== b.strokes) return a.strokes - b.strokes;
  return a.kanji.localeCompare(b.kanji, 'ja');
}

// Equal matches: the easier level, then the more common word (JMdict priority, frequencyBand),
// then the card that lists the other as its spelling (川 with 河 before the card 河), then the
// spelling.
function compareVocabSearchItems(a, b) {
  var la = LEVEL_ORDER[a.level] !== undefined ? LEVEL_ORDER[a.level] : 9;
  var lb = LEVEL_ORDER[b.level] !== undefined ? LEVEL_ORDER[b.level] : 9;
  if (la !== lb) return la - lb;
  var fa = a.frequencyBand || 9, fb = b.frequencyBand || 9;
  if (fa !== fb) return fa - fb;
  if (a.reading === b.reading) {
    if (a.aliases && a.aliases.indexOf(b.word) !== -1) return -1;
    if (b.aliases && b.aliases.indexOf(a.word) !== -1) return 1;
  }
  return a.word.localeCompare(b.word, 'ja');
}

function appendElement(parent, tagName, className, text) {
  var el = document.createElement(tagName);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  parent.appendChild(el);
  return el;
}

// === Shared Card & Detail Utilities ===

function createBaseCard(className, content, index, section, itemId) {
  var card = document.createElement('div');
  card.className = className;
  card.tabIndex = -1;
  card.dataset.itemId = String(itemId);
  var open = document.createElement('button');
  open.type = 'button';
  open.className = 'entry-open';
  if (typeof content === 'function') content(open);
  else if (content) open.innerHTML = content;
  open.addEventListener('click', function () {
    section._triggerEl = open;
    section.openDetail(index);
  });
  card.appendChild(open);
  var star = document.createElement('button');
  star.type = 'button';
  star.className = 'bookmark-btn';
  star.dataset.bookmarkSection = section.name;
  star.dataset.bookmarkId = String(itemId);
  updateBookmarkButton(star, isBookmarked(section.name, itemId));
  star.addEventListener('click', function () { toggleBookmark(section.name, itemId); });
  card.appendChild(star);
  return card;
}

function updateBookmarkButton(btn, starred) {
  btn.textContent = starred ? '★' : '☆';
  btn.classList.toggle('active', starred);
  btn.setAttribute('aria-pressed', String(starred));
  btn.setAttribute('aria-label', starred ? tr('Lesezeichen entfernen') : tr('Lesezeichen setzen'));
  btn.title = btn.getAttribute('aria-label');
}
document.addEventListener('bookmarkchange', function (event) {
  document.querySelectorAll('[data-bookmark-id]').forEach(function (btn) {
    if (btn.dataset.bookmarkSection === event.detail.section && btn.dataset.bookmarkId === String(event.detail.id)) {
      updateBookmarkButton(btn, event.detail.starred);
    }
  });
  var sec = window.app && window.app.sections[event.detail.section];
  if (sec && sec.filters.bookmarks === 'starred') {
    // Un-starring the open entry removes it from the list; remember where it was, so previous
    // and next still step to its former neighbours (workspace.js updateNavigation).
    sec._gapIndex = sec.isOverlayOpen() && sec.selectedItem ? sec.filteredItems.indexOf(sec.selectedItem) : -1;
    sec.applyFilters();
  }
});

function getSpeakSvgHtml(size) {
  var iconSize = size || 18;
  return '<svg class="icon-speaker" width="' + iconSize + '" height="' + iconSize + '" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M11 5L6 9H2v6h4l5 4V5z"/>' +
    '<path d="M15.5 8.5a5 5 0 0 1 0 7"/>' +
    '<path d="M19 5a10 10 0 0 1 0 14"/>' +
  '</svg>';
}

function resolveSpeakText(config) {
  if (typeof config === 'string') return config;
  if (!config || typeof config !== 'object') return '';
  if (config.speechText) return config.speechText;

  var item = config.item || config;
  return item.reading || item.kana || item.word || '';
}

function createSpeakButton(headerSelector, config) {
  var header = document.querySelector(headerSelector);
  var oldBtn = header.querySelector('.btn-speak');
  if (oldBtn) oldBtn.remove();
  var speechText = resolveSpeakText(config);
  var speakBtn = document.createElement('button');
  speakBtn.className = 'btn btn-icon btn-speak';
  speakBtn.title = tr('Aussprache');
  speakBtn.setAttribute('aria-label', tr('Aussprache anhören'));
  speakBtn.innerHTML = getSpeakSvgHtml(18);
  speakBtn.addEventListener('click', function () {
    if (window.app) window.app.speakJP(speechText);
  });
  header.appendChild(speakBtn);
}

// === Pitch Accent Utilities ===

// Split reading into morae (compound kana like きゃ = 1 mora)
var SMALL_KANA = 'ゃゅょャュョァィゥェォぁぃぅぇぉ';
function getPitchMorae(reading) {
  var morae = [];
  for (var i = 0; i < reading.length; i++) {
    if (i > 0 && SMALL_KANA.indexOf(reading[i]) !== -1) {
      morae[morae.length - 1] += reading[i];
    } else {
      morae.push(reading[i]);
    }
  }
  return morae;
}

// Bound pieces have no pitch of their own: the note says where it comes from (scripts/vocabulary-pitch/notes.json).
var VOCAB_PITCH_NOTES = {
  particle: 'Partikel: Der Tonverlauf richtet sich nach dem Wort davor.',
  suffix: 'Nachsilbe oder Zählwort: Der Tonverlauf ergibt sich erst im ganzen Wort.',
  prefix: 'Vorsilbe: Der Tonverlauf ergibt sich erst im ganzen Wort.'
};

// The pitch block of a vocabulary card: its own verified accent; else the base word's accent (X+する),
// the accents of the words in a phrase, or a note for bound pieces (all from the details file).
function renderVocabPitch(v) {
  var pitchEl = document.getElementById('vocab-detail-pitch');
  var pitchConfidence = getVocabularyPitchConfidence(v);
  pitchEl.innerHTML = '';
  function alternatives(reading, patterns) {
    patterns.forEach(function (pattern) {
      appendElement(pitchEl, 'div', 'pitch-alternative', tr('Auch belegt:'));
      pitchEl.insertAdjacentHTML('beforeend', renderPitchSVG(reading, pattern));
    });
  }
  if (pitchConfidence.present) {
    if (pitchConfidence.verified) {
      pitchEl.innerHTML = renderPitchSVG(v.reading || '', v.pitch);
    } else {
      appendElement(pitchEl, 'div', 'pitch-unverified', tr('Tonhöhenakzent nicht verifiziert.'));
    }
    alternatives(v.reading || '', pitchConfidence.alternatives);
  } else if (v.pitchBase && v.pitchBase.patterns && v.pitchBase.patterns.length) {
    // X+する: the base word's attested accent, labelled; the verb's own pitch is not verified.
    appendElement(pitchEl, 'div', 'pitch-base-label', tr('Akzent des Grundworts') + ' ' + v.pitchBase.word + ' ' + tr('(ohne する)') + ':');
    pitchEl.insertAdjacentHTML('beforeend', renderPitchSVG(v.pitchBase.reading, v.pitchBase.patterns[0]));
    alternatives(v.pitchBase.reading, v.pitchBase.patterns.slice(1));
  } else if (Array.isArray(v.pitchParts) && v.pitchParts.length) {
    // Phrases: each word's own verified accent, linked to its card; the whole phrase can sound different.
    appendElement(pitchEl, 'div', 'pitch-base-label', tr('Akzente der Wörter darin (die ganze Wendung kann anders klingen):'));
    v.pitchParts.forEach(function (part) {
      var row = appendElement(pitchEl, 'div', 'pitch-part');
      var link = appendElement(row, 'button', 'pitch-part-word', part.word);
      link.type = 'button';
      link.lang = 'ja';
      link.setAttribute('aria-label', part.word + ', ' + part.reading + tr(': Vokabelkarte öffnen'));
      link.addEventListener('click', function () { openVocabularyCard(part.id); });
      row.insertAdjacentHTML('beforeend', renderPitchSVG(part.reading, part.patterns[0]));
    });
  } else if (VOCAB_PITCH_NOTES[v.pitchNote]) {
    appendElement(pitchEl, 'div', 'pitch-note', tr(VOCAB_PITCH_NOTES[v.pitchNote]));
  }
  pitchEl.classList.toggle('hidden', !pitchEl.firstChild);
}

// Vocabulary pitch is supported only by evidence for this exact word and reading.
function getVocabularyPitchConfidence(v) {
  var moraCount = getPitchMorae(v.reading || '').length;
  var evidence = Array.isArray(v.pitchProvenance) ? v.pitchProvenance : [];
  function supported(pattern) {
    return moraCount > 0 && Number.isInteger(pattern) && pattern >= 0 && pattern <= moraCount &&
      evidence.some(function (entry) {
        return entry && entry.match && entry.match.word === v.word && entry.match.reading === v.reading &&
          Array.isArray(entry.patterns) && entry.patterns.indexOf(pattern) !== -1;
      });
  }
  return {
    present: v.pitch !== undefined && v.pitch !== null,
    verified: supported(v.pitch),
    alternatives: (Array.isArray(v.pitchVariants) ? v.pitchVariants : []).filter(function (pattern, index, patterns) {
      return pattern !== v.pitch && patterns.indexOf(pattern) === index && supported(pattern);
    })
  };
}

// Get pitch pattern as array of 1 (high) / 0 (low) per mora
function getPitchPattern(moraCount, pitchNum) {
  var pattern = [];
  for (var i = 0; i < moraCount; i++) {
    if (pitchNum === 0) {
      // Heiban: low first mora, rest high
      pattern.push(i === 0 ? 0 : 1);
    } else if (pitchNum === 1) {
      // Atamadaka: first mora high, rest low
      pattern.push(i === 0 ? 1 : 0);
    } else {
      // Nakadaka/Odaka: low first, high until drop at pitchNum
      if (i === 0) pattern.push(0);
      else if (i < pitchNum) pattern.push(1);
      else pattern.push(0);
    }
  }
  return pattern;
}

// Get pitch type label
function getPitchLabel(pitchNum, moraCount) {
  if (pitchNum === 0) return '平';
  if (pitchNum === 1) return '頭';
  if (pitchNum === moraCount) return '尾';
  return '中';
}

// Render pitch SVG for detail view
function renderPitchSVG(reading, pitchNum) {
  if (pitchNum === undefined || pitchNum === null || pitchNum < 0) return '';
  var morae = getPitchMorae(reading);
  var n = morae.length;
  if (n === 0) return '';
  var pattern = getPitchPattern(n, pitchNum);

  var dotR = 5;
  var spacing = 32;
  var highY = 8;
  var lowY = 28;
  var w = (n - 1) * spacing + dotR * 4;
  var h = 52;

  var points = [];
  var dots = '';
  for (var i = 0; i < n; i++) {
    var x = dotR * 2 + i * spacing;
    var y = pattern[i] ? highY : lowY;
    points.push(x + ',' + y);
    var color = pattern[i] ? 'var(--accent)' : 'var(--text-secondary)';
    dots += '<circle cx="' + x + '" cy="' + y + '" r="' + dotR + '" fill="' + color + '"/>';
  }

  var labels = '';
  for (var j = 0; j < n; j++) {
    var lx = dotR * 2 + j * spacing;
    labels += '<text x="' + lx + '" y="' + (h - 1) + '" text-anchor="middle" font-size="12" font-family="var(--font-jp)" fill="var(--text-secondary)">' + morae[j] + '</text>';
  }

  return '<svg class="pitch-svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
    '<polyline points="' + points.join(' ') + '" fill="none" stroke="var(--border)" stroke-width="2"/>' +
    dots + labels + '</svg>';
}

// Render compact pitch badge for cards
function renderPitchBadge(reading, pitchNum) {
  if (pitchNum === undefined || pitchNum === null || pitchNum < 0) return '';
  var morae = getPitchMorae(reading);
  var label = getPitchLabel(pitchNum, morae.length);
  return ' <span class="pitch-badge">' + label + '</span>';
}

function createDetailBookmark(headerSelector, sectionName, itemId) {
  var header = document.querySelector(headerSelector);
  var oldBtn = header.querySelector('.detail-bookmark-btn');
  if (oldBtn) oldBtn.remove();
  var starred = isBookmarked(sectionName, itemId);
  var btn = document.createElement('button');
  btn.className = 'btn btn-icon detail-bookmark-btn' + (starred ? ' active' : '');
  btn.dataset.bookmarkSection = sectionName;
  btn.dataset.bookmarkId = String(itemId);
  updateBookmarkButton(btn, starred);
  btn.addEventListener('click', function () { toggleBookmark(sectionName, itemId); });
  header.appendChild(btn);
}

// Wire bookmark toggle buttons (single button that toggles between 'all' and 'starred')
function initBookmarkToggles() {
  document.querySelectorAll('.bm-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isActive = btn.getAttribute('data-bm') === 'starred';
      btn.setAttribute('data-bm', isActive ? 'all' : 'starred');
      btn.textContent = tr('Nur Lesezeichen');
      btn.setAttribute('aria-pressed', String(!isActive));
      btn.classList.toggle('active', !isActive);
      // Find which section this belongs to and update
      var classes = btn.className.split(' ');
      for (var i = 0; i < classes.length; i++) {
        var cls = classes[i];
        if (cls.indexOf('-bm') !== -1 && cls !== 'bm-toggle') {
          // Trigger the filter system
          var sectionMap = {
            'kanji-bm': 'kanji', 'grammar-bm': 'grammar', 'vocab-bm': 'vocab',
            'counter-bm': 'counters', 'radical-bm': 'radicals', 'ono-bm': 'onomatopoeia'
          };
          var secName = sectionMap[cls];
          if (secName && window.app && window.app.sections[secName]) {
            var sec = window.app.sections[secName];
            sec.filters.bookmarks = isActive ? 'all' : 'starred';
            sec.applyFilters();
          }
          break;
        }
      }
      if (window.app) window.app.playTick();
    });
  });
}

// Wire select-based filters (vocab type dropdown, counter category dropdown)
function populateManagedSelect(select, values, allLabel) {
  if (!select) return;

  var currentValue = select.value || 'all';
  select.innerHTML = '';

  var allOption = document.createElement('option');
  allOption.value = 'all';
  allOption.textContent = allLabel;
  select.appendChild(allOption);

  for (var i = 0; i < values.length; i++) {
    var option = document.createElement('option');
    option.value = values[i];
    option.textContent = tr(values[i]);
    select.appendChild(option);
  }

  select.value = values.indexOf(currentValue) !== -1 ? currentValue : 'all';
}

function initSelectFilters() {
  var constants = getAppConstants();
  var vocabTypeSelect = document.getElementById('vocab-type-select');
  populateManagedSelect(vocabTypeSelect, constants.VOCAB_TYPES, tr('Alle Wortarten'));
  if (vocabTypeSelect) {
    vocabTypeSelect.addEventListener('change', function () {
      if (window.app && window.app.sections.vocab) {
        window.app.sections.vocab.filters.type = this.value;
        window.app.sections.vocab.applyFilters();
      }
    });
  }
  var vocabEvidenceSelect = document.getElementById('vocab-evidence-select');
  if (vocabEvidenceSelect) {
    vocabEvidenceSelect.addEventListener('change', function () {
      if (window.app && window.app.sections.vocab) {
        window.app.sections.vocab.filters.evidence = this.value;
        window.app.sections.vocab.applyFilters();
      }
    });
  }
  var counterCatSelect = document.getElementById('counter-cat-select');
  populateManagedSelect(counterCatSelect, constants.COUNTER_CATEGORIES, tr('Alle Kategorien'));
  if (counterCatSelect) {
    counterCatSelect.addEventListener('change', function () {
      if (window.app && window.app.sections.counters) {
        window.app.sections.counters.filters.category = this.value;
        window.app.sections.counters.applyFilters();
      }
    });
  }
}

// === FURIGANA ON EXAMPLE SENTENCES ===
// Generated from the authored romaji by scripts/furigana.cjs: one reading per kanji run, joined by
// "|"; an empty slot leaves that run without furigana. Vocabulary examples carry them as
// example.furigana, all other example sentences in example-furigana.js keyed by sentence.
// Keep FURIGANA_RUN_RE identical to KANJI_RUN_RE in scripts/furigana.cjs.
var FURIGANA_RUN_RE = /[㐀-䶿一-鿿豈-﫿々〆〇ヶ]+/g;

function getExampleFurigana(text, own) {
  if (typeof own === 'string') return own;
  var layer = window.EXAMPLE_FURIGANA;
  return layer && Object.prototype.hasOwnProperty.call(layer, text) ? layer[text] : null;
}

// Text and kanji-run segments with their readings; null when there is nothing to show or the
// readings do not line up with the sentence (an edited sentence before the next build).
function getFuriganaSegments(text, furigana) {
  if (!text || typeof furigana !== 'string') return null;
  var readings = furigana.split('|');
  var runs = text.match(FURIGANA_RUN_RE) || [];
  if (runs.length !== readings.length) return null;
  var segments = [], last = 0, index = 0, match;
  FURIGANA_RUN_RE.lastIndex = 0;
  while ((match = FURIGANA_RUN_RE.exec(text))) {
    if (match.index > last) segments.push({ text: text.slice(last, match.index) });
    segments.push({ text: match[0], reading: readings[index++] || '' });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

// Japanese example text, with <ruby> over each kanji run that has a reading.
function appendJapaneseExample(parent, className, text, furigana) {
  var el = appendElement(parent, 'div', className);
  el.lang = 'ja';
  var segments = getFuriganaSegments(text, getExampleFurigana(text, furigana));
  if (!segments) { el.textContent = text; return el; }
  el.classList.add('has-furigana');
  segments.forEach(function (segment) {
    if (!segment.reading) { el.appendChild(document.createTextNode(segment.text)); return; }
    var ruby = document.createElement('ruby');
    ruby.appendChild(document.createTextNode(segment.text));
    var rt = document.createElement('rt');
    rt.textContent = segment.reading;
    ruby.appendChild(rt);
    el.appendChild(ruby);
  });
  return el;
}

// Words in a sentence, and Japanese inside running text, open their entry where they stand
// (sentence-lookup.js).
function makeTappable(el) {
  if (window.SentenceLookup) window.SentenceLookup.prepare(el);
  return el;
}
function setProse(el, text) {
  el.textContent = text;
  if (window.SentenceLookup) window.SentenceLookup.inline(el);
}

function renderExamplesOrEmpty(elementId, examples) {
  var el = document.getElementById(elementId);
  el.textContent = '';
  if (examples && examples.length > 0) {
    var hint = window.SentenceLookup && window.SentenceLookup.hint();
    if (hint) el.appendChild(hint);
    for (var i = 0; i < examples.length; i++) {
      var ex = examples[i];
      var item = appendElement(el, 'div', 'grammar-example-item');
      if (ex.kind === 'teaching' || ex.kind === 'natural') {
        appendElement(item, 'div', 'grammar-example-kind', ex.kind === 'teaching' ? tr('Lernbeispiel') : tr('Natürlicher Gebrauch'));
      }
      makeTappable(appendJapaneseExample(item, 'grammar-example-jp', ex.japanese, ex.furigana));
      appendElement(item, 'div', 'grammar-example-romaji', ex.romaji);
      appendElement(item, 'div', 'grammar-example-german', ex.german);
    }
  } else {
    appendElement(el, 'div', 'no-reading', tr('Keine Beispiele'));
  }
}

function toggleNotes(sectionId, notesId, text) {
  var sectionEl = document.getElementById(sectionId);
  var el = document.getElementById(notesId);
  if (text && text.length > 0) {
    setProse(el, text);
    sectionEl.classList.remove('hidden');
  } else {
    sectionEl.classList.add('hidden');
  }
}

function renderKanjiTags(container, kanjiItems) {
  container.textContent = '';
  for (var i = 0; i < kanjiItems.length; i++) {
    var k = kanjiItems[i];
    var tag = appendElement(container, 'button', 'component-tag');
    tag.setAttribute('data-kanji', k.kanji);
    appendElement(tag, 'span', 'comp-radical', k.kanji);
    appendElement(tag, 'span', 'comp-meaning', k.meanings[0]);
  }
}

function renderRadicalExamples(radical, section) {
  var exampleSection = document.getElementById('radical-detail-examples-section');
  var container = document.getElementById('radical-detail-examples');
  container.textContent = '';
  exampleSection.classList.toggle('hidden', !radical.exampleDetails);
  if (!radical.exampleDetails) return;
  var kanjiSection = window.app && window.app.sections.kanji;
  var known = kanjiSection && kanjiSection.isLoaded ? kanjiSection.allItems : [];
  radical.examples.forEach(function (character) {
    var detail = radical.exampleDetails[character];
    if (!detail) return;
    var linked = known.some(function (kanji) { return kanji.kanji === character; });
    var tag = appendElement(container, linked ? 'button' : 'div', 'radical-example' + (linked ? ' component-tag' : ''));
    if (linked) {
      tag.type = 'button';
      tag.setAttribute('data-kanji', character);
      tag.setAttribute('aria-label', character + ', ' + detail.reading + ', ' + detail.meaning + tr(': Kanji öffnen'));
    }
    appendElement(tag, 'span', 'comp-radical', character);
    var text = appendElement(tag, 'span', 'radical-example-text');
    appendElement(text, 'span', 'radical-example-reading', detail.reading);
    appendElement(text, 'span', 'comp-meaning', detail.meaning);
    appendElement(text, 'span', 'radical-example-relation', detail.relation === 'primary' ? tr('Hauptradikal') : tr('Bestandteil'));
  });
  attachKanjiNavigation(container, section);
}

function navigateToKanji(targetKanji, currentSection) {
  window.app.workspace.openRelated('kanji', function (k) { return k.kanji === targetKanji; });
}

function attachKanjiNavigation(container, section) {
  container.querySelectorAll('.component-tag').forEach(function (tag) {
    tag.addEventListener('click', function () {
      navigateToKanji(this.getAttribute('data-kanji'), section);
    });
  });
}

// Vocabulary cards per kanji, rebuilt when the vocabulary list changes.
var kanjiVocabularyIndex = { items: null, byKanji: null };
// The written forms whose kanji a card links: its headword, or for a kana headword all its kanji
// spellings (ある → 在る, 有る), so kana-first cards keep their kanji links.
function kanjiSpelling(item) {
  var word = item.word || '';
  var kanji = /[㐀-鿿豈-﫿]/;
  if (kanji.test(word)) return word;
  return (item.aliases || []).filter(function (a) { return kanji.test(a); }).join('') || word;
}
// All written forms with kanji, the headword first.
function kanjiSpellings(item) {
  return [item.word || ''].concat(item.aliases || []).filter(function (form) { return /[\u3400-\u9fff\uf900-\ufaff]/.test(form); });
}

function getVocabularyByKanji(items) {
  if (kanjiVocabularyIndex.items === items) return kanjiVocabularyIndex.byKanji;
  var byKanji = Object.create(null), levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
  items.forEach(function (item) {
    Array.from(new Set(Array.from(kanjiSpelling(item)))).forEach(function (ch) {
      if (!/[㐀-鿿豈-﫿]/.test(ch)) return;
      (byKanji[ch] = byKanji[ch] || []).push(item);
    });
  });
  Object.keys(byKanji).forEach(function (ch) {
    byKanji[ch].sort(function (a, b) {
      return levels.indexOf(a.level) - levels.indexOf(b.level) || a.word.length - b.word.length || (a.reading || '').localeCompare(b.reading || '', 'ja');
    });
  });
  kanjiVocabularyIndex = { items: items, byKanji: byKanji };
  return byKanji;
}

function openVocabularyCard(id) {
  window.app.workspace.openRelated('vocab', function (item) { return item.id === id; });
}

// A chip that opens a vocabulary card: word, reading, first meaning and a note (level or relation).
function appendVocabLink(list, v, note) {
  var meaning = String(v.meaning || '').split(';')[0];
  var tag = appendElement(list, 'button', 'radical-example kanji-vocab-link');
  tag.type = 'button';
  tag.setAttribute('aria-label', v.word + ', ' + (v.reading || '') + ', ' + meaning + ', ' + note + tr(': Vokabelkarte öffnen'));
  var word = appendElement(tag, 'span', 'kanji-vocab-word', v.word);
  word.lang = 'ja';
  var text = appendElement(tag, 'span', 'radical-example-text');
  var reading = appendElement(text, 'span', 'radical-example-reading', v.reading || '');
  reading.lang = 'ja';
  appendElement(text, 'span', 'comp-meaning', meaning);
  appendElement(text, 'span', 'radical-example-relation', note);
  tag.addEventListener('click', function () { openVocabularyCard(v.id); });
  return tag;
}

// The first chips of a list, with a button for the rest. add(entry) returns the chip.
function appendLimited(list, entries, limit, add) {
  // A button that reveals one or two more chips takes the room they would.
  if (entries.length <= limit + 2) limit = entries.length;
  entries.slice(0, limit).forEach(add);
  if (entries.length <= limit) return;
  var more = appendElement(list, 'button', 'btn btn-pill', tr('Alle {count} anzeigen', { count: entries.length }));
  more.type = 'button';
  more.addEventListener('click', function () {
    more.remove();
    var first = null;
    entries.slice(limit).forEach(function (entry) { var tag = add(entry); if (!first) first = tag; });
    if (first) first.focus();
  });
}

// --- Vocabulary card: related entries ---
// Words with the same reading and verb partners (vocab-verb-pairs.js), rebuilt when the
// vocabulary list changes. partners: id → [{ item, transitive }] for the partner's side.
var vocabRelationIndex = { items: null, byReading: null, partners: null, byId: null };
function getVocabRelations(items) {
  if (vocabRelationIndex.items === items) return vocabRelationIndex;
  var byReading = Object.create(null), verbs = Object.create(null), partners = Object.create(null), byId = Object.create(null);
  items.forEach(function (item) {
    byId[item.id] = item;
    var reading = normalizeOnomatopoeia(item.reading || '');
    if (reading) (byReading[reading] = byReading[reading] || []).push(item);
    var key = item.word + '|' + item.reading;
    if (item.type === 'Verb' && !verbs[key]) verbs[key] = item;
  });
  // The pair list names verbs by their usual kanji spelling; a kana headword finds its pair through
  // that spelling, listed among its aliases (a headword match comes first).
  items.forEach(function (item) {
    if (item.type !== 'Verb') return;
    (item.aliases || []).forEach(function (alias) { var key = alias + '|' + item.reading; if (!verbs[key]) verbs[key] = item; });
  });
  (window.VOCAB_VERB_PAIRS || []).forEach(function (pair) {
    var transitive = verbs[pair[0] + '|' + pair[1]], intransitive = verbs[pair[2] + '|' + pair[3]];
    if (!transitive || !intransitive) return;
    (partners[transitive.id] = partners[transitive.id] || []).push({ item: intransitive, transitive: false });
    (partners[intransitive.id] = partners[intransitive.id] || []).push({ item: transitive, transitive: true });
  });
  vocabRelationIndex = { items: items, byReading: byReading, partners: partners, byId: byId };
  return vocabRelationIndex;
}

// The reading and listening units a word appears in, from the passage links
// (comprehension-links.js). The 1 MB of units loads only for a word that has links.
var vocabUnitIndex = null;
function getVocabUnits(id) {
  var canonical = function (value) { return window.resolveVocabularyId ? window.resolveVocabularyId(value) : value; };
  return window.Comprehension.loadLinks().then(function (links) {
    if (!links || !links.entries.some(function (entry) { return canonical(entry[0]) === id; })) return [];
    return window.Comprehension.load().then(function (units) {
      if (!vocabUnitIndex) {
        vocabUnitIndex = Object.create(null);
        units.forEach(function (unit) {
          var seen = Object.create(null);
          unit.passages.forEach(function (block) {
            ((links.passages[block.id] || {}).spans || []).forEach(function (span) {
              var entry = links.entries[span[2]], word = entry && canonical(entry[0]);
              if (!word || seen[word]) return;
              seen[word] = true;
              (vocabUnitIndex[word] = vocabUnitIndex[word] || []).push(unit);
            });
          });
        });
        Object.keys(vocabUnitIndex).forEach(function (word) {
          vocabUnitIndex[word].sort(function (a, b) {
            return LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || (a.skill === b.skill ? a.order - b.order : a.skill === 'reading' ? -1 : 1);
          });
        });
      }
      return vocabUnitIndex[id] || [];
    });
  });
}

// Grammar labels from JMdict (scripts/build-vocabulary-labels.cjs; the open verbs reviewed by hand).
var VOCAB_TRANSITIVITY_LABELS = { t: 'transitiv', i: 'intransitiv', ti: 'transitiv und intransitiv' };
var VOCAB_ADJECTIVE_LABELS = { i: 'い-Adjektiv', na: 'な-Adjektiv', no: 'の-Adjektiv', pn: 'nur vor Nomen (連体詞)', taru: 'たる-Adjektiv' };
// A noun or adverb used with する says so (電話 → 電話する).
function vocabGrammarLabel(v) {
  var labels = [(v.transitivity && VOCAB_TRANSITIVITY_LABELS[v.transitivity]) || (v.adjective && VOCAB_ADJECTIVE_LABELS[v.adjective]),
    v.suru && 'auch mit する'].filter(Boolean);
  return labels.map(function (label) { return tr(label); }).join(' · ');
}

var VOCAB_RELATED_PREVIEW = 8, VOCAB_UNIT_PREVIEW = 4;
function renderVocabRelations(v, section) {
  var relations = getVocabRelations(section.allItems);

  var pairList = document.getElementById('vocab-detail-pair');
  var partners = relations.partners[v.id] || [];
  pairList.textContent = '';
  partners.forEach(function (partner) {
    appendVocabLink(pairList, partner.item, partner.transitive ? tr('transitives Gegenstück') : tr('intransitives Gegenstück'));
  });
  document.getElementById('vocab-detail-pair-section').classList.toggle('hidden', !partners.length);

  // Antonyms (JMdict), in both directions.
  var antonymList = document.getElementById('vocab-detail-antonyms');
  var antonyms = (v.antonyms || []).map(function (id) { return relations.byId[id]; }).filter(Boolean);
  antonymList.textContent = '';
  antonyms.forEach(function (other) { appendVocabLink(antonymList, other, other.level); });
  document.getElementById('vocab-detail-antonyms-section').classList.toggle('hidden', !antonyms.length);

  var sameList = document.getElementById('vocab-detail-homophones');
  var same = (relations.byReading[normalizeOnomatopoeia(v.reading || '')] || []).filter(function (other) { return other !== v; });
  same.sort(function (a, b) { return LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.word.localeCompare(b.word, 'ja'); });
  sameList.textContent = '';
  appendLimited(sameList, same, VOCAB_RELATED_PREVIEW, function (other) { return appendVocabLink(sameList, other, other.level); });
  document.getElementById('vocab-detail-homophones-section').classList.toggle('hidden', !same.length);

  var unitSection = document.getElementById('vocab-detail-units-section');
  var unitList = document.getElementById('vocab-detail-units');
  unitList.textContent = '';
  unitSection.classList.add('hidden');
  if (!window.Comprehension) return;
  // Optional: without the links the card simply has no such section.
  getVocabUnits(v.id).then(function (units) {
    var current = section.selectedItem || section.filteredItems[section.currentDetailIndex];
    if (!units.length || !section.isOverlayOpen() || !current || current.id !== v.id) return;
    unitList.textContent = '';
    appendLimited(unitList, units, VOCAB_UNIT_PREVIEW, function (unit) {
      var kind = tr(unit.skill === 'reading' ? 'Lesen' : 'Hören') + ' · ' + unit.level;
      var tag = appendElement(unitList, 'button', 'radical-example kanji-vocab-link');
      tag.type = 'button';
      tag.setAttribute('aria-label', kind + ', ' + unit.title + tr(': Einheit öffnen'));
      var text = appendElement(tag, 'span', 'radical-example-text');
      appendElement(text, 'span', '', unit.title);
      appendElement(text, 'span', 'radical-example-relation', kind);
      tag.addEventListener('click', function () { window.app.workspace.openUnit(unit.skill, unit.id); });
      return tag;
    });
    unitSection.classList.remove('hidden');
  }).catch(function () {});
}

// Kanji cards by character, rebuilt when the kanji list changes.
var kanjiCardIndex = { items: null, byKanji: null };
function getKanjiCards(items) {
  if (kanjiCardIndex.items !== items) {
    var byKanji = Object.create(null);
    items.forEach(function (item) { byKanji[item.kanji] = item; });
    kanjiCardIndex = { items: items, byKanji: byKanji };
  }
  return kanjiCardIndex.byKanji;
}

// The meaning of each reading that is a word of its own (あ.げる: 上げる "heben"), from that word's card.
// A verb says whether it is transitive: 開 has あ.ける and あ.く, both "öffnen".
function renderReadingMeanings(k, words) {
  [['detail-kun', k.kun], ['detail-on', k.on]].forEach(function (list) {
    document.querySelectorAll('#' + list[0] + ' .reading-item').forEach(function (row, index) {
      var word = window.KanjiReadings.wordOf(k, list[1][index], words, kanjiSpellings);
      var target = row.querySelector('.reading-meaning');
      target.textContent = word ? String(word.meaning || '').split(';')[0] : '';
      if (word && VOCAB_TRANSITIVITY_LABELS[word.transitivity]) {
        appendElement(target, 'span', 'reading-grammar', ' · ' + tr(VOCAB_TRANSITIVITY_LABELS[word.transitivity]));
      }
      target.classList.toggle('hidden', !word);
    });
  });
}

var KANJI_VOCAB_PREVIEW = 3; // words shown per reading
// Links the example words to their vocabulary cards and lists further words written with the kanji,
// grouped by the reading they use (kanji-readings.js).
function renderKanjiVocabulary(k, section) {
  var wrapper = document.getElementById('detail-vocab-section');
  var list = document.getElementById('detail-vocab');
  var heading = document.getElementById('detail-vocab-heading');
  var vocab = window.app && window.app.sections.vocab;
  list.textContent = '';
  heading.textContent = tr('Wörter mit diesem Kanji');
  if (!vocab) { wrapper.classList.add('hidden'); return; }
  wrapper.classList.remove('hidden');
  if (!vocab.isLoaded) {
    list.textContent = tr('Wörter werden geladen …');
    // The word list is enough here; the examples load when a word is opened.
    window.app.ensureSectionLoaded('vocab', { listOnly: true }).then(function () {
      var current = section.selectedItem || section.filteredItems[section.currentDetailIndex];
      if (section.isOverlayOpen() && current && current.kanji === k.kanji) renderKanjiVocabulary(k, section);
    }).catch(function () {
      list.textContent = tr('Wörter konnten nicht geladen werden.') + ' ';
      var retry = appendElement(list, 'button', '', tr('Erneut versuchen'));
      retry.type = 'button';
      retry.onclick = function () { renderKanjiVocabulary(k, section); };
    });
    return;
  }
  var words = getVocabularyByKanji(vocab.allItems)[k.kanji] || [];
  renderReadingMeanings(k, words);
  var linked = Object.create(null);
  document.querySelectorAll('#detail-examples .example-item').forEach(function (row, index) {
    var example = (k.examples || [])[index];
    var item = example && words.find(function (v) { return (v.word === example.word || (v.aliases || []).indexOf(example.word) !== -1) && v.reading === example.reading; });
    if (!item) return;
    linked[item.id] = true;
    var link = document.createElement('button');
    link.type = 'button';
    link.className = 'example-item example-link';
    link.innerHTML = row.innerHTML;
    link.setAttribute('aria-label', example.word + ', ' + example.reading + ', ' + example.meaning + tr(': Vokabelkarte öffnen'));
    link.addEventListener('click', function () { openVocabularyCard(item.id); });
    row.replaceWith(link);
  });
  var rest = words.filter(function (v) { return !linked[v.id]; });
  if (!rest.length) { wrapper.classList.add('hidden'); return; }
  heading.textContent = tr('Weitere Wörter mit {kanji} ({count})', { kanji: k.kanji, count: rest.length });
  window.KanjiReadings.group(k, rest, getKanjiCards(section.allItems), kanjiSpellings).forEach(function (group) {
    var block = appendElement(list, 'div', 'reading-group');
    var title = appendElement(block, 'h4', 'reading-group-title');
    if (group.reading) {
      appendElement(title, 'span', 'kana', group.reading.kana).lang = 'ja';
      appendElement(title, 'span', 'romaji', group.reading.romaji);
    } else appendElement(title, 'span', '', tr('Andere Lesungen'));
    appendElement(title, 'span', 'reading-group-count', String(group.words.length));
    var chips = appendElement(block, 'div', 'component-list');
    appendLimited(chips, group.words, KANJI_VOCAB_PREVIEW, function (v) { return appendVocabLink(chips, v, v.level); });
  });
}

// ==========================================
// === KANJI CONFIG ===
// ==========================================
SECTION_CONFIGS.kanji = {
  name: 'kanji',
  dom: {
    controls: 'kanji-controls',
    grid: 'kanji-grid',
    search: 'search-input',
    clearSearch: 'clear-search',
    sort: 'sort-select',
    noResults: 'no-results',
    overlay: 'detail-overlay',
    closeBtn: 'close-detail',
    prevBtn: 'prev-kanji',
    nextBtn: 'next-kanji'
  },
  filterGroups: [
    {
      stateKey: 'bookmarks',
      selector: '.bm-noop',
      dataAttr: 'data-bm',
      defaultValue: 'all'
    },
    {
      stateKey: 'level',
      selector: '.filter-btn[data-level]',
      dataAttr: 'data-level',
      defaultValue: 'all'
    }
  ],
  countLabel: '{count} Kanji',
  defaultSort: 'jlpt',
  batchSize: 80,
  searchPageSize: 24,

  filterFn: function (k, query, filters, section) {
    if (filters.bookmarks === 'starred' && !isBookmarked('kanji', k.kanji)) return false;
    if (filters.level !== 'all' && k.jlpt !== filters.level) return false;
    // Stroke count: exact, or 25 and more. Parts: every chosen part (kanji-parts.js).
    if (filters.strokes && filters.strokes !== 'all' && (filters.strokes === '25+' ? k.strokes < 25 : k.strokes !== Number(filters.strokes))) return false;
    if (filters.parts && filters.parts !== 'all') {
      var have = kanjiPartSet(k);
      if (!Array.from(filters.parts).every(function (part) { return have.has(part); })) return false;
    }
    if (window.app && window.app.activeRadical) {
      var primary = window.getPrimaryKanjiRadical(k);
      var hasRadical = k.components && k.components.some(function (c) {
        return c.radical === window.app.activeRadical;
      });
      hasRadical = hasRadical || (primary && primary.radical === window.app.activeRadical);
      if (!hasRadical) return false;
    }
    return true;
  },

  searchScoreFn: function (k, query) {
    var kanjiRank = getTextMatchRank(k.kanji, query);
    var meaningRank = getBestArrayMatchRank(k.meanings, query);
    var kunRank = getReadingFieldMatchRank(k.kun, query);
    var onRank = getReadingFieldMatchRank(k.on, query);
    var readingRank = kunRank;
    if (onRank !== null && (readingRank === null || onRank > readingRank)) readingRank = onRank;
    var exampleRank = getKanjiExampleMatchRank(k.examples, query);
    var partRank = getKanjiPartMatchRank(k, query);

    if (kanjiRank === null && meaningRank === null && readingRank === null && exampleRank === null && partRank === null) {
      return null;
    }

    var best = 0;
    if (kanjiRank === 3) best = Math.max(best, 1000);
    else if (kanjiRank === 2) best = Math.max(best, 800);
    else if (kanjiRank === 1) best = Math.max(best, 680);

    // A Latin query matches only the romaji of a reading.
    if (readingRank === 3) best = Math.max(best, isLatinQuery(query) ? ROMAJI_EXACT : 950);
    else if (readingRank === 2) best = Math.max(best, 760);
    else if (readingRank === 1) best = Math.max(best, 640);

    if (meaningRank === 3) best = Math.max(best, 900);
    else if (meaningRank === 2) best = Math.max(best, 720);
    else if (meaningRank === 1) best = Math.max(best, 600);
    if (meaningRank !== null) best = Math.max(best, meaningMatchScore(k.meanings, query, KANJI_MEANING_WEIGHTS));

    if (partRank) best = Math.max(best, 620);
    if (exampleRank === 3) best = Math.max(best, 850);
    else if (exampleRank === 2) best = Math.max(best, 540);
    else if (exampleRank === 1) best = Math.max(best, 500);

    return {
      score: best,
      isExact: best >= 850
    };
  },

  searchCompareFn: compareKanjiSearchItems,

  sortFn: function (items, sortKey) {
    items.sort(function (a, b) {
      if (sortKey === 'jlpt') {
        return compareKanjiSearchItems(a, b);
      }
      if (sortKey === 'strokes') {
        return a.strokes - b.strokes;
      }
      if (sortKey === 'alpha') {
        return a.meanings[0].toLowerCase().localeCompare(b.meanings[0].toLowerCase(), window.NIHONGO_I18N.locale);
      }
      return 0;
    });
  },

  createCard: function (k, index, section) {
    return createBaseCard('kanji-card', function (card) {
      appendElement(card, 'span', 'card-level ' + k.jlpt, k.jlpt);
      appendElement(card, 'span', 'card-kanji', k.kanji);
      appendElement(card, 'span', 'card-meaning', k.meanings[0]);
    }, index, section, k.kanji);
  },

  openDetail: function (k, dom, section) {
    document.getElementById('detail-kanji').textContent = k.kanji;
    var jlptEl = document.getElementById('detail-jlpt');
    jlptEl.textContent = k.jlpt;
    jlptEl.className = 'detail-jlpt-badge ' + k.jlpt;
    createDetailBookmark('.detail-kanji-display', 'kanji', k.kanji);

    document.getElementById('detail-meanings').textContent = k.meanings.join(', ');
    document.getElementById('detail-strokes').textContent = tr('{count} Striche', { count: k.strokes });

    // Speak button SVG (reused for readings)
    var speakSvg = getSpeakSvgHtml(14);

    function buildReadingItems(container, readings, cls) {
      container.innerHTML = readings.map(function (r) {
        return '<div class="reading-item ' + cls + '">' +
          '<div class="reading-text"><span class="kana">' + r.kana +
          '</span><span class="romaji">' + r.romaji + '</span>' +
          '<span class="reading-meaning hidden"></span>' +
          (r.rare ? '<span class="reading-note">' + tr('nur in wenigen Wörtern') + '</span>' : '') + '</div>' +
          '<button class="btn btn-icon btn-speak btn-speak-sm" title="' + tr('Aussprache') + '" data-kana="' + r.kana + '">' + speakSvg + '</button></div>';
      }).join('');
      container.querySelectorAll('.btn-speak').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (window.app) window.app.speakJP(this.getAttribute('data-kana'));
        });
      });
    }

    // Kun readings
    var detailKun = document.getElementById('detail-kun');
    if (k.kun && k.kun.length > 0) {
      buildReadingItems(detailKun, k.kun, 'kun');
    } else {
      detailKun.innerHTML = '<div class="no-reading">' + tr('Keine Kun-Lesung') + '</div>';
    }

    // On readings
    var detailOn = document.getElementById('detail-on');
    if (k.on && k.on.length > 0) {
      buildReadingItems(detailOn, k.on, 'on');
    } else {
      detailOn.innerHTML = '<div class="no-reading">' + tr('Keine On-Lesung') + '</div>';
    }

    // Components / Radicals
    var detailComponents = document.getElementById('detail-components');
    if (k.components && k.components.length > 0) {
      var radicals = getRadicalSet();
      detailComponents.innerHTML = k.components.map(function (c) {
        var isKangxi = radicals[c.radical];
        var cls = isKangxi ? 'component-tag radical-link' : 'component-tag';
        return '<button type="button" class="' + cls + '" data-radical="' + c.radical + '">' +
          '<span class="comp-radical">' + c.radical + '</span>' +
          '<span class="comp-meaning">' + c.meaning + '</span></button>';
      }).join('');

      var primaryRadical = window.getPrimaryKanjiRadical(k);
      if (primaryRadical) {
        var primaryButton = document.createElement('button');
        primaryButton.type = 'button';
        primaryButton.className = 'btn btn-pill';
        primaryButton.textContent = tr('Hauptradikal') + ': ' + primaryRadical.radical + ' · ' + primaryRadical.meaning;
        primaryButton.addEventListener('click', function () {
          if (window.app) window.app.openRadicalInTab(primaryRadical.radical);
        });
        detailComponents.prepend(primaryButton);
      }

      detailComponents.querySelectorAll('.component-tag').forEach(function (tag) {
        tag.addEventListener('click', function () {
          var radical = this.getAttribute('data-radical');
          var isKangxi = radicals[radical];
          if (isKangxi) {
            if (window.app) window.app.openRadicalInTab(radical);
          } else {
            section.closeDetail();
            if (window.app) window.app.setRadicalFilter(radical,
              tag.querySelector('.comp-meaning').textContent);
          }
        });
      });
    } else {
      detailComponents.innerHTML = '<div class="no-reading">' + tr('Keine Komponenten') + '</div>';
    }

    // Examples
    var detailExamples = document.getElementById('detail-examples');
    if (k.examples && k.examples.length > 0) {
      detailExamples.innerHTML = k.examples.map(function (ex) {
        return '<div class="example-item">' +
          '<span class="example-word">' + ex.word + '</span> ' +
          '<span class="example-reading">' + ex.reading + '</span>' +
          '<div class="example-meaning">' + ex.meaning + '</div></div>';
      }).join('');
    } else {
      detailExamples.innerHTML = '<div class="no-reading">' + tr('Keine Beispiele') + '</div>';
    }
    renderKanjiVocabulary(k, section);

    // Stroke order — reset to collapsed, clear previous SVG
    var soHeader = document.getElementById('stroke-order-header');
    var soBody = document.getElementById('stroke-order-body');
    var soContainer = document.getElementById('stroke-order-container');
    var soIcon = soHeader.querySelector('.toggle-icon');
    soBody.classList.add('collapsed');
    soIcon.classList.add('collapsed');
    soContainer.innerHTML = '';

    var codepoint = k.kanji.codePointAt(0);

    // Remove old listener by replacing node
    var newHeader = soHeader.cloneNode(true);
    soHeader.parentNode.replaceChild(newHeader, soHeader);
    soIcon = newHeader.querySelector('.toggle-icon');

    newHeader.addEventListener('click', function () {
      if (window.app) window.app.playTick();
      soBody.classList.toggle('collapsed');
      soIcon.classList.toggle('collapsed');

      // Load SVG on first expand via <object> (works with file:// protocol)
      if (!soBody.classList.contains('collapsed') && !soContainer.querySelector('.stroke-order-svg')) {
        var obj = document.createElement('object');
        obj.data = 'stroke-order/' + codepoint + '.svg';
        obj.type = 'image/svg+xml';
        obj.className = 'stroke-order-svg';

        var replayBtn = document.createElement('button');
        replayBtn.className = 'btn btn-pill stroke-order-replay';
        replayBtn.textContent = tr('Nochmal abspielen');
        replayBtn.addEventListener('click', function () {
          if (window.app) window.app.playTick();
          obj.data = 'stroke-order/' + codepoint + '.svg';
        });

        soContainer.appendChild(obj);
        soContainer.appendChild(replayBtn);
      }
    });
  }
};

// ==========================================
// === GRAMMAR CONFIG ===
// ==========================================
SECTION_CONFIGS.grammar = {
  name: 'grammar',
  dom: {
    controls: 'grammar-controls',
    grid: 'grammar-grid',
    search: 'grammar-search-input',
    clearSearch: 'grammar-clear-search',
    sort: 'grammar-sort-select',
    noResults: 'grammar-no-results',
    overlay: 'grammar-detail-overlay',
    closeBtn: 'grammar-close-detail',
    prevBtn: 'prev-grammar',
    nextBtn: 'next-grammar'
  },
  filterGroups: [
    {
      stateKey: 'bookmarks',
      selector: '.bm-noop',
      dataAttr: 'data-bm',
      defaultValue: 'all'
    },
    {
      stateKey: 'level',
      selector: '.grammar-level',
      dataAttr: 'data-glevel',
      defaultValue: 'all'
    },
    {
      stateKey: 'category',
      selector: '.grammar-cat',
      dataAttr: 'data-category',
      defaultValue: 'all'
    }
  ],
  countLabel: '{count} Grammatik',
  defaultSort: 'category',
  batchSize: 0,

  filterFn: function (g, query, filters) {
    if (filters.bookmarks === 'starred' && !isBookmarked('grammar', g.id)) return false;
    if (filters.level !== 'all' && g.level !== filters.level) return false;
    if (filters.category !== 'all' && g.category !== filters.category) return false;
    if (query) {
      var matchPattern = containsText(g.pattern, query) || grammarRomajiRank(g, query) !== null;
      var matchMeaning = containsText(g.meaning, query);
      var matchExplanation = containsText(g.explanation, query);
      var matchFormation = containsText(g.formation, query);
      var matchExample = g.examples && g.examples.some(function (ex) {
        return containsText(ex.japanese, query) || containsText(ex.german, query) || matchesRomaji(ex.romaji, query);
      });
      if (!matchPattern && !matchMeaning && !matchExplanation && !matchFormation && !matchExample) return false;
    }
    return true;
  },

  sortFn: function (items, sortKey) {
    var catOrder = { 'Partikel': 0, 'Verben': 1, 'Adjektive': 2, 'Satzstrukturen': 3, 'Keigo': 4 };
    items.sort(function (a, b) {
      if (sortKey === 'category') {
        var ca = catOrder[a.category] !== undefined ? catOrder[a.category] : 9;
        var cb = catOrder[b.category] !== undefined ? catOrder[b.category] : 9;
        if (ca !== cb) return ca - cb;
        return a.pattern.localeCompare(b.pattern, 'ja');
      }
      if (sortKey === 'level') {
        var la = LEVEL_ORDER[a.level] !== undefined ? LEVEL_ORDER[a.level] : 9;
        var lb = LEVEL_ORDER[b.level] !== undefined ? LEVEL_ORDER[b.level] : 9;
        if (la !== lb) return la - lb;
        return a.pattern.localeCompare(b.pattern, 'ja');
      }
      if (sortKey === 'alpha') {
        return a.pattern.localeCompare(b.pattern, 'ja');
      }
      return 0;
    });
  },

  createCard: function (g, index, section) {
    var exampleText = '';
    if (g.examples && g.examples.length > 0) {
      exampleText = g.examples[0].japanese;
    }

    var card = createBaseCard('grammar-card', function (root) {
      var header = appendElement(root, 'div', 'grammar-card-header');
      appendElement(header, 'span', 'grammar-card-pattern', g.pattern);
      var badges = appendElement(header, 'div', 'grammar-card-badges');
      appendElement(badges, 'span', 'card-level ' + g.level, g.level);
      appendElement(badges, 'span', 'grammar-card-category ' + g.category, tr(g.category));
      appendElement(root, 'div', 'grammar-card-meaning', g.meaning);
      if (exampleText) appendElement(root, 'div', 'grammar-card-example', exampleText);
    }, index, section, g.id);
    return card;
  },

  openDetail: function (g, dom, section) {
    document.getElementById('grammar-detail-pattern').textContent = g.pattern;
    var levelBadge = document.getElementById('grammar-detail-level');
    levelBadge.textContent = g.level;
    levelBadge.className = 'detail-jlpt-badge ' + g.level;
    var catBadge = document.getElementById('grammar-detail-category');
    catBadge.textContent = tr(g.category);
    catBadge.className = 'grammar-category-badge ' + g.category;
    document.getElementById('grammar-detail-meaning').textContent = g.meaning;
    document.getElementById('grammar-detail-formation').textContent = g.formation;
    setProse(document.getElementById('grammar-detail-explanation'), g.explanation);

    renderExamplesOrEmpty('grammar-detail-examples', g.examples);
    toggleNotes('grammar-detail-notes-section', 'grammar-detail-notes', g.notes);

    // Related grammar
    var relatedSection = document.getElementById('grammar-detail-related-section');
    var relatedEl = document.getElementById('grammar-detail-related');
    if (g.related && g.related.length > 0) {
      relatedEl.innerHTML = g.related.map(function (relId) {
        var relGrammar = section.allItems.find(function (item) { return item.id === relId; });
        if (!relGrammar) return '';
        return '<button class="grammar-related-tag" data-id="' + relId + '">' + relGrammar.pattern + '</button>';
      }).filter(function (s) { return s.length > 0; }).join('');

      relatedEl.querySelectorAll('.grammar-related-tag').forEach(function (tag) {
        tag.addEventListener('click', function () {
          var target = this.getAttribute('data-id');
          window.app.workspace.openRelated(section.name, function (item) { return item.id === target; });
        });
      });

      relatedSection.classList.remove('hidden');
    } else {
      relatedSection.classList.add('hidden');
    }
    renderGrammarLessons(g, section);
  }
};

// The lessons that teach a grammar point (their grammarIds, grammar-lessons.js). The lessons load
// with the first card that needs them; the section stays hidden until then and when there are none.
function renderGrammarLessons(g, section) {
  var wrapper = document.getElementById('grammar-detail-lessons-section');
  var list = document.getElementById('grammar-detail-lessons');
  if (!wrapper || !list) return;
  function draw() {
    var lessons = (window.GRAMMAR_LESSONS || []).filter(function (lesson) { return (lesson.grammarIds || []).indexOf(g.id) !== -1; });
    list.textContent = '';
    wrapper.classList.toggle('hidden', !lessons.length);
    lessons.forEach(function (lesson) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'grammar-lesson-link';
      appendElement(button, 'span', 'grammar-lesson-number', tr('Lektion {number}', { number: lesson.number }));
      appendElement(button, 'span', 'grammar-lesson-title', lesson.title);
      appendElement(button, 'span', 'grammar-lesson-subtitle', lesson.level + ' · ' + lesson.subtitle);
      button.addEventListener('click', function () { openLessonFromGrammar(lesson.id); });
      list.appendChild(button);
    });
  }
  if (window.__grammarLessonsInitialized) { draw(); return; }
  wrapper.classList.add('hidden');
  if (!window.app || !window.app.ensureGrammarLessonsLoaded) return;
  window.app.ensureGrammarLessonsLoaded().then(function () {
    var current = section.selectedItem || section.filteredItems[section.currentDetailIndex];
    if (section.isOverlayOpen() && current && current.id === g.id) draw();
  }).catch(function () {});
}

function openLessonFromGrammar(id) {
  window.app.workspace.dismiss();
  window.app.ensureGrammarLessonsLoaded().then(function () {
    window.Lessons.setView('lessons', true);
    window.Lessons.open(id);
  }).catch(function () {});
}

// Level evidence from the vocabulary-level calibration (scripts/build-vocabulary-levels.cjs).
// Cards without a recorded basis count as estimates.
var VOCAB_LEVEL_BASIS_LABELS = {
  textbook: 'Lehrbuch',
  list: 'JLPT-Wortliste (J. Waller)',
  suru: 'Abgeleitet vom Grundwort',
  compound: 'Aus den Bestandteilen abgeleitet',
  frequency: 'Häufigkeitsdaten (wordfreq)',
  editorial: 'Redaktionelle Einstufung',
  phrase: 'Wie die längere Form'
};

function isEstimatedVocabLevel(v) {
  // An editorial level is reviewed but rests on no source, so it counts with the estimates.
  return !v.levelBasis || v.levelBasis === 'estimate' || v.levelBasis === 'editorial';
}

function renderVocabLevelSource(v) {
  var el = document.getElementById('vocab-detail-level-source');
  if (!el) return;
  el.textContent = '';
  el.classList.toggle('estimated', isEstimatedVocabLevel(v));
  if (isEstimatedVocabLevel(v)) {
    el.textContent = tr('Level {level} geschätzt – keine Quelle bestätigt es.', { level: v.level });
    return;
  }
  el.textContent = tr('Level-Quelle') + ': ' + (v.levelNote || tr(VOCAB_LEVEL_BASIS_LABELS[v.levelBasis] || ''));
}

// ==========================================
// === VOCAB CONFIG ===
// ==========================================
SECTION_CONFIGS.vocab = {
  name: 'vocab',
  dom: {
    controls: 'vocab-controls',
    grid: 'vocab-grid',
    search: 'vocab-search-input',
    clearSearch: 'vocab-clear-search',
    sort: 'vocab-sort-select',
    noResults: 'vocab-no-results',
    overlay: 'vocab-detail-overlay',
    closeBtn: 'vocab-close-detail',
    prevBtn: 'prev-vocab',
    nextBtn: 'next-vocab'
  },
  filterGroups: [
    {
      stateKey: 'bookmarks',
      selector: '.bm-noop',
      dataAttr: 'data-bm',
      defaultValue: 'all'
    },
    {
      stateKey: 'level',
      selector: '.vocab-level',
      dataAttr: 'data-vlevel',
      defaultValue: 'all'
    },
    {
      stateKey: 'type',
      selector: '.vtype-noop',
      dataAttr: 'data-vtype',
      defaultValue: 'all'
    },
    {
      stateKey: 'evidence',
      selector: '.vevidence-noop',
      dataAttr: 'data-vevidence',
      defaultValue: 'all'
    }
  ],
  countLabel: '{count} Vokabeln',
  defaultSort: 'level',
  batchSize: 100,
  searchPageSize: 32,

  filterFn: function (v, query, filters) {
    if (filters.bookmarks === 'starred' && !isBookmarked('vocab', getItemId(v, v.word + '|' + (v.reading || '')))) return false;
    if (filters.level !== 'all' && v.level !== filters.level) return false;
    if (filters.type !== 'all' && v.type !== filters.type) return false;
    if (filters.evidence === 'backed' && isEstimatedVocabLevel(v)) return false;
    if (filters.evidence === 'estimate' && !isEstimatedVocabLevel(v)) return false;
    return true;
  },

  searchScoreFn: function (v, query, section) {
    var wordRank = getTextMatchRank(v.word, query);
    (v.aliases || []).forEach(function (alias) {
      var aliasRank = getTextMatchRank(alias, query);
      if (aliasRank !== null && (wordRank === null || aliasRank > wordRank)) wordRank = aliasRank;
    });
    // Another spelling from JMdict, typed in full (呑む for 飲む): just below the headword itself.
    if (wordRank !== 3 && vocabSpellingMatch(v, query)) return { score: 990, isExact: true };
    var readingRank = getTextMatchRank(v.reading, query);
    var romajiRank = getRomajiMatchRank(v.romaji, query);
    var meaningRank = getTextMatchRank(v.meaning, query);
    var categoryRank = getTextMatchRank(tr(v.category || ''), query);
    // An inflected form (食べられなかった) finds its dictionary form (japanese-lookup.js).
    var inflection = window.NIHONGO_LOOKUP && section ? window.NIHONGO_LOOKUP.inflection(v, query, section.allItems) : null;
    var synonym = synonymMatch(v, query), suruScore = suruMeaningScore(v, query);

    if (wordRank === null && readingRank === null && romajiRank === null && meaningRank === null && categoryRank === null && !inflection &&
      !synonym && !suruScore) {
      return null;
    }

    var best = Math.max(inflection ? inflection.score : 0, synonym ? synonym.score : 0, suruScore);
    if (wordRank === 3) best = Math.max(best, 1000);
    else if (wordRank === 2) best = Math.max(best, 800);
    else if (wordRank === 1) best = Math.max(best, 620);

    if (readingRank === 3) best = Math.max(best, 950);
    else if (readingRank === 2) best = Math.max(best, 760);
    else if (readingRank === 1) best = Math.max(best, 600);

    if (romajiRank === 3) best = Math.max(best, ROMAJI_EXACT);
    else if (romajiRank === 2) best = Math.max(best, 740);
    else if (romajiRank === 1) best = Math.max(best, 580);

    if (meaningRank === 3) best = Math.max(best, 900);
    else if (meaningRank === 2) best = Math.max(best, 700);
    else if (meaningRank === 1) best = Math.max(best, 560);
    // By words and senses: "take" is exact for "to take, to pick up; to remove" (取る).
    if (meaningRank !== null) best = Math.max(best, meaningMatchScore(v.meaning, query, VOCAB_MEANING_WEIGHTS));

    if (categoryRank === 3) best = Math.max(best, 500);
    else if (categoryRank === 2) best = Math.max(best, 460);
    else if (categoryRank === 1) best = Math.max(best, 420);

    return {
      score: best,
      isExact: best >= 900
    };
  },

  searchCompareFn: compareVocabSearchItems,

  sortFn: function (items, sortKey) {
    var types = getAppConstants().VOCAB_TYPES;
    var typeOrder = {};
    for (var i = 0; i < types.length; i++) typeOrder[types[i]] = i;
    items.sort(function (a, b) {
      if (sortKey === 'level') {
        var la = LEVEL_ORDER[a.level] !== undefined ? LEVEL_ORDER[a.level] : 9;
        var lb = LEVEL_ORDER[b.level] !== undefined ? LEVEL_ORDER[b.level] : 9;
        if (la !== lb) return la - lb;
        return a.word.localeCompare(b.word, 'ja');
      }
      if (sortKey === 'type') {
        var ta = typeOrder[a.type] !== undefined ? typeOrder[a.type] : 9;
        var tb = typeOrder[b.type] !== undefined ? typeOrder[b.type] : 9;
        if (ta !== tb) return ta - tb;
        return a.word.localeCompare(b.word, 'ja');
      }
      if (sortKey === 'category') {
        var ca = tr(a.category || '').localeCompare(tr(b.category || ''), window.NIHONGO_I18N.locale);
        if (ca !== 0) return ca;
        return a.word.localeCompare(b.word, 'ja');
      }
      if (sortKey === 'alpha') {
        return a.meaning.localeCompare(b.meaning, window.NIHONGO_I18N.locale);
      }
      return 0;
    });
  },

  createCard: function (v, index, section) {
    return createBaseCard('vocab-card', function (root) {
      var header = appendElement(root, 'div', 'vocab-card-header');
      appendElement(header, 'span', 'vocab-card-word', v.word);
      var badges = appendElement(header, 'div', 'vocab-card-badges');
      var level = appendElement(badges, 'span', 'card-level ' + v.level + (isEstimatedVocabLevel(v) ? ' estimated' : ''), v.level);
      if (isEstimatedVocabLevel(v)) level.title = tr('Geschätztes Level');
      appendElement(badges, 'span', 'vocab-type-badge ' + v.type, tr(v.type));

      var reading = appendElement(root, 'div', 'vocab-card-reading', v.reading || '');
      if (getVocabularyPitchConfidence(v).verified) {
        appendElement(reading, 'span', 'pitch-badge', getPitchLabel(v.pitch, getPitchMorae(v.reading || '').length));
      }

      appendElement(root, 'div', 'vocab-card-meaning', v.meaning);
    }, index, section, getItemId(v, v.word + '|' + (v.reading || '')));
  },

  openDetail: function (v, dom, section) {
    document.getElementById('vocab-detail-word').textContent = v.word;
    var levelBadge = document.getElementById('vocab-detail-level');
    levelBadge.textContent = v.level;
    levelBadge.className = 'detail-jlpt-badge ' + v.level + (isEstimatedVocabLevel(v) ? ' estimated' : '');
    levelBadge.title = isEstimatedVocabLevel(v) ? tr('Geschätztes Level') : '';
    renderVocabLevelSource(v);
    var typeBadge = document.getElementById('vocab-detail-type');
    typeBadge.textContent = tr(v.type);
    typeBadge.className = 'vocab-type-badge ' + v.type;
    var grammarBadge = document.getElementById('vocab-detail-grammar');
    var grammarLabel = vocabGrammarLabel(v);
    grammarBadge.textContent = grammarLabel;
    grammarBadge.classList.toggle('hidden', !grammarLabel);

    // Speak button
    createSpeakButton('.vocab-detail-header', v);
    createDetailBookmark('.vocab-detail-header', 'vocab', getItemId(v, v.word + '|' + (v.reading || '')));

    document.getElementById('vocab-detail-reading').textContent = v.reading || '';
    renderVocabPitch(v);
    document.getElementById('vocab-detail-romaji').textContent = v.romaji || '';
    document.getElementById('vocab-detail-meaning').textContent = v.meaning;
    document.getElementById('vocab-detail-category-line').textContent =
      tr('Kategorie') + ': ' + (tr(v.category || '') || '\u2014');
    // Other spellings: the card's aliases and the forms JMdict lists (search-only forms stay hidden).
    var spellingLine = document.getElementById('vocab-detail-spellings');
    var otherSpellings = (v.aliases || []).concat(v.spellings || []).filter(function (s, i, all) { return s !== v.word && all.indexOf(s) === i; });
    spellingLine.textContent = '';
    spellingLine.classList.toggle('hidden', !otherSpellings.length);
    if (otherSpellings.length) {
      spellingLine.appendChild(document.createTextNode(tr('Auch geschrieben') + ': '));
      appendElement(spellingLine, 'span', '', otherSpellings.join('\u3001')).lang = 'ja';
    }

    // Examples and notes arrive in the background after the list (vocab-runtime-details.js).
    if (window.app && window.app.ensureVocabDetailsLoaded && !window.app.vocabDetailsLoaded) {
      var examplesEl = document.getElementById('vocab-detail-examples');
      examplesEl.textContent = tr('Beispiele werden geladen...');
      toggleNotes('vocab-detail-notes-section', 'vocab-detail-notes', '');
      window.app.ensureVocabDetailsLoaded().then(function () {
        if (!section.isOverlayOpen()) return;
        var current = section.selectedItem || section.filteredItems[section.currentDetailIndex];
        if (!current || current.id !== v.id) return;
        renderExamplesOrEmpty('vocab-detail-examples', current.examples);
        toggleNotes('vocab-detail-notes-section', 'vocab-detail-notes', current.notes);
        renderVocabLevelSource(current);
        // Pitch notes, base and part accents travel with the details.
        renderVocabPitch(current);
      }).catch(function () {
        examplesEl.textContent = tr('Beispiele konnten nicht geladen werden.') + ' ';
        var retry = appendElement(examplesEl, 'button', '', tr('Erneut versuchen'));
        retry.onclick = function () { section.config.openDetail(v, dom, section); window.app.workspace.accessibleContent(dom.overlay); };
      });
    } else {
      renderExamplesOrEmpty('vocab-detail-examples', v.examples);
      toggleNotes('vocab-detail-notes-section', 'vocab-detail-notes', v.notes);
    }

    renderVocabRelations(v, section);

    // Kanji links (O(1) lookup via index)
    var kanjiSection = document.getElementById('vocab-detail-kanji-section');
    var kanjiLinksEl = document.getElementById('vocab-detail-kanji-links');
    var kanjiChars = [];
    var kanjiIndex = getKanjiByChar();

    var spelling = kanjiSpelling(v);
    for (var i = 0; i < spelling.length; i++) {
      var ch = spelling[i];
      if (ch.charCodeAt(0) >= 0x4E00 && ch.charCodeAt(0) <= 0x9FFF) {
        var found = kanjiIndex[ch];
        if (found && kanjiChars.indexOf(found) === -1) kanjiChars.push(found);
      }
    }

    if (kanjiChars.length > 0) {
      renderKanjiTags(kanjiLinksEl, kanjiChars);
      attachKanjiNavigation(kanjiLinksEl, section);
      kanjiSection.classList.remove('hidden');
    } else if (window.app && window.app.sections.kanji && !window.app.sections.kanji.isLoaded) {
      kanjiSection.classList.remove('hidden');
      kanjiLinksEl.innerHTML = '<span style="color:var(--text-secondary);font-size:0.9rem;">' + tr('Kanji-Links werden geladen...') + '</span>';
      window.app.ensureSectionLoaded('kanji').then(function () {
        if (!section.isOverlayOpen()) return;
        var current = section.selectedItem || section.filteredItems[section.currentDetailIndex];
        if (!current || current.word !== v.word || current.reading !== v.reading) return;
        var lookup = getKanjiByChar();
        var chars = Array.from(new Set(Array.from(kanjiSpelling(current)))).map(function (ch) { return lookup[ch]; }).filter(Boolean);
        renderKanjiTags(kanjiLinksEl, chars);
        attachKanjiNavigation(kanjiLinksEl, section);
        kanjiSection.classList.toggle('hidden', !chars.length);
      }).catch(function () {
        kanjiLinksEl.textContent = tr('Kanji-Verweise konnten nicht geladen werden.') + ' ';
        var retry = appendElement(kanjiLinksEl, 'button', '', tr('Erneut versuchen'));
        retry.onclick = function () { section.config.openDetail(v, dom, section); window.app.workspace.accessibleContent(dom.overlay); };
      });
    } else {
      kanjiSection.classList.add('hidden');
    }

    // --- Conjugation section (verbs only) ---
    var conjSection = document.getElementById('vocab-conjugation-section');
    var conjHeader = document.getElementById('conjugation-header');
    var conjBody = document.getElementById('conjugation-body');
    var conjContainer = document.getElementById('conjugation-container');
    var conjGroupBadge = document.getElementById('conjugation-group-badge');

    if (window.resolveVocabVerbConjugation) {
      var resolved = window.resolveVocabVerbConjugation(v);
      var result = resolved && resolved.result;
      if (result && result.forms) {
        conjSection.classList.remove('hidden');

        // Reset to collapsed state
        conjBody.classList.add('collapsed');
        var conjIcon = conjHeader.querySelector('.toggle-icon');
        conjIcon.classList.add('collapsed');
        conjContainer.innerHTML = '';

        // Show verb group badge
        conjGroupBadge.textContent = result.groupLabel;
        conjGroupBadge.className = 'conjugation-group-badge ' + result.group;

        // Clone header to remove old listeners (same pattern as stroke order)
        var newConjHeader = conjHeader.cloneNode(true);
        conjHeader.parentNode.replaceChild(newConjHeader, conjHeader);
        var newConjIcon = newConjHeader.querySelector('.toggle-icon');

        newConjHeader.addEventListener('click', function () {
          if (window.app) window.app.playTick();
          conjBody.classList.toggle('collapsed');
          newConjIcon.classList.toggle('collapsed');

          // Lazy-load conjugation table on first expand
          if (!conjBody.classList.contains('collapsed') && !conjContainer.querySelector('.conjugation-table')) {
            var speakSvg = getSpeakSvgHtml(14);

            var forms = result.forms;
            var basicKeys = ['dictionary','polite','negative','negPolite','past','pastPolite','pastNeg','pastNegPolite','te'];
            var advancedKeys = ['potential','passive','causative','causPas','conditional','conditionalTara','volitional','volPolite','imperative','prohibitive'];

            function buildConjGroup(title, keys) {
              var html = '<div class="conjugation-group">';
              html += '<h4 class="conjugation-group-title">' + title + '</h4>';
              html += '<table class="conjugation-table"><tbody>';
              for (var i = 0; i < keys.length; i++) {
                var f = forms[keys[i]];
                if (!f) continue;
                html += '<tr data-conjugation-form="' + keys[i] + '">' +
                  '<td class="conj-label">' + tr(f.label) + '</td>' +
                  '<td class="conj-form">' + [f.japanese].concat(f.acceptedVariants || []).join(' / ') + '</td>' +
                  '<td class="conj-speak"><button class="btn btn-icon btn-speak btn-speak-sm" title="' + tr('Aussprache') + '" aria-label="' + tr('Aussprache anhören') + '" data-text="' + f.japanese + '">' + speakSvg + '</button></td>' +
                '</tr>';
              }
              html += '</tbody></table></div>';
              return html;
            }

            conjContainer.innerHTML = buildConjGroup(tr('Grundformen'), basicKeys) + buildConjGroup(tr('Erweiterte Formen'), advancedKeys);

            // Wire up speak buttons
            conjContainer.querySelectorAll('.btn-speak').forEach(function (btn) {
              btn.addEventListener('click', function (e) {
                e.stopPropagation();
                if (window.app) window.app.speakJP(this.getAttribute('data-text'));
              });
            });
          }
        });
      } else {
        conjSection.classList.add('hidden');
      }
    } else {
      conjSection.classList.add('hidden');
    }
  }
};

// ==========================================
// === COUNTERS CONFIG ===
// ==========================================
SECTION_CONFIGS.counters = {
  name: 'counters',
  dom: {
    controls: 'counters-controls',
    grid: 'counters-grid',
    search: 'counters-search-input',
    clearSearch: 'counters-clear-search',
    noResults: 'counters-no-results',
    overlay: 'counter-detail-overlay',
    closeBtn: 'counter-close-detail',
    prevBtn: 'prev-counter',
    nextBtn: 'next-counter'
  },
  filterGroups: [
    {
      stateKey: 'bookmarks',
      selector: '.bm-noop',
      dataAttr: 'data-bm',
      defaultValue: 'all'
    },
    {
      stateKey: 'level',
      selector: '.counter-level',
      dataAttr: 'data-clevel',
      defaultValue: 'all'
    },
    {
      stateKey: 'category',
      selector: '.ccat-noop',
      dataAttr: 'data-ccat',
      defaultValue: 'all'
    }
  ],
  countLabel: '{count} Zählwörter',
  defaultSort: null,
  batchSize: 0,

  onTabActivate: function (section) {
    if (!section.initialized) {
      if (window.app && typeof window.app.renderBasicNumbers === 'function') {
        window.app.renderBasicNumbers();
      }
      section.initialized = true;
    }
  },

  filterFn: function (c, query, filters) {
    if (filters.bookmarks === 'starred' && !isBookmarked('counters', c.id)) return false;
    if (filters.level !== 'all' && c.level !== filters.level) return false;
    if (filters.category !== 'all' && c.category !== filters.category) return false;
    if (query) {
      var matchKanji = c.kanji.indexOf(query) !== -1;
      var matchReading = c.reading.indexOf(query) !== -1;
      var matchRomaji = matchesRomaji(c.romaji, query);
      var matchMeaning = containsText(c.meaning, query);
      var matchUsage = containsText(c.usage, query);
      var matchCounts = c.counts && c.counts.some(function (ct) {
        return ct.reading.indexOf(query) !== -1 || matchesRomaji(ct.romaji, query) || ct.kanji.indexOf(query) !== -1;
      });
      if (!matchKanji && !matchReading && !matchRomaji && !matchMeaning && !matchUsage && !matchCounts) return false;
    }
    return true;
  },

  sortFn: null,

  createCard: function (c, index, section) {
    return createBaseCard('counter-card', function (root) {
      var header = appendElement(root, 'div', 'counter-card-header');
      appendElement(header, 'span', 'counter-card-kanji', c.kanji);
      appendElement(header, 'span', 'counter-card-badge ' + c.category, tr(c.category));
      appendElement(root, 'div', 'counter-card-reading', c.reading + ' (' + c.romaji + ')');
      appendElement(root, 'div', 'counter-card-meaning', c.meaning);

      if (c.counts) {
        var preview = appendElement(root, 'div', 'counter-card-preview');
        var previews = c.counts.slice(0, 5);
        for (var i = 0; i < previews.length; i++) {
          var cls = previews[i].shift ? 'counter-card-preview-item has-shift' : 'counter-card-preview-item';
          appendElement(preview, 'span', cls, previews[i].kanji);
        }
      }
    }, index, section, c.id);
  },

  openDetail: function (c, dom, section) {
    document.getElementById('counter-detail-kanji').textContent = c.kanji;
    var catBadge = document.getElementById('counter-detail-cat');
    catBadge.textContent = tr(c.category);
    catBadge.className = 'counter-category-badge ' + c.category;

    document.getElementById('counter-detail-reading').textContent = c.reading + ' (' + c.romaji + ')';
    document.getElementById('counter-detail-meaning').textContent = c.meaning;
    setProse(document.getElementById('counter-detail-usage'), c.usage);

    // Question word
    var questionEl = document.getElementById('counter-detail-question');
    if (c.questionWord) {
      questionEl.innerHTML =
        '<span class="counter-question-kanji">' + c.questionWord.kanji + '</span>' +
        '<span class="counter-question-reading">' + c.questionWord.reading + '</span>' +
        '<span class="counter-question-romaji">' + c.questionWord.romaji + '</span>';
    } else {
      questionEl.innerHTML = '';
    }

    // Count table
    var tableEl = document.getElementById('counter-detail-table');
    if (c.counts && c.counts.length > 0) {
      var tableHtml = '<table class="counter-table">' +
        '<thead><tr><th>#</th><th>Kanji</th><th>' + tr('Lesung') + '</th><th>Romaji</th></tr></thead><tbody>';
      c.counts.forEach(function (ct) {
        var rowClass = ct.shift ? ' class="shift-row"' : '';
        var readingHtml = ct.shift
          ? '<span class="shift-highlight">' + ct.reading + '</span>'
          : ct.reading;
        tableHtml += '<tr' + rowClass + '>' +
          '<td class="ct-num">' + ct.num + '</td>' +
          '<td class="ct-kanji">' + ct.kanji + '</td>' +
          '<td class="ct-reading">' + readingHtml + '</td>' +
          '<td class="ct-romaji">' + ct.romaji + '</td>' +
        '</tr>';
      });
      tableHtml += '</tbody></table>';
      if (c.counts.some(function (ct) { return ct.shift; })) {
        tableHtml += '<p class="counter-table-note">' + tr('Hervorgehoben: Formen mit Lautänderung oder unregelmäßiger Lesung.') + '</p>';
      }
      tableEl.innerHTML = tableHtml;
    } else {
      tableEl.innerHTML = '';
    }

    // Special counts
    var specialSection = document.getElementById('counter-detail-special-section');
    var specialEl = document.getElementById('counter-detail-special');
    if (c.specialCounts && c.specialCounts.length > 0) {
      specialEl.innerHTML = c.specialCounts.map(function (sc) {
        return '<div class="counter-special-item">' +
          '<span class="cs-kanji">' + sc.kanji + '</span>' +
          '<span class="cs-reading">' + sc.reading + '</span>' +
          '<span class="cs-romaji">' + sc.romaji + '</span>' +
          (sc.note ? '<span class="cs-note">' + sc.note + '</span>' : '') +
        '</div>';
      }).join('');
      specialSection.classList.remove('hidden');
    } else {
      specialSection.classList.add('hidden');
    }

    renderExamplesOrEmpty('counter-detail-examples', c.examples);
    toggleNotes('counter-detail-notes-section', 'counter-detail-notes', c.notes);
  }
};

// ==========================================
// === RADICALS CONFIG ===
// ==========================================
SECTION_CONFIGS.radicals = {
  name: 'radicals',
  dom: {
    controls: 'radicals-controls',
    grid: 'radicals-grid',
    search: 'radicals-search-input',
    clearSearch: 'radicals-clear-search',
    noResults: 'radicals-no-results',
    overlay: 'radical-detail-overlay',
    closeBtn: 'radical-close-detail',
    prevBtn: 'prev-radical',
    nextBtn: 'next-radical'
  },
  filterGroups: [
    {
      stateKey: 'bookmarks',
      selector: '.bm-noop',
      dataAttr: 'data-bm',
      defaultValue: 'all'
    },
    {
      stateKey: 'strokes',
      selector: '.radical-stroke',
      dataAttr: 'data-rstrokes',
      defaultValue: 'all'
    }
  ],
  countLabel: '{count} Radikale',
  defaultSort: null,
  batchSize: 0,

  filterFn: function (r, query, filters) {
    if (filters.bookmarks === 'starred' && !isBookmarked('radicals', '' + r.number)) return false;
    if (filters.strokes !== 'all') {
      if (filters.strokes === '9') {
        if (r.strokes < 9) return false;
      } else {
        if (r.strokes !== parseInt(filters.strokes)) return false;
      }
    }
    if (query) {
      var matchRadical = r.radical.indexOf(query) !== -1;
      var matchMeaning = containsText(r.meaning, query);
      var matchReading = r.reading.indexOf(query) !== -1;
      var matchRomaji = matchesRomaji(r.romaji, query);
      var matchNumber = ('' + r.number) === query;
      var matchExplanation = containsText(r.explanation, query);
      if (!matchRadical && !matchMeaning && !matchReading && !matchRomaji && !matchNumber && !matchExplanation) return false;
    }
    return true;
  },

  sortFn: null,

  createCard: function (r, index, section) {
    return createBaseCard('radical-card', function (card) {
      appendElement(card, 'span', 'radical-card-number', '#' + r.number);
      appendElement(card, 'span', 'radical-card-strokes', r.strokes + '\u753B');
      appendElement(card, 'span', 'radical-card-char', r.radical);
      appendElement(card, 'span', 'radical-card-meaning', r.meaning);
      appendElement(card, 'span', 'radical-card-reading', r.reading);
    }, index, section, '' + r.number);
  },

  openDetail: function (r, dom, section) {
    document.getElementById('radical-detail-char').textContent = r.radical;
    document.getElementById('radical-detail-number').textContent = tr('#{number} von {total}', { number: r.number, total: getAppConstants().CANONICAL_RADICAL_COUNT });
    document.getElementById('radical-detail-meaning').textContent = r.meaning;
    document.getElementById('radical-detail-reading').innerHTML =
      r.reading + '<span class="romaji"> (' + r.romaji + ')</span>';
    document.getElementById('radical-detail-strokes').textContent = tr('{count} Striche', { count: r.strokes });

    // Explanation
    var explanationEl = document.getElementById('radical-detail-explanation');
    if (r.explanation) {
      explanationEl.textContent = r.explanation;
      explanationEl.style.display = '';
    } else {
      explanationEl.style.display = 'none';
    }

    // Find kanji that use this radical (O(1) lookup via index)
    renderRadicalExamples(r, section);
    var kanjiList = document.getElementById('radical-detail-kanji-list');
    var matchingKanji = getKanjiByRadical()[r.radical] || [];

    if (matchingKanji.length > 0) {
      renderKanjiTags(kanjiList, matchingKanji);
      attachKanjiNavigation(kanjiList, section);
    } else if (window.app && window.app.sections.kanji && !window.app.sections.kanji.isLoaded) {
      kanjiList.innerHTML = '<span style="color:var(--text-secondary);font-size:0.9rem;">' + tr('Kanji werden geladen...') + '</span>';
      window.app.ensureSectionLoaded('kanji').then(function () {
        if (!section.isOverlayOpen()) return;
        var current = section.selectedItem || section.filteredItems[section.currentDetailIndex];
        if (!current || current.number !== r.number) return;
        renderRadicalExamples(r, section);
        var loadedKanji = getKanjiByRadical()[r.radical] || [];
        if (loadedKanji.length) {
          renderKanjiTags(kanjiList, loadedKanji);
          attachKanjiNavigation(kanjiList, section);
        } else {
          kanjiList.textContent = tr('Für dieses Hauptradikal sind hier keine Kanji-Einträge hinterlegt.');
        }
      }).catch(function () {
        kanjiList.textContent = tr('Kanji-Verweise konnten nicht geladen werden.') + ' ';
        var retry = appendElement(kanjiList, 'button', '', tr('Erneut versuchen'));
        retry.onclick = function () { section.config.openDetail(r, dom, section); };
      });
    } else {
      kanjiList.innerHTML = '<span style="color:var(--text-secondary);font-size:0.9rem;">' + tr('Keine Kanji mit diesem Radikal in der Datenbank gefunden.') + '</span>';
    }
  }
};

// ==========================================
// === ONOMATOPOEIA CONFIG ===
// ==========================================
SECTION_CONFIGS.onomatopoeia = {
  name: 'onomatopoeia',
  dom: {
    controls: 'ono-controls',
    grid: 'ono-grid',
    search: 'ono-search-input',
    clearSearch: 'ono-clear-search',
    sort: 'ono-sort-select',
    noResults: 'ono-no-results',
    overlay: 'ono-detail-overlay',
    closeBtn: 'ono-close-detail',
    prevBtn: 'prev-ono',
    nextBtn: 'next-ono'
  },
  filterGroups: [
    {
      stateKey: 'bookmarks',
      selector: '.bm-noop',
      dataAttr: 'data-bm',
      defaultValue: 'all'
    },
    {
      stateKey: 'level',
      selector: '.ono-level',
      dataAttr: 'data-olevel',
      defaultValue: 'all'
    },
    {
      stateKey: 'category',
      selector: '.ono-cat',
      dataAttr: 'data-ocat',
      defaultValue: 'all'
    },
  ],
  countLabel: '{count} Lautmalerei',
  defaultSort: 'category',
  batchSize: 0,

  filterFn: function (o, query, filters) {
    if (filters.bookmarks === 'starred' && !isBookmarked('onomatopoeia', getItemId(o, o.word))) return false;
    if (filters.level !== 'all' && o.level !== filters.level) return false;
    if (filters.category !== 'all' && o.category !== filters.category && (o.tags || []).indexOf(filters.category) === -1) return false;
    if (query) {
      var matchWord = o.word.indexOf(query) !== -1;
      var normalizedQuery = normalizeOnomatopoeia(query);
      matchWord = matchWord || [o.word, o.reading].concat(o.aliases || []).some(function (word) {
        return normalizeOnomatopoeia(word || '').indexOf(normalizedQuery) !== -1;
      });
      var matchReading = o.reading && o.reading.indexOf(query) !== -1;
      var matchRomaji = matchesRomaji(o.romaji, query);
      var matchMeaning = containsText(o.meaning, query);
      var matchExplanation = containsText(o.explanation, query);
      var matchExample = o.examples && o.examples.some(function (ex) {
        return ex.japanese.indexOf(query) !== -1 || containsText(ex.german, query) || matchesRomaji(ex.romaji, query);
      });
      if (!matchWord && !matchReading && !matchRomaji && !matchMeaning && !matchExplanation && !matchExample) return false;
    }
    return true;
  },

  sortFn: function (items, sortKey) {
    var catOrder = { 'Geräusche': 0, 'Zustände': 1, 'Gefühle': 2, 'Bewegung': 3 };
    var patOrder = { 'ABAB': 0, 'ABっと': 1, 'Andere': 2 };
    items.sort(function (a, b) {
      if (sortKey === 'category') {
        var ca = catOrder[a.category] !== undefined ? catOrder[a.category] : 9;
        var cb = catOrder[b.category] !== undefined ? catOrder[b.category] : 9;
        if (ca !== cb) return ca - cb;
        return a.word.localeCompare(b.word, 'ja');
      }
      if (sortKey === 'alpha') {
        return a.meaning.localeCompare(b.meaning, window.NIHONGO_I18N.locale);
      }
      if (sortKey === 'pattern') {
        var pa = patOrder[a.pattern] !== undefined ? patOrder[a.pattern] : 9;
        var pb = patOrder[b.pattern] !== undefined ? patOrder[b.pattern] : 9;
        if (pa !== pb) return pa - pb;
        return a.word.localeCompare(b.word, 'ja');
      }
      return 0;
    });
  },

  createCard: function (o, index, section) {
    return createBaseCard('ono-card', function (root) {
      var header = appendElement(root, 'div', 'ono-card-header');
      appendElement(header, 'span', 'ono-card-word', o.word);
      var badges = appendElement(header, 'div', 'ono-card-badges');
      appendElement(badges, 'span', 'ono-category-badge ' + o.category, tr(o.category));
      if (o.pattern) appendElement(badges, 'span', 'ono-pattern-badge-sm', tr(o.pattern));

      var reading = appendElement(root, 'div', 'ono-card-reading', o.reading || '');
      if (o.pitch !== undefined && o.pitch !== null && o.pitch >= 0) {
        appendElement(reading, 'span', 'pitch-badge', getPitchLabel(o.pitch, getPitchMorae(o.reading || '').length));
      }

      appendElement(root, 'div', 'ono-card-meaning', o.meaning);
      if (o.tags && o.tags.length) appendElement(root, 'div', 'ono-card-reading', o.tags.map(function (tag) { return tr(tag); }).join(' · '));
    }, index, section, getItemId(o, o.word));
  },

  openDetail: function (o, dom, section) {
    document.getElementById('ono-detail-word').textContent = o.word;
    var catBadge = document.getElementById('ono-detail-category');
    catBadge.textContent = [o.category].concat(o.tags || []).map(function (tag) { return tr(tag); }).join(' · ');
    catBadge.className = 'ono-category-badge ' + o.category;
    var patBadge = document.getElementById('ono-detail-pattern');
    patBadge.textContent = tr(o.pattern || '');
    patBadge.className = 'ono-pattern-badge';

    // Speak button
    createSpeakButton('.ono-detail-header', o);
    createDetailBookmark('.ono-detail-header', 'onomatopoeia', getItemId(o, o.word));

    document.getElementById('ono-detail-reading').textContent = o.reading || '';
    var onoPitchEl = document.getElementById('ono-detail-pitch');
    if (o.pitch !== undefined && o.pitch !== null && o.pitch >= 0) {
      onoPitchEl.innerHTML = renderPitchSVG(o.reading || '', o.pitch);
      onoPitchEl.classList.remove('hidden');
    } else {
      onoPitchEl.innerHTML = '';
      onoPitchEl.classList.add('hidden');
    }
    document.getElementById('ono-detail-romaji').textContent = o.romaji || '';
    document.getElementById('ono-detail-meaning').textContent = o.meaning;
    document.getElementById('ono-detail-usage-line').textContent =
      tr('Verwendung') + ': ' + (o.usage || '\u2014');
    setProse(document.getElementById('ono-detail-explanation'), o.explanation || '');

    renderExamplesOrEmpty('ono-detail-examples', o.examples);
    toggleNotes('ono-detail-notes-section', 'ono-detail-notes', o.notes);

    // Related onomatopoeia
    var relatedSection = document.getElementById('ono-detail-related-section');
    var relatedEl = document.getElementById('ono-detail-related');
    if (o.related && o.related.length > 0) {
      relatedEl.innerHTML = o.related.map(function (relWord) {
        var found = section.allItems.some(function (item) { return item.word === relWord; });
        if (!found) return '<span class="ono-related-tag disabled">' + relWord + '</span>';
        return '<button class="ono-related-tag" data-word="' + relWord + '">' + relWord + '</button>';
      }).join('');

      relatedEl.querySelectorAll('.ono-related-tag:not(.disabled)').forEach(function (tag) {
        tag.addEventListener('click', function () {
          var target = this.getAttribute('data-word');
          window.app.workspace.openRelated(section.name, function (item) { return item.word === target; });
        });
      });

      relatedSection.classList.remove('hidden');
    } else {
      relatedSection.classList.add('hidden');
    }
  }
};
