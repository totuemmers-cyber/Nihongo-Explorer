/* The timed test start to finish, once, and its saved history (quiz.js, nihongo-quiz-v1).
   One N5 test runs through the UI with 20 earlier N5 tests and one N4 test already stored:
   no question repeats, the section breaks show their score, the result counts are right and
   claim no JLPT score, the test is saved (the oldest N5 test makes room, N4 is untouched), and
   the setup screen shows the level statistics and the history, which can be cleared.
   It starts with the quiz data failing once: the tab shows the error with a retry.
   Ending a test early and the practice tally are covered in scripts/ui-test.js. */
const assert = require('node:assert/strict');
const { until, installStubs, openPage, LocalResources } = require('./dom-harness.cjs');

const KEY = 'nihongo-quiz-v1';
const earlier = (level, day, correct) => ({ at: new Date(Date.UTC(2026, 0, day)).toISOString(), level, correct, total: 80, seconds: 600,
  sections: [{ name: 'Sprachwissen (Wortschatz)', score: correct, count: 45 }] });

async function run() {
  const seeded = Array.from({ length: 20 }, (_, i) => earlier('N5', i + 1, i)).concat([earlier('N4', 25, 50)]);
  let failOnce = true;
  const resources = new LocalResources({ intercept: name => name === 'onomatopoeia-data.js' && failOnce
    ? (failOnce = false, Promise.reject(new Error('blocked for the test'))) : null });
  const { w, d, errors } = openPage({ hash: '#quiz', resources, ignoreError: e => /onomatopoeia-data|blocked for the test/.test(e.message), beforeParse(w) {
    installStubs(w, { lang: 'de' });
    w.localStorage.setItem(KEY, JSON.stringify({ tests: seeded }));
  } });
  try {
    const error = () => d.querySelector('#quiz-tab .section-error');
    await until(() => error() && !error().classList.contains('hidden'), 'quiz load failure', 30000);
    assert.equal(d.getElementById('item-count').textContent, 'Quiz', 'A failed quiz does not claim to load');
    error().querySelector('.section-error-retry').click();
    await until(() => d.querySelector('.quiz-home-card.test'), 'quiz home after retry', 30000);
    assert(error().classList.contains('hidden'));
    d.querySelector('.quiz-home-card.test').click();
    d.getElementById('quiz-start-test').click();
    // Lookups stay inside the quiz: in jsdom a selector that matches nothing scans the whole page.
    const quiz = d.getElementById('quiz-content');

    // Distractors are drawn afresh, so the prompt and its correct answer identify a question.
    const asked = new Set(), breaks = [];
    let answered = 0, correct = 0;
    while (!quiz.querySelector('.quiz-results')) {
      const choice = quiz.querySelector('.quiz-choice-btn:not([disabled])');
      if (choice) {
        choice.click();
        const question = ['.quiz-prompt', '.quiz-prompt-main', '.quiz-prompt-sub', '.quiz-choice-btn.correct']
          .map(s => (quiz.querySelector(s) || {}).textContent || '').join('|').replace(/\|[1-4](?=[^|]*$)/, '|');
        assert(!asked.has(question), 'Timed test repeated a question: ' + question);
        asked.add(question);
        answered++;
        if (choice.classList.contains('correct')) correct++;
        d.getElementById('quiz-test-next-btn').click();
      } else {
        breaks.push(quiz.querySelector('.quiz-interstitial').textContent);
        quiz.querySelector('.quiz-interstitial button').click();
      }
      assert(answered <= 80, 'Timed test failed to finish');
    }
    assert.equal(answered, 80);
    assert(/^Abschnitt 1 abgeschlossenSprachwissen \(Wortschatz\)\d+ \/ 45 richtig · \d+%/.test(breaks[0]), breaks[0]);
    assert(breaks[1].includes('Ergebnisse anzeigen') && !breaks[1].includes('Weiter zum nächsten Abschnitt'), 'The last break offers only the results');

    const result = d.querySelector('.quiz-results');
    const pct = Math.round(correct / 80 * 100);
    assert.equal(result.querySelector('.overall-status').textContent, correct + ' von 80 Fragen richtig beantwortet');
    assert.equal(result.querySelector('.overall-score').textContent, pct + '% richtig');
    assert.equal(result.querySelectorAll('.quiz-result-row').length, 2);
    assert(!/BESTANDEN|\/\s*180|Leseverständnis/.test(result.textContent), 'No JLPT score, no reading claim');
    const best = Math.max(...seeded.filter(t => t.level === 'N5').map(t => Math.round(t.correct / 80 * 100)));
    assert.equal(result.querySelector('.quiz-results-history').textContent, pct > best
      ? 'Neues Bestergebnis auf N5 (bisher ' + best + '%).' : 'Bestes Ergebnis auf N5: ' + best + '% · zuletzt ' + Math.round(19 / 80 * 100) + '%.');

    // Saved once; the oldest N5 test made room; N4 untouched.
    const saved = JSON.parse(w.localStorage.getItem(KEY)).tests;
    const mine = saved[saved.length - 1];
    assert.deepEqual([mine.level, mine.correct, mine.total], ['N5', correct, 80]);
    assert.deepEqual(mine.sections.map(s => [s.name, s.count]), [['Sprachwissen (Wortschatz)', 45], ['Sprachwissen (Grammatik)', 35]]);
    assert(Number.isInteger(mine.seconds) && !Number.isNaN(Date.parse(mine.at)));
    assert.equal(saved.filter(t => t.level === 'N5').length, 20);
    assert(!saved.some(t => t.at === seeded[0].at), 'The oldest N5 test was dropped');
    assert.equal(saved.filter(t => t.level === 'N4').length, 1);

    // The setup screen: level statistics, the history newest first, clearing.
    [...result.querySelectorAll('button')].find(b => b.textContent === 'Neuer Test').click();
    await until(() => d.querySelector('.quiz-history'), 'history');
    const stats = level => [...d.querySelectorAll('.quiz-test-level-card')].find(c => c.textContent.startsWith(level)).querySelector('.quiz-test-level-stats');
    const n5Best = Math.max(best, pct);
    assert.deepEqual([...stats('N5').querySelectorAll('span')].map(s => s.textContent), ['Zuletzt ' + pct + '% · Bestes ' + n5Best + '%', '20 Tests']);
    assert.deepEqual([...stats('N4').querySelectorAll('span')].map(s => s.textContent), ['Zuletzt 63% · Bestes 63%', '1 Test']);
    assert.equal(stats('N3'), null);
    const rows = d.querySelectorAll('.quiz-history-item');
    assert.equal(rows.length, 21);
    assert(rows[0].textContent.includes(pct + '% · ' + correct + ' von 80 richtig'), rows[0].textContent);
    d.querySelector('.quiz-history-clear').click();
    await until(() => !d.querySelector('.quiz-history'), 'history cleared');
    assert.deepEqual(JSON.parse(w.localStorage.getItem(KEY)).tests, []);

    assert.deepEqual(errors.map(e => e.message), []);
    console.log('Quiz history test passed: one 80-question N5 test, section scores, saved with 20 per level, statistics, history, clearing.');
  } finally {
    w.close();
  }
}
run().catch(e => { console.error(e); process.exitCode = 1; });
