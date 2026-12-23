/* The large kanji on its page: the strokes draw themselves, and a slider steps through them. The
   kanji of the day on the start page is the same drawing without the slider (mount).
   stroke-order/<code point>.svg comes in two formats. AnimCJK has an outline for each stroke and
   a line through its middle; the line is drawn wide and clipped by the outline. KanjiVG has only
   the lines. Opened from disk (file:), the page may not read the files; it then shows the diagram
   as it is, with its own animation. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var CREDITS = {
    AnimCJK: ['AnimCJK', 'https://github.com/parsimonhi/animCJK', 'Arphic Public License'],
    KanjiVG: ['KanjiVG', 'https://kanjivg.tagaini.net/', 'CC BY-SA 3.0']
  };
  var sheet = null, controls = null, credit = null, playBtn = null, slider = null, output = null;
  var svg = null, stop = function () {}, request = 0, clips = 0;

  // { size, source, strokes }: strokes[i] is a list of { line, outline } drawn at the same time;
  // outline is null in the KanjiVG format. null when the text is no stroke diagram.
  function parse(text) {
    var view = /viewBox="0 0 (\d+) \d+"/.exec(text), match;
    if (!view) return null;
    var strokes = [];
    if (text.indexOf('clip-path=') !== -1) {
      var outlines = {}, byDelay = {};
      var outline = /<path id="z\d+d(\w+)" d="([^"]+)"/g;
      while ((match = outline.exec(text))) outlines[match[1]] = match[2];
      // The animation delay in seconds is the number of the stroke.
      var line = /<path\b[^>]*style="--d:([\d.]+)s;"[^>]*clip-path="url\(#z\d+c(\w+)\)"[^>]*\sd="([^"]+)"/g;
      while ((match = line.exec(text))) {
        var number = Math.round(Number(match[1]));
        (byDelay[number] = byDelay[number] || []).push({ line: match[3], outline: outlines[match[2]] || null });
      }
      strokes = Object.keys(byDelay).map(Number).sort(function (a, b) { return a - b; }).map(function (n) { return byDelay[n]; });
    } else {
      var path = /<path\b[^>]*id="kvg:[^"]*-s\d+"[^>]*\sd="([^"]+)"/g;
      while ((match = path.exec(text))) strokes.push([{ line: match[1], outline: null }]);
    }
    if (!strokes.length) return null;
    return { size: Number(view[1]), source: text.indexOf('clip-path=') !== -1 ? 'AnimCJK' : 'KanjiVG', strokes: strokes };
  }

  function node(name, attributes, parent) {
    var el = document.createElementNS(NS, name);
    Object.keys(attributes).forEach(function (key) { el.setAttribute(key, attributes[key]); });
    if (parent) parent.appendChild(el);
    return el;
  }

  // Every stroke pale in the background, and on top one group per stroke that show() reveals.
  function draw(diagram) {
    var root = node('svg', { viewBox: '0 0 ' + diagram.size + ' ' + diagram.size, 'class': 'stroke-svg ' + (diagram.source === 'KanjiVG' ? 'lines' : 'shapes'), 'aria-hidden': 'true' });
    diagram.strokes.forEach(function (parts) {
      parts.forEach(function (part) { node('path', { 'class': 'stroke-ghost', d: part.outline || part.line }, root); });
    });
    diagram.strokes.forEach(function (parts) {
      var group = node('g', { 'class': 'stroke', visibility: 'hidden' }, root);
      parts.forEach(function (part) {
        var line = { 'class': 'stroke-line', d: part.line, pathLength: '1' };
        if (part.outline) {
          var id = 'stroke-clip-' + (++clips);
          node('path', { d: part.outline }, node('clipPath', { id: id }, group));
          line['clip-path'] = 'url(#' + id + ')';
        }
        node('path', line, group);
      });
    });
    return root;
  }

  function strokesOf(root) { return root ? Array.from(root.querySelectorAll('.stroke')) : []; }

  // Shows the first n strokes of a drawing; animate draws the last of them. Returns the drawing time in ms.
  function reveal(root, n, animate) {
    var all = strokesOf(root), time = 0;
    all.forEach(function (group, i) {
      group.setAttribute('visibility', i < n ? 'visible' : 'hidden');
      group.classList.toggle('current', i === n - 1 && (animate || n < all.length));
    });
    if (animate && all[n - 1]) {
      all[n - 1].querySelectorAll('.stroke-line').forEach(function (line) {
        if (!line.animate || !line.getTotalLength) return;
        var share = line.getTotalLength() / root.viewBox.baseVal.width;
        var duration = Math.min(700, Math.max(240, share * 770));
        time = Math.max(time, duration);
        line.animate([{ strokeDashoffset: 1.05 }, { strokeDashoffset: 0 }], { duration: duration, easing: 'ease-in-out' });
      });
    }
    return time;
  }

  // The same on the kanji page, where the slider and the count follow.
  function show(n, animate) {
    var time = reveal(svg, n, animate), all = strokesOf(svg);
    var label = n ? tr('Strich {number} von {count}', { number: n, count: all.length }) : strokeCountLabel(all.length);
    slider.value = String(n);
    slider.style.setProperty('--done', (all.length ? n / all.length * 100 : 100) + '%');
    slider.setAttribute('aria-valuetext', label);
    output.textContent = label;
    return time;
  }

  function reducedMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  // Stroke after stroke: step(n, animate) shows the first n; ends early once visible() is false.
  // Returns a function that stops it.
  function sequence(count, step, visible) {
    var i = 0, wait = null;
    if (count && reducedMotion()) step(count);
    else if (count) {
      step(0);
      wait = setTimeout(next, 350);
    }
    function next() {
      if (!visible()) return;
      if (i >= count) { step(count); return; }
      wait = setTimeout(next, step(++i, true) + 170);
    }
    return function () { clearTimeout(wait); };
  }

  function play() {
    var own = svg;
    stop();
    // Ends when the page was closed or shows another kanji.
    stop = sequence(strokesOf(svg).length, show, function () { return svg === own && !!sheet.offsetParent; });
  }

  function fileOf(kanji) { return 'stroke-order/' + kanji.codePointAt(0) + '.svg'; }
  function readable() { return location.protocol !== 'file:' && typeof window.fetch === 'function'; }
  function read(kanji) {
    var file = fileOf(kanji);
    return window.fetch(file).then(function (response) {
      if (!response.ok) throw new Error(file + ': ' + response.status);
      return response.text();
    }).then(function (text) {
      var diagram = parse(text);
      if (!diagram) throw new Error(file + ': no strokes');
      return diagram;
    });
  }
  function glyphOf(kanji) {
    var glyph = document.createElement('span');
    glyph.className = 'stroke-glyph';
    glyph.lang = 'ja';
    glyph.textContent = kanji;
    return glyph;
  }

  // A drawing without controls in any element (the start page). The element shows the character
  // until the file is read, and keeps it where that fails. Resolves to { source, play }, or null.
  function mount(host, kanji) {
    host.replaceChildren(glyphOf(kanji));
    if (!readable()) return Promise.resolve(null);
    host.classList.add('waiting');
    return read(kanji).then(function (diagram) {
      var root = draw(diagram), end = function () {};
      host.classList.remove('waiting');
      host.replaceChildren(root);
      return { source: diagram.source, play: function () {
        end();
        end = sequence(diagram.strokes.length, function (n, animate) { return reveal(root, n, animate); }, function () { return !!host.offsetParent; });
      } };
    }).catch(function () {
      host.classList.remove('waiting');
      return null;
    });
  }

  function setup() {
    if (sheet) return;
    sheet = document.getElementById('stroke-sheet');
    controls = document.getElementById('stroke-controls');
    credit = document.getElementById('stroke-credit');
    playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'stroke-play';
    playBtn.title = tr('Striche abspielen');
    playBtn.setAttribute('aria-label', playBtn.title);
    playBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
    playBtn.addEventListener('click', function () {
      if (window.app && window.app.playTick) window.app.playTick();
      var embedded = sheet.querySelector('object');
      if (embedded) embedded.data = embedded.data;
      else play();
    });
    slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '0';
    slider.step = '1';
    slider.className = 'stroke-slider';
    slider.setAttribute('aria-label', tr('Strichreihenfolge'));
    slider.addEventListener('input', function () { stop(); show(Number(slider.value)); });
    output = document.createElement('span');
    output.className = 'stroke-count';
    controls.append(playBtn, slider, output);
  }

  // The sources of the drawing as links, in the given element.
  function showCredit(credit, sources) {
    credit.textContent = sources.length ? tr('Strichdiagramm') + ': ' : '';
    sources.forEach(function (source, i) {
      var link = document.createElement('a');
      link.href = CREDITS[source][1];
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = CREDITS[source][0];
      credit.append(i ? ' / ' : '', link, ' · ' + CREDITS[source][2]);
    });
  }

  // Shows one kanji. Until its file is read, and when there is none, the sheet has the character itself.
  function open(kanji) {
    setup();
    stop();
    var own = ++request;
    svg = null;
    sheet.className = 'stroke-sheet waiting';
    sheet.setAttribute('aria-label', kanji);
    sheet.replaceChildren(glyphOf(kanji));
    controls.hidden = true;
    slider.hidden = output.hidden = false;
    showCredit(credit, []);
    if (!readable()) {
      var object = document.createElement('object');
      object.type = 'image/svg+xml';
      object.data = fileOf(kanji);
      object.setAttribute('aria-hidden', 'true');
      sheet.className = 'stroke-sheet embedded';
      sheet.replaceChildren(object);
      slider.hidden = output.hidden = true;
      controls.hidden = false;
      showCredit(credit, Object.keys(CREDITS)); // which of the two it is, the page cannot know
      return Promise.resolve(false);
    }
    return read(kanji).then(function (diagram) {
      if (own !== request) return false;
      svg = draw(diagram);
      sheet.className = 'stroke-sheet';
      sheet.replaceChildren(svg);
      slider.max = String(diagram.strokes.length);
      controls.hidden = false;
      showCredit(credit, [diagram.source]);
      play();
      return true;
    }).catch(function () {
      if (own === request) sheet.className = 'stroke-sheet';
      return false;
    });
  }

  window.StrokePlayer = { parse: parse, draw: draw, open: open, play: play, show: show, mount: mount, credit: showCredit };
})();
