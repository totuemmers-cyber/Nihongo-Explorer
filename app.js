(function () {
  'use strict';

  // === APP OBJECT (shared across sections) ===
  var app = window.app = {
    activeTab: 'home',
    activeRadical: null,
    sections: {},
    playTick: playTick,
    playPop: playPop,
    playSwoosh: playSwoosh,
    switchTab: switchTab,
    updateCount: updateCount,
    setRadicalFilter: setRadicalFilter,
    clearRadicalFilter: clearRadicalFilter,
    openRadicalInTab: openRadicalInTab,
    ensureSectionLoaded: ensureSectionLoaded,
    ensureGrammarLessonsLoaded: ensureGrammarLessonsLoaded,
    ensureVocabDetailsLoaded: ensureVocabDetailsLoaded,
    vocabDetailsLoaded: false,
    renderBasicNumbers: renderBasicNumbers,
    speakJP: speakJP
  };

  // === SOUND ENGINE (Web Audio API) ===
  var soundEnabled = window.NIHONGO_STORAGE.local.get('kanji-sound', 'off') === 'on';
  var audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }

  function playOscSound(configureFn) {
    if (!soundEnabled) return;
    try {
      var ctx = getAudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      configureFn(ctx, osc, gain);
      osc.start(ctx.currentTime);
    } catch (e) {}
  }

  function playTick() {
    playOscSound(function (ctx, osc, gain) {
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.stop(ctx.currentTime + 0.06);
    });
  }

  function playPop() {
    playOscSound(function (ctx, osc, gain) {
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.stop(ctx.currentTime + 0.15);
    });
  }

  function playSwoosh() {
    if (!soundEnabled) return;
    try {
      var ctx = getAudioCtx();
      var bufferSize = ctx.sampleRate * 0.08;
      var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      var noise = ctx.createBufferSource();
      noise.buffer = buffer;
      var filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2000, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.08);
      filter.Q.value = 2;
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(ctx.currentTime);
    } catch (e) {}
  }

  // === DOM REFS ===
  var itemCountEl = document.getElementById('item-count');
  var themeToggle = document.getElementById('theme-toggle');
  var randomBtn = document.getElementById('random-btn');
  var soundToggle = document.getElementById('sound-toggle');
  var radicalFilter = document.getElementById('radical-filter');
  var radicalFilterName = document.getElementById('radical-filter-name');
  var loadingEls = {
    kanji: document.getElementById('kanji-loading'),
    grammar: document.getElementById('grammar-loading'),
    vocab: document.getElementById('vocab-loading'),
    onomatopoeia: document.getElementById('ono-loading'),
    counters: document.getElementById('counters-loading'),
    radicals: document.getElementById('radicals-loading'),
    quiz: document.getElementById('quiz-loading')
  };
  var sectionErrorState = {};
  var scriptState = { loaded: {}, pending: {} };
  var quizDataLoaded = false;
  var quizDataPromise = null;
  var grammarLessonsPromise = null;
  var vocabDetailsPromise = null;
  var jpSpeechVoice = null;
  var jpSpeechInitStarted = false;
  var jpSpeechSpeakTimer = null;
  var jpSpeechRequestId = 0;
  var INTENTIONAL_VOCAB_OVERLAP_KEYS = {
    '一期一会|いちごいちえ': 1,
    '一石二鳥|いっせきにちょう': 1,
    '自業自得|じごうじとく': 1,
    '以心伝心|いしんでんしん': 1
  };
  var CORE_VOCAB_PREFERRED_KEYS = {
    '大丈夫|だいじょうぶ': 1,
    '自己紹介|じこしょうかい': 1,
    '一人暮らし|ひとりぐらし': 1,
    '役に立つ|やくにたつ': 1,
    '間に合う|まにあう': 1,
    '我慢する|がまんする': 1,
    '気にする|きにする': 1,
    '寝坊する|ねぼうする': 1,
    '道に迷う|みちにまよう': 1,
    '首になる|くびになる': 1,
    '口にする|くちにする': 1,
    'お世話になる|おせわになる': 1
  };

  function getEntryKey(item) {
    return (item.word || '') + '|' + (item.reading || '');
  }

  function createSourceScopedItems(source, items) {
    var scoped = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item) continue;
      var next = {};
      for (var key in item) {
        if (item.hasOwnProperty(key)) next[key] = item[key];
      }
      next.id = source === 'onomatopoeia' && item.id ? item.id : source + ':' + i;
      var stableIds = window.VOCAB_CORRECTION_RULES && window.VOCAB_CORRECTION_RULES.stableIdsBySource;
      if (stableIds && stableIds[source] && stableIds[source][item.__sourceIndex]) next.id = stableIds[source][item.__sourceIndex];
      next.source = source;
      next.studyLens = source === 'idioms' ? 'idiom' : (source === 'yojijukugo' ? 'yojijukugo' : 'vocab');
      next.mergeKey = getEntryKey(next);
      if (next.senseKey) next.mergeKey += '|' + next.senseKey;
      scoped.push(next);
    }
    return scoped;
  }

  function getSourcePriority(item) {
    var key = item.mergeKey || getEntryKey(item);
    var source = item.source || '';
    var isCore = source.indexOf('vocab-') === 0;
    if (CORE_VOCAB_PREFERRED_KEYS[key]) {
      if (isCore) return 40;
      if (source === 'idioms') return 20;
      if (source === 'yojijukugo') return 10;
      return 0;
    }
    if (source === 'idioms') return 40;
    if (source === 'yojijukugo') return 30;
    if (isCore) return 20;
    return 10;
  }

  function getEntryRichness(item) {
    var score = 0;
    if (item.meaning) score += item.meaning.length;
    if (item.notes) score += item.notes.length;
    if (item.explanation) score += item.explanation.length;
    if (item.examples && item.examples.length) score += item.examples.length * 25;
    if (item.type === 'Redewendung' || item.type === 'Sprichwort' || item.type === 'Yojijukugo') score += 20;
    return score;
  }

  // Keep saved bookmarks when entries were consolidated into one surviving entry.
  function migrateLegacyBookmarks(sectionName, items) {
    var bookmarks = getBookmarks(sectionName);
    var originalBookmarks = JSON.stringify(bookmarks);
    items.forEach(function (item) {
      (item.legacyIds || []).forEach(function (oldId) {
        if (bookmarks.indexOf(oldId) !== -1) {
          bookmarks = bookmarks.filter(function (id) { return id !== oldId; });
          if (bookmarks.indexOf(item.id) === -1) bookmarks.push(item.id);
        }
      });
    });
    if (JSON.stringify(bookmarks) !== originalBookmarks) window.NIHONGO_STORAGE.local.setJSON('nihongo-bookmarks-' + sectionName, bookmarks);
  }

  function dedupeSpecialistItems(items, keyFn) {
    var byKey = {};
    var result = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var key = keyFn(item);
      if (!key) {
        result.push(item);
        continue;
      }
      var existing = byKey[key];
      if (!existing || getEntryRichness(item) > getEntryRichness(existing)) {
        byKey[key] = item;
      }
    }
    for (var j = 0; j < items.length; j++) {
      var current = items[j];
      var currentKey = keyFn(current);
      if (!currentKey || byKey[currentKey] === current) {
        result.push(current);
      }
    }
    return result;
  }

  function mergeVocabSources(sources) {
    var groups = {};
    var merged = [];
    var ordered = [];
    for (var i = 0; i < sources.length; i++) {
      var source = sources[i];
      var scopedItems = createSourceScopedItems(source.name, source.items);
      for (var j = 0; j < scopedItems.length; j++) {
        var item = scopedItems[j];
        if (window.resolveVocabularyId && window.resolveVocabularyId(item.id) !== item.id) continue;
        ordered.push(item);
        if (!groups[item.mergeKey]) groups[item.mergeKey] = [];
        groups[item.mergeKey].push(item);
      }
    }

    for (var k = 0; k < ordered.length; k++) {
      var candidate = ordered[k];
      var key = candidate.mergeKey;
      var grouped = groups[key];
      if (!grouped) continue;

      if (INTENTIONAL_VOCAB_OVERLAP_KEYS[key]) {
        merged.push(candidate);
        continue;
      }

      var best = grouped[0];
      for (var n = 1; n < grouped.length; n++) {
        var contender = grouped[n];
        var contenderPriority = getSourcePriority(contender);
        var bestPriority = getSourcePriority(best);
        if (contenderPriority > bestPriority ||
            (contenderPriority === bestPriority && getEntryRichness(contender) > getEntryRichness(best))) {
          best = contender;
        }
      }

      // Emit the selected entry before retiring its group. The preferred source
      // may occur later in ordered, so waiting for that candidate loses the word.
      merged.push(best);

      delete groups[key];
    }

    return merged;
  }

  var sectionLoaders = {
    kanji: {
      scripts: ['kangxi-radicals-data.js', 'kanji-data.js', 'kanji-n1.js'],
      message: 'Lade Kanji-Daten...',
      error: 'Fehler beim Laden von Kanji-Daten.',
      hydrate: function () {
        var items = [];
        if (window.KANJI_DATA) {
          items = window.KANJI_DATA.slice();
          if (window.KANJI_N1_DATA) items = items.concat(window.KANJI_N1_DATA);
        }
        if (window.resetSectionLookups) window.resetSectionLookups();
        app.sections.kanji.setItems(items);
        if (!app.sections.radicals.isLoaded && window.KANGXI_RADICALS) {
          app.sections.radicals.setItems(window.KANGXI_RADICALS);
        }
      }
    },
    grammar: {
      scripts: ['grammar-data.js', 'grammar-n2.js', 'grammar-n1.js', 'keigo-data.js'],
      optional: ['example-furigana.js'],
      message: 'Lade Grammatik-Daten...',
      error: 'Fehler beim Laden von Grammatik-Daten.',
      hydrate: function () {
        var items = window.GRAMMAR_DATA || [];
        migrateLegacyBookmarks('grammar', items);
        app.sections.grammar.setItems(items);
      }
    },
    vocab: {
      // scripts/build-vocab-runtime.cjs bakes the sources through the normalization and mergeVocabSources
      // above, so the tab loads only the list fields; examples and notes follow in the background.
      scripts: ['vocab-runtime.js'],
      // Which of the words that sound the same is meant (japanese-lookup.js).
      optional: ['same-sound-data.js'],
      message: 'Lade Vokabel-Daten...',
      error: 'Fehler beim Laden von Vokabel-Daten.',
      hydrate: function (options) {
        app.sections.vocab.setItems(window.VOCAB_RUNTIME ? window.VOCAB_RUNTIME.items : []);
        // The global search needs only the list; the details then follow with the tab or a card.
        if (!(options && options.listOnly)) ensureVocabDetailsLoaded().catch(function () {});
      }
    },
    onomatopoeia: {
      scripts: ['onomatopoeia-data.js'],
      optional: ['example-furigana.js'],
      message: 'Lade Lautmalerei-Daten...',
      error: 'Fehler beim Laden von Lautmalerei-Daten.',
      hydrate: function () {
        var items = dedupeSpecialistItems(window.ONOMATOPOEIA_DATA || [], function (item) {
          return item.word || '';
        });
        migrateLegacyBookmarks('onomatopoeia', items);
        app.sections.onomatopoeia.setItems(createSourceScopedItems('onomatopoeia', items));
      }
    },
    counters: {
      scripts: ['counters-data.js'],
      optional: ['example-furigana.js'],
      message: 'Lade Zählwort-Daten...',
      error: 'Fehler beim Laden von Zählwort-Daten.',
      hydrate: function () {
        var counters = window.COUNTERS_DATA && window.COUNTERS_DATA.counters ? window.COUNTERS_DATA.counters : [];
        app.sections.counters.setItems(counters);
      }
    },
    radicals: {
      scripts: ['kangxi-radicals-data.js'],
      message: 'Lade Radikal-Daten...',
      error: 'Fehler beim Laden von Radikal-Daten.',
      hydrate: function () {
        if (window.resetSectionLookups) window.resetSectionLookups();
        app.sections.radicals.setItems(window.KANGXI_RADICALS || []);
      }
    }
  };

  // Tab panels and controls that are not section-managed (kana, quiz)
  var kanaTab = document.getElementById('kana-tab');
  var quizTab = document.getElementById('quiz-tab');
  var homeTab = document.getElementById('home-tab');
  // Hiragana or katakana, kept like the theme so a reload or a language switch keeps it.
  var KANA_MODE_KEY = 'nihongo-kana-mode';
  var activeKanaMode = window.NIHONGO_STORAGE.local.get(KANA_MODE_KEY, 'hiragana') === 'katakana' ? 'katakana' : 'hiragana';

  // Section names that have controls + tab panels
  var sectionNames = ['kanji', 'grammar', 'vocab', 'onomatopoeia', 'counters', 'radicals'];

  // === INSTANTIATE SECTIONS ===
  sectionNames.forEach(function (name) {
    app.sections[name] = new Section(SECTION_CONFIGS[name]);
  });

  function getSectionHost(name) {
    if (name === 'kana') return kanaTab;
    if (name === 'quiz') return quizTab;
    return tabPanels[name] || null;
  }

  function getSectionErrorEl(name) {
    var host = getSectionHost(name);
    if (!host) return null;

    var existing = host.querySelector('.section-error');
    if (existing) return existing;

    var errorEl = document.createElement('div');
    errorEl.className = 'section-error hidden';
    errorEl.setAttribute('role', 'alert');

    var textEl = document.createElement('div');
    textEl.className = 'section-error-text';
    errorEl.appendChild(textEl);

    var retryBtn = document.createElement('button');
    retryBtn.className = 'btn btn-pill section-error-retry';
    retryBtn.type = 'button';
    retryBtn.textContent = tr('Erneut versuchen');
    errorEl.appendChild(retryBtn);

    host.insertBefore(errorEl, host.firstChild);
    return errorEl;
  }

  function clearSectionError(name) {
    sectionErrorState[name] = null;
    var errorEl = getSectionErrorEl(name);
    if (!errorEl) return;
    errorEl.classList.add('hidden');
    var retryBtn = errorEl.querySelector('.section-error-retry');
    if (retryBtn) retryBtn.onclick = null;
  }

  function showSectionError(name, message, retryFn) {
    sectionErrorState[name] = { message: message, retry: retryFn };
    var errorEl = getSectionErrorEl(name);
    if (!errorEl) return;

    var textEl = errorEl.querySelector('.section-error-text');
    if (textEl) textEl.textContent = message;

    var retryBtn = errorEl.querySelector('.section-error-retry');
    if (retryBtn) {
      retryBtn.onclick = function () {
        clearSectionError(name);
        retryFn();
      };
    }

    errorEl.classList.remove('hidden');
  }

  function shouldBlockScriptLoad(src) {
    var blocklist = window.__NIHONGO_TEST_BLOCK_SCRIPTS;
    return Array.isArray(blocklist) && blocklist.indexOf(src) !== -1;
  }

  function setLoadingVisible(name, visible, message) {
    var loadingEl = loadingEls[name];
    if (!loadingEl) return;
    loadingEl.setAttribute('role', 'status');
    if (app.sections[name]) app.sections[name].dom.grid.setAttribute('aria-busy', String(visible));
    if (message) {
      var label = loadingEl.querySelector('span');
      if (label) label.textContent = tr(message);
    }
    loadingEl.classList.toggle('hidden', !visible);
  }

  // Content data files load in the active language (en/manifest.js, i18n.js): a file maps to its
  // translated copy, to '' when another entry's bundle already holds it, or to a list of files
  // (a translation that has to run before the German module it patches).
  function loadScript(src) {
    var mapped = window.NIHONGO_I18N.contentSrc(src);
    if (shouldBlockScriptLoad(src)) mapped = src;
    if (Array.isArray(mapped)) return Promise.all(mapped.map(loadScriptFile));
    return mapped ? loadScriptFile(mapped) : Promise.resolve();
  }

  function loadScriptFile(src) {
    if (scriptState.loaded[src]) {
      return Promise.resolve();
    }
    if (scriptState.pending[src]) {
      return scriptState.pending[src];
    }
    if (shouldBlockScriptLoad(src)) {
      return Promise.reject(new Error('Script wurde absichtlich blockiert: ' + src));
    }

    scriptState.pending[src] = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = function () {
        scriptState.loaded[src] = true;
        delete scriptState.pending[src];
        resolve();
      };
      script.onerror = function () {
        delete scriptState.pending[src];
        reject(new Error('Script konnte nicht geladen werden: ' + src));
      };
      document.body.appendChild(script);
    });

    return scriptState.pending[src];
  }

  function loadScripts(sources) {
    // async=false scripts download in parallel but still run in insertion order.
    return Promise.all(sources.map(loadScript));
  }

  // Enhancements such as example furigana: a failed load leaves the section usable without them.
  function loadOptionalScripts(sources) {
    return Promise.all((sources || []).map(function (src) {
      return loadScript(src).catch(function () {});
    }));
  }

  // options.listOnly: load a section's list without the extras its hydrate fetches in the background.
  function ensureSectionLoaded(name, options) {
    if (name === 'quiz') return ensureQuizDataLoaded();

    var section = app.sections[name];
    var loader = sectionLoaders[name];
    if (!section || !loader) return Promise.resolve();
    if (section.isLoaded) return Promise.resolve();
    if (section._loadPromise) return section._loadPromise;

    clearSectionError(name);
    section.isLoading = true;
    setLoadingVisible(name, true, loader.message);

    section._loadPromise = Promise.all([loadScripts(loader.scripts), loadOptionalScripts(loader.optional)])
      .then(function () {
        loader.hydrate(options);
        clearSectionError(name);
      })
      .catch(function (err) {
        section._loadPromise = null;
        console.error(err);
        showSectionError(name, tr(loader.error) + ' ' + tr('Bitte erneut versuchen.'), function () {
          ensureSectionLoaded(name).then(function () {
            if (app.activeTab === name && app.sections[name] && app.sections[name].config.onTabActivate) {
              app.sections[name].config.onTabActivate(app.sections[name]);
            }
          }).catch(function () {});
        });
        throw err;
      })
      .finally(function () {
        section.isLoading = false;
        setLoadingVisible(name, false);
      });

    return section._loadPromise;
  }

  function ensureQuizDataLoaded() {
    if (quizDataLoaded) return Promise.resolve();
    if (quizDataPromise) return quizDataPromise;

    clearSectionError('quiz');
    setLoadingVisible('quiz', true, 'Lade Quiz-Daten...');
    quizDataPromise = Promise.all([
      ensureSectionLoaded('kanji'),
      ensureSectionLoaded('grammar'),
      ensureSectionLoaded('vocab').then(ensureVocabDetailsLoaded),
      ensureSectionLoaded('onomatopoeia')
    ]).then(function () {
      quizDataLoaded = true;
    }).catch(function (err) {
      quizDataPromise = null;
      // The quiz tab shows the failure with a retry, not an endless "loading".
      showSectionError('quiz', tr('Fehler beim Laden der Quiz-Daten.') + ' ' + tr('Bitte erneut versuchen.'), function () {
        ensureQuizDataLoaded().then(function () {
          if (app.activeTab === 'quiz' && window.QuizModule) window.QuizModule.onTabActivate();
          updateCount();
        }).catch(function () {});
      });
      throw err;
    }).finally(function () {
      setLoadingVisible('quiz', false);
    });

    return quizDataPromise;
  }

  // Attaches examples and notes (vocab-runtime-details.js) to the loaded vocabulary entries by index.
  function ensureVocabDetailsLoaded() {
    if (app.vocabDetailsLoaded) return Promise.resolve();
    if (vocabDetailsPromise) return vocabDetailsPromise;

    vocabDetailsPromise = ensureSectionLoaded('vocab')
      .then(function () {
        return loadScript('vocab-runtime-details.js');
      })
      .then(function () {
        var items = window.VOCAB_RUNTIME ? window.VOCAB_RUNTIME.items : [];
        var details = window.VOCAB_RUNTIME_DETAILS || [];
        if (details.length !== items.length) throw new Error('Vokabel-Details passen nicht zu den Vokabeln.');
        for (var i = 0; i < items.length; i++) {
          for (var key in details[i]) {
            if (details[i].hasOwnProperty(key)) items[i][key] = details[i][key];
          }
        }
        window.VOCAB_RUNTIME_DETAILS = null;
        app.vocabDetailsLoaded = true;
      })
      .catch(function (err) {
        vocabDetailsPromise = null;
        console.error(err);
        throw err;
      });

    return vocabDetailsPromise;
  }

  function ensureGrammarLessonsLoaded() {
    if (window.__grammarLessonsInitialized) {
      return Promise.resolve();
    }
    if (grammarLessonsPromise) {
      return grammarLessonsPromise;
    }

    clearSectionError('grammar');
    setLoadingVisible('grammar', true, 'Lade Grammatik-Lektionen...');
    grammarLessonsPromise = Promise.all([loadOptionalScripts(['example-furigana.js']), loadScript('grammar-lessons.js')])
      .then(function () {
        clearSectionError('grammar');
      })
      .catch(function (err) {
        grammarLessonsPromise = null;
        console.error(err);
        showSectionError('grammar', tr('Grammatik-Lektionen konnten nicht geladen werden. Bitte erneut versuchen.'), function () {
          ensureGrammarLessonsLoaded().catch(function () {});
        });
        throw err;
      })
      .finally(function () {
        setLoadingVisible('grammar', false);
      });

    return grammarLessonsPromise;
  }

  // === TAB SYSTEM ===
  function switchTab(tab) {
    if (app.workspace && !app.workspace.beforeSwitch(tab)) return false;
    app.activeTab = tab;
    playSwoosh();

    tabBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
    });

    // Toggle controls and tab panels for sections
    sectionNames.forEach(function (name) {
      var sec = app.sections[name];
      if (sec.dom.controls) sec.dom.controls.classList.toggle('hidden', tab !== name);
      if (tabPanels[name]) tabPanels[name].classList.toggle('hidden', tab !== name);
    });

    // Kana tab (no Section instance)
    kanaTab.classList.toggle('hidden', tab !== 'kana');

    // Start page (start.js)
    if (homeTab) homeTab.classList.toggle('hidden', tab !== 'home');

    // Quiz tab (no Section instance)
    if (quizTab) quizTab.classList.toggle('hidden', tab !== 'quiz');

    if (app.workspace) app.workspace.afterSwitch(tab);

    // Tab activate hooks
    if (tab === 'home') {
      if (window.StartPage) window.StartPage.show();
      updateCount();
      return;
    }
    if (tab === 'kana') {
      renderKana();
      updateCount();
      return;
    }

    if (tab === 'quiz') {
      ensureQuizDataLoaded().then(function () {
        if (app.activeTab !== 'quiz') return;
        if (window.QuizModule) window.QuizModule.onTabActivate();
        updateCount();
      }).catch(function () {
        updateCount();
      });
      updateCount();
      return;
    }

    if (app.sections[tab]) {
      ensureSectionLoaded(tab).then(function () {
        if (app.activeTab !== tab) return;
        // The list may have come from the global search, which leaves the details for later.
        if (tab === 'vocab') ensureVocabDetailsLoaded().catch(function () {});
        if (app.sections[tab].config.onTabActivate) {
          app.sections[tab].config.onTabActivate(app.sections[tab]);
        }
        updateCount();
      }).catch(function () {
        updateCount();
      });
    }
    updateCount();
  }

  // Cache static DOM collections
  var tabBtns = document.querySelectorAll('.tab-btn');
  // The ten sections have the number keys; the start page above them has none.
  var numberedTabs = Array.prototype.filter.call(tabBtns, function (btn) { return btn.getAttribute('data-tab') !== 'home'; });
  var tabPanels = {};
  sectionNames.forEach(function (name) {
    tabPanels[name] = document.getElementById(name + '-tab');
  });

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchTab(this.getAttribute('data-tab'));
    });
  });

  // Position indicator on load & resize

  // === COUNT UPDATE ===
  function updateCount() {
    var tab = app.activeTab;
    randomBtn.hidden = !app.sections[tab] || (app.workspace && app.workspace.isReadingView());
    if (app.workspace && app.workspace.updateSpecialCount()) return;
    if (tab === 'kana') {
      var kanaLabels = { hiragana: 'Hiragana', katakana: 'Katakana' };
      itemCountEl.textContent = tr('{count} Zeichen', { count: document.querySelectorAll('.kana-cell-inner').length }) + ' · ' + (kanaLabels[activeKanaMode] || 'Kana');
    } else if (tab === 'quiz') {
      itemCountEl.textContent = quizDataLoaded || sectionErrorState.quiz ? 'Quiz' : tr('Lädt…');
    } else if (app.sections[tab]) {
      var sec = app.sections[tab];
      itemCountEl.textContent = sec.isLoaded ? tr(sec.config.countLabel, { count: sec.filteredItems.length }) : (sec.isLoading ? tr('Lädt…') : tr('Noch nicht geladen'));
    }
  }

  // === RADICAL FILTER (kanji-specific, managed in app) ===
  function setRadicalFilter(radical, meaning) {
    app.activeRadical = radical;
    app.activeRadicalMeaning = meaning;
    radicalFilterName.textContent = radical + ' (' + meaning + ')';
    radicalFilter.classList.remove('hidden');
    app.sections.kanji.applyFilters();
  }

  function clearRadicalFilter() {
    app.activeRadical = null;
    app.activeRadicalMeaning = null;
    radicalFilter.classList.add('hidden');
    app.sections.kanji.applyFilters();
  }

  document.getElementById('clear-radical-filter').addEventListener('click', clearRadicalFilter);

  // === OPEN RADICAL IN TAB (cross-section) ===
  function openRadicalInTab(radicalChar) {
    if (app.workspace) app.workspace.openRelated('radicals', function (r) { return r.radical === radicalChar; });
  }

  // === BASIC NUMBERS (counters section) ===
  function renderBasicNumbers() {
    var container = document.getElementById('counters-numbers-section');
    if (!container || container.children.length > 0) return;
    var data = window.COUNTERS_DATA;
    if (!data || !data.basicNumbers) return;

    var section = document.createElement('div');
    section.className = 'counters-numbers-section';

    var header = document.createElement('button');
    header.type = 'button';
    header.setAttribute('aria-expanded', 'true');
    header.className = 'counters-numbers-header';
    header.innerHTML = '<span class="tab-icon-kana" style="font-family:var(--font-jp)">\u6570</span> ' + tr('Grundzahlen') +
      '<svg class="toggle-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>';

    var body = document.createElement('div');
    body.className = 'counters-numbers-body';

    var wrapper = document.createElement('div');
    wrapper.className = 'numbers-table-wrapper';
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', tr('Grundzahlen, horizontal scrollbar'));

    var table = document.createElement('table');
    table.className = 'numbers-table';
    table.innerHTML = '<thead><tr><th>' + tr('Zahl') + '</th><th>Kanji</th><th>Hiragana</th><th>Romaji</th><th>' + tr('Hinweis') + '</th></tr></thead>';

    var tbody = document.createElement('tbody');
    data.basicNumbers.forEach(function (n) {
      var row = document.createElement('tr');
      row.innerHTML =
        '<td><strong>' + n.number + '</strong></td>' +
        '<td class="num-kanji">' + n.kanji + '</td>' +
        '<td class="num-hiragana">' + n.hiragana + '</td>' +
        '<td class="num-romaji">' + n.romaji + '</td>' +
        '<td class="num-notes">' + (n.notes || '\u2014') + '</td>';
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    wrapper.appendChild(table);
    body.appendChild(wrapper);

    header.addEventListener('click', function () {
      playTick();
      var icon = header.querySelector('.toggle-icon');
      body.classList.toggle('collapsed');
      header.setAttribute('aria-expanded', !body.classList.contains('collapsed'));
      icon.classList.toggle('collapsed');
    });

    section.appendChild(header);
    section.appendChild(body);
    container.appendChild(section);
  }

  // === THEME ===
  function initTheme() {
    var saved = window.NIHONGO_STORAGE.local.get('kanji-theme', null);
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }

  function toggleTheme() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      window.NIHONGO_STORAGE.local.set('kanji-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      window.NIHONGO_STORAGE.local.set('kanji-theme', 'dark');
    }
  }

  themeToggle.addEventListener('click', function () {
    playTick();
    toggleTheme();
  });

  // === SOUND TOGGLE ===
  if (soundToggle) {
    soundToggle.classList.toggle('active', soundEnabled);
    soundToggle.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      window.NIHONGO_STORAGE.local.set('kanji-sound', soundEnabled ? 'on' : 'off');
      soundToggle.classList.toggle('active', soundEnabled);
      if (soundEnabled) playPop();
    });
  }

  // === READING AIDS FOR EXAMPLE SENTENCES ===
  // Furigana and the romaji line can each be hidden; CSS reads data-furigana / data-romaji on <html>.
  function applyReadingAid(aid, enabled) {
    if (enabled) document.documentElement.removeAttribute('data-' + aid);
    else document.documentElement.setAttribute('data-' + aid, 'off');
    var btn = document.getElementById(aid + '-toggle');
    if (!btn) return;
    btn.classList.toggle('active', enabled);
    btn.setAttribute('aria-pressed', String(enabled));
    var state = btn.querySelector('.sound-state');
    if (state) state.textContent = enabled ? tr('An') : tr('Aus');
  }

  ['furigana', 'romaji'].forEach(function (aid) {
    var key = 'nihongo-example-' + aid;
    applyReadingAid(aid, window.NIHONGO_STORAGE.local.get(key, 'on') !== 'off');
    var btn = document.getElementById(aid + '-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var enabled = document.documentElement.getAttribute('data-' + aid) === 'off';
      window.NIHONGO_STORAGE.local.set(key, enabled ? 'on' : 'off');
      applyReadingAid(aid, enabled);
      playTick();
    });
  });

  // === RANDOM BUTTON (data-driven) ===
  randomBtn.addEventListener('click', function () {
    playPop();
    var tab = app.activeTab;
    if (app.sections[tab]) {
      var sec = app.sections[tab];
      ensureSectionLoaded(tab).then(function () {
        if (app.activeTab !== tab) return;
        if (sec.filteredItems.length === 0) return;
        var idx = Math.floor(Math.random() * sec.filteredItems.length);
        sec.openDetail(idx);
      }).catch(function () {});
    }
  });

  // === KEYBOARD NAVIGATION (data-driven) ===
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.isComposing || e.keyCode === 229 || e.ctrlKey || e.altKey || e.metaKey) return;
    // The global search dialog handles its own keys (global-search.js).
    if (app.globalSearch && app.globalSearch.isOpen()) return;
    var focused = document.activeElement;
    if (focused && (focused.matches('input, select, textarea') || focused.isContentEditable)) {
      if (e.key !== 'Escape') return;
    }
    // Quiz keyboard handling
    if (window.QuizModule && window.QuizModule.handleKey(e)) return;

    // Check if any overlay is open
    for (var i = 0; i < sectionNames.length; i++) {
      var sec = app.sections[sectionNames[i]];
      if (sec.isOverlayOpen()) {
        if (e.key === 'Escape') sec.closeDetail();
        if (e.key === 'ArrowLeft' && !focused.matches('button, a, input, select, textarea')) sec.navigateDetail(-1);
        if (e.key === 'ArrowRight' && !focused.matches('button, a, input, select, textarea')) sec.navigateDetail(1);
        // A modal detail keeps the keyboard; the wide-screen side pane leaves the global shortcuts active.
        if (e.key === 'Escape' || e.key === 'ArrowLeft' || e.key === 'ArrowRight' || !sec.dom.overlay.classList.contains('as-pane')) return;
        break;
      }
    }

    var helpOverlay = document.getElementById('help-overlay');
    if (helpOverlay && !helpOverlay.classList.contains('hidden')) {
      if (e.key === 'Escape' || e.key === '?') {
        e.preventDefault();
        toggleHelpOverlay();
      }
      return;
    }

    // Skip shortcuts when typing in an input
    var ae = document.activeElement;
    if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'SELECT' || ae.tagName === 'TEXTAREA')) {
      if (e.key === 'Escape') { ae.blur(); return; }
      return;
    }

    // Help overlay toggle
    if (e.key === '?') {
      e.preventDefault();
      toggleHelpOverlay();
      return;
    }

    // Tab switching: 1-9 and 0 follow the sidebar order
    var keyIdx = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].indexOf(e.key);
    if (keyIdx !== -1 && numberedTabs[keyIdx]) {
      e.preventDefault();
      switchTab(numberedTabs[keyIdx].getAttribute('data-tab'));
      return;
    }

    // Random entry: r
    if (e.key === 'r' && !randomBtn.hidden) {
      randomBtn.click();
      return;
    }

    // Focus search: / goes to the section's own search, elsewhere to the global search.
    if (e.key === '/') {
      var tab = app.activeTab;
      var lessons = tab === 'grammar' && window.Lessons && window.Lessons.view === 'lessons';
      var own = lessons ? document.getElementById('gl-search')
        : (app.sections[tab] && !(app.workspace && app.workspace.isReadingView()) ? app.sections[tab].dom.search : null);
      if (own) {
        e.preventDefault();
        own.focus();
      } else if (app.globalSearch) {
        e.preventDefault();
        app.globalSearch.open();
      }
    }
  });

  // ==========================================
  // === KANA SECTION (unchanged) ===
  // ==========================================
  function buildKanaTable(rows, mode, colHeaders, isYoon) {
    var table = document.createElement('table');
    table.className = 'kana-table' + (isYoon ? ' yoon-table' : '');

    var thead = document.createElement('thead');
    var headerRow = document.createElement('tr');
    var thLabel = document.createElement('th');
    thLabel.textContent = '';
    headerRow.appendChild(thLabel);
    colHeaders.forEach(function (h) {
      var th = document.createElement('th');
      th.textContent = h;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    var tbody = document.createElement('tbody');
    var colors = window.KANA_DATA.rowColors;
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    rows.forEach(function (rowData) {
      var row = document.createElement('tr');
      var rowColor = colors[rowData.row] || colors['vowel'];

      var tdLabel = document.createElement('td');
      tdLabel.className = 'kana-row-label';
      tdLabel.textContent = rowData.label;
      tdLabel.style.borderLeft = '3px solid ' + rowColor.color;
      row.appendChild(tdLabel);

      rowData.chars.forEach(function (ch) {
        var td = document.createElement('td');
        td.className = 'kana-cell';

        if (ch) {
          var inner = document.createElement('button');
          inner.type = 'button';
          inner.setAttribute('aria-label', tr('{text} anhören', { text: (mode === 'hiragana' ? ch.h : ch.k) + ' · ' + ch.r }));
          inner.className = 'kana-cell-inner';
          inner.setAttribute('data-row', rowData.row);

          var charSpan = document.createElement('span');
          charSpan.className = 'kana-char';
          charSpan.textContent = mode === 'hiragana' ? ch.h : ch.k;
          inner.appendChild(charSpan);

          var romajiSpan = document.createElement('span');
          romajiSpan.className = 'kana-romaji';
          romajiSpan.textContent = ch.r;

          inner.appendChild(romajiSpan);

          inner.addEventListener('click', function () {
            playTick();
            speakJP(ch.h);
          });

          td.appendChild(inner);
        } else {
          var empty = document.createElement('div');
          empty.className = 'kana-cell-empty';
          td.appendChild(empty);
        }

        row.appendChild(td);
      });

      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    return table;
  }

  function speakJP(text) {
    if (!('speechSynthesis' in window) || !text) return;

    var clean = text.replace(/[.\-]/g, '').trim();
    if (!clean) return;

    ensureJpSpeechInitialized();

    jpSpeechRequestId += 1;
    var requestId = jpSpeechRequestId;
    var synth = window.speechSynthesis;

    if (jpSpeechSpeakTimer) {
      clearTimeout(jpSpeechSpeakTimer);
      jpSpeechSpeakTimer = null;
    }

    // Only a word still being spoken (or waiting) is stopped; the next one then leaves the
    // synthesizer a moment to finish with it.
    var interrupting = !!(synth.speaking || synth.pending);
    if (interrupting) {
      try {
        synth.cancel();
      } catch (e) {}
    }
    var wait = Math.max(warmOutput(), interrupting ? SPEECH_AFTER_CANCEL_MS : 0);

    jpSpeechSpeakTimer = setTimeout(function () {
      if (requestId !== jpSpeechRequestId) return;

      var utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.8;
      utterance.volume = 0.8;

      var selectedVoice = jpSpeechVoice || pickJapaneseVoice(synth.getVoices ? synth.getVoices() : []);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        if (selectedVoice.lang) utterance.lang = selectedVoice.lang;
      }

      try {
        if (typeof synth.resume === 'function') synth.resume();
      } catch (e) {}

      try {
        synth.speak(utterance);
      } catch (e) {}
    }, wait);
  }

  // A sound output that has been silent (Bluetooth, HDMI, speakers that go to sleep) takes a
  // moment to start and swallows what plays meanwhile. Speech begins about 0.2 s into its stream
  // (measured with Edge's online voices), so a short word lost its first syllable: どきどき came
  // out as きどき. An inaudible tone therefore starts the output before a word and keeps it
  // running while the word is spoken; after silence the word waits until the output is up.
  // Returns how long the word should wait. Without Web Audio nothing can be done, and nothing waits.
  var SPEECH_AFTER_CANCEL_MS = 120, WARM_TONE_SECONDS = 3, WARM_WAIT_MS = 350;
  var outputWarmUntil = 0;
  function warmOutput() {
    if (!(window.AudioContext || window.webkitAudioContext)) return 0;
    var now = Date.now(), wasWarm = now < outputWarmUntil;
    try {
      var ctx = getAudioCtx();
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      // 30 Hz at a thousandth of full level: below what can be heard, yet a signal for the output.
      osc.frequency.value = 30;
      gain.gain.value = 0.001;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + WARM_TONE_SECONDS);
    } catch (e) {
      return 0;
    }
    outputWarmUntil = now + WARM_TONE_SECONDS * 1000;
    return wasWarm ? 0 : WARM_WAIT_MS;
  }

  function pickJapaneseVoice(voices) {
    if (!voices || !voices.length) return null;
    var exactMatch = null;
    var genericMatch = null;
    for (var i = 0; i < voices.length; i++) {
      var voice = voices[i];
      if (!voice || !voice.lang) continue;
      var lang = String(voice.lang).toLowerCase();
      if (!exactMatch && lang === 'ja-jp') exactMatch = voice;
      if (!genericMatch && lang.indexOf('ja') === 0) genericMatch = voice;
    }
    return exactMatch || genericMatch || null;
  }

  function cacheJapaneseVoice() {
    if (!('speechSynthesis' in window) || typeof window.speechSynthesis.getVoices !== 'function') return;
    var voices = window.speechSynthesis.getVoices();
    var selected = pickJapaneseVoice(voices);
    if (selected) jpSpeechVoice = selected;
  }

  function ensureJpSpeechInitialized() {
    if (!('speechSynthesis' in window)) return;
    var synth = window.speechSynthesis;

    if (!jpSpeechInitStarted) {
      jpSpeechInitStarted = true;
      cacheJapaneseVoice();
      if ('onvoiceschanged' in synth) {
        synth.onvoiceschanged = cacheJapaneseVoice;
      }
    }

    try {
      if (typeof synth.resume === 'function') synth.resume();
    } catch (e) {}
  }

  function createKanaSection(title, icon, rows, mode, colHeaders, isYoon) {
    var section = document.createElement('div');
    section.className = 'kana-section';

    var header = document.createElement('div');
    header.className = 'kana-section-header';
    var iconSpan = document.createElement('span');
    iconSpan.className = 'kana-section-icon';
    iconSpan.textContent = icon;
    header.appendChild(iconSpan);
    var titleSpan = document.createElement('span');
    titleSpan.textContent = title;
    header.appendChild(titleSpan);
    section.appendChild(header);

    var wrapper = document.createElement('div');
    wrapper.className = 'kana-table-wrapper';
    wrapper.appendChild(buildKanaTable(rows, mode, colHeaders, isYoon));
    section.appendChild(wrapper);

    return section;
  }

  // Small characters and marks: one row per sign with its function and playable example words.
  function createKanaSpecialSection(items, mode) {
    var section = createKanaSection(tr('Kleine Zeichen & Sonderzeichen'), mode === 'katakana' ? 'ッ' : 'っ', [], mode, [], false);
    var table = document.createElement('table');
    table.className = 'kana-special-table';
    var tbody = document.createElement('tbody');
    items.forEach(function (item) {
      var row = document.createElement('tr');
      var charCell = document.createElement('td');
      charCell.className = 'kana-special-char';
      charCell.textContent = mode === 'hiragana' ? item.h : item.k;
      row.appendChild(charCell);
      var infoCell = document.createElement('td');
      var name = document.createElement('strong');
      name.textContent = item.name;
      var note = document.createElement('p');
      note.textContent = item.note;
      infoCell.appendChild(name);
      infoCell.appendChild(note);
      item.examples.forEach(function (ex) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kana-special-example';
        btn.setAttribute('aria-label', tr('{text} anhören', { text: ex.word + ' · ' + ex.romaji }));
        btn.textContent = ex.word + ' (' + ex.romaji + ') – ' + ex.german;
        btn.addEventListener('click', function () {
          playTick();
          speakJP(ex.word);
        });
        infoCell.appendChild(btn);
      });
      row.appendChild(infoCell);
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    var wrapper = section.querySelector('.kana-table-wrapper');
    wrapper.innerHTML = '';
    wrapper.appendChild(table);
    return section;
  }

  var _lastKanaMode = null;

  function renderKana() {
    var container = document.getElementById('kana-content');
    if (!container) return;
    if (_lastKanaMode === activeKanaMode) return;
    _lastKanaMode = activeKanaMode;
    container.innerHTML = '';

    var data = window.KANA_DATA;
    if (!data) return;

    var mode = activeKanaMode;
    var vowelHeaders = ['a', 'i', 'u', 'e', 'o'];
    var yoonHeaders = ['ya', 'yu', 'yo'];

    var basisIcon = mode === 'katakana' ? '\u30A2' : '\u3042';
    container.appendChild(createKanaSection(tr('Basis (Goj\u016bon)'), basisIcon, data.gojuon, mode, vowelHeaders, false));

    var dakutenIcon = mode === 'katakana' ? '\u30AC' : '\u304C';
    container.appendChild(createKanaSection(tr('Dakuten / Handakuten'), dakutenIcon, data.dakuten, mode, vowelHeaders, false));

    var yoonIcon = mode === 'katakana' ? '\u30AD\u30E3' : '\u304D\u3083';
    container.appendChild(createKanaSection(tr('Kombinationen (Y\u014don)'), yoonIcon, data.yoon, mode, yoonHeaders, true));

    // Loanword sounds only exist as katakana conventions.
    if (mode === 'katakana' && data.extended) {
      container.appendChild(createKanaSection(tr('Erweiterte Katakana (Lehnw\u00f6rter)'), '\u30d5\u30a1', data.extended, mode, vowelHeaders, false));
    }
    if (data.special) container.appendChild(createKanaSpecialSection(data.special, mode));
  }

  // Kana toggle buttons
  document.querySelectorAll('.kana-toggle-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = this.getAttribute('data-kana');
      playSwoosh();
      if (activeKanaMode === mode) return;
      activeKanaMode = mode;
      window.NIHONGO_STORAGE.local.set(KANA_MODE_KEY, mode);
      _lastKanaMode = null;
      document.querySelectorAll('.kana-toggle-btn').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-kana') === mode);
      });
      renderKana();
      updateCount();
    });
  });


  // === HELP OVERLAY ===
  function toggleHelpOverlay() {
    var overlay = document.getElementById('help-overlay');
    if (!overlay) return;
    if (app.workspace) { app.workspace.toggleHelp(); return; }
    var isHidden = overlay.classList.contains('hidden');
    overlay.classList.toggle('hidden', !isHidden);
    document.body.style.overflow = isHidden ? 'hidden' : '';
  }

  var helpOverlay = document.getElementById('help-overlay');
  if (helpOverlay) {
    helpOverlay.addEventListener('click', function (e) {
      if (e.target === helpOverlay) toggleHelpOverlay();
    });
    var helpCloseBtn = document.getElementById('help-close');
    if (helpCloseBtn) helpCloseBtn.addEventListener('click', toggleHelpOverlay);
  }

  var grammarViewToggle = document.getElementById('grammar-view-toggle');
  if (grammarViewToggle) {
    grammarViewToggle.addEventListener('click', function (e) {
      var btn = e.target.closest('.gl-view-btn');
      if (!btn || btn.getAttribute('data-view') !== 'lessons' || window.__grammarLessonsInitialized) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      if (btn.disabled) return;

      btn.disabled = true;
      ensureGrammarLessonsLoaded().then(function () {
        btn.disabled = false;
        if (window.__grammarLessonsInitialized) btn.click();
      }).catch(function () {
        btn.disabled = false;
      });
    });
  }

  // === INTERFACE LANGUAGE ===
  // English | Deutsch at the top of the sidebar; the other language reloads the page in it.
  document.querySelectorAll('#lang-switch [data-lang]').forEach(function (btn) {
    var active = btn.getAttribute('data-lang') === window.NIHONGO_I18N.lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.addEventListener('click', function () {
      if (btn.getAttribute('data-lang') === window.NIHONGO_I18N.lang) return;
      playTick();
      window.NIHONGO_I18N.setLanguage(btn.getAttribute('data-lang'));
    });
  });

  // === INIT ===
  initTheme();
  document.querySelectorAll('.kana-toggle-btn').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-kana') === activeKanaMode);
  });
  renderKana();
  // kana-data.js is part of the page; its translated notes follow as soon as they load.
  if (window.NIHONGO_I18N.contentSrc('kana-data.js') !== 'kana-data.js') {
    loadScript('kana-data.js').then(function () {
      _lastKanaMode = null;
      renderKana();
      updateCount();
    }).catch(function () {});
  }
  if (typeof initBookmarkToggles === 'function') initBookmarkToggles();
  if (typeof initSelectFilters === 'function') initSelectFilters();
  updateCount();
})();
