/* The large kanji on its page (stroke-player.js): every stroke diagram splits into as many strokes
   as the card names, the slider steps through them, and a missing or unreadable file leaves the
   character itself. */
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { ROOT, until, installStubs, openPage } = require('./dom-harness.cjs');

const fileOf = kanji => path.join(ROOT, 'stroke-order', kanji.codePointAt(0) + '.svg');

async function boot(fetch) {
  const { w, d, errors } = openPage({ hash: '#kanji', beforeParse(w) {
    installStubs(w, { lang: 'en' });
    w.fetch = fetch;
    // No motion: the finished kanji shows at once. (jsdom has no matchMedia of its own.)
    w.matchMedia = query => ({ matches: /reduced-motion/.test(query), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  } });
  await until(() => w.app && w.app.workspace && w.app.sections.kanji && w.app.sections.kanji.isLoaded && w.StrokePlayer, 'kanji section', 30000);
  return { w, d, errors, sec: w.app.sections.kanji };
}
const closing = w => { try { w.close(); } catch (error) { /* the embedded diagram is still loading */ } };
const open = (w, kanji) => w.app.workspace.openRelated('kanji', k => k.kanji === kanji);
const fromDisk = file => {
  const full = path.join(ROOT, String(file));
  return Promise.resolve(fs.existsSync(full) ? { ok: true, status: 200, text: () => Promise.resolve(fs.readFileSync(full, 'utf8')) } : { ok: false, status: 404 });
};

async function player() {
  const { w, d, errors, sec } = await boot(fromDisk);
  try {
    const { parse } = w.StrokePlayer, wrong = [], sources = {};
    const cards = [...w.KANJI_DATA, ...w.KANJI_N1_DATA];
    for (const card of cards) {
      const diagram = parse(fs.readFileSync(fileOf(card.kanji), 'utf8'));
      if (!diagram || diagram.strokes.length !== card.strokes) wrong.push(card.kanji + ' ' + (diagram ? diagram.strokes.length : 'none') + ' of ' + card.strokes);
      else {
        sources[diagram.source] = (sources[diagram.source] || 0) + 1;
        const outlined = diagram.strokes.every(parts => parts.every(part => part.line && !!part.outline === (diagram.source === 'AnimCJK')));
        if (!outlined) wrong.push(card.kanji + ' lacks an outline');
      }
    }
    assert.deepEqual(wrong, [], 'Stroke diagrams that do not match their card');
    assert(sources.AnimCJK > 2000 && sources.KanjiVG > 500, 'Both formats are read: ' + JSON.stringify(sources));
    assert.equal(parse('<html>Not found</html>'), null);

    await open(w, '食');
    await until(() => d.querySelector('#stroke-sheet .stroke-svg'), 'strokes of 食');
    const visible = () => [...d.querySelectorAll('#stroke-sheet .stroke')].filter(g => g.getAttribute('visibility') === 'visible');
    const slider = d.querySelector('.stroke-slider');
    assert.equal(d.querySelectorAll('#stroke-sheet .stroke').length, 9);
    assert.equal(visible().length, 9);
    assert.equal(slider.max, '9');
    assert.equal(d.querySelector('.stroke-count').textContent, 'Stroke 9 of 9');
    slider.value = '5';
    slider.dispatchEvent(new w.Event('input'));
    assert.equal(visible().length, 5);
    assert.deepEqual([...d.querySelectorAll('#stroke-sheet .stroke')].map(g => g.classList.contains('current')).indexOf(true), 4, 'The fifth stroke is the current one');
    assert.equal(slider.getAttribute('aria-valuetext'), 'Stroke 5 of 9');
    slider.value = '0';
    slider.dispatchEvent(new w.Event('input'));
    assert.equal(visible().length, 0);
    assert.equal(d.querySelector('.stroke-count').textContent, '9 strokes');
    d.querySelector('.stroke-play').click();
    assert.equal(visible().length, 9);
    assert.match(d.getElementById('stroke-credit').textContent, /^Stroke diagram: AnimCJK · Arphic Public License$/);

    // The same drawing without controls, in any element (the start page).
    const place = d.body.appendChild(d.createElement('div'));
    const small = w.StrokePlayer.mount(place, '目');
    assert.equal(place.textContent, '目', 'The character until the file is read');
    const mounted = await small;
    assert.equal(mounted.source, 'AnimCJK');
    assert.equal(place.querySelectorAll('.stroke').length, 5);
    mounted.play();
    assert.equal([...place.querySelectorAll('.stroke')].filter(g => g.getAttribute('visibility') === 'visible').length, 5);
    assert.equal(await w.StrokePlayer.mount(place, '〇'), null);
    assert.equal(place.textContent, '〇', 'A kanji without a file stays a character');
    assert.equal(d.querySelectorAll('#stroke-sheet .stroke').length, 9, 'The kanji page keeps its drawing');
    place.remove();

    const lines = cards.find(card => parse(fs.readFileSync(fileOf(card.kanji), 'utf8')).source === 'KanjiVG');
    await open(w, lines.kanji);
    await until(() => d.querySelector('#stroke-sheet .stroke-svg.lines'), 'strokes of ' + lines.kanji);
    assert.equal(d.querySelectorAll('#stroke-sheet .stroke').length, lines.strokes);
    assert.match(d.getElementById('stroke-credit').textContent, /KanjiVG · CC BY-SA 3\.0$/);
    assert.equal(sec.selectedItem.kanji, lines.kanji);
    assert.deepEqual(errors.map(e => e.message), []);
  } finally { closing(w); }
}

// A file that is not there leaves the character; without fetch (opened from disk) the diagram is embedded.
async function fallbacks() {
  for (const [name, fetch] of [['missing', () => Promise.resolve({ ok: false, status: 404 })], ['embedded', undefined]]) {
    const { w, d } = await boot(fetch);
    try {
      await open(w, '食');
      const sheet = d.getElementById('stroke-sheet');
      if (name === 'missing') {
        await until(() => !sheet.classList.contains('waiting'), 'missing diagram');
        assert.equal(sheet.textContent, '食');
        assert(d.getElementById('stroke-controls').hidden, 'Controls without strokes');
        assert.equal(d.getElementById('stroke-credit').textContent, '');
      } else {
        assert.match(sheet.querySelector('object').data, /stroke-order\/39135\.svg$/);
        assert(d.querySelector('.stroke-slider').hidden && !d.getElementById('stroke-controls').hidden);
        assert.match(d.getElementById('stroke-credit').textContent, /AnimCJK .*\/ KanjiVG/);
      }
    } finally { closing(w); }
  }
}

Promise.all([player(), fallbacks()]).then(() => { console.log('Stroke player test passed.'); process.exit(0); }, error => { console.error(error); process.exit(1); });
