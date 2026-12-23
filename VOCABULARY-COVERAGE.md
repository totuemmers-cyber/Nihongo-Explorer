# JLPT vocabulary coverage update

## Current status

The [full enrichment campaign](scripts/vocabulary-completion/README.md)
`full-enrichment-2026-10-03`, run level by level from N5 to N1, was completed on 9 October 2026. Every entry gets a
German usage note, at least two reviewed distinct example contexts and a pitch
investigation; every open source reference must be resolved. Since 4 October 2026
new work uses the `author-only-v1` review policy (an independent second pass is
optional). Live counts are generated in
[current review coverage](scripts/vocabulary-completion/COVERAGE.md).

As of 9 October 2026 the runtime contains **16,221 entries**; all 16,221 have accepted
full reviews and no source reference is open. **All five levels are complete.** Batch 167a closed the
last N5 source references; batches 168a–172l enriched every N4 entry and batches
173a–174p closed all 291 N4 source references (70 new cards, 110 reviewed spelling
aliases). Batches 175a–188e enriched every N3 entry and batches 189a–190t closed all
422 N3 source references (136 new cards, 102 reviewed spelling aliases). Batches
191a–201j enriched every N2 entry and batches 203a–204k closed all 271 N2 source
references (114 new cards, 56 reviewed spelling aliases). Batches 205a–220j enriched every
N1 entry, maintenance batch 222 retired 18 non-vocabulary cards (given names, a place name,
a game title, invented or Chinese compounds, a crude proverb) and corrected three readings,
and batches 223a–224r closed all 342 N1 source references (155 new cards, 41 reviewed
spelling aliases). Follow-up batches 225–228 added 20 more reviewed aliases, three missing
everyday words (主な, ぱっと, よし) and five headword/reading fixes, and retired 30 duplicate or
inflected-form cards into their surviving cards.

| Level | Entries | Pending reviews | Open source references | Complete |
| --- | ---: | ---: | ---: | --- |
| N5 | 1,135 | 0 | 0 | yes |
| N4 | 1,092 | 0 | 0 | yes |
| N3 | 3,423 | 0 | 0 | yes |
| N2 | 3,873 | 0 | 0 | yes |
| N1 | 6,508 | 0 | 0 | yes |

Entry counts reflect the November 2026 level calibration (batches 229-levels-001 to -171, with
reference renewals in 229-levels-refs-001 to -035):
4,251 cards moved level by documented rules from JLPT-list, textbook, composition and
frequency evidence; 6,084 cards keep an editorial estimate. See
[Vocabulary levels — November 2026](CONTENT-SOURCES.md#vocabulary-levels--november-2026).
Before the calibration the levels held 1,689 / 1,696 / 3,913 / 3,316 / 5,607 entries.

Batches 230-text-001 to -003 (13 November 2026) correct the German text of 57 cards found while
translating the library into English: 43 usage notes cited internal card IDs, seven referred to
sense numbers the card does not show, three used editorial wording ("Alias"), one described an
example the card does not have (建てる), one gave a wrong year (孤児院: the name 児童養護施設
dates from the 1997 amendment, not 1947), one example was a long pun unsuitable for study (夏至,
removed) and one used a form that is rare today (来たる: 来たった). Words, readings, meanings,
levels and pitch are unchanged; the 65 reference decisions bound to these cards were renewed
unchanged in 230-text-refs-001 to -003. The list is
[scripts/vocabulary-text-corrections/2026-11.json](scripts/vocabulary-text-corrections/2026-11.json).

Batches 231-kana-001 to -021 (28 November 2026) put kana first: 456 cards were headed by a kanji
spelling that JMdict marks as usually written in kana in every sense (有る, 下さい, 沢山, 殆ど). 345 now show
the kana form as headword, keep the kanji spelling as an alias and write their examples in kana (proverbs,
titles and separate compounds keep their kanji); 82 were duplicates of an existing kana card and are retired
into it (有る → ある, 居る → いる, 美味しい → おいしい), their IDs redirecting there; 29 keep the kanji, which is
usual in everyday writing (易しい, 全て, 既に, 鯛) or belongs to a different word than the JMdict tag. Six
homonyms that now share their kana with another card carry a sense key (要る/いる, 側/そば, 上手い/旨い …).
Each decision was made per card and checked in an independent second pass; the list is
[scripts/vocabulary-text-corrections/2026-11-kana.json](scripts/vocabulary-text-corrections/2026-11-kana.json),
applied with `scripts/vocabulary-text-corrections.cjs`. 90 reference decisions bound to these cards were
renewed (three moved to the survivor of their retired target). The runtime now has **16,139 entries**.

Batches 232-cleanup-001 to -021 (28 November 2026) clean up the beginner levels and cards that are no
words of their own. All 541 N5/N4 cards with an estimated level and 177 cards whose headword JMdict does
not list were decided one by one and checked in a second pass: 385 estimated cards moved to an
editorial level (see [Editorial levels](CONTENT-SOURCES.md#vocabulary-levels--november-2026)); 108
cards that are no words of their own (numbers with counters such as ２０１１年, phrases such as
テーブルの上, names such as シアトル市, ご + noun, inflected forms, additive compounds) were retired into
the card a learner wants instead, their IDs redirecting there; seven headwords were respelled
(どうもありがとうございます, ながら, いろんな); common phrases that learners look up as units stay. The
clothing guidance of the retired 着ける card moved to つける. The runtime now has **16,031 entries**.

Batches 234-pitch-001 to -017 (28 November 2026) give 408 cards their UniDic pitch, which the October
enrichment had rejected with too strict a word-class check; 201 particles, suffixes and prefixes now
explain why they have no pitch of their own, and 176 X+する verbs show their base word's accent,
labelled. Batches 235-pitch-wikt-001 to -033 (with renewals -refs-001 to -010) add 814 pitches from
English Wiktionary entries that cite a dictionary, and 367 phrase cards show the accents of the words
in them. **13,430 cards have a verified pitch**; the remaining 1,857 are listed with the sources checked
in `scripts/vocabulary-pitch/unresolved.json` (see [Vocabulary pitch accents](CONTENT-SOURCES.md#vocabulary-pitch-accents--november-2026)).

Batches 237-additions-frequent-01a to -20a (29 November 2026) add **840 everyday words a lookup found
nothing for**. The candidates were every word with a wordfreq Zipf frequency of at least 4 (more than
about 10 per million words) that matched a JMdict entry and that no card, alias, spelling, reading or
inflected form reached: 1,021 words in 20 chunks. Each chunk was authored against the JMdict senses and
checked by an independent reviewer; 181 candidates were left out as fragments (出来 しゅったい, 積極),
grammar (に対する, でしょ), wrong dictionary matches (ガ "moth", リス "fracture"), names of people, firms
and products (楽天, トヨタ), sexual or abusive words, verbs, and duplicates. The new cards are mostly
loanwords and media words (アクセス, スタッフ, イベント, ランキング), news and public-life words (国内,
店舗, 会長, 当初), colloquial words with a register note (やっぱ, そりゃ, すまん), the prefectures and
cities that had no card (福岡, 埼玉, 神戸, 札幌) and world places (ロンドン, ギリシャ). Each card has a
German meaning within the cited JMdict senses, a usage note, two examples in different situations,
Hepburn romaji and an English translation. Levels are editorial estimates (N4 35, N3 479, N2 304, N1 22),
since no JLPT list includes these words. Pitch: 763 from exact UniDic rows, 26 from English Wiktionary
entries that cite a dictionary (fetched 2026-11-29), 51 listed in `unresolved.json`. The research rows are
in [maintenance-237](scripts/vocabulary-completion/maintenance-237/research-supplement.json). The runtime
then had 16,876 entries.

Batches 239-additions-sentences-01a to -20b (30 November 2026) add **960 words the app's own sentences
used without a card**. The sentence lookup was run over every vocabulary example and reading passage
(47,659 sentences); each part it marked unknown was traced to a JMdict word, as written or after undoing
an inflection or a copula (受診した → 受診). The candidates were the 1,012 words, other than verbs, that
explain at least two such parts, in 20 chunks with up to three of the app's sentences each, so that the
card teaches the sense used there. Each chunk was authored against the JMdict senses and checked by an
independent reviewer (about 170 changes, most of them romaji hyphens, sense order and wording); 52
candidates were left out as fragments of other words or of furigana (かれる, ったら, じはん), names
(ゴジラ, モーツァルト, ナポレオン), wrong dictionary matches (紫式部 as the plant, ニュートン as the unit),
transparent compounds (テニスクラブ), and words that a な or する card already covers (不可避な,
脱走する), which the lookup now finds by their stem. The new cards are mostly everyday and news nouns
(大雨, 夜空, 新入社員, 店主, 当社, 決勝戦), loanwords (インフルエンザ, ジョギング, ヘルメット), animals and
plants (ツバメ, タンポポ), する-nouns (受診, 欠航) and well-known places and works (ペルー, 平家物語).
Levels are editorial estimates (N5 1, N4 42, N3 276, N2 411, N1 230). Pitch: 661 from exact UniDic rows,
73 from English Wiktionary entries that cite a dictionary (fetched 2026-11-30, each checked in a sense
review; batches 240-pitch-wikt-*), 226 listed in `unresolved.json`. The research rows are in
[maintenance-239](scripts/vocabulary-completion/maintenance-239/research-supplement.json). Over the same 47,659 sentences, the parts the lookup cannot place fell from 9,537
(in 16.8% of the sentences) to 6,004 (10.9%). The runtime then had 17,836 entries, 14,958 of them with a verified pitch.

Batches 243-additions-everyday-01 to -10 (23 December 2026) add **250 everyday words**. About 1,580 words
of daily-life themes (kitchen, clothes, health, shopping, travel, paperwork, work, phone, colloquial
speech, relationships) were looked up; 598 had no card, and 250 of them were chosen, among
them the words a lookup test in both languages had missed (にんにく garlic, ヘッドホン headphones, 電話番号
phone number, 日焼け止め sunscreen) and words the sentence lookup had guessed at (しんどい as 震度 + いる).
Each card has a German meaning within the cited JMdict senses, a usage note, two examples in different
situations, romaji (aligned with the Japanese by `scripts/furigana.cjs`) and an English translation. They
were written and re-read by one author; **there was no independent second review**, unlike batches 237 and
239. Levels: 12 words are in Genki or Minna no Nihongo and 2 in Waller's N1 list and carry that evidence;
the other 236 are editorial estimates (in all N5 5, N4 18, N3 95, N2 106, N1 26). Pitch: 126 from exact
UniDic rows, 38 from English Wiktionary entries that cite a dictionary (fetched 2026-12-23), 86 listed in
`unresolved.json`. The research rows are in
[maintenance-243](scripts/vocabulary-completion/maintenance-243/research-supplement.json). Of 624 English
everyday words, none now finds nothing (before: 11), of 763 German ones 5 (before: 15; four search words
in `curated.json` helped). The runtime then had 18,085 entries, 15,122 of them with a verified pitch.

Batches 244-additions-everyday-01 to -17 (23 December 2026) add the rest: **406 words** of the same lists that
still had no card (パプリカ, 宅急便, 電気ケトル), and common words in Latin letters (PDF, AI, USBメモリ, A4, 3D,
ICカード). Same procedure as batch 243: a German meaning within the cited JMdict senses, a usage note, two
examples, romaji and an English translation, written and re-read by one author; **there was no independent
second review**. Levels: 14 words carry textbook or list evidence, the other 392 are editorial estimates (in all
N5 5, N4 12, N3 56, N2 151, N1 182). Pitch: 181 from exact UniDic rows, 39 from English Wiktionary entries that
cite a dictionary (fetched 2026-12-23), 186 listed in `unresolved.json`. The research rows are in
[maintenance-244](scripts/vocabulary-completion/maintenance-244/research-supplement.json). Of 1,581 everyday
words looked up as they would be tapped, 2 are now unknown (before: 179: ダサ alone, 電子ケトル) and 32 are answered
by their parts (before: 236), mostly polite forms and phrases (お医者さん, 鍵をかける) and a few names and
abbreviations (iPhone, PIN, CO2). The runtime now has **18,491 entries**, 15,342 of them with a verified pitch;
2,406 are listed in `unresolved.json`.

## History

The sections below are historical records. The exhaustive campaign was superseded
on 22 September 2026 by one [bounded quality sweep](scripts/vocabulary-completion/QUALITY-SWEEP.md),
which finished the same day; the October campaign replaced both.

On 3 October 2026 (campaign baseline) the runtime contained **15,558 entries**:
N5 **1,644**, N4 **1,638**, N3 **3,757**, N2 **3,169**, N1 **5,350**.
Maintenance batch 025 (27 September 2026) added 102 everyday words (countries,
languages, online vocabulary, animals, daily life); batch 026 added 25 idioms and sayings; batch 027 added 46 N5/N4 JLPT-list words; batches 028–031 added 285 N3 JLPT-list words; see
[the maintenance summary](scripts/vocabulary-completion/README.md#maintenance-batches-021022--reported-defects-and-additions-23-september-2026).
Reported-defect maintenance batches 021–022 (23 September 2026) added 46 reviewed
entries, corrected 75 entries and made 63 idiom/yojijukugo reviews. They retired 15
duplicate, variant or invented idiom/yojijukugo entries through redirects. Batch 023 then
replaced 56 examples that repeated a Japanese sentence; no exact or repeated-Japanese
duplicate examples remain. See [the maintenance summary](scripts/vocabulary-completion/README.md#maintenance-batches-021022--reported-defects-and-additions-23-september-2026).
The historical expansion below remains unchanged as a record of that work.
See [completion authoring and current gaps](scripts/vocabulary-completion/README.md).

Risk-based follow-up (22 September 2026): **159 entries accepted; 12,947 awaited review**.
Batch 010 resolved seven candidate references with five documented aliases;
batches 011 and 012 accepted 50 further reviews. **3,917 candidate groups / 6,552
source references remain open**. Pitch: 158 verified and one investigated unknown.
Seventy unresolved references have saved research. The completion gates remain open.

Earlier risk-based pilot: **109 entries accepted; 12,997 awaited review**. Three
25-entry batches and the follow-up correction batch completed 75 new reviews.
Seven routine samples passed independent review; all 16 consequential records
were independently checked, including seven returned for correction. Findings
for 53 candidate references are saved for follow-up; they are not closed decisions.
The corpus remains unfinished under both completion policies.

Earlier 22 September checkpoint: **34 entries accepted; 13,072 await review**.
**3,922 candidate groups / 6,559 individual references remain unresolved**.
The completed 25-entry checkpoint comprises 23 new reviews of existing entries,
one new イクラ food entry and one revision to the earlier 宥す note. The three
references in the mixed いくら group now have separate price-question and food
targets. There are 12,415 missing notes, 9,799 entries with fewer than two different
Japanese examples, and 13,072 entries lacking reviewed distinct contexts. Pitch:
33 verified, one investigated unknown, 13,072 without a final investigation.
Ten unresolved candidate references have persistent research findings. The new
food entry retains the source's N5 estimate with explicitly limited single-publisher
support. New work now uses the documented `risk-based-v1` policy: every entry gets
one evidence-backed pass, while consequential work and a fixed 10% routine sample
get an independent pass. Missing optional notes and second examples are reported
as enrichment coverage instead of blocking review completion. Additions and entries
needing a lexical distinction still require both. The risk-based and full-enrichment
gates remain failing; no level is complete.

Earlier 22 September checkpoint: version 2 tracked all 13,105 entries. Ten entries
have full correction/pitch reviews; 13,095 await review. Seven candidate forms
were individually verified as search aliases; 3,923 remain unresolved. No new
entries or merges were introduced in this checkpoint. There are 12,431 missing
usage notes and 9,800 entries with fewer than two different normalized Japanese
examples; semantic context review remains open for 13,095 entries. Pitch totals
are nine verified, one investigated unknown and 13,095 awaiting final investigation.
宥す is now ゆるす with forgiving/pardoning meaning and godan conjugation; 宥める
remains separate. The strict completion audit still fails intentionally.

5 September 2026. Added **559 words** and **1,118 examples**, corrected **175 level
assignments**, and restored **57 existing entries** hidden by a merge defect.
The vocabulary section now contains **13,099 visible entries** across its core
vocabulary, idiom and four-character-expression sources.

## Changes by level

These are app entries assigned to each level, not cumulative JLPT requirements.
Alternate readings and intentional study perspectives can have separate entries.

| Level | Before | New entries | Net level changes | Restored | After |
| --- | ---: | ---: | ---: | ---: | ---: |
| N5 | 1,372 | 154 | +82 | 1 | 1,609 |
| N4 | 1,423 | 92 | +49 | 3 | 1,567 |
| N3 | 3,329 | 114 | −70 | 14 | 3,387 |
| N2 | 2,471 | 88 | −58 | 24 | 2,525 |
| N1 | 3,888 | 111 | −3 | 15 | 4,011 |
| Total | 12,483 | 559 | 0 | 57 | 13,099 |

Selection prioritized beginner family words, directions, colors, dates, counting,
daily interactions and common loanwords; intermediate explanations, work and
everyday situations; and advanced general reading and organizational vocabulary.
Examples include 父, 母, 兄, 姉, カレンダー, irregular date readings, なさる,
年代, 送料, 調節, 追加, 体制, 存続, 直面 and 提示.

Every addition has a reading, romanization, German meaning and usage note, plus
two distinct example contexts with Japanese, romanization and German translation.
Unverified pitch accents remain unknown. Reading and sense distinctions such as
一日（ついたち／いちにち）, 白／城 and 側／そば are retained.

82 previously later-level words now appear in N5 and 93 in N4. For example,
医者 moved from N2 to N5 and 乗り換える from N2 to N4. Existing source order and
all 12,483 previously visible vocabulary identities are preserved.

The merge fix restores words when the preferred version occurs in a later source,
including 一生懸命, 空気を読む and 試行錯誤. The new quiz checks prevent known
alternative readings or equivalent answers from being offered as wrong choices.
Honorific conjugation now produces forms such as なさいます and いらっしゃいます.

## Reference scope and remaining gaps

The comparison contains **17,999 reference rows** grouped into **9,215 normalized
spelling/reading forms** from Tanos, JLPT Sensei and Nihongo Master. All levels and
available pagination were considered. Public JLPT Sensei advanced lists are
partial, and the historical lists differ in vocabulary, spelling and level.
See [sources and methodology](CONTENT-SOURCES.md#jlpt-vocabulary-expansion--5-september-2026).

The [review manifest](scripts/vocabulary-review.json) records these dispositions:

| Disposition | Reference forms |
| --- | ---: |
| Existing spelling/reading match | 4,465 |
| Existing match with level corrected | 175 |
| Reviewed sense added, including spelling aliases | 627 |
| Restored by merge fix and matched in this reference set | 1 |
| Deferred: variant, reading or sense review | 1,337 |
| Deferred: further prioritized expansion | 1,849 |
| Deferred: one-publisher evidence | 750 |
| Deferred: legacy technology | 7 |
| Excluded: identified source errors | 4 |
| Total | 9,215 |

The 627 reference forms map to 559 authored entries because publishers use
different spellings and combined readings. Conversely, most of the 57 restored
idioms are outside these vocabulary references. A spelling/reading match is not a
semantic completeness check: homonymous senses can still need review.

This is a prioritized expansion, **not complete N5–N1 coverage**. The largest open
work is the 1,849 multi-publisher forms deferred for further expansion, followed
by 1,337 unresolved variant/sense cases. They are explicitly retained as open work;
they have not been classified wholesale as rare or already covered. In particular,
matching kana alone must not confuse さん with 三, そう with 僧, or いつか with 五日.
The remaining 750 one-publisher forms need stronger lexical and priority review.

There is no current exhaustive official JLPT vocabulary list. Study-list agreement
supports an estimate; it does not establish official exam requirements. No coverage
percentage against the JLPT is claimed.

## Validation and maintenance

`npm run audit:vocabulary` checks all additions after the app's normalization and
merge, reference integrity, corrected levels, restored entries, and preservation
of existing IDs. The quiz audit includes 600 focused questions about alternate
readings and equivalent answers, in addition to its 6,000-question general sample.
Smoke tests cover search, level filtering, examples, bookmarks and conjugation.

Use `node scripts/import-vocabulary-additions.cjs` to reapply the committed
authoring data without network access. Repeating the import does not append
duplicates or change the resulting files.
