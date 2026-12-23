# UI modernization verification

22 September 2026 vocabulary correction checkpoint: rendered in headless Microsoft
Edge at 1440, 390 and 320px, both themes, for 宥す, 明るい and 幾つ (18 states).
No page/detail horizontal overflow occurred. Screenshots in
`../review-output/vocabulary-corrections/` include long notes and examples;
representative desktop/mobile images were visually inspected. The 明るい alternative
accent label was moved onto its own line after inspection. 幾つ hides unknown pitch.
This verifies the correction checkpoint only, not the entire older browser matrix.
UI regressions cover corrected readings, conjugation, aliases, level filters,
unknown/alternative pitch, redirected bookmarks and direct links.

Reading/listening implementation, audio reproduction and additional acceptance checks are documented in [COMPREHENSION.md](COMPREHENSION.md). Collection search fields now have independent flexible wrappers, and vocabulary, grammar reference, onomatopoeia and counter cards have 12px vertical gaps. The user subsequently reviewed and approved the visuals; the automated browser viewport matrix below was not independently performed.

After the 2026-09-05 content expansion, the library provides ten reading and ten listening units per level (100 total). Lint, smoke, UI and declared-color contrast checks were rerun successfully. The comprehension tests additionally cover dynamic totals, unit-ten routes and retained legacy progress. Browser selection was retried but still returned “No browser is available”, with no discovered connections. The expanded lists and new long choices/ruby therefore still need rendered review; the earlier visual approval does not cover these additions.

Implementation date: 2026-09-05.

At that time, the static application used a grouped sidebar, section toolbars, character grids and reference rows. `workspace.js` owns hash navigation, history/session restoration, detail presentation, drawer/Help focus, and shared filter feedback. `Section` retains data loading, ranked filtering, sorting, and pagination. Content schemas and existing bookmark keys remain unchanged.

`styles.css` is a consolidated stylesheet organized into tokens, shared controls, shell, collections, readers, study screens, and responsive layouts. There is no appended legacy override layer.

## Automated checks

- `npm run test:storage`: startup with blocked storage getters/reads; all six bookmark collections and filters using an in-memory fallback; failed additions/removals with stale saved data; saving after quota recovery; malformed JSON and bookmark/session values; preserved bookmark IDs, preferences and reading drafts. `storage.js` shares this handling across bookmarks, theme, sound, workspace state and comprehension progress. A visible status message explains that affected changes last only until the page is reloaded. Existing storage keys remain compatible.
- `npm run lint`: syntax and encoding checks pass.
- `npm run test:smoke`: passes using local `file:` resources, including search ranking, bounded batches, all-results pagination, retry after failed loads, speech, conjugation, related vocabulary, lessons, and a grammar card listing the lesson that teaches it and opening it.
- `npm run test:ui`: passes using local resources under an HTTP origin. Covers native button activation, bookmark propagation, the original focus target after next/close, related-entry Back, section query/count/selection/scroll restoration, refresh, invalid links, lesson/article return, dialog versus pane semantics at 1920/1440/1024/768/390/320px, modal focus containment, drawer and Help dismissal, IME/modifier handling, changeable practice answers, explicit timed start, declined and confirmed exits via button/navigation/history, and timer cleanup.
- `npm run test:search`: the global search (`global-search.js`; Ctrl+K / ⌘K, `/` on tabs without their own search, the sidebar and compact-header buttons). It opens on top of the sidebar search box, as if that box widened, and over the compact header below 1024 px; it has no heading, only an accessible name. Covers learner input (romaji forms such as tabemasu, Kunrei and Hepburn spellings, full-width letters, kana in the other script, vowel length ranking, Latin queries only at word starts, several words as a phrase or word by word with the same count in the tab, one-word buttons, grammar terms in Latin letters such as "te form"), Back from an entry reopening the search at its row, an outside dictionary and digits as kanji numerals when nothing is found, the tab's empty state, and finding a kanji by a part or with the parts picker and stroke count filter. Covers loading every section and the lessons without the vocabulary details, results per section with exact matches first and word-aware meaning ranking, the one-letter minimum, arrow keys and Enter, page shortcuts kept out of the dialog, "show all" giving the section the same query and count with its filters reset (kanji, grammar, lessons), opening an entry as a cross-reference with Back, opening a lesson, Escape and the Esc button in the input row returning focus, a failed section load with retry, and English strings. It also covers Japanese as it is written: an inflected form (食べられなかった) finding 食べる with what was undone, in the dialog and in the vocabulary tab's own ranking; a sentence split into linked parts, with a particle opening its grammar point; and `#search/<text>` addresses, at start-up (the dialog opens over the restored view) and typed into the address bar (the view and its address stay). It covers the reason a result gives when the query is in none of the fields its row shows (an example sentence with the match marked, a spelling variant, a similar meaning (coworker for 同僚), a category, an example word of a kanji, an explanation cut around the match) and the entries opened last: listed newest first while the field is empty, without the entries reached by paging or by a restored view, reopened from the list, and cleared.
- `npm run test:vocab-relations`: the links on a vocabulary card (`renderVocabRelations` in `section-configs.js`). Checks `vocab-verb-pairs.js` against the vocabulary (every verb is exactly one verb entry, no pair twice, no verb on both sides), then on the card of 開ける: the intransitive partner 開く and, on its card, 開ける as the transitive partner with Back; the words with the same reading; the reading and listening units the word appears in, a unit opening with "← Back" to the card and without it from the unit list; a word without any of these; and a reading shared by more than twelve words, with "show all".
- `npm run test:sentence-lookup`: words looked up where they stand (`sentence-lookup.js`). Without a browser, on the real data: a furigana group over two words is divided by their readings (毎日運動 → 毎日 + 運動), furigana choose between entries of one spelling (行っている read おこな is 行う), a word the splitter cut through is put back when its furigana group names it (元気 in 元気になった), a group whose readings do not add up stays whole, a pattern that ends in an inflected verb is named on its parts (～ようにする in ようにしています); about 5,000 example sentences and all 472 passages keep their text and furigana, every passage link stays a part with its entry, and more than 99% of the passage text is tappable. In the page (English): a vocabulary card shows one line of help and unchanged sentences and loads nothing; the first tap says that the dictionary is loading, then the sentence has its parts; a word, an inflected form ("忘れました ← Polite · Past") and a particle each show their card below the sentence; the help line leaves for good; arrows move between parts without changing the card, Enter opens, Escape closes the lookup but not the card; a word in the usage note opens below the note, its card replaces this one without the lookup staying behind, and Back returns; a grammar card divides its furigana and names ～ようにする; a lesson's examples and the Japanese in its text are tappable (not headings or buttons), also from the keyboard; a reading unit's linked words work before the dictionary is loaded, and its endings, particles and counters after.
- `npm run test:start`: the start page (`start.js`). With nothing stored the app opens at `#home`, shows the kanji of the day with a word that uses it from `start-data.js`, says what will appear here and loads no list of a section; keys 1–9 and 0 still switch the ten sections; an address that names no section leads to the start page with a message. With data stored: the practice rows (the unit that was begun, the next unit after the one done, the last test), the recently viewed entries in the order of the search dialog, the bookmarks of every section newest first with at most six rows and "Show all 8 in Vocabulary"; only the lists those rows need are loaded. A row opens its entry and Back returns; "show all" is the section list with only the bookmark filter set; the unit opens with its way back; the last test leads to the tests with their history; clearing the history removes that block only. The backup: the exported object equals what is stored and is saved as a dated file; a file that is no backup changes nothing; an import adds bookmarks (this device's first), recent entries, attempts (each once, by date, the result on screen stays last, answers on screen stay) and tests (each once, the newest 20 per level), ignores invalid parts, and a second import of the same file adds nothing. The pair of the day: the same in both languages, no kanji or word twice, every word with its kanji, another pair after midnight on a page left open, each part opening its entry. An import on another page. Without `start-data.js` the rest of the page works.
- `npm run audit:start-data`: `start-data.js` and `en/start-data.js` match the kanji and vocabulary they are made from. Run `npm run build:start-data` after `build:vocab-runtime` or `build:english`, before `build:versions`.
- `npm run test:phrases`: example sentences for a phrase (`phrase-search.js`). Word forms, separated German verbs, synonyms, words that only look alike, negation and similar sentences against small lists; 50 everyday phrases against the real sentences (one of the first three has to say it) and the time per search; then the group in the search: loaded with the first phrase and only then, its place among the results, marks, speech button, a tapped word, its card and Back to the sentence, Enter and the arrow keys, more sentences, a failed load and the second try.
- `npm run audit:phrases`: `phrases-data.js` and `en/phrases-data.js` match the vocabulary examples. Run `npm run build:phrases` after `build:vocab-runtime`, `build:english` or a change to `phrase-search.js`.
- `npm run test:quiz-history`: the one full timed test in the suite, and the results it keeps (`nihongo-quiz-v1`). With 20 earlier N5 tests and one N4 test stored, it runs an 80-question N5 test through the UI: no question repeats, each section break shows its score and the last offers only the results, the result counts are right and claim no JLPT score, the test is saved (the oldest N5 test makes room, N4 is untouched), and the setup screen shows the level statistics and the history, which can be cleared. `test:ui` checks that a test ended early is not saved and the practice tally for the session.
- `npm run test:lookup`: `japanese-lookup.js` on the real data, without a browser. Fixed inflected forms with their reasons, guards against false matches (さかな is not 坂 + な), the search score, every form the conjugation tables show on a verb card leading back to that card (at least 99.8%; the remaining gaps are ない/なかった, which have their own entry, and rare classical forms), sentence splits (particles after kanji, kana-only text, suffixes after numbers, numbers with counters, unknown words marked instead of guessed, names before an honorific, rare reading-only words losing to common ones, one-kanji verb stems, alternatives, which of the words that sound the same comes first (汗をかいた is 掻く, 手紙をかいた 書く; `same-sound-data.js` names only words that have a card), word-plus-particle spellings, Latin text) and the time to split the 300-character maximum.

The search accepts Japanese as it is written. `japanese-lookup.js` reduces an inflected form step by step with ending rules (about 250, generated from the godan table plus ichidan, する, 来る, い- and な-adjective and auxiliary rules) and accepts a result only when a vocabulary entry of the matching kind carries it, so 食べられなかった → 食べる (potential or passive · negative · past). Over the inflected verb and adjective forms that MeCab finds in the app's 184 reading and listening units, it finds the right card for 95.6% (the plain substring search found 6.6%). A pasted sentence is split by the cheapest path through the text: headwords cost least, then inflected headwords, then words found by their kana reading; after a kanji or katakana word, は, が, を, に … are particles, and particles and the copula link to their grammar points. A single kanji without a word links to its kanji card. Splitting takes at most the first 300 characters. `#search/<text>` (spaces may be written as `+`) opens the dialog with that text; the help shows the full address with `%s` for the browser's search-engine setting.
- `npm run test:stroke-player`: the large kanji on its page (`stroke-player.js`). Splits all 2,836 stroke diagrams (AnimCJK and KanjiVG format) and compares the number of strokes with the card; then in the page: slider, play button, credit line, a missing file (the character stays) and a page without `fetch`, as when opened from disk (the diagram is embedded with its own animation). Also the drawing without controls used on the start page (`mount`).
- `npm run audit:versions`: the address of every script and stylesheet carries a version from the file's content (`styles.css?v=…` in `index.html`, `file-versions.js` for files loaded later). GitHub Pages lets browsers keep files for ten minutes; without versions, the language switch after an update showed the new page with the old styles. Run `npm run build:versions` before each commit that changes a file the page loads, after `build:english`.
- `npm run test:contrast`: all 36 declared text/background combinations exceed 4.5:1 in both themes, the text on the indigo cloth and the colors for right and wrong answers included.

The DOM tests simulate native button default activation because jsdom does not generate it. They verify responsive state and semantics, not rendered layout or browser Tab order. Contrast tests verify declared colors, not screenshots.

## Indigo look (23 December 2026)

The app has a new look and a layout that puts the content first. It replaces the sidebar, page header and card layout described further below where the two differ.

- **Look:** indigo cloth with a faint wave pattern (`--band`, `--wave`) on the navigation, the start page's head and the kanji page; white or dark blue pages; one pale red (`--hot`) only for the stroke being drawn. Latin text is set in Zen Kaku Gothic New (`fonts/`, Latin glyphs only, 34 KB), Japanese always in Noto Sans JP, whose き and さ have separate strokes as in handwriting.
- **Navigation:** a 92 px rail from 1024 px, with "Mehr" for language, help, theme, sound and reading aids. Below that a bar at the bottom (Start, Kanji, Vocabulary, Search, More); "More" opens a sheet with every section and the settings.
- **One bar per section:** title and count, view switch, search, levels, filters, bookmarks and a random entry in one line that stays at the top. Below 1400 px the select boxes move into a "Filter" menu; on the phone the title is only read out and the view switch scrolls away. Active filters appear in one line above the list.
- **Lists** are rows (word, reading with its pitch line, meaning) under sticky headings with the number of entries. Kanji and radicals are tiles. Word pieces such as 〜たち come after the words of their level.
- **An entry** opens beside its list from 1280 px (400 px, 460 px from 1680 px), else as a dialog, full-screen on the phone. **A kanji** opens as a page of its own from 1024 px: the strokes draw themselves and a slider steps through them. The list behind it is inert, the rail is not. With reduced motion the finished kanji shows at once.
- Choosing the section that is already open returns to its list.

Measured in headless Edge, position of the first entry and entries fully visible:

| | before | now |
| --- | --- | --- |
| Vocabulary 1440 × 900 | 461 px, 3 | 117 px, 13 |
| Vocabulary 390 × 844 | 644 px, 1 | 135 px, 8 |
| Kanji 390 × 844 | 706 px, 0 | 143 px, 12 |

Every section, an open entry of each, a lesson, a reading unit, a quiz question and the help were swept at 360, 390, 768, 1024, 1180, 1280, 1440 and 1920 px, each width in one or two combinations of language and theme, not in all four: no horizontal overflow, no console errors, rendered text at least 4.5:1 (3:1 for large text), controls at least 44 px high or with a touch area of that height. Not tested on a real phone or with a screen reader.

## Start page (30 November 2026)

The app opens on a start page (`#home`, `start.js`) when the address names no section; before, it opened on the kana chart. Since 30 November 2026 it also opens there when a fresh visit's address names only a section (`#kana` from a bookmark or a browser suggestion; `workspace.js` reads the navigation type). A reload, Back/Forward, links to an entry or unit (`#vocab/…`) and `#search/…` keep their view. "Start" is the first row of the sidebar and the target of the logo; it has no number key, because 1–9 and 0 belong to the ten sections.

The page stores nothing itself. It shows what the app keeps already, each row being the row of the global search: under "Practice" the reading and the listening unit to go on with (one that was begun, else the next without a result at the level of the latest attempt) and the last test; "Recently viewed" (the list of the search dialog, with the same "clear history"); "Bookmarks" of all six sections, newest first, six per section, then "Show all … in …", which is that section's own list with "Bookmarks only" set. A block with nothing to show is left out; with nothing at all one sentence says so. Lessons are not part of "Practice": nothing records that a lesson was read.

"Your data" exports bookmarks, recent entries, reading and listening progress and test results as one file (`nihongo-explorer-YYYY-MM-DD.json`) and imports such a file. The settings of a device (language, theme, sound, kana mode, reading aids) are not in it. An import only adds: bookmarks and recent entries the browser lacks, attempts and tests it lacks (the same one once, within the existing limits of 15 recent entries and 20 tests per level). Answers on screen and their result stay this browser's. Each part is merged by the module that owns it (`addBookmarks`, `importRecent`, `importProgress`, `importHistory`), and only `nihongo-*` keys are written.

Rendered in headless Edge at 1440 and 390 px, light and dark, German and English, empty and with data. No horizontal overflow, no console errors.

### Kanji of the day with a word, and a calmer page (23 December 2026)

- **Kanji of the day** in the indigo head: its strokes draw themselves as on the kanji page (same code, `StrokePlayer.mount`), with meanings, the first kun and on reading and the credit for the diagram; it opens the kanji's page. Opened from disk, it shows the character instead of the drawing.
- **A word that uses it** beside it: pitch line, meaning, speech button and its first example with furigana; the words of the example can be looked up. In 570 of the 586 pairs the word has a reading shown beside the kanji.
- The pair follows from the date on the device's calendar alone, so every device shows the same one without an account. The list is fixed and shuffled by a hash: 586 kanji of N5 to N3, each with its own common word of N5 to N3 whose level a source confirms. Illness, death, crime and the like are left out (`UNPLEASANT` in `scripts/build-start-data.cjs`). When the kanji or vocabulary change, the order can shift.
- It comes from `start-data.js` (230 KB, 70 KB compressed). The lists of the sections load only when something is opened or stored.
- **Recently viewed** is a row of large characters with their meaning; on the phone it scrolls sideways. Without anything under "Practice", the bookmarks use both columns.
- **"Your data"** (export and import) is in the menu "More", on every page. An import there leaves the page as it is.
- The page has no search field of its own: the search is in the rail and in the bar at the bottom. A wall of all 2,836 kanji, lit once opened, was part of the page for one day (`31c2828`) and was taken out again; a backup file with its `seenKanji` still imports.

Back in the app now returns to the exact position. The browser used to restore a position of its own after the app had, one it had noted when the view had already changed: from a cross-reference, the vocabulary list came back at 491 px instead of 2,200. `history.scrollRestoration` is therefore `manual`; after a reload the start page returns to its position as its data arrives.

Checked in headless Edge at 1440, 1024, 820, 390 and 360 px, light and dark, German and English, empty and with data: no horizontal overflow, no console errors. All 586 pairs were measured at 1440 and 360 px in English and at 1024 and 390 px in German: nothing overflows, no word breaks onto a second line. Not tested on a real phone or with a screen reader.

## Phrases in the search (23 December 2026)

A phrase in the reader's language ("turn left", "links abbiegen") finds example sentences by their translation. Before, 16 of 40 everyday phrases found nothing or only unrelated entries, although the vocabulary cards had fitting sentences.

- `phrase-search.js` matches words in any form (wore, *biege … ab*), by a short list of everyday synonyms and, in German, by the last part of a compound (*Hotelreservierung*). Words such as "the", "ich" or "haben" only help to order the results. The order is how much of the phrase and of the sentence is shared, rare words counting more; then the words standing together, the same negation, the easier level.
- When no sentence has every word, up to three similar ones appear at the end, under "Similar example sentences" with the note that no sentence contains every word. A sentence without the "not" of the phrase counts as similar only.
- A single word gets sentences when the vocabulary lacks it or has it only as a further meaning: "hungry" finds 貪欲 (greedy; avid, hungry) and, below it, お腹がすきました.
- Entries that carry the phrase itself (credit card, 写真を撮る) come first, the sentences before entries that only contain the words somewhere.
- The sentences are in `phrases-data.js` and `en/phrases-data.js` (18,961 sentences, 1.4 MB compressed), made by `scripts/build-phrases.cjs`: all of N5 to N3 and, of the harder ones, those of up to 14 characters that bring a new word. All 48,700 would be 4 MB. Choosing the harder ones by the frequency of their word answered no further test phrase; choosing short ones did. The files load with the first phrase, not with the search.
- Measured: of 60 phrases tried once and not used for tuning, 45 had a fitting sentence in first place. What was missing after that was mostly not in the sentences ("set the table", "charge my phone"). On a phone with a processor slowed down four times, the sentences add about 30 ms to a search; the first phrase takes 2.5 s at 9 Mbit/s and 6.7 s at 1.6 Mbit/s, while the other results are there at once.
- Limits: it compares words, not meaning. "Über die Straße gehen" finds "Diese Straße geht noch weiter".

## Words looked up where they stand (30 November 2026)

Every Japanese sentence the app shows can be tapped: example sentences on vocabulary, grammar, onomatopoeia and counter cards, lesson examples, reading passages and listening transcripts, and the Japanese inside usage notes, explanations and lesson text. A tap opens one small card below the sentence (below the paragraph for running text): the entry with reading, level and meaning, the form the word stands in, the pattern it belongs to, other words it may be, and the way to the full card. Particles and patterns lead to their grammar point, a number with its counter to the counter, a lone kanji to its kanji card; what the dictionary lacks says so and links to Jisho (and Wadoku in German). A word in Latin letters with a card (ATM, PDF, 3D, Wi-Fi) is tappable like any other; other Latin text is not. A text of more than 300 characters pasted into the search is shown as such a tappable text, up to 4,000 characters, in place of a breakdown cut at 300.

The sentences look as before: no underlines or markers, only a pointer cursor and a hover background on wide screens, and the selected word highlighted while its card is open. One line ("Tap a Japanese word to look it up.") stands above the examples and at the top of a lesson until the first lookup (`nihongo-word-lookup` in localStorage); Help keeps a sentence about it. The quiz is left out on purpose: a tappable question would give its answer away.

The splitter's data (vocabulary list, grammar, kanji, counters; no vocabulary details) loads on the first pointer movement over a sentence, focus on one, or tap, not when a card opens. Sentences are then rebuilt a few at a time between frames. Keyboard: a sentence is one Tab stop, ←/→ move between its parts, Enter or Space opens the card, Escape closes it. Japanese inside running text is for the pointer only, so a note does not become a row of Tab stops.

Rendered in headless Edge at 1440 and 390 px, light and dark, German and English: cards, a note, a grammar card, a lesson with a table, a reading unit and a long text in the search. No horizontal overflow, no console errors.

## Browser acceptance gate — pending

The Browser runtime initialized, but selection reported “No browser is available” and discovery returned an empty list. No connected-browser screenshots or visual acceptance claim have been produced.

Once a browser is connected, serve this directory locally (`python -m http.server 8765 --bind 127.0.0.1`) and open `http://127.0.0.1:8765/`.

Capture and inspect these states:

| Viewport | Required review |
| --- | --- |
| 1440px | Every section in light and dark themes; vocabulary with the nonmodal reader, Kanji as a page; grammar index and lesson article; both number subviews; practice and timed quiz |
| 1920px | Dense Kanji/radical grids, long vocabulary rows, long reference and lesson content |
| 1024px | Navigation rail and centered modal details; labeled filters; long tables |
| 768px | Bottom bar and centered modal details; long German and Japanese content |
| 390px, 320px | Bottom bar, fullscreen details, Kana tables, reference rows, lesson tables, counters and quiz choices |

For every viewport check visible keyboard focus, actual Tab order, 44px targets, no page-level horizontal overflow, locally scrolling labeled tables, selected-result visibility, scroll preservation, and theme readability. Repeat with reduced motion. Inspect the empty-bookmark state, no matches, failed lazy loading and retry, and next/previous at collection boundaries. Save actual screenshots before declaring the visual gate complete.

## Link examples

- `#kana`, `#vocab`, `#kanji`
- `#kanji/水` (the address bar may percent-encode Japanese characters)
- `#grammar/lesson`, `#grammar/lesson/lesson-n1-pretext`
- `#counters/numbers`

Entry routes use the existing data IDs, including source-scoped vocabulary IDs. Invalid entry routes return to the collection with a visible explanation. Filters and browsing state are retained in session storage where available; the application still works when session storage is unavailable.

## Vocabulary revision checkpoint — 22 September 2026

The vocabulary-specific browser checks ran in a dedicated headless Edge profile
against the local application. Thirty detail states covered 宥す, お父さん, 幾ら,
the new イクラ entry, and unknown-pitch 幾つ at 1440/390/320px, in light and dark
themes. All loaded their exact deep-link IDs, with no page or reader horizontal
overflow. The checks found one pitch diagram for 宥す/お父さん, two attested
alternatives for each いくら sense, and a hidden diagram for 幾つ.

Screenshots and layout findings are saved in
`../review-output/vocabulary-workflow/`. The 320px dark family examples/note,
1440px light food detail, and 390px light price/concessive detail were visually
inspected for wrapping, readable spacing and sense separation. Long notes and
examples remain accessible through the existing reader scrolling.

The UI regression suite also checks that searching いくら finds both entries,
the N5 filter includes the food entry while preserving the price entry's N3
estimate, its explicit addition ID opens directly, and bookmarking the food does
not bookmark the price question. Storage, smoke, UI and declared-color contrast
tests passed. This is vocabulary checkpoint verification; it does not close the
broader all-section browser gate or the incomplete vocabulary editorial gate.
