/* The large kanji on its page: the strokes draw themselves, and a slider steps through them.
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
  var svg = null, timer = null, request = 0, clips = 0;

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

  function strokes() { return svg ? Array.from(svg.querySelectorAll('.stroke')) : []; }

  // Shows the first n strokes; animate draws the last of them. Returns the drawing time in ms.
  function show(n, animate) {
    var all = strokes(), time = 0;
    all.forEach(function (group, i) {
      group.setAttribute('visibility', i < n ? 'visible' : 'hidden');
      group.classList.toggle('current', i === n - 1 && (animate || n < all.length));
    });
    if (animate && all[n - 1]) {
      all[n - 1].querySelectorAll('.stroke-line').forEach(function (line) {
        if (!line.animate || !line.getTotalLength) return;
        var share = line.getTotalLength() / svg.viewBox.baseVal.width;
        var duration = Math.min(700, Math.max(240, share * 770));
        time = Math.max(time, duration);
        line.animate([{ strokeDashoffset: 1.05 }, { strokeDashoffset: 0 }], { duration: duration, easing: 'ease-in-out' });
      });
    }
    var label = n ? tr('Strich {number} von {count}', { number: n, count: all.length }) : strokeCountLabel(all.length);
    slider.value = String(n);
    slider.style.setProperty('--done', (all.length ? n / all.length * 100 : 100) + '%');
    slider.setAttribute('aria-valuetext', label);
    output.textContent = label;
    return time;
  }

  function reducedMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  function play() {
    clearTimeout(timer);
    var count = strokes().length, i = 0, own = svg;
    if (!count) return;
    if (reducedMotion()) { show(count); return; }
    show(0);
    function next() {
      // The page was closed or shows another kanji.
      if (svg !== own || !sheet.offsetParent) return;
      if (i >= count) { show(count); return; }
      timer = setTimeout(next, show(++i, true) + 170);
    }
    timer = setTimeout(next, 350);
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
    slider.addEventListener('input', function () { clearTimeout(timer); show(Number(slider.value)); });
    output = document.createElement('span');
    output.className = 'stroke-count';
    controls.append(playBtn, slider, output);
  }

  function showCredit(sources) {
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
    clearTimeout(timer);
    var own = ++request, file = 'stroke-order/' + kanji.codePointAt(0) + '.svg';
    svg = null;
    sheet.className = 'stroke-sheet waiting';
    sheet.setAttribute('aria-label', kanji);
    sheet.textContent = '';
    var glyph = document.createElement('span');
    glyph.className = 'stroke-glyph';
    glyph.lang = 'ja';
    glyph.textContent = kanji;
    sheet.appendChild(glyph);
    controls.hidden = true;
    slider.hidden = output.hidden = false;
    showCredit([]);
    if (location.protocol === 'file:' || typeof window.fetch !== 'function') {
      var object = document.createElement('object');
      object.type = 'image/svg+xml';
      object.data = file;
      object.setAttribute('aria-hidden', 'true');
      sheet.className = 'stroke-sheet embedded';
      sheet.replaceChildren(object);
      slider.hidden = output.hidden = true;
      controls.hidden = false;
      showCredit(Object.keys(CREDITS)); // which of the two it is, the page cannot know
      return Promise.resolve(false);
    }
    return window.fetch(file).then(function (response) {
      if (!response.ok) throw new Error(file + ': ' + response.status);
      return response.text();
    }).then(function (text) {
      if (own !== request) return false;
      var diagram = parse(text);
      if (!diagram) throw new Error(file + ': no strokes');
      svg = draw(diagram);
      sheet.className = 'stroke-sheet';
      sheet.replaceChildren(svg);
      slider.max = String(diagram.strokes.length);
      controls.hidden = false;
      showCredit([diagram.source]);
      play();
      return true;
    }).catch(function () {
      if (own === request) sheet.className = 'stroke-sheet';
      return false;
    });
  }

  window.StrokePlayer = { parse: parse, draw: draw, open: open, play: play, show: show };
})();
