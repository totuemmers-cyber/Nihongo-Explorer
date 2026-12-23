/* Lookup of inflected forms and sentences (japanese-lookup.js) against the real vocabulary,
   grammar and kanji data: fixed examples, false-match guards, the search score, every form the
   conjugation tables show on a card, sentence splitting and its speed. The dialog itself is
   covered by search-test.cjs. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('node:assert/strict');
const ROOT = path.resolve(__dirname, '..');

const context = { console };
context.window = context;
for (const file of ['conjugation.js', 'vocab-runtime.js', 'grammar-data.js', 'grammar-n2.js', 'grammar-n1.js', 'keigo-data.js',
  'kanji-data.js', 'kanji-n1.js', 'counters-data.js', 'same-sound-data.js', 'japanese-lookup.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), 'utf8'), context, { filename: file });
}
const lookup = context.NIHONGO_LOOKUP;
const vocab = context.VOCAB_RUNTIME.items;
const sources = { vocab, grammar: context.GRAMMAR_DATA, kanji: [...context.KANJI_DATA, ...context.KANJI_N1_DATA] };
// Arrays from the data context belong to another realm: copy them for deepEqual.
const words = form => Array.from(lookup.vocabularyMatches(form, vocab), m => m.item.word);
const best = form => {
  const [m] = lookup.vocabularyMatches(form, vocab);
  return m ? [m.item.word, lookup.describe(m.reasons)] : null;
};

// --- Inflected forms find their dictionary form, with what was undone --------------------------
assert.deepEqual(best('食べられなかった'), ['食べる', 'Potenzial oder Passiv · Verneinung · Vergangenheit']);
assert.deepEqual(best('高くない'), ['高い', 'Verneinung']);
assert.deepEqual(best('読んでいる'), ['読む', '～ている']);
assert.deepEqual(best('見せて'), ['見せる', 'て-Form']);
assert.deepEqual(best('待たされた'), ['待つ', 'Kausativ-Passiv · Vergangenheit']);
assert.deepEqual(best('書かせられた'), ['書く', 'Kausativ-Passiv · Vergangenheit']);
assert.deepEqual(best('来なかった'), ['来る', 'Verneinung · Vergangenheit']);
assert.deepEqual(best('帰っちゃった'), ['帰る', '～ちゃう · Vergangenheit']);
assert.deepEqual(best('食べてる'), ['食べる', '～ている']);
assert.deepEqual(best('気に入った'), ['気に入る', 'Vergangenheit']);
assert.deepEqual(best('静かな'), ['静か', '＋な']);
// な-adjectives ending in い (scripts/vocabulary-labels) do not inflect like 高い: no きれくない, 嫌くない.
assert.deepEqual(best('嫌いだった'), ['嫌い', '＋だった']);
assert.deepEqual(words('きれくない'), []);
assert.deepEqual(words('嫌くない'), []);
assert.deepEqual(best('よかった'), ['良い', 'Vergangenheit']);
assert.deepEqual(best('勉強しています'), ['勉強する', '～ている · Höflich']);
// Kana input reaches kanji headwords through their reading.
assert.deepEqual(best('たべた'), ['食べる', 'Vergangenheit']);
assert.deepEqual(best('こなかった'), ['来る', 'Verneinung · Vergangenheit']);
// 行った is the past of both 行く (いく, ゆく) and 行う; all three are offered.
assert.deepEqual(words('行った').sort(), ['行う', '行く', '行く'].sort());
// A する noun is found through its verb: 不足している → 不足 (group suru).
assert(words('不足している').includes('不足'));
// ずる verbs through their じる forms; honorific stems in い.
assert(words('演じました').includes('演ずる'));
// 仰る is the kanji spelling of the kana headword おっしゃる: the inflected kanji form finds the card.
assert(words('仰いました').includes('おっしゃる'));
assert(words('いらっしゃいます').includes('いらっしゃる'));

// --- No false matches through the kind checks ------------------------------------------------
assert(!words('さかな').includes('坂'), 'さかな is not 坂 + な (坂 is no な-adjective)');
assert(!words('なに').some(w => w !== '何'), 'なに finds only 何');
assert(!words('おいしそう').some(w => /^(甥|老い)$/.test(w)), 'おいしそう is not 甥 + する + そう');
assert(!words('かった').includes('い'), 'かった does not reduce to a noun い');
assert.deepEqual(lookup.deinflect('').length, 0);

// --- The vocabulary search score ----------------------------------------------------------------
const taberu = vocab.find(v => v.word === '食べる');
assert.deepEqual(JSON.parse(JSON.stringify(lookup.inflection(taberu, '食べた', vocab))), { reasons: ['past'], score: 940 });
assert.equal(lookup.inflection(taberu, '食べる', vocab), null, 'The dictionary form itself is no inflection');
assert.equal(lookup.inflection(taberu, 'eat', vocab), null, 'Latin queries are left to the other matching');
// When the query is itself a word (まえ = 前), its inflected readings rank lower (舞え → 舞う).
const mau = vocab.find(v => v.word === '舞う');
assert.equal(lookup.inflection(mau, 'まえ', vocab).score, 790);

// --- Every form the conjugation tables show on a card leads back to the card ----------------------
let forms = 0, found = 0;
const misses = [];
for (const v of vocab) {
  if (v.type !== 'Verb') continue;
  const conjugation = context.resolveVocabVerbConjugation(v);
  if (!conjugation) continue;
  const reading = conjugation.reading;
  for (const form of Object.values(conjugation.result.forms)) {
    for (const kana of [form.japanese, ...(form.acceptedVariants || [])]) {
      // The same form written with the headword's kanji: 食べる + たべた → 食べた.
      let p = 0;
      while (p < reading.length && p < kana.length && reading[p] === kana[p]) p++;
      const tail = reading.slice(p);
      const written = v.word.endsWith(tail) ? v.word.slice(0, v.word.length - tail.length) + kana.slice(p) : null;
      for (const text of [kana, written]) {
        if (!text || text === v.word || text === v.reading) continue;
        forms++;
        if (lookup.vocabularyMatches(text, vocab).some(m => m.item === v)) found++;
        else misses.push(text + ' ← ' + v.word);
      }
    }
  }
}
assert(forms > 90000, 'Conjugated forms checked: ' + forms);
// Known gaps: ない/なかった belong to their own entry (not ある), 問うた, 察せる, 行く read ゆく.
assert(found / forms >= 0.998, 'Conjugated forms found: ' + found + '/' + forms + '; e.g. ' + misses.slice(0, 10).join(', '));

// --- Sentences ------------------------------------------------------------------------------------
const hiddenExist = words => words.every(word => vocab.some(v => v.word === word));
const show = text => Array.from(lookup.segment(text, sources), t =>
  t.kind === 'vocab' ? t.text + '=' + t.matches[0].item.word : t.kind === 'grammar' ? '[' + t.text + ']' :
    t.kind === 'kanji' ? '{' + t.text + '}' : t.kind === 'unknown' ? '?' + t.text : t.kind === 'name' ? '<' + t.text + '>' : '"' + t.text + '"');
assert.deepEqual(show('昨日は雨が降っていました。'), ['昨日=昨日', '[は]', '雨=雨', '[が]', '降っていました=降る', '"。"']);
// After a word in kanji, は/が/を … are particles: not 私 + はし (箸) + ごと.
assert.deepEqual(show('私はしごとが好きです'), ['私=私', '[は]', 'しごと=仕事', '[が]', '好きです=好き']);
assert.deepEqual(show('わたしはがくせいです'), ['わたし=私', '[は]', 'がくせいです=学生']);
// Kana-only text: the cheapest reading wins over a long false word (の + が + すき, not 逃す).
assert.deepEqual(show('本をよむのがすきです'), ['本=本', '[を]', 'よむ=読む', '[の]', '[が]', 'すきです=好き']);
assert.deepEqual(show('コーヒーを飲みながら新聞を読んでいます'),
  ['コーヒー=コーヒー', '[を]', '飲みながら=飲む', '新聞=新聞', '[を]', '読んでいます=読む']);
// A suffix right after a number: 円 is yen there.
assert.deepEqual(show('五百円です'), ['五=五', '百=百', '円です=〜円']);
assert.deepEqual(show('三人'), ['三=三', '人=人']);
// A kanji without a word links to its kanji card; what the dictionary does not know is said,
// not guessed: a kanji run with its okurigana, a loanword, a run of hiragana.
assert.deepEqual(show('持'), ['{持}']);
assert.deepEqual(show('持待'), ['?持待']);
assert.deepEqual(show('ズィギリスに行く'), ['?ズィギリス', '[に]', '行く=行く']);
assert.deepEqual(show('尊みの写真'), ['?尊み', '[の]', '写真=写真']);
assert.deepEqual(show('ぴえん'), ['?ぴえん']);
assert.deepEqual(show('ぱねえ楽しかった'), ['?ぱねえ', '楽しかった=楽しい']);
assert.deepEqual(show('マブで？'), ['?マブ', '[で]', '"？"']);
// Colloquial words added after the learner test (batch 236) are words, not unknown runs.
assert.deepEqual(show('推しの写真'), ['推し=推し', '[の]', '写真=写真']);
assert.deepEqual(show('めっちゃ楽しかった'), ['めっちゃ=めっちゃ', '楽しかった=楽しい']);
// Everyday words of batch 243, which used to be guessed at (しんどい as 震度 + いる): also in other spellings.
assert.deepEqual(show('今日はしんどい'), ['今日=今日', '[は]', 'しんどい=しんどい']);
assert.deepEqual(show('ガチでウザい'), ['ガチ=ガチ', '[で]', 'ウザい=うざい']);
assert.deepEqual(show('嘘がばれた'), ['嘘=嘘', '[が]', 'ばれた=バレる']);
assert.deepEqual(show('誰もいない'), ['誰も=誰も', 'いない=いる']);
assert.deepEqual(show('マジでググった'), ['マジ=マジ', '[で]', 'ググった=ググる']);
// The plain copula and other function words without a grammar point of their own link to the
// nearest one: 予定 + だ (not one unknown 予定だ), しか + ない (not 敷く).
assert.deepEqual(show('明日は休みの予定だ。'), ['明日=明日', '[は]', '休み=休み', '[の]', '予定=予定', '[だ]', '"。"']);
assert.deepEqual(show('この店は人気だよ。'), ['この=この', '店=店', '[は]', '人気=人気', '[だ]', '[よ]', '"。"']);
assert.deepEqual(show('それしかない。'), ['それ=それ', '[しか]', 'ない=ない', '"。"']);
const linked = text => Array.from(lookup.segment(text, sources)).filter(t => t.kind === 'grammar').map(t => t.text + ':' + t.item.id);
assert.deepEqual(linked('先生だと思う'), ['だ:desu', 'と:to']);
assert.deepEqual(linked('高いけれど'), ['けれど:kedo']);
// Nouns and adverbs used with する (scripts/vocabulary-labels: suru) inflect as the word ＋する, and
// only so: 失礼な stays 失礼 ＋な, not the prohibitive of 失礼する.
assert.deepEqual(best('電話した'), ['電話', '＋する · Vergangenheit']);
assert.deepEqual(best('のんびりしよう'), ['のんびり', '＋する · Volitional']);
assert.deepEqual(best('でんわした'), ['電話', '＋する · Vergangenheit']);
assert.deepEqual(best('失礼な'), ['失礼', '＋な']);
assert.deepEqual(show('毎日電話している。'), ['毎日=毎日', '電話している=電話', '"。"']);
// A card of the verb itself comes first: 発表した is 発表する.
assert.deepEqual(best('発表した'), ['発表する', 'Vergangenheit']);
// らしい and っぽい make an adjective of a noun or a plain form; a headword stays one word.
assert.deepEqual(best('春らしい'), ['春', '～らしい']);
assert.deepEqual(best('子供っぽい'), ['子供', '～っぽい']);
assert.deepEqual(best('行ったらしい'), ['行く', 'Vergangenheit · ～らしい']);
assert.deepEqual(show('いやらしい言い方'), ['いやらしい=いやらしい', '言い方=言い方']);
// A suffix is no okurigana of an unknown kanji run: 研究者たち is 研究 + 者 + たち.
assert.deepEqual(show('研究者たちは集まった。'), ['研究=研究', '者=者', 'たち=〜たち', '[は]', '集まった=集まる', '"。"']);
// A headword goes before an alias: 彼 is かれ, not あれ (alias 彼).
assert.deepEqual(best('彼'), ['彼', '']);
assert.deepEqual(show('彼らしい'), ['彼らしい=彼']);
// A card stored with な (過小な) or as a する verb (称賛する) is also found by its stem, after a card of
// the stem itself (運動 stays 運動, not 運動する); a する verb's stem does not inflect (運転な).
assert.deepEqual(show('被害を過小に評価した。'), ['被害=被害', '[を]', '過小=過小な', '[に]', '評価した=評価する', '"。"']);
assert.deepEqual(best('過小だ'), ['過小な', '＋だ']);
assert.deepEqual(show('称賛に値する。'), ['称賛=称賛する', '[に]', '値する=値する', '"。"']);
assert.deepEqual(show('毎日運動をする。'), ['毎日=毎日', '運動=運動', '[を]', 'する=する', '"。"']);
assert(!words('運転な').includes('運転する'), '運転な is no prohibitive');
assert.deepEqual(show('ちゅうもん'), ['ちゅうもん=注文'], 'a reading finds the noun card before the stem of 注文する');
// A kanji run before an honorific is a name.
assert.deepEqual(show('田中さんは大阪に住んでいます。'), ['<田中>', 'さん=さん', '[は]', '大阪=大阪', '[に]', '住んでいます=住む', '"。"']);
assert.deepEqual(show('山田先生が来ました'), ['<山田>', '先生=先生', '[が]', '来ました=来る']);
// Rare words found only by their reading lose to common ones: ほう + が, not 萌芽.
assert.deepEqual(show('傘を持って行ったほうがいい。'), ['傘=傘', '[を]', '持って行った=持つ', 'ほう=方', '[が]', 'いい=いい', '"。"']);
// A lone kanji before kana may be a verb stem (見 in 見に行く); equal readings stay alternatives.
assert.deepEqual(show('映画を見に行きました'), ['映画=映画', '[を]', '見=見る', '[に]', '行きました=行く']);
const alternatives = text => Array.from(lookup.segment(text, sources).find(t => t.text === text).matches, m => m.item.word);
assert.deepEqual(alternatives('降りそう'), ['降りる', '降る']);
// Of the words that sound the same, the text around decides which comes first.
const first = (text, part, around) => {
  const token = lookup.segment(text, Object.assign({}, sources, around)).find(t => t.text === part);
  return token && token.matches ? token.matches[0].item.word : token ? '[' + token.text + ']' : null;
};
for (const [text, part, word] of [
  ['汗をかいた', 'かいた', '掻く'], ['手紙をかいた', 'かいた', '書く'], ['汗をたくさんかいた', 'かいた', '掻く'],
  ['写真をとる', '写真をとる', '写真を撮る'], ['仕事をやめた', 'やめた', '辞める'], ['ピアノをひく', 'ひく', '弾く'], ['うそをついた', 'ついた', '吐く'], ['駅についた', 'ついた', '着く'],
  ['卒業して十年たった', 'たった', '経つ'], ['机をふいた', 'ふいた', '拭く'], ['熱いお茶がのみたい', 'のみたい', '飲む'],
  ['歯がいたい', 'いたい', '痛い'], ['とてもつかれた', 'つかれた', '疲れる'], ['わたしのいえに', 'いえ', '家'], ['いえ、ちがいます', 'いえ', 'いえ'],
  ['京都にいった', 'いった', '行く'], ['「はい」といった', 'いった', '言う'], ['いぬがいる', 'いぬ', '犬'], ['かばんにいれた', 'いれた', '入れる'],
  ['はしでたべる', 'はし', '箸'], ['はしをわたる', 'はし', '橋'], ['あついおちゃ', 'あつい', '熱い'], ['なつはあつい', 'あつい', '暑い'],
  ['インフルエンザにかかった', 'かかった', '罹る'], ['切手をはる', 'はる', '貼る'],
  // Words that are written in kana keep their card.
  ['滝のような汗', 'よう', 'よう'], ['夢みたいです', 'みたいです', 'みたい'],
  ['合格するために', 'ために', 'ために'], ['お金がない', 'ない', 'ない'], ['本がある', 'ある', 'ある'], ['医者になれた', 'なれた', 'なる'],
  ['子供たちが', 'たち', '〜たち']
]) assert.equal(first(text, part), word, text);
// The text before and after a piece counts as well.
assert.equal(first('かいた', 'かいた', { before: '汗を' }), '掻く');
assert.equal(first('かいた', 'かいた', { before: '手紙を' }), '書く');
// The table names cards that exist, and its patterns are used.
{
  const heads = new Set(vocab.flatMap(v => [v.word, v.word + '|' + v.reading]));
  const table = context.SAME_SOUND_DATA, unknown = [...table.usual, ...Object.keys(table.company)].filter(key => !heads.has(key));
  assert.deepEqual(unknown, [], 'same-sound-data.js names words without a card');
  assert.equal(new Set(table.usual).size, table.usual.length, 'usual lists a word twice');
  // A key written twice would silently replace the first one's lines.
  const written = [...fs.readFileSync(path.join(ROOT, 'same-sound-data.js'), 'utf8').matchAll(/'([^']+)': \[/g)].map(m => m[1]);
  assert.deepEqual(written.filter((key, n) => written.indexOf(key) !== n), [], 'company lists a word twice');
  assert.equal(written.length, Object.keys(table.company).length);
  for (const [key, lines] of Object.entries(table.company)) for (const line of lines) assert(/^(?:[をがにでと]|から|[<>=!-]) \S/.test(line), key + ': ' + line);
  // Only one pattern each says which forms count (!) and which do not (-).
  for (const [key, lines] of Object.entries(table.company)) for (const kind of '!-') {
    assert(lines.filter(line => line.startsWith(kind + ' ')).length < 2, key + ' has two lines ' + kind);
  }
}
// A spelling that is a word plus a particle is that word and the particle in running text.
assert.deepEqual(show('今日はいい天気ですね。'), ['今日=今日', '[は]', 'いい=いい', '天気です=天気', '[ね]', '"。"']);
// Latin text without a card and punctuation pass through untouched; a word in Latin letters that has
// a card is that word, full-width, without its hyphen or in another case too, but not inside another word.
assert.deepEqual(show('JLPT N3の本'), ['"JLPT N3"', '[の]', '本=本']);
assert.deepEqual(show('ATMでお金を下ろす'), ['ATM=ATM', '[で]', 'お金=お金', '[を]', '下ろす=降ろす']);
assert.deepEqual(show('ＳＮＳとWiFi'), ['ＳＮＳ=SNS', '[と]', 'WiFi=Wi-Fi']);
assert.deepEqual(show('YシャツとW杯'), ['Yシャツ=ワイシャツ', '[と]', 'W杯=ワールドカップ']);
assert.deepEqual(show('PDFを送る')[0], 'PDF=PDF');
assert.deepEqual(show('AIと3D'), ['AI=AI', '[と]', '3D=3D']);
assert.deepEqual(show('A4の紙')[0], 'A4=A4');
assert.deepEqual(show('ICカードとUターン'), ['ICカード=ICカード', '[と]', 'Uターン=Uターン']);
assert.deepEqual(show('Gパンをはく'), ['Gパン=ジーパン', '[を]', 'はく=履く']);
assert.deepEqual(show('CMOSの本'), ['"CMOS"', '[の]', '本=本'], 'CM is no part of CMOS');
// After a kanji, kana that look like a particle may be a word: かかる is not か + 借りる.
assert.deepEqual(show('三十分かかります。').slice(-2), ['かかります=かかる', '"。"']);
assert.deepEqual(show('市街が一望できる'), ['市街=市街', '[が]', '?一望', 'できる=できる']);
assert.deepEqual(show('帽子をかぶった人'), ['帽子=帽子', '[を]', 'かぶった=被る', '人=人']);
assert.deepEqual(show('安いものに'), ['安い=安い', 'もの=物', '[に]']);
// Function words are no other word written in kana: ような is not 酔う, なのか not 七日, なんだ not 涙.
assert.deepEqual(show('滝のような汗'), ['滝=滝', '[の]', 'よう=よう', '[な]', '汗=汗']);
assert.deepEqual(show('どんな状況なのか'), ['どんな=どんな', '状況=状況', '[なの]', '[か]']);
assert.deepEqual(show('彼女にとって大切だ'), ['彼女=彼女', '[にとって]', '大切だ=大切']);
assert.deepEqual(show('今年こそ頑張る'), ['今年=今年', '[こそ]', '頑張る=頑張る']);
assert.deepEqual(show('そうでない場面'), ['そう=そう', '[で]', 'ない=ない', '場面=場面']);
assert.deepEqual(show('ご面倒をおかけして'), ['ご=御', '面倒=面倒', '[を]', 'お=お〜', 'かけ=かける', 'して=する']);
assert.deepEqual(show('出るときマスクをする'), ['出る=出る', 'とき=時', 'マスク=マスク', '[を]', 'する=する']);
assert.deepEqual(show('今日はなんだか')[0], '今日=今日');
// 彼の is 彼 + の, although あの lists it as a spelling; 何の likewise.
assert.deepEqual(show('彼の話'), ['彼=彼', '[の]', '話=話']);
assert.deepEqual(show('何の話'), ['何=何', '[の]', '話=話']);
// The part before decides: うち after an adjective is 内, before に帰る it is 家.
assert.deepEqual(show('温かいうちに飲む'), ['温かい=温かい', 'うち=内', '[に]', '飲む=飲む']);
assert.deepEqual(show('うちに帰る'), ['うち=家', '[に]', '帰る=帰る']);
// An unknown word leaves its known neighbours alone; ・ is punctuation, or part of one foreign name.
assert.deepEqual(show('年々増えている'), ['?年々', '増えている=増える']);
assert.deepEqual(show('大・中'), ['大=大', '"・"', '中=中']);
assert.deepEqual(show('レオナルド・ダ・ヴィンチの絵'), ['?レオナルド・ダ・ヴィンチ', '[の]', '絵=絵']);
assert.deepEqual(show('昨日、たなかさんに会った'), ['昨日=昨日', '"、"', '<たなか>', 'さん=さん', '[に]', '会った=会う']);
// What the dictionary lacks is said, not guessed: the same sentences with the cards taken away.
{
  const without = (text, ...hidden) => {
    const less = Object.assign({}, sources, { vocab: vocab.filter(v => !hidden.includes(v.word)) });
    return Array.from(lookup.segment(text, less), t => (t.kind === 'unknown' ? '?' : t.kind === 'vocab' ? t.matches[0].item.word + ':' : '') + t.text);
  };
  assert(hiddenExist(['しんどい', 'うざい', '敬う', '発注する', '発注', '焼く', '震度']), 'The cards hidden here exist');
  assert.deepEqual(without('今日はしんどい。', 'しんどい'), ['今日:今日', 'は', '?しんどい', '。']);
  assert.deepEqual(without('話し方がうざい。', 'うざい').slice(-2), ['?うざい', '。']);
  assert.deepEqual(without('先輩を敬っています。', '敬う'), ['先輩:先輩', 'を', '?敬っています', '。']);
  assert.deepEqual(without('商品を発注した。', '発注する', '発注'), ['商品:商品', 'を', '?発注', 'する:した', '。']);
  assert.deepEqual(without('魚を焼きましょう。', '焼く'), ['魚:魚', 'を', '?焼きましょう', '。']);
}

// --- Other spellings (JMdict, scripts/vocabulary-spellings) ----------------------------------------
// A spelling that found nothing finds its card, inflected too, and says which spelling it was.
const spelled = form => { const [m] = lookup.vocabularyMatches(form, vocab); return m ? [m.item.word, m.spelling || null] : null; };
assert.deepEqual(spelled('呑む'), ['飲む', '呑む']);
assert.deepEqual(spelled('判る'), ['分かる', '判る']);
assert.deepEqual(spelled('玉子'), ['卵', '玉子']);
assert.deepEqual(spelled('國'), ['国', '國']);
assert.deepEqual(lookup.vocabularyMatches('呑んだ', vocab)[0].item.word, '飲む');
// Spellings fill gaps and never compete: 行った is 行く or 行う, not 行る (a rare spelling of やる).
assert(!words('行った').includes('やる'), '行った does not reach やる through 行る');
// The headword's own result stays first: 飲む finds 飲む, not a card that spells it otherwise.
assert.deepEqual(spelled('飲む'), ['飲む', null]);
assert.deepEqual(show('お酒を呑む'), ['お酒=お酒', '[を]', '呑む=飲む']);
// A one-character spelling is no word inside a sentence (邦 is a rare spelling of 国; 邦画 is not 国 + 画).
assert(!show('邦画').includes('邦=国'));
// Katakana for a word written in kana or kanji, as a whole katakana run: ネコ is 猫, キレイ is きれい.
assert.deepEqual(show('ネコが好きです'), ['ネコ=猫', '[が]', '好きです=好き']);
assert.deepEqual(show('キレイな部屋'), ['キレイな=きれい', '部屋=部屋']);
assert.deepEqual(show('スパイダーマン'), ['?スパイダーマン'], 'マン inside a loanword is not 万');
assert.deepEqual(show('スーパーマン'), ['スーパーマン=スーパーマン']);

// --- Search-only meanings (scripts/vocabulary-synonyms), German ------------------------------------
{
  const c = { console, tr: text => text, NIHONGO_I18N: { lang: 'de', locale: 'de' }, document: { addEventListener() {} } };
  c.window = c;
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'section-configs.js'), 'utf8'), c, { filename: 'section-configs.js' });
  const card = word => vocab.find(v => v.word === word);
  const score = (word, query) => { const m = c.synonymMatch(card(word), c.normalizeQuery(query)); return m ? m.score : 0; };
  for (const [query, word] of [['Ellenbogen', '肘'], ['kriegen', 'もらう'], ['gucken', '見る'], ['verleihen', '貸す'], ['sich verlaufen', '道に迷う'], ['Fahrstuhl', 'エレベーター']]) {
    assert(score(word, query) >= 810 && score(word, query) <= 850, query + ' finds ' + word + ': ' + score(word, query));
  }
  // Below every exact meaning (at least 868), above the beginnings of meanings (720).
  assert(c.SYNONYM_EXACT < c.ROMAJI_EXACT && c.SYNONYM_EXACT - c.MEANING_COST_LIMIT > 720);
  // Japanese queries and the middle of a word never match; the card's own meaning is not repeated.
  assert.equal(score('肘', '肘'), 0);
  assert.equal(score('肘', 'bogen'), 0);
  for (const v of vocab) for (const text of (v.searchMeanings || []).join('|').split('|')) {
    assert(!/^\s|\s$|\.\.\./.test(text), v.id + ': ' + text);
    if (text && !/\(/.test(text)) assert(c.meaningMatchScore(v.meaning, c.normalizeQuery(text), [900, 720, 600]) < 860, v.id + ' already finds ' + text);
  }
}

// --- Numbers and counters ---------------------------------------------------------------------------
const C = id => context.COUNTERS_DATA.counters.find(c => c.id === id);
assert.equal(lookup.parseNumber('三百'), 300);
assert.equal(lookup.parseNumber('一万二千'), 12000);
assert.equal(lookup.parseNumber('二〇二六'), 2026);
assert.equal(lookup.parseNumber('1,000'), 1000);
assert.equal(lookup.parseNumber('３万'), 30000);
assert.equal(lookup.parseNumber('二三'), null, '二三 is "two or three"');
assert.equal(lookup.parseNumber('十十'), null);
assert.equal(lookup.numberReading(300), 'さんびゃく');
assert.equal(lookup.numberReading(8000), 'はっせん');
assert.equal(lookup.numberReading(12000), 'いちまんにせん');
assert.equal(lookup.kanjiNumber(10000), '一万');
assert.equal(lookup.kanjiNumber(25), '二十五');
// Readings with a counter: the table, its special counts, and the forms built from them.
for (const [id, n, reading] of [['hon', 3, 'さんぼん'], ['hon', 21, 'にじゅういっぽん'], ['hon', 20, 'にじゅっぽん'],
  ['hon', 100, 'ひゃっぽん'], ['hon', 300, 'さんびゃっぽん'], ['hon', 1000, 'せんぼん'], ['hon', 8000, 'はっせんぼん'],
  ['hon', 10000, 'いちまんぼん'], ['nin', 1, 'ひとり'], ['nin', 11, 'じゅういちにん'], ['nin', 12, 'じゅうににん'],
  ['nichi', 11, 'じゅういちにち'], ['nichi', 14, 'じゅうよっか'], ['nichi', 20, 'はつか'], ['nichi', 24, 'にじゅうよっか'],
  ['nichi', 30, 'さんじゅうにち'], ['sai', 20, 'はたち'], ['sai', 25, 'にじゅうごさい'], ['en', 1980, 'せんきゅうひゃくはちじゅうえん'],
  ['fun', 30, 'さんじゅっぷん'], ['nen', 2026, 'にせんにじゅうろくねん'], ['hai', 100, 'ひゃっぱい']]) {
  assert.equal(lookup.counterReading(C(id), n), reading, id + ' ' + n);
}
assert.equal(lookup.counterReading(C('tsu'), 11), null, 'つ counts to ten');
// In a sentence a number and its counter are one part, linked to the counter, with its reading.
const withCounters = Object.assign({}, sources, { counters: context.COUNTERS_DATA.counters });
const counted = text => Array.from(lookup.segment(text, withCounters), t =>
  t.kind === 'counter' ? '#' + t.text + ':' + t.reading + ':' + t.item.kanji + (t.matches.length ? '=' + t.matches[0].item.word : '') :
    t.kind === 'number' ? '%' + t.text + ':' + t.reading : t.kind === 'vocab' ? t.text + '=' + t.matches[0].item.word :
      t.kind === 'grammar' ? '[' + t.text + ']' : '"' + t.text + '"');
assert.deepEqual(counted('ペンを三本買った'), ['ペン=ペン', '[を]', '#三本:さんぼん:本', '買った=買う']);
assert.deepEqual(counted('五百円です'), ['#五百円:ごひゃくえん:円', '[です]']);
// Digits too, and a card spelled in kanji numerals is offered: 1日 is 一日.
assert.deepEqual(counted('3人'), ['#3人:さんにん:人']);
assert.deepEqual(counted('1日'), ['#1日:ついたち:日=一日']);
assert.deepEqual(counted('九時半に'), ['#九時半:くじはん:時', '[に]']);
assert.deepEqual(counted('3か月'), ['#3か月:さんかげつ:ヶ月']);
assert.deepEqual(counted('第三課'), ['#第三課:だいさんか:課']);
assert.deepEqual(counted('何人いますか'), ['#何人:なんにん:人=何人', 'います=いる', '[か]']);
assert.deepEqual(counted('三百'), ['%三百:さんびゃく']);
// A word of the same spelling is offered too, first: 十分 "enough" or ten minutes.
assert.deepEqual(counted('十分待った'), ['#十分:じゅっぷん:分=十分', '待った=待つ']);
// Words that contain numerals stay words.
assert.deepEqual(counted('八百屋'), ['八百屋=八百屋']);
assert.deepEqual(counted('万一の場合'), ['万一=万一', '[の]', '場合=場合']);
assert.deepEqual(counted('同一人物'), ['同一=同一', '人物=人物']);

// A whole passage: at most MAX_TEXT characters, fast enough to run on every keystroke.
const passage = '共同作業室の利用案内。一般会員は月額四千円で平日の九時から十八時まで利用できます。'.repeat(10);
const started = process.hrtime.bigint();
const tokens = lookup.segment(passage, sources);
const ms = Number(process.hrtime.bigint() - started) / 1e6;
assert.equal(tokens.map(t => t.text).join(''), passage.slice(0, lookup.MAX_TEXT), 'Tokens cover the text exactly');
assert(ms < 1500, 'Splitting ' + lookup.MAX_TEXT + ' characters took ' + ms.toFixed(0) + ' ms');

console.log('Lookup test passed: ' + found + '/' + forms + ' conjugated forms, sentences, guards, ' +
  lookup.MAX_TEXT + ' characters in ' + ms.toFixed(0) + ' ms.');
