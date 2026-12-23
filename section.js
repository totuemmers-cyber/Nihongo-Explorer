// === Section Class: Generic reusable section manager ===
// Each section (kanji, grammar, vocab, counters, radicals) is an instance
// configured via a config object from section-configs.js.

function Section(config) {
  this.name = config.name;
  this.config = config;
  this.allItems = [];
  this.filteredItems = [];
  this.currentDetailIndex = -1;
  this.filters = {};
  this.currentSort = config.defaultSort || null;
  this.batchSize = config.batchSize || 0;
  this.renderedCount = 0;
  this.isRendering = false;
  this.scrollObserver = null;
  this.searchTimeout = null;
  this.initialized = false;
  this.isLoaded = false;
  this.isLoading = false;

  // Resolve DOM elements from config.dom (map of key -> element ID)
  this.dom = {};
  var domMap = config.dom || {};
  for (var key in domMap) {
    if (domMap.hasOwnProperty(key)) {
      this.dom[key] = document.getElementById(domMap[key]);
    }
  }

  // Initialize filter state from filterGroups
  var groups = config.filterGroups || [];
  for (var i = 0; i < groups.length; i++) {
    this.filters[groups[i].stateKey] = groups[i].defaultValue || 'all';
  }

  this._initEvents();
}

// --- Public Methods ---

Section.prototype.setItems = function (items) {
  this.allItems = items;
  this.isLoaded = true;
  this.isLoading = false;
  this.applyFilters();
};

Section.prototype.applyFilters = function () {
  var query = this.dom.search ? normalizeQuery(this.dom.search.value) : '';
  var self = this;
  this._usingSearchRanking = false;
  var selectedItem = this.selectedItem;

  if (query && this.config.searchScoreFn) {
    var scoredItems = [];
    for (var i = 0; i < this.allItems.length; i++) {
      var item = this.allItems[i];
      if (!this.config.filterFn(item, '', this.filters, this)) continue;
      var match = this.searchMatch(item, query);
      if (!match) continue;
      scoredItems.push({ item: item, match: match });
    }

    var activeItems = scoredItems;
    var compareFn = this.config.searchCompareFn;

    activeItems.sort(function (a, b) {
      if (a.match.score !== b.match.score) return b.match.score - a.match.score;
      if (compareFn) return compareFn(a.item, b.item, self.currentSort);
      return 0;
    });

    this.filteredItems = activeItems.map(function (entry) {
      return entry.item;
    });
    this._usingSearchRanking = true;
  } else {
    this.filteredItems = this.allItems.filter(function (item) {
      return self.config.filterFn(item, '', self.filters, self) && (!query || self.searchMatch(item, query));
    });
    this.sort();
    // Sections without their own ranking order a search like the global search (global-search.js
    // rank): the best match first, the chosen sort among equals.
    var rank = query && window.app && window.app.globalSearch && window.app.globalSearch.rankerFor(this.name);
    if (rank) {
      var scored = this.filteredItems.map(function (item, index) {
        return { item: item, index: index, score: matchTerms(query, function (term) { return rank(item, term); }) || 0 };
      });
      scored.sort(function (a, b) { return (b.score - a.score) || (a.index - b.index); });
      this.filteredItems = scored.map(function (entry) { return entry.item; });
    }
  }

  if (this.scrollObserver) this.scrollObserver.disconnect();
  this.scrollObserver = null;
  if (this._searchPager) this._searchPager.remove();
  this._searchPager = null;
  this.renderedCount = 0;
  this._groupEntries();
  if (this.dom.grid) this.dom.grid.innerHTML = '';
  this.render();
  if (selectedItem) this.currentDetailIndex = this.filteredItems.indexOf(selectedItem);
  if (window.app && window.app.workspace) window.app.workspace.collectionChanged(this);
  if (window.app && typeof window.app.updateCount === 'function') {
    window.app.updateCount();
  }
};

// Does item match query? A ranked section returns { score, isExact }, the others true. A query
// of several words matches by its phrase or by every word (matchTerms, section-configs.js);
// the global search uses the same, so "show all" there finds exactly these entries.
Section.prototype.searchMatch = function (item, query) {
  var config = this.config, self = this, filters = this.filters;
  if (config.searchScoreFn) {
    var exact = false;
    var score = matchTerms(query, function (term) {
      var match = config.searchScoreFn(item, term, self);
      if (match && term === query) exact = match.isExact;
      return match ? match.score : null;
    });
    return score ? { score: score, isExact: exact } : null;
  }
  return !!matchTerms(query, function (term) { return config.filterFn(item, term, filters, self) || null; });
};

Section.prototype.sort = function () {
  if (this.config.sortFn) {
    this.config.sortFn(this.filteredItems, this.currentSort);
  }
};

// A sorted list has a heading before each level, category or stroke count. The best matches of a
// search come first instead, without headings.
Section.prototype._groupEntries = function () {
  var self = this, groupOf = this.config.groupOf;
  var searching = this.dom.search && normalizeQuery(this.dom.search.value);
  this._groups = groupOf && !searching ? this.filteredItems.map(function (item) { return groupOf(item, self.currentSort); }) : [];
  this._groupSizes = Object.create(null);
  this._groups.forEach(function (label) { if (label) self._groupSizes[label] = (self._groupSizes[label] || 0) + 1; });
  // The heading names the level, so the rows need not repeat it (styles.css).
  if (this.dom.grid) {
    this.dom.grid.classList.toggle('by-level', /^N[1-5]$/.test(this._groups[0] || ''));
    this.dom.grid.classList.toggle('grouped', !!this._groups[0]);
  }
};

Section.prototype._appendCard = function (fragment, index) {
  var label = this._groups[index];
  if (label && label !== this._groups[index - 1]) {
    var heading = document.createElement('h2');
    heading.className = 'list-group';
    heading.textContent = label + ' ';
    var size = document.createElement('span');
    size.textContent = this._groupSizes[label].toLocaleString(window.NIHONGO_I18N.locale);
    heading.appendChild(size);
    fragment.appendChild(heading);
  }
  fragment.appendChild(this.config.createCard(this.filteredItems[index], index, this));
};

Section.prototype.render = function () {
  if (this.batchSize > 0) {
    this.renderBatch();
  } else {
    this._renderAll();
  }
};

Section.prototype._renderAll = function () {
  var grid = this.dom.grid;
  if (!grid) return;
  grid.innerHTML = '';
  var fragment = document.createDocumentFragment();
  for (var i = 0; i < this.filteredItems.length; i++) {
    this._appendCard(fragment, i);
  }
  grid.appendChild(fragment);
  if (this.dom.noResults) {
    this.dom.noResults.classList.toggle('hidden', this.filteredItems.length > 0);
  }
};

Section.prototype.renderBatch = function () {
  if (this.isRendering) return;
  this.isRendering = true;
  if (this.scrollObserver) this.scrollObserver.disconnect();
  this.dom.grid.querySelectorAll('.scroll-sentinel').forEach(function (el) { el.remove(); });

  var pageSize = this._usingSearchRanking ? (this.config.searchPageSize || this.batchSize) : this.batchSize;
  var end = Math.min(this.renderedCount + pageSize, this.filteredItems.length);
  var fragment = document.createDocumentFragment();

  for (var i = this.renderedCount; i < end; i++) {
    this._appendCard(fragment, i);
  }

  this.dom.grid.appendChild(fragment);
  this.renderedCount = end;
  this.isRendering = false;

  if (this.dom.noResults) {
    this.dom.noResults.classList.toggle('hidden', this.filteredItems.length > 0);
  }

  this._updateSearchPager();
  if (this._usingSearchRanking) {
  } else if (this.renderedCount < this.filteredItems.length) {
    this._setupScrollObserver();
  }
};

Section.prototype._updateSearchPager = function () {
  var self = this;
  if (!this._searchPager) {
    this._searchPager = document.createElement('div');
    this._searchPager.className = 'search-pagination';
    this._searchStatus = document.createElement('span');
    this._searchStatus.setAttribute('role', 'status');
    this._searchPager.appendChild(this._searchStatus);
    this._searchMore = document.createElement('button');
    this._searchMore.type = 'button';
    this._searchMore.className = 'btn btn-pill';
    this._searchMore.textContent = tr('Mehr laden');
    this._searchMore.addEventListener('click', function () {
      var firstNewIndex = self.renderedCount;
      self.renderBatch();
      var firstNewCard = self.dom.grid.children[firstNewIndex];
      if (firstNewCard) (firstNewCard.querySelector('.entry-open') || firstNewCard).focus();
    });
    this._searchPager.appendChild(this._searchMore);
    this.dom.grid.insertAdjacentElement('afterend', this._searchPager);
  }
  this._searchStatus.textContent = tr('{count} von {total} Ergebnissen', { count: this.renderedCount, total: this.filteredItems.length });
  this._searchMore.hidden = this.renderedCount >= this.filteredItems.length;
};

Section.prototype._setupScrollObserver = function () {
  if (this.scrollObserver) this.scrollObserver.disconnect();

  var sentinel = document.createElement('div');
  sentinel.className = 'scroll-sentinel';
  this.dom.grid.appendChild(sentinel);

  var self = this;
  this.scrollObserver = new IntersectionObserver(function (entries) {
    // A queued callback can arrive after a search/filter replaced its sentinel.
    if (entries[0].isIntersecting && sentinel.isConnected && !self._usingSearchRanking) {
      self.scrollObserver.disconnect();
      sentinel.remove();
      self.renderBatch();
    }
  }, { rootMargin: '200px' });

  this.scrollObserver.observe(sentinel);
};

Section.prototype.openDetail = function (index, options) {
  if (index < 0 || index >= this.filteredItems.length) return;
  if (window.app && window.app.workspace) return window.app.workspace.present(this, this.filteredItems[index], options);
  if (!this.isOverlayOpen()) this._triggerEl = document.activeElement;
  this.currentDetailIndex = index;
  var item = this.filteredItems[index];
  this.config.openDetail(item, this.dom, this);
  if (this.dom.overlay) this.dom.overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (window.app && typeof window.app.playPop === 'function') {
    window.app.playPop();
  }
  // Focus the close button so keyboard users land inside the overlay
  if (this.dom.closeBtn) this.dom.closeBtn.focus();
};

Section.prototype.closeDetail = function () {
  if (window.app && window.app.workspace) return window.app.workspace.close(this);
  if (this.dom.overlay) this.dom.overlay.classList.add('hidden');
  document.body.style.overflow = '';
  this.currentDetailIndex = -1;
  // Return focus to the element that opened the overlay
  if (this._triggerEl && this._triggerEl.focus) {
    this._triggerEl.focus();
    this._triggerEl = null;
  }
};

Section.prototype.navigateDetail = function (direction) {
  var newIndex = this.currentDetailIndex + direction;
  // The open entry left the list (un-starred under "bookmarks only"): step from where it was.
  if (this.currentDetailIndex < 0 && this._gapIndex >= 0) newIndex = direction < 0 ? this._gapIndex - 1 : this._gapIndex;
  if (newIndex >= 0 && newIndex < this.filteredItems.length) {
    // Paging through the list is browsing, not a lookup (workspace.js: recent entries).
    this.openDetail(newIndex, { paging: true });
  }
};

Section.prototype.isOverlayOpen = function () {
  return this.dom.overlay && !this.dom.overlay.classList.contains('hidden');
};

// Reset a filter group's UI + state (used for cross-section navigation)
Section.prototype.resetFilterGroup = function (stateKey) {
  this.filters[stateKey] = 'all';
  var groups = this.config.filterGroups || [];
  for (var i = 0; i < groups.length; i++) {
    if (groups[i].stateKey === stateKey) {
      var selector = groups[i].selector;
      var controlsEl = this.dom.controls || document;
      controlsEl.querySelectorAll(selector).forEach(function (btn) {
        btn.classList.toggle('active',
          btn.getAttribute(groups[i].dataAttr) === 'all');
      });
      break;
    }
  }
};

// --- Private: Event Wiring ---

Section.prototype._initEvents = function () {
  var self = this;

  // Search input with 200ms debounce
  if (this.dom.search) {
    this.dom.search.addEventListener('input', function () {
      clearTimeout(self.searchTimeout);
      if (self.dom.clearSearch) {
        self.dom.clearSearch.classList.toggle('visible', self.dom.search.value.length > 0);
      }
      self.searchTimeout = setTimeout(function () {
        self.applyFilters();
      }, 200);
    });
  }

  // Clear search button
  if (this.dom.clearSearch) {
    this.dom.clearSearch.addEventListener('click', function () {
      self.dom.search.value = '';
      self.dom.clearSearch.classList.remove('visible');
      self.applyFilters();
      self.dom.search.focus();
    });
  }

  // Sort select
  if (this.dom.sort) {
    this.dom.sort.addEventListener('change', function () {
      self.currentSort = this.value;
      self.applyFilters();
    });
  }

  // Filter button groups
  var groups = this.config.filterGroups || [];
  var controlsEl = this.dom.controls || document;
  for (var i = 0; i < groups.length; i++) {
    (function (group) {
      controlsEl.querySelectorAll(group.selector).forEach(function (btn) {
        btn.addEventListener('click', function () {
          controlsEl.querySelectorAll(group.selector).forEach(function (b) {
            b.classList.remove('active');
          });
          this.classList.add('active');
          self.filters[group.stateKey] = this.getAttribute(group.dataAttr);
          if (window.app && typeof window.app.playSwoosh === 'function') {
            window.app.playSwoosh();
          }
          self.applyFilters();
        });
      });
    })(groups[i]);
  }

  // Overlay close button
  if (this.dom.closeBtn) {
    this.dom.closeBtn.addEventListener('click', function () {
      self.closeDetail();
    });
  }

  // Overlay backdrop click
  if (this.dom.overlay) {
    this.dom.overlay.addEventListener('click', function (e) {
      if (e.target === self.dom.overlay) self.closeDetail();
    });

    // Focus trap: keep Tab within overlay while open
    this.dom.overlay.addEventListener('keydown', function (e) {
      if (window.app && window.app.workspace) return;
      if (e.key !== 'Tab') return;
      var focusable = self.dom.overlay.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Navigation buttons
  if (this.dom.prevBtn) {
    this.dom.prevBtn.addEventListener('click', function () {
      self.navigateDetail(-1);
    });
  }
  if (this.dom.nextBtn) {
    this.dom.nextBtn.addEventListener('click', function () {
      self.navigateDetail(1);
    });
  }
};
