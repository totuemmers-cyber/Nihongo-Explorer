/* Kana tab: extended katakana and the small-character table render and play their examples.
   Also how a word is spoken (app.js speakJP): the output is started with an inaudible tone, a word
   after silence waits for it, and only a word still being spoken is cancelled. */
const assert = require('node:assert/strict');
const { until, installStubs, openPage } = require('./dom-harness.cjs');

async function run() {
  const spoken = [], tones = [], times = [];
  let cancels = 0;
  // These checks cover the German interface (installStubs stores it; English is the default).
  const { w, d, errors } = openPage({ hash: '#kana', beforeParse(w) {
    installStubs(w, { spoken });
    // Web Audio as far as the warm-up tone uses it, and a synthesizer that says when it was asked.
    w.AudioContext = function () {
      this.state = 'running'; this.currentTime = 0; this.destination = {};
      this.createGain = () => ({ gain: {}, connect() {} });
      this.createOscillator = () => { const tone = { frequency: {}, connect(gain) { tone.gain = gain.gain; }, start() { tones.push(tone); }, stop(at) { tone.seconds = at; } }; return tone; };
    };
    const speak = w.speechSynthesis.speak;
    w.speechSynthesis.speak = utterance => { times.push(Date.now()); speak(utterance); };
    w.speechSynthesis.cancel = () => { cancels++; };
  } });
  try {
    await until(() => w.app && w.app.workspace && d.querySelector('.kana-special-table'), 'kana ready');
    const data = w.KANA_DATA;
    const headers = () => [...d.querySelectorAll('.kana-section-header')].map(h => h.textContent);

    // Hiragana mode: the syllable grids keep their 107 cells; loanword sounds stay hidden.
    assert.equal(d.querySelectorAll('button.kana-cell-inner').length, 107);
    assert(!headers().some(h => h.includes('Erweiterte Katakana')));
    const rows = d.querySelectorAll('.kana-special-table tbody tr');
    assert.equal(rows.length, data.special.length);
    assert.equal(rows[0].querySelector('.kana-special-char').textContent, 'っ');
    const examples = d.querySelectorAll('.kana-special-example');
    assert.equal(examples.length, data.special.reduce((n, s) => n + s.examples.length, 0));
    // The first word after silence: the tone starts the output at once, the word follows when it runs.
    let asked = Date.now();
    examples[0].click();
    assert.equal(tones.length, 1, 'The tone starts with the click');
    assert(tones[0].frequency.value <= 40 && tones[0].gain.value <= 0.001 && tones[0].seconds >= 2, 'Inaudible, and as long as a word');
    await until(() => spoken.includes('きって'), 'example playback');
    assert(times[0] - asked >= 300, 'A word after silence waits for the output: ' + (times[0] - asked) + ' ms');
    // The next word finds the output running and does not wait; the tone goes on for it.
    asked = Date.now();
    examples[1].click();
    await until(() => times.length === 2, 'second word');
    assert(times[1] - asked < 200, 'No wait while the output runs: ' + (times[1] - asked) + ' ms');
    assert.equal(tones.length, 2);
    assert.equal(cancels, 0, 'Nothing is cancelled when nothing is being spoken');
    // A word still being spoken is stopped, and the next one leaves the synthesizer a moment.
    w.speechSynthesis.speaking = true;
    asked = Date.now();
    examples[0].click();
    assert.equal(cancels, 1);
    w.speechSynthesis.speaking = false;
    await until(() => times.length === 3, 'word after an interrupted one');
    assert(times[2] - asked >= 100, 'After a cancel: ' + (times[2] - asked) + ' ms');

    // Katakana mode adds the extended grid, and every special row switches script.
    d.querySelector('[data-kana="katakana"]').click();
    assert.equal(w.localStorage.getItem('nihongo-kana-mode'), 'katakana', 'The script choice is kept like the theme');
    await until(() => headers().some(h => h.includes('Erweiterte Katakana')), 'extended katakana');
    const extendedCells = data.extended.reduce((n, r) => n + r.chars.filter(Boolean).length, 0);
    assert.equal(d.querySelectorAll('button.kana-cell-inner').length, 107 + extendedCells);
    assert.equal(d.querySelector('.kana-special-table .kana-special-char').textContent, 'ッ');
    const fa = [...d.querySelectorAll('.kana-char')].find(el => el.textContent === 'ファ');
    assert(fa, 'ファ cell');
    fa.closest('button').click();
    await until(() => spoken.includes('ふぁ'), 'extended playback');

    // The last jump reaches the special table in both modes.
    const jump = [...d.querySelectorAll('.kana-jumps button')].find(b => b.textContent === 'Sonderzeichen');
    jump.click();
    assert.equal(d.activeElement, d.querySelector('.kana-special-table').closest('.kana-section'));

    // Every extended cell has a hiragana spelling for playback and a romanization.
    for (const row of data.extended) for (const ch of row.chars.filter(Boolean)) {
      assert(ch.h && ch.k && ch.r, row.label);
      assert(!/[ァ-ヶ]/.test(ch.h), 'Playback spelling must be hiragana: ' + ch.k);
    }
    assert.deepEqual(errors, []);
    console.log('Kana test passed: ' + extendedCells + ' extended katakana, ' + data.special.length + ' special signs.');
  } finally {
    w.close();
  }
}
run().catch(e => { console.error(e); process.exitCode = 1; });
