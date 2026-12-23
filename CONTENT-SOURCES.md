# Example sentences of the app's own — 30 November 2026

On 2 March 2026, 3,771 vocabulary entries were imported from WaniKani's vocabulary (commit
`09da898`), each with one example sentence. Those sentences were not written for this app:
they came with the import, and dozens of them name WaniKani's makers and its mascot. The
October enrichment gave every card further examples of its own, but 3,046 imported sentences
were still shown unchanged on 30 November 2026, 374 in an edited form, and on 77 cards a polite
or slightly reworded variant stood beside them. Batch 241 replaces all 3,497 sentences, on 3,419
cards, with sentences written for this app. No card lost an example.

**Which sentences.** Every example of the library was compared with the sentences the import
commit added (kit `.content-cache/review-2026-11-30/wk`, gitignored): the same text; or, for the
same word, a longest-common-subsequence similarity of 0.5 or more (the edited forms; 35 pairs
between 0.3 and 0.5 were read by hand and counted as the same sentence reworded). A second pass
over the new state found the variants: kept examples that were still that close to the import's
sentence for their word. Three examples left at 0.50–0.54 were read and are different sentences
that share only the headword and a short frame.

**How they were written.** Authors worked in 23 chunks (22 by level, one for the variants), from
the card alone: meaning,
usage note, the examples that stay, and a label of the outgoing sentence's situation. They never
saw the outgoing sentence. A mechanical check required the headword in the card's reading, romaji
that lines up with the Japanese (so every new sentence has complete furigana), a length that fits
the level, and distance from the outgoing sentence and from the kept examples. An independent
reviewer then read every chunk against its cards and corrected 170 rows (translations first, then
sentences that mirrored a kept example, a few facts and readings); five more were corrected in the
main session. New romaji is Modified Hepburn with macrons.

**Usage notes.** 328 notes described the removed sentence ("im ersten Beispiel …", a phrase or
particle only that sentence had, a name) and were adjusted to the examples the card now shows.
Two notes (〜たち, 〜殿) had taken a name from the import's sentences; no name of that source is
left in any meaning, note or example, German or English.

**Records.** The edits are reviewed revisions through `scripts/vocabulary-text-corrections.cjs`:
lists `2026-11-examples.json`, `2026-11-examples-notes.json` and `2026-11-examples-2.json`, packets
`241-examples-*`. A list names an outgoing sentence by its position and a fingerprint, not by its
text. 216 reference decisions bound to the changed cards were renewed unchanged. The English
follows in `i18n/en/vocab.json`.

**What stays.** The entries themselves (word, reading, meaning) were checked against JMdict and
rewritten where needed in the October enrichment.

**Removed from the base files and the review record (30 November 2026).** The app loads only the
generated `vocab-runtime*.js`, but the base files `vocab-n*.js`, `yojijukugo-data.js`,
`vocab-correction-rules.js` and the review batches under `scripts/vocabulary-completion` still held
the replaced sentences as history. On the user's instruction they were taken out there too:

- **What.** 14,642 texts on 3,768 cards: the import's sentences, every later form of them that a
  revision recorded (similarity 0.5 or more on the same card) and the sentences batch 241 replaced
  (4,317 Japanese sentences), with the romaji (5,625) and the German (4,700) that stood beside them.
  Left alone: any text an example of today uses, sentences the repository already had before the
  import, and the authoring TSVs.
- **How.** Each text became a marker that keeps its place and tells the texts apart, for example
  `【削除された例文 6aa22e9990】`, `[removed example …]`, `[entfernter Beispielsatz …]` (the number is
  the start of the text's SHA-256). A text was replaced where it is a string of its own; inside a
  longer string (a review field that lists a card's examples) only where it stands on its own or
  is at least 8 characters long (14 for romaji and German). Strings the app shows today were never
  touched.
- **The seal.** The record is bound by hashes: every revision names the content before and after
  it, its predecessor and its approvals, and the manifest names every batch. All of these were
  recomputed: the import was replayed with every SHA-256 computed a second time on the cleaned
  input, which gave the new value for each of the 33,005 hashes that depend on a removed text, and
  the old values were replaced by the new ones throughout. 666 files changed (652 of the record,
  the six base files, the rules, two manifests, five correction lists). The replay of the cleaned
  record passes every check, and the files the app loads are byte for byte the same as before.
- **What this means for the record.** It still shows where an imported example stood, what
  replaced it and why, but no longer its wording; the approvals and hashes of the affected
  revisions date from this re-sealing, not from their original review. Five everyday phrases of
  the import (大好きです。, 了解しました。 and the like) still occur as part of sentences and a note of
  the app's own. Review remarks that mention a name from the removed sentences were left.
- **Git history.** Earlier commits still contained the old files, so on the user's instruction the
  history up to 30 November 2026 was replaced by a single commit of the cleaned state. Commit
  hashes cited in this and the other documents, and in the review record, refer to that earlier
  history, which is no longer part of the repository.

# Flaws noticed along the way — 30 November 2026 (batch 242)

The authors and reviewers of batch 241 noted about 150 flaws on the same cards that had nothing
to do with the new sentences. Four editors checked each against the card and an independent
reviewer read every fix. 104 cards were corrected (list `2026-11-side-findings.json`, packets
`242-side-*`): 44 usage notes (wrong statements such as the reading of 三足 or 「ふるさと」 as a 童謡,
broken German, an editorial remark), 65 examples on 59 cards (a wrong or stiff translation, a
sentence that relied on a rare reading or contradicted its own note, romaji slips, and one of two
cards that shared a sentence), six meanings (茜色 „Krapprot“ instead of „Karmesinrot“), four word
types (寸前, 短期, 直前, 本舗 are nouns), the headword romaji of 吸う and the level of 時期尚早 (N1,
editorial). The duplicate card 御覧になる was retired into ご覧になる (list
`2026-11-side-findings-merge.json`). About 100 findings stay as they are: word types that follow
the project's conventions (a noun that takes する is typed `Verb`, affixes and counters `Partikel`),
levels that rest on recorded evidence, names of historical people, places and organisations in
correct sentences, and style variants of romaji.

# Vocabulary levels — November 2026

There is no official JLPT vocabulary list. On the user's instruction, every vocabulary
card's level was recalibrated from recorded evidence instead of the earlier editorial
estimates. 4,251 of 16,221 cards changed level:

| | N5 | N4 | N3 | N2 | N1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Before | 1,689 | 1,696 | 3,913 | 3,316 | 5,607 |
| After | 1,313 | 1,309 | 3,292 | 3,764 | 6,543 |

**Sources** (hashes and URLs in `scripts/vocabulary-levels/sources.json`; files are kept
only in the git-ignored `.content-cache/vocabulary-levels`):

- Jonathan Waller's JLPT vocabulary lists ([tanos.co.uk](https://www.tanos.co.uk/jlpt/)),
  Creative Commons BY, in two editions: [stephenmk/yomitan-jlpt-vocab](https://github.com/stephenmk/yomitan-jlpt-vocab)
  (with JMdict entry numbers) and the community-corrected
  [jamsinclair/open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks).
  This is the list jisho.org uses; the other open JLPT datasets derive from it.
- Beginner textbook vocabulary with lesson numbers: Minna no Nihongo Shokyū I & II
  ([vitto4/MinnaNoDS](https://github.com/vitto4/MinnaNoDS)) and Genki I & II
  ([jackiewkr/genki1-vocab](https://github.com/jackiewkr/genki1-vocab)). These datasets carry
  no licence; only lesson numbers are cited per card, the lists are not committed.
- Word frequency from [wordfreq](https://github.com/rspeer/wordfreq) 3.1.1 (data CC BY-SA 4.0).

**Rules**, first match decides (`scripts/build-vocabulary-levels.cjs`):

1. Textbook: taught in Minna no Nihongo I or Genki lessons 0–12 = N5; Minna no Nihongo II or
   Genki lessons 13–23 = N4. A kana-only textbook entry can keep a kanji card at N5/N4 but never
   moves it. Kana-only words match only in the same script (イクラ is not いくら).
2. List: Waller's level, matched through the JMdict entry each card's review already cites plus
   the reading. A card moves harder only if no edition lists it easier, and then only to the
   easiest level listed; it moves easier only on the precise JMdict match and never past the
   other edition. Affixes (〜的) move only on the precise match.
3. する-verb: takes the level of its noun (推定する follows 推定).
4. Compound: never easier than its hardest multi-character part (改札口 follows 改札);
   number + counter words keep the counter's level.
5. Frequency: an unlisted single word rarer than 95% of listed N5–N3 words (Zipf < 3.1)
   moves one band: N5/N4 → N3, N3 → N2.
6. Editorial: no evidence, but a reviewed editorial level from
   `scripts/vocabulary-levels/editorial.json` (385 cards since 28 November 2026; see below).
7. Estimate: no evidence; the level is unchanged and marked as an estimate (5,604 cards).
8. Phrase (applied last): a reviewed short or casual form of a set phrase is never harder than
   its longer form, `scripts/vocabulary-levels/phrases.json` (8 cards since 28 November 2026:
   ありがとう, おはよう, おめでとう, いらっしゃい, お願いします, お帰り, ごめん, お先に). Waller's list
   puts several of these at N3/N2 while their polite forms are first-year textbook words. The
   rule needs no cached source: `node scripts/build-vocabulary-levels.cjs --phrases` re-applies
   it to the committed evidence; each card keeps its earlier basis and level as `prior`.

No card moves more than two levels unless a textbook and the list agree (御飯, 大抵); an
editorial level may move three.

**Editorial levels (28 November 2026).** The estimated N5/N4 cards were read one by one (batches
`232-cleanup-*`, each decision checked in a second pass). 385 moved to the level a JLPT teacher
would give them: everyday words of a learner's daily life stay, specialised, formal, vulgar or
explicit words go up (金玉, 乱交, 震災), parallel words share a level (北口/南口/東口/西口, the X側
directions, X色 colours). Each reason is stored in `editorial.json`; the detail shows
"Level set editorially", and the *Level-Beleg* filter counts these with the estimates, since no
source backs them. 125 N5/N4 estimates remain, all judged right where they are.
Waller's list misses basic words at N5 (こんばんは, すぐ, 日本); the textbook rule keeps them.

**Records.** Each change is a level-only revision (batches `229-levels-001` to `-171`) with the
cited list row, lesson, component card or frequency value. Notes, examples, pitch and their
reviews are carried over unchanged and say so; this calibration did not re-review them. 26
merge approvals whose survivor changed level were renewed in the same batches, and 862 source-list
reference decisions (564 groups) bound to a moved card were renewed unchanged against the new
content (batches `229-levels-refs-001` to `-035`), so the completion audits stay closed.

**In the app.** The vocabulary detail names each level's source; estimated levels have a
dashed badge, and the *Level-Beleg* filter shows only backed or only estimated levels.

**Reproduce and check.** `npm run audit:vocabulary-levels` (part of `npm run check`) verifies
that every card's level equals its evidence and that the evidence obeys the rules. With the
cache present, `node scripts/build-vocabulary-levels.cjs --check` rebuilds the evidence from the
sources (after `--words` and `scripts/research-vocabulary-frequency.py`), and
`node scripts/vocabulary-level-revisions.cjs prepare|import` regenerates the batches.

**Limits.** N2 and N1 are only as good as Waller's list; frequency cannot separate them.
Some standard placements look surprising (人間, 理解 and 今回 at N3; 俺 at N2, capped from N1).
Grammar levels were not changed: no second grammar reference was reachable.

# Other spellings and number lookup — 29 November 2026

Words written another way than on their card found nothing: 呑む (飲む), 判る (分かる), 玉子 (卵),
淋しい (寂しい), 買物 (買い物), old forms such as 國 and 驛, and katakana for a word in kanji
(ネコが好き) inside a sentence. `scripts/build-vocabulary-spellings.cjs` takes them from JMdict
(EDRDG, CC BY-SA 4.0; snapshot of 5 September 2026, hash in the output file) and writes
`scripts/vocabulary-spellings/spellings.json`:

- **Entry**: the JMdict entries the card's latest review cites (the join the level calibration
  uses), with the card's reading; a card without a citation takes the one entry with its spelling
  and reading, or none when several have it. 861 cards have no such entry; phrases are left out.
- **Forms**: the kanji forms the card's reading may be written with (JMdict's reading
  restrictions) and the kana forms the card's spelling allows, without digits or Latin letters.
- **New only**: a form is kept only if the lookup finds nothing for it today (no headword, alias,
  reading or inflected form of any card), so every search that worked before gives the same
  result. In the lookup an inflected spelling also gives way to any other match: 行った stays
  行く/行う and does not reach やる through its rare spelling 行る.
- **Shown or searched**: forms without a tag and old (oK), rare (rK), ateji, gikun and irregular-
  okurigana (io) forms are shown on the card as *Auch geschrieben*, after the card's aliases;
  JMdict's search-only (sK, sk), irregular (iK, ik), outdated-kana (ok) and rare-kana (rk) forms
  only find the card.

4,969 cards carry 5,265 shown and 3,274 search-only forms. The search ranks a spelling typed in
full just below the headword (score 990) and names it ("Schreibvariante: 呑む"); a sentence part
found through one says so too. Inside a sentence a one-character spelling (午 for 昼, 邦 for 国) is
no word of its own, and katakana is read as the hiragana word only as a whole katakana run (ネコ,
not マン in スーパーマン). `npm run build:vocab-runtime` attaches the forms (`spellings`,
`searchSpellings` in `vocab-runtime.js`); `npm run audit:vocab-runtime` fails on an entry whose card
is gone or changed its word or reading, or a form that became the card's own spelling. With the
JMdict cache, `node scripts/build-vocabulary-spellings.cjs --check` rebuilds and compares.

**Numbers and counters** (`japanese-lookup.js`) need no data of their own: the sentence split
reads a number in digits or kanji numerals (三百, 二十五, 一万二千, 2026, 1,000) with a counter of
the Zählwörter section after it as one part, linked to that counter and read as a whole (三本
さんぼん, 300円 さんびゃくえん, 九時半 くじはん, 3か月 さんかげつ, 第三課 だいさんか, 何人 なんにん).
The counter's table gives 1–10 and its special counts; larger numbers are built from it by the
counter's sound changes (二十一本 にじゅういっぽん, 百本 ひゃっぽん, 十九日 じゅうくにち). A word of
the same spelling is offered first (一人, 十分 "genug" before じゅっぷん); words that contain numerals
stay words (八百屋, 万一, 同一人物). A number without a counter is read but opens nothing.

**Sentence split, 30 November 2026.** Run over the app's own 47,659 sentences (vocabulary examples
and reading passages), the split left 11,006 parts unknown or as a lone kanji, in 19.2% of the
sentences. Code fixes that need no new card brought that to 9,537 parts in 16.8%, with no sentence
worse: the plain copula だ (予定だ was one unknown part), しか (しかない was 敷く in the negative)
and けれど link to their nearest grammar point (です, ～しか～ない, ～けど); らしい and っぽい make
an adjective of a noun or plain form (春らしい, 子供っぽい, 行ったらしい); a noun used with する
inflects as the word ＋する (see the labels below); a suffix (たち, ぶり, らしい) is no okurigana of
an unknown kanji run (研究者たち); a headword goes before an alias (彼 is かれ, no longer あれ, whose
alias it is) and, for three or more characters, before an inflected reading of it (いやらしい, not
いや ＋らしい). The rest are mostly words without a card (大雨, 新入社員, 受診); batch 239 adds 960 of
them (see [Vocabulary coverage](VOCABULARY-COVERAGE.md)). With that batch, a card stored with な (過小な)
or as a する verb (称賛する) is also found by its stem (過小に, 称賛に値する), after a card of the stem
itself (運動 stays 運動, not 運動する); a する verb's stem is a noun and does not inflect (運転な is no
prohibitive).

# Fuller meanings, grammar labels and antonyms — 29 November 2026

Many cards showed one or two meanings where JMdict lists several current senses (取る only
"nehmen", 立つ "stehen, aufstehen"), no card said whether a verb is transitive, and an adjective
card did not say whether it is an い- or a な-adjective (嫌い, きれい). Batch 238 fills these gaps.

**Meanings.** 751 cards with four or more current JMdict senses (archaic, obsolete and rare ones
left out) and at most two meanings were read against those senses, with their examples, note and
the other cards of the same reading. An author extended a meaning only by senses a learner at the
card's level meets in ordinary Japanese, after the existing meanings and at most 110 characters
long (取る: *nehmen; entfernen; bekommen (Note, Führerschein); (Zeit, Platz) beanspruchen*), and
kept it otherwise: JMdict splits finely, and a sense another card teaches (明ける "dämmern" beside
開ける) stays there. An independent reviewer checked every decision. 384 meanings were
extended and 367 kept; 5 verbs whose own note and examples taught a sense their meaning lacked
(訪れる "kommen" of a season, 蒸す "schwül sein") were extended too, and 34 usage notes that
limited a card to its old sense ("bedeutet hier …") now name the others. The edits are reviewed revisions (`scripts/vocabulary-text-corrections/2026-11-meanings.json`,
batches `238-meanings-*`); each cites the JMdict entry and sense numbers. The English meaning
follows in `i18n/en/vocab.json`.

**Two snapshots.** The spellings and labels of the 656 cards of batches 243 and 244 come from the JMdict of
22 December 2026, all others still from that of 5 September (`source` and `source.additions` in both files).
A full rebuild with the newer file would have changed 63 rows of existing cards and dropped 5, some for the
worse (働く, 生きる and 付き合う lose "intransitive", because JMdict now tags them both ways). Until those are
reviewed, `--check` of the two build scripts reports the files as stale.

**Labels.** `scripts/build-vocabulary-labels.cjs` writes `scripts/vocabulary-labels/labels.json`
from the same JMdict snapshot and the entry each card's review cites (for 心配する, 丈夫な, 別の the
stem's senses with that use):

- **Transitivity** of verbs: *transitiv* when all tagged senses are vt, *intransitiv* when all are
  vi. JMdict tags 309 verbs both ways or not at all, often for a minor or another
  spelling's sense (開ける carries 明ける's "to dawn"); an author and an independent reviewer
  decided those by the meanings the card teaches (`scripts/vocabulary-labels/transitivity.json`):
  transitive with a を-object, intransitive, both when both uses are common (開く ひらく, 吹く), or
  no label for a fixed expression (気に入る). を of the route or the place left (道を歩く, 家を出る)
  does not count. The verb pairs (`vocab-verb-pairs.js`) must agree.
- **Adjectives**: い-, な-, の-adjective, たる-adjective or 連体詞 ("only before nouns": 大きな, この)
  from JMdict's part of speech. Nouns get no な label: JMdict tags many nouns adj-na that are hardly
  used with な (大人, 本当). The lookup uses the label: 嫌い and きれい no longer inflect like 高い
  (no 嫌くない).
- **Antonyms** (*Gegenteil* on the card): JMdict's antonym references of the card's senses that
  name exactly one other card, in both directions (高い ↔ 低い, 輸出する ↔ 輸入する). Only an entry
  whose first spelling is the card's own counts, so a card filed under another word's entry does not
  inherit that word's antonyms.
- **する** (*auch mit する*, added 30 November 2026): a noun or adverb card without a card of its
  own for the する verb, whose first JMdict sense is used with する (vs), or any sense of an adverb
  (のんびりする): 2,023 cards (電話, 料理, 質問, のんびり). The lookup reads 電話した as 電話 ＋する ·
  past, and only so: a card of the verb itself comes first (発表した is 発表する), and 失礼な stays
  失礼 ＋な.
- **Frequency band** (added 30 November 2026, for the search order only): 1 when the card's
  spelling (its reading for a word in kana) carries a JMdict priority mark of the first half of a
  list (news1, ichi1, spec1, gai1), 2 for the second half only (news2, ichi2, spec2, gai2): 12,271
  and 1,633 cards. Two bands, not the 48 newspaper steps (nf01–nf48): those undercount verbs
  (食べる, 飲む have none or a low one) against nouns.

**Search order** (30 November 2026). Vocabulary and kanji rank meanings by word and sense, in the
vocabulary tab and the global search alike: each later sense of a meaning costs 10 points and each
later synonym 3 (at most 30), and a match only after leaving out a bracket 2 ("to take (a photo)").
A Latin query that is a romaji reading ranks below the same text as an exact meaning and above
every prefix (take: 取る before 竹; Auto: 車 before アウト; taberu, kirei still find their word).
Among equal matches the easier level comes first, then frequency band 1, then the card that lists
the other as its spelling (川 before the card 河). Probe of 40 everyday words: the expected card
first for 35 English (was 28) and 36 German (was 32) queries; romaji 29 of 30 as before.

2,681 verbs carry a transitivity label (1,529 transitive, 1,056 intransitive, 96 both); 12 verbs
where it does not apply (気に入る, 関する) and 3 without a JMdict entry have none. 1,245 adjective cards carry their kind
(320 い, 849 な, 76 other), and 286 cards name 149 antonym pairs. `npm run build:vocab-runtime` attaches them (`transitivity`, `adjective`, `suru`, `frequencyBand`,
`antonyms` in `vocab-runtime.js`); `npm run audit:vocab-runtime` fails on an entry whose card is
gone or changed. With the JMdict cache, `node scripts/build-vocabulary-labels.cjs --check` rebuilds
and compares.

# Search by similar meanings — 23 December 2026

The search found a word only by the translation on its card: "coworker" missed 同僚 (colleague),
"fridge" 冷蔵庫 (refrigerator), "Ellenbogen" 肘 (Ellbogen), "kriegen" もらう (bekommen).
`scripts/build-vocabulary-synonyms.cjs` writes `scripts/vocabulary-synonyms/synonyms.json`, words
that only find a card and are not shown on it. The files' dates and hashes are in the output.

- **English**: the glosses of the JMdict entry the card's review cites (EDRDG, CC BY-SA 4.0), the
  first five current senses, without explanations and phrases of more than five words.
- **German**: German Wiktionary's Japanese translations (© Wiktionary contributors, CC BY-SA 4.0;
  `scripts/extract-wiktionary-japanese.py` reads the dump) and OpenThesaurus (openthesaurus.de,
  CC BY-SA 4.0 or LGPL). A thesaurus group counts when it holds two of the card's meanings, or one
  that is in no other group. JMdict's German glosses are **not** used: they are WaDoku's, whose
  licence is more restrictive than CC BY-SA.
- **By hand**: `scripts/vocabulary-synonyms/curated.json`, 137 cards, mostly the adjective or verb
  to a noun card ("schwanger" 妊娠, "to iron" アイロン).

`synonyms.json` and the `searchMeanings` built from it are under CC BY-SA 4.0 like their sources.
15,079 cards carry 38,993 German and 45,137 English words. The sources are broad, so some German
words fit their card only loosely (冷蔵庫 "Kühler"); the ranking keeps them low.

**Ranking.** A similar meaning typed in full scores 850, less 10 for each list before it: below
every exact meaning (868 and more) and exact romaji reading (860), above the beginnings of meanings
(720). Its own beginning scores 560. The row names the word ("Sinnverwandt: kriegen"). In English
"to" before a noun used with する finds the noun card ("to download" ダウンロード).

`npm run build:vocab-runtime` attaches the German words, `npm run build:english` the English ones.
`npm run audit:vocab-runtime` fails on an entry whose card is gone or changed its word or reading.
With the three source files in `.content-cache/`, `node scripts/build-vocabulary-synonyms.cjs
--check` rebuilds and compares.

# German corrections from the English translation — 14 November 2026

Translating the explanatory content into English (see `TRANSLATION.md`) surfaced errors in the
German source. They were fixed in the German first, then the English was renewed.

- **Grammar (21 entries).** Formations that named the wrong form: ～ともなく, ～なくして,
  ～こそあれ/～こそすれ (ます-stem), ～ばかり, ～をきっかけに, ～まい, ～んばかり. Wrong claims:
  下手 about yourself is normal, 有名 does not end in い, ～だらけ is not neutral, いらっしゃる
  does not replace ある, ～ていらっしゃる shortens to ～てらっしゃる, お見えになる is accepted
  double keigo. Unnatural examples were replaced: 失敗にして初めて, この痛みは耐えるに堪えない,
  増えこそあれ. The ～にない card (彼にない真剣な表情) now teaches ～になく (いつになく,
  例年になく). Changed cloze examples have renewed quiz reviews.
- **Lessons (14).** For example: the potential form "sounds more open", ようだ/みたい after
  na-adjectives, だ before かもしれない, いえ from 言える, に他ならない "always positive", one register
  for ばかりか, and unnatural examples (好きになるようになった, 趣味は本を読むのです).
- **Reading and listening (5).** Notes and explanations: a garbled note, a misquoted phrase, and
  "first/last paragraph" for one-paragraph texts. The pinned hashes of listening-n5-4 and
  listening-n1-6 were renewed.

Checked and left unchanged: the lesson number in lesson-6 (the て-form lesson is shown as
lesson 9), からいうと after people (a standard textbook rule), and floor numbers in the reading
units (the German counts floors like the Japanese throughout: 二階 = zweiter Stock).

# Content update — September 2026

## Vocabulary pitch accents — November 2026

A pitch is shown only where a source attests it for the exact word, reading and sense:
現代書き言葉UniDic 2025.12 for most cards, OJAD and the Japan Foundation's Irodori and Marugoto
lists for some, English Wiktionary entries citing a dictionary since November 2026. On 28 November
2026 the cards without pitch were sorted by what UniDic has for them:

- **408 cards gained their pitch** (batches `234-pitch-*`, list
  `scripts/vocabulary-text-corrections/2026-11-pitch.json`). UniDic had an exact row, but the October
  enrichment had rejected it with a word-class check stricter than an accent needs (suru nouns typed
  as verbs, 彼 as a pronoun). Each row is the card's own spelling, reading and lemma; an independent
  sense review then removed 34 matches: counters, suffix and prefix senses (個, 語, 御) and homographs
  (パンク "punk" for a puncture, クラブ "club" for a crab).
- **201 bound pieces get a note instead of a number** (`scripts/vocabulary-pitch/notes.json`):
  particles, suffixes and counters, prefixes. Their pitch takes shape only with the neighbouring word.
- **176 X+する verbs show the accent of their base word**, labelled "Akzent des Grundworts 検問
  (ohne する)". The base word must have an exact UniDic suru-noun row; the verb's own pitch stays
  unknown. One-character bases (愛する) are excluded.
- **814 cards gained their pitch from English Wiktionary** (batches `235-pitch-wikt-*`, list
  `scripts/vocabulary-text-corrections/2026-11-pitch-wiktionary.json`): N5 34, N4 54, N3 215, N2 198,
  N1 313. OJAD, the planned source, did not answer on 28 November 2026. Wiktionary's `{{ja-pron}}`
  template gives the accent together with the dictionary it comes from; only accents with such a
  citation count (Daijirin, NHK Nihongo Hatsuon Akusento Jiten, Shin Meikai, Sanseido, Daijisen,
  Nihon Kokugo Daijiten, Zenkoku Akusento Jiten), uncited and non-Tokyo accents are ignored. The
  reading must be the card's; a kana or variant page is followed to its lemma page only if that page
  carries the same reading (これら points to コレラ "cholera" and was rejected). An independent sense
  review chose the etymology for homographs (ただいま "I'm home", not "right now") and rejected 16
  matches of another sense (さん as 三, がん as a clang, 中 without its suffix sense). Each evidence
  record names the page revision. Wiktionary text is © Wiktionary contributors, CC BY-SA 4.0; the
  app uses only the accent numbers, attributed in every evidence record.
- **367 phrase cards show the accents of the words in them** (`scripts/vocabulary-pitch/parts.json`),
  labelled "Akzente der Wörter darin (die ganze Wendung kann anders klingen)", each word linking to
  its card: 気が付く shows 気 and 付く. Only phrases with a particle between words qualify, not
  compounds or word + final particle (それで). A UniDic 2025.12 tokenization must spell the card
  reading; each word must have a card with a verified pitch of the same word and reading. A review
  dropped 17 wrong links (しょうが "ginger" in しょうがない, 三 for 三人, ant あり for the old ある)
  and moved six from 点ける/点く to 付ける/付く. The accents come from those cards when the runtime
  is built, so they follow any later correction.
- **1,857 cards have no source** (N5 27, N4 83, N3 314, N2 426, N1 1,007; 154 of them phrases),
  listed in `scripts/vocabulary-pitch/unresolved.json` with what the Wiktionary check found: no page
  (1,041), an accent without a cited dictionary (456), no pronunciation for this reading, no accent.
  Most are compounds no free source lists with a cited accent. No accent is predicted from the parts.

Every card is in exactly one state: its own verified pitch, a note, a base-word accent, part accents,
or listed as unresolved. `npm run audit:vocab-runtime` fails on a card in none or more than one, on a
listed card that gained a pitch of its own, and on a part whose card lost its verified pitch; the
build itself lets a card's own pitch win, so imports do not stall on the lists.

## Guided comprehension

The 184 reading/listening units (118 reading, 66 listening), 540 questions and 66
bundled synthetic Japanese recordings are documented in [COMPREHENSION.md](COMPREHENSION.md),
including JLPT source links, editable authoring files, audio generation settings,
automated checks and the pending browser/perceptual listening acceptance checks.

## Editorial teaching content

The 36 onomatopoeia additions, 30 existing-entry enrichments, 90 vocabulary
enrichments and six advanced lessons are original teaching text for Nihongo
Explorer. Japanese sentences, romanization and German explanations are retained
in `scripts/onomatopoeia-additions.tsv`, `scripts/onomatopoeia-enrichment.tsv`,
`scripts/vocabulary-enrichment.tsv` and `scripts/advanced-lessons.json`.

This is a curated first batch, not an assertion that all N3–N1 vocabulary is now
fully covered. New onomatopoeia levels are editorial estimates. Unverified pitch
values are left null and are not displayed as known accent patterns.

NINJAL's teaching index was used as a coverage reference, not copied as a text
source: https://www2.ninjal.ac.jp/Onomatope/50_on.html

Grammar cloze answers are explicit surface spans in
`scripts/grammar-cloze-answers.tsv`. Two metalinguistic/error-comparison pages
have documented exclusions. `grammar-related-aliases.json` records reviewed
target rewrites: some point to a useful comparable pattern rather than an exact
synonym. The UI labels each link with the actual destination pattern.

## KanjiVG

All kanji primary-radical mappings and 238 newly supplied stroke diagrams use
KanjiVG, copyright Ulrich Apel and contributors, licensed CC BY-SA 3.0.

- Project: https://kanjivg.tagaini.net/
- Repository: https://github.com/KanjiVG/kanjivg
- License: https://creativecommons.org/licenses/by-sa/3.0/
- Full license: `stroke-order/KANJIVG-LICENSE.txt`
- Downloaded from the master archive; contemporaneous upstream commit:
  `55b5ba92a7cad78a62ef04db4be6f9562d949b7f`
- Downloaded archive SHA-256:
  `582a3dc638c7435cf8497fd659d2f53c130400f8715dad18b4cc1ab950584752`

The import preserves SVG paths and ordering, removes the external DTD, and adds
sequential SMIL stroke animation. These adapted diagrams and derived radical
mappings remain under CC BY-SA 3.0. Existing AnimCJK diagrams retain their own
embedded attribution and licensing.

Radicals use KanjiVG `general` where supplied and `tradit` otherwise; the source
choice is stored on each entry. Script variants are mapped to the app's inventory.
The inventory errors at Kangxi numbers 54, 96 and 162 were corrected to 廴, 玉 and
辵, with the corresponding stroke counts corrected where necessary.

On the kanji page, `stroke-player.js` redraws the paths of both kinds of diagram in the
app's own colors; the line below the components names the source and license of the
diagram shown. The files in `stroke-order/` are unchanged.

## Fonts

Zen Kaku Gothic New (weights 500, 700, 900; Latin and Latin Extended subsets as served by
Google Fonts, `fonts/*.woff2`), copyright 2022 The Zen Kaku Gothic Project Authors, SIL Open Font
License 1.1, full text in `fonts/ZEN-KAKU-GOTHIC-NEW-OFL.txt`. Japanese text uses Noto
Sans JP, loaded from Google Fonts.

## KANJIDIC2 and Jōyō coverage

`scripts/joyo-kanji.json` lists the 2,136 Jōyō kanji (KANJIDIC2 grades 1–6 and 8)
with every stroke count KANJIDIC2 attests. KANJIDIC2 is published by the Electronic
Dictionary Research and Development Group under CC BY-SA 4.0
(http://www.edrdg.org/kanjidic/kanjidic2.xml.gz, database version 2026-265).
`node scripts/build-joyo-reference.cjs` regenerates the list from the cached archive.

`node scripts/complete-joyo-kanji.cjs` is idempotent. Each kanji's stroke count
follows its bundled stroke-order diagram when KANJIDIC2 attests that count (39
entries corrected, e.g. 浄 11→9, 離 18→19). It also added the 27 Jōyō kanji that
were missing (batch `2026-09-joyo`, all N1): 乞唾嚇堆塑塞妖妬憬摯斑曽楼潰濫玩稽股臼艶苛虞諧貌采釜錮.
Their German meanings, readings and example words are original teaching text, checked
against KANJIDIC2 and JMdict; their KanjiVG diagrams and radicals follow the rules
above. 剝, 𠮟 and 頰 are covered by the tolerated forms 剥, 叱 and 頬 (許容字体) already
in the data. The 338 other non-Jōyō kanji remain.

**Kanji the vocabulary uses — 30 November 2026.** 364 kanji appeared in vocabulary headwords
(濡れる, 噂, 狼, 飴, 賑やか, 喧嘩, 覗く …) without a kanji card, so a word card could not link them.
`node scripts/add-kanji-cards.cjs --list=scripts/kanji-additions/2026-11-headword-kanji.json` adds 362
of them (batch `2026-11-headword`, all N1, appended to `kanji-n1.js`); 秭 and 圳 (深圳) have no KanjiVG
diagram and stay without a card. The German meanings, the readings a learner meets (from KANJIDIC2),
the component labels (KanjiVG's top-level parts, with the labels other cards use for them) and two or
three example words (the app's own words that use the kanji first) are original teaching text,
written in six chunks and each independently reviewed (40 changes: wrong senses such as 毯 "Decke",
an idiom given as an example word, rare spellings replaced, a missing reading for 胼). The script adds
the KanjiVG diagram, its stroke count and the radical as above; for 邁 the diagram's 16 strokes are not
among KANJIDIC2's counts (15, 17), as the 辶 variant differs. The English follows in
`i18n/en/kanji.json`. The app now has 2,836 kanji cards. The review also corrected the kun reading
of 若 to も.しくは.

**Readings the vocabulary uses — 23 December 2026.** The cards named only some of a kanji's readings: 上
lacked あ.げる, 開 lacked あ.く, 家 lacked うち. Every word of the app was laid over its kanji's readings
(`kanji-readings.js`), and KANJIDIC2 and the official table of common-use kanji (常用漢字表, Cabinet notice
no. 2 of 30 November 2010, [PDF of the Agency for Cultural Affairs](https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/pdf/joyokanjihyo_20101130.pdf))
named the ones missing. `scripts/kanji-additions/2026-12-readings.json` adds 316 readings to 241 cards:

- 237 are in the official table, checked against the PDF. 25 of these it marks as special or of very narrow
  use and only N2 or N1 words here have them (出 スイ in 出納); their cards say "nur in wenigen Wörtern".
- 79 are only in KANJIDIC2 and were chosen one by one because a headword is written with them (家 うち,
  空 す.く, 寿 ス). Rare ones stay out, for example 生 な.る and 給 たま.う (`leftOut` in the file).

The file also corrects stored readings: the dot before the okurigana was missing or misplaced in the kana or the
romaji of 322 (焼 やく → や.く), and 7 were no kun readings (化 か.わる, 椅 いす, and on readings entered a second time: 宅, 鉄, 呆, 柵, 蝶). One
author, no independent second review. `node scripts/add-kanji-readings.cjs --list=… [--check]` applies it. A
new reading never becomes the first on a card that had one, because the quiz asks for the first.

The card shows the meaning of a reading that is a word of its own, taken from that word's card (with
"transitiv" or "intransitiv" for a verb), and lists
further words by reading. 2.4% of the pairs of word and kanji have no reading, nearly all because the word
is read as a whole (今日 きょう); they stand under "Andere Lesungen". `npm run test:kanji-readings` checks this.

`npm run audit:content` asserts complete Jōyō coverage, stroke counts that match
each diagram, and KANJIDIC2-attested counts for Jōyō entries.

## How sentences are split — 23 December 2026

`japanese-lookup.js` splits a sentence as the cheapest path through its possible words. It used to prefer any two
known words to an unknown one, so a wrong word was shown with confidence: しんどい as 震度 + いる, 三十分かかります as
か + 借りる, ～のような as 酔う, 敬って as 敬 + って. The costs and rules (`GUESS` in the file) were set against three
measurements over the 48,000 example sentences and the reading passages (50,034 sentences, about 410,000 parts):

| | before | after |
|---|---|---|
| parts that cut through a MeCab word, compounds in kanji not counted | 1,598 | 839 |
| words in kana linked to another word than MeCab names | 1,179 | 668 |
| words whose furigana contradict the linked card (彼の as あの) | 807 | 350 |
| a word whose card was hidden is replaced by wrong words | 9.8% | 5.5% |

MeCab with UniDic (unidic-lite 1.0.8) served only for measuring; nothing of it is in the app. It is a yardstick, not
the truth: it counts うち (家, 内) or とる (取る, 撮る) as wrong where the card shown is another of the same reading.
For the last row about 11,900 places were tried with the cards of N3 to N1 words taken away. 103 places that were
right before are not any more. Words in Latin letters link to their card (ATM, PDF, 3D, Wi-Fi, also ＳＮＳ and WiFi);
those without a card (CMOS) stay plain text. Seven cards in katakana also carry their Latin spelling (`LATIN_FORMS` in
`scripts/build-vocabulary-spellings.cjs`: FAX, Gパン, BBQ …). `npm run test:lookup` holds the cases.

**Words that sound the same.** Written in kana, かいた may be 書く, 掻く, 描く or 欠く. The split only finds the word;
`sameSound` in the same file then puts the card first that fits the text around it: the level, the grammar (を before a
verb that takes no object) and `same-sound-data.js`, a table made for this app: 255 words that are more common than their level says and
372 with what they go with (汗を → 掻く, 駅に → 着く). Cards headed in kana (よう, ある, みたい) keep the first place
unless the text clearly speaks for another. The table was written by one author, without a second reviewer, by going
through the wrong answers on example sentences: those of the app and one part of a sample from
[Tatoeba](https://tatoeba.org). No Tatoeba sentence is in the app or in the table.

Measured on sentences in which one word in kanji was rewritten in kana, so that the right card is known:

| right card first | before | after |
|---|---|---|
| Tatoeba, part used while writing (43,603 words) | 67.4% | 82.6% |
| Tatoeba, part kept aside (43,896 words) | 67.6% | 82.2% |
| the app's own sentences (62,847 words) | 66.5% | 80.1% |

In 8 to 10% of the cases the sentence is cut at another place, so the card cannot be found. First or among the "other
words it may be", the right card is there in 88% of the part kept aside (before: 71%). The test is harder than real
text, which writes most of these words in kanji. Of the 44,062 words the app's sentences do write in kana, the first
card changed for 692; MeCab names the new card for 405 of them, the old one for 78 and neither for the rest. What
remains wrong is mostly what the words next to it do not settle: 物 or 者, 言った or 行った after "to", 機会 or 機械. The
table loads with the vocabulary, not at the start; without it the words stay in the order of their levels.

## Content review — 23 September 2026

A full review of every dataset fixed factual defects first and then filled the most
visible gaps. All new Japanese sentences, German explanations, notes and quiz
distractors are original teaching text written for this app.

**Grammar consolidation** (`scripts/consolidate-content.cjs`, idempotent). 39 entries
that taught a pattern a second time (N3 and N2 copies, N2 and N1 copies, pairs inside
N1, and hidden repeats such as ～て初めて/～てはじめて) were merged into the richer
entry. Retired IDs stay in `legacyIds`, so bookmarks and links survive. Their distinct
examples moved to the survivor as plain examples. Levels follow the public
[JLPT Sensei N3](https://jlptsensei.com/jlpt-n3-grammar-list/) and
[N2](https://jlptsensei.com/jlpt-n2-grammar-list/) grammar lists, retrieved
23 September 2026. Patterns absent from both lists stay N1.
- Eight N4 cards moved to N3 and ten N3 cards to N2.
- Comparing all N4–N1 entries against those lists shows about 110 further level
  differences. They are deliberately left unchanged: a second reference (Tanos) was
  unreachable, and one publisher's placement is not enough to re-level. As with the
  vocabulary, levels here are study estimates.

**Keigo.**
- The misnamed ご査証 entry now teaches ご笑納ください.
- The 配膳する card now teaches お持ちする; 配膳する is a neutral technical verb.
- Four subcategories were corrected.
- The N3 overview cards now link to the detailed keigo entries.

**New grammar** (`scripts/grammar-additions/*.json`, applied by
`node scripts/add-grammar.cjs`; `--check` validates without writing). 98 points:
- 13 N5, including こそあど and ～ませんか
- 11 N4, including ～なくてはいけない and ～とく
- 19 N3, including ～ついでに and ～たって
- 55 N2, including ～あげく, ～に際して and ～ことだし

Each point has three examples and a cloze with a reviewed quiz record. N5/N4 records
include a kana-only prompt. The importer rejects any pattern variant that is already
taught at any level.

**Counters.**
- Removed one invented counter (泊 for „Ankerplätze“) and three wrong duplicates
  (輪 for rings, 錠 for locks, 滴 for infusions). Removed 帳, whose notebook examples
  need 冊.
- 部屋 now reads さんへや/なんへや (with みへや noted).
- `npm run audit:counters` now fails on findings, including a repeated counter kanji.

**Kanji and radicals.**
- Five kanji examples did not contain their kanji: 娘, 崎, 慧, 房, 斐.
- The 人 radical text wrongly said 今 and 会 use にんべん.
- Ten radical examples were Simplified or traditional Chinese (e.g. 军, 鸡, 體).
  They were replaced by Japanese kanji with that radical.
- The content audit now rejects all three defects. The beginner audit now actually
  loads the N1 kanji.

**Kana.** The kana tab gains 24 extended katakana for loanword sounds (katakana
mode only) and a table of five small characters and marks: っ, ー, the small vowels,
々, and the historical ゐ/ゑ. Each has two example words.
`npm run test:kana` covers both.

**Onomatopoeia.** The 36 September additions now carry their real shape tags
(ABり, ABAB, ABっと) instead of Sonstige; see `scripts/onomatopoeia-pattern.cjs`.
Six adjectives and verbs that are not sound or mimetic words (ぎこちない, ぞんざい,
もたつく, しゃちほこばる, たどたどしい, ぶっきらぼう) moved to the vocabulary
(batch 021) and were removed from this section.

## Reproduction and checks

Run `node scripts/edit-content.cjs` for the TSV edits, and
`node scripts/update-lessons.cjs` for the advanced lessons and explicit links.
Both are idempotent. `scripts/import-kanjivg.py` reads the cached upstream ZIP and
the app's exported radical list; it leaves existing diagram files intact.
The private `.content-cache` folder is ignored by Git and is not needed at runtime.

Run `npm run audit:content`, `npm run audit:radicals`, `npm run audit:quiz`,
`npm run audit:data`, `npm run audit:verbs`, `npm run lint`, and
`npm run test:smoke` to check content references, coverage, runtime merging,
question generation and user interactions.

## JLPT vocabulary expansion — 5 September 2026

This update adds 559 vocabulary entries with 1,118 original Japanese examples,
romanization, German translations and German usage notes. It also corrects 175
existing level assignments and restores 57 existing entries that the vocabulary
merge previously dropped. See [the coverage report](VOCABULARY-COVERAGE.md) for
counts, selection priorities and remaining work.

The current JLPT does not publish an exhaustive vocabulary specification:
[official JLPT FAQ](https://www.jlpt.jp/e/faq/). Level labels here are study
estimates, not official requirements or promises of exam coverage.

The comparison used these public study lists, retrieved 4–5 September 2026:

- [JLPT Sensei](https://jlptsensei.com/jlpt-n5-vocabulary-list/): all publicly
  available list pages for N5–N1; its public advanced lists are partial.
- [Nihongo Master](https://www.nihongomaster.com/jlpt-n5-vocabulary-list):
  all list pagination for N5–N1.
- [Tanos vocabulary lists](https://www.tanos.co.uk/jlpt/skills/vocab/): the five
  level-specific vocabulary PDFs. The review manifest records the actual PDF
  URLs and page fragments. Some historical entries and readings contain errors.

These publishers may share historical list ancestry. Agreement across them is
useful corroboration, not independent evidence of an official exam requirement.
536 additions have agreement from at least two publishers at the assigned level;
23 use an editorial resolution where references differ. The 175 corrections only
move clearly misplaced words into N5/N4, with at least two publishers supporting
the destination. This does not reclassify the entire existing vocabulary corpus.

The dictionary entries for
[重複](https://www.nihongomaster.com/japanese/dictionary/word/55778) and
[為さる](https://www.nihongomaster.com/japanese/dictionary/word/14694) were also
consulted for the alternative reading and honorific form respectively.
Unverified pitch accents remain null. External word/reading/level facts informed
selection; the new definitions, notes, examples and translations were authored
for this project rather than imported from the publishers.

The committed authoring sources are `scripts/vocabulary-additions.tsv`,
`scripts/vocabulary-everyday-additions.tsv`, and
`scripts/vocabulary-number-additions.cjs`. The TSV files use pipes as delimiters.
`scripts/vocabulary-review.json` retains source-page references, selected entries,
level corrections, restored entries and a disposition for every compared form.
Matching uses reviewed spelling aliases; a shared reading alone does not establish
that two words have the same meaning.

Reapply the committed content with `node scripts/import-vocabulary-additions.cjs`.
This command is idempotent, works without the research cache or network, and checks
the existing source positions before writing. Run `npm run audit:vocabulary` for
runtime survival, level, identity and provenance checks, alongside the existing
data, content, verb, quiz, lint and smoke checks.

The fetch, extract, compare and build research scripts were removed on
23 September 2026 once the review was frozen: `scripts/vocabulary-review.json` is
the record, and rebuilding it would break the hash the vocabulary audits check.
A fresh comparison of the current app would be a new review, not a replacement
for that baseline. The app has no new external runtime
dependency and does not load the research manifest.
# Vocabulary completion evidence — 5 September 2026

The open completion work is documented in `scripts/vocabulary-completion/README.md`.
Batch 001 uses the locally cached English JMdict from the Electronic Dictionary
Research and Development Group (EDRDG), alongside the publisher references recorded
in the historical vocabulary review. Its evidence records the JMdict sequence
number, spellings, readings and relevant glosses for each lexical decision.
Project and attribution information: https://www.edrdg.org/jmdict/edict_doc.html
and https://www.edrdg.org/edrdg/licence.html.
The Japanese example sentences, German teaching notes and translations in this
batch were authored for this app. Dictionary sequence numbers locate lexical
evidence; they are not JLPT level certifications. Committed authoring contains the
evidence needed for replay, so the import does not fetch dictionaries or study lists.

## Vocabulary corrections — 22 September 2026

At the time, the append-only workflow used the versioned `risk-based-v1` review policy
(since superseded; new work uses `author-only-v1`, see
[the completion README](scripts/vocabulary-completion/README.md)).
Dictionary and pitch caches prepare evidence leads but never approve content.
Every accepted entry has a content-bound first pass. Additions, corrections,
ambiguous judgments, changed teaching content, and a deterministic 10% routine
sample require a different reviewer. Adequate existing entries may retain one
reviewed example and no usage note; additions and distinctions still require a
specific German note and two different contexts. The former full-enrichment rule
remains available as a separate audit and all earlier approvals keep their stricter
historical policy.

[Batch 002](scripts/vocabulary-completion/002.json) records original/replacement
values, individual lexical findings, usage/examples review, second-pass hashes,
candidate dispositions and accent research. The historical manifests remain intact.
[Current counts and open work](scripts/vocabulary-completion/README.md) distinguish
mechanical source matches from completed editorial review.

The [Kanji Kentei Foundation's 宥す entry](https://www.kanjipedia.jp/kotoba/0006860900)
confirms ゆるす and its forgiving/pardoning sense; it separately links 宥める.
The cached JMdict XML was searched with reading and sense restrictions respected.
Its SHA256 identifies the exact local snapshot in each evidence record. German
definitions, notes and examples are editorial teaching content. JMdict attribution:
Electronic Dictionary Research and Development Group, [licensing information](https://www.edrdg.org/edrdg/licence.html).

Accent reference: National Institute for Japanese Language and Linguistics,
**現代書き言葉UniDic 2025.12**, the
[versioned archive](https://clrd.ninjal.ac.jp/unidic_archive/2512/unidic-cwj-202512.zip).
Source SHA256, byte locator in `sys.dic`, actual written/kana form, part of speech,
grammatical form, lemma and `aType` establish the recorded match. Interpretation
follows the package's `rewrite.def` and [UniDic FAQ](https://clrd.ninjal.ac.jp/unidic/faq.html).
Redistribution of the small cited feature extracts follows the package's
[modified BSD license](scripts/vocabulary-completion/UNIDIC-LICENSE.txt).
Copyright (c) 2023 National Institute for Japanese Language and Linguistics.

UniDic independently supplies exact 宥す/ユルス dictionary-form rows, godan -す
and accent 2. 明るい has attested alternatives 0 and 3, both shown in details.
For 幾つ, no exact written-form/kana row was found and an
[OJAD lookup](https://www.gavo.t.u-tokyo.ac.jp/ojad/search/index/word:幾つ) could not
be retrieved. No inspected primary accent entry resolved that gap; runtime pitch
is null, with the former 1 and the research limitations preserved in the audit.
The remaining pitch research leads do not yet certify values for other entries.

## Append-only vocabulary review — 22 September 2026

The [version 3 authoring manifest](scripts/vocabulary-review-workflow.json) pins
historical files and adds drafts, separate critical passes, corrections and
individual source-reference decisions. At that checkpoint, 159 entries were accepted,
with 12,947 entry reviews and 3,917 candidate groups still open; live counts are in
[the generated coverage report](scripts/vocabulary-completion/COVERAGE.md). The new state/approval machinery does not turn a dictionary match into an
editorial acceptance. Original evidence and rejected drafts remain in the history.

The same hashed JMdict and UniDic snapshots were researched separately for every
raw reference spelling and reading, as well as the normalized candidate key. This
matters for いくら/イクラ: JMdict **1219980** covers amount/concessive uses, while
**1021180** covers salmon roe. The exact UniDic food row is
`sys.dic@54095125`, orthography/kana イクラ, common noun, lemma `イクラ-ikra`, accents
0 and 1. The second pass rejected the proper-name row and the interrogative lemma
even though their orthography and reading matched. The
[デジタル大辞泉 entry](https://kotobank.jp/word/%E3%81%84%E3%81%8F%E3%82%89-3142893)
also supports the food sense and Russian etymology. The new food entry's estimated
N5 comes from its own frozen Nihongo Master reference alone; the level uncertainty
is explicit and is not resolved by the unrelated question-word references.

For お父さん, お母さん, お兄さん and お姉さん, the versioned UniDic scan had no exact
complete-title row. The Japan Foundation's **Irodori 初級1 ことばリスト, Nepali edition,
2021-10-01**, [PDF page 55 / printed L17-4](https://nd.jpf.go.jp/wp-content/uploads/2022/06/wordlist_Y.pdf#page=55),
prints the complete words with a downstep after the second mora; notation is
explained on PDF page 2. These are cited full-word accents, not predictions from
components or synthesized speech. Attribution: © The Japan Foundation.

The [Agency for Cultural Affairs' family-register explanation](https://www.bunka.go.jp/seisaku/kokugo_nihongo/kokugo_shisaku/keigo/chapter7/detail.html)
supports the distinction between family address/familiar reference and referring
to one's own family to outsiders. German notes and new teaching examples are
original editorial content. Existing useful sentences and romanization conventions
were retained. The separate pass corrected the overly narrow German rendering of
会社員 and the simple negative in the earlier 宥す note.

[Saved research](scripts/vocabulary-completion/007-research.json) contains open
questions and raw restricted dictionary/accent leads for ten candidate references.
Those leads remain unapproved, including the alternate readings ゆく and きたる,
human counters/suffixes and the unusual 反る/かえる source row. They are not evidence
of corpus completion or verified runtime pitch.

The risk-based pilot batches 008a–008c use those same versioned JMdict and UniDic
snapshots for 75 further entry reviews. The routine sample covers 7 of 59 routine
records; all 16 consequential records were independently reviewed. Seven rejected
records were corrected and separately reread in batch 009. The pilot preserved
attested accent alternatives and corrected Japanese/German teaching content,
including the go-to-bed sense of 寝る and distinctions between いる/要る,
易しい/優しい and 早い/速い. Saved candidate findings remain research until an
individual reference decision and its final target content are accepted.

Batch 010 resolves seven source references with five documented spelling aliases;
broader senses in よい, 為る and 曲る remain open. Batch 011 reviews another 25
entries, including independent checks of six corrections and two routine samples.
For 郵便局, 図書館, 飛行機 and 自転車, exact complete-word UniDic lookup was
inconclusive. The [OJAD word search](https://www.gavo.t.u-tokyo.ac.jp/ojad/search)
provided complete noun forms, retrieved 22 September 2026. Each accepted record
embeds its exact word URL, row identifier, retrieval timestamp, HTML SHA256 and
accent markup. These support accents 3, 2, 2 and 0 respectively; 自転車's earlier
2 was corrected to 0. OJAD attribution: University of Tokyo, Minematsu and Saito
laboratories. These are attested full-word forms, not combined component accents.

Batch 012 uses the same restricted JMdict and UniDic snapshots for 25 further
reviews. 大変's adverbial and adjectival uses have separate supporting UniDic rows.
For お茶, no exact UniDic row was available; the Japan Foundation's official
[Marugoto Elementary 2 vocabulary index](https://marugoto.jpf.go.jp/assets/docs/download/elementary2_c/MarugotoElementary2CompetencesVocabularyIndex2_PT.pdf)
supplies the complete おちゃ form with a flat accent mark (pattern 0).

## Vocabulary maintenance batches 021–022 — 23 September 2026

Reported defects and missing words were researched offline against the cached
JMdict_e (EDRDG, CC BY-SA 4.0) and 現代書き言葉UniDic 2025.12 (NINJAL, modified BSD)
using the same exact-form matching as the correction research scripts. The results
are in `scripts/vocabulary-completion/maintenance-021/research-supplement.json` and
`maintenance-022/research-supplement.json`. Levels follow the cached Tanos, JLPT
Sensei and Nihongo Master rows wherever at least two publishers agree. Otherwise
each record documents its editorial basis, for example that 投手 is on none of the
lists. The [Nihongo Master 投手 page](https://www.nihongomaster.com/japanese/dictionary/word/42959)
gives no JLPT level for the word. All German meanings, notes, example sentences
and translations are original teaching text. Pitch is shown only where an exact
UniDic row attests it.
