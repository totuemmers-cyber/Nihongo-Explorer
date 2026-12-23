// =============================================================
// === GRAMMAR LESSONS MODULE (N5–N1) ===
// =============================================================
(function () {
  'use strict';

  // Interface strings (i18n.js); the audits run this file without the page.
  var tr = window.tr || function (text, vars) {
    return vars ? String(text).replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? String(vars[k]) : m; }) : text;
  };

  var LESSONS = [
    // ===================== LEKTION 1 =====================
    {
      id: 'lesson-1',
      number: 1,
      title: 'は vs が',
      subtitle: 'Das ewige Rätsel',
      level: 'N5',
      intro: 'Die beiden wichtigsten Partikel im Japanischen — und ja, der Unterschied ist anfangs verwirrend. Selbst Fortgeschrittene stolpern gelegentlich noch darüber. Aber keine Sorge: mit ein paar Grundideen wird das Ganze überraschend logisch. Das Geheimnis liegt darin, は und が nicht als Gegenspieler zu sehen, sondern als zwei Werkzeuge mit unterschiedlichen Aufgaben. Beide können im selben Satz auftauchen, und genau dann zeigt sich ihre wahre Natur am besten.',
      sections: [
        {
          heading: 'は — „Was mich betrifft..."',
          text: 'は (gesprochen „wa") ist der <strong>Themenmarkierer</strong>. Es sagt nicht, wer etwas tut — es sagt, <em>worüber wir gerade reden</em>. Stell dir vor, du hebst ein Schild hoch: „Achtung, jetzt reden wir über X!" Das Thema ist das, was beide Gesprächspartner schon kennen oder was gerade im Raum steht. Es ist der Rahmen, in dem der Rest des Satzes stattfindet. Im Deutschen gibt es dafür kein direktes Äquivalent — am nächsten kommt „Was X betrifft..." oder „Apropos X...".',
          examples: [
            { jp: '私は学生です。', romaji: 'Watashi wa gakusei desu.', de: 'Ich bin Student. (Wörtlich: Was mich betrifft — Student.)' },
            { jp: '東京は大きいです。', romaji: 'Tōkyō wa ōkii desu.', de: 'Tokyo ist groß. (Was Tokyo betrifft — groß.)' },
            { jp: '今日は暑いですね。', romaji: 'Kyō wa atsui desu ne.', de: 'Heute ist es heiß, oder? (Was heute betrifft...)' },
          ]
        },
        {
          heading: 'が — Das Spotlight',
          text: 'が ist der <strong>Subjektmarkierer</strong>. Es zeigt auf jemanden oder etwas und sagt: „Genau DAS ist es!" が kommt immer dann ins Spiel, wenn eine <strong>neue Information</strong> geliefert wird — eine Identität enthüllt, eine Überraschung ausgedrückt oder eine Existenz festgestellt wird. Während は den Hintergrund aufspannt, beleuchtet が den Vordergrund. Wenn jemand fragt „Wer hat das gemacht?", dann ist die Antwort ein が-Satz, weil die Identität neu ist.',
          examples: [
            { jp: '誰が来ましたか。', romaji: 'Dare ga kimashita ka.', de: 'Wer ist gekommen? (Wir suchen die Identität.)' },
            { jp: '田中さんが来ました。', romaji: 'Tanaka-san ga kimashita.', de: 'Tanaka ist gekommen! (Neue Info: Es ist Tanaka!)' },
            { jp: '雨が降っています。', romaji: 'Ame ga futte imasu.', de: 'Es regnet. (Der Regen fällt — Naturereignis.)' },
          ]
        },
        {
          heading: 'Zusammen in einem Satz',
          text: 'Oft erscheinen は und が im selben Satz — und genau hier zeigt sich der Unterschied am klarsten. Das Thema (は) setzt den äußeren Rahmen: „Worüber reden wir?" Das Subjekt (が) zeigt innerhalb dieses Rahmens auf etwas Bestimmtes. Ein gutes Bild: は ist die Bühne, が ist der Scheinwerfer auf dem Hauptdarsteller.',
          examples: [
            { jp: '私は猫が好きです。', romaji: 'Watashi wa neko ga suki desu.', de: 'Ich mag Katzen. (Was mich betrifft: Katzen sind das, was mir gefällt.)' },
            { jp: '日本は食べ物がおいしいです。', romaji: 'Nihon wa tabemono ga oishii desu.', de: 'In Japan ist das Essen lecker. (Was Japan betrifft: Essen = lecker.)' },
            { jp: '私は頭が痛いです。', romaji: 'Watashi wa atama ga itai desu.', de: 'Mir tut der Kopf weh. (Was mich betrifft: der Kopf = schmerzt.)' },
          ]
        },
        {
          heading: 'は für Kontrast',
          text: 'Eine wichtige Zusatzfunktion von は: Es kann <strong>Kontraste</strong> ausdrücken. Wenn du は an zwei Dinge hängst, sagt das implizit: „Dieses hier schon, aber jenes hier nicht." Das funktioniert sogar innerhalb eines einzigen Satzes. Dieses Kontrast-は ist extrem häufig und wird gerne übersehen.',
          examples: [
            { jp: 'コーヒーは飲みますが、お茶は飲みません。', romaji: 'Kōhī wa nomimasu ga, ocha wa nomimasen.', de: 'Kaffee trinke ich, aber Tee trinke ich nicht.' },
            { jp: '肉は食べますが、魚は食べません。', romaji: 'Niku wa tabemasu ga, sakana wa tabemasen.', de: 'Fleisch esse ich, aber Fisch esse ich nicht.' },
            { jp: '漢字は読めますが、書けません。', romaji: 'Kanji wa yomemasu ga, kakemasen.', de: 'Kanji lesen kann ich, aber schreiben kann ich nicht.' }
          ]
        },
        {
          heading: 'Faustregeln',
          text: 'Hier die wichtigsten Orientierungshilfen auf einen Blick. Diese Regeln decken geschätzt 90% aller Fälle ab:<ul class="lesson-rules"><li><strong>Neue Information?</strong> → が (Antwort auf „Wer? Was?")</li><li><strong>Bekanntes Thema?</strong> → は (Worüber reden wir?)</li><li><strong>Kontrast?</strong> → は (Kaffee mag ich, aber Tee mag ich NICHT)</li><li><strong>Existenz / Naturphänomene?</strong> → が (Es gibt... / Es regnet...)</li><li><strong>Gefühle & Können?</strong> → が für das Objekt (猫<strong>が</strong>好き, 日本語<strong>が</strong>わかる)</li><li><strong>In Nebensätzen?</strong> → が (は ist dort fast nie erlaubt)</li></ul>',
          examples: [
            { jp: 'A: 誰が窓を開けましたか。', romaji: 'Dare ga mado o akemashita ka.', de: 'Wer hat das Fenster geöffnet? (Identität gesucht → が)' },
            { jp: 'B: 田中さんが開けました。', romaji: 'Tanaka-san ga akemashita.', de: 'Tanaka hat es geöffnet. (Neue Info → が)' }
          ],
          tip: 'Im Zweifel: Wenn du auf die Frage „Wer/Was genau?" antwortest, nimm が. Wenn du über etwas redest, das beiden Seiten schon klar ist, nimm は. Und mach dir keinen zu großen Kopf — selbst wenn du mal daneben liegst, wirst du trotzdem verstanden!'
        }
      ]
    },

    // ===================== LEKTION 2 =====================
    {
      id: 'lesson-2',
      number: 2,
      title: 'を, に, で',
      subtitle: 'Die drei Musketiere der Partikel',
      level: 'N5',
      intro: 'Drei kleine Partikel, die in fast jedem japanischen Satz auftauchen. Zusammen mit は und が bilden sie das Grundgerüst der japanischen Satzstruktur. Jeder der drei hat seine eigene Aufgabe — und wenn du die einmal kapiert hast, fallen dir Sätze fast von alleine zusammen. Der Schlüssel liegt darin, sich nicht zu fragen „Was heißt das auf Deutsch?", sondern „Welche Rolle spielt das Wort im Satz?".',
      sections: [
        {
          heading: 'を — Was du tust (das direkte Objekt)',
          text: 'を (gesprochen „o") markiert das <strong>direkte Objekt</strong> — also die Sache, die von der Handlung betroffen ist. Du isst <em>etwas</em>, du liest <em>etwas</em>, du kaufst <em>etwas</em>. Im Deutschen erkennt man das direkte Objekt am Akkusativ (wen oder was?). Im Japanischen übernimmt を diese Aufgabe — zuverlässig und ohne Ausnahmen. Jedes transitive Verb braucht ein を-Objekt.',
          examples: [
            { jp: '本を読みます。', romaji: 'Hon o yomimasu.', de: 'Ich lese ein Buch.' },
            { jp: '水を飲みました。', romaji: 'Mizu o nomimashita.', de: 'Ich habe Wasser getrunken.' },
            { jp: '映画を見ましょう。', romaji: 'Eiga o mimashō.', de: 'Lass uns einen Film schauen!' },
          ],
          tip: 'を markiert auch Orte, die man <strong>durchquert oder verlässt</strong>. Das ist eine Sonderbedeutung, die oft überrascht: 公園を歩く (durch den Park gehen), 家を出る (das Haus verlassen), 橋を渡る (eine Brücke überqueren). Hier ist der Ort quasi das „Objekt" der Bewegung.'
        },
        {
          heading: 'に — Wo etwas IST, wohin du GEHST',
          text: 'に ist der Partikel für <strong>Ziel, Ort, Zeitpunkt und Empfänger</strong>. Er beantwortet die Fragen „Wohin?", „Wo?" (bei Existenz), „Wann?" (bei konkreten Zeitpunkten) und „Wem?". Von allen Partikeln ist に wahrscheinlich der vielseitigste — er taucht in den unterschiedlichsten Kontexten auf, hat aber immer mit einer Art „Zielpunkt" zu tun.',
          examples: [
            { jp: '学校に行きます。', romaji: 'Gakkō ni ikimasu.', de: 'Ich gehe zur Schule. (Ziel einer Bewegung)' },
            { jp: '東京に住んでいます。', romaji: 'Tōkyō ni sunde imasu.', de: 'Ich wohne in Tokyo. (Ort des Wohnens/Existierens)' },
            { jp: '七時に起きます。', romaji: 'Shichi-ji ni okimasu.', de: 'Ich stehe um sieben Uhr auf. (Konkreter Zeitpunkt)' },
          ],
          tip: 'Zeitangaben mit に: Konkrete Zeitpunkte (Uhrzeiten, Wochentage, Daten) brauchen に. Relative Zeitangaben wie 今日, 明日, 来週 brauchen KEIN に, weil sie schon eine zeitliche Beziehung zum „Jetzt" ausdrücken.'
        },
        {
          heading: 'で — Wo du etwas TUST, womit du es tust',
          text: 'で markiert den <strong>Ort einer aktiven Handlung</strong>, das <strong>Mittel oder Werkzeug</strong>, die <strong>Ursache</strong> und manchmal den <strong>Rahmen</strong> (z.B. „zu zweit", „insgesamt"). Der entscheidende Unterschied zu に: Bei で passiert aktiv etwas. Es ist die Bühne, auf der eine Handlung stattfindet — nicht der ruhige Punkt, an dem etwas existiert.',
          examples: [
            { jp: '図書館で勉強します。', romaji: 'Toshokan de benkyō shimasu.', de: 'Ich lerne in der Bibliothek. (Ort der Handlung)' },
            { jp: '箸で食べます。', romaji: 'Hashi de tabemasu.', de: 'Ich esse mit Stäbchen. (Werkzeug)' },
            { jp: '日本語で話してください。', romaji: 'Nihongo de hanashite kudasai.', de: 'Bitte sprich auf Japanisch. (Mittel/Sprache)' },
          ],
          tip: 'で kann auch <strong>Ursache</strong> und <strong>Umfang</strong> ausdrücken: 病気で休む (wegen Krankheit fehlen), 三人で食べた (zu dritt gegessen). Diese Bedeutungen leiten sich alle vom Grundgedanken ab: で beschreibt die Umstände, unter denen etwas geschieht.'
        },
        {
          heading: 'に vs で — Der Klassiker',
          text: 'Der Unterschied zwischen に und で ist einer der häufigsten Stolpersteine für Lernende. Die Faustregel: <strong>に = Existenz / Zustand / Zielpunkt</strong> (etwas IST dort oder etwas bewegt sich DORTHIN), <strong>で = Aktion / Mittel</strong> (etwas PASSIERT dort oder wird damit gemacht). Bei Ortsangaben hilft die Frage: Passiert dort aktiv etwas? → で. Ist dort einfach nur etwas (vorhanden, wohnhaft, befestigt)? → に.',
          examples: [
            { jp: '公園に猫がいます。', romaji: 'Kōen ni neko ga imasu.', de: 'Im Park ist eine Katze. (に = sie existiert dort, ruhig)' },
            { jp: '公園で遊びます。', romaji: 'Kōen de asobimasu.', de: 'Ich spiele im Park. (で = ich tue aktiv etwas dort)' },
            { jp: '駅に着きました。', romaji: 'Eki ni tsukimashita.', de: 'Ich bin am Bahnhof angekommen. (に = Zielpunkt)' },
          ],
          tip: 'Eselsbrücke: に ist wie eine Stecknadel auf der Karte — ein fester Punkt, an dem etwas existiert oder ankommt. で ist wie eine Bühne — ein Ort, an dem etwas aufgeführt wird. Wenn du dir das merkst, liegst du fast immer richtig.'
        }
      ]
    },

    // ===================== LEKTION 3 =====================
    {
      id: 'lesson-3',
      number: 3,
      title: 'です & ます',
      subtitle: 'Höflich von Anfang an',
      level: 'N5',
      intro: 'Japanisch hat eingebaute Höflichkeitsstufen — und die gute Nachricht ist: Die Grundform ist gar nicht schwer. Mit です und ます bist du in den allermeisten Situationen bestens aufgestellt. Ob im Geschäft, am Bahnhof, beim Arzt oder mit neuen Bekanntschaften: Die sogenannte „teineigo" (丁寧語, höfliche Sprache) ist der Standard, den jeder Japanisch-Lernende als Erstes meistern sollte. Alles andere baut darauf auf.',
      sections: [
        {
          heading: 'です — Das höfliche „ist"',
          text: 'です (desu) steht am Satzende nach <strong>Nomen und な-Adjektiven</strong>. Es macht den Satz höflich und bedeutet so viel wie „ist/bin/sind". In der Umgangssprache wird stattdessen だ (da) benutzt — aber als Lernender fährst du mit です immer sicher. Es ist quasi die Krawatte des japanischen Satzes: Man kann sie weglassen, wenn die Situation locker ist, aber mit ihr ist man immer angemessen gekleidet.',
          examples: [
            { jp: '学生です。', romaji: 'Gakusei desu.', de: 'Ich bin Student.' },
            { jp: 'これは本です。', romaji: 'Kore wa hon desu.', de: 'Das ist ein Buch.' },
            { jp: '静かです。', romaji: 'Shizuka desu.', de: 'Es ist ruhig. (な-Adjektiv + です)' },
          ],
          tip: 'Bei い-Adjektiven ist です optional und rein höflich — es verändert die Grammatik nicht. 大きいです = 大きい + Höflichkeit. Man sagt NICHT 大きいだ — das wäre doppelt gemoppelt und falsch.'
        },
        {
          heading: 'ます — Das höfliche Verb-Ende',
          text: 'ます (masu) wird an den <strong>Verbstamm</strong> (auch „ます-Stamm" genannt) angehängt und macht jedes Verb höflich. Fast alle Lehrwerke starten mit der ます-Form, weil man damit überall bestehen kann. Den Verbstamm zu finden ist einfach: Bei る-Verben lässt du る weg (食べる → 食べ), bei う-Verben wechselst du die Endung in die い-Reihe (行く → 行き, 話す → 話し, 飲む → 飲み).',
          examples: [
            { jp: '食べます。', romaji: 'Tabemasu.', de: 'Ich esse.' },
            { jp: '日本語を勉強します。', romaji: 'Nihongo o benkyō shimasu.', de: 'Ich lerne Japanisch.' },
            { jp: '毎日走ります。', romaji: 'Mainichi hashirimasu.', de: 'Ich laufe jeden Tag.' },
          ],
          tip: 'Die zwei wichtigsten unregelmäßigen Verben in der ます-Form: する → します und くる (来る) → きます. Alle する-Verben folgen dem gleichen Muster: 勉強する → 勉強します, 運動する → 運動します.'
        },
        {
          heading: 'Die vier Grundformen',
          text: 'Die ます-Form lässt sich einfach in vier Zeiten verwandeln. Das System ist erfreulich regelmäßig — keine Ausnahmen, keine unregelmäßigen Formen. Sobald du den Verbstamm hast, funktioniert alles wie ein Baukasten:',
          examples: [
            { jp: '食べます', romaji: 'tabemasu', de: 'esse / werde essen (Gegenwart/Zukunft, höflich)' },
            { jp: '食べません', romaji: 'tabemasen', de: 'esse nicht (Verneinung, höflich)' },
            { jp: '食べました', romaji: 'tabemashita', de: 'habe gegessen (Vergangenheit, höflich)' },
            { jp: '昨日は食べませんでした。', romaji: 'Kinō wa tabemasen deshita.', de: 'Gestern habe ich nicht gegessen. (Vergangenheit + Verneinung)' },
          ],
          tip: 'Beachte: Japanisch unterscheidet grammatisch nicht zwischen Gegenwart und Zukunft. 食べます heißt sowohl „ich esse" als auch „ich werde essen" — der Kontext klärt den Rest.'
        },
        {
          heading: 'です in allen Zeiten',
          text: 'Genau wie ます hat auch です seine vier Formen. Sie funktionieren nach demselben Muster und gelten für Nomen und な-Adjektive gleichermaßen:',
          examples: [
            { jp: '学生です', romaji: 'gakusei desu', de: 'ist Student (Gegenwart, höflich)' },
            { jp: '学生じゃありません', romaji: 'gakusei ja arimasen', de: 'ist nicht Student (Verneinung, höflich)' },
            { jp: '学生でした', romaji: 'gakusei deshita', de: 'war Student (Vergangenheit, höflich)' },
            { jp: '学生じゃありませんでした。', romaji: 'Gakusei ja arimasen deshita.', de: 'Ich war kein Student. (Vergangenheit + Verneinung)' },
          ]
        },
        {
          heading: 'Wann duzt Japan?',
          text: 'Die sogenannte <strong>Kurzform</strong> (auch „Plain Form" oder „Dictionary Form") benutzt man unter engen Freunden, in der Familie, in Tagebüchern und — ganz wichtig — in Nebensätzen. Die Kurzform ist also keineswegs unhöflich, sie ist einfach intim. Aber als Anfänger: Die ます/です-Form ist dein sicherer Hafen. Damit machst du nirgendwo etwas falsch. Lieber zu höflich als zu lässig — Japaner schätzen das.',
          examples: [
            { jp: '食べる → 食べます', romaji: 'taberu → tabemasu', de: 'essen (casual → höflich)' },
            { jp: '高い → 高いです', romaji: 'takai → takai desu', de: 'teuer (casual → höflich)' },
            { jp: '学生だ → 学生です', romaji: 'gakusei da → gakusei desu', de: 'Student (casual → höflich)' },
          ],
          tip: 'Merke: Die Kurzform brauchst du trotzdem — sie kommt in Nebensätzen (と思う, から, のに...), Zitaten und Konditionalen ständig vor. Du lernst sie also sowieso bald, auch wenn du im Hauptsatz bei ます/です bleibst!'
        }
      ]
    },

    // ===================== LEKTION 4 =====================
    {
      id: 'lesson-4',
      number: 4,
      title: 'い-Adjektive & な-Adjektive',
      subtitle: 'Zwei Familien, zwei Regeln',
      level: 'N5',
      intro: 'Japanische Adjektive kommen in zwei Sorten, und das ist eine der ersten Weggabelungen, an die man als Lernender kommt. Die gute Nachricht: Man kann sie meistens an der Endung erkennen. Die schlechte Nachricht: Es gibt ein paar hinterhältige Ausnahmen. Aber die sind überschaubar — versprochen. Wer die Grundregeln einmal verstanden hat, kann Dinge beschreiben, vergleichen und über die Vergangenheit reden, ohne ins Schwitzen zu kommen.',
      sections: [
        {
          heading: 'い-Adjektive — Die Wandelbaren',
          text: 'い-Adjektive enden auf い und <strong>konjugieren wie Verben</strong>. Das い am Ende ist keine Dekoration — es ist der Teil, der sich verändert, je nachdem ob du Gegenwart, Vergangenheit, Verneinung oder Adverb brauchst. Man kann sich い-Adjektive als „eigenständige Wörter" vorstellen, die alles Nötige direkt in sich tragen, ohne Hilfe von です oder だ zu brauchen (auch wenn です gerne zur Höflichkeit dazukommt).',
          examples: [
            { jp: '大きい', romaji: 'ōkii', de: 'groß' },
            { jp: '高い → 高くない', romaji: 'takai → takakunai', de: 'teuer → nicht teuer (い → くない)' },
            { jp: '高い → 高かった', romaji: 'takai → takakatta', de: 'teuer → war teuer (い → かった)' },
            { jp: '昨日は暑くなかった。', romaji: 'Kinō wa atsukunakatta.', de: 'Gestern war es nicht heiß. (い → くなかった)' },
          ],
          tip: 'Die Adverbform (い → く) ist super nützlich: 早く起きる (früh aufstehen), 大きくなる (groß werden), 安く買う (günstig kaufen). Sie verwandelt das Adjektiv in ein „wie"-Wort.'
        },
        {
          heading: 'な-Adjektive — Die Nomen-artigen',
          text: 'な-Adjektive verhalten sich eher wie <strong>Nomen</strong>. Sie brauchen immer einen „Kleber", um sich mit dem Rest des Satzes zu verbinden: な vor Nomen, だ/です am Satzende, で als Adverb. Man kann sie sich als beschreibende Nomen vorstellen — sie existieren nicht „aus sich selbst heraus" wie い-Adjektive, sondern brauchen immer eine grammatische Brücke.',
          examples: [
            { jp: '静かな町', romaji: 'shizuka na machi', de: 'eine ruhige Stadt (な vor Nomen)' },
            { jp: '静かです → 静かじゃないです', romaji: 'shizuka desu → shizuka ja nai desu', de: 'ruhig → nicht ruhig' },
            { jp: '静かでした → 静かじゃなかったです', romaji: 'shizuka deshita → shizuka ja nakatta desu', de: 'war ruhig → war nicht ruhig' },
          ],
          tip: 'Die tückischsten な-Adjektive, die wie い-Adjektive aussehen: きれい(な) = schön, 有名(な) = berühmt, 嫌い(な) = verhasst. Sie enden auf い, konjugieren aber NICHT wie い-Adjektive. きれくない ist falsch — きれいじゃない ist richtig!'
        },
        {
          heading: 'Vor Nomen: Der Unterschied',
          text: 'Vor einem Nomen zeigt sich der Unterschied am deutlichsten. い-Adjektive stehen einfach direkt davor — das い bleibt stehen und es wird nichts dazwischengeschoben. な-Adjektive brauchen das な als Bindeglied, um das Nomen zu modifizieren. Dieses Muster ist absolut verlässlich und einer der einfachsten Tests, um den Adjektiv-Typ zu bestimmen.',
          examples: [
            { jp: '大きい家', romaji: 'ōkii ie', de: 'großes Haus (い bleibt einfach stehen)' },
            { jp: 'きれいな花', romaji: 'kirei na hana', de: 'schöne Blume (な verbindet)' },
            { jp: '新しい車', romaji: 'atarashii kuruma', de: 'neues Auto (い-Adjektiv)' },
          ]
        },
        {
          heading: 'Adjektive verbinden',
          text: 'Wenn du mehrere Adjektive aneinanderreihen willst (wie „groß und schön"), brauchst du die <strong>て-Form der Adjektive</strong>. Bei い-Adjektiven wird い zu くて, bei な-Adjektiven wird な zu で. Das letzte Adjektiv in der Kette bleibt in seiner normalen Form.',
          examples: [
            { jp: '大きくて新しい家', romaji: 'ōkikute atarashii ie', de: 'ein großes und neues Haus (い → くて)' },
            { jp: '静かできれいな町', romaji: 'shizuka de kirei na machi', de: 'eine ruhige und schöne Stadt (な → で)' },
            { jp: 'この料理は安くておいしいです。', romaji: 'Kono ryōri wa yasukute oishii desu.', de: 'Dieses Gericht ist günstig und lecker.' },
          ]
        },
        {
          heading: 'Die berühmten Fallen',
          text: 'Einige Wörter sehen aus wie い-Adjektive, sind aber な-Adjektive. Sie enden zwar auf い, aber das い gehört zum Wortstamm — es ist kein konjugierbares い. Diese Wörter muss man leider auswendig lernen. Die häufigsten Kandidaten sind:',
          examples: [
            { jp: 'きれい（な）', romaji: 'kirei (na)', de: 'schön / sauber — NICHT きれくない!' },
            { jp: '有名（な）', romaji: 'yūmei (na)', de: 'berühmt — sieht aus wie い, ist aber な' },
            { jp: '嫌い（な）', romaji: 'kirai (na)', de: 'verhasst — auch ein な-Adjektiv!' },
          ],
          tip: 'Faustregel für Fallen: Wenn das い Teil eines längeren Wortblocks ist (z.B. きれい = きれ+い, aber das い ist kein eigenständiges Suffix), ist es wahrscheinlich ein な-Adjektiv. Echte い-Adjektive haben ein い, das man „anfassen und verändern" kann. Im Zweifel: nachschlagen!'
        }
      ]
    },

    // ===================== LEKTION 5 =====================
    {
      id: 'lesson-5',
      number: 5,
      title: 'Die て-Form',
      subtitle: 'Das Schweizer Taschenmesser',
      level: 'N5',
      intro: 'Wenn es eine einzige Verbform gibt, die du unbedingt beherrschen solltest, dann ist es die て-Form. Sie ist der Grundbaustein für dutzende weiterführende Konstruktionen: Bitten, laufende Handlungen, Erlaubnis, Verbote, Aufzählungen, Ursachen und noch vieles mehr. Die Bildung ist anfangs etwas hakelig, weil sie bei う-Verben einem Lautmuster folgt — aber einmal drin, sitzt sie. Und dann öffnet sie dir Tür um Tür zu neuen Ausdrucksmöglichkeiten.',
      sections: [
        {
          heading: 'Bildung: る-Verben (Vokalstamm)',
          text: 'Bei <strong>る-Verben</strong> (ichidan / Gruppe 2) ist es denkbar simpel: る abschneiden, て dranhängen. Diese Verben enden immer auf -iru oder -eru (aber Achtung: nicht alles, was auf -iru/-eru endet, ist ein る-Verb — manche sind う-Verben in Verkleidung, z.B. 帰る, 走る, 切る). Im Zweifelsfall hilft ein Wörterbuch.',
          examples: [
            { jp: '食べる → 食べて', romaji: 'taberu → tabete', de: 'essen' },
            { jp: '見る → 見て', romaji: 'miru → mite', de: 'sehen' },
            { jp: '起きる → 起きて', romaji: 'okiru → okite', de: 'aufstehen' },
          ]
        },
        {
          heading: 'Bildung: う-Verben (Konsonantenstamm)',
          text: 'Bei <strong>う-Verben</strong> (godan / Gruppe 1) ändert sich die Endung nach einem Lautmuster. Es gibt fünf Gruppen, die man sich am besten als Eselsbrücken merkt. Das Muster basiert darauf, welcher Konsonant vor dem う steht — und das bestimmt, ob der て-Laut zu って, んで, いて oder して wird.',
          examples: [
            { jp: 'う・つ・る → って', romaji: '(u/tsu/ru → tte)', de: '買う→買って, 待つ→待って, 帰る→帰って' },
            { jp: 'む・ぶ・ぬ → んで', romaji: '(mu/bu/nu → nde)', de: '飲む→飲んで, 遊ぶ→遊んで, 死ぬ→死んで' },
            { jp: 'く → いて', romaji: '(ku → ite)', de: '書く→書いて, 聞く→聞いて' },
            { jp: 'ぐ → いで', romaji: '(gu → ide)', de: '泳ぐ→泳いで, 急ぐ→急いで' },
            { jp: 'す → して', romaji: '(su → shite)', de: '話す→話して, 消す→消して' },
          ],
          tip: 'Ausnahme: 行く (iku) wird zu 行って (itte), nicht 行いて. Das ist die einzige Ausnahme in dieser Kategorie — und sie kommt so oft vor, dass man sie automatisch lernt.'
        },
        {
          heading: 'Unregelmäßige Verben',
          text: 'Japanisch hat nur <strong>zwei wirklich unregelmäßige Verben</strong> — する (machen) und 来る (kommen). Deren て-Form muss man einfach auswendig lernen, aber das sind nur zwei Wörter:',
          examples: [
            { jp: 'する → して', romaji: 'suru → shite', de: 'machen' },
            { jp: '来る → 来て（きて）', romaji: 'kuru → kite', de: 'kommen' },
            { jp: '勉強する → 勉強して', romaji: 'benkyō suru → benkyō shite', de: 'lernen (する-Verb → して)' },
          ]
        },
        {
          heading: 'Was man alles damit machen kann',
          text: 'Hier wird es richtig spannend — die て-Form ist das Fundament für eine ganze Reihe wichtiger Konstruktionen. Deswegen heißt sie „Schweizer Taschenmesser": Ein Werkzeug, viele Funktionen. Hier die wichtigsten Verwendungen, die dir auf N5-Niveau schon begegnen werden:',
          examples: [
            { jp: '窓を開けてください。', romaji: 'Mado o akete kudasai.', de: 'Bitte öffne das Fenster. (Bitte: て + ください)' },
            { jp: '今、食べています。', romaji: 'Ima, tabete imasu.', de: 'Ich esse gerade. (Verlaufsform: て + いる)' },
            { jp: '写真を撮ってもいいですか。', romaji: 'Shashin o totte mo ii desu ka.', de: 'Darf ich ein Foto machen? (Erlaubnis: て + もいい)' },
          ]
        },
        {
          heading: 'Weitere て-Konstruktionen',
          text: 'Über die Grundverwendungen hinaus gibt es noch weitere wichtige Muster, die auf der て-Form aufbauen. Diese wirst du im Laufe von N5 und N4 alle kennenlernen:',
          examples: [
            { jp: '傘を持っていきます。', romaji: 'Kasa o motte ikimasu.', de: 'Ich nehme einen Schirm mit. (て + いく = und dann losgehen)' },
            { jp: '友達が手伝ってくれました。', romaji: 'Tomodachi ga tetsudatte kuremashita.', de: 'Mein Freund hat mir geholfen. (て + くれる = als Gefallen für mich)' },
            { jp: '食べてみたい。', romaji: 'Tabete mitai.', de: 'Ich möchte es mal probieren. (て + みる = ausprobieren)' },
          ],
          tip: 'Die て-Form ist wie das Alphabet: Sie ist an sich keine Aussage, aber ohne sie kannst du fast nichts schreiben. Investiere die Zeit, die Bildungsregeln zu verinnerlichen — es zahlt sich hundertfach aus.'
        }
      ]
    },

    // ===================== LEKTION 6 =====================
    {
      id: 'lesson-6',
      number: 6,
      title: 'Vergangenheit mit た',
      subtitle: 'Was gestern war',
      level: 'N5',
      intro: 'Die Vergangenheit im Japanischen ist erstaunlich unkompliziert — vor allem, wenn du die て-Form aus [[lesson:lesson-5]] schon kennst. Denn die た-Form folgt exakt dem gleichen Lautmuster. Einfach て durch た ersetzen (und で durch だ), fertig. Das bedeutet: Wer die て-Form kann, bekommt die Vergangenheit quasi geschenkt. Und das Beste: Japanisch unterscheidet nicht zwischen Präteritum und Perfekt — た deckt beides ab.',
      sections: [
        {
          heading: 'た-Form = て-Form, nur mit た',
          text: 'Die Bildung der た-Form folgt <strong>denselben Regeln</strong> wie die て-Form. Du tauschst einfach て gegen た und で gegen だ. Alle Gruppen (る-Verben, う-Verben, unregelmäßige) funktionieren identisch. Wenn du also die て-Form schon beherrschst, bist du hier sofort zuhause:',
          examples: [
            { jp: '食べて → 食べた', romaji: 'tabete → tabeta', de: 'gegessen (る-Verb)' },
            { jp: '買って → 買った', romaji: 'katte → katta', de: 'gekauft (う→って→った)' },
            { jp: '飲んで → 飲んだ', romaji: 'nonde → nonda', de: 'getrunken (む→んで→んだ)' },
          ]
        },
        {
          heading: 'Höfliche Vergangenheit: ました / ませんでした',
          text: 'In der höflichen Sprache ist die Vergangenheit noch einfacher — du brauchst die た-Form hier gar nicht. Du nimmst einfach die ます-Form und wandelst sie um. Das funktioniert bei allen Verben gleich, ohne Ausnahme. Es gibt nur zwei Formen, die du brauchst:',
          examples: [
            { jp: '食べます → 食べました', romaji: 'tabemasu → tabemashita', de: 'habe gegessen (höflich)' },
            { jp: '行きます → 行きました', romaji: 'ikimasu → ikimashita', de: 'bin gegangen (höflich)' },
            { jp: '食べます → 食べませんでした', romaji: 'tabemasu → tabemasen deshita', de: 'habe nicht gegessen (höflich, verneint)' },
          ],
          tip: 'Die た-Form (Kurzform Vergangenheit) brauchst du trotzdem: in Nebensätzen, vor のに, から, と思う und vielen anderen Konstruktionen steht immer die Kurzform. Also: ました für den Hauptsatz, た für den Nebensatz.'
        },
        {
          heading: 'Adjektive in der Vergangenheit',
          text: 'Auch Adjektive können in die Vergangenheit gesetzt werden. Bei <strong>い-Adjektiven</strong> wird い zu かった (positiv) bzw. くなかった (negativ). Bei <strong>な-Adjektiven</strong> ändert sich das だ/です am Ende zu だった/でした. Das Adjektiv selbst bleibt unverändert.',
          examples: [
            { jp: '高い → 高かった', romaji: 'takai → takakatta', de: 'war teuer (い-Adj.: い → かった)' },
            { jp: '高い → 高くなかった', romaji: 'takai → takakunakatta', de: 'war nicht teuer (い → くなかった)' },
            { jp: 'おいしい → おいしかったです', romaji: 'oishii → oishikatta desu', de: 'war lecker (höflich)' },
          ]
        },
        {
          heading: 'Nomen in der Vergangenheit',
          text: 'Nomen mit です/だ folgen demselben Muster wie な-Adjektive. Das ist logisch, weil な-Adjektive sich ja sowieso wie Nomen verhalten. Die Formen sind also identisch:',
          examples: [
            { jp: '学生です → 学生でした', romaji: 'gakusei desu → gakusei deshita', de: 'war Student (höflich)' },
            { jp: '学生だ → 学生だった', romaji: 'gakusei da → gakusei datta', de: 'war Student (casual)' },
            { jp: '休みじゃなかったです。', romaji: 'Yasumi ja nakatta desu.', de: 'Es war kein freier Tag.' },
          ]
        },
        {
          heading: 'た-Form jenseits der Vergangenheit',
          text: 'Überraschenderweise wird die た-Form nicht nur für die Vergangenheit benutzt. Sie taucht auch in anderen Kontexten auf, die nichts mit „gestern" zu tun haben:',
          examples: [
            { jp: '雨が降ったら、行きません。', romaji: 'Ame ga futtara, ikimasen.', de: 'Wenn es regnet, gehe ich nicht. (た + ら = Konditional, Zukunft!)' },
            { jp: 'あ、あった！', romaji: 'A, atta!', de: 'Oh, da ist es! / Gefunden! (Entdeckung in der Gegenwart)' },
            { jp: '確か明日だったよね。', romaji: 'Tashika ashita datta yo ne.', de: 'Es war doch morgen, oder? (Rückversicherung über etwas Zukünftiges)' }
          ],
          tip: 'Wenn du die て-Form draufhast, ist die た-Form geschenkt — die Bildung ist identisch, nur der letzte Laut ändert sich. Und die た-Form ist genauso vielseitig wie die て-Form: Sie ist der Schlüssel zu Konditionalen (たら), Erfahrungen (たことがある) und vielem mehr.'
        }
      ]
    },

    // ===================== LEKTION 7 =====================
    {
      id: 'lesson-7',
      number: 7,
      title: 'Verneinung',
      subtitle: 'Nein sagen auf Japanisch',
      level: 'N5',
      intro: 'Im Japanischen verneint man am Satzende — und je nachdem, ob es ein Verb, ein Adjektiv oder ein Nomen ist, funktioniert es etwas anders. Was alle Verneinungen gemeinsam haben: Sie enden irgendwie auf ない (oder seine höfliche Version ません). Wenn du dieses Muster einmal erkennst, wird dir die Verneinung nie wieder Kopfschmerzen bereiten. Hier bekommst du den kompletten Überblick — casual und höflich, Gegenwart und Vergangenheit.',
      sections: [
        {
          heading: 'Verben verneinen',
          text: 'In der <strong>höflichen Form</strong> wird ます einfach zu ません — das gilt für alle Verben ohne Ausnahme. In der <strong>Kurzform</strong> (casual) wird die Endung zu ない, aber die Bildung hängt vom Verbtyp ab. Bei る-Verben: る → ない. Bei う-Verben: Die letzte Silbe wechselt in die あ-Reihe und dann kommt ない dran (z.B. 行く → 行かない, 飲む → 飲まない, 話す → 話さない).',
          examples: [
            { jp: '食べます → 食べません', romaji: 'tabemasu → tabemasen', de: 'esse nicht (höflich)' },
            { jp: '食べる → 食べない', romaji: 'taberu → tabenai', de: 'esse nicht (casual, る-Verb: る → ない)' },
            { jp: '行く → 行かない', romaji: 'iku → ikanai', de: 'gehe nicht (casual, く → かない)' },
            { jp: 'する → しない', romaji: 'suru → shinai', de: 'machen → nicht machen (unregelmäßig)' },
            { jp: 'ある → ない', romaji: 'aru → nai', de: 'es gibt → es gibt nicht (Sonderfall: NICHT あらない!)' },
          ],
          tip: 'Zwei Sonderfälle: ある (existieren) wird zu ない (nicht あらない!) — das ist die einzige Ausnahme bei う-Verben. Und する/来る: する → しない, 来る → 来ない (こない).'
        },
        {
          heading: 'い-Adjektive verneinen',
          text: 'Bei い-Adjektiven wird い durch <strong>くない</strong> ersetzt. Da ない selbst ein い-Adjektiv ist, kannst du es weiter konjugieren: くなかった (war nicht), くなくて (nicht und...). Das System ist erfreulich regelmäßig — mit einer berühmten Ausnahme.',
          examples: [
            { jp: '高い → 高くない', romaji: 'takai → takakunai', de: 'nicht teuer' },
            { jp: '暑い → 暑くないです', romaji: 'atsui → atsukunai desu', de: 'nicht heiß (höflich)' },
            { jp: 'おいしい → おいしくなかった', romaji: 'oishii → oishikunakatta', de: 'war nicht lecker (Vergangenheit)' },
          ],
          tip: 'Sonderfall: いい (gut) wird zu よくない, NICHT いくない! Das liegt daran, dass いい historisch von よい abstammt. Alle Konjugationen von いい basieren auf よ-: よくない, よかった, よくなかった.'
        },
        {
          heading: 'な-Adjektive & Nomen verneinen',
          text: 'な-Adjektive und Nomen werden <strong>identisch</strong> verneint — logisch, weil な-Adjektive sich ja wie Nomen verhalten. Die Verneinung läuft über じゃない (casual) bzw. じゃありません (höflich). Das じゃ ist eine Zusammenziehung von では, und in sehr formellen Kontexten hört man auch ではありません.',
          examples: [
            { jp: '静かだ → 静かじゃない', romaji: 'shizuka da → shizuka ja nai', de: 'nicht ruhig (casual)' },
            { jp: '静かです → 静かじゃありません', romaji: 'shizuka desu → shizuka ja arimasen', de: 'nicht ruhig (höflich)' },
            { jp: '学生です → 学生じゃありません', romaji: 'gakusei desu → gakusei ja arimasen', de: 'bin kein Student (höflich)' },
          ],
          tip: 'ではない ist die formellere/schriftliche Variante, じゃない die lässige/gesprochene — beide bedeuten dasselbe. In Aufsätzen und formellen Reden: ではありません. Im Gespräch mit Freunden: じゃない.'
        },
        {
          heading: 'Noch nicht: まだ～ていない',
          text: '„Noch nicht" wird mit まだ + て-Form + いない/いません ausgedrückt. Das ist eine Kombination aus dem Adverb まだ (noch) und der ている-Konstruktion (resultierender Zustand) in der Verneinung. Es drückt aus, dass eine erwartete Handlung bisher nicht stattgefunden hat.',
          examples: [
            { jp: 'まだ食べていません。', romaji: 'Mada tabete imasen.', de: 'Ich habe noch nicht gegessen. (höflich)' },
            { jp: 'まだ決めていない。', romaji: 'Mada kimete inai.', de: 'Ich habe mich noch nicht entschieden. (casual)' },
            { jp: '宿題はまだやっていません。', romaji: 'Shukudai wa mada yatte imasen.', de: 'Die Hausaufgaben habe ich noch nicht gemacht.' },
          ],
          tip: 'Verwechsle まだ～ていない (noch nicht getan) nicht mit もう～ない (nicht mehr). もう食べない = ich esse nicht mehr / ich werde nicht mehr essen. まだ食べていない = ich habe noch nicht gegessen.'
        },
        {
          heading: 'Verneinung als Vorschlag: ～ませんか',
          text: 'Eine elegante Verwendung der Verneinung: ～ませんか ist eine <strong>höfliche Einladung</strong>. Wörtlich fragst du „Tun Sie es etwa nicht?", aber gemeint ist „Wollen wir nicht...?" oder „Möchten Sie nicht...?". Es klingt einladender und höflicher als die direkte Frage.',
          examples: [
            { jp: '一緒に食べませんか。', romaji: 'Issho ni tabemasen ka.', de: 'Wollen wir nicht zusammen essen?' },
            { jp: '映画を見ませんか。', romaji: 'Eiga o mimasen ka.', de: 'Sollen wir einen Film schauen?' },
            { jp: 'お茶を飲みませんか。', romaji: 'Ocha o nomimasen ka.', de: 'Möchten Sie eine Tasse Tee trinken?' }
          ]
        }
      ]
    },

    // ===================== LEKTION 8 =====================
    {
      id: 'lesson-8',
      number: 8,
      title: 'たい, ほしい, できる',
      subtitle: 'Wünsche und Fähigkeiten',
      level: 'N5/N4',
      intro: '„Ich will Sushi essen!", „Ich hätte gern einen Kaffee", „Ich kann Japanisch sprechen" — diese drei Ausdrücke decken einen riesigen Teil des Alltags ab. Im Japanischen gibt es für Wünsche und Fähigkeiten eigene grammatische Konstruktionen, die sich von den deutschen „wollen", „möchten" und „können" deutlich unterscheiden. Besonders wichtig: Im Japanischen spricht man nur über die eigenen Wünsche direkt — die Wünsche anderer Leute auszusprechen ist kulturell heikel.',
      sections: [
        {
          heading: 'たい — „Ich will (etwas tun)"',
          text: 'たい wird an den <strong>Verbstamm</strong> (ます-Stamm) gehängt und drückt den eigenen Wunsch aus, eine Handlung auszuführen. Nach der Bildung verhält sich das Wort wie ein い-Adjektiv — das heißt, du kannst es konjugieren: たくない (will nicht), たかった (wollte), たくなかった (wollte nicht). Beachte auch: Das Objekt kann sowohl mit を als auch mit が markiert werden — が betont den Wunsch stärker.',
          examples: [
            { jp: '食べたい。', romaji: 'Tabetai.', de: 'Ich will essen.' },
            { jp: '日本に行きたいです。', romaji: 'Nihon ni ikitai desu.', de: 'Ich möchte nach Japan fahren. (höflich)' },
            { jp: '何が飲みたいですか。', romaji: 'Nani ga nomitai desu ka.', de: 'Was möchtest du trinken?' },
          ],
          tip: 'Wichtige Kulturnotiz: たい benutzt man nur für die <strong>eigenen Wünsche</strong> oder in direkten Fragen an den Gesprächspartner. Über die Wünsche dritter Personen sagt man たがっている (er/sie zeigt den Wunsch zu...) oder umschreibt mit ようだ/らしい. Direkt zu sagen „Er will..." gilt als anmaßend, weil man nicht in den Kopf anderer Leute schauen kann.'
        },
        {
          heading: 'ほしい — „Ich hätte gern (ein Ding)"',
          text: 'Während たい für Handlungen (essen wollen, gehen wollen) steht, drückt ほしい aus, dass man ein <strong>konkretes Objekt haben möchte</strong>. Es ist ein い-Adjektiv und das gewünschte Objekt wird mit が markiert (nicht mit を!). Wie たい gilt auch ほしい primär für die eigenen Wünsche.',
          examples: [
            { jp: '新しい車がほしい。', romaji: 'Atarashii kuruma ga hoshii.', de: 'Ich hätte gern ein neues Auto.' },
            { jp: '何がほしいですか。', romaji: 'Nani ga hoshii desu ka.', de: 'Was hättest du gern?' },
            { jp: '時間がほしかった。', romaji: 'Jikan ga hoshikatta.', de: 'Ich hätte gern (mehr) Zeit gehabt.' },
          ],
          tip: 'Wie bei たい gilt auch bei ほしい: Benutze es nicht, um zu beschreiben, was ANDERE wollen. Für dritte Personen sagt man ほしがっている (er/sie zeigt den Wunsch nach...). „Er will ein Auto" = 彼は車をほしがっている, nicht 彼は車がほしい.'
        },
        {
          heading: 'てほしい — „Ich will, dass jemand..."',
          text: 'Wenn du willst, dass <strong>jemand anders etwas tut</strong>, verbindest du die て-Form mit ほしい. Die Person, von der du es erwartest, wird mit に markiert. Diese Konstruktion ist etwas direkter als eine Bitte und drückt einen echten Wunsch aus — sie ist weicher als ein Befehl, aber stärker als eine bloße Frage.',
          examples: [
            { jp: '来てほしい。', romaji: 'Kite hoshii.', de: 'Ich will, dass du kommst.' },
            { jp: '先生に説明してほしいです。', romaji: 'Sensei ni setsumei shite hoshii desu.', de: 'Ich möchte, dass der Lehrer es erklärt.' },
            { jp: '静かにしてほしい。', romaji: 'Shizuka ni shite hoshii.', de: 'Ich will, dass du still bist.' },
          ]
        },
        {
          heading: 'できる — „Ich kann"',
          text: 'できる bedeutet „können / möglich sein" und ist extrem vielseitig. Es gibt zwei Hauptverwendungen: Mit einem <strong>Nomen + が</strong> (Fähigkeit direkt benennen) oder mit <strong>Verb + ことが</strong> (eine Handlung als „Können" ausdrücken). できる selbst ist ein る-Verb und wird ganz normal konjugiert: できます (höflich), できない (kann nicht), できた (konnte).',
          examples: [
            { jp: '日本語ができます。', romaji: 'Nihongo ga dekimasu.', de: 'Ich kann Japanisch. (Nomen + が + できる)' },
            { jp: '泳ぐことができます。', romaji: 'Oyogu koto ga dekimasu.', de: 'Ich kann schwimmen. (Verb + こと + が + できる)' },
            { jp: '料理ができません。', romaji: 'Ryōri ga dekimasen.', de: 'Ich kann nicht kochen.' },
          ],
          tip: 'Neben ことができる gibt es auch die <strong>Potentialform</strong> (食べる → 食べられる, 読む → 読める). Die ist kürzer und wird im Alltag häufiger benutzt — sie kommt in [[lesson:lesson-14]] ausführlich dran. Für den Anfang ist できる der sicherste Weg.'
        }
      ]
    },

    // ===================== LEKTION 9 =====================
    {
      id: 'lesson-9',
      number: 9,
      title: 'から, ので, けど, のに',
      subtitle: 'Sätze verbinden wie ein Profi',
      level: 'N5/N4',
      intro: 'Einzelne Sätze sind gut — aber erst wenn du sie verbinden kannst, klingt dein Japanisch wirklich natürlich und fließend. Im Japanischen stehen die Verknüpfungswörter meistens <em>zwischen</em> den beiden Satzteilen (nicht am Anfang wie „weil" im Deutschen). Hier lernst du die vier wichtigsten Verknüpfungen für Gründe und Gegensätze — und ihre feinen, aber wichtigen Nuancen.',
      sections: [
        {
          heading: 'から — „Weil" (direkt und persönlich)',
          text: 'から ist der direkteste Weg, einen <strong>Grund</strong> anzugeben. Es steht nach dem Grund-Satz (in Kurzform oder ます-Form) und leitet die Folge ein. から wirkt neutral bis leicht bestimmt — der Sprecher steht hinter seiner Begründung. Es passt in die meisten Alltagssituationen und ist der Standard für Begründungen aller Art.',
          examples: [
            { jp: '暑いから、窓を開けました。', romaji: 'Atsui kara, mado o akemashita.', de: 'Weil es heiß ist, habe ich das Fenster geöffnet.' },
            { jp: '明日テストがあるから、今日勉強します。', romaji: 'Ashita tesuto ga aru kara, kyō benkyō shimasu.', de: 'Weil morgen ein Test ist, lerne ich heute.' },
            { jp: 'おなかがすいたから、何か食べよう。', romaji: 'Onaka ga suita kara, nanika tabeyō.', de: 'Ich hab Hunger, also lass uns was essen.' },
          ]
        },
        {
          heading: 'ので — „Weil" (sanft und objektiv)',
          text: 'ので drückt denselben Grund aus, klingt aber <strong>weicher und höflicher</strong>. Es impliziert, dass der Zusammenhang für den Gesprächspartner objektiv nachvollziehbar ist — du erklärst nicht deine persönliche Meinung, sondern eine allgemein verständliche Sachlage. Wichtig: Vor ので steht immer die Kurzform. Bei な-Adjektiven und Nomen wird だ zu な (静か<strong>な</strong>ので, 学生<strong>な</strong>ので).',
          examples: [
            { jp: '雨が降っているので、傘を持っていきます。', romaji: 'Ame ga futte iru node, kasa o motte ikimasu.', de: 'Da es regnet, nehme ich einen Schirm mit.' },
            { jp: '電車が遅れたので、遅刻しました。', romaji: 'Densha ga okureta node, chikoku shimashita.', de: 'Da der Zug Verspätung hatte, kam ich zu spät.' },
            { jp: '明日は休みなので、ゆっくりします。', romaji: 'Ashita wa yasumi na node, yukkuri shimasu.', de: 'Da morgen frei ist, mache ich es ruhig.' },
          ],
          tip: 'Faustregel: から klingt wie „weil ICH finde..." (subjektiv, bestimmt), ので klingt wie „da ja bekanntlich..." (objektiv, zurückhaltend). Im beruflichen Kontext und gegenüber Älteren ist ので die sicherere Wahl. In einer E-Mail an den Chef: lieber ので als から.'
        },
        {
          heading: 'けど / けれど — „Aber / Obwohl"',
          text: 'けど (casual) bzw. けれど(も) (förmlicher) verbindet zwei Sätze mit einem <strong>Gegensatz</strong>. Was viele nicht wissen: けど wird auch häufig als <strong>weiche Überleitung</strong> verwendet, ohne echten Gegensatz — fast wie „also..." oder „übrigens...". Es federt den zweiten Satzteil ab und macht ihn weniger direkt. Diese Funktion ist im Japanischen extrem verbreitet.',
          examples: [
            { jp: '日本語は難しいけど、楽しいです。', romaji: 'Nihongo wa muzukashii kedo, tanoshii desu.', de: 'Japanisch ist schwer, aber es macht Spaß.' },
            { jp: '買いたいけど、お金がない。', romaji: 'Kaitai kedo, okane ga nai.', de: 'Ich will es kaufen, aber ich hab kein Geld.' },
            { jp: 'すみませんが、ちょっといいですか。', romaji: 'Sumimasen ga, chotto ii desu ka.', de: 'Entschuldigung, hätten Sie kurz Zeit? (が als weiche Überleitung)' },
          ]
        },
        {
          heading: 'のに — „Obwohl" (mit Frust oder Bedauern)',
          text: 'のに drückt einen Gegensatz mit <strong>Enttäuschung, Frustration oder Überraschung</strong> aus. Es schwingt immer ein „und das ist ärgerlich / schade / unfair!" mit. Im Gegensatz zu けど, das neutral ist, transportiert のに eine emotionale Wertung. Vor のに steht die Kurzform; bei な-Adjektiven wird だ zu な, bei Nomen ebenfalls な.',
          examples: [
            { jp: '勉強したのに、テストに落ちた。', romaji: 'Benkyō shita noni, tesuto ni ochita.', de: 'Obwohl ich gelernt habe, bin ich durchgefallen!' },
            { jp: '約束したのに、来なかった。', romaji: 'Yakusoku shita noni, konakatta.', de: 'Obwohl er es versprochen hat, ist er nicht gekommen!' },
            { jp: 'せっかく作ったのに、誰も食べない。', romaji: 'Sekkaku tsukutta noni, daremo tabenai.', de: 'Ich hab mir die Mühe gemacht es zu kochen, und keiner isst es!' },
          ],
          tip: 'Kurzvergleich: けど = neutrales „aber" (ohne Wertung). のに = frustriertes „obwohl!" (immer mit emotionalem Unterton). Beide können am Satzende stehen und den zweiten Teil weglassen: 「頑張ったのに…」= „Obwohl ich mich so angestrengt habe..." (den Rest kann sich der Hörer denken).'
        }
      ]
    },

    // ===================== LEKTION 10 =====================
    {
      id: 'lesson-10',
      number: 10,
      title: 'たら, ば, と, なら',
      subtitle: 'Vier Wege „Wenn" zu sagen',
      level: 'N4',
      intro: 'Im Deutschen gibt es ein „wenn" und ein „falls" — im Japanischen gibt es gleich vier verschiedene Konditionalformen. Das klingt erstmal einschüchternd, aber jede Form hat ihren eigenen Charakter und ihre eigene „Persönlichkeit". Manche sind flexibel, manche spezialisiert. Hier lernst du die Grundregeln, wann welche Form passt — und bekommst am Ende einen Vergleich, der als Spickzettel taugt.',
      sections: [
        {
          heading: 'たら — Der Allrounder',
          text: 'たら ist die <strong>flexibelste und meistbenutzte</strong> Konditionalform. Sie bedeutet „wenn/falls X passiert (oder passiert ist), dann...". Die Bildung ist simpel: た-Form + ら. Das ist alles. たら kann für Vergangenes, Zukünftiges, Hypothetisches und Reales verwendet werden. Im Zweifelsfall ist たら fast immer eine akzeptable Wahl.',
          examples: [
            { jp: '雨が降ったら、家にいます。', romaji: 'Ame ga futtara, ie ni imasu.', de: 'Wenn es regnet, bleibe ich zuhause.' },
            { jp: '安かったら、買います。', romaji: 'Yasukattara, kaimasu.', de: 'Wenn es billig ist, kaufe ich es.' },
            { jp: '日本に行ったら、寿司を食べたい。', romaji: 'Nihon ni ittara, sushi o tabetai.', de: 'Wenn ich nach Japan fahre, will ich Sushi essen.' },
          ],
          tip: 'たら ist der sicherste Weg, „wenn" zu sagen. Wenn du unsicher bist, welche Form du nehmen sollst — nimm たら. Damit machst du in 95% der Fälle nichts falsch.'
        },
        {
          heading: 'ば — Die allgemeine Bedingung',
          text: 'ば drückt eine <strong>allgemeine, hypothetische Bedingung</strong> aus — „unter der Voraussetzung, dass...". Es klingt etwas formeller und abstrakter als たら. Die Bildung: Bei う-Verben wechselt die letzte Silbe in die え-Reihe + ば (行く→行けば, 飲む→飲めば). Bei る-Verben: る → れば. Bei い-Adjektiven: い → ければ. ば wird oft für Sprichwörter und allgemeine Weisheiten verwendet.',
          examples: [
            { jp: '食べれば', romaji: 'tabereba', de: 'wenn man isst (る → れば)' },
            { jp: '行けば', romaji: 'ikeba', de: 'wenn man geht (く → けば)' },
            { jp: '安ければ、買います。', romaji: 'Yasukereba, kaimasu.', de: 'Wenn es günstig ist, kaufe ich es. (い → ければ)' },
            { jp: '行かなければ、後悔します。', romaji: 'Ikanakereba, kōkai shimasu.', de: 'Wenn du nicht gehst, wirst du es bereuen. (ない → なければ)' },
          ]
        },
        {
          heading: 'と — Die automatische Folge',
          text: 'と drückt eine <strong>natürliche, automatische, unvermeidliche Folge</strong> aus — „immer wenn X, dann zwangsläufig Y". Es wird für Naturgesetze, mechanische Abläufe, Wegbeschreibungen und Gewohnheiten benutzt. Vor と steht immer die Kurzform Gegenwart. Wichtig: Im Folgesatz darf <strong>kein Wille, keine Bitte, kein Vorschlag</strong> stehen — die Folge muss automatisch eintreten.',
          examples: [
            { jp: 'このボタンを押すと、ドアが開きます。', romaji: 'Kono botan o osu to, doa ga akimasu.', de: 'Wenn man diesen Knopf drückt, öffnet sich die Tür. (Mechanismus)' },
            { jp: '春になると、桜が咲きます。', romaji: 'Haru ni naru to, sakura ga sakimasu.', de: 'Wenn es Frühling wird, blühen die Kirschblüten. (Naturgesetz)' },
            { jp: '右に曲がると、駅があります。', romaji: 'Migi ni magaru to, eki ga arimasu.', de: 'Wenn du rechts abbiegst, ist da ein Bahnhof. (Wegbeschreibung)' },
          ],
          tip: 'と passt NICHT für Bitten, Vorschläge oder Wünsche. „Wenn es regnet, nimm einen Schirm mit" geht nicht mit と (Schirm-mitnehmen ist eine Willenshandlung). Dafür brauchst du たら. Merke: と = automatisch, keine Willenskontrolle im Ergebnis.'
        },
        {
          heading: 'なら — „Wenn wir von X reden..."',
          text: 'なら greift ein <strong>Thema oder eine Annahme</strong> auf, die jemand gerade erwähnt hat, und reagiert darauf. Es bedeutet so viel wie „wenn das der Fall ist", „was X angeht" oder „angenommen, dass...". なら hat eine besondere Eigenschaft: Die Reihenfolge von Bedingung und Ergebnis kann umgekehrt sein — das Ergebnis kann VOR der Bedingung zeitlich passieren.',
          examples: [
            { jp: '日本に行くなら、京都がおすすめです。', romaji: 'Nihon ni iku nara, Kyōto ga osusume desu.', de: 'Wenn du nach Japan fährst, empfehle ich Kyoto.' },
            { jp: '暇なら、手伝ってくれない？', romaji: 'Hima nara, tetsudatte kurenai?', de: 'Wenn du Zeit hast — könntest du mir helfen?' },
            { jp: 'それなら、大丈夫です。', romaji: 'Sore nara, daijōbu desu.', de: 'Wenn das so ist, dann ist es okay.' },
          ]
        },
        {
          heading: 'Kurzvergleich',
          text: '<table class="lesson-compare-table"><thead><tr><th>Form</th><th>Nuance</th><th>Passt für</th></tr></thead><tbody><tr><td><strong>たら</strong></td><td>Wenn X passiert / passiert ist...</td><td>Alles — sicherste Wahl, universell einsetzbar</td></tr><tr><td><strong>ば</strong></td><td>Unter der Bedingung, dass...</td><td>Allgemeine / hypothetische Bedingungen, Sprichwörter</td></tr><tr><td><strong>と</strong></td><td>Immer wenn... (automatisch)</td><td>Naturgesetze, Anleitungen, Gewohnheiten (kein Wille im Ergebnis!)</td></tr><tr><td><strong>なら</strong></td><td>Was X angeht... / Wenn das so ist...</td><td>Auf Gehörtes reagieren, Empfehlungen, Ratschläge</td></tr></tbody></table>',
          examples: [],
          tip: 'In der Praxis verschwimmen die Grenzen manchmal, und oft sind mehrere Formen möglich. Aber die Grundregel ist klar: たら für Alltagssituationen, ば für allgemeine Bedingungen, と für automatische Folgen, なら für Reaktionen auf Gesprochenes.'
        }
      ]
    },

    // ===================== LEKTION 11 =====================
    {
      id: 'lesson-11',
      number: 11,
      title: 'Passiv: ～られる',
      subtitle: 'Wenn dir etwas widerfährt',
      level: 'N4',
      intro: 'Im Japanischen wird das Passiv viel häufiger benutzt als im Deutschen — und oft drückt es aus, dass jemandem etwas angetan wurde. Während das Passiv im Deutschen eher als stilistisch schwach gilt und Lehrer gerne anstreichen, ist es im Japanischen ein völlig normaler, alltäglicher und sogar eleganter Ausdruck. Das sogenannte „Leidenspassiv" (迷惑の受身, meiwaku no ukemi) ist eine Spezialität, die es im Deutschen so nicht gibt — es erlaubt dem Sprecher, sich als Betroffener einer Handlung darzustellen. Diese Lektion zeigt dir alle drei Passivarten und wie du sie sicher anwendest.',
      sections: [
        {
          heading: 'Bildung',
          text: 'Das Passiv wird gebildet, indem man die <strong>ない-Form</strong> nimmt und ない durch れる ersetzt. Bei る-Verben wird る zu られる. Das Ergebnis ist immer ein る-Verb, das ganz normal konjugiert werden kann (られます, られない, られた usw.). Merke dir: Die Passivbildung folgt exakt demselben Stammwechsel wie die ない-Form — wenn du die beherrschst, ist das Passiv ein Kinderspiel.',
          examples: [
            { jp: '食べる → 食べられる', romaji: 'taberu → taberareru', de: 'gegessen werden (る-Verb)' },
            { jp: '読む → 読まれる', romaji: 'yomu → yomareru', de: 'gelesen werden (む → まれる)' },
            { jp: '言う → 言われる', romaji: 'iu → iwareru', de: 'gesagt werden / bekommen (う → われる)' },
          ],
          tip: 'Bei る-Verben sieht die Passivform identisch aus wie die Potentialform (食べられる = „gegessen werden" ODER „essen können"). Der Kontext macht immer klar, was gemeint ist. Im Alltag wird für die Potentialform oft ら weggelassen (食べれる), wodurch die Verwechslungsgefahr sinkt.'
        },
        {
          heading: 'Normales Passiv (直接受身)',
          text: 'Das normale Passiv funktioniert wie im Deutschen: Die Handlung wird aus der Perspektive des Empfängers beschrieben, und der Handelnde wird mit に markiert. Es wird besonders häufig in der Schriftsprache, in Nachrichten und in formellen Texten verwendet. Im Japanischen klingt das Passiv oft natürlicher als die aktive Form, wenn der Handelnde unwichtig oder unbekannt ist.',
          examples: [
            { jp: '先生に褒められました。', romaji: 'Sensei ni homeraremashita.', de: 'Ich wurde vom Lehrer gelobt.' },
            { jp: 'この本は多くの人に読まれています。', romaji: 'Kono hon wa ōku no hito ni yomarete imasu.', de: 'Dieses Buch wird von vielen Leuten gelesen.' },
            { jp: 'この曲は世界中で愛されている。', romaji: 'Kono kyoku wa sekaijū de aisarete iru.', de: 'Dieses Lied wird auf der ganzen Welt geliebt.' },
          ]
        },
        {
          heading: 'Das Leidenspassiv — Japans Spezialität (迷惑の受身)',
          text: 'Im Japanischen kann man das Passiv auch benutzen, um auszudrücken, dass einem etwas <strong>angetan wurde</strong> — selbst bei Verben, die im Deutschen kein Passiv haben. Es schwingt immer ein Gefühl von Ärger, Belästigung oder Unannehmlichkeit mit. Das Besondere: Selbst intransitive Verben (regnen, weinen, sterben) können im Leidenspassiv stehen. Der „Leidende" wird zum grammatischen Subjekt, obwohl er an der Handlung gar nicht direkt beteiligt ist.',
          examples: [
            { jp: '雨に降られた。', romaji: 'Ame ni furareta.', de: 'Es hat mich geregnet. (= Ich wurde vom Regen erwischt — nervig!)' },
            { jp: '電車で足を踏まれた。', romaji: 'Densha de ashi o fumareta.', de: 'Mir wurde im Zug auf den Fuß getreten.' },
            { jp: '隣の人にたばこを吸われた。', romaji: 'Tonari no hito ni tabako o suwareta.', de: 'Der Typ neben mir hat geraucht. (Und ich musste es ertragen!)' },
          ],
          tip: 'Das Leidenspassiv ist einer der Gründe, warum japanische Sätze manchmal seltsam wirken, wenn man sie wörtlich übersetzt. Es gibt dem Sprecher die Rolle des „Betroffenen" — und das ist im Japanischen völlig normal. Achte auf den emotionalen Unterton: Wenn jemand 降られた sagt statt einfach 降った, steckt immer ein „und das war blöd für mich!" dahinter.'
        },
        {
          heading: 'Passiv in der Praxis',
          text: 'Das Passiv begegnet dir im Alltag ständig — in Nachrichten, auf Schildern, in formellen Ankündigungen und in der Höflichkeitssprache. Viele feststehende Ausdrücke verwenden das Passiv, ohne dass man es als solches wahrnimmt. Auch in der gesprochenen Sprache wird das Passiv genutzt, um indirekt und höflich zu formulieren, anstatt jemanden direkt als Handelnden zu benennen.',
          examples: [
            { jp: 'このビルは1960年に建てられました。', romaji: 'Kono biru wa 1960-nen ni tateraremashita.', de: 'Dieses Gebäude wurde 1960 erbaut. (Typisch für Reiseführer)' },
            { jp: '会議は来週に延期されました。', romaji: 'Kaigi wa raishū ni enki saremashita.', de: 'Die Besprechung wurde auf nächste Woche verschoben.' },
            { jp: '日本語は世界中で学ばれている。', romaji: 'Nihongo wa sekaijū de manabarete iru.', de: 'Japanisch wird auf der ganzen Welt gelernt.' },
          ],
          tip: 'In Nachrichten (ニュース) wirst du das Passiv extrem häufig hören: 逮捕された (wurde verhaftet), 発表された (wurde bekanntgegeben), 開催される (wird veranstaltet). Wenn du Nachrichten verstehen willst, ist das Passiv unverzichtbar.'
        },
        {
          heading: 'Passiv als Respektform (尊敬語)',
          text: 'Die Passivform ～られる hat im Japanischen noch eine völlig andere Funktion: Sie kann <strong>Respekt gegenüber dem Handelnden</strong> ausdrücken und gehört damit zur Höflichkeitssprache (敬語, keigo). Die Form ist identisch mit dem Passiv — 来られる kann also „gekommen werden" (Passiv) ODER „kommen" (respektvoll) bedeuten. Entscheidend ist der Kontext: Wenn das Subjekt eine Person ist, der man Respekt entgegenbringt (Chef, Lehrer, Kunde), und die Handlung keinen leidenden Aspekt hat, handelt es sich um die Respektform. Diese Verwendung ist besonders im Geschäftsjapanisch allgegenwärtig.',
          examples: [
            { jp: '社長は何時に来られますか。', romaji: 'Shachō wa nanji ni koraremasu ka.', de: 'Um wie viel Uhr kommt der Firmenchef? (respektvoll)' },
            { jp: '先生はもう帰られました。', romaji: 'Sensei wa mō kaeraremashita.', de: 'Der Lehrer ist bereits nach Hause gegangen. (respektvoll)' },
            { jp: 'お客様がお料理を注文されました。', romaji: 'Okyakusama ga oryōri o chūmon saremashita.', de: 'Der Kunde hat das Essen bestellt. (respektvoll)' }
          ],
          tip: 'Wie unterscheidet man Passiv und Respektform? Achte auf das Subjekt: Wenn eine ranghöhere Person (先生, 社長, お客様) etwas aktiv tut, ist es die Respektform. Wenn jemand etwas erleidet oder betroffen ist, ist es Passiv. Bei Zweifelsfällen hilft der Kontext — 先生が来られた ist fast immer respektvoll gemeint, weil ein Lehrer wohl kaum „gekommen wird".'
        }
      ]
    },

    // ===================== LEKTION 12 =====================
    {
      id: 'lesson-12',
      number: 12,
      title: 'Kausativ: ～させる',
      subtitle: 'Jemanden etwas tun lassen',
      level: 'N4',
      intro: '„Mein Chef lässt mich Überstunden machen." „Die Mutter lässt das Kind Gemüse essen." Der Kausativ drückt aus, dass jemand eine Handlung veranlasst oder erlaubt — er ist das sprachliche Werkzeug für Machtstrukturen, Erlaubnisse und Hierarchien. Je nach Kontext kann das freundlich oder autoritär klingen, und genau diese Doppeldeutigkeit macht den Kausativ so interessant. Im Japanischen spielt Hierarchie eine große Rolle, und der Kausativ spiegelt das direkt wider: Wer lässt wen was tun? Diese Lektion zeigt dir Bildung, Bedeutung und die wichtigen Kombinationen.',
      sections: [
        {
          heading: 'Bildung',
          text: 'Wie beim Passiv: <strong>ない-Form</strong> nehmen, ない durch せる ersetzen. Bei る-Verben wird る zu させる. Das Ergebnis ist wieder ein る-Verb, das normal konjugiert wird (させます, させない, させた). Die Parallele zum Passiv ist kein Zufall — beide Formen teilen sich denselben Stammwechsel, was das Lernen erleichtert.',
          examples: [
            { jp: '食べる → 食べさせる', romaji: 'taberu → tabesaseru', de: 'essen lassen (る-Verb)' },
            { jp: '飲む → 飲ませる', romaji: 'nomu → nomaseru', de: 'trinken lassen (む → ませる)' },
            { jp: '行く → 行かせる', romaji: 'iku → ikaseru', de: 'gehen lassen (く → かせる)' },
            { jp: 'する → させる', romaji: 'suru → saseru', de: 'machen → machen lassen (unregelmäßig)' },
            { jp: '来る → 来させる', romaji: 'kuru → kosaseru', de: 'kommen → kommen lassen (unregelmäßig)' },
          ],
          tip: 'Umgangssprachlich wird der Kausativ oft verkürzt: 行かせる → 行かす, 食べさせる → 食べさす. Diese Kurzformen hörst du besonders in Kansai (Osaka/Kyoto) sehr häufig.'
        },
        {
          heading: 'Zwang vs. Erlaubnis',
          text: 'Der Kausativ hat zwei Gesichter: <strong>Zwang</strong> (jemanden etwas tun lassen im Sinne von „anordnen, zwingen") und <strong>Erlaubnis</strong> (jemanden etwas tun lassen im Sinne von „zulassen, gewähren lassen"). Der Kontext entscheidet, welche Bedeutung gemeint ist. Bei transitiven Verben wird die veranlasste Person mit に markiert, bei intransitiven Verben mit を — das ist eine wichtige Unterscheidung.',
          examples: [
            { jp: '先生は学生にレポートを書かせた。', romaji: 'Sensei wa gakusei ni repōto o kakaseta.', de: 'Der Lehrer ließ die Studenten einen Bericht schreiben. (Zwang)' },
            { jp: '母は子供を公園で遊ばせた。', romaji: 'Haha wa kodomo o kōen de asobaseta.', de: 'Die Mutter ließ das Kind im Park spielen. (Erlaubnis)' },
            { jp: '部長は社員に残業させた。', romaji: 'Buchō wa shain ni zangyō saseta.', de: 'Der Abteilungsleiter ließ die Angestellten Überstunden machen. (Zwang)' },
          ],
          tip: 'Faustregeln für die Partikel: <strong>Transitives Verb</strong> → veranlasste Person mit に (先生が学生<strong>に</strong>書かせる). <strong>Intransitives Verb</strong> → veranlasste Person mit を (母が子供<strong>を</strong>遊ばせる). Warum? Bei transitiven Verben hat das Objekt schon を — zwei を im selben Satz klingt unnatürlich.'
        },
        {
          heading: 'させてください — Höflich um Erlaubnis bitten',
          text: 'Die Kombination Kausativ + てください ist eine <strong>sehr höfliche Art, um Erlaubnis zu bitten</strong>. Wörtlich: „Bitte lassen Sie mich..." Diese Form zeigt Bescheidenheit, weil du die Entscheidungsgewalt dem Gegenüber überlässt. Sie ist im Geschäftsleben und in formellen Situationen extrem verbreitet und gehört zum Standardrepertoire jedes Japanischlernenden.',
          examples: [
            { jp: '考えさせてください。', romaji: 'Kangaesasete kudasai.', de: 'Bitte lassen Sie mich darüber nachdenken.' },
            { jp: '自己紹介させてください。', romaji: 'Jiko shōkai sasete kudasai.', de: 'Erlauben Sie mir, mich vorzustellen.' },
            { jp: '少し休ませてください。', romaji: 'Sukoshi yasumasete kudasai.', de: 'Bitte lassen Sie mich kurz ausruhen.' },
          ],
          tip: 'させていただく ist die noch höflichere Variante und begegnet dir in formellen E-Mails und Geschäftsjapanisch ständig. 説明させていただきます = „Erlauben Sie, dass ich erkläre" (超höflich). Manche Japaner übertreiben es mit させていただく — in Comedyshows wird das gerne parodiert.'
        },
        {
          heading: 'Kausativ-Passiv: ～させられる',
          text: 'Die Kombination aus Kausativ und Passiv ergibt das <strong>Kausativ-Passiv</strong>: „gezwungen werden, etwas zu tun". Die Bildung ist logisch: Kausativform (させる) → Passiv davon (させられる). Das Kausativ-Passiv drückt aus, dass jemand gegen seinen Willen oder unter Druck zu einer Handlung veranlasst wurde — es ist die Perspektive des „Opfers" einer Anordnung.',
          examples: [
            { jp: '野菜を食べさせられた。', romaji: 'Yasai o tabesaserareta.', de: 'Ich wurde gezwungen, Gemüse zu essen. (Als Kind, typisch!)' },
            { jp: '毎日残業させられている。', romaji: 'Mainichi zangyō saserarete iru.', de: 'Ich werde jeden Tag zu Überstunden gezwungen.' },
            { jp: '長い時間待たされた。', romaji: 'Nagai jikan matasareta.', de: 'Ich wurde lange warten gelassen. (verkürzte Form: 待たせられた → 待たされた)' },
          ],
          tip: 'Das Kausativ-Passiv hat eine verkürzte Form bei う-Verben: 行かせられる → 行かされる, 飲ませられる → 飲まされる, 待たせられる → 待たされた. Die Kurzform ist im Alltag viel häufiger. Bei る-Verben gibt es keine Kurzform: 食べさせられる bleibt so.'
        }
      ]
    },

    // ===================== LEKTION 13 =====================
    {
      id: 'lesson-13',
      number: 13,
      title: 'Geben & Empfangen',
      subtitle: 'あげる, もらう, くれる',
      level: 'N4',
      intro: 'Im Deutschen sagt man einfach „geben". Im Japanischen kommt es darauf an, WER WEM gibt und aus WESSEN Perspektive man spricht — und das gilt nicht nur für physische Geschenke, sondern auch für Gefallen, Hilfe und Freundlichkeiten aller Art. Das klingt kompliziert, folgt aber einer klaren Logik, die tief in der japanischen Kultur verwurzelt ist: Wer gibt und wer empfängt, definiert die soziale Beziehung. Dieses System ist einer der Schlüssel zu natürlich klingendem Japanisch, und sobald du es verinnerlicht hast, wirst du es überall wiedererkennen.',
      sections: [
        {
          heading: 'あげる — Ich gebe (jemandem)',
          text: 'あげる benutzt man, wenn <strong>ich (oder meine Seite)</strong> jemandem etwas gibt. Die Bewegung geht <strong>von mir weg</strong>. Wichtig: あげる impliziert, dass der Gebende und der Empfänger ungefähr gleich gestellt sind oder der Empfänger untergeordnet ist. Gegenüber Höherstehenden wirkt あげる unhöflich — dafür gibt es die Spezialform さしあげる.',
          examples: [
            { jp: '友達にプレゼントをあげた。', romaji: 'Tomodachi ni purezento o ageta.', de: 'Ich habe meinem Freund ein Geschenk gegeben.' },
            { jp: '妹にチョコレートをあげました。', romaji: 'Imōto ni chokorēto o agemashita.', de: 'Ich habe meiner kleinen Schwester Schokolade gegeben.' },
            { jp: '犬にえさをあげる。', romaji: 'Inu ni esa o ageru.', de: 'Ich gebe dem Hund Futter.' },
          ],
          tip: 'Vorsicht: „Ich gebe DIR (dem Gesprächspartner)" mit あげる kann herablassend klingen. Besser ist oft, die Perspektive zu wechseln und ein anderes Verb zu wählen.'
        },
        {
          heading: 'くれる — Jemand gibt mir',
          text: 'くれる benutzt man, wenn <strong>jemand mir (oder meiner Seite)</strong> etwas gibt. Die Bewegung geht <strong>zu mir hin</strong>. Es drückt automatisch Dankbarkeit und Wertschätzung aus — allein durch die Verbwahl zeigt der Sprecher, dass er die Gabe als freundlich empfindet. くれる kann auch für Familienmitglieder und enge Freunde des Sprechers stehen (meine „In-Group").',
          examples: [
            { jp: '友達が本をくれた。', romaji: 'Tomodachi ga hon o kureta.', de: 'Mein Freund hat mir ein Buch gegeben. (Wie nett!)' },
            { jp: '母がお弁当を作ってくれた。', romaji: 'Haha ga obentō o tsukutte kureta.', de: 'Meine Mutter hat mir ein Bento gemacht. (Dankbarkeit!)' },
            { jp: '先輩がコーヒーをおごってくれた。', romaji: 'Senpai ga kōhī o ogotte kureta.', de: 'Mein Senpai hat mir einen Kaffee spendiert.' },
          ],
          tip: 'くれる drückt immer Dankbarkeit mit aus — der Geber hat freiwillig oder aus Freundlichkeit gehandelt. Es wird ausschließlich aus der Perspektive des Sprechers (oder seiner In-Group) verwendet: Jemand gibt MIR/UNS etwas.'
        },
        {
          heading: 'もらう — Ich bekomme (von jemandem)',
          text: 'もらう beschreibt dasselbe Ereignis wie くれる, aber <strong>aus der Perspektive des Empfängers</strong>. Wörtlich: „Ich empfange." Der Geber wird mit に oder から markiert. もらう betont, dass der Empfänger aktiv etwas bekommen hat — es klingt weniger nach „mir wurde gegeben" und mehr nach „ich habe mir geholt / bekommen / erbeten".',
          examples: [
            { jp: '友達に本をもらった。', romaji: 'Tomodachi ni hon o moratta.', de: 'Ich habe von meinem Freund ein Buch bekommen.' },
            { jp: '先生に日本語を教えてもらった。', romaji: 'Sensei ni nihongo o oshiete moratta.', de: 'Ich habe mir vom Lehrer Japanisch beibringen lassen.' },
            { jp: '彼から手紙をもらった。', romaji: 'Kare kara tegami o moratta.', de: 'Ich habe einen Brief von ihm bekommen.' },
          ],
          tip: 'Der feine Unterschied zu くれる: もらう impliziert, dass der Empfänger die Initiative ergriffen oder um den Gefallen gebeten hat. Bei くれる hat der Geber von sich aus gehandelt. 教えてくれた = er hat mir (von sich aus) erklärt. 教えてもらった = ich habe mir erklären lassen (ich habe darum gebeten).'
        },
        {
          heading: 'Als Gefallen: てあげる / てくれる / てもらう',
          text: 'In Kombination mit der て-Form drücken diese Verben aus, dass jemand etwas <strong>als Gefallen</strong> tut. Diese Konstruktion ist im Japanischen extrem häufig und macht den Unterschied zwischen einem neutralen Satz und einem, der soziale Beziehungen ausdrückt. てくれる ist dabei besonders wichtig — es ist die natürlichste Art, Dankbarkeit für eine Handlung auszudrücken.',
          examples: [
            { jp: '荷物を持ってあげた。', romaji: 'Nimotsu o motte ageta.', de: 'Ich habe (ihm/ihr) das Gepäck getragen. (Ich tue den Gefallen)' },
            { jp: '道を教えてくれた。', romaji: 'Michi o oshiete kureta.', de: 'Er/sie hat mir den Weg erklärt. (Jemand tut MIR den Gefallen)' },
            { jp: '友達に手伝ってもらった。', romaji: 'Tomodachi ni tetsudatte moratta.', de: 'Ich habe einen Freund gebeten mir zu helfen. (Ich empfange den Gefallen)' },
          ],
          tip: 'Faustregel: あげる = von mir weg, くれる = zu mir hin, もらう = ich empfange. Denk an Pfeile: あげる → (weg), くれる ← (her), もらう ← (empfangen). Im Alltag ist てくれる die häufigste Form — Japaner drücken damit ständig Dankbarkeit aus.'
        },
        {
          heading: 'Die höflichen Formen: さしあげる / くださる / いただく',
          text: 'Für formelle Situationen gibt es eine <strong>höfliche Stufe</strong> (敬語, keigo) der Geben-Empfangen-Verben. Sie folgen exakt derselben Logik, klingen aber respektvoller und werden im Geschäftsleben, gegenüber Älteren und gegenüber Kunden verwendet. さしあげる ersetzt あげる, くださる ersetzt くれる, und いただく ersetzt もらう. Besonders いただく und くださる begegnen dir im Alltag ständig.',
          examples: [
            { jp: '先生にお土産をさしあげた。', romaji: 'Sensei ni omiyage o sashiageta.', de: 'Ich habe dem Lehrer ein Souvenir gegeben. (bescheiden-höflich)' },
            { jp: '先生が本をくださった。', romaji: 'Sensei ga hon o kudasatta.', de: 'Der Lehrer hat mir ein Buch gegeben. (ehrerbietig)' },
            { jp: '先生に教えていただいた。', romaji: 'Sensei ni oshiete itadaita.', de: 'Ich durfte vom Lehrer lernen. (bescheiden-höflich)' },
          ],
          tip: 'Die berühmte Floskel ください (bitte geben Sie mir / bitte tun Sie) ist tatsächlich die て-Form + くださる → くださって → ください. Du benutzt also bereits keigo, ohne es zu wissen! Und いただきます vor dem Essen? Das kommt von いただく = „ich empfange bescheiden" — du bedankst dich demütig für das Essen.'
        }
      ]
    },

    // ===================== LEKTION 14 =====================
    {
      id: 'lesson-14',
      number: 14,
      title: 'Potentialform',
      subtitle: 'Was du alles kannst',
      level: 'N4',
      intro: 'In [[lesson:lesson-8]] hast du できる kennengelernt — den allgemeinen Weg, „können" auszudrücken. Aber für „können" gibt es eine elegantere und im Alltag viel häufigere Lösung: die Potentialform. Damit wird jedes Verb direkt zum „Können"-Verb — kurz, knackig, und im Alltag allgegenwärtig. Statt des umständlichen 泳ぐことができる sagst du einfach 泳げる. Die Potentialform ist eines der wichtigsten Werkzeuge für natürlich klingendes Japanisch und kommt in praktisch jedem Gespräch vor.',
      sections: [
        {
          heading: 'Bildung: る-Verben',
          text: 'Bei る-Verben: る abschneiden, <strong>られる</strong> anhängen. (Ja, das sieht aus wie Passiv — Kontext klärt es.) Die Potentialform von る-Verben ist immer eindeutig durch die Situation zu erkennen: Wenn es um Fähigkeit geht, ist es Potential; wenn es um etwas, das einem angetan wird, ist es Passiv.',
          examples: [
            { jp: '食べる → 食べられる', romaji: 'taberu → taberareru', de: 'essen können' },
            { jp: '見る → 見られる', romaji: 'miru → mirareru', de: 'sehen können' },
            { jp: '起きる → 起きられる', romaji: 'okiru → okirareru', de: 'aufstehen können' },
          ],
          tip: 'In der Umgangssprache lassen viele Japaner das ら weg: 食べれる statt 食べられる, 見れる statt 見られる. Das heißt „ら抜き言葉" (ra-nuki kotoba) und ist grammatisch nicht ganz korrekt, aber extrem verbreitet — besonders bei jüngeren Sprechern. In formellen Situationen und Prüfungen solltest du das ら aber beibehalten.'
        },
        {
          heading: 'Bildung: う-Verben',
          text: 'Bei う-Verben: Die letzte Silbe wechselt in die <strong>え-Reihe</strong> und る wird angehängt. Das Muster ist konsistent: く→ける, む→める, す→せる, ぐ→げる, ぶ→べる, つ→てる, う→える, ぬ→ねる, る→れる. Das Ergebnis ist immer ein る-Verb: 泳げる → 泳げない, 泳げます.',
          examples: [
            { jp: '読む → 読める', romaji: 'yomu → yomeru', de: 'lesen können (む → める)' },
            { jp: '書く → 書ける', romaji: 'kaku → kakeru', de: 'schreiben können (く → ける)' },
            { jp: '話す → 話せる', romaji: 'hanasu → hanaseru', de: 'sprechen können (す → せる)' },
          ]
        },
        {
          heading: 'Unregelmäßige',
          text: 'Die zwei üblichen Verdächtigen haben wie immer ihre Sonderwege. する wird nicht zu „される" (das wäre Passiv!), sondern zu einem komplett anderen Wort: できる. Bei 来る ist die Potentialform identisch mit der Passivform — auch hier entscheidet der Kontext.',
          examples: [
            { jp: 'する → できる', romaji: 'suru → dekiru', de: 'machen → können (komplett anderes Wort!)' },
            { jp: '来る → 来られる（こられる）', romaji: 'kuru → korareru', de: 'kommen können' }
          ],
          tip: 'する → できる ist die einzige Potentialform, die ein völlig anderes Wort ist. Alle anderen sind vorhersagbar. Merke dir diese Ausnahme, dann bist du safe.'
        },
        {
          heading: 'が statt を — Die Partikelverschiebung',
          text: 'In der Potentialform wird das Objekt oft mit <strong>が statt を</strong> markiert. Das liegt daran, dass die Potentialform einen Zustand beschreibt („etwas ist mir möglich"), nicht eine aktive Handlung. Es ist kein strenges Gesetz — in der Umgangssprache hört man auch を — aber が ist die traditionelle und sicherere Wahl, besonders in Prüfungen und formellen Texten.',
          examples: [
            { jp: '漢字が読める。', romaji: 'Kanji ga yomeru.', de: 'Ich kann Kanji lesen. (が = traditionell korrekt)' },
            { jp: '漢字を読める。', romaji: 'Kanji o yomeru.', de: 'Ich kann Kanji lesen. (を = umgangssprachlich auch OK)' },
            { jp: '日本語が話せます。', romaji: 'Nihongo ga hanasemasu.', de: 'Ich kann Japanisch sprechen.' },
          ]
        },
        {
          heading: 'In der Praxis',
          text: 'Die Potentialform wird wie ein normales る-Verb konjugiert: 読める (können), 読めます (können, höflich), 読めない (nicht können), 読めた (konnte), 読めなかった (konnte nicht). Sie kommt in Alltagsgesprächen ständig vor — beim Einkaufen, im Restaurant, beim Reisen, bei Verabredungen. Wann immer du fragst „Kann ich...?" oder „Kann man hier...?", brauchst du die Potentialform.',
          examples: [
            { jp: '漢字が読めますか。', romaji: 'Kanji ga yomemasu ka.', de: 'Kannst du Kanji lesen?' },
            { jp: 'ここでは写真が撮れません。', romaji: 'Koko de wa shashin ga toremasen.', de: 'Hier kann man keine Fotos machen.' },
            { jp: '日本語が少し話せます。', romaji: 'Nihongo ga sukoshi hanasemasu.', de: 'Ich kann ein bisschen Japanisch sprechen.' },
          ],
          tip: 'Vergleich: ことができる vs. Potentialform — beide bedeuten „können", aber die Potentialform ist kürzer und natürlicher im gesprochenen Japanisch. 泳ぐことができる (formell, schriftlich) vs. 泳げる (kurz, alltäglich). Für den JLPT solltest du beide beherrschen.'
        }
      ]
    },

    // ===================== LEKTION 15 =====================
    {
      id: 'lesson-15',
      number: 15,
      title: 'ている — Mehr als Verlaufsform',
      subtitle: 'Was gerade passiert (und was schon passiert ist)',
      level: 'N4',
      intro: 'Du kennst ている vielleicht als „-ing" aus dem Englischen: 食べている = „ich esse gerade". Aber ている kann noch viel mehr — es beschreibt laufende Handlungen, resultierende Zustände, Gewohnheiten, Berufe und sogar Erfahrungen. Diese Vielseitigkeit macht ている zu einer der meistbenutzten Konstruktionen im Japanischen überhaupt. Wenn du natürlich klingen willst, musst du die verschiedenen Bedeutungen sicher unterscheiden können. Diese Lektion zeigt dir alle wichtigen Verwendungen mit vielen Beispielen.',
      sections: [
        {
          heading: 'Laufende Handlung (進行)',
          text: 'Die bekannteste Bedeutung: Etwas findet <strong>gerade jetzt statt</strong>. Wie das englische „-ing" oder das deutsche „gerade". Diese Verwendung ist intuitiv und der Einstiegspunkt für die meisten Lernenden. Beachte: In der Umgangssprache wird ている oft zu てる verkürzt (食べている → 食べてる).',
          examples: [
            { jp: '今、本を読んでいます。', romaji: 'Ima, hon o yonde imasu.', de: 'Ich lese gerade ein Buch.' },
            { jp: '雨が降っている。', romaji: 'Ame ga futte iru.', de: 'Es regnet (gerade).' },
            { jp: '電話で話しています。', romaji: 'Denwa de hanashite imasu.', de: 'Ich telefoniere gerade.' },
          ],
          tip: 'Die Verkürzung てる statt ている ist in der Umgangssprache Standard. 食べている → 食べてる, 読んでいる → 読んでる, している → してる. In der ます-Form: 食べています → 食べてます. Benutze die volle Form für formelle Situationen und Prüfungen.'
        },
        {
          heading: 'Resultierender Zustand (結果の状態)',
          text: 'Bei Verben, die einen <strong>Zustandswechsel</strong> beschreiben (öffnen, heiraten, ankommen, sterben, anziehen...), drückt ている den <strong>resultierenden Zustand</strong> aus — nicht die Handlung selbst. Das ist der wichtigste Unterschied zum Englischen „-ing" und der häufigste Stolperstein für Lernende. Die Handlung ist bereits abgeschlossen, und ている beschreibt, was danach ist.',
          examples: [
            { jp: '窓が開いている。', romaji: 'Mado ga aite iru.', de: 'Das Fenster ist offen. (nicht: öffnet sich gerade)' },
            { jp: '結婚しています。', romaji: 'Kekkon shite imasu.', de: 'Ich bin verheiratet. (nicht: ich heirate gerade)' },
            { jp: 'もう届いている。', romaji: 'Mō todoite iru.', de: 'Es ist schon angekommen. (Zustand: da)' },
          ],
          tip: 'Das ist der häufigste Stolperstein: 死んでいる heißt „ist tot" (Zustand), nicht „stirbt gerade". 座っている heißt „sitzt" (Zustand), nicht „setzt sich gerade hin". Ob ている eine Handlung oder einen Zustand beschreibt, hängt vom Verbtyp ab: <strong>Handlungsverben</strong> (essen, lesen, laufen) → laufende Handlung. <strong>Zustandswechselverben</strong> (ankommen, sterben, heiraten) → resultierender Zustand.'
        },
        {
          heading: 'Gewohnheit & Wiederholung (習慣)',
          text: 'ている kann auch eine <strong>regelmäßige Gewohnheit</strong> oder eine wiederkehrende Handlung ausdrücken. In diesem Fall geht es nicht darum, was gerade jetzt passiert, sondern was man regelmäßig tut. Zeitangaben wie 毎日 (jeden Tag), いつも (immer) oder 最近 (in letzter Zeit) signalisieren oft diese Bedeutung.',
          examples: [
            { jp: '毎朝ジョギングしています。', romaji: 'Maiasa jogingu shite imasu.', de: 'Ich jogge jeden Morgen. (Gewohnheit)' },
            { jp: 'あの店でいつも買い物している。', romaji: 'Ano mise de itsumo kaimono shite iru.', de: 'Ich kaufe immer in dem Laden ein.' },
            { jp: '最近、日本語を勉強している。', romaji: 'Saikin, nihongo o benkyō shite iru.', de: 'In letzter Zeit lerne ich Japanisch.' },
          ],
          tip: 'Unterscheide ている für Gewohnheit vs. einfache Gegenwart: 毎日走っている (ich laufe jeden Tag — betont die laufende Gewohnheit) vs. 毎日走る (ich laufe jeden Tag — allgemeine Aussage oder Vorhaben). ている macht die Gewohnheit lebendiger und betont, dass man es tatsächlich regelmäßig praktiziert.'
        },
        {
          heading: 'Beruf & Zugehörigkeit',
          text: 'Für Berufe, Wohnort und langfristige Zugehörigkeiten nutzt man ebenfalls ている. Hier beschreibt ている einen <strong>andauernden Lebensumstand</strong> — etwas, das nicht nur gerade jetzt, sondern über einen längeren Zeitraum gilt. Dies ist eine der natürlichsten Verwendungen von ている im Japanischen.',
          examples: [
            { jp: '大学で教えています。', romaji: 'Daigaku de oshiete imasu.', de: 'Ich unterrichte an der Uni. (= Das ist mein Job)' },
            { jp: '東京に住んでいます。', romaji: 'Tōkyō ni sunde imasu.', de: 'Ich wohne in Tokyo. (Dauerzustand)' },
            { jp: '日本の会社で働いている。', romaji: 'Nihon no kaisha de hataraite iru.', de: 'Ich arbeite bei einer japanischen Firma.' },
          ]
        },
        {
          heading: 'Erfahrung & Wissen (経験)',
          text: 'In Kombination mit bestimmten Verben kann ている auch ausdrücken, dass man etwas <strong>weiß oder kennt</strong>, weil man es erfahren oder gelernt hat. Das bekannteste Beispiel ist 知っている (wissen/kennen). Hier beschreibt ている den Zustand des „im Besitz von Wissen sein". Beachte: Die Verneinung ist 知らない (nicht 知っていない!) — eine der bekanntesten Ausnahmen im Japanischen.',
          examples: [
            { jp: 'その話は知っています。', romaji: 'Sono hanashi wa shitte imasu.', de: 'Diese Geschichte kenne ich.' },
            { jp: '田中さんを知っていますか。', romaji: 'Tanaka-san o shitte imasu ka.', de: 'Kennen Sie Herrn Tanaka?' },
            { jp: 'いいえ、知りません。', romaji: 'Iie, shirimasen.', de: 'Nein, ich kenne ihn nicht. (NICHT: 知っていません)' },
          ],
          tip: 'Die Verneinung von 知っている ist 知らない — niemals 知っていない. Das ist eine der wenigen festen Ausnahmen und wird in jedem JLPT-Test abgefragt. Auch 持っている (haben/besitzen) verhält sich ähnlich als Zustand: 車を持っている = „Ich habe ein Auto" (Dauerzustand des Besitzens).'
        }
      ]
    },

    // ===================== LEKTION 16 =====================
    {
      id: 'lesson-16',
      number: 16,
      title: 'そう, よう, らしい',
      subtitle: 'Wie die Dinge scheinen',
      level: 'N4/N3',
      intro: '„Es sieht so aus als ob...", „Anscheinend...", „Es scheint, dass..." — im Japanischen gibt es gleich mehrere Wege, Vermutungen und Einschätzungen auszudrücken, und jeder hat seine eigene, feine Nuance. Während man im Deutschen oft einfach „scheint" sagt und fertig, unterscheidet das Japanische sehr genau, <em>woher</em> deine Einschätzung kommt: Siehst du es mit eigenen Augen? Ziehst du eine logische Schlussfolgerung? Oder hast du es von jemandem gehört? Diese Unterscheidung mag anfangs pedantisch wirken, aber sie macht die Sprache unglaublich präzise — und sobald man das System einmal verstanden hat, wird es zur zweiten Natur.',
      sections: [
        {
          heading: '～そう — „Sieht aus als ob" (eigene Beobachtung)',
          text: 'そう hängt man an den <strong>Stamm</strong> von Verben und i-Adjektiven (also die Form ohne い bzw. ohne ます). Es drückt aus, was du <strong>mit eigenen Augen siehst oder unmittelbar erwartest</strong> — du stehst direkt vor der Situation und machst eine Einschätzung basierend auf dem visuellen Eindruck. Bei na-Adjektiven fällt das な weg und そう wird direkt angehängt. Wichtig ist: そう beschreibt den <em>Eindruck im Moment</em>, nicht eine überlegte Analyse.',
          examples: [
            { jp: '雨が降りそうです。', romaji: 'Ame ga furisō desu.', de: 'Es sieht nach Regen aus. (Ich sehe die dunklen Wolken.)' },
            { jp: 'このケーキはおいしそう！', romaji: 'Kono kēki wa oishisō!', de: 'Der Kuchen sieht lecker aus!' },
            { jp: '眠そうですね。', romaji: 'Nemusō desu ne.', de: 'Du siehst müde aus.' },
          ],
          tip: 'Aufpassen bei Sonderformen: いい wird zu よさそう (nicht いさそう!), und ない wird zu なさそう. Diese beiden Ausnahmen werden in der JLPT-Prüfung gerne abgefragt.'
        },
        {
          heading: 'Bildung von ～そう im Detail',
          text: 'Die Anschlussregeln für そう sind zum Glück recht systematisch. Bei <strong>Verben</strong> nimmst du den ます-Stamm: 降ります → 降り → 降りそう. Bei <strong>i-Adjektiven</strong> entfernst du das い: おいしい → おいし → おいしそう. Bei <strong>na-Adjektiven</strong> entfernst du das な: 元気な → 元気 → 元気そう. そう selbst verhält sich dann wie ein na-Adjektiv: du kannst そうな + Nomen sagen (おいしそうなケーキ) oder そうに + Verb (楽しそうに笑う).',
          examples: [
            { jp: 'おいしそうなラーメンを見つけた。', romaji: 'Oishisō na rāmen o mitsuketa.', de: 'Ich habe lecker aussehende Ramen gefunden. (そうな + Nomen)' },
            { jp: '子供たちが楽しそうに遊んでいる。', romaji: 'Kodomotachi ga tanoshisō ni asonde iru.', de: 'Die Kinder spielen fröhlich aussehend. (そうに + Verb)' },
            { jp: '彼は暇そうにしている。', romaji: 'Kare wa himasō ni shite iru.', de: 'Er sieht aus, als hätte er nichts zu tun.' }
          ]
        },
        {
          heading: '～ようだ / ～みたい — „Es scheint" (Schlussfolgerung)',
          text: 'ようだ (formell) und みたい (casual) drücken eine <strong>Schlussfolgerung</strong> aus, die auf Beobachtung, Nachdenken oder gesammelten Hinweisen basiert. Der Unterschied zu そう ist wichtig: Bei そう reagierst du spontan auf einen visuellen Eindruck, bei ようだ/みたい hast du Informationen zusammengetragen und ziehst daraus einen Schluss. ようだ folgt auf die Kurzform von Verben und Adjektiven; bei Nomen steht の davor (雨のようだ), bei na-Adjektiven な (静かなようだ). みたい ist die umgangssprachliche Variante und folgt ebenfalls auf die Kurzform, steht aber direkt nach Nomen und na-Adjektiven (雨みたい, 静かみたい) — nur eben lockerer.',
          examples: [
            { jp: '彼は忙しいようです。', romaji: 'Kare wa isogashii yō desu.', de: 'Er scheint beschäftigt zu sein. (Ich schließe das aus verschiedenen Hinweisen.)' },
            { jp: '誰もいないみたい。', romaji: 'Daremo inai mitai.', de: 'Es scheint, als wäre niemand da.' },
            { jp: '電車が遅れているようだ。', romaji: 'Densha ga okurete iru yō da.', de: 'Der Zug scheint Verspätung zu haben.' },
          ],
          tip: 'ようだ kann auch für Vergleiche verwendet werden: 雪のように白い (weiß wie Schnee). In diesem Fall bedeutet es „wie" und nicht „es scheint" — der Kontext macht den Unterschied klar.'
        },
        {
          heading: '～らしい — „Angeblich" (Hörensagen)',
          text: 'らしい drückt aus, dass du etwas <strong>von jemandem gehört hast</strong>, es aus einer Quelle weißt oder es eine allgemein verbreitete Information ist — nicht aus eigener Beobachtung. Es folgt direkt auf die Kurzform von Verben und Adjektiven, bei Nomen steht kein だ davor (also direkt: 雨らしい, nicht 雨だらしい). Wenn jemand sagt „Xらしい", signalisiert er deutlich: „Ich war nicht dabei, aber so habe ich es gehört." Das schafft eine gewisse Distanz zur Information und macht klar, dass man nicht persönlich dafür bürgt.',
          examples: [
            { jp: '明日は雨らしい。', romaji: 'Ashita wa ame rashii.', de: 'Morgen soll es angeblich regnen.' },
            { jp: 'あの店はおいしいらしいですよ。', romaji: 'Ano mise wa oishii rashii desu yo.', de: 'Das Restaurant soll gut sein, habe ich gehört.' },
            { jp: '田中さんは来月結婚するらしい。', romaji: 'Tanaka-san wa raigetsu kekkon suru rashii.', de: 'Tanaka heiratet angeblich nächsten Monat.' },
          ]
        },
        {
          heading: 'らしい als „typisch für"',
          text: 'Es gibt noch eine zweite Bedeutung von らしい, die man kennen sollte: An Nomen gehängt bedeutet es „typisch für" oder „so wie man es erwartet". In diesem Fall ist es kein Hörensagen, sondern eine Bewertung, ob etwas dem Ideal oder der Erwartung entspricht. Der Kontext macht immer klar, welche Bedeutung gemeint ist.',
          examples: [
            { jp: '彼女は女性らしい人だ。', romaji: 'Kanojo wa josei rashii hito da.', de: 'Sie ist eine typisch weibliche Person. (= entspricht dem Bild)' },
            { jp: '今日は春らしい天気ですね。', romaji: 'Kyō wa haru rashii tenki desu ne.', de: 'Heute ist typisches Frühlingswetter, oder?' },
            { jp: '子供らしい発想だね。', romaji: 'Kodomo rashii hassō da ne.', de: 'Das ist eine typisch kindliche Idee.' }
          ],
          tip: '„彼は男らしい" (Er ist männlich/maskulin) vs. „彼は男だらしい" (Angeblich ist er ein Mann) — das だ macht hier den entscheidenden Unterschied!'
        },
        {
          heading: 'Kurzvergleich',
          text: '<table class="lesson-compare-table"><thead><tr><th>Form</th><th>Basis</th><th>Bedeutung</th><th>Beispiel-Situation</th></tr></thead><tbody><tr><td><strong>～そう</strong></td><td>Was ich sehe</td><td>Sieht aus als ob... / gleich wird...</td><td>Du siehst den dunklen Himmel</td></tr><tr><td><strong>～ようだ / みたい</strong></td><td>Was ich folgere</td><td>Es scheint, dass...</td><td>Du bemerkst nassen Boden, geschlossene Schirme</td></tr><tr><td><strong>～らしい</strong></td><td>Was ich gehört habe</td><td>Angeblich... / Ich habe gehört...</td><td>Ein Kollege hat dir gesagt, es hat geregnet</td></tr></tbody></table>',
          examples: []
        },
        {
          heading: 'Verwechslungsgefahr: そうだ (Hörensagen)',
          text: 'Achtung, es gibt noch ein <strong>zweites そうだ</strong>, das komplett anders funktioniert! Wenn そうだ an die <strong>Kurzform</strong> (nicht den Stamm) gehängt wird, bedeutet es „Ich habe gehört, dass..." — also Hörensagen, ähnlich wie らしい. Der Unterschied: 降り<strong>そう</strong> (sieht aus, als würde es regnen — Stamm + そう) vs. 降る<strong>そうだ</strong> (ich habe gehört, es regnet — Kurzform + そうだ). Die Verwechslung dieser beiden Formen ist einer der häufigsten Fehler auf N4-Niveau.',
          examples: [
            { jp: '明日は雨が降るそうです。', romaji: 'Ashita wa ame ga furu sō desu.', de: 'Ich habe gehört, dass es morgen regnet. (Hörensagen-そう)' },
            { jp: '明日は雨が降りそうです。', romaji: 'Ashita wa ame ga furisō desu.', de: 'Es sieht so aus, als würde es morgen regnen. (Anschein-そう)' },
            { jp: 'あの映画はおもしろいそうだ。', romaji: 'Ano eiga wa omoshiroi sō da.', de: 'Ich habe gehört, der Film ist interessant. (Kurzform + そうだ)' }
          ],
          tip: 'Eselsbrücke: Stamm + そう = „sieht so aus" (Augen). Kurzform + そうだ = „habe gehört" (Ohren). Augen brauchen weniger Information (nur den Stamm), Ohren brauchen den ganzen Satz (Kurzform).'
        }
      ]
    },

    // ===================== LEKTION 17 =====================
    {
      id: 'lesson-17',
      number: 17,
      title: 'Relative Nebensätze',
      subtitle: 'Sätze, die Nomen beschreiben',
      level: 'N4/N3',
      intro: 'Im Deutschen sagt man „Das Buch, <em>das</em> ich gestern gekauft habe". Im Japanischen gibt es kein Relativpronomen — weder „der" noch „die" noch „das" noch „welcher". Stattdessen stellt man den beschreibenden Nebensatz einfach VOR das Nomen, direkt und ohne Umschweife. Das klingt anfangs radikal, ist aber erstaunlich elegant und logisch, wenn man es einmal verinnerlicht hat. Relative Nebensätze sind einer der wichtigsten Bausteine für komplexere Sätze, und wer sie beherrscht, kann plötzlich viel differenzierter auf Japanisch formulieren.',
      sections: [
        {
          heading: 'Das Grundprinzip',
          text: 'Ein ganzer Satz kann im Japanischen ein Nomen beschreiben, indem er <strong>direkt davor gestellt</strong> wird. Kein „der/die/das", kein Komma, kein Relativpronomen — einfach Nebensatz + Nomen. Das Verb im Nebensatz steht dabei <strong>immer in der Kurzform</strong> (also 買った statt 買いました). Stell dir den Nebensatz wie ein langes Adjektiv vor: So wie 大きい犬 (großer Hund) funktioniert, funktioniert auch 昨日買った本 (gestern-gekauftes Buch).',
          examples: [
            { jp: '昨日買った本', romaji: 'kinō katta hon', de: 'das Buch, das ich gestern gekauft habe' },
            { jp: '日本語を話す人', romaji: 'nihongo o hanasu hito', de: 'eine Person, die Japanisch spricht' },
            { jp: '母が作ったケーキ', romaji: 'haha ga tsukutta kēki', de: 'der Kuchen, den meine Mutter gemacht hat' },
          ],
          tip: 'Denk daran: Im Japanischen steht die Beschreibung IMMER vor dem Nomen. Das gilt für einzelne Adjektive (大きい猫) genauso wie für ganze Nebensätze (昨日見つけた猫). Es ist dasselbe Prinzip!'
        },
        {
          heading: 'In ganzen Sätzen',
          text: 'Der relative Nebensatz + Nomen wird dann ganz normal als Teil des Hauptsatzes verwendet — als Subjekt, Objekt oder in jeder anderen Rolle, die ein Nomen einnehmen kann. Die Partikel (は、が、を、に usw.) kommen nach dem Nomen, genau wie bei jedem anderen Nomen auch. Das Schöne ist: Sobald man den Nebensatz als Block erkennt, zerfällt auch ein langer Satz in übersichtliche Teile.',
          examples: [
            { jp: '昨日買った本はおもしろかった。', romaji: 'Kinō katta hon wa omoshirokatta.', de: 'Das Buch, das ich gestern gekauft habe, war interessant.' },
            { jp: '駅の前にある店で食べましょう。', romaji: 'Eki no mae ni aru mise de tabemashō.', de: 'Lass uns in dem Laden essen, der vor dem Bahnhof ist.' },
            { jp: '私が住んでいる町は小さいです。', romaji: 'Watashi ga sunde iru machi wa chiisai desu.', de: 'Die Stadt, in der ich wohne, ist klein.' },
          ]
        },
        {
          heading: 'Verschiedene Rollen des Nomens',
          text: 'Ein besonderer Aspekt japanischer Relativsätze: Das Nomen, das beschrieben wird, kann <strong>jede beliebige Rolle</strong> im Nebensatz einnehmen — Subjekt, Objekt, Ort, Zeit, Begleitung usw. Im Deutschen braucht man dafür verschiedene Relativpronomen (der, den, dem, in dem, mit dem...), im Japanischen ändert sich nichts an der Konstruktion. Das macht es gleichzeitig einfacher und verwirrend: einfacher, weil die Form immer gleich ist; verwirrend, weil man aus dem Kontext erschließen muss, welche Rolle das Nomen spielt.',
          examples: [
            { jp: '田中さんが作った料理', romaji: 'Tanaka-san ga tsukutta ryōri', de: 'das Essen, das Tanaka gemacht hat (Nomen = Objekt im Nebensatz)' },
            { jp: '料理を作った人', romaji: 'ryōri o tsukutta hito', de: 'die Person, die das Essen gemacht hat (Nomen = Subjekt im Nebensatz)' },
            { jp: '友達と行ったレストラン', romaji: 'tomodachi to itta resutoran', de: 'das Restaurant, in das ich mit Freunden gegangen bin (Nomen = Ort)' },
          ]
        },
        {
          heading: 'Wichtige Regeln',
          text: '<ul class="lesson-rules"><li><strong>Kurzform vor dem Nomen:</strong> Im Nebensatz steht immer die Kurzform (食べた, nicht 食べました). Das ist nicht verhandelbar — selbst wenn der Hauptsatz in ます-Form steht.</li><li><strong>は wird zu が:</strong> Das Subjekt im Nebensatz wird mit が markiert, nicht mit は. Das Themenpartikel は gehört in den Hauptsatz, nicht in den Nebensatz.</li><li><strong>Verschachtelung möglich:</strong> Man kann mehrere Nebensätze stapeln — aber Vorsicht, das wird schnell unübersichtlich. In der Alltagssprache beschränkt man sich meist auf ein bis zwei Ebenen.</li><li><strong>こと und の:</strong> Mit ～たこと und ～ること kann man ganze Sätze zu Nomen machen: 日本に行ったこと = „die Tatsache, dass ich nach Japan gefahren bin".</li></ul>',
          examples: [
            { jp: '友達がくれた花はきれいだ。', romaji: 'Tomodachi ga kureta hana wa kirei da.', de: 'Die Blumen, die mir mein Freund gegeben hat, sind schön.' },
            { jp: '先週見た映画の名前を忘れた。', romaji: 'Senshū mita eiga no namae o wasureta.', de: 'Ich habe den Namen des Films vergessen, den ich letzte Woche gesehen habe.' },
            { jp: '日本に行ったことがありますか。', romaji: 'Nihon ni itta koto ga arimasu ka.', de: 'Warst du schon mal in Japan? (wörtl.: Gibt es die Tatsache, dass du nach Japan gingst?)' },
          ],
          tip: 'Tipp zum Lesen langer Sätze: Suche zuerst das Hauptnomen — alles davor ist der Nebensatz, der es beschreibt. Dann finde das Hauptverb am Satzende. Zwischen dem beschriebenen Nomen und dem Hauptverb steckt der Kern des Satzes.'
        },
        {
          heading: 'Häufige Muster im Alltag',
          text: 'Bestimmte Kombinationen aus Nebensatz + Nomen tauchen so häufig auf, dass sie fast wie feste Wendungen funktionieren. Es lohnt sich, diese Muster zu verinnerlichen, weil sie in Gesprächen und Texten ständig vorkommen. Besonders ～たことがある (Erfahrung), ～ているところ (gerade dabei sein) und ～たばかり (gerade erst) sind essentiell.',
          examples: [
            { jp: '今読んでいるところです。', romaji: 'Ima yonde iru tokoro desu.', de: 'Ich bin gerade dabei, es zu lesen.' },
            { jp: '日本に来たばかりの学生', romaji: 'Nihon ni kita bakari no gakusei', de: 'ein Student, der gerade erst nach Japan gekommen ist' },
            { jp: 'さっき食べたばかりなのに、もうお腹がすいた。', romaji: 'Sakki tabeta bakari na noni, mō onaka ga suita.', de: 'Obwohl ich gerade erst gegessen habe, habe ich schon wieder Hunger.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 18 =====================
    {
      id: 'lesson-18',
      number: 18,
      title: 'ように & ために',
      subtitle: 'Ziele und Absichten',
      level: 'N4/N3',
      intro: '„Um ... zu" — ein einfaches Konzept im Deutschen, das im Japanischen je nach Situation ganz unterschiedlich ausgedrückt wird. Die Kernfrage ist: Hast du die direkte Kontrolle über das Ziel, oder strebst du einen Zustand an, der sich nur indirekt erreichen lässt? ために steht für bewusste, willentliche Absichten — du handelst gezielt. ように steht für Zustände, Fähigkeiten und Ergebnisse, die man anstrebt, aber nicht direkt erzwingen kann. Dieses Konzept ist nicht nur grammatisch relevant, sondern verrät auch etwas über die japanische Denkweise: Man unterscheidet klar zwischen dem, was man selbst tut, und dem, was sich ergibt.',
      sections: [
        {
          heading: 'ために — „Um zu" (bewusste Absicht)',
          text: 'ために wird mit der <strong>Wörterbuchform</strong> (Kurzform Gegenwart, positiv) verwendet und drückt ein <strong>bewusstes, willentliches Ziel</strong> aus. Das Subjekt beider Satzteile ist typischerweise dasselbe: Ich tue X, um Y zu erreichen. Das Verb vor ために beschreibt dabei immer eine <strong>kontrollierbare Handlung</strong> — etwas, das du aktiv tun oder lassen kannst. ために kann auch mit Nomen verwendet werden, dann mit の davor (家族<strong>の</strong>ために).',
          examples: [
            { jp: '日本語を勉強するために、日本に来ました。', romaji: 'Nihongo o benkyō suru tame ni, Nihon ni kimashita.', de: 'Ich bin nach Japan gekommen, um Japanisch zu lernen.' },
            { jp: '試験に受かるために、毎日勉強しています。', romaji: 'Shiken ni ukaru tame ni, mainichi benkyō shite imasu.', de: 'Ich lerne jeden Tag, um die Prüfung zu bestehen.' },
            { jp: '家族のために働いています。', romaji: 'Kazoku no tame ni hataraite imasu.', de: 'Ich arbeite für meine Familie. (Nomen + のために)' },
          ],
          tip: 'ために klingt sehr zielstrebig und entschlossen. Wenn du es benutzt, signalisierst du: „Ich habe ein konkretes Ziel und handle bewusst darauf hin."'
        },
        {
          heading: 'ように — „Damit" / „So dass" (Zustandsziel)',
          text: 'ように wird verwendet, wenn das Ziel ein <strong>Zustand oder eine Fähigkeit</strong> ist — etwas, das man nicht direkt kontrolliert oder das sich als Ergebnis einstellen soll. Deshalb steht vor ように häufig die <strong>Potentialform</strong> (話せる, 読める) oder die <strong>negative Form</strong> (忘れない, 遅刻しない). Der Sprecher hat bei ように weniger direkte Kontrolle über das Ergebnis — er tut etwas in der <em>Hoffnung</em>, dass ein bestimmter Zustand eintritt. Das macht ように weicher und indirekter als ために.',
          examples: [
            { jp: '日本語が話せるように、毎日練習しています。', romaji: 'Nihongo ga hanaseru yō ni, mainichi renshū shite imasu.', de: 'Ich übe jeden Tag, damit ich Japanisch sprechen kann.' },
            { jp: '遅刻しないように、早く起きました。', romaji: 'Chikoku shinai yō ni, hayaku okimashita.', de: 'Ich bin früh aufgestanden, damit ich nicht zu spät komme.' },
            { jp: '忘れないように、メモしました。', romaji: 'Wasurenai yō ni, memo shimashita.', de: 'Ich habe es aufgeschrieben, damit ich es nicht vergesse.' },
          ]
        },
        {
          heading: 'ために vs. ように — Der Unterschied auf den Punkt',
          text: 'Die Kernfrage ist immer: <strong>Kontrollierst du das Ergebnis direkt?</strong> Wenn ja → ために. Wenn du nur die Bedingungen dafür schaffst → ように. Ein konkretes Beispiel: „Um Japanisch zu lernen" = 日本語を勉強する<strong>ために</strong> (Lernen ist eine bewusste Handlung). „Damit ich Japanisch sprechen kann" = 日本語が話せる<strong>ように</strong> (Sprechen-Können ist ein Zustand, der sich einstellt). Dieser Unterschied mag subtil erscheinen, aber er ist für natürlich klingendes Japanisch absolut zentral.',
          examples: [
            { jp: '痩せるために、運動しています。', romaji: 'Yaseru tame ni, undō shite imasu.', de: 'Ich treibe Sport, um abzunehmen. (Aktives Ziel)' },
            { jp: '太らないように、野菜を食べている。', romaji: 'Futoranai yō ni, yasai o tabete iru.', de: 'Ich esse Gemüse, damit ich nicht zunehme. (Vermeidung eines Zustands)' }
          ],
          tip: 'Faustregel: Steht vor der Ziel-Konstruktion eine <strong>Potentialform</strong> oder <strong>ない</strong>? Dann ist es fast immer ように. Steht dort ein normales Willensverb in der Grundform? Dann ために.'
        },
        {
          heading: 'ようになる — „Es kommt dazu, dass..."',
          text: 'ようになる beschreibt eine <strong>allmähliche Veränderung</strong> — einen Übergang von einem Zustand in einen anderen. Etwas, das man vorher nicht konnte, kann man jetzt; etwas, das man vorher nicht getan hat, tut man jetzt regelmäßig. Es ist kein plötzlicher Wechsel, sondern ein Prozess, der sich über Zeit vollzogen hat. Das Gegenstück ist ようにする, das eine bewusste Anstrengung beschreibt: „Ich achte darauf, dass...".',
          examples: [
            { jp: '漢字が読めるようになりました。', romaji: 'Kanji ga yomeru yō ni narimashita.', de: 'Ich kann jetzt Kanji lesen. (Vorher konnte ich es nicht.)' },
            { jp: '毎日運動するようになった。', romaji: 'Mainichi undō suru yō ni natta.', de: 'Ich habe angefangen, jeden Tag Sport zu machen.' },
            { jp: '日本の食べ物をよく食べるようになった。', romaji: 'Nihon no tabemono o yoku taberu yō ni natta.', de: 'Inzwischen esse ich oft japanisches Essen.' },
          ]
        },
        {
          heading: 'ようにする — „Darauf achten, dass..."',
          text: 'Während ようになる eine eingetretene Veränderung beschreibt, drückt ようにする eine <strong>bewusste Anstrengung oder Gewohnheit</strong> aus. Es bedeutet: „Ich achte darauf / bemühe mich, dass...". Diese Form ist im Alltag extrem nützlich, um gute Vorsätze oder Gewohnheiten auszudrücken. In der ている-Form (ようにしている) beschreibt es eine laufende Gewohnheit.',
          examples: [
            { jp: '毎日野菜を食べるようにしています。', romaji: 'Mainichi yasai o taberu yō ni shite imasu.', de: 'Ich achte darauf, jeden Tag Gemüse zu essen.' },
            { jp: '遅刻しないようにしている。', romaji: 'Chikoku shinai yō ni shite iru.', de: 'Ich achte darauf, nicht zu spät zu kommen.' },
            { jp: 'なるべく日本語を使うようにしています。', romaji: 'Narubeku nihongo o tsukau yō ni shite imasu.', de: 'Ich bemühe mich, möglichst Japanisch zu benutzen.' }
          ],
          tip: 'ようになった = „Es hat sich so ergeben, dass..." (Ergebnis). ようにしている = „Ich achte darauf, dass..." (bewusste Mühe). Beides ähnlich, aber der Blickwinkel ist völlig anders!'
        }
      ]
    },

    // ===================== LEKTION 19 =====================
    {
      id: 'lesson-19',
      number: 19,
      title: 'という & って',
      subtitle: 'Zitieren, Erklären, Benennen',
      level: 'N4/N3',
      intro: '„Man sagt, dass...", „Das heißt...", „Ich habe gehört, dass..." — diese Konstruktionen tauchen im Japanischen buchstäblich überall auf, vom formellen Geschäftsbrief bis zum lässigen Gespräch unter Freunden. Die Partikel と ist das Bindeglied, das Zitate, Gedanken, Namen und Erklärungen an den Rest des Satzes anschließt. In Kombination mit 言う (sagen), 思う (denken) und anderen Verben entsteht ein unglaublich flexibles System. Und dann gibt es noch って — die lässige Kurzform, die in der gesprochenen Sprache allgegenwärtig ist und die du garantiert in jedem Anime, jeder Serie und jedem Alltagsgespräch hören wirst.',
      sections: [
        {
          heading: 'と言う — Wörtliches und indirektes Zitat',
          text: 'と言う (to iu) ist die grundlegende Konstruktion, um <strong>Gesagtes wiederzugeben</strong>. Für direkte Zitate setzt man das Gesagte in japanische Anführungszeichen 「」, für indirekte Zitate lässt man sie weg. In beiden Fällen steht vor と die <strong>Kurzform</strong>. Beachte: Im indirekten Zitat passt man die Perspektive an (wie im Deutschen: „Ich komme" → Er sagte, <em>er</em> komme). Diese Konstruktion bildet die Basis für viele erweiterte Ausdrücke, die wir gleich sehen werden.',
          examples: [
            { jp: '「暑い」と言いました。', romaji: '„Atsui" to iimashita.', de: 'Er/sie sagte: „Es ist heiß." (Direktes Zitat)' },
            { jp: '明日来ると言った。', romaji: 'Ashita kuru to itta.', de: 'Er/sie hat gesagt, dass er/sie morgen kommt. (Indirektes Zitat)' },
            { jp: '母は「早く寝なさい」と言いました。', romaji: 'Haha wa „hayaku nenasai" to iimashita.', de: 'Meine Mutter sagte: „Geh früh ins Bett!"' },
          ]
        },
        {
          heading: 'という — „Das heißt" / „Namens" / „So genannt"',
          text: 'という (to iu) in seiner attributiven Form dient dazu, <strong>etwas zu benennen, zu definieren oder zu erklären</strong>. Es verbindet einen Namen, einen Begriff oder eine Beschreibung mit dem Nomen, das es näher bestimmt. Besonders nützlich ist die Kombination ということ (die Tatsache, dass...) und というのは (was X betrifft / X bedeutet...). Diese Formen begegnen dir in Texten und Gesprächen ständig, besonders wenn Dinge erklärt oder neue Konzepte eingeführt werden.',
          examples: [
            { jp: '「桜」という花を知っていますか。', romaji: '„Sakura" to iu hana o shitte imasu ka.', de: 'Kennst du die Blume namens „Sakura"?' },
            { jp: 'ラーメンという食べ物', romaji: 'rāmen to iu tabemono', de: 'ein Essen namens Ramen' },
            { jp: '彼が来ないということは知らなかった。', romaji: 'Kare ga konai to iu koto wa shiranakatta.', de: 'Ich wusste nicht, dass er nicht kommt. (ということ = die Tatsache, dass)' },
          ],
          tip: 'ということ ist einer der nützlichsten Ausdrücke überhaupt. Er verwandelt einen ganzen Satz in ein Nomen: „die Tatsache/Sache, dass...". Absolut unverzichtbar ab N4-Niveau.'
        },
        {
          heading: 'って — Die Allzweck-Kurzform',
          text: 'って (tte) ist die <strong>gesprochene Kurzform</strong> von と und という. Es ist unglaublich vielseitig: Es ersetzt と言う (Zitat), という (Benennung), は (Thema) und sogar というのは (Erklärung) — je nach Kontext. In der Umgangssprache ist って so allgegenwärtig, dass man kaum einen Satz hört, in dem es nicht vorkommt. Es macht die Sprache natürlicher, schneller und lockerer. Anfangs mag es verwirrend sein, weil って so viel bedeuten kann, aber der Kontext klärt fast immer die Bedeutung.',
          examples: [
            { jp: '明日テストだって。', romaji: 'Ashita tesuto da tte.', de: 'Morgen ist angeblich Test. (Hörensagen = と言っていた)' },
            { jp: 'ラーメンって何？', romaji: 'Rāmen tte nani?', de: 'Was ist Ramen? (= ラーメンというのは何?)' },
            { jp: '田中さんって優しいよね。', romaji: 'Tanaka-san tte yasashii yo ne.', de: 'Tanaka ist ja echt nett, oder? (って als Themenmarkierer)' },
          ],
          tip: 'って ist extrem häufig in der Umgangssprache. Wenn du japanische Untertitel liest oder Anime schaust, wirst du es in fast jedem Dialog hören. Gewöhne dich daran, es als „flexibles Universalwerkzeug" zu sehen!'
        },
        {
          heading: 'と思う — „Ich denke, dass..."',
          text: 'と思う (to omou) drückt die <strong>eigene Meinung oder Einschätzung</strong> aus. Vor と steht immer die Kurzform. Ein wichtiger kultureller Punkt: と思います wird im Japanischen sehr häufig verwendet, auch bei Aussagen, die im Deutschen als Fakt formuliert würden. Es macht die Aussage weicher und weniger absolut — eine wichtige soziale Funktion in einer Kultur, die direkte Konfrontation vermeidet. Die ている-Form (と思っている) beschreibt eine andauernde Überzeugung, während と思う eher einen spontanen Gedanken wiedergibt.',
          examples: [
            { jp: '明日は雨だと思います。', romaji: 'Ashita wa ame da to omoimasu.', de: 'Ich denke, morgen regnet es.' },
            { jp: 'この映画はおもしろいと思う。', romaji: 'Kono eiga wa omoshiroi to omou.', de: 'Ich finde diesen Film interessant.' },
            { jp: '日本に行きたいと思っています。', romaji: 'Nihon ni ikitai to omotte imasu.', de: 'Ich denke daran, nach Japan zu fahren. (Laufender Gedanke/Wunsch)' },
          ],
          tip: '„Ich glaube nicht, dass..." = ～ないと思う (die Verneinung steht VOR と思う, nicht danach). ～と思わない (ich denke nicht) klingt dagegen viel stärker und ablehnender.'
        },
        {
          heading: 'Weitere と-Konstruktionen',
          text: 'Die Partikel と in ihrer Zitierfunktion beschränkt sich nicht auf 言う und 思う. Es gibt eine ganze Reihe von Verben, die mit と kombiniert werden und jeweils eine andere Nuance ausdrücken. Diese Konstruktionen sind ab N4/N3 absolut essentiell und machen deine Ausdrucksweise viel reichhaltiger und natürlicher.',
          examples: [
            { jp: '明日テストがあると聞きました。', romaji: 'Ashita tesuto ga aru to kikimashita.', de: 'Ich habe gehört, dass morgen ein Test ist. (と聞く = hören, dass)' },
            { jp: '将来医者になろうと決めた。', romaji: 'Shōrai isha ni narō to kimeta.', de: 'Ich habe beschlossen, in Zukunft Arzt zu werden. (と決める = beschließen)' },
            { jp: '彼に手伝ってほしいと頼んだ。', romaji: 'Kare ni tetsudatte hoshii to tanonda.', de: 'Ich habe ihn gebeten, mir zu helfen. (と頼む = bitten)' },
          ]
        }
      ]
    },

    // ===================== LEKTION 20 =====================
    {
      id: 'lesson-20',
      number: 20,
      title: 'Respektsprache: Grundlagen',
      subtitle: 'Keigo ohne Panik',
      level: 'N4/N3',
      intro: 'Keigo — das Wort allein lässt Japanisch-Lernende erschaudern. Es ist das sprachliche System, das soziale Hierarchien, Höflichkeit und Respekt in der japanischen Sprache abbildet. Aber keine Panik: Die Grundzüge sind gar nicht so wild, wie ihr Ruf vermuten lässt. Im Grunde geht es um ein einziges Prinzip — den Gesprächspartner sprachlich „hochzuheben" und sich selbst „zu senken". Wenn du dieses Konzept verinnerlicht hast, ergibt der Rest logischen Sinn. Hier bekommst du einen entspannten Einstieg in die drei Höflichkeitsstufen, mit den wichtigsten Verben und Mustern, die du im Alltag tatsächlich brauchst.',
      sections: [
        {
          heading: 'Die drei Ebenen',
          text: 'Japanisch hat drei Höflichkeitsregister, die zusammen das Keigo-System bilden. Du kennst bereits die erste Ebene — die です/ます-Form, die du seit den ersten Lektionen benutzt. Die anderen beiden Ebenen sind spezieller und kommen vor allem im beruflichen Umfeld, im Kundenkontakt und in formellen Situationen zum Einsatz. Das Schöne ist: Du musst nicht alle drei gleichzeitig beherrschen. Die meisten Japaner selbst finden Keigo schwierig und machen Fehler damit!<ul class="lesson-rules"><li><strong>丁寧語 (teineigo)</strong> — Höfliche Sprache: です/ます-Formen. Die Basisebene der Höflichkeit, die du schon kannst. Damit kommst du im Alltag problemlos zurecht.</li><li><strong>尊敬語 (sonkeigo)</strong> — Respektsprache: Hebt die Handlungen des Gesprächspartners oder einer dritten Person sprachlich „hoch". Benutzt man gegenüber Vorgesetzten, Kunden, Älteren.</li><li><strong>謙譲語 (kenjōgo)</strong> — Bescheidenheitssprache: Senkt die eigenen Handlungen sprachlich „ab". Man macht sich selbst klein, um den anderen relativ größer erscheinen zu lassen.</li></ul>',
          examples: [],
          tip: 'Stell dir eine Bühne vor: 尊敬語 hebt den anderen auf ein Podest. 謙譲語 lässt dich selbst eine Stufe hinuntersteigen. In beiden Fällen vergrößert sich der Höhenunterschied — und genau das ist der Respekt.'
        },
        {
          heading: '丁寧語 — Die Basis, die du schon kannst',
          text: 'Die gute Nachricht zuerst: Die wichtigste Höflichkeitsebene beherrschst du bereits! です und ます sind 丁寧語 (teineigo), die „höfliche Sprache". Sie ist die Standardform, die du in Geschäften, mit Fremden und in den meisten Alltagssituationen verwendest. Alles, was darüber hinausgeht (尊敬語 und 謙譲語), ist eine Erweiterung für besonders formelle Kontexte.',
          examples: [
            { jp: '明日は会議があります。', romaji: 'Ashita wa kaigi ga arimasu.', de: 'Morgen gibt es ein Meeting. (ます-Form = höflich)' },
            { jp: 'それはいい考えですね。', romaji: 'Sore wa ii kangae desu ne.', de: 'Das ist eine gute Idee. (です = höflich)' },
            { jp: 'すみません、駅はどこですか。', romaji: 'Sumimasen, eki wa doko desu ka.', de: 'Entschuldigung, wo ist der Bahnhof? (Höfliche Alltagssprache)' }
          ]
        },
        {
          heading: '尊敬語 — Den anderen hochheben',
          text: 'Man benutzt Respektsprache, wenn man über die <strong>Handlungen anderer</strong> — Kunden, Vorgesetzte, Ältere, Personen, denen man Respekt zollt — spricht. Es gibt dabei zwei Wege: Erstens <strong>spezielle Respekt-Verben</strong>, die komplett andere Wörter sind (いらっしゃる statt いる). Zweitens das <strong>allgemeine Muster お + ます-Stamm + になる</strong>, das mit fast jedem Verb funktioniert. Zusätzlich kann auch die <strong>Passivform</strong> als milde Respektform verwendet werden — das ist die einfachste Stufe und ein guter Einstieg.',
          examples: [
            { jp: '先生はもう帰られました。', romaji: 'Sensei wa mō kaeraremashita.', de: 'Der Lehrer ist schon gegangen. (Passivform als Respekt)' },
            { jp: '社長はこちらにいらっしゃいます。', romaji: 'Shachō wa kochira ni irasshaimasu.', de: 'Der Firmenchef ist hier. (いらっしゃる = sein/gehen/kommen, respektvoll)' },
            { jp: '何を召し上がりますか。', romaji: 'Nani o meshiagarimasu ka.', de: 'Was möchten Sie essen/trinken? (召し上がる = essen/trinken, respektvoll)' },
          ],
          tip: 'Das Muster お + ます-Stamm + になる ist dein Joker! Es funktioniert mit fast jedem Verb: お読みになる (lesen), お使いになる (benutzen), お待ちになる (warten)... Damit kannst du auch Verben respektvoll machen, für die es kein spezielles Respekt-Verb gibt.'
        },
        {
          heading: '謙譲語 — Sich selbst senken',
          text: 'Bescheidenheitssprache benutzt man für <strong>die eigenen Handlungen</strong> gegenüber Höhergestellten. Indem du dich sprachlich „kleiner machst", drückst du indirekt Respekt für den anderen aus. Auch hier gibt es <strong>spezielle Bescheidenheits-Verben</strong> (伺う statt 行く/聞く) und ein <strong>allgemeines Muster: お + ます-Stamm + する</strong>. Wichtig: 謙譲語 verwendet man nur für die <em>eigenen</em> Handlungen oder die Handlungen der eigenen Gruppe (z.B. „Mein Chef kommt" — wenn du mit einem Kunden sprichst, benutzt du für deinen Chef 謙譲語, weil er zu deiner Gruppe gehört).',
          examples: [
            { jp: '明日、伺います。', romaji: 'Ashita, ukagaimasu.', de: 'Ich werde morgen vorbeikommen. (伺う = gehen/fragen, bescheiden)' },
            { jp: '資料を拝見しました。', romaji: 'Shiryō o haiken shimashita.', de: 'Ich habe die Unterlagen eingesehen. (拝見する = sehen, bescheiden)' },
            { jp: '私が参ります。', romaji: 'Watashi ga mairimasu.', de: 'Ich werde kommen/gehen. (参る = gehen/kommen, bescheiden)' },
          ],
          tip: 'Wichtige Falle: 謙譲語 niemals für die Handlungen anderer verwenden! Zu sagen „Der Kunde 参ります" wäre ein grober Fehler — du würdest den Kunden „erniedrigen" statt zu respektieren.'
        },
        {
          heading: 'Die wichtigsten Keigo-Paare',
          text: 'Diese Tabelle zeigt die gebräuchlichsten Verben in allen drei Stufen. Es lohnt sich, diese Paare als feste Einheiten zu lernen, denn sie kommen im Alltag ständig vor — bei der Arbeit, in Geschäften, in formellen E-Mails und sogar in der Bahn. Die speziellen Keigo-Verben sind historisch gewachsen und folgen keinem erkennbaren Muster — man muss sie einfach auswendig lernen.<table class="lesson-compare-table"><thead><tr><th>Normal</th><th>尊敬語 (Respekt)</th><th>謙譲語 (Bescheiden)</th></tr></thead><tbody><tr><td>行く / 来る</td><td>いらっしゃる</td><td>参る / 伺う</td></tr><tr><td>いる</td><td>いらっしゃる</td><td>おる</td></tr><tr><td>食べる / 飲む</td><td>召し上がる</td><td>いただく</td></tr><tr><td>言う</td><td>おっしゃる</td><td>申す</td></tr><tr><td>見る</td><td>ご覧になる</td><td>拝見する</td></tr><tr><td>する</td><td>なさる</td><td>いたす</td></tr><tr><td>知っている</td><td>ご存じだ</td><td>存じている</td></tr><tr><td>くれる</td><td>くださる</td><td>—</td></tr><tr><td>あげる</td><td>—</td><td>差し上げる</td></tr><tr><td>もらう</td><td>—</td><td>いただく</td></tr></tbody></table>',
          examples: []
        },
        {
          heading: 'Keigo im Alltag — Wo du es hörst',
          text: 'Auch wenn du Keigo nicht aktiv verwenden musst, wirst du es <strong>ständig passiv hören</strong>. In Geschäften, Restaurants, Bahnhöfen und Hotels werden dir Keigo-Formen begegnen. Es lohnt sich daher, die häufigsten Floskeln zu erkennen. Viele dieser Sätze sind so standardisiert, dass sie fast wie feste Redewendungen funktionieren — die Mitarbeiter verwenden sie automatisch, ohne über die grammatische Struktur nachzudenken.',
          examples: [
            { jp: 'いらっしゃいませ！', romaji: 'Irasshaimase!', de: 'Willkommen! (Hörst du in jedem Geschäft und Restaurant.)' },
            { jp: '少々お待ちください。', romaji: 'Shōshō omachi kudasai.', de: 'Bitte warten Sie einen Moment.' },
            { jp: 'こちらでよろしいでしょうか。', romaji: 'Kochira de yoroshii deshō ka.', de: 'Ist das hier in Ordnung für Sie? (よろしい = höfliches いい)' },
          ]
        },
        {
          heading: 'Häufige Anfängerfehler',
          text: 'Keigo hat einige typische Stolperfallen, die selbst Japaner manchmal falsch machen. Die folgenden Fehler sind besonders verbreitet — wenn du sie vermeidest, bist du vielen Lernenden schon voraus. Das Grundprinzip lautet: 尊敬語 für die Handlungen <em>anderer</em>, 謙譲語 für die <em>eigenen</em> Handlungen. Wer das vertauscht, bewirkt das Gegenteil des beabsichtigten Respekts.',
          examples: [
            { jp: '✗ 先生が申しました', romaji: 'Sensei ga mōshimashita.', de: 'Falsch! 申す ist bescheiden — damit senkst du den Lehrer.' },
            { jp: '✓ 先生がおっしゃいました', romaji: 'Sensei ga osshaimashita.', de: 'Richtig! おっしゃる ist respektvoll — der Lehrer wird hochgehoben.' },
            { jp: '✗ 私がいらっしゃいます', romaji: 'Watashi ga irasshaimasu.', de: 'Falsch! いらっしゃる ist Respektsprache — damit hebst du dich selbst hoch.' },
          ],
          tip: 'Fürs Erste reicht es völlig, wenn du die です/ます-Form sicher beherrschst und die häufigsten Keigo-Wörter erkennst, wenn du sie hörst. Aktiv verwenden musst du Keigo erst, wenn du in einem japanischen Unternehmen arbeitest oder sehr formelle Situationen meistern willst. Die meisten Japaner werden es sehr schätzen, wenn du überhaupt die ます-Form korrekt benutzt!'
        }
      ]
    },

    // ===================== LEKTION 21 =====================
    {
      id: 'lesson-21',
      number: 21,
      title: '～ようにする & ～ようになる',
      subtitle: 'Gewohnheiten und Veränderungen',
      level: 'N3',
      intro: 'Japanisch hat zwei elegante Konstruktionen, um über Veränderungen zu sprechen: ようにする drückt eine bewusste Anstrengung aus, etwas zu ändern — „Ich achte darauf, dass..." — während ようになる eine natürlich eingetretene Veränderung beschreibt — „Es kam so weit, dass...". Die beiden sind ein perfektes Paar: ようにする ist die Absicht, ようになる ist das Ergebnis. Wer den Unterschied versteht, kann auf Japanisch erstaunlich nuanciert über persönliche Entwicklung, Gewohnheiten und Lebensveränderungen sprechen.',
      sections: [
        {
          heading: 'ようにする — Bewusste Anstrengung',
          text: 'ようにする drückt aus, dass man sich <strong>bewusst bemüht</strong>, ein bestimmtes Verhalten beizubehalten oder zu ändern. Es geht nicht darum, etwas einmal zu tun, sondern um eine <strong>dauerhafte Anstrengung</strong> oder eine neue Gewohnheit. Im Deutschen am besten übersetzt mit „Ich achte darauf, dass..." oder „Ich versuche, ... zu machen."',
          examples: [
            { jp: '毎日野菜を食べるようにしている。', romaji: 'Mainichi yasai o taberu yō ni shite iru.', de: 'Ich achte darauf, jeden Tag Gemüse zu essen.' },
            { jp: 'なるべく早く寝るようにしています。', romaji: 'Narubeku hayaku neru yō ni shite imasu.', de: 'Ich versuche, möglichst früh schlafen zu gehen.' },
            { jp: '遅刻しないようにしてください。', romaji: 'Chikoku shinai yō ni shite kudasai.', de: 'Bitte achten Sie darauf, nicht zu spät zu kommen.' }
          ],
          tip: 'ようにしている (Verlaufsform) = eine laufende Gewohnheit. ようにした (Vergangenheit) = man hat sich entschieden, etwas von nun an zu tun.'
        },
        {
          heading: 'ようになる — Natürliche Veränderung',
          text: 'ようになる beschreibt eine <strong>Veränderung, die sich natürlich ergeben hat</strong> — eine Fähigkeit, die man erworben hat, oder ein Zustand, der sich entwickelt hat. Im Deutschen: „Es kam dazu, dass..." oder „Ich kann jetzt...". Im Gegensatz zu ようにする ist hier kein aktives Bemühen im Vordergrund — die Veränderung ist einfach passiert.',
          examples: [
            { jp: '日本語が少し話せるようになった。', romaji: 'Nihongo ga sukoshi hanaseru yō ni natta.', de: 'Ich kann jetzt ein bisschen Japanisch sprechen. (Es hat sich entwickelt.)' },
            { jp: '子供がピーマンを食べるようになった。', romaji: 'Kodomo ga pīman o taberu yō ni natta.', de: 'Das Kind isst jetzt Paprika. (Früher nicht, jetzt schon.)' },
            { jp: '最近よく眠れるようになりました。', romaji: 'Saikin yoku nemureru yō ni narimashita.', de: 'In letzter Zeit kann ich gut schlafen. (Früher nicht.)' }
          ]
        },
        {
          heading: 'Das Paar im Vergleich',
          text: 'Der Unterschied ist im Kern einfach: <strong>ようにする = Absicht</strong> (ich bemühe mich), <strong>ようになる = Ergebnis</strong> (es hat sich ergeben). Oft erzählt man beides in einer Geschichte: Zuerst die Anstrengung, dann das Ergebnis.',
          examples: [
            { jp: '毎日練習するようにした。', romaji: 'Mainichi renshū suru yō ni shita.', de: 'Ich habe mich entschieden, jeden Tag zu üben. (Absicht)' },
            { jp: 'そのおかげで上手に弾けるようになった。', romaji: 'Sono okage de jōzu ni hikeru yō ni natta.', de: 'Dadurch kann ich jetzt gut spielen. (Ergebnis)' },
            { jp: '甘いものを食べないようにしている。', romaji: 'Amai mono o tabenai yō ni shite iru.', de: 'Ich achte darauf, keine Süßigkeiten zu essen. (Absicht)' },
          ]
        },
        {
          heading: 'Verneinung: ～ないようにする / ～なくなる',
          text: 'Um auszudrücken, dass man etwas <strong>nicht mehr tut</strong> oder <strong>darauf achtet, etwas zu unterlassen</strong>, gibt es zwei wichtige Formen. ～ないようにする = „Ich achte darauf, es NICHT zu tun." ～なくなる = „Es kam dazu, dass ich es nicht mehr tue." Die Verneinung folgt der gleichen Absicht-vs-Ergebnis-Logik.',
          examples: [
            { jp: 'お酒を飲まないようにしている。', romaji: 'Osake o nomanai yō ni shite iru.', de: 'Ich achte darauf, keinen Alkohol zu trinken.' },
            { jp: '最近コーヒーを飲まなくなった。', romaji: 'Saikin kōhī o nomanaku natta.', de: 'In letzter Zeit trinke ich keinen Kaffee mehr. (Hat sich so ergeben.)' }
          ],
          tip: '～なくなる ist oft überraschend emotional: 笑わなくなった (er lacht nicht mehr), 話さなくなった (sie redet nicht mehr mit mir) — diese Sätze können eine ganze Geschichte erzählen.'
        }
      ]
    },

    // ===================== LEKTION 22 =====================
    {
      id: 'lesson-22',
      number: 22,
      title: '～てしまう (ちゃう)',
      subtitle: 'Ups — das war keine Absicht',
      level: 'N3',
      intro: '～てしまう ist eine der vielseitigsten und emotionalsten Formen im Japanischen. Je nach Kontext drückt sie Bedauern, Vollendung oder unbeabsichtigte Handlungen aus. In der Umgangssprache wird sie zu ～ちゃう (nach て) oder ～じゃう (nach で) verkürzt — eine Form, die du in Manga, Anime und im Alltag ständig hören wirst. Wenn du ～てしまう verstehst, öffnet sich eine ganze Welt japanischer Nuancen.',
      sections: [
        {
          heading: 'Bedauern & Unabsichtlichkeit',
          text: 'Die häufigste Verwendung von ～てしまう: etwas ist passiert, das man <strong>nicht wollte oder bereut</strong>. Im Deutschen: „Ich habe leider...", „Es ist mir passiert, dass...", „Dummerweise habe ich...". Der Sprecher signalisiert, dass das Ergebnis unerwünscht war.',
          examples: [
            { jp: '財布を忘れてしまった。', romaji: 'Saifu o wasurete shimatta.', de: 'Ich habe dummerweise mein Portemonnaie vergessen.' },
            { jp: '大事なファイルを消してしまった。', romaji: 'Daiji na fairu o keshite shimatta.', de: 'Ich habe leider eine wichtige Datei gelöscht.' },
            { jp: 'せっかくのケーキを落としてしまった。', romaji: 'Sekkaku no kēki o otoshite shimatta.', de: 'Ich habe den Kuchen fallen lassen (obwohl er extra war).' },
          ]
        },
        {
          heading: 'Vollendung — „komplett erledigt"',
          text: '～てしまう kann auch ausdrücken, dass eine Handlung <strong>vollständig abgeschlossen</strong> ist — oft schneller oder gründlicher als erwartet. Hier schwingt kein Bedauern mit, sondern eher Erstaunen oder Nachdruck. Im Deutschen: „komplett aufgegessen", „schon fertig gelesen", „alles verbraucht".',
          examples: [
            { jp: 'この本は一日で読んでしまった。', romaji: 'Kono hon wa ichinichi de yonde shimatta.', de: 'Ich habe dieses Buch an einem Tag durchgelesen.' },
            { jp: '宿題をもう全部やってしまった。', romaji: 'Shukudai o mō zenbu yatte shimatta.', de: 'Ich habe die Hausaufgaben schon komplett erledigt.' },
            { jp: 'ケーキを全部食べてしまった。', romaji: 'Kēki o zenbu tabete shimatta.', de: 'Ich habe den ganzen Kuchen aufgegessen.' }
          ],
          tip: 'Ob Bedauern oder Vollendung gemeint ist, ergibt sich aus dem Kontext. ケーキを食べてしまった kann beides heißen: „Ich habe den Kuchen komplett aufgegessen" ODER „Ich habe ihn leider aufgegessen (obwohl ich nicht sollte)."'
        },
        {
          heading: 'Umgangssprache: ～ちゃう / ～じゃう',
          text: 'In der gesprochenen Sprache wird ～てしまう fast immer zu <strong>～ちゃう</strong> verkürzt. Nach der で-Form wird es zu <strong>～じゃう</strong>. Die Konjugation folgt dem u-Verb-Muster: ちゃう → ちゃった (Vergangenheit), ちゃって (て-Form). Diese Formen sind extrem häufig und wichtig zu erkennen!',
          examples: [
            { jp: '忘れちゃった。', romaji: 'Wasurechatta.', de: 'Hab\'s vergessen. (= 忘れてしまった)' },
            { jp: '全部食べちゃった。', romaji: 'Zenbu tabechatta.', de: 'Hab alles aufgegessen. (= 食べてしまった)' },
            { jp: '壊れちゃった。', romaji: 'Kowarechatta.', de: 'Es ist kaputtgegangen. (= 壊れてしまった)' },
            { jp: '全部飲んじゃった。', romaji: 'Zenbu nonjatta.', de: 'Hab alles ausgetrunken. (飲んでしまった → 飲んじゃった, で→じゃ)' },
          ],
          tip: 'In formellen Situationen: ～てしまう. Im Alltag mit Freunden: ～ちゃう. In Manga und Anime: fast immer ～ちゃう.'
        }
      ]
    },

    // ===================== LEKTION 23 =====================
    {
      id: 'lesson-23',
      number: 23,
      title: '～ばかり の使い方',
      subtitle: 'Gerade erst, immer nur, nichts als',
      level: 'N3',
      intro: 'ばかり ist ein kleines Wort mit großer Wirkung. Je nach Kontext und Verbform bedeutet es „gerade erst" (zeitlich), „immer nur" (Gewohnheit) oder „nichts als" (Ausschließlichkeit). Es ist eines dieser Wörter, die ständig auftauchen und deren Nuancen sich mit der Zeit natürlich erschließen. Hier bekommst du einen klaren Überblick über die drei Hauptbedeutungen.',
      sections: [
        {
          heading: '～たばかり — Gerade erst',
          text: 'Verb-た-Form + ばかり drückt aus, dass eine Handlung <strong>gerade erst</strong> stattgefunden hat — die Erinnerung ist noch frisch, der Zustand noch neu. Im Deutschen: „Ich habe gerade erst...", „Es ist noch nicht lange her, dass...". Wichtig: „Gerade erst" ist subjektiv — es können Minuten oder Wochen sein, solange es sich für den Sprecher noch frisch anfühlt.',
          examples: [
            { jp: '日本に来たばかりです。', romaji: 'Nihon ni kita bakari desu.', de: 'Ich bin gerade erst nach Japan gekommen.' },
            { jp: 'さっき食べたばかりなのに、もうお腹が空いた。', romaji: 'Sakki tabeta bakari na noni, mō onaka ga suita.', de: 'Ich habe gerade erst gegessen, aber bin schon wieder hungrig.' },
            { jp: '彼女は引っ越してきたばかりだ。', romaji: 'Kanojo wa hikkoshite kita bakari da.', de: 'Sie ist gerade erst hergezogen.' }
          ]
        },
        {
          heading: '～てばかり / ～ばかり + Verb — Immer nur',
          text: '～てばかりいる (Verb-て + ばかり + いる) drückt aus, dass jemand <strong>immer nur</strong> eine Sache tut — oft mit leichtem Vorwurf. Nomen + ばかり + Verb bedeutet „nichts als" dieses Nomen. Im Deutschen: „Du machst immer nur...", „Er isst nichts als...".',
          examples: [
            { jp: 'ゲームばかりしていないで勉強しなさい。', romaji: 'Gēmu bakari shite inaide benkyō shinasai.', de: 'Hör auf, immer nur Spiele zu spielen, und lern!' },
            { jp: '甘いものばかり食べている。', romaji: 'Amai mono bakari tabete iru.', de: 'Er isst immer nur Süßigkeiten.' },
            { jp: '文句ばかり言わないで。', romaji: 'Monku bakari iwanaide.', de: 'Hör auf, dich immer nur zu beschweren.' }
          ],
          tip: 'Diese Verwendung hat fast immer einen leicht vorwurfsvollen oder genervten Ton.'
        },
        {
          heading: '～ばかりか / ～ばかりでなく — Nicht nur',
          text: '～ばかりか oder ～ばかりでなく bedeutet <strong>„nicht nur ... sondern auch"</strong>. Es hebt hervor, dass etwas über das Erwartete hinausgeht — eine Steigerung in einer Aufzählung. Formeller und nachdrücklicher als ～だけでなく.',
          examples: [
            { jp: '彼は英語ばかりか中国語も話せる。', romaji: 'Kare wa eigo bakari ka chūgokugo mo hanaseru.', de: 'Er spricht nicht nur Englisch, sondern auch Chinesisch.' },
            { jp: '雨ばかりでなく風も強くなってきた。', romaji: 'Ame bakari de naku kaze mo tsuyoku natte kita.', de: 'Nicht nur der Regen, auch der Wind ist stärker geworden.' }
          ]
        },
        {
          heading: '～ばかりに — Nur weil',
          text: '～ばかりに bedeutet <strong>„nur weil..." / „allein deshalb, weil..."</strong> — es drückt aus, dass ein einziger Grund zu einem (meist negativen) Ergebnis geführt hat. Im Deutschen: „Nur weil ich..." oder „Einzig und allein deshalb...".',
          examples: [
            { jp: '一言多かったばかりに怒られた。', romaji: 'Hitokoto ōkatta bakari ni okorareta.', de: 'Nur weil ich ein Wort zu viel gesagt habe, wurde ich ausgeschimpft.' },
            { jp: '知らなかったばかりに損をした。', romaji: 'Shiranakatta bakari ni son o shita.', de: 'Nur weil ich es nicht wusste, hatte ich einen Nachteil.' }
          ],
          tip: 'ばかりに hat fast immer eine bedauernde Nuance — „Wenn nur das eine Ding anders gewesen wäre..."'
        }
      ]
    },

    // ===================== LEKTION 24 =====================
    {
      id: 'lesson-24',
      number: 24,
      title: '～ことにする & ～ことになる',
      subtitle: 'Entscheidungen und Schicksal',
      level: 'N3',
      intro: 'Wer hat entschieden? Diese Frage ist der Kern des Unterschieds zwischen ことにする und ことになる. Das eine drückt eine persönliche, aktive Entscheidung aus — „Ich habe beschlossen...". Das andere beschreibt ein Ergebnis, das sich ergeben hat, oft ohne erkennbaren Entscheider — „Es wurde beschlossen, dass..." oder „Es hat sich so ergeben, dass...". Zusammen sind sie ein mächtiges Paar, um über Entscheidungen, Schicksal und Wendepunkte im Leben zu sprechen.',
      sections: [
        {
          heading: 'ことにする — Ich entscheide',
          text: 'Verb (Wörterbuchform/ない-Form) + ことにする drückt eine <strong>persönliche, bewusste Entscheidung</strong> aus. Der Sprecher hat selbst beschlossen, etwas zu tun oder nicht zu tun. Im Deutschen: „Ich habe beschlossen, ...", „Ich entscheide mich für...".',
          examples: [
            { jp: '来月から毎朝走ることにした。', romaji: 'Raigetsu kara maiasa hashiru koto ni shita.', de: 'Ich habe beschlossen, ab nächsten Monat jeden Morgen zu joggen.' },
            { jp: '今日はお酒を飲まないことにする。', romaji: 'Kyō wa osake o nomanai koto ni suru.', de: 'Ich entscheide mich, heute keinen Alkohol zu trinken.' },
            { jp: '留学することにしました。', romaji: 'Ryūgaku suru koto ni shimashita.', de: 'Ich habe mich entschieden, ein Auslandsstudium zu machen.' }
          ]
        },
        {
          heading: 'ことになる — Es ergibt sich',
          text: 'Verb (Wörterbuchform/ない-Form) + ことになる beschreibt ein <strong>Ergebnis oder eine Entscheidung, die sich ergeben hat</strong> — ohne den Sprecher als aktiven Entscheider. Typisch für Firmenbeschlüsse, Schicksalsschläge oder Situationen, in denen „man" (nicht „ich") entschieden hat.',
          examples: [
            { jp: '来月大阪に転勤することになった。', romaji: 'Raigetsu Ōsaka ni tenkin suru koto ni natta.', de: 'Es wurde entschieden, dass ich nächsten Monat nach Osaka versetzt werde.' },
            { jp: '会議は来週に延期されることになった。', romaji: 'Kaigi wa raishū ni enki sareru koto ni natta.', de: 'Es wurde beschlossen, die Besprechung auf nächste Woche zu verschieben.' },
            { jp: '結局、離婚することになった。', romaji: 'Kekkyoku, rikon suru koto ni natta.', de: 'Letztendlich kam es zur Scheidung.' }
          ],
          tip: 'ことになる ist auch die japanische Art, unangenehme Nachrichten abzumildern: Statt „Ich wurde versetzt" sagt man „Es hat sich ergeben, dass ich versetzt werde" — die Verantwortung wird verwischt.'
        },
        {
          heading: 'ことにしている — Eine feste Gewohnheit',
          text: 'ことにしている (Verlaufsform) drückt eine <strong>feste Gewohnheit oder Regel</strong> aus, die man sich selbst gesetzt hat und konsequent befolgt. Stärker als ようにしている, weil es eine bewusste Regel und nicht nur eine Anstrengung ist.',
          examples: [
            { jp: '朝食は必ず食べることにしている。', romaji: 'Chōshoku wa kanarazu taberu koto ni shite iru.', de: 'Ich mache es mir zur Regel, immer zu frühstücken.' },
            { jp: '日曜日は仕事をしないことにしている。', romaji: 'Nichiyōbi wa shigoto o shinai koto ni shite iru.', de: 'Sonntags arbeite ich grundsätzlich nicht.' }
          ]
        },
        {
          heading: 'ことにする vs ようにする — Entscheidung vs Gewohnheit',
          text: 'Beide Formen klingen ähnlich, drücken aber etwas Grundverschiedenes aus:<ul class="lesson-rules"><li><strong>ことにする</strong> → Der <strong>Moment der Entscheidung</strong>: „Ich habe beschlossen!" — ein klarer Schnitt.</li><li><strong>ようにする</strong> → Die <strong>anhaltende Bemühung</strong>: „Ich achte darauf..." — ein fortlaufender Prozess.</li></ul>ことにする markiert den Zeitpunkt, an dem man sich festlegt. ようにする beschreibt die tägliche Disziplin, etwas durchzuhalten. Oft folgt auf ein ことにする im echten Leben ein ようにしている — erst der Entschluss, dann die Umsetzung.',
          examples: [
            { jp: '毎日運動することにした。', romaji: 'Mainichi undō suru koto ni shita.', de: 'Ich habe beschlossen, täglich Sport zu treiben. (Der Moment des Entschlusses)' },
            { jp: '毎日運動するようにしている。', romaji: 'Mainichi undō suru yō ni shite iru.', de: 'Ich achte darauf, täglich Sport zu treiben. (Die laufende Bemühung)' },
            { jp: '甘いものを食べないことにした。', romaji: 'Amai mono o tabenai koto ni shita.', de: 'Ich habe beschlossen, nichts Süßes mehr zu essen. (Klarer Schnitt — ab jetzt!)' }
          ],
          tip: 'ことにする klingt entschlossener — wie ein Strich unter eine Diskussion. ようにする klingt nach einem Prozess, der Disziplin erfordert. Im Alltag wird oft beides kombiniert: 「甘いものを食べないことにして、毎日野菜を食べるようにしている。」'
        },
        {
          heading: 'Vergleich: する vs なる',
          text: 'Die Kernfrage ist immer: <strong>Wer hat entschieden?</strong><ul class="lesson-rules"><li><strong>ことにする</strong> → ICH habe entschieden (aktiv, persönlich)</li><li><strong>ことになる</strong> → ES hat sich ergeben (passiv, von außen)</li><li><strong>ことにしている</strong> → ICH halte mich an diese Regel (feste Gewohnheit)</li><li><strong>ことになっている</strong> → Es ist Regel/Vorschrift, dass... (allgemeine Norm)</li></ul>',
          examples: [
            { jp: '日本では靴を脱ぐことになっている。', romaji: 'Nihon de wa kutsu o nugu koto ni natte iru.', de: 'In Japan ist es Brauch, die Schuhe auszuziehen.' },
            { jp: '会社では残業しないことになっている。', romaji: 'Kaisha de wa zangyō shinai koto ni natte iru.', de: 'In der Firma gilt die Regel, keine Überstunden zu machen.' },
            { jp: '転勤することになったので、引っ越します。', romaji: 'Tenkin suru koto ni natta node, hikkoshimasu.', de: 'Da beschlossen wurde, dass ich versetzt werde, ziehe ich um.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 25 =====================
    {
      id: 'lesson-25',
      number: 25,
      title: '～わけ',
      subtitle: 'Der logische Schluss',
      level: 'N3',
      intro: 'わけ ist eines der nuancenreichsten Wörter im Japanischen. Wörtlich bedeutet es „Grund" oder „logische Schlussfolgerung", aber in der Praxis hat es je nach Konstruktion ganz unterschiedliche Bedeutungen. ～わけだ, ～わけがない und ～わけにはいかない sind drei Kernmuster, die im JLPT ab N3 geprüft werden und im Alltag ständig vorkommen. Wer わけ versteht, kann logische Zusammenhänge, Unmöglichkeiten und soziale Zwänge elegant ausdrücken.',
      sections: [
        {
          heading: 'わけだ — Das erklärt alles!',
          text: 'わけだ drückt aus, dass etwas eine <strong>logische Konsequenz</strong> ist — „Kein Wunder, dass...", „Das erklärt, warum...", „Also ist es so, dass...". Der Sprecher zieht einen Schluss aus bekannten Fakten.',
          examples: [
            { jp: '彼は10年日本に住んでいたのか。日本語が上手なわけだ。', romaji: 'Kare wa jūnen Nihon ni sunde ita no ka. Nihongo ga jōzu na wake da.', de: 'Er hat 10 Jahre in Japan gelebt? Kein Wunder, dass sein Japanisch so gut ist!' },
            { jp: '電車が止まっているのか。遅刻するわけだ。', romaji: 'Densha ga tomatte iru no ka. Chikoku suru wake da.', de: 'Die Züge stehen still? Dann ist es logisch, dass man zu spät kommt.' },
            { jp: '一日中歩いたんだ。疲れたわけだね。', romaji: 'Ichinichijū aruita n da. Tsukareta wake da ne.', de: 'Du bist den ganzen Tag gelaufen? Kein Wunder, dass du müde bist.' }
          ]
        },
        {
          heading: 'わけがない — Unmöglich!',
          text: 'わけがない drückt aus, dass etwas <strong>logisch unmöglich</strong> ist oder absolut nicht stimmen kann. Stärker als ～はずがない. Im Deutschen: „Es kann unmöglich sein, dass...", „Auf keinen Fall!" Der Sprecher weist etwas mit Nachdruck zurück.',
          examples: [
            { jp: 'そんな簡単にできるわけがない。', romaji: 'Sonna kantan ni dekiru wake ga nai.', de: 'Es kann doch nicht sein, dass das so einfach geht!' },
            { jp: '彼が犯人であるわけがない。', romaji: 'Kare ga hannin de aru wake ga nai.', de: 'Er kann unmöglich der Täter sein.' },
            { jp: '知らなかったわけがないだろう。', romaji: 'Shiranakatta wake ga nai darō.', de: 'Du kannst doch nicht behaupten, du hättest das nicht gewusst!' }
          ],
          tip: 'Umgangssprachlich oft verkürzt: わけない (ohne が). „そんなの無理に決まってる！" hat einen ähnlichen Sinn, aber わけがない klingt logischer und weniger emotional.'
        },
        {
          heading: 'わけにはいかない — Ich darf/kann nicht',
          text: 'わけにはいかない drückt aus, dass man etwas <strong>aus sozialen, moralischen oder praktischen Gründen nicht tun kann</strong> — selbst wenn man vielleicht möchte. Es geht um äußere Umstände, Verantwortung oder soziale Erwartungen. Im Deutschen: „Ich kann es mir nicht erlauben, ...".',
          examples: [
            { jp: '試験があるから遊んでいるわけにはいかない。', romaji: 'Shiken ga aru kara asonde iru wake ni wa ikanai.', de: 'Weil ich eine Prüfung habe, kann ich es mir nicht leisten, herumzuspielen.' },
            { jp: '約束した以上、やめるわけにはいかない。', romaji: 'Yakusoku shita ijō, yameru wake ni wa ikanai.', de: 'Da ich es versprochen habe, kann ich nicht einfach aufhören.' },
            { jp: '上司にそんなことを言うわけにはいかない。', romaji: 'Jōshi ni sonna koto o iu wake ni wa ikanai.', de: 'Ich kann meinem Vorgesetzten so etwas unmöglich sagen.' }
          ]
        },
        {
          heading: 'わけではない — Nicht unbedingt',
          text: 'わけではない ist eine <strong>teilweise Verneinung</strong> — „Es ist nicht so, dass...", „Das heißt nicht, dass...". Man korrigiert damit eine falsche Annahme, ohne komplett zu widersprechen. Sanfter als わけがない.',
          examples: [
            { jp: '嫌いなわけではないけど、今日はちょっと…', romaji: 'Kirai na wake de wa nai kedo, kyō wa chotto...', de: 'Es ist nicht so, dass ich es nicht mag, aber heute ist es etwas...' },
            { jp: '日本語が上手なわけではないが、日常会話はできる。', romaji: 'Nihongo ga jōzu na wake de wa nai ga, nichijō kaiwa wa dekiru.', de: 'Ich bin nicht besonders gut in Japanisch, aber Alltagsgespräche kann ich führen.' }
          ],
          tip: 'わけではない = „nicht unbedingt" (teilweise Verneinung). わけがない = „auf keinen Fall" (totale Verneinung). Der Unterschied ist entscheidend!'
        }
      ]
    },

    // ===================== LEKTION 26 =====================
    {
      id: 'lesson-26',
      number: 26,
      title: '～として・～にとって・～によって',
      subtitle: 'Rollen, Perspektiven und je nach Fall Mittel',
      level: 'N3/N2',
      intro: 'Japanisch kann sehr präzise ausdrücken, aus welcher Perspektive oder in welcher Rolle jemand etwas tut oder erlebt. ～として bedeutet „als" (in einer bestimmten Eigenschaft), ～にとって „für" (aus der Sicht von), und ～によって markiert je nach Kontext Mittel, Ursache oder Unterschiede. Diese Ausdrücke klingen auf den ersten Blick ähnlich sachlich, beleuchten aber unterschiedliche Aspekte einer Situation.',
      sections: [
        {
          heading: 'として — „Als" (in einer Rolle)',
          text: 'として wird an ein Nomen angehängt und bedeutet <strong>„als" oder „in der Eigenschaft von"</strong>. Es definiert, in welcher Rolle, Funktion oder Kapazität jemand handelt oder etwas betrachtet wird.',
          examples: [
            { jp: '友人として忠告する。', romaji: 'Yūjin to shite chūkoku suru.', de: 'Als Freund rate ich dir davon ab.' },
            { jp: '東京は首都として発展してきた。', romaji: 'Tōkyō wa shuto to shite hatten shite kita.', de: 'Tokyo hat sich als Hauptstadt entwickelt.' },
            { jp: '留学生として日本に来ました。', romaji: 'Ryūgakusei to shite Nihon ni kimashita.', de: 'Ich kam als Austauschstudent nach Japan.' },
          ]
        },
        {
          heading: 'にとって — „Für" (aus der Sicht von)',
          text: 'にとって wird an ein Nomen (meist eine Person oder Gruppe) angehängt und bedeutet <strong>„für" oder „aus der Sicht von"</strong>. Es drückt eine subjektive Bewertung aus der Perspektive dieser Person aus.',
          examples: [
            { jp: '私にとって家族が一番大切だ。', romaji: 'Watashi ni totte kazoku ga ichiban taisetsu da.', de: 'Für mich ist Familie das Wichtigste.' },
            { jp: '子供にとってこの映画は怖すぎる。', romaji: 'Kodomo ni totte kono eiga wa kowasugiru.', de: 'Für Kinder ist dieser Film zu gruselig.' },
            { jp: '日本人にとって当たり前のことでも、外国人には不思議に見える。', romaji: 'Nihonjin ni totte atarimae no koto demo, gaikokujin ni wa fushigi ni mieru.', de: 'Was für Japaner selbstverständlich ist, wirkt auf Ausländer manchmal seltsam.' }
          ],
          tip: 'にとって steht immer vor einer Bewertung (gut/schlecht/wichtig/schwierig...). Es leitet ein: „Aus DIESER Perspektive ist es SO."'
        },
        {
          heading: 'によって — „Je nach", „durch", „von"',
          text: 'によって ist vielseitiger als die beiden anderen Muster. Es kann <strong>Unterschiede je nach Fall</strong>, ein <strong>Mittel oder eine Ursache</strong> und im Passiv auch den <strong>Urheber</strong> markieren. Für den Alltag ist besonders die Bedeutung „je nach ..." wichtig.',
          examples: [
            { jp: '人によって考え方が違う。', romaji: 'Hito ni yotte kangaekata ga chigau.', de: 'Je nach Person unterscheidet sich die Denkweise.' },
            { jp: 'この歌は多くの人によって愛されている。', romaji: 'Kono uta wa ōku no hito ni yotte aisarete iru.', de: 'Dieses Lied wird von vielen Menschen geliebt.' },
            { jp: '台風によって電車が止まった。', romaji: 'Taifū ni yotte densha ga tomatta.', de: 'Durch den Taifun wurden die Züge angehalten.' }
          ],
          tip: 'Merke dir als sichere Startpunkte: 人によって = je nach Person, ～によって作られた = von ... gemacht, ～によって変わる = verändert sich durch/je nach ...'
        },
        {
          heading: 'Der Unterschied in der Praxis',
          text: 'Der Kern: <strong>として = objektive Rolle</strong> (was bin ich?), <strong>にとって = subjektive Perspektive</strong> (wie sehe ich es?), <strong>によって = Bedingung, Mittel oder Urheber</strong> (wodurch / je nach was / von wem?). Man kann dieselbe Situation mit verschiedenen Blickwinkeln beschreiben, aber die Muster beantworten unterschiedliche Fragen.',
          examples: [
            { jp: '教師として生徒を指導する。', romaji: 'Kyōshi to shite seito o shidō suru.', de: 'Als Lehrer leite ich die Schüler an. (Meine Rolle)' },
            { jp: '教師にとって生徒の成長が一番嬉しい。', romaji: 'Kyōshi ni totte seito no seichō ga ichiban ureshii.', de: 'Für einen Lehrer ist das Wachstum der Schüler am erfreulichsten. (Meine Perspektive)' },
            { jp: '教師によって教え方が違う。', romaji: 'Kyōshi ni yotte oshiekata ga chigau.', de: 'Je nach Lehrer unterscheidet sich die Art zu unterrichten. (Der Unterschied hängt vom Träger ab)' },
            { jp: '彼は俳優としては有名だ。', romaji: 'Kare wa haiyū to shite wa yūmei da.', de: 'Als Schauspieler ist er berühmt. (In dieser Rolle)' },
          ]
        }
      ]
    },

    // ===================== LEKTION 27 =====================
    {
      id: 'lesson-27',
      number: 27,
      title: '～一方で & ～反面',
      subtitle: 'Zwei Seiten einer Medaille',
      level: 'N2',
      intro: 'Das Leben ist voller Widersprüche, und Japanisch hat elegante Werkzeuge, um sie auszudrücken. ～一方で (ippō de) und ～反面 (hanmen) zeigen beide eine Gegensätzlichkeit — „Einerseits... andererseits..." — aber mit unterschiedlichen Nuancen. ～一方で präsentiert parallel existierende Tatsachen, während ～反面 die unerwartete Kehrseite einer Eigenschaft beleuchtet. Beide sind typische N2-Strukturen, die in Zeitungsartikeln, Berichten und gehobener Sprache allgegenwärtig sind.',
      sections: [
        {
          heading: '一方で — Andererseits, gleichzeitig',
          text: '一方(で) verbindet zwei <strong>gegensätzliche oder parallele Fakten</strong>. Es kann „andererseits", „währenddessen" oder „gleichzeitig" bedeuten. Der Kontrast muss nicht negativ sein — es können einfach zwei verschiedene Aspekte nebeneinandergestellt werden.',
          examples: [
            { jp: '都市部の人口は増加する一方で、地方は過疎化が進んでいる。', romaji: 'Toshibu no jinkō wa zōka suru ippō de, chihō wa kasoka ga susunde iru.', de: 'Während die Bevölkerung in Städten zunimmt, schreitet die Entvölkerung auf dem Land voran.' },
            { jp: '彼は厳しい一方で、とても面倒見がいい。', romaji: 'Kare wa kibishii ippō de, totemo mendōmi ga ii.', de: 'Er ist einerseits streng, andererseits kümmert er sich sehr gut.' },
            { jp: 'SNSは便利な一方で、プライバシーの問題もある。', romaji: 'SNS wa benri na ippō de, puraibashī no mondai mo aru.', de: 'Social Media ist einerseits praktisch, andererseits gibt es Datenschutzprobleme.' }
          ],
          tip: '一方で steht nach: Verb-Wörterbuchform, い-Adjektiv, な-Adjektiv + な/である, Nomen + の/である.'
        },
        {
          heading: '一方だ — Immer weiter in eine Richtung',
          text: '一方だ (ippō da) als Satzende hat eine ganz andere Bedeutung: Eine Entwicklung geht <strong>immer weiter in eine Richtung</strong>, ohne anzuhalten. Oft negativ oder besorgt. Im Deutschen: „Es wird immer schlimmer", „Es nimmt kein Ende".',
          examples: [
            { jp: '物価は上がる一方だ。', romaji: 'Bukka wa agaru ippō da.', de: 'Die Preise steigen und steigen.' },
            { jp: '環境問題は悪化する一方だ。', romaji: 'Kankyō mondai wa akka suru ippō da.', de: 'Die Umweltprobleme werden immer schlimmer.' },
            { jp: '借金が増える一方で、どうにもならない。', romaji: 'Shakkin ga fueru ippō de, dō ni mo naranai.', de: 'Die Schulden wachsen immer weiter, und man kann nichts dagegen tun.' }
          ]
        },
        {
          heading: '反面 — Die Kehrseite',
          text: '反面 beleuchtet die <strong>unerwartete oder gegensätzliche Seite</strong> einer Eigenschaft derselben Sache oder Person. Es ist immer ein Kontrast <strong>innerhalb eines Subjekts</strong> — nicht zwischen zwei verschiedenen Dingen. Im Deutschen: „Auf der anderen Seite..." oder „Gleichzeitig aber auch...".',
          examples: [
            { jp: '彼女は優しい反面、頑固なところがある。', romaji: 'Kanojo wa yasashii hanmen, ganko na tokoro ga aru.', de: 'Sie ist freundlich, hat aber auf der anderen Seite auch eine sture Seite.' },
            { jp: '田舎は静かな反面、買い物が不便だ。', romaji: 'Inaka wa shizuka na hanmen, kaimono ga fuben da.', de: 'Das Land ist zwar ruhig, aber Einkaufen ist unpraktisch.' },
            { jp: 'この仕事は給料が高い反面、ストレスも多い。', romaji: 'Kono shigoto wa kyūryō ga takai hanmen, sutoresu mo ōi.', de: 'Dieser Job ist zwar gut bezahlt, aber dafür auch sehr stressig.' }
          ],
          tip: '一方で = kann verschiedene Subjekte vergleichen. 反面 = immer das gleiche Subjekt mit zwei gegensätzlichen Eigenschaften.'
        }
      ]
    },

    // ===================== LEKTION 28 =====================
    {
      id: 'lesson-28',
      number: 28,
      title: '～に対して & ～について',
      subtitle: 'Gegenüber und Über',
      level: 'N2',
      intro: 'Wenn du über jemanden oder etwas sprichst, kommt es auf die Perspektive an: Richtest du deine Handlung auf ein Gegenüber (に対して), oder sprichst du über ein Thema (について)? Diese beiden Ausdrücke werden oft verwechselt, aber der Unterschied ist fundamental. に対して richtet sich an ein Ziel oder stellt einen Kontrast her. について markiert ein Thema, über das gesprochen oder nachgedacht wird.',
      sections: [
        {
          heading: 'に対して — Gegenüber, im Gegensatz zu',
          text: 'に対して hat zwei Hauptbedeutungen: 1) <strong>„gegenüber"</strong> — eine Handlung oder Haltung, die auf jemanden/etwas gerichtet ist. 2) <strong>„im Gegensatz zu"</strong> — ein direkter Kontrast zwischen zwei Dingen. In sachlicher Sprache taucht außerdem oft die Lesart <strong>„in Bezug auf / als Reaktion auf"</strong> auf.',
          examples: [
            { jp: '先生は生徒に対して厳しい。', romaji: 'Sensei wa seito ni taishite kibishii.', de: 'Der Lehrer ist gegenüber den Schülern streng.' },
            { jp: '彼のやり方に対して反対意見が出た。', romaji: 'Kare no yarikata ni taishite hantai iken ga deta.', de: 'Gegenüber seiner Vorgehensweise kam Widerspruch auf.' },
            { jp: '男性の平均寿命が81歳であるのに対して、女性は87歳だ。', romaji: 'Dansei no heikin jumyō ga 81-sai de aru no ni taishite, josei wa 87-sai da.', de: 'Während die durchschnittliche Lebenserwartung der Männer 81 Jahre beträgt, liegt die der Frauen bei 87.' },
            { jp: 'その質問に対して、彼はすぐ答えました。', romaji: 'Sono shitsumon ni taishite, kare wa sugu kotaemashita.', de: 'Auf diese Frage antwortete er sofort.' }
          ]
        },
        {
          heading: 'について — Über, bezüglich',
          text: 'について markiert ein <strong>Thema</strong>, über das man spricht, nachdenkt, schreibt oder informiert. Im Deutschen: „über", „bezüglich", „was ... betrifft". Neutraler und thematischer als に対して.',
          examples: [
            { jp: '日本の文化について研究している。', romaji: 'Nihon no bunka ni tsuite kenkyū shite iru.', de: 'Ich forsche über die japanische Kultur.' },
            { jp: 'この問題について話し合いましょう。', romaji: 'Kono mondai ni tsuite hanashiaimashō.', de: 'Lassen Sie uns über dieses Problem sprechen.' },
            { jp: '彼女については何も知りません。', romaji: 'Kanojo ni tsuite wa nani mo shirimasen.', de: 'Über sie weiß ich nichts.' }
          ]
        },
        {
          heading: 'Der entscheidende Unterschied',
          text: '<strong>について = Thema</strong> (worüber reden wir?). <strong>に対して = Ziel/Gegenüber</strong> (auf wen ist etwas gerichtet?). Ein einfacher Test: Wenn du im Deutschen „über" sagen würdest → について. Wenn du „gegenüber" sagen würdest → に対して.',
          examples: [
            { jp: '環境問題について考える。', romaji: 'Kankyō mondai ni tsuite kangaeru.', de: 'Über Umweltprobleme nachdenken. (Thema)' },
            { jp: '環境問題に対して行動を起こす。', romaji: 'Kankyō mondai ni taishite kōdō o okosu.', de: 'Gegenüber Umweltproblemen Maßnahmen ergreifen. (Ziel einer Aktion)' },
            { jp: '日本語について質問がある。', romaji: 'Nihongo ni tsuite shitsumon ga aru.', de: 'Ich habe eine Frage über Japanisch. (Thema der Frage)' },
          ],
          tip: 'Verwandte Formen: に関して (formeller als について), に対する + Nomen (als Adjektiv: „die Haltung gegenüber...").'
        }
      ]
    },

    // ===================== LEKTION 29 =====================
    {
      id: 'lesson-29',
      number: 29,
      title: '～ものだ & ～ものではない',
      subtitle: 'So ist das eben',
      level: 'N2',
      intro: 'もの (oft abgekürzt als もん) ist eines der vielseitigsten Wörter der japanischen Grammatik. Je nach Konstruktion drückt es Nostalgie, allgemeine Wahrheiten, soziale Erwartungen oder emotionale Ausrufe aus. Die verschiedenen Verwendungen fühlen sich zunächst unzusammenhängend an, aber sie teilen einen Kern: ものだ verbindet persönliche Erfahrung mit allgemeingültigen Wahrheiten oder Normen.',
      sections: [
        {
          heading: 'ものだ — Nostalgie: „Früher war das so..."',
          text: 'Verb-た-Form + ものだ drückt <strong>nostalgische Erinnerungen</strong> aus — Dinge, die man früher regelmäßig getan hat. Im Deutschen: „Ich habe oft...", „Damals hat man immer...".',
          examples: [
            { jp: '子供のころ、よくこの公園で遊んだものだ。', romaji: 'Kodomo no koro, yoku kono kōen de asonda mono da.', de: 'Als Kind habe ich oft in diesem Park gespielt.' },
            { jp: '昔はよく夜遅くまで勉強したものだ。', romaji: 'Mukashi wa yoku yoru osoku made benkyō shita mono da.', de: 'Früher habe ich oft bis spät in die Nacht gelernt.' },
            { jp: 'おばあちゃんがよくこの歌を歌ったものだ。', romaji: 'Obāchan ga yoku kono uta o utatta mono da.', de: 'Oma hat dieses Lied oft gesungen.' }
          ],
          tip: 'Diese Form hat einen warmen, sentimentalen Klang. Man verwendet sie für schöne oder bedeutsame Erinnerungen.'
        },
        {
          heading: 'ものだ — Allgemeine Wahrheit: „So ist das eben"',
          text: 'Verb-Wörterbuchform / Adjektiv + ものだ drückt eine <strong>allgemeine Wahrheit oder Naturgesetzlichkeit</strong> aus. Im Deutschen: „So ist das nun mal", „Es liegt in der Natur der Sache, dass...".',
          examples: [
            { jp: '人は誰でも間違えるものだ。', romaji: 'Hito wa dare demo machigaeru mono da.', de: 'Jeder Mensch macht Fehler — das liegt in der Natur der Sache.' },
            { jp: '月日が経つのは早いものだ。', romaji: 'Tsukihi ga tatsu no wa hayai mono da.', de: 'Wie schnell die Zeit vergeht!' },
            { jp: '親というものは心配するものだ。', romaji: 'Oya to iu mono wa shinpai suru mono da.', de: 'Eltern machen sich nun mal Sorgen — so ist das.' }
          ]
        },
        {
          heading: 'ものではない — Das tut man nicht',
          text: 'ものではない drückt eine <strong>soziale Norm oder Erwartung</strong> aus — etwas, das man nicht tun <em>sollte</em>. Es ist kein strenges Verbot, sondern eher ein „das gehört sich nicht" oder „das tut man nicht". Typisch für Ratschläge von Älteren.',
          examples: [
            { jp: '人の悪口を言うものではない。', romaji: 'Hito no waruguchi o iu mono de wa nai.', de: 'Man redet nicht schlecht über andere.' },
            { jp: '食べ物を粗末にするものではない。', romaji: 'Tabemono o somatsu ni suru mono de wa nai.', de: 'Man verschwendet kein Essen.' },
            { jp: '嘘をつくものではない。', romaji: 'Uso o tsuku mono de wa nai.', de: 'Man lügt nicht.' }
          ],
          tip: 'ものではない klingt wie ein weiser Ratschlag, nicht wie ein Befehl. Typischer Kontext: Großeltern zu Enkeln, Lehrer zu Schülern, Mentor zu Mentee.'
        },
        {
          heading: 'ものだから — Ausrede: „Weil nämlich..."',
          text: 'ものだから (umgangssprachlich: もんだから) wird als <strong>Entschuldigung oder Erklärung</strong> verwendet. Es impliziert: „Ich konnte nichts dafür, weil die Umstände so waren." Im Deutschen: „Weil es eben so war, dass...".',
          examples: [
            { jp: '電車が遅れたものだから、遅刻してしまった。', romaji: 'Densha ga okureta mono dakara, chikoku shite shimatta.', de: 'Weil der Zug nun mal Verspätung hatte, bin ich zu spät gekommen.' },
            { jp: '急に雨が降ってきたものだから、傘を買った。', romaji: 'Kyū ni ame ga futte kita mono dakara, kasa o katta.', de: 'Weil es plötzlich angefangen hat zu regnen, habe ich einen Schirm gekauft.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 30 =====================
    {
      id: 'lesson-30',
      number: 30,
      title: '～てこそ & ～からこそ',
      subtitle: 'Gerade weil — gerade dann',
      level: 'N2',
      intro: 'こそ ist ein Verstärkungspartikel, der betont: „GENAU das ist es!" In Kombination mit てこそ und からこそ entstehen zwei kraftvolle Ausdrücke, die im Japanischen eine besondere Rolle spielen. ～てこそ sagt: „Erst wenn man DAS tut, DANN ergibt sich das Ergebnis." ～からこそ sagt: „GERADE WEIL es so ist, deshalb..." Beide drücken eine starke Überzeugung aus und sind typisch für Reden, Essays und emotionale Aussagen.',
      sections: [
        {
          heading: 'こそ — Der Verstärkungspartikel',
          text: 'Bevor wir die Kombinationen anschauen, kurz zu こそ allein: Es hebt ein Wort oder eine Phrase als den <strong>entscheidenden Punkt</strong> hervor. Im Deutschen: „GENAU das", „Gerade DAS". Du kennst es vielleicht schon aus festen Wendungen.',
          examples: [
            { jp: 'こちらこそよろしくお願いします。', romaji: 'Kochira koso yoroshiku onegai shimasu.', de: 'Ganz MEINERSEITS, freut mich.' },
            { jp: '今度こそ合格するぞ！', romaji: 'Kondo koso gōkaku suru zo!', de: 'DIESES MAL bestehe ich!' },
            { jp: 'あなたこそ大丈夫ですか。', romaji: 'Anata koso daijōbu desu ka.', de: 'Geht es IHNEN denn gut? (Sorge um den anderen, nicht um sich.)' }
          ]
        },
        {
          heading: 'てこそ — Erst dann, wenn...',
          text: 'Verb-て-Form + こそ drückt aus, dass etwas <strong>erst durch eine bestimmte Handlung</strong> seine wahre Bedeutung oder seinen vollen Wert erhält. Im Deutschen: „Erst wenn man..., dann..." oder „Nur durch...".',
          examples: [
            { jp: '失敗してこそ成長できる。', romaji: 'Shippai shite koso seichō dekiru.', de: 'Erst durch Scheitern kann man wachsen.' },
            { jp: '自分でやってこそ意味がある。', romaji: 'Jibun de yatte koso imi ga aru.', de: 'Erst wenn man es selbst macht, hat es einen Sinn.' },
            { jp: '苦労してこそ本当の喜びがわかる。', romaji: 'Kurō shite koso hontō no yorokobi ga wakaru.', de: 'Erst wenn man Schwierigkeiten durchlebt hat, versteht man wahre Freude.' }
          ],
          tip: 'てこそ hat oft einen philosophischen oder motivierenden Ton. Typisch für Lebensweisheiten, Reden und inspirierende Texte.'
        },
        {
          heading: 'からこそ — Gerade weil',
          text: 'からこそ drückt einen <strong>Grund aus, der besonders betont wird</strong> — „Gerade WEIL es so ist, deshalb...". Es hebt hervor, dass der Grund nicht trivial ist, sondern der entscheidende Faktor. Oft in emotionalen oder überzeugenden Kontexten.',
          examples: [
            { jp: '好きだからこそ厳しく言うんだ。', romaji: 'Suki da kara koso kibishiku iu n da.', de: 'Gerade WEIL ich dich mag, sage ich es dir direkt.' },
            { jp: '大変だからこそやりがいがある。', romaji: 'Taihen da kara koso yarigai ga aru.', de: 'Gerade WEIL es schwer ist, lohnt es sich.' },
            { jp: '経験があるからこそ言えることだ。', romaji: 'Keiken ga aru kara koso ieru koto da.', de: 'Gerade WEIL ich Erfahrung habe, kann ich das sagen.' },
          ]
        },
        {
          heading: 'Vergleich & Nuancen',
          text: 'Beide Ausdrücke betonen, aber auf unterschiedliche Weise:<ul class="lesson-rules"><li><strong>てこそ</strong> → betont die <em>Voraussetzung</em>: „Erst WENN man X tut, DANN Y"</li><li><strong>からこそ</strong> → betont den <em>Grund</em>: „GERADE WEIL X, deshalb Y"</li></ul>てこそ schaut nach vorne (Bedingung → Ergebnis), からこそ schaut zurück (Grund → Folge).',
          examples: [
            { jp: '練習してこそ上手になれる。', romaji: 'Renshū shite koso jōzu ni nareru.', de: 'Erst DURCH Üben wird man gut. (Bedingung)' },
            { jp: '毎日練習したからこそ上手になったんだ。', romaji: 'Mainichi renshū shita kara koso jōzu ni natta n da.', de: 'GERADE WEIL ich jeden Tag geübt habe, bin ich gut geworden. (Grund)' }
          ],
          tip: 'こそ-Ausdrücke verleihen deinem Japanisch Tiefe und Überzeugungskraft. Sie sind das sprachliche Äquivalent eines „Mikrofon fallen lassen"-Moments.'
        }
      ]
    },

    // ===================== LEKTION 31 =====================
    {
      id: 'lesson-31',
      number: 31,
      title: '～てもいい / ～てはいけない',
      subtitle: 'Erlaubnisse & Verbote',
      level: 'N4',
      intro: 'Darf ich? Darfst du nicht! Muss ich? — Drei der häufigsten Fragen im Alltag, und das Japanische hat elegante Konstruktionen dafür. ～てもいい gibt grünes Licht, ～てはいけない zieht die rote Karte, und ～なくてもいい nimmt den Druck raus. Diese drei Formen gehören zum absoluten Grundwortschatz und tauchen in praktisch jeder Alltagssituation auf — vom Klassenzimmer über das Büro bis zum Restaurant. Wer sie sicher beherrscht, kann Erlaubnisse einholen, Regeln verstehen und höflich Grenzen setzen. Besonders wichtig: Der Unterschied zwischen „du darfst nicht" und „du musst nicht" ist im Japanischen glasklar — anders als im Deutschen, wo er gerne verwechselt wird.',
      sections: [
        {
          heading: '～てもいい — Erlaubnis: „Du darfst..."',
          text: 'Die て-Form + もいい drückt eine <strong>Erlaubnis</strong> aus: „Es ist in Ordnung, wenn du..." Im Deutschen: „Du darfst...", „Es ist okay, wenn..." Als Frage (～てもいいですか) wird daraus eine höfliche Bitte um Erlaubnis. Die Konstruktion ist denkbar einfach: Man nimmt die て-Form des Verbs und hängt もいい (oder höflicher もいいですか) an. Das いい kann in formellem Kontext durch よろしい ersetzt werden.',
          examples: [
            { jp: 'ここに座ってもいいですか。', romaji: 'Koko ni suwatte mo ii desu ka.', de: 'Darf ich mich hier hinsetzen?' },
            { jp: '写真を撮ってもいいですよ。', romaji: 'Shashin o totte mo ii desu yo.', de: 'Sie dürfen ruhig Fotos machen.' },
            { jp: '明日は来なくてもいいですか。', romaji: 'Ashita wa konakute mo ii desu ka.', de: 'Ist es in Ordnung, wenn ich morgen nicht komme?' }
          ],
          tip: 'In sehr formellen Situationen ersetzt man いい durch よろしい: 質問してもよろしいでしょうか (Dürfte ich eine Frage stellen?). Das klingt deutlich respektvoller und wird bei Vorgesetzten oder Kunden verwendet.'
        },
        {
          heading: '～てはいけない / ～てはだめ — Verbot: „Du darfst nicht..."',
          text: 'Die て-Form + はいけない (oder はだめ) drückt ein <strong>Verbot</strong> aus: „Du darfst nicht...", „Man darf nicht...". はいけない ist die neutrale bis formelle Variante und wird in Regeln, Vorschriften und von Autoritätspersonen verwendet. はだめ ist die umgangssprachliche Variante — lockerer, aber genauso bestimmt. In der gesprochenen Sprache wird ては oft zu ちゃ (nach て-Laut) bzw. じゃ (nach で-Laut) verkürzt: 食べちゃだめ, 飲んじゃだめ.',
          examples: [
            { jp: 'ここでタバコを吸ってはいけません。', romaji: 'Koko de tabako o sutte wa ikemasen.', de: 'Hier darf man nicht rauchen.' },
            { jp: '試験中に辞書を使ってはいけない。', romaji: 'Shikenchū ni jisho o tsukatte wa ikenai.', de: 'Während der Prüfung darf man kein Wörterbuch benutzen.' },
            { jp: '走っちゃだめだよ！', romaji: 'Hashiccha dame da yo!', de: 'Du darfst nicht rennen!' }
          ],
          tip: '～てはいけない ist ein echtes Verbot (Regel/Vorschrift), während ～ないでください eine höfliche Bitte ist. „Hier darf man nicht rauchen" (てはいけない) vs. „Bitte rauchen Sie hier nicht" (ないでください) — der Unterschied zwischen Gesetz und Höflichkeit.'
        },
        {
          heading: '～なくてもいい — Nicht nötig: „Du musst nicht..."',
          text: 'Die ない-Form (ohne い) + くてもいい bedeutet: „Du musst nicht...", „Es ist nicht nötig, dass..." Das ist ein entscheidender Unterschied zu ～てはいけない! <strong>てはいけない = Verbot</strong> (du darfst nicht), <strong>なくてもいい = keine Pflicht</strong> (du musst nicht, darfst aber). Im Deutschen wird „du musst nicht" und „du darfst nicht" im Alltag manchmal vermischt — im Japanischen sind die Formen glasklar getrennt. Wer den Unterschied beherrscht, vermeidet peinliche Missverständnisse.',
          examples: [
            { jp: '明日は早く来なくてもいいですよ。', romaji: 'Ashita wa hayaku konakute mo ii desu yo.', de: 'Du musst morgen nicht früh kommen. (Aber du darfst, wenn du willst.)' },
            { jp: '全部食べなくてもいいよ。', romaji: 'Zenbu tabenakute mo ii yo.', de: 'Du musst nicht alles aufessen.' },
            { jp: '無理しなくてもいいですよ。', romaji: 'Muri shinakute mo ii desu yo.', de: 'Du musst dich nicht überanstrengen.' }
          ],
          tip: 'Vergleiche: 食べてはいけない = „Du darfst nicht essen!" (Verbot) vs. 食べなくてもいい = „Du musst nicht essen." (Keine Pflicht, aber erlaubt). Dieser Unterschied ist auf dem JLPT ein beliebter Stolperstein!'
        }
      ]
    },

    // ===================== LEKTION 32 =====================
    {
      id: 'lesson-32',
      number: 32,
      title: '～ばかりか / ～のみならず',
      subtitle: 'Nicht nur... sondern auch',
      level: 'N3',
      intro: 'Wenn man sagen will, dass etwas über das Erwartete hinausgeht — „Nicht nur X, sondern sogar Y!" — braucht man ～ばかりか oder ～のみならず. Beide drücken eine Steigerung aus, aber in unterschiedlichen Registern. ～ばかりか ist nachdrücklich, oft mit einem Hauch Überraschung, und passt in Gespräche wie in Texte, während ～のみならず in Zeitungsartikeln und Reden zu Hause ist. Zusammen mit dem neutralen ～だけでなく bilden sie ein Dreierteam, das du je nach Situation einsetzen kannst.',
      sections: [
        {
          heading: '～ばかりか — Nicht nur X, sondern sogar Y',
          text: '～ばかりか betont eine <strong>überraschende Steigerung</strong>: Nicht nur das eine, sondern sogar noch etwas Stärkeres kommt dazu. Es ist neutral bis leicht gehoben; in lockeren Gesprächen sagt man eher だけじゃなくて. Bildung: Verb / i-Adjektiv / na-Adjektiv (+ な/である) / Nomen + ばかりか. Im Nachsatz folgt oft さらに, も oder sogar まで, um die Eskalation zu unterstreichen.',
          examples: [
            { jp: '彼は英語ばかりか、フランス語も話せる。', romaji: 'Kare wa eigo bakari ka, furansugo mo hanaseru.', de: 'Er spricht nicht nur Englisch, sondern auch Französisch.' },
            { jp: '雨が降っているばかりか、風まで強くなってきた。', romaji: 'Ame ga futte iru bakari ka, kaze made tsuyoku natte kita.', de: 'Es regnet nicht nur, sondern es wird sogar windig.' },
            { jp: 'この店は安いばかりか、味もいい。', romaji: 'Kono mise wa yasui bakari ka, aji mo ii.', de: 'Dieses Restaurant ist nicht nur günstig, sondern auch lecker.' }
          ],
          tip: 'ばかりか kann auch negative Steigerungen ausdrücken: 「遅刻したばかりか、宿題も忘れた。」(Er kam nicht nur zu spät, sondern hat sogar die Hausaufgaben vergessen.) — die Eskalation funktioniert in beide Richtungen.'
        },
        {
          heading: '～のみならず — Formelles „Nicht nur..."',
          text: '～のみならず ist die <strong>formelle, schriftsprachliche</strong> Variante von ～ばかりか. Man findet sie in Nachrichtenartikeln, akademischen Texten und offiziellen Reden. Bildung: Nomen / Verb (Wörterbuchform) + のみならず. Die Bedeutung ist identisch mit ばかりか, der Ton aber deutlich gehobener.',
          examples: [
            { jp: 'この問題は日本のみならず、世界中で議論されている。', romaji: 'Kono mondai wa Nihon nomi narazu, sekaijū de giron sarete iru.', de: 'Dieses Problem wird nicht nur in Japan, sondern weltweit diskutiert.' },
            { jp: '彼女は学業のみならず、スポーツでも優れている。', romaji: 'Kanojo wa gakugyō nomi narazu, supōtsu de mo sugurete iru.', de: 'Sie ist nicht nur im Studium, sondern auch im Sport hervorragend.' },
            { jp: '環境汚染は健康のみならず、経済にも影響を与える。', romaji: 'Kankyō osen wa kenkō nomi narazu, keizai ni mo eikyō o ataeru.', de: 'Umweltverschmutzung wirkt sich nicht nur auf die Gesundheit, sondern auch auf die Wirtschaft aus.' }
          ],
          tip: 'のみならず klingt in alltäglichen Gesprächen übertrieben und steif — verwende es nur in schriftlichen oder formellen Kontexten. Im Gespräch unter Freunden wäre だけじゃなくて natürlicher.'
        },
        {
          heading: 'Vergleich: ばかりか vs のみならず vs だけでなく',
          text: 'Alle drei bedeuten „nicht nur... sondern auch", unterscheiden sich aber in Register und Nuance:<ul class="lesson-rules"><li><strong>だけでなく</strong> → Neutral, passt überall. Die sichere Standardwahl.</li><li><strong>ばかりか</strong> → Neutral bis leicht gehoben. Betont <strong>Überraschung und Eskalation</strong> — „Nicht nur das, sondern sogar DAS!"</li><li><strong>のみならず</strong> → Formell/schriftlich. Sachlich, objektiv — typisch für Nachrichten und Aufsätze.</li></ul>',
          examples: [
            { jp: '彼は日本語だけでなく、中国語もできる。', romaji: 'Kare wa nihongo dake de naku, chūgokugo mo dekiru.', de: 'Er kann nicht nur Japanisch, sondern auch Chinesisch. (Neutral)' },
            { jp: '成績が悪いばかりか、授業もサボっている。', romaji: 'Seiseki ga warui bakari ka, jugyō mo sabotte iru.', de: 'Die Noten sind nicht nur schlecht, er schwänzt sogar den Unterricht. (Eskalation!)' },
            { jp: '本校は国内のみならず海外でも高い評価を得ている。', romaji: 'Honkō wa kokunai nomi narazu kaigai de mo takai hyōka o ete iru.', de: 'Unsere Schule genießt nicht nur im Inland, sondern auch im Ausland hohes Ansehen. (Formell)' }
          ],
          tip: 'Faustregel für die JLPT-Prüfung: Wenn in der Aufgabe ein formeller Text steht, ist のみならず oft die richtige Antwort. Bei überraschender oder kritischer Steigerung passt ばかりか. Und だけでなく geht im Zweifel immer.'
        }
      ]
    },

    // ===================== LEKTION 33 =====================
    {
      id: 'lesson-33',
      number: 33,
      title: '～ばいい / ～たらいい',
      subtitle: 'Ratschläge geben',
      level: 'N3',
      intro: 'Was soll ich nur tun? — Eine der häufigsten Fragen im Alltag. Japanisch bietet dafür ein elegantes Duo: ～ばいい und ～たらいい. Beide bedeuten im Kern „Es wäre gut, wenn du...", aber sie unterscheiden sich in Nuance und Wärme. Das eine klingt etwas sachlicher und direkter, das andere weicher und empfehlender. Wer diese beiden Formen beherrscht, kann Ratschläge geben, die weder zu forsch noch zu vage klingen — eine Kunst, die im höflichen Japan besonders geschätzt wird.',
      sections: [
        {
          heading: 'ばいい — Klarer Ratschlag',
          text: 'Verb-ば-Form + いい drückt einen <strong>direkten, klaren Ratschlag</strong> aus: „Du musst nur X tun, dann ist es gut." Es hat einen leicht sachlichen Ton und sagt dem Gegenüber konkret, was die Lösung ist.',
          examples: [
            { jp: '分からなかったら、先生に聞けばいい。', romaji: 'Wakaranakattara, sensei ni kikeba ii.', de: 'Wenn du es nicht verstehst, frag einfach den Lehrer.' },
            { jp: '暑ければエアコンをつければいいよ。', romaji: 'Atsukereba eakon o tsukereba ii yo.', de: 'Wenn es dir heiß ist, mach einfach die Klimaanlage an.' },
            { jp: '時間がなければタクシーに乗ればいい。', romaji: 'Jikan ga nakereba takushī ni noreba ii.', de: 'Wenn du keine Zeit hast, nimm einfach ein Taxi.' }
          ],
          tip: 'ばいい kann auch als Frage verwendet werden: どうすればいい？ — „Was soll ich nur tun?" Das ist eine der häufigsten Phrasen im Japanischen.'
        },
        {
          heading: 'たらいい — Sanfter Vorschlag',
          text: 'Verb-たら-Form + いい ist ein <strong>weicherer, empfehlender Ratschlag</strong>. Es klingt wie „Wie wäre es, wenn du...?" oder „Es wäre gut, wenn du...". Oft mit よ am Ende für einen freundlichen Ton.',
          examples: [
            { jp: '疲れたら少し休んだらいいよ。', romaji: 'Tsukaretara sukoshi yasundara ii yo.', de: 'Wenn du müde bist, ruh dich ruhig ein bisschen aus.' },
            { jp: '日本に行ったら京都を見たらいいですよ。', romaji: 'Nihon ni ittara Kyōto o mitara ii desu yo.', de: 'Wenn du nach Japan gehst, solltest du Kyoto besuchen.' },
            { jp: '彼に直接聞いてみたらいいんじゃない？', romaji: 'Kare ni chokusetsu kiite mitara ii n ja nai?', de: 'Wie wäre es, ihn direkt zu fragen?' }
          ]
        },
        {
          heading: 'Negative Ratschläge: ～なければいい / ～なかったらいい',
          text: 'Man kann auch raten, etwas <strong>nicht</strong> zu tun: ～なければいい oder ～なかったらいい. Im Deutschen: „Du musst es einfach nicht tun" oder „Es wäre besser, wenn du es nicht tust."',
          examples: [
            { jp: '嫌なら行かなければいい。', romaji: 'Iya nara ikanakereba ii.', de: 'Wenn du nicht willst, geh einfach nicht hin.' },
            { jp: 'そんなに心配しなかったらいいのに。', romaji: 'Sonna ni shinpai shinakattara ii noni.', de: 'Es wäre gut, wenn du dir nicht so viele Sorgen machen würdest.' },
            { jp: '食べ過ぎなければいいだけだよ。', romaji: 'Tabesuginakereba ii dake da yo.', de: 'Du musst einfach nur aufhören, zu viel zu essen.' }
          ],
          tip: 'のに am Ende fügt Bedauern hinzu: „Es wäre gut, WENN du es tun würdest... (aber du tust es leider nicht)."'
        },
        {
          heading: 'Vergleich: ばいい vs たらいい vs ほうがいい',
          text: 'Drei Wege, Ratschläge zu geben — mit zunehmender Stärke:<ul class="lesson-rules"><li><strong>たらいい</strong> → Sanfter Vorschlag: „Wie wäre es, wenn...?"</li><li><strong>ばいい</strong> → Klarer Ratschlag: „Du musst nur..."</li><li><strong>ほうがいい</strong> → Dringender Rat: „Du solltest besser..."</li></ul>',
          examples: [
            { jp: '医者に行ったらいいよ。', romaji: 'Isha ni ittara ii yo.', de: 'Du könntest zum Arzt gehen. (sanft)' },
            { jp: '医者に行けばいいよ。', romaji: 'Isha ni ikeba ii yo.', de: 'Geh einfach zum Arzt. (klar)' },
            { jp: '医者に行ったほうがいいよ。', romaji: 'Isha ni itta hō ga ii yo.', de: 'Du solltest wirklich zum Arzt gehen. (dringend)' }
          ]
        }
      ]
    },

    // ===================== LEKTION 34 =====================
    {
      id: 'lesson-34',
      number: 34,
      title: '～はずだ / ～はずがない',
      subtitle: 'Erwartungen und Unmöglichkeit',
      level: 'N3',
      intro: 'Manchmal ist man sich einer Sache ziemlich sicher — nicht weil man es gesehen hat, sondern weil es logisch sein MUSS. Und manchmal ist man sich genauso sicher, dass etwas absolut NICHT sein kann. はず ist das japanische Werkzeug für solche logischen Schlüsse. ～はずだ sagt: „Es müsste eigentlich so sein." ～はずがない sagt: „Das kann auf gar keinen Fall sein!" Zwischen diesen beiden Extremen liegt はずだった — „Eigentlich hätte es so sein sollen, aber..." Ein Dreiklang der Erwartung, der im Alltag unentbehrlich ist.',
      sections: [
        {
          heading: 'はずだ — Logische Erwartung',
          text: 'Verb / Adjektiv / Nomen + はずだ drückt eine <strong>begründete Erwartung</strong> aus: Man hat gute Gründe anzunehmen, dass etwas so ist. Im Deutschen: „Es müsste eigentlich...", „Es sollte normalerweise..." Es ist stärker als „vielleicht", aber schwächer als eine Tatsache.',
          examples: [
            { jp: '彼はもう着いたはずだ。', romaji: 'Kare wa mō tsuita hazu da.', de: 'Er müsste eigentlich schon angekommen sein.' },
            { jp: '予約したから、席があるはずです。', romaji: 'Yoyaku shita kara, seki ga aru hazu desu.', de: 'Weil ich reserviert habe, sollten Plätze da sein.' },
            { jp: 'この道が正しいはずだ。', romaji: 'Kono michi ga tadashii hazu da.', de: 'Dieser Weg müsste der richtige sein.' },
          ]
        },
        {
          heading: 'はずがない — Unmöglich!',
          text: 'はずがない drückt eine <strong>starke Überzeugung aus, dass etwas unmöglich ist</strong>. Im Deutschen: „Das kann nicht sein!", „Das ist unmöglich!" Oft in emotionalen Kontexten — Überraschung, Empörung, Unglaube.',
          examples: [
            { jp: 'あの人が犯人のはずがない！', romaji: 'Ano hito ga hannin no hazu ga nai!', de: 'Diese Person kann unmöglich der Täter sein!' },
            { jp: 'こんな簡単な問題が解けないはずがない。', romaji: 'Konna kantan na mondai ga tokenai hazu ga nai.', de: 'Es kann nicht sein, dass du so eine einfache Aufgabe nicht lösen kannst.' },
            { jp: '彼が嘘をつくはずがない。', romaji: 'Kare ga uso o tsuku hazu ga nai.', de: 'Er würde niemals lügen. (Das kann nicht sein.)' }
          ],
          tip: 'はずがない ist emotional stärker als das neutrale ないはずだ (erwarte, dass es nicht so ist). はずがない drückt persönliche Überzeugung und Empörung aus.'
        },
        {
          heading: 'はずだった — Enttäuschte Erwartung',
          text: 'はずだった (Vergangenheit) beschreibt eine <strong>Erwartung, die nicht eingetreten ist</strong>. Im Deutschen: „Eigentlich hätte...", „Es war geplant, dass..." Es schwingt immer eine leichte Enttäuschung mit.',
          examples: [
            { jp: '今日届くはずだったのに、まだ来ない。', romaji: 'Kyō todoku hazu datta noni, mada konai.', de: 'Es hätte heute ankommen sollen, aber es ist noch nicht da.' },
            { jp: '簡単なはずだったのに、すごく難しかった。', romaji: 'Kantan na hazu datta noni, sugoku muzukashikatta.', de: 'Es hätte einfach sein sollen, war aber sehr schwer.' },
            { jp: '6時に会うはずだったけど、彼は来なかった。', romaji: 'Roku-ji ni au hazu datta kedo, kare wa konakatta.', de: 'Wir hätten uns um 6 treffen sollen, aber er kam nicht.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 35 =====================
    {
      id: 'lesson-35',
      number: 35,
      title: '～ように / ～ために',
      subtitle: 'Zweck und Ziel ausdrücken',
      level: 'N3',
      intro: 'Warum tust du das? — Eine fundamentale Frage, und das Japanische bietet zwei elegante Antworten: ために und ように. Beide drücken einen Zweck aus, aber auf grundlegend verschiedene Weise. ために ist direkt und zielstrebig: „Ich tue X, UM Y zu erreichen." ように ist indirekter: „Ich tue X, DAMIT Y möglich wird." Der Unterschied liegt in der Kontrolle — kannst du das Ziel direkt beeinflussen, oder hoffst du, dass es sich ergibt? Diese Unterscheidung ist typisch japanisch und verrät viel über die Denkweise der Sprache.',
      sections: [
        {
          heading: 'ために — Direktes Ziel',
          text: 'Verb-Wörterbuchform / Nomen + の + ために drückt einen <strong>direkten, bewussten Zweck</strong> aus. Das Subjekt hat volle Kontrolle über die Handlung. Im Deutschen: „Um ... zu ...", „Für ...".',
          examples: [
            { jp: '日本語を学ぶために日本に来た。', romaji: 'Nihongo o manabu tame ni Nihon ni kita.', de: 'Ich bin nach Japan gekommen, um Japanisch zu lernen.' },
            { jp: '試験に合格するためにたくさん勉強した。', romaji: 'Shiken ni gōkaku suru tame ni takusan benkyō shita.', de: 'Um die Prüfung zu bestehen, habe ich viel gelernt.' },
            { jp: '健康のために毎日走っています。', romaji: 'Kenkō no tame ni mainichi hashitte imasu.', de: 'Für meine Gesundheit laufe ich jeden Tag.' }
          ],
          tip: 'ために wird mit willentlichen Verben verwendet — Verben, bei denen das Subjekt bewusst handelt.'
        },
        {
          heading: 'ように — Indirektes Ziel / Wunsch',
          text: 'Verb-Wörterbuchform (oft Potenzialform oder ない-Form) + ように drückt einen <strong>indirekten Zweck</strong> aus. Das Ergebnis liegt nicht vollständig in der Hand des Sprechers. Im Deutschen: „Damit ...", „So dass ...".',
          examples: [
            { jp: '忘れないように手帳に書いた。', romaji: 'Wasurenai yō ni techō ni kaita.', de: 'Damit ich es nicht vergesse, habe ich es ins Notizbuch geschrieben.' },
            { jp: '聞こえるように大きい声で話した。', romaji: 'Kikoeru yō ni ōkii koe de hanashita.', de: 'Ich habe laut gesprochen, damit man mich hören kann.' },
            { jp: '子供でも分かるように説明した。', romaji: 'Kodomo demo wakaru yō ni setsumei shita.', de: 'Ich habe es so erklärt, dass sogar ein Kind es versteht.' }
          ]
        },
        {
          heading: 'Wann ために, wann ように?',
          text: 'Die Faustregel ist überraschend einfach:<ul class="lesson-rules"><li><strong>ために</strong> → Willentliche Verben (lernen, kaufen, gehen): Man kann das Ziel direkt kontrollieren</li><li><strong>ように</strong> → Nicht-willentliche Verben, Potenzialform, ない-Form: Das Ergebnis ist nicht direkt kontrollierbar</li></ul>',
          examples: [
            { jp: '大学に入るために勉強する。', romaji: 'Daigaku ni hairu tame ni benkyō suru.', de: 'Ich lerne, um an die Uni zu kommen. (direktes Ziel)' },
            { jp: '大学に入れるように勉強する。', romaji: 'Daigaku ni haireru yō ni benkyō suru.', de: 'Ich lerne, damit ich an die Uni kommen KANN. (Hoffnung)' },
            { jp: '風邪を引かないように暖かくしている。', romaji: 'Kaze o hikanai yō ni atatakaku shite iru.', de: 'Ich kleide mich warm, damit ich mich nicht erkälte. (nicht kontrollierbar)' }
          ],
          tip: 'Bei Potenzialform (～できる, ～える) und negativen Formen (～ない) verwendet man fast immer ように, nicht ために.'
        }
      ]
    },

    // ===================== LEKTION 36 =====================
    {
      id: 'lesson-36',
      number: 36,
      title: '～にしては / ～わりに',
      subtitle: 'Erwartungen & Widersprüche',
      level: 'N3',
      intro: 'Menschen haben Erwartungen — und die Realität weicht ständig davon ab. Im Japanischen gibt es zwei elegante Konstruktionen, um genau diese Diskrepanz auszudrücken: ～にしては und ～わりに. Beide sagen im Kern: „Eigentlich hätte ich X erwartet, aber Y ist der Fall." Der Unterschied liegt im Grad der Überraschung und in der Nuance. にしては betont das Unerwartete stärker — es ist fast immer überraschend. わりに ist neutraler und drückt eher ein Missverhältnis aus. Wer diese beiden Formen beherrscht, kann differenziert über Erwartungen, Enttäuschungen und angenehme Überraschungen sprechen — eine Fähigkeit, die im JLPT N3 und im Alltag gleichermaßen gefragt ist.',
      sections: [
        {
          heading: '～にしては — „Für einen.../Dafür, dass..."',
          text: 'Nomen / Verb (普通形) + にしては drückt aus, dass das Ergebnis <strong>im Widerspruch zur Erwartung</strong> steht. Man weiß, was normalerweise zu erwarten wäre, und stellt fest, dass die Realität anders aussieht. Im Deutschen: „Für einen...", „Dafür, dass...". Entscheidend: にしては impliziert <strong>immer</strong>, dass das Ergebnis überraschend ist — es weicht deutlich von der Norm ab. Die Überraschung kann positiv oder negativ sein.',
          examples: [
            { jp: '子供にしては、よく知っているね。', romaji: 'Kodomo ni shite wa, yoku shitte iru ne.', de: 'Für ein Kind weißt du erstaunlich viel.' },
            { jp: '日本に5年住んでいるにしては、日本語があまり上手じゃない。', romaji: 'Nihon ni go-nen sunde iru ni shite wa, nihongo ga amari jōzu ja nai.', de: 'Dafür, dass er seit 5 Jahren in Japan lebt, ist sein Japanisch nicht besonders gut.' },
            { jp: '初めてにしては、上手にできましたね。', romaji: 'Hajimete ni shite wa, jōzu ni dekimashita ne.', de: 'Dafür, dass es das erste Mal war, hast du es gut gemacht.' }
          ],
          tip: 'にしては setzt immer einen klaren Maßstab voraus: „Für X (= den Maßstab) ist Y überraschend." Ohne erkennbaren Maßstab klingt der Satz unnatürlich.'
        },
        {
          heading: '～わりに(は) — „Im Verhältnis zu.../Obwohl..."',
          text: 'Nomen の / な-Adj. な / い-Adj. / Verb (普通形) + わりに(は) drückt ein <strong>Missverhältnis</strong> aus — das Ergebnis steht nicht im erwarteten Verhältnis zur Voraussetzung. Im Deutschen: „Im Verhältnis zu...", „Obwohl..., trotzdem...". Anders als にしては muss die Überraschung nicht so stark sein. わりに beschreibt eher eine <strong>proportionale Abweichung</strong>: Man erwartet, dass A zu B führt, aber das Ergebnis ist unverhältnismäßig. わりに kann sowohl positive als auch negative Abweichungen ausdrücken.',
          examples: [
            { jp: 'この店は値段のわりに、おいしい。', romaji: 'Kono mise wa nedan no wari ni, oishii.', de: 'Dieses Restaurant ist im Verhältnis zum Preis lecker. (= günstig und trotzdem gut)' },
            { jp: '一生懸命勉強したわりに、成績が上がらなかった。', romaji: 'Isshōkenmei benkyō shita wari ni, seiseki ga agaranakatta.', de: 'Obwohl ich fleißig gelernt habe, sind meine Noten nicht besser geworden.' },
            { jp: '忙しいと言っているわりに、よく遊びに行っている。', romaji: 'Isogashii to itte iru wari ni, yoku asobi ni itte iru.', de: 'Obwohl er sagt, er sei beschäftigt, geht er oft aus.' }
          ]
        },
        {
          heading: 'Vergleich: にしては vs わりに',
          text: 'Beide drücken eine Abweichung von der Erwartung aus, aber mit unterschiedlicher Nuance:<ul class="lesson-rules"><li><strong>にしては</strong> → Starke Überraschung: „Für X ist das Ergebnis unerwartet!" Bezieht sich auf eine <em>Kategorie</em> oder <em>Eigenschaft</em> als Maßstab.</li><li><strong>わりに</strong> → Proportionales Missverhältnis: „Im Verhältnis zu X stimmt Y nicht." Eher sachlich, weniger überrascht.</li></ul>Ein Beispiel macht den Unterschied klar: „Für einen Anfänger ist das gut" (にしては — überraschend!) vs. „Obwohl er viel übt, ist er nicht so gut" (わりに — Missverhältnis).',
          examples: [
            { jp: '安いにしては、品質がいい。', romaji: 'Yasui ni shite wa, hinshitsu ga ii.', de: 'Dafür, dass es billig ist, ist die Qualität gut. (= überraschend gut!)' },
            { jp: '安いわりに、品質がいい。', romaji: 'Yasui wari ni, hinshitsu ga ii.', de: 'Im Verhältnis zum günstigen Preis ist die Qualität gut. (= sachliche Feststellung)' },
            { jp: '年齢にしては若く見える。', romaji: 'Nenrei ni shite wa wakaku mieru.', de: 'Für sein Alter sieht er jung aus. (= Überraschung über die Erscheinung)' }
          ],
          tip: 'Faustregel: Wenn du „Wow, das hätte ich nicht erwartet!" sagen willst, nimm にしては. Wenn du eher „Hmm, das passt nicht zusammen" meinst, nimm わりに.'
        }
      ]
    },

    // ===================== LEKTION 37 =====================
    {
      id: 'lesson-37',
      number: 37,
      title: '～べき / ～べきではない',
      subtitle: 'Sollte / Sollte nicht',
      level: 'N3',
      intro: '„Das sollte man tun" — aber wie stark ist dieses „sollte"? Im Japanischen gibt es dafür ～べき, und es ist kein leiser Vorschlag. ～べき drückt eine starke moralische oder logische Überzeugung aus: „Das ist das Richtige." Es steht zwischen dem sanften ～ほうがいい (freundlicher Rat) und dem strengen ～なければならない (externe Pflicht). Wenn jemand べき verwendet, meint er es ernst — es geht um Prinzipien, Verantwortung und das, was man als richtig empfindet.',
      sections: [
        {
          heading: '～べきだ — Man sollte...',
          text: 'Verb (Wörterbuchform) + べきだ drückt eine <strong>starke moralische oder logische Empfehlung</strong> aus. Es ist kein freundlicher Tipp, sondern eine klare Überzeugung: „Das ist das Richtige!" Bildung: Verb-Wörterbuchform + べきだ. Wichtige Ausnahme: Bei する gibt es zwei Formen — するべき und すべき (etwas formeller). べき wird nicht für triviale Alltagsentscheidungen benutzt — es geht immer um etwas Bedeutsames.',
          examples: [
            { jp: '学生は毎日勉強するべきだ。', romaji: 'Gakusei wa mainichi benkyō suru beki da.', de: 'Studenten sollten jeden Tag lernen. (Starke Überzeugung)' },
            { jp: '約束は守るべきだ。', romaji: 'Yakusoku wa mamoru beki da.', de: 'Versprechen sollte man halten. (Moralisches Prinzip)' },
            { jp: '大切なことは自分で決めるべきだ。', romaji: 'Taisetsu na koto wa jibun de kimeru beki da.', de: 'Wichtige Dinge sollte man selbst entscheiden.' }
          ],
          tip: 'べき stammt vom klassischen japanischen Hilfsverb べし und klingt daher etwas gehobener. In der modernen Umgangssprache hört man auch べきだよ oder べきじゃない, aber in Aufsätzen und Reden ist べきだ / べきである die Standardform.'
        },
        {
          heading: '～べきではない — Man sollte nicht...',
          text: 'Verb (Wörterbuchform) + べきではない drückt eine <strong>starke negative Empfehlung</strong> aus: „Das sollte man auf keinen Fall tun." In formellen Kontexten wird べきではない bevorzugt, in der Umgangssprache hört man auch べきじゃない. Achtung: Die Verneinung steht bei べき, nicht beim Verb — also 行くべきではない (nicht: 行かないべき).',
          examples: [
            { jp: '他人の秘密を話すべきではない。', romaji: 'Tanin no himitsu o hanasu beki de wa nai.', de: 'Man sollte die Geheimnisse anderer nicht verraten.' },
            { jp: '子どもの前で喧嘩するべきではない。', romaji: 'Kodomo no mae de kenka suru beki de wa nai.', de: 'Man sollte nicht vor Kindern streiten.' },
            { jp: '簡単にあきらめるべきではない。', romaji: 'Kantan ni akirameru beki de wa nai.', de: 'Man sollte nicht so leicht aufgeben.' }
          ],
          tip: 'Vorsicht bei der Wortstellung: Es heißt 食べるべきではない (sollte nicht essen), NICHT 食べないべきだ. Die Verneinung bezieht sich auf べき, nicht auf das Verb davor.'
        },
        {
          heading: 'Vergleich: べき vs ほうがいい vs なければならない',
          text: 'Alle drei drücken eine Art „sollen" aus, aber die Stärke und der Ton unterscheiden sich erheblich:<ul class="lesson-rules"><li><strong>～ほうがいい</strong> → Sanfter Rat, freundlicher Vorschlag: „Es wäre besser, wenn du..." — kein Druck.</li><li><strong>～べきだ</strong> → Starke moralische/logische Überzeugung: „Man sollte..." — der Sprecher ist überzeugt, dass es das Richtige ist.</li><li><strong>～なければならない</strong> → Externe Pflicht, Regel oder Zwang: „Man muss..." — es gibt keine Wahl.</li></ul>',
          examples: [
            { jp: '野菜を食べたほうがいいよ。', romaji: 'Yasai o tabeta hō ga ii yo.', de: 'Du solltest Gemüse essen. (Freundlicher Rat unter Freunden)' },
            { jp: '政治家は国民の声を聞くべきだ。', romaji: 'Seijika wa kokumin no koe o kiku beki da.', de: 'Politiker sollten auf die Stimme des Volkes hören. (Starke Überzeugung)' },
            { jp: '税金を払わなければならない。', romaji: 'Zeikin o harawanakereba naranai.', de: 'Man muss Steuern zahlen. (Gesetzliche Pflicht — keine Wahl)' }
          ],
          tip: 'べき ist unangemessen für banale Alltagsdinge: 「傘を持っていくべきだ」 klingt übertrieben — dafür passt ほうがいい besser. Reserviere べき für Themen mit moralischem Gewicht: Ehrlichkeit, Verantwortung, gesellschaftliche Pflichten.'
        }
      ]
    },

    // ===================== LEKTION 38 =====================
    {
      id: 'lesson-38',
      number: 38,
      title: '～きり / ～っぱなし',
      subtitle: 'Nur noch / So gelassen',
      level: 'N3',
      intro: 'Manche Zustände ändern sich einfach nicht — und manche Dinge werden einfach so gelassen, wie sie sind. Im Japanischen gibt es zwei ausdrucksstarke Konstruktionen für genau diese Situationen: ～きり (auch ～っきり) beschreibt, dass seit einem bestimmten Moment nichts mehr passiert ist — „Seitdem... nichts mehr." ～っぱなし beschreibt, dass etwas in einem Zustand belassen wurde — oft nachlässig oder achtlos. Zusammen mit dem bereits bekannten ～ばかり bilden sie ein Dreiergespann, das verschiedene Facetten von „nur das / immer noch / so gelassen" abdeckt. Diese Formen verleihen dem Japanischen eine emotionale Tiefe, die im Deutschen oft mehrerer Umschreibungen bedarf.',
      sections: [
        {
          heading: '～きり / ～っきり — „Nur noch.../Seit..."',
          text: 'Verb た-Form + きり (oder っきり) drückt aus, dass <strong>seit einer bestimmten Handlung nichts mehr passiert ist</strong>. Der Zustand hat sich seitdem nicht verändert. Im Deutschen: „Seit...", „Seitdem... nicht mehr", „Nur noch...". きり betont die Endgültigkeit oder das Ausbleiben einer erwarteten Veränderung. Bei Nomen und Zahlen bedeutet きり „nur": 二人きり (nur zu zweit), これっきり (nur dieses eine Mal). Die Doppelkonsonanten-Variante っきり ist umgangssprachlicher und emotional stärker.',
          examples: [
            { jp: '彼は出かけたきり、帰ってこない。', romaji: 'Kare wa dekaketa kiri, kaette konai.', de: 'Er ist weggegangen und seitdem nicht zurückgekommen.' },
            { jp: 'あの日会ったきり、連絡がない。', romaji: 'Ano hi atta kiri, renraku ga nai.', de: 'Seit dem Tag, als wir uns getroffen haben, kein Kontakt mehr.' },
            { jp: '二人きりで話したい。', romaji: 'Futari kiri de hanashitai.', de: 'Ich möchte nur zu zweit (unter vier Augen) reden.' }
          ],
          tip: 'きり betont immer: „Seit damals hat sich nichts geändert." Es schwingt oft Bedauern oder Sehnsucht mit — der Kontakt, der nie wieder kam, die Person, die nie zurückkehrte.'
        },
        {
          heading: '～っぱなし — „Einfach so gelassen..."',
          text: 'Verb ます-Stamm + っぱなし beschreibt, dass etwas <strong>in einem Zustand belassen wurde</strong>, ohne es zu korrigieren oder abzuschließen. Im Deutschen: „... stehen/liegen/offen gelassen", „Die ganze Zeit über...". っぱなし kommt von 放す (hanasu, loslassen) und trägt fast immer eine <strong>negative Konnotation</strong>: Nachlässigkeit, Vergesslichkeit oder Rücksichtslosigkeit. Es wird auch verwendet, wenn jemand die ganze Zeit in einem Zustand verharrt — „die ganze Zeit gestanden / gesessen".',
          examples: [
            { jp: 'ドアを開けっぱなしにしないで。', romaji: 'Doa o akeppanashi ni shinaide.', de: 'Lass die Tür nicht offen stehen.' },
            { jp: '水を出しっぱなしにしていた。', romaji: 'Mizu o dashippanashi ni shite ita.', de: 'Ich hatte das Wasser die ganze Zeit laufen lassen.' },
            { jp: '電車で2時間立ちっぱなしだった。', romaji: 'Densha de ni-jikan tachippanashi datta.', de: 'Ich habe in der Bahn zwei Stunden lang die ganze Zeit gestanden.' }
          ],
          tip: 'っぱなし impliziert fast immer Kritik oder Unbehagen: Tür offen gelassen, Licht angelassen, Wasser laufen lassen — es schwingt ein „Das hätte man nicht so lassen sollen!" mit.'
        },
        {
          heading: 'Vergleich: きり vs っぱなし vs ばかり',
          text: 'Alle drei können „nur" oder „immer noch" bedeuten, aber mit unterschiedlichem Fokus:<ul class="lesson-rules"><li><strong>きり</strong> → „Seit damals nichts mehr." Fokus auf den <em>Wendepunkt</em>, nach dem sich nichts änderte. Oft mit Bedauern.</li><li><strong>っぱなし</strong> → „So gelassen, wie es ist." Fokus auf den <em>unveränderten Zustand</em>, den jemand nicht korrigiert hat. Oft mit Kritik.</li><li><strong>ばかり</strong> → „Immer nur das." Fokus auf die <em>Wiederholung oder Ausschließlichkeit</em>. Kann neutral oder genervt sein.</li></ul>',
          examples: [
            { jp: '会ったきり連絡がない。', romaji: 'Atta kiri renraku ga nai.', de: 'Seit dem Treffen kein Kontakt mehr. (Wendepunkt → Stille)' },
            { jp: 'テレビをつけっぱなしで寝てしまった。', romaji: 'Terebi o tsukeppanashi de nete shimatta.', de: 'Ich bin eingeschlafen und habe den Fernseher angelassen. (Zustand → Nachlässigkeit)' },
            { jp: '最近、仕事ばかりしている。', romaji: 'Saikin, shigoto bakari shite iru.', de: 'In letzter Zeit mache ich nur noch Arbeit. (Wiederholung → Ausschließlichkeit)' }
          ],
          tip: 'Eselsbrücke: きり = „Seit dem Moment — Funkstille." っぱなし = „Einfach so gelassen — typisch!" ばかり = „Immer nur das eine — langsam nervt es."'
        }
      ]
    },

    // ===================== LEKTION 39 =====================
    {
      id: 'lesson-39',
      number: 39,
      title: '～ものだ / ～ものではない',
      subtitle: 'Allgemeine Wahrheiten und Erinnerungen (Vertiefung)',
      level: 'N2',
      intro: 'Du hast ものだ bereits in [[lesson:lesson-29]] kennengelernt. Jetzt vertiefen wir die fortgeschritteneren Nuancen — insbesondere ～ものがある (Eindruck), ～というものだ (wahre Natur) und die emotionale Ausrufform ～ものだ/もんだ. Diese Konstruktionen machen den Unterschied zwischen einem soliden N3-Niveau und einem natürlich klingenden N2-Sprecher. ものだ ist wie ein Schweizer Taschenmesser der japanischen Grammatik — je mehr Verwendungen du kennst, desto vielseitiger wirst du.',
      sections: [
        {
          heading: 'ものがある — Starker Eindruck',
          text: '～ものがある drückt aus, dass etwas <strong>einen starken Eindruck hinterlässt</strong> oder <strong>eine gewisse Qualität hat</strong>, die man anerkennt. Im Deutschen: „Es hat etwas...", „Man muss anerkennen, dass...".',
          examples: [
            { jp: '彼の演説には感動させるものがある。', romaji: 'Kare no enzetsu ni wa kandō saseru mono ga aru.', de: 'Seine Rede hat etwas tief Bewegendes.' },
            { jp: 'この映画には考えさせられるものがある。', romaji: 'Kono eiga ni wa kangaesaserareru mono ga aru.', de: 'Dieser Film hat etwas, das einen zum Nachdenken bringt.' },
            { jp: '彼女の歌声には心を打つものがある。', romaji: 'Kanojo no utagoe ni wa kokoro o utsu mono ga aru.', de: 'In ihrer Stimme liegt etwas, das einem ans Herz geht.' }
          ]
        },
        {
          heading: 'というものだ — Das wahre Wesen',
          text: 'というものだ drückt die <strong>wahre Natur oder das Wesen</strong> einer Sache aus. Es fügt eine philosophische oder urteilende Note hinzu. Im Deutschen: „Das ist eben...", „Das nennt man...".',
          examples: [
            { jp: '人の気持ちを無視するのは失礼というものだ。', romaji: 'Hito no kimochi o mushi suru no wa shitsurei to iu mono da.', de: 'Die Gefühle anderer zu ignorieren — das IST Unhöflichkeit.' },
            { jp: 'それこそ本当の友情というものだ。', romaji: 'Sore koso hontō no yūjō to iu mono da.', de: 'Genau DAS ist wahre Freundschaft.' },
            { jp: '努力なしに成功するのは都合がよすぎるというものだ。', romaji: 'Doryoku nashi ni seikō suru no wa tsugō ga yosugiru to iu mono da.', de: 'Ohne Anstrengung Erfolg zu haben — das wäre zu schön, um wahr zu sein.' }
          ]
        },
        {
          heading: 'ものだ — Emotionaler Ausruf',
          text: 'ものだ (oft もんだ in der Umgangssprache) drückt <strong>Erstaunen, Bewunderung oder tiefe Emotion</strong> aus. Im Deutschen: „Was für ein...!", „Wie doch...!". Es verwandelt eine Aussage in einen gefühlvollen Ausruf.',
          examples: [
            { jp: 'よくこんな難しい試験に受かったものだ！', romaji: 'Yoku konna muzukashii shiken ni ukatta mono da!', de: 'Unglaublich, dass du diese schwere Prüfung bestanden hast!' },
            { jp: '大きくなったものだなあ。', romaji: 'Ōkiku natta mono da nā.', de: 'Wie groß du geworden bist!' },
            { jp: 'よくもそんなことが言えたものだ。', romaji: 'Yoku mo sonna koto ga ieta mono da.', de: 'Wie kannst du es nur wagen, so etwas zu sagen!' }
          ],
          tip: 'よく + Verb + ものだ kann sowohl Bewunderung als auch Empörung ausdrücken — der Kontext entscheidet. よく来てくれたものだ = „Toll, dass du gekommen bist!" vs. よくもそんなことを = „Wie kannst du nur!"'
        }
      ]
    },

    // ===================== LEKTION 40 =====================
    {
      id: 'lesson-40',
      number: 40,
      title: '～に対して / ～に比べて / ～に関して',
      subtitle: 'Vergleich und Bezug',
      level: 'N2',
      intro: 'Wer argumentieren, vergleichen und Bezüge herstellen will, braucht präzise Werkzeuge. Die drei Ausdrücke に対して, に比べて und に関して sind genau das: grammatische Präzisionsinstrumente, die aus einem vagen Text einen strukturierten machen. に対して zielt auf einen Gegensatz oder ein Gegenüber, に比べて stellt Dinge nebeneinander zum Vergleich, und に関して führt ein Thema ein. Zusammen sind sie das Fundament formellen Japanisch — unverzichtbar für JLPT-Texte, Nachrichten und akademische Diskussionen.',
      sections: [
        {
          heading: 'に対して — Gegenüber / Im Gegensatz',
          text: 'に対して hat zwei Hauptbedeutungen: (1) <strong>gegenüber</strong> jemandem/etwas (eine Haltung, ein Verhalten) und (2) <strong>im Gegensatz zu</strong> (kontrastierend). Im Deutschen: „Gegenüber...", „Während..., dagegen...".',
          examples: [
            { jp: '先生に対して失礼な態度を取ってはいけない。', romaji: 'Sensei ni taishite shitsurei na taido o totte wa ikenai.', de: 'Man darf dem Lehrer gegenüber nicht unhöflich sein.' },
            { jp: '兄は外向的なのに対して、弟は内向的だ。', romaji: 'Ani wa gaikōteki na no ni taishite, otōto wa naikōteki da.', de: 'Während der ältere Bruder extrovertiert ist, ist der jüngere introvertiert.' },
            { jp: '日本語は語順が自由なのに対して、ドイツ語は動詞の位置が固定されている。', romaji: 'Nihongo wa gojun ga jiyū na no ni taishite, doitsugo wa dōshi no ichi ga kotei sarete iru.', de: 'Während die Wortstellung im Japanischen frei ist, ist die Verbposition im Deutschen festgelegt.' }
          ]
        },
        {
          heading: 'に比べて — Im Vergleich zu',
          text: 'に比べて stellt zwei Dinge <strong>direkt nebeneinander zum Vergleich</strong>. Im Deutschen: „Im Vergleich zu...", „Verglichen mit...".',
          examples: [
            { jp: '去年に比べて、今年は暖かい。', romaji: 'Kyonen ni kurabete, kotoshi wa atatakai.', de: 'Im Vergleich zum letzten Jahr ist es dieses Jahr wärmer.' },
            { jp: '東京に比べて、大阪は食べ物が安い。', romaji: 'Tōkyō ni kurabete, Ōsaka wa tabemono ga yasui.', de: 'Verglichen mit Tokyo ist das Essen in Osaka günstig.' },
            { jp: '日本語に比べて、中国語は発音が難しい。', romaji: 'Nihongo ni kurabete, chūgokugo wa hatsuon ga muzukashii.', de: 'Im Vergleich zum Japanischen ist die Aussprache im Chinesischen schwierig.' }
          ],
          tip: 'に比べると ist eine gleichwertige Alternative zu に比べて — beide sind korrekt und austauschbar.'
        },
        {
          heading: 'に関して — Bezüglich / In Bezug auf',
          text: 'に関して führt ein <strong>Thema formal ein</strong>. Es ist das gehobene Äquivalent von について. Im Deutschen: „Bezüglich...", „In Bezug auf...", „Was ... betrifft...".',
          examples: [
            { jp: 'この件に関しては、後ほどご連絡いたします。', romaji: 'Kono ken ni kanshite wa, nochihodo go-renraku itashimasu.', de: 'Bezüglich dieser Angelegenheit werde ich mich später bei Ihnen melden.' },
            { jp: '日本の文化に関して質問がありますか。', romaji: 'Nihon no bunka ni kanshite shitsumon ga arimasu ka.', de: 'Haben Sie Fragen bezüglich der japanischen Kultur?' },
            { jp: '環境問題に関する議論が行われた。', romaji: 'Kankyō mondai ni kansuru giron ga okonawareta.', de: 'Es fand eine Diskussion bezüglich der Umweltproblematik statt.' }
          ],
          tip: 'に関して → vor Verben (に関して話す), に関する → vor Nomen (に関する本). Diese Unterscheidung ist wichtig!'
        },
        {
          heading: 'Verwandte Ausdrücke: について / にとって',
          text: 'Zur Vollständigkeit:<ul class="lesson-rules"><li><strong>について</strong> → „Über..." (allgemeiner, häufiger als に関して)</li><li><strong>にとって</strong> → „Für ... (aus Sicht von)" — drückt Perspektive aus</li></ul>',
          examples: [
            { jp: '日本の歴史について勉強している。', romaji: 'Nihon no rekishi ni tsuite benkyō shite iru.', de: 'Ich lerne über die japanische Geschichte.' },
            { jp: '私にとって家族が一番大切だ。', romaji: 'Watashi ni totte kazoku ga ichiban taisetsu da.', de: 'Für mich ist die Familie das Wichtigste.' },
            { jp: '外国人にとって、敬語は最も難しい部分だ。', romaji: 'Gaikokujin ni totte, keigo wa mottomo muzukashii bubun da.', de: 'Für Ausländer ist Keigo der schwierigste Teil.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 41 =====================
    {
      id: 'lesson-41',
      number: 41,
      title: '～ば～ほど',
      subtitle: 'Je mehr... desto mehr',
      level: 'N2',
      intro: 'Es gibt Dinge im Leben, die sich gegenseitig verstärken: Je mehr man übt, desto besser wird man. Je mehr man weiß, desto mehr Fragen hat man. Im Japanischen drückt ～ば～ほど genau diese proportionale Beziehung aus — und es ist dabei wunderbar elegant. Diese Konstruktion ist ein Favorit in Essays, Reden und philosophischen Aussagen. Wenn du sie einmal draufhast, wirst du feststellen, dass du sie ständig benutzen möchtest — je mehr du sie verwendest, desto natürlicher wird sie. Siehst du, was ich da gemacht habe?',
      sections: [
        {
          heading: 'Grundform: Verb + ば + Verb + ほど',
          text: 'Die Grundkonstruktion wiederholt dasselbe Verb: ば-Form + Wörterbuchform + ほど. Im Deutschen: „Je mehr man X, desto mehr Y." Das wiederholte Verb betont die steigende Intensität.',
          examples: [
            { jp: '勉強すればするほど面白くなる。', romaji: 'Benkyō sureba suru hodo omoshiroku naru.', de: 'Je mehr man lernt, desto interessanter wird es.' },
            { jp: '考えれば考えるほど分からなくなる。', romaji: 'Kangaereba kangaeru hodo wakaranaku naru.', de: 'Je mehr man darüber nachdenkt, desto verwirrender wird es.' },
            { jp: '食べれば食べるほどお腹が空く。', romaji: 'Tabereba taberu hodo onaka ga suku.', de: 'Je mehr man isst, desto hungriger wird man.' }
          ]
        },
        {
          heading: 'Mit Adjektiven',
          text: 'Bei <strong>い-Adjektiven</strong>: ～ければ～ほど. Bei <strong>な-Adjektiven</strong>: ～なら～なほど oder ～であれば～であるほど.',
          examples: [
            { jp: '安ければ安いほどいい。', romaji: 'Yasukereba yasui hodo ii.', de: 'Je billiger, desto besser.' },
            { jp: '大きければ大きいほどいい。', romaji: 'Ōkikereba ōkii hodo ii.', de: 'Je größer, desto besser.' },
            { jp: '静かなら静かなほど集中できる。', romaji: 'Shizuka nara shizuka na hodo shūchū dekiru.', de: 'Je ruhiger es ist, desto besser kann ich mich konzentrieren.' }
          ],
          tip: '～ば～ほどいい (je mehr, desto besser) ist eine extrem häufige Wendung im Alltag!'
        },
        {
          heading: 'Zwei verschiedene Verben / Adjektive',
          text: 'Man kann auch <strong>zwei verschiedene Ausdrücke</strong> kombinieren, um eine Ursache-Wirkungs-Beziehung zu zeigen.',
          examples: [
            { jp: '年を取れば取るほど、時間が速く感じる。', romaji: 'Toshi o toreba toru hodo, jikan ga hayaku kanjiru.', de: 'Je älter man wird, desto schneller vergeht die Zeit.' },
            { jp: '練習すればするほど上手になる。', romaji: 'Renshū sureba suru hodo jōzu ni naru.', de: 'Je mehr man übt, desto besser wird man.' },
            { jp: '日本語を学べば学ぶほど、日本の文化が好きになる。', romaji: 'Nihongo o manabeba manabu hodo, Nihon no bunka ga suki ni naru.', de: 'Je mehr man Japanisch lernt, desto mehr mag man die japanische Kultur.' }
          ]
        },
        {
          heading: 'Kurzformen und Varianten',
          text: '～ほど allein (ohne ば-Teil) kann ebenfalls „je mehr" ausdrücken, ist aber etwas informeller. Außerdem gibt es die feste Wendung ～ば～だけ mit ähnlicher Bedeutung.',
          examples: [
            { jp: '見るほど美しい。', romaji: 'Miru hodo utsukushii.', de: 'Je mehr man hinschaut, desto schöner ist es.' },
            { jp: '知れば知るほど、知らないことが増える。', romaji: 'Shireba shiru hodo, shiranai koto ga fueru.', de: 'Je mehr man weiß, desto mehr gibt es, was man nicht weiß.' },
            { jp: 'やればやるだけ成果が出る。', romaji: 'Yareba yaru dake seika ga deru.', de: 'Je mehr man tut, desto mehr Ergebnisse erzielt man.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 42 =====================
    {
      id: 'lesson-42',
      number: 42,
      title: '～っぽい / ～がち / ～気味',
      subtitle: 'Tendenzen ausdrücken',
      level: 'N2',
      intro: 'Nicht alles ist schwarz oder weiß — oft will man ausdrücken, dass jemand eine Tendenz hat, dass etwas „ein bisschen" so ist, oder dass man zu etwas neigt. Dafür bietet Japanisch drei wunderbare Suffixe: っぽい (sieht so aus, neigt zu), がち (tendiert leider zu) und 気味 (ein Hauch von). Jedes hat seinen eigenen Charakter und seine eigene Stimmung. Zusammen sind sie unverzichtbar für natürlich klingendes Japanisch auf mittlerem bis fortgeschrittenem Niveau.',
      sections: [
        {
          heading: 'っぽい — „Wirkt wie...", „Neigt zu..."',
          text: 'っぽい wird an Nomen, Verben (Stamm) oder い-Adjektive (ohne い) angehängt und drückt aus, dass etwas <strong>den Eindruck erweckt</strong> oder jemand <strong>dazu neigt</strong>. Im Deutschen: „...artig", „...mäßig", „wirkt wie...".',
          examples: [
            { jp: '彼は怒りっぽい。', romaji: 'Kare wa okorippoi.', de: 'Er ist leicht reizbar / wird schnell wütend.' },
            { jp: 'この色は白っぽい。', romaji: 'Kono iro wa shiroppoi.', de: 'Diese Farbe ist weißlich.' },
            { jp: '最近忘れっぽくなった。', romaji: 'Saikin wasureppoku natta.', de: 'In letzter Zeit vergesse ich leicht Dinge.' },
          ],
          tip: 'っぽい wird wie ein い-Adjektiv konjugiert: っぽくない, っぽかった, etc. Es kann sowohl neutral als auch leicht negativ sein.'
        },
        {
          heading: 'がち — Negative Tendenz',
          text: 'がち wird an den Verbstamm oder Nomen angehängt und drückt eine <strong>unerwünschte Tendenz</strong> aus — etwas passiert leider häufig. Im Deutschen: „neigt dazu, ...", „hat die Tendenz, ...".',
          examples: [
            { jp: '彼は遅刻しがちだ。', romaji: 'Kare wa chikoku shigachi da.', de: 'Er neigt dazu, zu spät zu kommen.' },
            { jp: '冬は風邪を引きがちだ。', romaji: 'Fuyu wa kaze o hikigachi da.', de: 'Im Winter neigt man dazu, sich zu erkälten.' },
            { jp: '一人暮らしは不規則な生活になりがちだ。', romaji: 'Hitorigurashi wa fukisoku na seikatsu ni narigachi da.', de: 'Beim Alleinleben neigt man zu einem unregelmäßigen Lebensstil.' }
          ],
          tip: 'がち hat fast immer eine negative Konnotation! Man sagt nicht 成功しがち (neigt zum Erfolg) — das wäre seltsam.'
        },
        {
          heading: '気味（ぎみ）— Ein Hauch von',
          text: '気味 wird an den Verbstamm oder Nomen angehängt und drückt aus, dass etwas <strong>in geringem Maße vorhanden ist</strong> oder <strong>leicht in eine Richtung tendiert</strong>. Im Deutschen: „ein bisschen...", „leicht...", „etwas...".',
          examples: [
            { jp: '風邪気味だから、今日は早く寝よう。', romaji: 'Kaze-gimi da kara, kyō wa hayaku neyō.', de: 'Ich fühle mich leicht erkältet, also gehe ich heute früh ins Bett.' },
            { jp: '最近太り気味だ。', romaji: 'Saikin futori-gimi da.', de: 'In letzter Zeit habe ich leicht zugenommen.' },
            { jp: '今日の会議は遅れ気味に始まった。', romaji: 'Kyō no kaigi wa okure-gimi ni hajimatta.', de: 'Die heutige Besprechung hat mit leichter Verspätung begonnen.' }
          ]
        },
        {
          heading: 'Vergleich der drei Suffixe',
          text: '<ul class="lesson-rules"><li><strong>っぽい</strong> → Äußerer Eindruck / allgemeine Tendenz (neutral bis leicht negativ)</li><li><strong>がち</strong> → Unerwünschte Gewohnheit / häufige negative Tendenz</li><li><strong>気味</strong> → Leichter Grad / Anfangsstadium von etwas</li></ul>',
          examples: [
            { jp: '忘れっぽい → 忘れがち → 疲れ気味', romaji: 'wasureppoi → wasuregachi → tsukare-gimi', de: 'vergesslich (Charakter) → neigt zum Vergessen (Tendenz) → leicht müde (aktueller Zustand)' },
            { jp: '彼は子供っぽい。', romaji: 'Kare wa kodomoppoi.', de: 'Er wirkt kindisch. (Eindruck)' },
            { jp: '子供は病気になりがちだ。', romaji: 'Kodomo wa byōki ni narigachi da.', de: 'Kinder neigen dazu, krank zu werden. (Tendenz)' }
          ]
        }
      ]
    },

    // ===================== LEKTION 43 =====================
    {
      id: 'lesson-43',
      number: 43,
      title: '～にしても / ～としても / ～にせよ',
      subtitle: 'Einräumungen',
      level: 'N2',
      intro: 'Manchmal muss man einräumen: Selbst WENN etwas wahr ist, ändert das am Ergebnis nichts. Im Deutschen sagt man „Selbst wenn...", „Auch wenn...", „Angenommen, dass...". Das Japanische hat dafür gleich drei elegante Konstruktionen, die sich in Formalität und Nuance unterscheiden. にしても ist der Allrounder, としても betont die Hypothese, und にせよ/にしろ gehört zur formellen Sprache. Wer diese drei beherrscht, kann Argumente geschickt einräumen und trotzdem seinen Punkt machen — eine Schlüsselkompetenz für Debatten und Essays.',
      sections: [
        {
          heading: 'にしても — Selbst wenn / Auch wenn',
          text: 'にしても ist der <strong>vielseitigste Ausdruck</strong> und wird sowohl in der Umgangssprache als auch in formelleren Kontexten verwendet. Es räumt ein: „Selbst wenn X wahr ist, gilt trotzdem Y."',
          examples: [
            { jp: '忙しいにしても、食事はちゃんと取るべきだ。', romaji: 'Isogashii ni shite mo, shokuji wa chanto toru beki da.', de: 'Auch wenn du beschäftigt bist, solltest du ordentlich essen.' },
            { jp: '冗談にしても、ひどすぎる。', romaji: 'Jōdan ni shite mo, hidosugiru.', de: 'Selbst als Witz ist das zu viel.' },
            { jp: '安いにしても、品質は大切だ。', romaji: 'Yasui ni shite mo, hinshitsu wa taisetsu da.', de: 'Selbst wenn es billig ist, ist Qualität wichtig.' }
          ]
        },
        {
          heading: 'としても — Angenommen, dass...',
          text: 'としても betont stärker die <strong>hypothetische Natur</strong>: „Angenommen, das wäre so..." Es eignet sich besonders für Szenarien, die möglicherweise gar nicht eintreten.',
          examples: [
            { jp: '宝くじに当たったとしても、仕事は辞めない。', romaji: 'Takarakuji ni atatta to shite mo, shigoto wa yamenai.', de: 'Selbst wenn ich im Lotto gewinnen würde, würde ich nicht aufhören zu arbeiten.' },
            { jp: '日本に住んだとしても、日本語が完璧になるとは限らない。', romaji: 'Nihon ni sunda to shite mo, nihongo ga kanpeki ni naru to wa kagiranai.', de: 'Selbst wenn man in Japan leben würde, heißt das nicht, dass das Japanisch perfekt wird.' },
            { jp: '謝ったとしても、許してもらえないだろう。', romaji: 'Ayamatta to shite mo, yurushite moraenai darō.', de: 'Selbst wenn ich mich entschuldigen würde, würde man mir wohl nicht verzeihen.' }
          ]
        },
        {
          heading: 'にせよ / にしろ — Formelle Einräumung',
          text: 'にせよ und にしろ sind <strong>formellere Varianten</strong> von にしても. にせよ ist die formellste Form und findet sich oft in schriftlichen Texten. にしろ liegt dazwischen.',
          examples: [
            { jp: '理由は何にせよ、遅刻は遅刻だ。', romaji: 'Riyū wa nan ni seyo, chikoku wa chikoku da.', de: 'Was auch immer der Grund sein mag, zu spät ist zu spät.' },
            { jp: '賛成にせよ反対にせよ、意見を言うべきだ。', romaji: 'Sansei ni seyo hantai ni seyo, iken o iu beki da.', de: 'Ob dafür oder dagegen — man sollte seine Meinung äußern.' },
            { jp: '好きにしろ嫌いにしろ、やらなければならない。', romaji: 'Suki ni shiro kirai ni shiro, yaranakereba naranai.', de: 'Ob man es mag oder nicht — man muss es tun.' }
          ],
          tip: 'にせよ～にせよ und にしろ～にしろ werden oft paarweise verwendet: „Ob A oder B — in beiden Fällen..." Das ist eine elegante Argumentationsstruktur.'
        },
        {
          heading: 'Nuancen im Vergleich',
          text: '<ul class="lesson-rules"><li><strong>にしても</strong> → Alltagssprache bis leicht formell, vielseitig</li><li><strong>としても</strong> → Betont hypothetische Annahme</li><li><strong>にせよ</strong> → Formell, schriftlich, „sei es nun..."</li><li><strong>にしろ</strong> → Zwischen にしても und にせよ</li></ul>',
          examples: [
            { jp: '失敗したにしても、経験にはなる。', romaji: 'Shippai shita ni shite mo, keiken ni wa naru.', de: 'Auch wenn man scheitert, sammelt man Erfahrung. (allgemein)' },
            { jp: '失敗したとしても、経験にはなる。', romaji: 'Shippai shita to shite mo, keiken ni wa naru.', de: 'Selbst angenommen, man scheitert — es wäre trotzdem eine Erfahrung. (hypothetisch)' },
            { jp: '失敗したにせよ、経験にはなる。', romaji: 'Shippai shita ni seyo, keiken ni wa naru.', de: 'Sei es, dass man scheitert — Erfahrung bleibt es allemal. (formell)' }
          ]
        }
      ]
    },

    // ===================== LEKTION 44 =====================
    {
      id: 'lesson-44',
      number: 44,
      title: '～ざるを得ない / ～ないわけにはいかない',
      subtitle: 'Unvermeidliches',
      level: 'N2/N1',
      intro: 'Es gibt Situationen, in denen man keine Wahl hat — man MUSS handeln, auch wenn man es eigentlich nicht möchte. Das Japanische hat dafür zwei kraftvolle Ausdrücke, die beide eine Art widerwillige Notwendigkeit vermitteln. ～ざるを得ない stammt aus der klassischen Sprache und klingt formell und entschlossen: „Ich kann nicht umhin, ..." ～ないわけにはいかない betont die sozialen oder moralischen Zwänge: „Es geht nicht, dass ich es NICHT tue." Beide drücken aus: Die Umstände lassen mir keine andere Wahl.',
      sections: [
        {
          heading: 'ざるを得ない — Ich kann nicht umhin',
          text: 'Verb-ない-Stamm + ざるを得ない bedeutet „man kann nicht umhin, etwas zu tun" — man wird <strong>durch die Umstände gezwungen</strong>. Es ist formell und wird oft in geschäftlichen oder offiziellen Kontexten verwendet. Ausnahme: する → せざるを得ない.',
          examples: [
            { jp: '証拠がある以上、認めざるを得ない。', romaji: 'Shōko ga aru ijō, mitomezaru o enai.', de: 'Angesichts der Beweise kann ich es nicht leugnen.' },
            { jp: '会社の方針なので、従わざるを得ない。', romaji: 'Kaisha no hōshin na node, shitagawazaru o enai.', de: 'Da es die Firmenpolitik ist, muss ich mich fügen.' },
            { jp: '電車が止まったので、タクシーを使わざるを得なかった。', romaji: 'Densha ga tomatta node, takushī o tsukawazaru o enakatta.', de: 'Weil der Zug ausfiel, musste ich notgedrungen ein Taxi nehmen.' },
          ],
          tip: 'ざる ist die klassische Verneinungsform (ず → ざる vor を). する wird zu せざる, nicht しざる. Dieses Muster ist eine der wenigen Stellen, wo klassisches Japanisch im modernen Sprachgebrauch überlebt hat.'
        },
        {
          heading: 'ないわけにはいかない — Es geht nicht, dass ich es nicht tue',
          text: 'Verb-ない-Form + わけにはいかない drückt aus, dass man aus <strong>sozialen, moralischen oder situativen Gründen</strong> handeln MUSS. Die doppelte Verneinung ergibt eine starke Bejahung: „Ich kann es mir nicht leisten, es NICHT zu tun."',
          examples: [
            { jp: '招待されたから、行かないわけにはいかない。', romaji: 'Shōtai sareta kara, ikanai wake ni wa ikanai.', de: 'Ich wurde eingeladen, also kann ich nicht NICHT hingehen.' },
            { jp: '親に心配をかけないわけにはいかない — いや、かけるわけにはいかないんだ。', romaji: 'Oya ni shinpai o kakenai wake ni wa ikanai — iya, kakeru wake ni wa ikanai n da.', de: 'Man kann seinen Eltern nicht KEINE Sorgen machen — nein, man darf ihnen keine Sorgen machen.' },
            { jp: '上司に報告しないわけにはいかない。', romaji: 'Jōshi ni hōkoku shinai wake ni wa ikanai.', de: 'Es geht nicht, dass ich dem Chef nicht Bericht erstatte.' }
          ]
        },
        {
          heading: 'Vergleich: ざるを得ない vs ないわけにはいかない',
          text: '<ul class="lesson-rules"><li><strong>ざるを得ない</strong> → Äußere Umstände zwingen: „Die Situation lässt mir keine Wahl"</li><li><strong>ないわけにはいかない</strong> → Soziale/moralische Pflicht: „Mein Pflichtgefühl erlaubt es nicht"</li></ul>Beide drücken Notwendigkeit aus, aber die Quelle des Zwangs ist unterschiedlich.',
          examples: [
            { jp: '台風で会社を休まざるを得なかった。', romaji: 'Taifū de kaisha o yasumazaru o enakatta.', de: 'Wegen des Taifuns musste ich der Arbeit fernbleiben. (äußerer Zwang)' },
            { jp: '約束したんだから、行かないわけにはいかない。', romaji: 'Yakusoku shita n da kara, ikanai wake ni wa ikanai.', de: 'Ich habe es versprochen, also muss ich hingehen. (moralische Pflicht)' }
          ],
          tip: 'ざるを得ない klingt schwerer und formeller — ideal für Geschäftssprache. ないわけにはいかない ist etwas alltäglicher und persönlicher.'
        }
      ]
    },

    // ===================== LEKTION 45 =====================
    {
      id: 'lesson-45',
      number: 45,
      title: '～かねる / ～かねない',
      subtitle: 'Können und Risiko',
      level: 'N2/N1',
      intro: 'かねる ist ein elegantes Verb, das in der formellen Sprache zu Hause ist — in Geschäftsbriefen, Kundenservice und diplomatischen Formulierungen. ～かねる bedeutet „leider nicht können" und ist die höflichste Art zu sagen: „Nein, das geht nicht." Sein Gegenstück ～かねない dreht die Bedeutung um: „Es könnte leider passieren" — eine Warnung vor einem unerwünschten Ergebnis. Wer diese beiden Formen kennt, kann sowohl höflich ablehnen als auch diplomatisch warnen.',
      sections: [
        {
          heading: 'かねる — Höfliche Ablehnung',
          text: 'Verb-Stamm + かねる bedeutet „leider nicht in der Lage sein, etwas zu tun". Es ist <strong>viel höflicher als できない</strong> und wird oft im Geschäftsleben und im Kundenservice verwendet. Im Deutschen: „Ich bedaure, dass ich nicht...", „Es ist mir leider nicht möglich, ...".',
          examples: [
            { jp: 'その要求にはお応えしかねます。', romaji: 'Sono yōkyū ni wa okotae shikanemasu.', de: 'Ich bedaure, dass ich Ihrer Anforderung nicht nachkommen kann.' },
            { jp: '個人情報をお教えしかねます。', romaji: 'Kojin jōhō o ooshie shikanemasu.', de: 'Es ist mir leider nicht möglich, persönliche Daten weiterzugeben.' },
            { jp: 'この条件では賛成しかねる。', romaji: 'Kono jōken de wa sansei shikaneru.', de: 'Unter diesen Bedingungen kann ich leider nicht zustimmen.' }
          ],
          tip: 'かねる klingt nach „ich würde ja gerne, aber leider kann ich nicht" — es schwingt Bedauern mit. Perfekt für höfliche Ablehnungen im Beruf.'
        },
        {
          heading: 'かねない — Es könnte passieren (Warnung)',
          text: 'Verb-Stamm + かねない bedeutet „es ist nicht auszuschließen, dass..." oder „es besteht die Gefahr, dass...". Es warnt vor einem <strong>unerwünschten möglichen Ergebnis</strong>. Im Deutschen: „Es könnte leider passieren, dass...", „Man riskiert, dass...".',
          examples: [
            { jp: 'そんな態度では、クビになりかねない。', romaji: 'Sonna taido de wa, kubi ni narikane nai.', de: 'Mit so einer Einstellung riskierst du, gefeuert zu werden.' },
            { jp: '放っておくと、大問題になりかねない。', romaji: 'Hōtte oku to, dai-mondai ni narikane nai.', de: 'Wenn man es ignoriert, könnte es zu einem großen Problem werden.' },
            { jp: '彼ならやりかねない。', romaji: 'Kare nara yarikane nai.', de: 'Ihm traue ich das zu. (Er könnte es wirklich tun.)' }
          ],
          tip: 'かねない wird fast ausschließlich für NEGATIVE Ergebnisse verwendet. Man sagt nicht 成功しかねない — das wäre wie eine Warnung vor Erfolg, was keinen Sinn ergibt.'
        },
        {
          heading: 'かねる vs できない — Stilvoll ablehnen',
          text: 'Der praktische Unterschied ist die <strong>Höflichkeitsstufe</strong>:<ul class="lesson-rules"><li><strong>できません</strong> → Neutral, sachlich: „Es geht nicht."</li><li><strong>かねます</strong> → Höflich, bedauernd: „Es ist mir leider nicht möglich."</li></ul>In E-Mails, Geschäftsbriefen und Kundeninteraktionen ist かねます die bevorzugte Wahl.',
          examples: [
            { jp: '返品はお受けできません。', romaji: 'Henpin wa ouke dekimasen.', de: 'Rückgaben sind nicht möglich. (sachlich)' },
            { jp: '返品はお受けしかねます。', romaji: 'Henpin wa ouke shikanemasu.', de: 'Wir bedauern, Rückgaben nicht entgegennehmen zu können. (höflich)' },
            { jp: 'ご期待に沿いかねる場合もございます。', romaji: 'Go-kitai ni soikaneru baai mo gozaimasu.', de: 'Es kann vorkommen, dass wir Ihren Erwartungen leider nicht entsprechen können.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 46 =====================
    {
      id: 'lesson-46',
      number: 46,
      title: '～に他ならない / ～にすぎない',
      subtitle: 'Betonung und Einschränkung',
      level: 'N2/N1',
      intro: 'In Debatten und Essays braucht man zwei grundlegende rhetorische Werkzeuge: etwas mit Nachdruck behaupten und etwas relativieren. に他ならない ist der Hammer: „Es ist nichts anderes als X!" — eine absolute Behauptung. にすぎない ist das Skalpell: „Es ist lediglich X" — eine elegante Einschränkung. Wer beide beherrscht, kann Argumente aufbauen wie ein Profi: erst den Punkt stark machen, dann relativieren — oder umgekehrt. Diese Formen sind das rhetorische Rückgrat anspruchsvoller japanischer Texte.',
      sections: [
        {
          heading: 'に他ならない — Nichts anderes als',
          text: 'Nomen + に他（ほか）ならない drückt eine <strong>starke, absolute Überzeugung</strong> aus: „X ist nichts anderes als Y." Im Deutschen: „Es ist nichts Geringeres als...", „Es liegt einzig und allein an...".',
          examples: [
            { jp: '彼の成功は努力の結果に他ならない。', romaji: 'Kare no seikō wa doryoku no kekka ni hoka naranai.', de: 'Sein Erfolg ist nichts anderes als das Ergebnis harter Arbeit.' },
            { jp: 'これは奇跡に他ならない。', romaji: 'Kore wa kiseki ni hoka naranai.', de: 'Das ist nichts Geringeres als ein Wunder.' },
            { jp: '環境破壊は人間の行動の結果に他ならない。', romaji: 'Kankyō hakai wa ningen no kōdō no kekka ni hoka naranai.', de: 'Die Umweltzerstörung ist einzig und allein das Ergebnis menschlichen Handelns.' }
          ],
          tip: 'に他ならない betont immer nachdrücklich — es hebt die wahre Natur oder den wahren Grund hervor, ob die Sache positiv oder negativ ist. Es ist das rhetorische Äquivalent eines Ausrufezeichens.'
        },
        {
          heading: 'にすぎない — Lediglich / Nur',
          text: 'Verb / Nomen + にすぎない drückt aus, dass etwas <strong>weniger wichtig oder bedeutend ist, als man denken könnte</strong>. Im Deutschen: „Es ist lediglich...", „Es ist nur...", „Es handelt sich bloß um...".',
          examples: [
            { jp: '私の意見にすぎません。', romaji: 'Watashi no iken ni sugimasen.', de: 'Es ist lediglich meine Meinung.' },
            { jp: 'これは噂にすぎない。', romaji: 'Kore wa uwasa ni suginai.', de: 'Das ist nur ein Gerücht.' },
            { jp: '彼はまだ学生にすぎない。', romaji: 'Kare wa mada gakusei ni suginai.', de: 'Er ist immer noch nur ein Student.' },
          ]
        },
        {
          heading: 'Rhetorische Kombination',
          text: 'Die wahre Kraft zeigt sich, wenn man beide Formen <strong>zusammen in einem Argument</strong> verwendet — erst einschränken, dann betonen (oder umgekehrt).',
          examples: [
            { jp: '確かに彼は一社員にすぎないが、その発言は会社全体の考えを反映しているに他ならない。', romaji: 'Tashika ni kare wa ichi-shain ni suginai ga, sono hatsugen wa kaisha zentai no kangae o han\'ei shite iru ni hoka naranai.', de: 'Er ist zwar nur ein einfacher Angestellter, aber seine Aussage spiegelt nichts anderes als die Haltung des gesamten Unternehmens wider.' },
            { jp: 'お金は道具にすぎない。大切なのは使い方に他ならない。', romaji: 'Okane wa dōgu ni suginai. Taisetsu na no wa tsukaikata ni hoka naranai.', de: 'Geld ist nur ein Werkzeug. Was wirklich zählt, ist einzig und allein die Art, wie man es benutzt.' }
          ],
          tip: 'にすぎない relativiert, に他ならない betont absolut. Zusammen erzeugen sie einen überzeugenden Kontrast — eine mächtige rhetorische Technik.'
        }
      ]
    },

    // ===================== LEKTION 47 =====================
    {
      id: 'lesson-47',
      number: 47,
      title: '～たりとも / ～すら / ～だに',
      subtitle: 'Extreme Betonung',
      level: 'N1',
      intro: 'Auf N1-Niveau wird die Sprache poetisch, rhetorisch und kraftvoll. Die drei Ausdrücke たりとも, すら und だに sind Werkzeuge der extremen Betonung, die in Reden, literarischen Texten und formellen Schriften zu Hause sind. たりとも sagt: „Nicht einmal eine einzige Sekunde!" すら geht noch weiter als さえ und sagt: „Nicht einmal DAS!" だに ist die seltenste und literarischste Form: „Allein der Gedanke daran..." Wer diese Formen kennt, versteht die Tiefe und Eleganz der japanischen Sprache auf höchstem Niveau.',
      sections: [
        {
          heading: 'たりとも — Nicht einmal ein einziges...',
          text: 'Zählwort / Mengenangabe + たりとも + Verneinung drückt aus, dass <strong>nicht einmal die kleinste Einheit</strong> erlaubt, vorhanden oder akzeptabel ist. Im Deutschen: „Nicht einmal ein einziges...", „Kein einziger...".',
          examples: [
            { jp: '一秒たりとも無駄にしたくない。', romaji: 'Ichibyō taritomo muda ni shitaku nai.', de: 'Ich möchte nicht einmal eine einzige Sekunde verschwenden.' },
            { jp: '一歩たりとも動くな！', romaji: 'Ippo taritomo ugoku na!', de: 'Beweg dich nicht einen einzigen Schritt!' },
            { jp: '一円たりとも貸さない。', romaji: 'Ichien taritomo kasanai.', de: 'Ich werde nicht einmal einen einzigen Yen verleihen.' },
          ],
          tip: 'たりとも steht fast immer nach einer Mengenangabe mit „eins" (一秒, 一歩, 一円, 一日) und wird immer von einer Verneinung gefolgt.'
        },
        {
          heading: 'すら — Nicht einmal (stärker als さえ)',
          text: 'すら ist eine <strong>literarische, intensivere Version von さえ</strong>. Es betont, dass selbst das Minimum oder Selbstverständlichste nicht gegeben ist. Im Deutschen: „Nicht einmal...", „Selbst... nicht".',
          examples: [
            { jp: '名前すら知らない。', romaji: 'Namae sura shiranai.', de: 'Ich kenne nicht einmal den Namen.' },
            { jp: '子供ですら解ける問題だ。', romaji: 'Kodomo de sura tokeru mondai da.', de: 'Es ist eine Aufgabe, die selbst ein Kind lösen kann.' },
            { jp: '彼は挨拶すらしなかった。', romaji: 'Kare wa aisatsu sura shinakatta.', de: 'Er hat nicht einmal gegrüßt.' },
          ],
          tip: 'すら klingt literarischer und dramatischer als さえ. In der Alltagssprache verwendet man eher さえ, in Texten und Reden すら.'
        },
        {
          heading: 'だに — Allein schon der Gedanke',
          text: 'だに ist die <strong>seltenste und literarischste</strong> dieser drei Formen. Sie wird fast ausschließlich mit Verben des Denkens verwendet: 想像する, 考える, 思う. Im Deutschen: „Allein der Gedanke...", „Schon die bloße Vorstellung...".',
          examples: [
            { jp: '想像だにしなかった結果だ。', romaji: 'Sōzō dani shinakatta kekka da.', de: 'Ein Ergebnis, das ich mir nicht einmal hätte vorstellen können.' },
            { jp: '考えるだに恐ろしい。', romaji: 'Kangaeru dani osoroshii.', de: 'Allein der Gedanke daran ist furchteinflößend.' },
            { jp: '予想だにしない展開だった。', romaji: 'Yosō dani shinai tenkai datta.', de: 'Es war eine Entwicklung, die niemand hätte vorhersehen können.' }
          ],
          tip: 'だに ist auf wenige feste Wendungen beschränkt. Die häufigsten sind: 想像だにしない, 予想だにしない, 考えるだに. Man begegnet ihr hauptsächlich in Nachrichten und Literatur.'
        }
      ]
    },

    // ===================== LEKTION 48 =====================
    {
      id: 'lesson-48',
      number: 48,
      title: '～をもって / ～を踏まえて / ～を余儀なくされる',
      subtitle: 'Formelle Ausdrücke',
      level: 'N1',
      intro: 'N1-Grammatik ist oft die Grammatik der offiziellen Welt — Geschäftsbriefe, Nachrichten, Regierungsdokumente und akademische Texte. Die drei Ausdrücke をもって, を踏まえて und を余儀なくされる gehören zu diesem Register. をもって ist die formelle Art zu sagen „mit" oder „zum Zeitpunkt von". を踏まえて bedeutet „auf Grundlage von" — man berücksichtigt etwas bei einer Entscheidung. Und を余儀なくされる beschreibt eine erzwungene Handlung — man wird genötigt. Wer diese Formen kennt, kann japanische Nachrichten lesen und formelle Texte verfassen.',
      sections: [
        {
          heading: 'をもって — Mit / Zum Zeitpunkt von',
          text: 'をもって hat zwei Hauptbedeutungen: (1) <strong>Mittel oder Art und Weise</strong>: „mit..., durch..." und (2) <strong>Zeitpunkt eines Endes oder Beginns</strong>: „zum..., ab dem...". Es ist eine formelle Alternative zu で.',
          examples: [
            { jp: '本日をもって閉店いたします。', romaji: 'Honjitsu o motte heiten itashimasu.', de: 'Zum heutigen Tag schließen wir unser Geschäft.' },
            { jp: '書面をもってお知らせいたします。', romaji: 'Shomen o motte oshirase itashimasu.', de: 'Wir informieren Sie hiermit schriftlich.' },
            { jp: '誠意をもって対応する。', romaji: 'Seii o motte taiō suru.', de: 'Mit Aufrichtigkeit handeln.' },
          ],
          tip: '本日をもって (zum heutigen Tag) ist eine sehr häufige Wendung in Geschäftsankündigungen — Schließungen, Kündigungen, letzte Arbeitstage.'
        },
        {
          heading: 'を踏まえて — Auf Grundlage von',
          text: 'を踏まえて (von 踏まえる — „berücksichtigen, sich auf etwas stützen") bedeutet, dass man <strong>etwas als Basis oder Ausgangspunkt für eine Entscheidung nimmt</strong>. Im Deutschen: „Auf Grundlage von...", „Unter Berücksichtigung von...", „In Anbetracht von...".',
          examples: [
            { jp: '調査結果を踏まえて、計画を見直す。', romaji: 'Chōsa kekka o fumaete, keikaku o minaosu.', de: 'Auf Grundlage der Untersuchungsergebnisse überarbeiten wir den Plan.' },
            { jp: '今回の経験を踏まえて、改善策を考えたい。', romaji: 'Konkai no keiken o fumaete, kaizen-saku o kangaetai.', de: 'Unter Berücksichtigung der diesmaligen Erfahrung möchte ich Verbesserungsmaßnahmen überlegen.' },
            { jp: '皆さんのご意見を踏まえた上で、最終決定を行います。', romaji: 'Minasan no go-iken o fumaeta ue de, saishū kettei o okonaimasu.', de: 'Auf Grundlage aller Ihrer Meinungen treffen wir die endgültige Entscheidung.' }
          ]
        },
        {
          heading: 'を余儀なくされる — Gezwungen werden',
          text: 'を余儀（よぎ）なくされる bedeutet „zu etwas gezwungen werden" — die Umstände lassen keine andere Wahl. Es ist <strong>formeller als ざるを得ない</strong> und findet sich häufig in Nachrichten und offiziellen Berichten.',
          examples: [
            { jp: '台風のため、イベントは中止を余儀なくされた。', romaji: 'Taifū no tame, ibento wa chūshi o yogi naku sareta.', de: 'Wegen des Taifuns wurde die Veranstaltung zur Absage gezwungen.' },
            { jp: '住民は避難を余儀なくされた。', romaji: 'Jūmin wa hinan o yogi naku sareta.', de: 'Die Bewohner wurden zur Evakuierung gezwungen.' },
            { jp: '会社は大規模なリストラを余儀なくされている。', romaji: 'Kaisha wa daikibo na risutora o yogi naku sarete iru.', de: 'Das Unternehmen ist zu umfangreichen Umstrukturierungen gezwungen.' }
          ],
          tip: 'を余儀なくされる wird fast ausschließlich in der Passivform verwendet und beschreibt immer eine unfreiwillige, durch äußere Umstände erzwungene Handlung.'
        }
      ]
    },

    // ===================== LEKTION 49 =====================
    {
      id: 'lesson-49',
      number: 49,
      title: '～ともなると / ～ともなれば',
      subtitle: 'Wenn man bedenkt, dass...',
      level: 'N1',
      intro: 'Es gibt Momente, in denen man einen Status, eine Position oder eine Situation betrachtet und feststellt: Ab diesem Punkt gelten andere Regeln. ～ともなると und ～ともなれば drücken genau das aus: „Wenn es so weit ist, dass..." oder „Wenn man erst einmal X ist/erreicht hat..." Sie implizieren, dass mit einem bestimmten Status auch bestimmte Erwartungen, Pflichten oder Konsequenzen einhergehen. Es sind Ausdrücke der Reflexion und des Perspektivwechsels — typisch für Betrachtungen über Karriere, Alter, Verantwortung und gesellschaftliche Rollen.',
      sections: [
        {
          heading: 'ともなると — Wenn es so weit kommt, dass...',
          text: 'Nomen + ともなると drückt aus, dass ab einem <strong>bestimmten Punkt oder Status die Situation sich verändert</strong>. Es impliziert: „Wenn man erst einmal X ist, dann..." Im Deutschen: „Wenn es so weit ist, dass...", „Sobald man einmal...".',
          examples: [
            { jp: '社長ともなると、責任が重い。', romaji: 'Shachō to mo naru to, sekinin ga omoi.', de: 'Wenn man erst einmal Firmenchef ist, trägt man schwere Verantwortung.' },
            { jp: '大学生ともなると、自分で考える力が求められる。', romaji: 'Daigakusei to mo naru to, jibun de kangaeru chikara ga motomerareru.', de: 'Wenn man Universitätsstudent ist, wird eigenständiges Denken erwartet.' },
            { jp: '12月ともなると、街はクリスマスムード一色になる。', romaji: 'Jūnigatsu to mo naru to, machi wa kurisumasu mūdo isshoku ni naru.', de: 'Wenn erst einmal Dezember ist, ist die Stadt ganz in Weihnachtsstimmung.' }
          ]
        },
        {
          heading: 'ともなれば — Wenn man bedenkt, dass...',
          text: 'ともなれば ist fast synonym mit ともなると, hat aber einen leicht <strong>stärkeren, konditionaleren Ton</strong>. Es betont die Erwartung noch mehr: „Wenn man in einer solchen Position ist, dann versteht es sich von selbst, dass...".',
          examples: [
            { jp: '親ともなれば、子供のことが一番心配だ。', romaji: 'Oya to mo nareba, kodomo no koto ga ichiban shinpai da.', de: 'Wenn man Elternteil ist, macht man sich am meisten Sorgen um die Kinder.' },
            { jp: 'プロともなれば、この程度のことはできて当然だ。', romaji: 'Puro to mo nareba, kono teido no koto wa dekite tōzen da.', de: 'Wenn man ein Profi ist, ist es selbstverständlich, dass man so etwas kann.' },
            { jp: '有名人ともなれば、プライバシーを守るのは難しい。', romaji: 'Yūmeijin to mo nareba, puraibashī o mamoru no wa muzukashii.', de: 'Wenn man eine berühmte Person ist, ist es schwer, seine Privatsphäre zu schützen.' }
          ],
          tip: 'ともなると/ともなれば drücken eine „mit Status kommt Verantwortung"-Philosophie aus — ein Konzept, das in der japanischen Gesellschaft besonders wichtig ist.'
        },
        {
          heading: 'Nuancen und Verwendung',
          text: 'Beide Formen sind fast austauschbar. Feiner Unterschied:<ul class="lesson-rules"><li><strong>ともなると</strong> → Beschreibender, beobachtender Ton: „Wenn es so weit ist..."</li><li><strong>ともなれば</strong> → Konditionalerer Ton: „Gesetzt den Fall, dass..."</li></ul>Beide werden hauptsächlich mit Nomen verwendet (Status, Zeitpunkt, Position).',
          examples: [
            { jp: '夏ともなると、毎週末ビーチに行く人が多い。', romaji: 'Natsu to mo naru to, maishūmatsu bīchi ni iku hito ga ōi.', de: 'Wenn der Sommer kommt, gehen viele Leute jedes Wochenende an den Strand.' },
            { jp: '30歳ともなれば、将来のことを考え始める。', romaji: 'Sanjussai to mo nareba, shōrai no koto o kangae hajimeru.', de: 'Wenn man erst 30 ist, beginnt man, über die Zukunft nachzudenken.' },
            { jp: '卒業ともなると、寂しさを感じる。', romaji: 'Sotsugyō to mo naru to, sabishisa o kanjiru.', de: 'Wenn der Abschluss kommt, fühlt man Wehmut.' }
          ]
        }
      ]
    },

    // ===================== LEKTION 50 =====================
    {
      id: 'lesson-50',
      number: 50,
      title: '～んばかりに / ～まじき / ～べからず',
      subtitle: 'Literarische und alte Formen',
      level: 'N1',
      intro: 'Am Ende unserer grammatischen Reise stehen drei Ausdrücke, die aus der klassischen japanischen Sprache stammen und bis heute in formellen, literarischen und öffentlichen Kontexten lebendig sind. ～んばかりに beschreibt eine so intensive Handlung, dass es scheint, als würde gleich etwas passieren — „als ob gleich..." ～まじき drückt moralische Verurteilung aus: „Das ist unverzeihlich für jemanden, der..." Und ～べからず ist das formelle Verbot, das man auf Schildern und in Vorschriften findet: „Es ist verboten!" Wer diese Formen erkennt, erschließt sich eine neue Schicht der japanischen Sprache — die Brücke zwischen Klassik und Moderne.',
      sections: [
        {
          heading: 'んばかりに — Als ob gleich...',
          text: 'Verb-ない-Stamm + んばかりに (Ausnahme: する → せんばかりに) beschreibt eine <strong>extreme Intensität</strong> — es sieht so aus, als würde gleich etwas passieren, auch wenn es nicht wirklich passiert. Im Deutschen: „Als ob gleich...", „Fast so, als würde...".',
          examples: [
            { jp: '彼女は泣かんばかりに頼んだ。', romaji: 'Kanojo wa nakan bakari ni tanonda.', de: 'Sie bat so verzweifelt, als würde sie gleich anfangen zu weinen.' },
            { jp: '会場は割れんばかりの拍手に包まれた。', romaji: 'Kaijō wa waren bakari no hakushu ni tsutsumareta.', de: 'Der Saal war in tosenden Applaus gehüllt, als würde er gleich bersten.' },
            { jp: '目を輝かせんばかりに話を聞いていた。', romaji: 'Me o kagayakasen bakari ni hanashi o kiite ita.', de: 'Er hörte mit so leuchtenden Augen zu, als würden sie gleich strahlen.' }
          ],
          tip: 'んばかり kommt von der klassischen Form ん (= む, Intention/Vermutung). Die Konstruktion lebt bis heute in der Schriftsprache und in Nachrichten.'
        },
        {
          heading: 'まじき — Unverzeihlich für einen...',
          text: 'Nomen + にあるまじき / Nomen + としてあるまじき drückt aus, dass ein Verhalten <strong>für jemanden in einer bestimmten Position unverzeihlich</strong> ist. Im Deutschen: „Unwürdig eines...", „Unverzeihlich für einen...".',
          examples: [
            { jp: '教師にあるまじき行為だ。', romaji: 'Kyōshi ni aru majiki kōi da.', de: 'Das ist ein Verhalten, das eines Lehrers unwürdig ist.' },
            { jp: '医者としてあるまじき発言をした。', romaji: 'Isha to shite aru majiki hatsugen o shita.', de: 'Er hat eine Äußerung gemacht, die eines Arztes unwürdig ist.' },
            { jp: 'プロ選手にあるまじきミスだ。', romaji: 'Puro senshu ni aru majiki misu da.', de: 'Das ist ein Fehler, der einem Profisportler nicht passieren darf.' }
          ],
          tip: 'まじき stammt vom klassischen まじ (= べきではない, „sollte nicht"). Man findet es heute hauptsächlich in Nachrichtenkommentaren und formellen Kritiken.'
        },
        {
          heading: 'べからず — Es ist verboten!',
          text: 'Verb-Wörterbuchform + べからず ist ein <strong>formelles, kategorisches Verbot</strong>. Man findet es auf Schildern, in Vorschriften und Regeln. Im Deutschen: „Es ist verboten!", „... ist untersagt!" Es klingt alt und autoritär.',
          examples: [
            { jp: '入るべからず。', romaji: 'Hairu bekarazu.', de: 'Betreten verboten!' },
            { jp: '忘るべからず。', romaji: 'Wasuru bekarazu.', de: 'Vergiss es niemals! / Nie vergessen!' },
            { jp: '初心忘るべからず。', romaji: 'Shoshin wasuru bekarazu.', de: 'Vergiss niemals den Anfängergeist! (Berühmtes Sprichwort)' },
          ],
          tip: '初心忘るべからず ist eines der bekanntesten japanischen Sprichwörter. Es stammt von Zeami, dem Begründer des Nō-Theaters, und wird heute noch oft zitiert — in Ansprachen, Motivationsreden und als Lebensweisheit.'
        },
        {
          heading: 'Klassisches Japanisch im Alltag',
          text: 'Diese drei Formen zeigen, wie <strong>klassisches Japanisch bis heute lebendig ist</strong>. Man begegnet ihnen in bestimmten Kontexten:<ul class="lesson-rules"><li><strong>んばかりに</strong> → Literatur, Nachrichten, gehobene Erzählung</li><li><strong>まじき</strong> → Nachrichtenkommentare, formelle Kritik</li><li><strong>べからず</strong> → Schilder, Regeln, Sprichwörter</li></ul>',
          examples: [
            { jp: '喜びに溢れんばかりの表情だった。', romaji: 'Yorokobi ni afuren bakari no hyōjō datta.', de: 'Sein Gesichtsausdruck war so, als würde er gleich vor Freude überlaufen. (literarisch)' },
            { jp: '政治家にあるまじき発言として批判された。', romaji: 'Seijika ni aru majiki hatsugen to shite hihan sareta.', de: 'Es wurde als eine Äußerung kritisiert, die eines Politikers unwürdig ist. (Nachrichten)' },
            { jp: '芝生に入るべからず。', romaji: 'Shibafu ni hairu bekarazu.', de: 'Rasen betreten verboten! (Schild)' }
          ]
        }
      ]
    },

// ===================== LEKTION 51 =====================
    {
      id: 'lesson-51',
      number: 51,
      title: '～ながらも / ～つつも / ～ものの',
      subtitle: 'Zugeständnis und Widerspruch',
      level: 'N1',
      intro: 'In dieser Lektion beschäftigen wir uns mit drei wichtigen konzessiven Ausdrücken der japanischen Sprache, die alle eine Form von „obwohl" oder „trotzdem" ausdrücken. Obwohl sie sich in ihrer Grundbedeutung ähneln, unterscheiden sie sich in Nuance, Formalität und Verwendungskontext erheblich. ～ながらも betont einen inneren Widerspruch zwischen zwei gleichzeitig bestehenden Zuständen, ～つつも drückt aus, dass man sich einer Sache bewusst ist, aber dennoch anders handelt, und ～ものの markiert eine Erwartung, die im zweiten Satzteil enttäuscht wird. Das Beherrschen dieser drei Formen ist für das N1-Niveau unverzichtbar, da sie in formellen Texten, Zeitungsartikeln und literarischen Werken häufig vorkommen.',
      sections: [
        {
          heading: '～ながらも — Obwohl / Trotz (innerer Widerspruch)',
          text: '～ながらも wird an die Stammform von Verben, an Adjektive oder Nomen angehängt und drückt aus, dass zwei widersprüchliche Zustände oder Eigenschaften gleichzeitig bestehen. Es betont einen <strong>inhärenten Widerspruch</strong> — etwas ist so, obwohl man das Gegenteil erwarten würde. Bei い-Adjektiven wird die Grundform verwendet (小さいながらも), bei な-Adjektiven der Stamm (残念ながらも), und bei Nomen wird das Nomen direkt angehängt (子供ながらも). Diese Form hat einen leicht <em>literarischen</em> Beiklang und wird sowohl schriftlich als auch mündlich in gehobener Sprache verwendet.',
          examples: [
            { jp: '彼は貧しいながらも、幸せに暮らしている。', romaji: 'Kare wa mazushii nagara mo, shiawase ni kurashite iru.', de: 'Obwohl er arm ist, lebt er glücklich.' },
            { jp: '小さいながらも、この会社は世界的に有名だ。', romaji: 'Chiisai nagara mo, kono kaisha wa sekaiteki ni yūmei da.', de: 'Obwohl sie klein ist, ist diese Firma weltweit bekannt.' },
            { jp: '子供ながらも、その少年は驚くべき才能を持っている。', romaji: 'Kodomo nagara mo, sono shōnen wa odoroku beki sainō o motte iru.', de: 'Obwohl er ein Kind ist, besitzt dieser Junge ein erstaunliches Talent.' },
          ],
          tip: 'Merke: ～ながらも betont, dass zwei Eigenschaften gleichzeitig existieren, die eigentlich im Widerspruch stehen. Das も verstärkt den konzessiven Charakter — ohne も (also nur ～ながら) kann es auch einfach „während" bedeuten.'
        },
        {
          heading: '～つつも — Obwohl man weiß / Obwohl man es tut (bewusster Widerspruch)',
          text: '～つつも wird an die Verb-Stammform (ます-Form ohne ます) angehängt und drückt aus, dass jemand sich einer Sache <strong>bewusst ist</strong>, aber trotzdem anders handelt oder fühlt. Es enthält oft eine Nuance von <em>Selbstvorwurf</em> oder <em>innerem Konflikt</em> — man weiß, was richtig wäre, tut aber das Gegenteil. Diese Form ist formeller als ～ながらも und kommt besonders in der Schriftsprache, in Essays und in introspektiven Texten vor. Sie wird <strong>nur mit Verben</strong> verwendet, nicht mit Adjektiven oder Nomen.',
          examples: [
            { jp: '体に悪いと知りつつも、タバコをやめられない。', romaji: 'Karada ni warui to shiri tsutsu mo, tabako o yamerarenai.', de: 'Obwohl ich weiß, dass es schlecht für den Körper ist, kann ich mit dem Rauchen nicht aufhören.' },
            { jp: '申し訳ないと思いつつも、彼の頼みを断った。', romaji: 'Mōshiwakenai to omoi tsutsu mo, kare no tanomi o kotowatta.', de: 'Obwohl es mir leidtat, lehnte ich seine Bitte ab.' },
            { jp: '危険を感じつつも、彼女は前に進み続けた。', romaji: 'Kiken o kanji tsutsu mo, kanojo wa mae ni susumi tsuzuketa.', de: 'Obwohl sie die Gefahr spürte, ging sie weiter voran.' },
          ],
          tip: '～つつも impliziert fast immer ein Bewusstsein des Widerspruchs. Wenn du sagen willst „Ich weiß es eigentlich besser, aber...", ist ～つつも die perfekte Wahl.'
        },
        {
          heading: '～ものの — Zwar..., aber / Obwohl (enttäuschte Erwartung)',
          text: '～ものの wird an die einfache Form (Verben, い-Adjektive in Grundform, な-Adjektive + な, Nomen + である) angehängt und drückt aus, dass etwas zwar der Fall ist, das erwartete Ergebnis aber <strong>nicht eintritt</strong>. Es hat die Nuance einer <em>enttäuschten Erwartung</em>: Die Situation im ersten Satzteil würde normalerweise zu einem bestimmten Ergebnis führen, aber der zweite Satzteil zeigt, dass es anders kam. ～ものの ist stilistisch neutral bis leicht formell und wird sowohl gesprochen als auch geschrieben häufig verwendet.',
          examples: [
            { jp: '日本語を何年も勉強したものの、まだ流暢に話せない。', romaji: 'Nihongo o nannen mo benkyō shita mono no, mada ryūchō ni hanasenai.', de: 'Obwohl ich jahrelang Japanisch gelernt habe, kann ich es immer noch nicht fließend sprechen.' },
            { jp: '新しいパソコンを買ったものの、使い方がよくわからない。', romaji: 'Atarashii pasokon o katta mono no, tsukaikata ga yoku wakaranai.', de: 'Ich habe zwar einen neuen Computer gekauft, weiß aber nicht genau, wie man ihn benutzt.' },
            { jp: '転職したいと思っているものの、なかなか行動に移せない。', romaji: 'Tenshoku shitai to omotte iru mono no, nakanaka kōdō ni utsusenai.', de: 'Ich möchte zwar den Job wechseln, kann es aber nicht in die Tat umsetzen.' },
          ],
          tip: 'Vergleich: ～ものの fokussiert auf das enttäuschende Ergebnis, ～ながらも auf den gleichzeitigen Widerspruch, und ～つつも auf das bewusste Handeln gegen besseres Wissen.'
        },
        {
          heading: 'Nuancenvergleich und Zusammenfassung',
          text: 'Alle drei Ausdrücke bedeuten „obwohl", unterscheiden sich aber in ihrer Perspektive. <strong>～ながらも</strong> stellt einen objektiven Widerspruch zwischen zwei Zuständen fest und kann mit Verben, Adjektiven und Nomen verwendet werden. <strong>～つつも</strong> betont das subjektive Bewusstsein des Sprechers über den Widerspruch und wird nur mit Verben benutzt — es hat oft eine selbstkritische Note. <strong>～ものの</strong> drückt aus, dass das Ergebnis hinter der Erwartung zurückbleibt, und ist die vielseitigste der drei Formen. In formellen Texten werden alle drei häufig verwendet, wobei ～つつも am literarischsten wirkt.',
          examples: [
            { jp: '努力しながらも、結果が出なかった。', romaji: 'Doryoku shi nagara mo, kekka ga denakatta.', de: '(Objektiv:) Obwohl er sich anstrengte, gab es keine Ergebnisse.' },
            { jp: '努力すべきだと分かりつつも、怠けてしまった。', romaji: 'Doryoku subeki da to wakari tsutsu mo, namakete shimatta.', de: '(Bewusst:) Obwohl ich wusste, dass ich mich anstrengen sollte, war ich faul.' },
            { jp: '努力したものの、結果が出なかった。', romaji: 'Doryoku shita mono no, kekka ga denakatta.', de: '(Enttäuschung:) Ich habe mich zwar angestrengt, aber es gab keine Ergebnisse.' }
          ]
        }
      ]
    },
    // ===================== LEKTION 52 =====================
    {
      id: 'lesson-52',
      number: 52,
      title: '～に至る / ～に至って / ～に至っては',
      subtitle: 'Bis hin zu... / Als es soweit war...',
      level: 'N1',
      intro: 'Diese Lektion behandelt drei eng verwandte Ausdrücke, die alle auf dem Verb 至る (itaru, „erreichen, gelangen") basieren. Sie beschreiben eine Entwicklung, die einen bestimmten Punkt erreicht — sei es einen Höhepunkt, einen Wendepunkt oder einen extremen Fall. ～に至る beschreibt den Prozess, der zu einem bestimmten Punkt führt, ～に至って markiert den Moment, an dem eine entscheidende Veränderung eintritt, und ～に至っては hebt einen besonders extremen oder erwähnenswerten Fall hervor. Diese Ausdrücke sind typisch für formelle Schriftsprache, Nachrichtentexte und akademische Abhandlungen und gehören zum Kernwortschatz der N1-Prüfung.',
      sections: [
        {
          heading: '～に至る / ～に至るまで — Bis hin zu / Dazu kommen, dass',
          text: '～に至る beschreibt einen Prozess oder eine Entwicklung, die schließlich einen bestimmten Punkt <strong>erreicht</strong>. Es betont den Weg oder die Kette von Ereignissen, die zu diesem Ergebnis geführt haben. In der Form ～に至るまで bedeutet es „bis hin zu" und betont die <em>Reichweite</em> oder den <em>Umfang</em> von etwas. Die nominalisierte Form ～に至った経緯 (ni itatta keii) bedeutet „die Umstände, die dazu geführt haben" und ist ein sehr häufiger Ausdruck in formellen Berichten.',
          examples: [
            { jp: '交渉は決裂に至った。', romaji: 'Kōshō wa ketsuretsu ni itatta.', de: 'Die Verhandlungen sind zum Scheitern gekommen.' },
            { jp: '事態が悪化し、ついに辞任に至った。', romaji: 'Jitai ga akka shi, tsui ni jinin ni itatta.', de: 'Die Lage verschlechterte sich und führte schließlich zum Rücktritt.' },
            { jp: 'この計画に至った経緯を説明いたします。', romaji: 'Kono keikaku ni itatta keii o setsumei itashimasu.', de: 'Ich werde die Umstände erläutern, die zu diesem Plan geführt haben.' },
          ],
          tip: '～に至る hat einen sachlichen, berichtenden Ton. Verwende es, wenn du eine Kette von Ereignissen beschreibst, die zu einem Ergebnis geführt hat.'
        },
        {
          heading: '～に至って / ～に至っても — Als es soweit war / Selbst als es soweit war',
          text: '～に至って markiert einen <strong>Wendepunkt</strong>: Es beschreibt den Moment, an dem eine Situation so weit fortgeschritten ist, dass endlich eine Reaktion oder Erkenntnis eintritt. Die Nuance ist oft „erst als es so weit kam" — es impliziert, dass die Reaktion <em>zu spät</em> oder <em>erst im letzten Moment</em> erfolgte. Die negative Variante ～に至っても bedeutet „selbst als es so weit war" und drückt aus, dass <strong>nicht einmal</strong> in dieser extremen Situation eine erwartete Reaktion erfolgte.',
          examples: [
            { jp: '病状が深刻になるに至って、ようやく医者に行った。', romaji: 'Byōjō ga shinkoku ni naru ni itatte, yōyaku isha ni itta.', de: 'Erst als der Krankheitszustand ernst wurde, ging er endlich zum Arzt.' },
            { jp: '会社が倒産するに至って、初めて問題の深刻さに気づいた。', romaji: 'Kaisha ga tōsan suru ni itatte, hajimete mondai no shinkokusa ni kizuita.', de: 'Erst als die Firma bankrott ging, wurde einem das Ausmaß des Problems bewusst.' },
            { jp: '事態がここに至って、もう後戻りはできない。', romaji: 'Jitai ga koko ni itatte, mō atomodori wa dekinai.', de: 'Nun, da die Lage diesen Punkt erreicht hat, gibt es kein Zurück mehr.' },
          ],
          tip: '～に至って enthält fast immer die Nuance „erst jetzt, wo es so weit ist". Es impliziert oft eine Kritik: Warum hat man nicht früher gehandelt?'
        },
        {
          heading: '～に至っては — Was... betrifft / Besonders im Fall von',
          text: '～に至っては hebt einen <strong>besonders extremen oder bemerkenswerten Fall</strong> innerhalb einer Reihe hervor. Es wird verwendet, um zu sagen: „Wenn es um X geht, dann ist es besonders schlimm / extrem / bemerkenswert." Der Ausdruck impliziert, dass es schon andere Fälle gibt, aber dieser eine ist der <em>extremste</em>. Er wird häufig in negativen Kontexten verwendet, kann aber auch neutral sein, wenn er einfach einen herausragenden Fall markiert.',
          examples: [
            { jp: '成績はどの科目も悪かったが、数学に至っては赤点だった。', romaji: 'Seiseki wa dono kamoku mo warukatta ga, sūgaku ni itatte wa akaten datta.', de: 'Die Noten waren in jedem Fach schlecht, aber in Mathematik war es sogar eine Fünf.' },
            { jp: '社員の遅刻が多いが、田中に至っては毎日遅刻している。', romaji: 'Shain no chikoku ga ōi ga, Tanaka ni itatte wa mainichi chikoku shite iru.', de: 'Viele Mitarbeiter kommen zu spät, aber was Tanaka betrifft, kommt er jeden Tag zu spät.' },
            { jp: '物価が上がっているが、住宅価格に至っては倍になっている。', romaji: 'Bukka ga agatte iru ga, jūtaku kakaku ni itatte wa bai ni natte iru.', de: 'Die Preise steigen, aber was die Immobilienpreise betrifft, haben sie sich verdoppelt.' }
          ],
          tip: '～に至っては wird oft nach einem allgemeinen negativen Zustand verwendet, um den schlimmsten Einzelfall hervorzuheben. Die Struktur ist: „A ist schon schlecht, aber bei B ist es am schlimmsten."'
        }
      ]
    },
    // ===================== LEKTION 53 =====================
    {
      id: 'lesson-53',
      number: 53,
      title: '～をよそに / ～をものともせず / ～を顧みず',
      subtitle: 'Ignorieren und Trotzdem',
      level: 'N1',
      intro: 'In dieser Lektion lernen wir drei kraftvolle N1-Ausdrücke, die alle beschreiben, dass jemand etwas ignoriert, missachtet oder sich davon nicht beeindrucken lässt. Obwohl sie alle eine Form des „Nicht-Beachtens" ausdrücken, unterscheiden sich ihre Nuancen erheblich: ～をよそに hat oft eine kritische Note und impliziert Gleichgültigkeit gegenüber den Sorgen anderer, ～をものともせず drückt bewundernswerte Stärke und Tapferkeit aus, und ～を顧みず beschreibt die Entschlossenheit, Risiken oder Konsequenzen in Kauf zu nehmen. Diese Ausdrücke verleihen Texten eine gehobene, oft literarische Qualität.',
      sections: [
        {
          heading: '～をよそに — Ungeachtet / Ohne Rücksicht auf (kritisch)',
          text: '～をよそに bedeutet wörtlich „etwas beiseitelassen" und drückt aus, dass jemand die Sorgen, Gefühle oder Erwartungen anderer <strong>ignoriert</strong> und sein eigenes Ding macht. Dieser Ausdruck hat fast immer eine <em>kritische</em> oder <em>vorwurfsvolle</em> Nuance — der Sprecher missbilligt, dass die betroffene Person so gleichgültig ist. Das よそ bedeutet „anderer Ort" oder „anderswo" und suggeriert, dass die Person die Angelegenheiten anderer als „nicht ihre Sache" betrachtet. Die Konstruktion ist: <strong>Nomen + をよそに</strong>.',
          examples: [
            { jp: '親の心配をよそに、息子は危険な旅に出かけた。', romaji: 'Oya no shinpai o yoso ni, musuko wa kiken na tabi ni dekaketa.', de: 'Ohne Rücksicht auf die Sorgen seiner Eltern machte sich der Sohn auf eine gefährliche Reise.' },
            { jp: '周囲の反対をよそに、彼女は独立して起業した。', romaji: 'Shūi no hantai o yoso ni, kanojo wa dokuritsu shite kigyō shita.', de: 'Ungeachtet des Widerstands ihres Umfelds machte sie sich selbstständig.' },
            { jp: '国民の不安をよそに、政府は計画を推し進めた。', romaji: 'Kokumin no fuan o yoso ni, seifu wa keikaku o oshisusumeta.', de: 'Ohne Rücksicht auf die Ängste der Bevölkerung trieb die Regierung den Plan voran.' },
          ],
          tip: '～をよそに wird fast immer kritisch verwendet. Es impliziert: „Diese Person hätte sich kümmern sollen, hat es aber nicht getan." Typische Nomen davor: 心配 (Sorge), 反対 (Widerstand), 批判 (Kritik), 期待 (Erwartung).'
        },
        {
          heading: '～をものともせず — Sich nicht beeindrucken lassen von (bewundernd)',
          text: '～をものともせず drückt aus, dass jemand sich von Schwierigkeiten, Hindernissen oder widrigen Umständen <strong>nicht einschüchtern</strong> lässt und mutig voranschreitet. Im Gegensatz zu ～をよそに hat dieser Ausdruck eine <em>positive, bewundernde</em> Nuance — die beschriebene Person zeigt Stärke und Entschlossenheit. ものともしない bedeutet wörtlich „etwas nicht als etwas betrachten" (also: es für nichts halten). Die Konstruktion ist: <strong>Nomen + をものともせず</strong>.',
          examples: [
            { jp: '厳しい批判をものともせず、彼は研究を続けた。', romaji: 'Kibishii hihan o mono to mo sezu, kare wa kenkyū o tsuzuketa.', de: 'Ohne sich von der harten Kritik beeindrucken zu lassen, setzte er seine Forschung fort.' },
            { jp: '大雨をものともせず、選手たちは試合を戦い抜いた。', romaji: 'Ōame o mono to mo sezu, senshutachi wa shiai o tatakai nuita.', de: 'Unbeeindruckt vom starken Regen kämpften die Spieler das Spiel bis zum Ende.' },
            { jp: '病気をものともせず、彼女はフルマラソンを完走した。', romaji: 'Byōki o mono to mo sezu, kanojo wa furu marason o kansō shita.', de: 'Ohne sich von ihrer Krankheit aufhalten zu lassen, lief sie den gesamten Marathon.' },
          ],
          tip: '～をものともせず wird für heldenhafte oder bewundernswerte Handlungen verwendet. Typische Nomen davor: 困難 (Schwierigkeiten), 逆境 (Widrigkeiten), 反対 (Widerstand), 痛み (Schmerz).'
        },
        {
          heading: '～を顧みず — Ohne Rücksicht auf / Ohne zu bedenken (entschlossen)',
          text: '～を顧みず bedeutet wörtlich „ohne zurückzublicken auf" und drückt aus, dass jemand Risiken, seine eigene Sicherheit oder Konsequenzen <strong>bewusst in Kauf nimmt</strong>. 顧みる (kaerimiru) heißt „zurückblicken, bedenken, berücksichtigen", und die Verneinung ず ist die klassisch-japanische Form von ない. Dieser Ausdruck ist neutral bis positiv — er beschreibt Entschlossenheit und Opferbereitschaft. Die Konstruktion ist: <strong>Nomen + を顧みず</strong>.',
          examples: [
            { jp: '自らの危険を顧みず、彼は子供を川から救い出した。', romaji: 'Mizukara no kiken o kaerimizu, kare wa kodomo o kawa kara sukuidashita.', de: 'Ohne seine eigene Sicherheit zu bedenken, rettete er das Kind aus dem Fluss.' },
            { jp: '家族の反対を顧みず、彼女は海外に移住した。', romaji: 'Kazoku no hantai o kaerimizu, kanojo wa kaigai ni ijū shita.', de: 'Ohne den Widerstand ihrer Familie zu beachten, wanderte sie ins Ausland aus.' },
            { jp: '健康を顧みず、彼は連日深夜まで働き続けた。', romaji: 'Kenkō o kaerimizu, kare wa renjitsu shin\'ya made hataraki tsuzuketa.', de: 'Ohne auf seine Gesundheit zu achten, arbeitete er Tag für Tag bis spät in die Nacht.' },
          ],
          tip: 'Vergleich: ～をよそに = kritisch (Gleichgültigkeit), ～をものともせず = bewundernd (Stärke), ～を顧みず = entschlossen (Opferbereitschaft). Alle drei werden mit Nomen + を konstruiert.'
        }
      ]
    },
    // ===================== LEKTION 54 =====================
    {
      id: 'lesson-54',
      number: 54,
      title: '～てやまない / ～にたえない / ～にかたくない',
      subtitle: 'Unaufhörliche Gefühle',
      level: 'N1',
      intro: 'Diese Lektion widmet sich drei gehobenen Ausdrucksformen, die intensive, oft überwältigende Emotionen beschreiben. Sie sind typisch für formelle Reden, Briefe und literarische Texte und verleihen dem Gesagten eine feierliche, ernsthafte Atmosphäre. ～てやまない drückt ein Gefühl aus, das niemals aufhört, ～にたえない beschreibt etwas, das so intensiv ist, dass man es kaum ertragen kann (positiv oder negativ), und ～にかたくない bedeutet, dass etwas leicht vorstellbar ist, weil die Umstände so offensichtlich sind. Das Beherrschen dieser Ausdrücke ermöglicht es, in formellen Situationen nuancierte Emotionen auszudrücken.',
      sections: [
        {
          heading: '～てやまない — Unaufhörlich / Von ganzem Herzen',
          text: 'やまない kommt vom Verb 止む (yamu, „aufhören") in der verneinten Form. ～てやまない bedeutet also wörtlich „es hört nicht auf zu..." und drückt ein Gefühl aus, das <strong>niemals nachlässt</strong>. Es wird mit Verben des Fühlens und Wünschens verwendet: 願う (wünschen), 望む (hoffen), 祈る (beten), 愛する (lieben), 尊敬する (respektieren). Die Konstruktion ist: <strong>Verb (て-Form) + やまない</strong>. Dieser Ausdruck ist sehr formell und wird häufig in Reden, Grußworten und offiziellen Ansprachen verwendet.',
          examples: [
            { jp: '皆様のご成功を願ってやみません。', romaji: 'Minasama no go-seikō o negatte yamimasen.', de: 'Ich wünsche Ihnen allen von ganzem Herzen Erfolg.' },
            { jp: '世界平和が実現することを祈ってやまない。', romaji: 'Sekai heiwa ga jitsugen suru koto o inotte yamanai.', de: 'Ich bete unaufhörlich dafür, dass der Weltfrieden Wirklichkeit wird.' },
            { jp: '彼女の才能を尊敬してやまない。', romaji: 'Kanojo no sainō o sonkei shite yamanai.', de: 'Ich bewundere ihr Talent von ganzem Herzen.' },
          ],
          tip: 'In der höflichen Form wird やまない zu やみません. Dieser Ausdruck wird fast ausschließlich mit positiven Gefühlen verwendet — Wünsche, Hoffnungen, Liebe, Respekt.'
        },
        {
          heading: '～にたえない — Unerträglich / Kaum zu ertragen',
          text: '～にたえない (に堪えない) bedeutet wörtlich „man kann es nicht ertragen" und hat zwei unterschiedliche Verwendungen. <strong>Erstens</strong> kann es eine so starke Emotion beschreiben, dass sie kaum auszuhalten ist — sowohl positiv (Dankbarkeit, Freude) als auch negativ (Scham, Bedauern). <strong>Zweitens</strong> kann es bedeuten, dass etwas so schlecht ist, dass es „nicht wert ist" (z. B. 聞くにたえない = „nicht anzuhören"). Die Konstruktion ist: <strong>Nomen + にたえない</strong> oder <strong>Verb (辞書形) + にたえない</strong>.',
          examples: [
            { jp: '皆様のご支援には感謝にたえません。', romaji: 'Minasama no go-shien ni wa kansha ni taemasen.', de: 'Für Ihre Unterstützung bin ich Ihnen unendlich dankbar.' },
            { jp: 'このような結果になり、慚愧にたえない。', romaji: 'Kono yō na kekka ni nari, zangi ni taenai.', de: 'Dass es zu einem solchen Ergebnis kam, erfüllt mich mit tiefer Scham.' },
            { jp: '彼の演説は聞くにたえない内容だった。', romaji: 'Kare no enzetsu wa kiku ni taenai naiyō datta.', de: 'Seine Rede hatte einen Inhalt, der nicht anzuhören war.' },
          ],
          tip: 'Mit Gefühlsnomen (感謝、感慨、慚愧) bedeutet es „überwältigende Emotion". Mit Verben wie 聞く、見る、読む bedeutet es „so schlecht, dass man es nicht ertragen kann".'
        },
        {
          heading: '～にかたくない — Nicht schwer zu... / Leicht vorstellbar',
          text: '～にかたくない (に難くない) bedeutet wörtlich „es ist nicht schwer zu..." und drückt aus, dass etwas <strong>leicht vorstellbar</strong> oder <strong>leicht nachvollziehbar</strong> ist, auch wenn man es nicht selbst erlebt hat. Es wird mit einer begrenzten Anzahl von Verben verwendet: 想像する (sich vorstellen), 推察する (vermuten), 理解する (verstehen), 予想する (erwarten). Die Konstruktion ist: <strong>Verb-Stammform + にかたくない</strong>. Dieser Ausdruck ist sehr formell und wird in schriftlichen Texten, Kommentaren und formellen Analysen verwendet.',
          examples: [
            { jp: '被災地の方々の苦しみは想像にかたくない。', romaji: 'Hisaichi no katagata no kurushimi wa sōzō ni kataku nai.', de: 'Das Leid der Menschen im Katastrophengebiet ist leicht vorstellbar.' },
            { jp: '彼がどれほど悔しかったか、推察にかたくない。', romaji: 'Kare ga dore hodo kuyashikatta ka, suisatsu ni kataku nai.', de: 'Es ist nicht schwer zu erahnen, wie frustriert er gewesen sein muss.' },
            { jp: 'この決定が大きな影響を及ぼすことは予想にかたくない。', romaji: 'Kono kettei ga ōkina eikyō o oyobosu koto wa yosō ni kataku nai.', de: 'Es ist leicht vorherzusehen, dass diese Entscheidung große Auswirkungen haben wird.' },
          ],
          tip: 'Die häufigste Kombination ist 想像にかたくない. Merke dir diesen Ausdruck als feste Wendung — er erscheint regelmäßig in der N1-Prüfung.'
        }
      ]
    },
    // ===================== LEKTION 55 =====================
    {
      id: 'lesson-55',
      number: 55,
      title: '～たが最後 / ～が早いか / ～や否や / ～なり',
      subtitle: 'Im selben Moment',
      level: 'N1',
      intro: 'Diese Lektion behandelt vier Ausdrücke, die alle beschreiben, dass eine zweite Handlung sofort nach der ersten eintritt — praktisch im selben Augenblick. Obwohl sie sich in der Grundbedeutung ähneln, unterscheiden sich ihre Nuancen erheblich. ～たが最後 bedeutet, dass nach der ersten Handlung kein Zurück mehr möglich ist (negative Konsequenz), ～が早いか betont die blitzschnelle Abfolge aus der Beobachterperspektive, ～や否や drückt eine unmittelbare Reaktion aus, und ～なり beschreibt eine sofortige, oft unerwartete Handlung. Diese Formen gehören zum gehobenen Sprachregister und sind besonders in der Literatur und in der N1-Prüfung von Bedeutung.',
      sections: [
        {
          heading: '～たが最後 — Wenn einmal..., dann... (kein Zurück)',
          text: '～たが最後 (た + が + 最後) bedeutet wörtlich „wenn es das letzte Mal war, dass..." und drückt aus, dass nach einer bestimmten Handlung ein <strong>unumkehrbarer, negativer Zustand</strong> eintritt. Es enthält die Nuance: „Wenn du das einmal tust, ist es vorbei." Die erste Handlung löst eine Kettenreaktion aus, die nicht mehr gestoppt werden kann. Die Konstruktion ist: <strong>Verb (た-Form) + が最後</strong>. Der zweite Satzteil beschreibt immer eine negative oder unerwünschte Konsequenz.',
          examples: [
            { jp: 'あの人にお金を貸したが最後、二度と返ってこない。', romaji: 'Ano hito ni okane o kashita ga saigo, nido to kaette konai.', de: 'Wenn du dieser Person einmal Geld leihst, bekommst du es nie wieder zurück.' },
            { jp: 'このゲームを始めたが最後、何時間も止められなくなる。', romaji: 'Kono gēmu o hajimeta ga saigo, nanjikan mo tomerarenaku naru.', de: 'Wenn man dieses Spiel einmal anfängt, kann man stundenlang nicht mehr aufhören.' },
            { jp: '彼女に秘密を話したが最後、全員に知れ渡る。', romaji: 'Kanojo ni himitsu o hanashita ga saigo, zen\'in ni shirewataru.', de: 'Wenn man ihr einmal ein Geheimnis erzählt, erfährt es jeder.' },
          ],
          tip: '～たが最後 wird immer mit negativen Konsequenzen verwendet. Es ist eine Warnung: „Tu das bloß nicht, denn sonst..." Ähnlich wie ～たら最後.'
        },
        {
          heading: '～が早いか — Kaum dass... / In dem Moment, als...',
          text: '～が早いか bedeutet wörtlich „ob es schnell war" und beschreibt, dass die zweite Handlung so schnell auf die erste folgt, dass sie <strong>praktisch gleichzeitig</strong> stattfindet. Es wird aus der <em>Beobachterperspektive</em> verwendet — der Sprecher beschreibt, was er bei jemand anderem beobachtet hat. Die Konstruktion ist: <strong>Verb (辞書形/た形) + が早いか</strong>. Die zweite Handlung ist oft überraschend, energisch oder impulsiv.',
          examples: [
            { jp: 'ベルが鳴るが早いか、生徒たちは教室を飛び出した。', romaji: 'Beru ga naru ga hayai ka, seitotachi wa kyōshitsu o tobidashita.', de: 'Kaum hatte die Glocke geläutet, stürmten die Schüler aus dem Klassenzimmer.' },
            { jp: '彼はドアを開けるが早いか、部屋に駆け込んだ。', romaji: 'Kare wa doa o akeru ga hayai ka, heya ni kakekonda.', de: 'Kaum hatte er die Tür geöffnet, stürmte er ins Zimmer.' },
            { jp: '母の姿を見るが早いか、子供は泣き出した。', romaji: 'Haha no sugata o miru ga hayai ka, kodomo wa nakidashita.', de: 'Kaum hatte das Kind seine Mutter erblickt, fing es an zu weinen.' },
          ],
          tip: '～が早いか beschreibt beobachtete Szenen — man erzählt, was man bei anderen gesehen hat. Es wird nicht für eigene Handlungen verwendet.'
        },
        {
          heading: '～や否や — Kaum... als auch schon...',
          text: '～や否や (やいなや) bedeutet wörtlich „ob es... oder ob es nicht..." und drückt aus, dass die zweite Handlung <strong>sofort und unmittelbar</strong> auf die erste folgt. Es betont die Schnelligkeit und Unmittelbarkeit der Reaktion. Die Konstruktion ist: <strong>Verb (辞書形) + や否や</strong>. Im Vergleich zu ～が早いか ist ～や否や etwas formeller und wird häufiger in der Schriftsprache verwendet. Es kann sowohl für eigene als auch für beobachtete Handlungen verwendet werden.',
          examples: [
            { jp: '目が覚めるや否や、彼は携帯電話を確認した。', romaji: 'Me ga sameru ya ina ya, kare wa keitai denwa o kakunin shita.', de: 'Kaum war er aufgewacht, überprüfte er sein Handy.' },
            { jp: '試合終了の笛が鳴るや否や、観客は立ち上がった。', romaji: 'Shiai shūryō no fue ga naru ya ina ya, kankyaku wa tachiagatta.', de: 'Kaum ertönte der Schlusspfiff, sprangen die Zuschauer auf.' },
            { jp: '電車のドアが開くや否や、乗客がなだれ込んだ。', romaji: 'Densha no doa ga hiraku ya ina ya, jōkyaku ga nadarekonda.', de: 'Kaum öffneten sich die Zugtüren, strömten die Fahrgäste hinein.' },
          ],
          tip: '～や否や verwendet immer die Wörterbuchform des Verbs. Es klingt sehr literarisch und elegant.'
        },
        {
          heading: '～なり — Sobald... sofort... (unerwartet)',
          text: '～なり beschreibt, dass jemand <strong>sofort nach einer Handlung</strong> etwas Unerwartetes tut. Es hat die Nuance, dass die zweite Handlung <em>überraschend</em> oder <em>unerwartet</em> ist — oft impulsiv oder unhöflich. Die Konstruktion ist: <strong>Verb (辞書形) + なり</strong>. Ein wichtiges Merkmal: Das Subjekt der ersten und zweiten Handlung muss <strong>dieselbe Person</strong> sein (in der Regel eine dritte Person, nicht der Sprecher selbst). Dieser Ausdruck wird fast ausschließlich in erzählendem Kontext verwendet.',
          examples: [
            { jp: '彼は部屋に入るなり、ソファに倒れ込んだ。', romaji: 'Kare wa heya ni hairu nari, sofa ni taorekonda.', de: 'Kaum betrat er das Zimmer, ließ er sich auf das Sofa fallen.' },
            { jp: '電話に出るなり、彼女は怒鳴り始めた。', romaji: 'Denwa ni deru nari, kanojo wa donari hajimeta.', de: 'Sobald sie den Hörer abnahm, fing sie an zu schreien.' },
            { jp: '彼は私の顔を見るなり、泣き出した。', romaji: 'Kare wa watashi no kao o miru nari, nakidashita.', de: 'Sobald er mein Gesicht sah, brach er in Tränen aus.' },
          ],
          tip: 'Merke die Unterschiede: ～たが最後 = negative Konsequenz, ～が早いか = beobachtete schnelle Handlung, ～や否や = sofortige Reaktion, ～なり = überraschende sofortige Handlung derselben Person.'
        }
      ]
    },
    // ===================== LEKTION 56 =====================
    {
      id: 'lesson-56',
      number: 56,
      title: '～ごとき / ～ごとく / ～いかんによらず / ～いかんにかかわらず',
      subtitle: 'Wie... / Ungeachtet...',
      level: 'N1',
      intro: 'In dieser Lektion behandeln wir zwei wichtige Gruppen von N1-Grammatik. Die erste Gruppe — ～ごとき und ～ごとく — stammt aus dem klassischen Japanisch und wird für poetische, literarische Vergleiche verwendet. Sie entsprechen dem modernen ～ような / ～ように, klingen aber wesentlich gehobener und feierlicher. Die zweite Gruppe — ～いかんによらず und ～いかんにかかわらず — drückt aus, dass etwas ungeachtet der Umstände gilt. Das Wort いかん (如何) bedeutet „wie, auf welche Weise" und ist ein Schlüsselwort für formelle japanische Ausdrucksweisen. Beide Gruppen sind in formellen Texten, literarischen Werken und offiziellen Dokumenten allgegenwärtig.',
      sections: [
        {
          heading: '～ごとく / ～ごとき — Wie / Gleich wie (klassischer Vergleich)',
          text: '～ごとく und ～ごとき stammen vom klassisch-japanischen Wort 如し (gotoshi, „gleich wie"). <strong>～ごとく</strong> wird adverbial verwendet (modifiziert ein Verb), während <strong>～ごとき</strong> attributiv verwendet wird (modifiziert ein Nomen). Die Konstruktion ist: <strong>Nomen + の + ごとく/ごとき</strong> oder <strong>Verb (が) + ごとく/ごとき</strong>. Diese Formen sind wesentlich literarischer als ～のように/～のような und werden in poetischen Texten, Sprichwörtern, Reden und dramatischen Beschreibungen verwendet. In der Umgangssprache kommen sie praktisch nicht vor.',
          examples: [
            { jp: '光陰矢のごとし。', romaji: 'Kōin ya no gotoshi.', de: 'Die Zeit vergeht wie ein Pfeil. (Sprichwort)' },
            { jp: '彼は風のごとく駆け抜けた。', romaji: 'Kare wa kaze no gotoku kakenuketa.', de: 'Er raste hindurch wie der Wind.' },
            { jp: '水のごとき透明感のある声だった。', romaji: 'Mizu no gotoki tōmeikan no aru koe datta.', de: 'Es war eine Stimme von kristallener Klarheit, gleich dem Wasser.' },
          ],
          tip: 'ごとく = adverbial (vor Verben), ごとき = attributiv (vor Nomen), ごとし = am Satzende (prädikativ). Diese drei sind die drei Formen desselben klassischen Wortes.'
        },
        {
          heading: '～ごとき als Bescheidenheit oder Geringschätzung',
          text: '～ごとき hat eine besondere Verwendung, um Bescheidenheit oder Geringschätzung auszudrücken. Wenn man es auf <strong>sich selbst</strong> bezieht, drückt es extreme <em>Bescheidenheit</em> aus: „Jemand wie ich (der nichts wert ist)." Wenn man es auf <strong>andere</strong> bezieht, kann es <em>Verachtung</em> oder <em>Geringschätzung</em> ausdrücken: „Jemand wie du (der es nicht wert ist)." Diese Verwendung ist sehr formell und kommt besonders in historischen Dramen, Romanen und formellen Reden vor.',
          examples: [
            { jp: '私ごときが意見を述べるのは恐れ多い。', romaji: 'Watashi gotoki ga iken o noberu no wa osore ōi.', de: 'Es wäre anmaßend, wenn jemand wie ich eine Meinung äußern würde.' },
            { jp: 'お前ごときに何がわかる。', romaji: 'Omae gotoki ni nani ga wakaru.', de: 'Was kann jemand wie du schon verstehen?' },
            { jp: '素人ごときが口を出すな。', romaji: 'Shirōto gotoki ga kuchi o dasu na.', de: 'Ein Laie wie du soll sich nicht einmischen.' },
          ],
          tip: 'Auf sich selbst bezogen = extreme Bescheidenheit. Auf andere bezogen = Geringschätzung. Der Kontext macht den Unterschied deutlich.'
        },
        {
          heading: '～いかんによらず / ～いかんにかかわらず — Ungeachtet / Unabhängig von',
          text: 'いかん (如何) bedeutet „wie, auf welche Weise" und ist die Grundlage für mehrere formelle Ausdrücke. <strong>～いかんによらず</strong> und <strong>～いかんにかかわらず</strong> bedeuten beide „ungeachtet" oder „unabhängig von" und drücken aus, dass ein Ergebnis <strong>nicht von den Umständen abhängt</strong>. Die Konstruktion ist: <strong>Nomen + のいかんによらず/にかかわらず</strong> oder <strong>Nomen + いかんによらず/にかかわらず</strong>. Diese Ausdrücke sind extrem formell und kommen vor allem in offiziellen Dokumenten, Verträgen, Regelwerken und Geschäftskommunikation vor. Eine kürzere Variante ist ～いかんを問わず.',
          examples: [
            { jp: '理由のいかんによらず、暴力は許されない。', romaji: 'Riyū no ikan ni yorazu, bōryoku wa yurusarenai.', de: 'Ungeachtet der Gründe ist Gewalt nicht zu dulden.' },
            { jp: '結果のいかんにかかわらず、全力を尽くすべきだ。', romaji: 'Kekka no ikan ni kakawarazu, zenryoku o tsukusu beki da.', de: 'Unabhängig vom Ergebnis sollte man sein Bestes geben.' },
            { jp: '国籍のいかんを問わず、すべての市民に適用される。', romaji: 'Kokuseki no ikan o towazu, subete no shimin ni tekiyō sareru.', de: 'Ungeachtet der Staatsangehörigkeit gilt dies für alle Bürger.' },
          ],
          tip: '～いかんによらず/にかかわらず = „egal wie" (Ergebnis ist fest). ～いかんにかかっている/によって = „hängt davon ab, wie" (Ergebnis ist variabel). Beachte den wichtigen Bedeutungsunterschied!'
        }
      ]
    },
    // ===================== LEKTION 57 =====================
    {
      id: 'lesson-57',
      number: 57,
      title: '～極まりない / ～の極み / ～の至り / ～限りだ',
      subtitle: 'Das Äußerste',
      level: 'N1',
      intro: 'In dieser Lektion beschäftigen wir uns mit vier Ausdrücken, die alle den höchsten Grad oder das Extrem einer Eigenschaft oder eines Gefühls beschreiben. Sie bedeuten alle ungefähr „äußerst, im höchsten Maße, der Gipfel von...", unterscheiden sich aber in Verwendung und Nuance. ～極まりない ist ein starker Ausdruck für extreme Eigenschaften, ～の極み beschreibt den absoluten Höhepunkt eines Zustands, ～の至り drückt tiefe persönliche Empfindungen aus (besonders in festen Wendungen), und ～限りだ beschreibt ein Gefühl, das stärker nicht sein könnte. Diese Ausdrücke sind für die N1-Prüfung essentiell und verleihen formellen Texten und Reden besonderen Nachdruck.',
      sections: [
        {
          heading: '～極まりない / ～極まる — Äußerst / Im höchsten Maße',
          text: '～極まりない (きわまりない) und ～極まる (きわまる) bedeuten „äußerst" oder „grenzenlos" und drücken aus, dass eine Eigenschaft ihr <strong>absolutes Maximum</strong> erreicht hat. 極まる bedeutet „an die Grenze kommen", und die Verneinung 極まりない bedeutet paradoxerweise dasselbe — „es gibt keine Grenze, so extrem ist es". Die Konstruktion ist: <strong>な-Adjektiv (Stamm) + 極まりない/極まる</strong>. Dieser Ausdruck wird häufig mit negativen Adjektiven verwendet (gefährlich, unhöflich, dumm), kann aber auch positiv sein.',
          examples: [
            { jp: 'あの運転は危険極まりない。', romaji: 'Ano unten wa kiken kiwamarinai.', de: 'Dieses Fahrverhalten ist äußerst gefährlich.' },
            { jp: '彼の態度は失礼極まる。', romaji: 'Kare no taido wa shitsurei kiwamaru.', de: 'Sein Verhalten ist im höchsten Maße unhöflich.' },
            { jp: 'そのような発言は不謹慎極まりない。', romaji: 'Sono yō na hatsugen wa fukinsin kiwamarinai.', de: 'Solche Äußerungen sind äußerst taktlos.' },
          ],
          tip: '極まりない und 極まる sind austauschbar, wobei 極まりない etwas häufiger verwendet wird. Beachte: Es wird nur mit な-Adjektiven verwendet, nicht mit い-Adjektiven.'
        },
        {
          heading: '～の極み — Der Gipfel von / Der Inbegriff von',
          text: '～の極み (きわみ) bedeutet „der Gipfel" oder „der Inbegriff" und beschreibt den <strong>absoluten Höhepunkt</strong> eines Zustands oder einer Eigenschaft. Es wird als feste Wendung mit bestimmten Nomen verwendet und hat einen sehr feierlichen, gehobenen Klang. Die Konstruktion ist: <strong>Nomen + の極み</strong>. Besonders häufige Verbindungen sind: 贅沢の極み (der Gipfel des Luxus), 疲労の極み (völlige Erschöpfung), 幸せの極み (das höchste Glück). In der Alltagssprache kennt man es auch als Teil von 感極まる (von Emotionen überwältigt werden).',
          examples: [
            { jp: 'この料理は贅沢の極みだ。', romaji: 'Kono ryōri wa zeitaku no kiwami da.', de: 'Dieses Gericht ist der Gipfel des Luxus.' },
            { jp: '疲労の極みに達して、彼はその場に倒れた。', romaji: 'Hirō no kiwami ni tasshite, kare wa sono ba ni taoreta.', de: 'Am Gipfel der Erschöpfung angekommen, brach er an Ort und Stelle zusammen.' },
            { jp: '優勝の瞬間、感極まって涙を流した。', romaji: 'Yūshō no shunkan, kan kiwamatte namida o nagashita.', de: 'Im Moment des Sieges wurde er von seinen Gefühlen überwältigt und vergoss Tränen.' },
          ],
          tip: '～の極み klingt sehr poetisch und feierlich. Es wird oft in Reden, Bewertungen und literarischen Beschreibungen verwendet.'
        },
        {
          heading: '～の至り — Tiefe Empfindung (formelle Wendungen)',
          text: '～の至り (いたり) bedeutet wörtlich „das Äußerste von" und wird in <strong>festen Wendungen</strong> verwendet, um tiefe persönliche Empfindungen auszudrücken, besonders in formellen Situationen wie Reden, Briefen und offiziellen Anlässen. 至り kommt vom Verb 至る (itaru, „erreichen") und bedeutet hier „der höchste Grad". Die wichtigsten festen Verbindungen sind: 光栄の至り (die höchste Ehre), 恐縮の至り (es ist mir äußerst unangenehm), 若気の至り (Jugendtorheit), 赤面の至り (zum Erröten). Die Konstruktion ist: <strong>Nomen + の至り</strong>.',
          examples: [
            { jp: 'お招きいただき、光栄の至りでございます。', romaji: 'Omaneki itadaki, kōei no itari de gozaimasu.', de: 'Es ist mir die höchste Ehre, eingeladen worden zu sein.' },
            { jp: 'お忙しいところ恐縮の至りですが、お願いがございます。', romaji: 'Oisogashii tokoro kyōshuku no itari desu ga, onegai ga gozaimasu.', de: 'Es ist mir äußerst unangenehm, Sie in Ihrer beschäftigten Zeit zu stören, aber ich habe eine Bitte.' },
            { jp: 'あの頃の失敗は若気の至りだった。', romaji: 'Ano koro no shippai wa wakage no itari datta.', de: 'Die Fehler von damals waren Jugendtorheiten.' },
          ],
          tip: '～の至り kommt fast nur in festen Wendungen vor. Lerne diese als Ganzes auswendig — besonders 光栄の至り und 若気の至り erscheinen häufig in der N1-Prüfung.'
        },
        {
          heading: '～限りだ — So... wie nur möglich (persönliche Empfindung)',
          text: '～限りだ (かぎりだ) drückt aus, dass ein Gefühl so stark ist, dass es <strong>stärker nicht sein könnte</strong>. Es wird verwendet, um persönliche, subjektive Empfindungen zu beschreiben — der Sprecher fühlt etwas im höchsten Maße. Die Konstruktion ist: <strong>い-Adjektiv + 限りだ</strong> oder <strong>な-Adjektiv + な + 限りだ</strong>. Typische Adjektive sind: うらやましい (beneidenswert), 心強い (ermutigend), うれしい (erfreulich), 残念な (bedauerlich), 心細い (ängstlich, unsicher).',
          examples: [
            { jp: '海外で活躍している彼が羨ましい限りだ。', romaji: 'Kaigai de katsuyaku shite iru kare ga urayamashii kagiri da.', de: 'Ich beneide ihn, der im Ausland so erfolgreich ist, auf das Äußerste.' },
            { jp: '皆様のご支援をいただけるとは、心強い限りです。', romaji: 'Minasama no go-shien o itadakeru to wa, kokorozuyoi kagiri desu.', de: 'Dass ich Ihre Unterstützung erhalten kann, ist äußerst ermutigend.' },
            { jp: '息子が無事に戻ってきて、嬉しい限りだ。', romaji: 'Musuko ga buji ni modotte kite, ureshii kagiri da.', de: 'Dass mein Sohn wohlbehalten zurückgekehrt ist, macht mich unendlich froh.' },
          ],
          tip: 'Vergleich: ～極まりない = objektive Extrembewertung (な-Adj.), ～の極み = poetischer Höhepunkt, ～の至り = feste formelle Wendungen, ～限りだ = persönliches Extrem-Gefühl (い/な-Adj.).'
        }
      ]
    },
    // ===================== LEKTION 58 =====================
    {
      id: 'lesson-58',
      number: 58,
      title: 'N1 Formales Schriftjapanisch',
      subtitle: 'Offiziell, förmlich, unverzichtbar',
      level: 'N1',
      intro: 'Diese abschließende Lektion behandelt vier formelle Ausdrücke, die in offiziellen Dokumenten, Nachrichtenartikeln, akademischen Texten und Geschäftskorrespondenz allgegenwärtig sind. Sie bilden das Rückgrat des gehobenen Schriftjapanisch und sind für das Verständnis formeller Texte unerlässlich. ～において/における markiert den Rahmen oder Kontext einer Aussage, ～に即して bedeutet „in Übereinstimmung mit" der Realität, ～に準じて bedeutet „gemäß" einer Regel oder einem Standard, und ～をもって gibt das Mittel, den Zeitpunkt oder den Grund an. Diese Ausdrücke erscheinen in nahezu jedem N1-Lesetext und sind für eine erfolgreiche Prüfung unverzichtbar.',
      sections: [
        {
          heading: '～において / ～における — In / Bei / Im Bereich von',
          text: '～において und ～における sind die formellen Entsprechungen von ～で (Ort, Bereich, Zeitpunkt). <strong>～において</strong> wird adverbial verwendet (am Ende einer Bestimmung), während <strong>～における</strong> attributiv verwendet wird (vor einem Nomen). Sie markieren den <em>Rahmen</em>, <em>Kontext</em> oder <em>Bereich</em>, in dem etwas stattfindet — sei es ein physischer Ort, ein Fachgebiet, eine Zeitperiode oder eine Situation. Die Konstruktion ist: <strong>Nomen + において/における</strong>. Diese Ausdrücke sind in Nachrichtenartikeln, akademischen Texten und offiziellen Dokumenten extrem häufig.',
          examples: [
            { jp: '本会議は東京において開催される。', romaji: 'Hon kaigi wa Tōkyō ni oite kaisai sareru.', de: 'Diese Konferenz wird in Tokio abgehalten.' },
            { jp: '現代社会における技術の役割は計り知れない。', romaji: 'Gendai shakai ni okeru gijutsu no yakuwari wa hakarishirenai.', de: 'Die Rolle der Technologie in der modernen Gesellschaft ist unermesslich.' },
            { jp: '教育の分野において、日本は高い水準を維持している。', romaji: 'Kyōiku no bun\'ya ni oite, Nihon wa takai suijun o iji shite iru.', de: 'Im Bereich der Bildung hält Japan ein hohes Niveau aufrecht.' },
          ],
          tip: '～において = ～で (formell). ～における = ～での (formell, vor Nomen). Diese Umwandlung hilft beim Verständnis: 学校で → 学校において, 学校での → 学校における.'
        },
        {
          heading: '～に即して / ～に即した — In Übereinstimmung mit / Entsprechend der Realität',
          text: '～に即して (にそくして) bedeutet „in Übereinstimmung mit" oder „angepasst an" und betont, dass etwas auf der <strong>tatsächlichen Realität, Praxis oder konkreten Umständen</strong> basiert — nicht auf Theorie oder Idealvorstellungen. 即する (sokusuru) bedeutet „entsprechen, sich anpassen". <strong>～に即して</strong> wird adverbial verwendet, <strong>～に即した</strong> attributiv (vor einem Nomen). Die Konstruktion ist: <strong>Nomen + に即して/に即した</strong>. Typische Nomen sind: 現実 (Realität), 実態 (tatsächlicher Zustand), 実情 (reale Umstände), 法律 (Gesetz).',
          examples: [
            { jp: '現実に即した対策を講じる必要がある。', romaji: 'Genjitsu ni sokushita taisaku o kōjiru hitsuyō ga aru.', de: 'Es ist notwendig, realitätsnahe Gegenmaßnahmen zu ergreifen.' },
            { jp: '時代に即して、法律を改正すべきだ。', romaji: 'Jidai ni sokushite, hōritsu o kaisei subeki da.', de: 'Man sollte die Gesetze entsprechend der Zeit reformieren.' },
            { jp: '地域の実情に即した教育が求められている。', romaji: 'Chiiki no jitsujō ni sokushita kyōiku ga motomerarete iru.', de: 'Es wird eine Bildung gefordert, die den tatsächlichen Verhältnissen der Region entspricht.' },
          ],
          tip: '～に即して betont die Verbindung zur Realität. Es wird oft verwendet, wenn man kritisiert, dass etwas zu theoretisch ist, und fordert, sich an die Wirklichkeit anzupassen.'
        },
        {
          heading: '～に準じて / ～に準ずる — Gemäß / Entsprechend (einem Standard)',
          text: '～に準じて (にじゅんじて) bedeutet „gemäß", „entsprechend" oder „analog zu" und drückt aus, dass etwas nach einem bestimmten <strong>Standard, einer Regel oder einem Vorbild</strong> behandelt wird. 準じる (junjiru) bedeutet „sich richten nach, entsprechen". Im Gegensatz zu ～に即して, das sich auf die Realität bezieht, bezieht sich ～に準じて auf <strong>Regeln, Normen und bestehende Systeme</strong>. <strong>～に準ずる</strong> ist die attributive Form (vor Nomen). Die Konstruktion ist: <strong>Nomen + に準じて/に準ずる</strong>. Dieser Ausdruck ist besonders häufig in Verträgen, Arbeitsrichtlinien und Gesetzestexten.',
          examples: [
            { jp: 'パートタイムの社員も正社員に準じた待遇を受ける。', romaji: 'Pāto taimu no shain mo seishain ni junjita taigū o ukeru.', de: 'Auch Teilzeitmitarbeiter erhalten eine Behandlung entsprechend der Festangestellten.' },
            { jp: '前例に準じて処理してください。', romaji: 'Zenrei ni junjite shori shite kudasai.', de: 'Bitte bearbeiten Sie es gemäß dem Präzedenzfall.' },
            { jp: '管理職に準ずる立場の社員も対象となる。', romaji: 'Kanrishoku ni junzuru tachiba no shain mo taishō to naru.', de: 'Auch Mitarbeiter in einer Stellung, die einer Führungsposition entspricht, fallen darunter.' },
          ],
          tip: 'Unterschied: ～に即して = an die Realität angepasst (flexibel). ～に準じて = gemäß einem bestehenden Standard (regelbasiert). Beides ist formell, aber der Bezugspunkt ist verschieden.'
        },
        {
          heading: '～をもって — Mit / Durch / Ab (Mittel, Zeitpunkt, Grund)',
          text: '～をもって ist ein vielseitiger formeller Ausdruck mit drei Hauptbedeutungen. <strong>Erstens</strong> gibt er das <em>Mittel</em> oder die <em>Methode</em> an: „mit, durch" (formelle Version von ～で). <strong>Zweitens</strong> markiert er einen <em>Zeitpunkt</em>: „ab, mit" — besonders bei offiziellen Terminen und Fristen. <strong>Drittens</strong> gibt er den <em>Grund</em> oder die <em>Grundlage</em> an. Die Konstruktion ist: <strong>Nomen + をもって</strong>. Dieser Ausdruck ist in Geschäftsbriefen, offiziellen Ankündigungen und formellen Mitteilungen äußerst verbreitet.',
          examples: [
            { jp: '書面をもってご連絡いたします。', romaji: 'Shomen o motte go-renraku itashimasu.', de: 'Wir werden Sie schriftlich benachrichtigen.' },
            { jp: '本日をもって、このサービスは終了いたします。', romaji: 'Honjitsu o motte, kono sābisu wa shūryō itashimasu.', de: 'Mit dem heutigen Tag wird dieser Service eingestellt.' },
            { jp: '誠意をもって対応させていただきます。', romaji: 'Seii o motte taiō sasete itadakimasu.', de: 'Wir werden mit Aufrichtigkeit darauf reagieren.' },
          ],
          tip: 'Die höfliche Form をもちまして wird besonders häufig am Ende von Veranstaltungen und Zeremonien verwendet: 以上をもちまして... (Hiermit...). Lerne diese Wendung als feste Formel.'
        }
      ]
    },

    // ===================== LEKTION 59 =====================
    {
      id: 'lesson-59',
      number: 59,
      title: '～に伴って・につれて',
      subtitle: 'Korrelative Veränderung — „Je mehr X, desto mehr Y"',
      level: 'N2',
      intro: 'Diese Lektion behandelt zwei wichtige N2-Grammatikpunkte, die beide eine korrelative Veränderung ausdrücken: Wenn sich X verändert, verändert sich Y proportional dazu mit. Beide Ausdrücke sind im Alltag und in Prüfungstexten extrem häufig. ～に伴って betont, dass eine Veränderung eine andere begleitet oder verursacht, während ～につれて eine allmähliche, parallele Veränderung beschreibt. Der Unterschied ist subtil, aber wichtig für die N2-Prüfung.',
      sections: [
        {
          heading: '～に伴って / に伴い — Einhergehend mit / Mit... zusammen',
          text: '～に伴って (にともなって) drückt aus, dass eine Veränderung oder ein Ereignis eine andere Veränderung <strong>nach sich zieht</strong> oder <strong>begleitet</strong>. Es wird oft für größere, gesellschaftliche oder natürliche Veränderungen verwendet. Die Konstruktion ist: <strong>Nomen + に伴って</strong> oder <strong>Verb (辞書形) + のに伴って</strong>. Die formellere Variante ～に伴い wird in Schrifttexten bevorzugt. Vor Nomen wird ～に伴う verwendet.',
          examples: [
            { jp: '人口の増加に伴って、住宅問題が深刻になっている。', romaji: 'Jinkō no zōka ni tomonatte, jūtaku mondai ga shinkoku ni natte iru.', de: 'Mit dem Bevölkerungswachstum wird das Wohnungsproblem immer ernster.' },
            { jp: '経済の発展に伴い、環境破壊も進んだ。', romaji: 'Keizai no hatten ni tomonai, kankyō hakai mo susunda.', de: 'Einhergehend mit der wirtschaftlichen Entwicklung schritt auch die Umweltzerstörung voran.' },
            { jp: '台風に伴う大雨に警戒してください。', romaji: 'Taifū ni tomonau ōame ni keikai shite kudasai.', de: 'Bitte seien Sie auf der Hut vor dem starken Regen, der mit dem Taifun einhergeht.' },
          ],
          tip: '～に伴って kann auch mit einmaligen Ereignissen verwendet werden (z. B. 引っ越しに伴って = „im Zuge des Umzugs"), nicht nur mit graduellen Veränderungen.'
        },
        {
          heading: '～につれて / につれ — Je mehr... desto...',
          text: '～につれて drückt aus, dass sich zwei Dinge <strong>parallel und allmählich</strong> verändern. Es betont den graduellen Charakter — je mehr das eine zunimmt, desto mehr verändert sich das andere. Die Konstruktion ist: <strong>Verb (辞書形) + につれて</strong> oder <strong>Nomen + につれて</strong>. Im Gegensatz zu ～に伴って passt ～につれて nur für graduelle Veränderungen und nicht für plötzliche Ereignisse.',
          examples: [
            { jp: '年を取るにつれて、体力が落ちてくる。', romaji: 'Toshi o toru ni tsurete, tairyoku ga ochite kuru.', de: 'Je älter man wird, desto mehr lässt die Körperkraft nach.' },
            { jp: '日本語を勉強するにつれて、日本文化にも興味が出てきた。', romaji: 'Nihongo o benkyō suru ni tsurete, Nihon bunka ni mo kyōmi ga dete kita.', de: 'Je mehr ich Japanisch lerne, desto mehr interessiere ich mich auch für die japanische Kultur.' },
            { jp: '春が近づくにつれて、日が長くなってきた。', romaji: 'Haru ga chikazuku ni tsurete, hi ga nagaku natte kita.', de: 'Je näher der Frühling rückt, desto länger werden die Tage.' },
          ],
          tip: 'Merke: ～につれて = immer graduelle, parallele Veränderung. ～に伴って = kann auch einmalige Ereignisse oder Begleiterscheinungen beschreiben.'
        },
        {
          heading: 'Vergleich und Anwendung',
          text: 'Beide Ausdrücke übersetzen sich oft mit „mit" oder „je mehr... desto...", aber sie sind nicht immer austauschbar. <strong>～に伴って</strong> betont die <em>Kausalität</em> oder <em>Begleiterscheinung</em> — eine Sache zieht die andere nach sich. <strong>～につれて</strong> betont die <em>Parallelität</em> — beide Dinge verändern sich gleichzeitig und allmählich. Bei graduellen Veränderungen können beide verwendet werden, aber bei einmaligen Ereignissen nur ～に伴って.',
          examples: [
            { jp: '技術が進歩するにつれて、生活が便利になった。', romaji: 'Gijutsu ga shinpo suru ni tsurete, seikatsu ga benri ni natta.', de: 'Je weiter die Technologie fortschreitet, desto bequemer wird das Leben. (Graduell → beide OK)' },
            { jp: '地震に伴って津波が発生した。', romaji: 'Jishin ni tomonatte tsunami ga hassei shita.', de: 'Im Zusammenhang mit dem Erdbeben entstand ein Tsunami. (Einmalig → nur に伴って)' },
            { jp: '気温が上がるにつれて、雪が溶け始めた。', romaji: 'Kion ga agaru ni tsurete, yuki ga toke hajimeta.', de: 'Je mehr die Temperatur steigt, desto mehr beginnt der Schnee zu schmelzen.' }
          ],
          tip: 'In der N2-Prüfung wird gerne nach dem Unterschied gefragt. Faustregel: Wenn es ein einmaliges Ereignis mit Folgen ist → に伴って. Wenn es eine langsame, parallele Veränderung ist → につれて (oder に伴って).'
        }
      ]
    },

    // ===================== LEKTION 60 =====================
    {
      id: 'lesson-60',
      number: 60,
      title: '～を契機に・をきっかけに',
      subtitle: 'Den Anlass nutzen — Auslöser und Wendepunkte',
      level: 'N2',
      intro: 'Diese Lektion stellt zwei Ausdrücke vor, die einen Anlass oder Auslöser für eine Veränderung beschreiben. ～を契機に (をけいきに) ist formeller und wird für bedeutende Wendepunkte verwendet, während ～をきっかけに alltagstauglicher ist und für persönliche Auslöser passt. Beide beantworten die Frage: „Was war der Anlass dafür, dass...?" und sind in der N2-Prüfung häufig anzutreffen.',
      sections: [
        {
          heading: '～をきっかけに / きっかけで — Als Anlass / Ausgelöst durch',
          text: 'きっかけ bedeutet „Anlass, Anstoß, Auslöser" und beschreibt das Ereignis, das den <strong>ersten Impuls</strong> für eine Veränderung gegeben hat. Die Konstruktion ist: <strong>Nomen + をきっかけに/で</strong> oder <strong>Verb (た-Form) + のをきっかけに</strong>. Es wird sowohl in der Alltags- als auch in der Schriftsprache verwendet und eignet sich besonders für persönliche Erfahrungen und Wendepunkte.',
          examples: [
            { jp: '留学をきっかけに、日本語を勉強し始めた。', romaji: 'Ryūgaku o kikkake ni, Nihongo o benkyō shi hajimeta.', de: 'Das Auslandsstudium war der Anlass, Japanisch zu lernen.' },
            { jp: '友達に誘われたのをきっかけに、テニスを始めた。', romaji: 'Tomodachi ni sasowareta no o kikkake ni, tenisu o hajimeta.', de: 'Dass mich ein Freund einlud, war der Anlass, mit Tennis anzufangen.' },
            { jp: '病気をきっかけに、健康に気をつけるようになった。', romaji: 'Byōki o kikkake ni, kenkō ni ki o tsukeru yō ni natta.', de: 'Die Krankheit war der Anlass, auf meine Gesundheit zu achten.' },
          ],
          tip: 'きっかけ wird auch als eigenständiges Nomen sehr häufig verwendet: 「日本語を勉強するきっかけは何ですか」 (Was war der Anlass, Japanisch zu lernen?) — eine beliebte Gesprächsfrage!'
        },
        {
          heading: '～を契機に / を契機として — Mit... als Wendepunkt',
          text: '～を契機に (をけいきに) ist die formellere Variante und wird für <strong>bedeutsame, gesellschaftliche oder historische Wendepunkte</strong> verwendet. 契機 bedeutet „Gelegenheit, entscheidender Moment, Wendepunkt". Die Konstruktion ist: <strong>Nomen + を契機に/として</strong>. Dieser Ausdruck klingt gewichtiger als きっかけ und erscheint häufig in Nachrichtentexten, Berichten und formellen Analysen.',
          examples: [
            { jp: 'オリンピックを契機に、インフラが大幅に整備された。', romaji: 'Orinpikku o keiki ni, infura ga ōhaba ni seibi sareta.', de: 'Die Olympischen Spiele waren der Anlass für einen umfassenden Ausbau der Infrastruktur.' },
            { jp: '震災を契機として、防災意識が高まった。', romaji: 'Shinsai o keiki to shite, bōsai ishiki ga takamatta.', de: 'Die Erdbebenkatastrophe war der Wendepunkt, an dem das Katastrophenbewusstsein stieg.' },
            { jp: '法改正を契機に、働き方が大きく変わった。', romaji: 'Hō kaisei o keiki ni, hatarakikata ga ōkiku kawatta.', de: 'Die Gesetzesänderung war der Anlass für eine grundlegende Veränderung der Arbeitsweise.' },
          ],
          tip: 'を契機に klingt formell und gewichtig — verwende es für große Ereignisse und gesellschaftliche Veränderungen. Für persönliche Erlebnisse im Alltag ist をきっかけに natürlicher.'
        }
      ]
    },

    // ===================== LEKTION 61 =====================
    {
      id: 'lesson-61',
      number: 61,
      title: '～に基づいて',
      subtitle: 'Auf Grundlage von — fundiert und begründet',
      level: 'N2',
      intro: 'Der Ausdruck ～に基づいて (にもとづいて) bedeutet „auf der Grundlage von" oder „basierend auf" und drückt aus, dass eine Handlung, Entscheidung oder Aussage auf etwas Konkretem — Daten, Gesetzen, Erfahrungen, Fakten — basiert. Er ist in formellen Texten, Berichten, Nachrichten und rechtlichen Kontexten allgegenwärtig und gehört zum Standardvokabular der N2-Prüfung.',
      sections: [
        {
          heading: '～に基づいて / に基づき — Basierend auf / Auf Grundlage von',
          text: '基づく (もとづく) ist ein Verb der Bedeutung „beruhen auf, gründen auf". In der て-Form wird es adverbial verwendet: <strong>Nomen + に基づいて</strong> bedeutet „auf Grundlage von X". Die formellere Kurzform ～に基づき wird in offiziellen Texten bevorzugt. Typische Nomen, die vorangehen, sind: データ (Daten), 法律 (Gesetz), 経験 (Erfahrung), 事実 (Tatsachen), 調査 (Untersuchung), 原則 (Prinzipien).',
          examples: [
            { jp: '調査結果に基づいて、新しい方針を決定した。', romaji: 'Chōsa kekka ni motozuite, atarashii hōshin o kettei shita.', de: 'Auf Grundlage der Untersuchungsergebnisse wurde eine neue Richtlinie beschlossen.' },
            { jp: '法律に基づき、適切な措置を講じる。', romaji: 'Hōritsu ni motozuki, tekisetsu na sochi o kōjiru.', de: 'Auf Grundlage des Gesetzes werden angemessene Maßnahmen ergriffen.' },
            { jp: '長年の経験に基づいて、アドバイスをさせていただきます。', romaji: 'Naganen no keiken ni motozuite, adobaisu o sasete itadakimasu.', de: 'Ich erlaube mir, Ihnen auf Grundlage langjähriger Erfahrung einen Rat zu geben.' },
          ],
          tip: 'Die attributive Form ～に基づいた/に基づく steht direkt vor einem Nomen: 「データに基づいた判断」 (eine datenbasierte Entscheidung). Beide Formen (に基づいた und に基づく) sind korrekt.'
        },
        {
          heading: 'Vergleich mit ähnlichen Ausdrücken',
          text: 'Es gibt mehrere Ausdrücke, die „basierend auf" bedeuten, aber jeder hat seinen eigenen Fokus. <strong>～に基づいて</strong> betont eine solide, verlässliche Grundlage (Fakten, Gesetze, Daten). <strong>～をもとに</strong> ist informeller und bedeutet eher „als Ausgangsmaterial nehmend" — es impliziert, dass etwas Neues daraus entsteht. <strong>～によると</strong> gibt eine Quelle an („laut, gemäß") und wird für Zitate und Berichte verwendet.',
          examples: [
            { jp: '実際のデータに基づいて分析を行った。', romaji: 'Jissai no dēta ni motozuite bunseki o okonatta.', de: 'Die Analyse wurde auf Grundlage tatsächlicher Daten durchgeführt. (Solide Basis)' },
            { jp: 'この映画は実話をもとに作られた。', romaji: 'Kono eiga wa jitsuwa o moto ni tsukurareta.', de: 'Dieser Film wurde auf der Grundlage einer wahren Geschichte gedreht. (Ausgangsmaterial)' },
            { jp: '天気予報によると、明日は雨だそうだ。', romaji: 'Tenki yohō ni yoru to, ashita wa ame da sō da.', de: 'Laut Wettervorhersage soll es morgen regnen. (Quelle)' }
          ],
          tip: 'Faustregel: に基づいて = fundierte Basis (Gesetz, Daten). をもとに = kreatives Ausgangsmaterial (Geschichte, Idee). によると = Informationsquelle (Nachricht, Person).'
        }
      ]
    },

    // ===================== LEKTION 62 =====================
    {
      id: 'lesson-62',
      number: 62,
      title: '～を問わず・にかかわらず',
      subtitle: 'Egal was — Unabhängig von Bedingungen',
      level: 'N2',
      intro: 'Diese Lektion behandelt zwei Ausdrücke, die beide „unabhängig von" oder „egal ob" bedeuten und Einschränkungen aufheben. ～を問わず hebt eine bestimmte Kategorie oder Bedingung auf, während ～にかかわらず allgemeiner „trotz" oder „ungeachtet" ausdrückt. Beide sind in Stellenanzeigen, offiziellen Texten, Regeln und Ankündigungen extrem häufig und gehören zum N2-Kernwissen.',
      sections: [
        {
          heading: '～を問わず / を問わない — Ungeachtet / Egal ob',
          text: '問う (とう) bedeutet „fragen, in Frage stellen". ～を問わず bedeutet also wörtlich „ohne danach zu fragen" — also „ungeachtet, egal ob". Es wird verwendet, um auszudrücken, dass eine <strong>bestimmte Kategorie oder Bedingung keine Rolle spielt</strong>. Die Konstruktion ist: <strong>Nomen + を問わず</strong>. Häufig steht es mit Gegensatzpaaren wie 男女 (Mann/Frau) oder 経験の有無 (ob Erfahrung vorhanden oder nicht) und mit Nomen für eine ganze Bandbreite wie 年齢 (Alter) oder 国籍 (Nationalität).',
          examples: [
            { jp: '年齢を問わず、どなたでもご参加いただけます。', romaji: 'Nenrei o towazu, donata demo go-sanka itadakemasu.', de: 'Ungeachtet des Alters kann jeder teilnehmen.' },
            { jp: '経験の有無を問わず募集しています。', romaji: 'Keiken no umu o towazu boshū shite imasu.', de: 'Wir suchen Mitarbeiter, unabhängig davon, ob Erfahrung vorhanden ist.' },
            { jp: '性別を問わず、能力のある人を採用する。', romaji: 'Seibetsu o towazu, nōryoku no aru hito o saiyō suru.', de: 'Ungeachtet des Geschlechts werden fähige Leute eingestellt.' },
          ],
          tip: '～を問わず wird besonders gerne in Stellenanzeigen verwendet. Merke dir Kombinationen wie 年齢を問わず, 経験を問わず, 男女を問わず — sie kommen regelmäßig in der N2-Prüfung vor.'
        },
        {
          heading: '～にかかわらず / にかかわりなく — Ungeachtet / Trotz',
          text: '～にかかわらず bedeutet „ungeachtet, ohne Rücksicht auf, trotz" und ist etwas allgemeiner als ～を問わず. Es kann mit Nomen, Gegensatzpaaren oder ganzen Sätzen verwendet werden. Die Konstruktion ist: <strong>Nomen + にかかわらず</strong> oder <strong>Verb (辞書形/ない形) + にかかわらず</strong>. Die Variante にかかわりなく hat die gleiche Bedeutung.',
          examples: [
            { jp: '天候にかかわらず、イベントは開催されます。', romaji: 'Tenkō ni kakawarazu, ibento wa kaisai saremasu.', de: 'Ungeachtet des Wetters findet die Veranstaltung statt.' },
            { jp: '賛成するかしないかにかかわらず、この計画は進められる。', romaji: 'Sansei suru ka shinai ka ni kakawarazu, kono keikaku wa susumerareru.', de: 'Egal ob man zustimmt oder nicht, dieser Plan wird vorangetrieben.' },
            { jp: '結果にかかわらず、全力を尽くしたことに意味がある。', romaji: 'Kekka ni kakawarazu, zenryoku o tsukushita koto ni imi ga aru.', de: 'Ungeachtet des Ergebnisses hat es Sinn, sein Bestes gegeben zu haben.' },
          ],
          tip: 'Unterschied: ～を問わず hebt Kategorien auf (Alter, Geschlecht, Erfahrung). ～にかかわらず ist breiter einsetzbar und kann auch mit Sätzen stehen (ob X oder nicht).'
        }
      ]
    },

    // ===================== LEKTION 63 =====================
    {
      id: 'lesson-63',
      number: 63,
      title: '～上で・上は',
      subtitle: 'In Bezug auf — Kontext und Bedingung',
      level: 'N2',
      intro: 'Der Ausdruck ～上で (うえで) hat je nach Kontext zwei verschiedene Bedeutungen: „bei / in Bezug auf" und „nachdem / sobald". Dazu kommt ～上は (うえは) mit der Bedeutung „wenn schon, dann". Alle drei gehören zum N2-Standardrepertoire und sind in formellen Texten, Anleitungen und Ratschlägen sehr häufig. Die korrekte Unterscheidung der Bedeutungen ist ein beliebtes Prüfungsthema.',
      sections: [
        {
          heading: '～上で① — In Bezug auf / Bei / Für',
          text: 'In der ersten Bedeutung drückt ～上で aus, in welchem <strong>Bereich oder Kontext</strong> etwas relevant ist. Es beantwortet die Frage: „In welcher Hinsicht?" Die Konstruktion ist: <strong>Nomen + の + 上で</strong> oder <strong>Verb (辞書形) + 上で</strong>. Typische Kontexte sind: 仕事の上で (bei der Arbeit), 健康の上で (in Bezug auf die Gesundheit), 生活する上で (für das Leben). Diese Bedeutung wird oft für Ratschläge und wichtige Hinweise verwendet.',
          examples: [
            { jp: '日本で生活する上で、日本語は不可欠だ。', romaji: 'Nihon de seikatsu suru ue de, Nihongo wa fukaketsu da.', de: 'Für das Leben in Japan ist Japanisch unverzichtbar.' },
            { jp: '契約する上で、注意すべき点がいくつかあります。', romaji: 'Keiyaku suru ue de, chūi subeki ten ga ikutsuka arimasu.', de: 'Beim Abschluss eines Vertrags gibt es einige Punkte, auf die man achten sollte.' },
            { jp: '仕事の上で大切なのは、コミュニケーション能力だ。', romaji: 'Shigoto no ue de taisetsu na no wa, komyunikēshon nōryoku da.', de: 'Im Berufsleben ist Kommunikationsfähigkeit das Wichtigste.' },
          ],
          tip: 'Diese Bedeutung von ～上で lässt sich oft mit „beim..." oder „für..." übersetzen. Achte auf den Kontext — wenn es um einen Bereich oder Aspekt geht, ist es diese Bedeutung.'
        },
        {
          heading: '～上で② — Nachdem / Erst wenn',
          text: 'In der zweiten Bedeutung drückt ～上で aus, dass eine Handlung <strong>abgeschlossen sein muss, bevor</strong> die nächste beginnt. Es betont, dass die erste Handlung eine notwendige Voraussetzung ist. Die Konstruktion ist: <strong>Verb (た-Form) + 上で</strong>. Beachte: Mit た-Form = „nachdem", mit 辞書形 = „bei / für" (erste Bedeutung).',
          examples: [
            { jp: 'よく考えた上で、お返事いたします。', romaji: 'Yoku kangaeta ue de, ohenji itashimasu.', de: 'Nachdem ich es gründlich überlegt habe, werde ich antworten.' },
            { jp: '両親と相談した上で、決めたいと思います。', romaji: 'Ryōshin to sōdan shita ue de, kimetai to omoimasu.', de: 'Ich möchte mich erst mit meinen Eltern beraten und dann entscheiden.' },
            { jp: '説明書を読んだ上で、ご使用ください。', romaji: 'Setsumeisho o yonda ue de, go-shiyō kudasai.', de: 'Bitte lesen Sie die Anleitung, bevor Sie es benutzen.' }
          ],
          tip: 'Faustregel zur Unterscheidung: Verb (辞書形) + 上で = „bei, für" (Kontext). Verb (た-Form) + 上で = „nachdem" (zeitliche Reihenfolge).'
        },
        {
          heading: '～上は — Wenn schon... dann...',
          text: '～上は (うえは) drückt aus, dass man aufgrund einer bestimmten Situation oder Entscheidung <strong>eine Verantwortung oder Konsequenz</strong> akzeptiert. Es bedeutet: „Wenn es nun einmal so ist, dann muss man auch..." Die Konstruktion ist: <strong>Verb (た-Form) + 上は</strong> oder <strong>Verb (辞書形) + 上は</strong>. Der zweite Satzteil enthält oft eine Entschlossenheit, Pflicht oder Konsequenz.',
          examples: [
            { jp: '引き受けた上は、最後までやり通すつもりだ。', romaji: 'Hikiuketa ue wa, saigo made yaritōsu tsumori da.', de: 'Wenn ich es schon übernommen habe, will ich es bis zum Ende durchziehen.' },
            { jp: '約束した上は、守らなければならない。', romaji: 'Yakusoku shita ue wa, mamoranakerebanaranai.', de: 'Wenn man etwas versprochen hat, muss man es auch halten.' },
            { jp: 'こうなった上は、覚悟を決めるしかない。', romaji: 'Kō natta ue wa, kakugo o kimeru shika nai.', de: 'Wenn es nun einmal so gekommen ist, bleibt einem nichts anderes übrig, als sich damit abzufinden.' }
          ],
          tip: '～上は drückt immer Entschlossenheit oder Pflichtgefühl aus. Es wird oft mit Ausdrücken wie ～なければならない, ～つもりだ, ～しかない kombiniert.'
        }
      ]
    },

    // ===================== LEKTION 64 =====================
    {
      id: 'lesson-64',
      number: 64,
      title: '～に応じて',
      subtitle: 'Flexibel reagieren — Je nach Situation',
      level: 'N2',
      intro: 'Der Ausdruck ～に応じて (におうじて) bedeutet „je nach", „entsprechend" oder „in Anpassung an" und drückt aus, dass sich eine Handlung oder ein Zustand flexibel an die jeweiligen Umstände anpasst. Er wird sehr häufig in beruflichen Kontexten, Anleitungen und offiziellen Texten verwendet und ist ein N2-Kerngrammatikpunkt.',
      sections: [
        {
          heading: '～に応じて / に応じた — Je nach / Entsprechend',
          text: '応じる (おうじる) bedeutet „reagieren auf, entsprechen, sich anpassen". ～に応じて drückt aus, dass etwas <strong>flexibel an eine Bedingung oder Situation angepasst</strong> wird. Die Konstruktion ist: <strong>Nomen + に応じて</strong>. Die attributive Form ～に応じた steht vor Nomen. Häufige Nomen sind: 状況 (Situation), ニーズ (Bedarf), 能力 (Fähigkeit), 予算 (Budget), 希望 (Wunsch), 年齢 (Alter).',
          examples: [
            { jp: '能力に応じて、給料が決まります。', romaji: 'Nōryoku ni ōjite, kyūryō ga kimarimasu.', de: 'Das Gehalt wird entsprechend der Fähigkeiten festgelegt.' },
            { jp: 'お客様のニーズに応じたサービスを提供します。', romaji: 'Okyakusama no nīzu ni ōjita sābisu o teikyō shimasu.', de: 'Wir bieten einen an die Bedürfnisse der Kunden angepassten Service.' },
            { jp: '状況に応じて、計画を変更する場合があります。', romaji: 'Jōkyō ni ōjite, keikaku o henkō suru baai ga arimasu.', de: 'Je nach Situation kann der Plan geändert werden.' },
          ],
          tip: 'に応じて betont die <em>Flexibilität</em> — es geht immer darum, dass sich etwas an wechselnde Bedingungen anpasst. Wenn die Bedingung sich ändert, ändert sich auch das Ergebnis.'
        },
        {
          heading: 'Vergleich: に応じて vs. によって vs. 次第で',
          text: 'Alle drei können „je nach" bedeuten, aber mit unterschiedlichen Nuancen. <strong>～に応じて</strong> betont die <em>flexible Anpassung</em> an wechselnde Bedingungen. <strong>～によって</strong> betont den <em>Unterschied</em> — je nachdem, wer oder was es ist, ist das Ergebnis anders. <strong>～次第で</strong> betont die <em>Abhängigkeit</em> — das Ergebnis hängt vollständig davon ab. In vielen Fällen sind sie austauschbar, aber die Nuancen machen den Unterschied.',
          examples: [
            { jp: '予算に応じて、プランを提案します。', romaji: 'Yosan ni ōjite, puran o teian shimasu.', de: 'Wir schlagen einen Plan entsprechend dem Budget vor. (Flexible Anpassung)' },
            { jp: '人によって、意見が違う。', romaji: 'Hito ni yotte, iken ga chigau.', de: 'Je nach Person unterscheiden sich die Meinungen. (Verschiedenheit)' },
            { jp: '努力次第で、結果が変わる。', romaji: 'Doryoku shidai de, kekka ga kawaru.', de: 'Je nach Anstrengung ändert sich das Ergebnis. (Vollständige Abhängigkeit)' }
          ],
          tip: 'In der N2-Prüfung wird gerne nach diesen Unterschieden gefragt. Merke: に応じて = Anpassung, によって = Unterschied, 次第で = Abhängigkeit.'
        }
      ]
    },

    // ===================== LEKTION 65 =====================
    {
      id: 'lesson-65',
      number: 65,
      title: '～にわたって',
      subtitle: 'Über die ganze Strecke — Ausmaß und Dauer',
      level: 'N2',
      intro: 'Der Ausdruck ～にわたって (にわたって) bedeutet „über... hinweg", „sich erstreckend über" und beschreibt, dass etwas einen großen Zeitraum, Bereich oder Umfang abdeckt. Er betont die Ausdehnung und Breite und wird häufig in Nachrichten, Berichten und formellen Texten verwendet. Ein N2-Klassiker, der in fast jeder Prüfung vorkommt.',
      sections: [
        {
          heading: '～にわたって / にわたり / にわたる — Über... hinweg / Sich erstreckend über',
          text: 'わたる (渡る/亘る) bedeutet in diesem Kontext „sich erstrecken über". ～にわたって drückt aus, dass etwas über einen <strong>großen Zeitraum, weiten Bereich oder breiten Umfang</strong> andauert oder sich erstreckt. Die Konstruktion ist: <strong>Nomen + にわたって</strong>. Die formellere Variante ～にわたり wird in Schrifttexten verwendet. Vor Nomen steht ～にわたる. Typische Nomen sind: 時間 (Stunden), 年 (Jahre), 地域 (Gebiet), 分野 (Bereich), ページ (Seiten).',
          examples: [
            { jp: '交渉は三日間にわたって行われた。', romaji: 'Kōshō wa mikkakan ni watatte okonawareta.', de: 'Die Verhandlungen erstreckten sich über drei Tage.' },
            { jp: '広い範囲にわたって被害が出た。', romaji: 'Hiroi han\'i ni watatte higai ga deta.', de: 'Über einen weiten Bereich hinweg gab es Schäden.' },
            { jp: '彼は長年にわたり、この分野で研究を続けてきた。', romaji: 'Kare wa naganen ni watari, kono bun\'ya de kenkyū o tsuzukete kita.', de: 'Er hat sich über viele Jahre hinweg in diesem Bereich der Forschung gewidmet.' },
          ],
          tip: '～にわたって betont immer, dass etwas <em>groß, lang oder umfangreich</em> ist. Es wäre unnatürlich zu sagen „5分にわたって" — der Zeitraum oder Umfang muss beeindruckend sein.'
        },
        {
          heading: 'Typische Kombinationen und Prüfungstipps',
          text: 'In der N2-Prüfung erscheint ～にわたって regelmäßig in Lesetexten und Grammatikfragen. Besonders häufig sind Kombinationen mit Zeitangaben (何年にもわたって = über viele Jahre hinweg) und Umfangsangaben (多岐にわたって = sich über viele Bereiche erstreckend). Die attributive Form ～にわたる + Nomen ist ebenfalls sehr beliebt.',
          examples: [
            { jp: '多岐にわたる分野で活躍している。', romaji: 'Taki ni wataru bun\'ya de katsuyaku shite iru.', de: 'Er ist in vielfältigen Bereichen aktiv.' },
            { jp: '何世紀にもわたって受け継がれてきた伝統だ。', romaji: 'Nanseiki ni mo watatte uketsugarete kita dentō da.', de: 'Es ist eine Tradition, die über Jahrhunderte hinweg weitergegeben wurde.' },
            { jp: '10年にわたる研究の成果がようやく発表された。', romaji: 'Jūnen ni wataru kenkyū no seika ga yōyaku happyō sareta.', de: 'Die Ergebnisse einer sich über zehn Jahre erstreckenden Forschung wurden endlich veröffentlicht.' }
          ],
          tip: 'Merke die drei Formen: にわたって (adverbial), にわたり (formell adverbial), にわたる (vor Nomen). Alle drei haben dieselbe Bedeutung, aber unterschiedliche grammatische Funktionen.'
        }
      ]
    },

    // ===================== LEKTION 66 =====================
    {
      id: 'lesson-66',
      number: 66,
      title: '～をめぐって',
      subtitle: 'Umstritten und diskutiert — Debatten und Konflikte',
      level: 'N2',
      intro: 'Der Ausdruck ～をめぐって bedeutet „bezüglich", „um... herum" oder „hinsichtlich" und wird speziell für Themen verwendet, über die es Debatten, Konflikte, Meinungsverschiedenheiten oder Diskussionen gibt. Es ist kein neutrales „bezüglich" — es impliziert immer, dass verschiedene Parteien unterschiedliche Positionen einnehmen. Ein wichtiger N2-Ausdruck für Nachrichten und gesellschaftliche Themen.',
      sections: [
        {
          heading: '～をめぐって / をめぐり / をめぐる — Um... herum (Streitpunkt)',
          text: 'めぐる bedeutet wörtlich „umkreisen, sich drehen um" und in dieser Grammatik: „sich um ein Thema drehen". ～をめぐって drückt aus, dass verschiedene Meinungen oder Standpunkte <strong>um ein strittiges Thema kreisen</strong>. Die Konstruktion ist: <strong>Nomen + をめぐって</strong>. Vor Nomen steht ～をめぐる. Typische Folgewörter sind: 議論 (Diskussion), 対立 (Konfrontation), 論争 (Kontroverse), 問題 (Problem), 争い (Streit).',
          examples: [
            { jp: '新しい法案をめぐって、激しい議論が行われている。', romaji: 'Atarashii hōan o megutte, hageshii giron ga okonawarete iru.', de: 'Um den neuen Gesetzentwurf wird heftig debattiert.' },
            { jp: '領土問題をめぐる対立は長年続いている。', romaji: 'Ryōdo mondai o meguru tairitsu wa naganen tsuzuite iru.', de: 'Der Konflikt um das Territorialproblem dauert seit Jahren an.' },
            { jp: '遺産をめぐって、兄弟が争っている。', romaji: 'Isan o megutte, kyōdai ga arasotte iru.', de: 'Um das Erbe streiten sich die Geschwister.' },
          ],
          tip: '～をめぐって impliziert <em>immer</em> Meinungsverschiedenheiten oder Konflikte. Verwende es nicht für neutrale Themen — dafür gibt es ～について oder ～に関して.'
        },
        {
          heading: 'Abgrenzung: をめぐって vs. について vs. に関して',
          text: 'Alle drei können „bezüglich" bedeuten, aber der Ton ist völlig anders. <strong>～について</strong> ist neutral und allgemein: „über, bezüglich". <strong>～に関して</strong> ist formeller, aber ebenfalls neutral. <strong>～をめぐって</strong> dagegen impliziert immer Kontroversen und verschiedene Standpunkte. Wenn du in der Prüfung wählen musst, achte auf Schlüsselwörter wie 議論, 対立, 意見, 問題 — sie deuten auf ～をめぐって hin.',
          examples: [
            { jp: '日本の文化について話し合った。', romaji: 'Nihon no bunka ni tsuite hanashiatta.', de: 'Wir haben uns über die japanische Kultur unterhalten. (Neutral)' },
            { jp: 'この件に関して、ご質問はありますか。', romaji: 'Kono ken ni kanshite, go-shitsumon wa arimasu ka.', de: 'Haben Sie bezüglich dieser Angelegenheit Fragen? (Formell, neutral)' },
            { jp: 'この政策をめぐって、与野党が対立している。', romaji: 'Kono seisaku o megutte, yoyatō ga tairitsu shite iru.', de: 'Bezüglich dieser Politik stehen Regierungs- und Oppositionsparteien im Konflikt. (Kontrovers)' }
          ],
          tip: 'Eselsbrücke: Stell dir vor, verschiedene Leute stehen um das Thema herum und diskutieren hitzig — das ist das Bild von をめぐって.'
        }
      ]
    },

    // ===================== LEKTION 67 =====================
    {
      id: 'lesson-67',
      number: 67,
      title: '～に先立って',
      subtitle: 'Bevor es losgeht — Vorbereitung und Vorrang',
      level: 'N2',
      intro: 'Der Ausdruck ～に先立って (にさきだって) bedeutet „vor / im Vorfeld von / bevor" und wird verwendet, wenn eine Handlung als Vorbereitung oder Voraussetzung vor einem wichtigen Ereignis stattfindet. Er ist formeller als ～前に und impliziert oft, dass die vorherige Handlung bewusst und planmäßig durchgeführt wird. Ein wichtiger N2-Ausdruck für formelle Ankündigungen und Berichte.',
      sections: [
        {
          heading: '～に先立って / に先立ち / に先立つ — Im Vorfeld von / Vor',
          text: '先立つ (さきだつ) bedeutet „vorangehen, vorausgehen". ～に先立って drückt aus, dass eine Handlung <strong>im Vorfeld eines wichtigen Ereignisses</strong> stattfindet — oft als Vorbereitung, Ankündigung oder notwendiger Schritt. Die Konstruktion ist: <strong>Nomen + に先立って</strong>. Die formellere Form ～に先立ち wird in offiziellen Texten verwendet. Die attributive Form ～に先立つ steht vor Nomen.',
          examples: [
            { jp: '開会式に先立って、関係者による打ち合わせが行われた。', romaji: 'Kaikaishiki ni sakidatte, kankeisha ni yoru uchiawase ga okonawareta.', de: 'Im Vorfeld der Eröffnungsfeier fand eine Besprechung der Beteiligten statt.' },
            { jp: '発売に先立ち、試作品が公開された。', romaji: 'Hatsubai ni sakidachi, shisakuhin ga kōkai sareta.', de: 'Vor dem Verkaufsstart wurde ein Prototyp der Öffentlichkeit vorgestellt.' },
            { jp: '出発に先立って、安全確認を行ってください。', romaji: 'Shuppatsu ni sakidatte, anzen kakunin o okonatte kudasai.', de: 'Bitte führen Sie vor der Abfahrt eine Sicherheitsüberprüfung durch.' },
          ],
          tip: '～に先立って klingt formell und geplant. Für einfaches „bevor" im Alltag verwende ～前に. ～に先立って impliziert: „Als wichtige Vorbereitung vor dem großen Ereignis..."'
        },
        {
          heading: 'Typische Kontexte und Prüfungstipps',
          text: '～に先立って erscheint besonders häufig in Kontexten wie: Eröffnungsfeiern, Produktstarts, offizielle Veranstaltungen, Bauprojekte und Reisen. In der N2-Prüfung wird es oft in Lesetexten über Veranstaltungen oder offizielle Abläufe verwendet. Achte auf formelle Nomen wie 開催 (Veranstaltung), 実施 (Durchführung), 着工 (Baubeginn).',
          examples: [
            { jp: '映画の公開に先立って、特別試写会が行われた。', romaji: 'Eiga no kōkai ni sakidatte, tokubetsu shishakai ga okonawareta.', de: 'Vor der Filmpremiere fand eine exklusive Vorführung statt.' },
            { jp: '試験の実施に先立ち、受験者に注意事項が説明された。', romaji: 'Shiken no jisshi ni sakidachi, jukensha ni chūi jikō ga setsumei sareta.', de: 'Vor der Durchführung der Prüfung wurden den Prüflingen die Hinweise erklärt.' },
            { jp: '新学期に先立って、教科書を購入しておく必要がある。', romaji: 'Shin gakki ni sakidatte, kyōkasho o kōnyū shite oku hitsuyō ga aru.', de: 'Vor dem neuen Semester muss man die Lehrbücher kaufen.' }
          ],
          tip: 'Merke die drei Formen: に先立って (te-Form), に先立ち (formell), に先立つ (vor Nomen). In der Prüfung können alle drei vorkommen.'
        }
      ]
    },

    // ===================== LEKTION 68 =====================
    {
      id: 'lesson-68',
      number: 68,
      title: '～を通じて・を通して',
      subtitle: 'Durch und durch — Mittel und Zeitraum',
      level: 'N2',
      intro: 'Die Ausdrücke ～を通じて (をつうじて) und ～を通して (をとおして) haben zwei Bedeutungen: „durch / mittels" (Mittel oder Vermittler) und „über... hinweg" (gesamter Zeitraum). Beide sind weitgehend austauschbar, wobei ～を通じて etwas formeller klingt. Sie gehören zum N2-Grundwissen und erscheinen häufig in Lesetexten.',
      sections: [
        {
          heading: '～を通じて① / を通して① — Durch / Mittels / Über',
          text: 'In der ersten Bedeutung drücken ～を通じて und ～を通して aus, dass etwas <strong>als Mittel, Kanal oder Vermittler</strong> dient. Es beantwortet die Frage: „Auf welchem Weg?" oder „Durch wen/was?" Die Konstruktion ist: <strong>Nomen + を通じて/を通して</strong>. Typische Nomen sind: インターネット (Internet), 友人 (Freund), 経験 (Erfahrung), メディア (Medien).',
          examples: [
            { jp: 'インターネットを通じて、世界中の人とつながれる。', romaji: 'Intānetto o tsūjite, sekaijū no hito to tsunagareru.', de: 'Durch das Internet kann man sich mit Menschen auf der ganzen Welt verbinden.' },
            { jp: '友人を通して、彼と知り合った。', romaji: 'Yūjin o tōshite, kare to shiriatta.', de: 'Ich habe ihn über einen Freund kennengelernt.' },
            { jp: 'ボランティア活動を通じて、多くのことを学んだ。', romaji: 'Borantia katsudō o tsūjite, ōku no koto o mananda.', de: 'Durch die Freiwilligenarbeit habe ich viel gelernt.' },
          ],
          tip: 'Bei der Bedeutung „durch/mittels" sind を通じて und を通して fast immer austauschbar. を通じて klingt etwas formeller.'
        },
        {
          heading: '～を通じて② / を通して② — Über... hinweg / Während des gesamten...',
          text: 'In der zweiten Bedeutung drücken beide Ausdrücke aus, dass etwas <strong>über den gesamten Zeitraum oder Bereich</strong> hinweg gilt — von Anfang bis Ende, ohne Unterbrechung. Die Konstruktion ist ebenfalls: <strong>Nomen + を通じて/を通して</strong>. Typische Nomen sind: 一年 (ein Jahr), 人生 (Leben), 四季 (vier Jahreszeiten).',
          examples: [
            { jp: '一年を通じて、この地域は温暖な気候だ。', romaji: 'Ichinen o tsūjite, kono chiiki wa ondan na kikō da.', de: 'Das ganze Jahr über herrscht in dieser Region ein mildes Klima.' },
            { jp: '人生を通して、学び続けることが大切だ。', romaji: 'Jinsei o tōshite, manabi tsuzukeru koto ga taisetsu da.', de: 'Es ist wichtig, das ganze Leben hindurch weiterzulernen.' },
            { jp: 'この博物館は一年を通して開館している。', romaji: 'Kono hakubutsukan wa ichinen o tōshite kaikan shite iru.', de: 'Dieses Museum ist das ganze Jahr über geöffnet.' }
          ],
          tip: 'Die zwei Bedeutungen lassen sich leicht unterscheiden: Wenn es um einen Zeitraum geht (一年, 人生, 四季), bedeutet es „über... hinweg". Wenn es um ein Mittel geht (Internet, Freund, Erfahrung), bedeutet es „durch/mittels".'
        }
      ]
    },

    // ===================== LEKTION 69 =====================
    {
      id: 'lesson-69',
      number: 69,
      title: '～に際して',
      subtitle: 'Aus gegebenem Anlass — Formell und feierlich',
      level: 'N2',
      intro: 'Der Ausdruck ～に際して (にさいして) bedeutet „anlässlich", „bei Gelegenheit von" oder „wenn" und wird für besondere, wichtige Anlässe verwendet. Er ist formeller als ～時に und impliziert, dass der Anlass bedeutsam ist. ～に際して erscheint häufig in Reden, offiziellen Ankündigungen und formellen Schreiben — und natürlich in der N2-Prüfung.',
      sections: [
        {
          heading: '～に際して / に際し / に際しての — Anlässlich / Bei / Im Falle von',
          text: '際する (さいする) bedeutet „sich bei einer Gelegenheit befinden". ～に際して drückt aus, dass man sich in einer <strong>besonderen Situation oder bei einem wichtigen Anlass</strong> befindet und etwas tut oder beachten muss. Die Konstruktion ist: <strong>Nomen + に際して</strong> oder <strong>Verb (辞書形) + に際して</strong>. Die formellere Kurzform ～に際し wird in Schrifttexten verwendet. Vor Nomen steht ～に際しての.',
          examples: [
            { jp: '入学に際して、いくつかの書類を提出してください。', romaji: 'Nyūgaku ni saishite, ikutsuka no shorui o teishutsu shite kudasai.', de: 'Bei der Einschreibung reichen Sie bitte einige Dokumente ein.' },
            { jp: '海外旅行に際し、保険に加入することをお勧めします。', romaji: 'Kaigai ryokō ni saishi, hoken ni kanyū suru koto o osusume shimasu.', de: 'Anlässlich einer Auslandsreise empfehlen wir Ihnen, eine Versicherung abzuschließen.' },
            { jp: '新しい事業を始めるに際して、市場調査を行った。', romaji: 'Atarashii jigyō o hajimeru ni saishite, shijō chōsa o okonatta.', de: 'Anlässlich des Starts eines neuen Geschäfts wurde eine Marktanalyse durchgeführt.' },
          ],
          tip: '～に際して wird fast nur für wichtige, formelle Anlässe verwendet. Für alltägliche Situationen wie „beim Einkaufen" oder „wenn ich nach Hause komme" ist ～時に natürlicher.'
        },
        {
          heading: 'Vergleich: に際して vs. にあたって vs. 時に',
          text: 'Alle drei können „bei, anlässlich, wenn" bedeuten, aber mit unterschiedlichem Formalitätsgrad und Nuancen. <strong>～時に</strong> ist neutral und alltäglich: „wenn, als". <strong>～にあたって</strong> betont den <em>Beginn</em> oder <em>Start</em> einer wichtigen Unternehmung und beinhaltet oft Entschlossenheit. <strong>～に際して</strong> betont den <em>besonderen Anlass</em> und ist am formellsten. In vielen Fällen sind にあたって und に際して austauschbar.',
          examples: [
            { jp: '出発する時に、忘れ物がないか確認した。', romaji: 'Shuppatsu suru toki ni, wasuremono ga nai ka kakunin shita.', de: 'Als ich aufbrach, überprüfte ich, ob ich nichts vergessen hatte. (Neutral)' },
            { jp: '新年度を迎えるにあたって、新しい目標を立てた。', romaji: 'Shin nendo o mukaeru ni atatte, atarashii mokuhyō o tateta.', de: 'Zum Beginn des neuen Jahres setzte ich mir neue Ziele. (Beginn, Entschlossenheit)' },
            { jp: '式典の開催に際して、多くの方にご協力いただいた。', romaji: 'Shikiten no kaisai ni saishite, ōku no kata ni go-kyōryoku itadaita.', de: 'Anlässlich der Zeremonie haben wir von vielen Unterstützung erhalten. (Formeller Anlass)' }
          ],
          tip: 'Faustregel: Alltag → 時に. Neuer Anfang mit Entschlossenheit → にあたって. Formeller, besonderer Anlass → に際して.'
        }
      ]
    },

    // ===================== LEKTION 70 =====================
    {
      id: 'lesson-70',
      number: 70,
      title: '～次第で・次第だ',
      subtitle: 'Es hängt davon ab — Abhängigkeit und Sofortige Reaktion',
      level: 'N2',
      intro: 'Das Wort 次第 (しだい) ist extrem vielseitig und hat in der N2-Grammatik zwei Hauptverwendungen: ～次第で bedeutet „je nach / es hängt ab von", und ～次第 (nach Verb-Stammform) bedeutet „sobald". Beide Verwendungen sind in der Prüfung und im Alltag gleichermaßen wichtig. Diese Lektion erklärt beide Bedeutungen mit klaren Beispielen.',
      sections: [
        {
          heading: '～次第で / 次第だ — Es hängt ab von / Je nach',
          text: '～次第で drückt aus, dass das Ergebnis <strong>vollständig von einer Bedingung abhängt</strong>. Es betont die entscheidende Rolle dieser Bedingung — ändert sie sich, ändert sich alles. Die Konstruktion ist: <strong>Nomen + 次第で</strong> (adverbial) oder <strong>Nomen + 次第だ</strong> (prädikativ). Häufig wird es mit Wörtern wie 努力 (Anstrengung), やり方 (Vorgehensweise), 考え方 (Denkweise), 天気 (Wetter) kombiniert.',
          examples: [
            { jp: '成功するかどうかは、努力次第だ。', romaji: 'Seikō suru ka dō ka wa, doryoku shidai da.', de: 'Ob man Erfolg hat oder nicht, hängt von der Anstrengung ab.' },
            { jp: 'やり方次第で、結果は大きく変わる。', romaji: 'Yarikata shidai de, kekka wa ōkiku kawaru.', de: 'Je nach Vorgehensweise ändert sich das Ergebnis erheblich.' },
            { jp: '考え方次第で、困難もチャンスに変わる。', romaji: 'Kangaekata shidai de, konnan mo chansu ni kawaru.', de: 'Je nach Denkweise kann auch eine Schwierigkeit zur Chance werden.' },
          ],
          tip: '～次第で betont die vollständige Abhängigkeit: „Alles steht und fällt mit X." Es ist stärker als に応じて, das eher flexible Anpassung ausdrückt.'
        },
        {
          heading: '～次第 — Sobald / Sofort wenn',
          text: 'Nach der <strong>Verb-Stammform</strong> (ます-Stammform) bedeutet 次第 „sobald, gleich nachdem". Es drückt aus, dass man sofort nach Abschluss einer Handlung etwas tun wird. Die Konstruktion ist: <strong>Verb (ます-Stamm) + 次第</strong>. Dieser Ausdruck ist formell und wird häufig in geschäftlichen Kontexten verwendet, besonders in Versprechen und Ankündigungen.',
          examples: [
            { jp: '届き次第、ご連絡いたします。', romaji: 'Todoki shidai, go-renraku itashimasu.', de: 'Sobald es eintrifft, werden wir Sie benachrichtigen.' },
            { jp: '決まり次第、メールでお知らせします。', romaji: 'Kimari shidai, mēru de oshirase shimasu.', de: 'Sobald es entschieden ist, informieren wir Sie per E-Mail.' },
            { jp: '準備ができ次第、出発しましょう。', romaji: 'Junbi ga deki shidai, shuppatsu shimashō.', de: 'Sobald die Vorbereitungen fertig sind, brechen wir auf.' },
          ],
          tip: 'Verb-Stamm + 次第 ist sehr praktisch im Geschäftsjapanisch. Es drückt Bereitschaft und Schnelligkeit aus — „Ich warte nur noch auf X und handle dann sofort."'
        }
      ]
    },

    // ===================== LEKTION 71 =====================
    {
      id: 'lesson-71',
      number: 71,
      title: '～たところ',
      subtitle: 'Als ich es versuchte — Überraschende Ergebnisse',
      level: 'N2',
      intro: 'Der Ausdruck ～たところ hat je nach Kontext verschiedene Bedeutungen, aber die wichtigste N2-Bedeutung ist: „als ich X tat, stellte sich heraus, dass..." Es beschreibt eine Handlung und deren (oft überraschendes) Ergebnis. Es drückt aus, dass man etwas versucht oder getan hat und dabei ein Ergebnis festgestellt hat, das man nicht unbedingt erwartet hatte.',
      sections: [
        {
          heading: '～たところ — Als ich... tat, (stellte sich heraus, dass...)',
          text: 'Verb (た-Form) + ところ drückt aus, dass man eine Handlung durchgeführt hat und dabei ein <strong>Ergebnis oder eine Entdeckung</strong> gemacht hat. Es impliziert oft, dass das Ergebnis <strong>unerwartet oder bemerkenswert</strong> war. Die Konstruktion ist: <strong>Verb (た-Form) + ところ + Ergebnis</strong>. Der zweite Satzteil beschreibt das Ergebnis — was passiert ist oder was man herausgefunden hat.',
          examples: [
            { jp: '先生に聞いたところ、テストは来週だそうだ。', romaji: 'Sensei ni kiita tokoro, tesuto wa raishū da sō da.', de: 'Als ich den Lehrer fragte, sagte er, die Prüfung sei nächste Woche.' },
            { jp: '薬を飲んだところ、すぐに熱が下がった。', romaji: 'Kusuri o nonda tokoro, sugu ni netsu ga sagatta.', de: 'Als ich die Medizin nahm, sank das Fieber sofort.' },
            { jp: '調べたところ、その情報は間違いだった。', romaji: 'Shirabeta tokoro, sono jōhō wa machigai datta.', de: 'Als ich es überprüfte, stellte sich heraus, dass die Information falsch war.' },
          ],
          tip: '～たところ ≠ ～た時に! ～た時に ist neutral (als ich...). ～たところ impliziert ein Ergebnis, das man durch die Handlung herausgefunden oder erfahren hat — oft mit einem Moment der Überraschung.'
        },
        {
          heading: 'Weitere Verwendungen von ところ',
          text: 'ところ (Stelle, Punkt) wird in vielen Grammatikausdrücken verwendet. <strong>Verb (辞書形) + ところだ</strong> = „ich bin gerade dabei / kurz davor". <strong>Verb (ている) + ところだ</strong> = „ich bin gerade mitten drin". <strong>Verb (た) + ところだ</strong> = „ich habe es gerade eben getan". Diese beschreiben den <em>Zeitpunkt</em> einer Handlung und sind von der Hauptbedeutung dieser Lektion zu unterscheiden.',
          examples: [
            { jp: '今から出かけるところです。', romaji: 'Ima kara dekakeru tokoro desu.', de: 'Ich bin gerade dabei, loszugehen. (Kurz davor)' },
            { jp: '今、ご飯を食べているところです。', romaji: 'Ima, gohan o tabete iru tokoro desu.', de: 'Ich bin gerade beim Essen. (Mitten drin)' },
            { jp: 'たった今、帰ってきたところです。', romaji: 'Tatta ima, kaette kita tokoro desu.', de: 'Ich bin gerade eben nach Hause gekommen. (Gerade erst)' }
          ],
          tip: 'Unterscheide: ～たところ (Ergebnis/Entdeckung) vs. ～たところだ (gerade eben erst). Der Schlüssel liegt im Satzmuster: ～たところ + neuer Fakt = Ergebnis. ～たところだ am Satzende = zeitlicher Punkt.'
        }
      ]
    },

    // ===================== LEKTION 72 =====================
    {
      id: 'lesson-72',
      number: 72,
      title: '～ものの・とはいえ',
      subtitle: 'Zwar... aber — Einschränkungen und Widersprüche',
      level: 'N2',
      intro: 'Diese Lektion behandelt zwei konzessive Ausdrücke, die beide „obwohl" oder „zwar... aber" bedeuten. ～ものの räumt etwas ein und fügt dann eine einschränkende oder widersprüchliche Realität hinzu. ～とはいえ geht noch einen Schritt weiter und sagt: „Auch wenn man das so sagt/behauptet, ist die Realität doch anders." Beide sind typische N2-Grammatikpunkte und erscheinen häufig in argumentativen Texten.',
      sections: [
        {
          heading: '～ものの — Zwar... aber / Obwohl... dennoch',
          text: '～ものの drückt aus, dass etwas zwar wahr ist, das Ergebnis oder die Realität aber <strong>anders als erwartet</strong> ausfällt. Es räumt den ersten Sachverhalt ein, schränkt ihn aber im zweiten Teil ein. Die Konstruktion ist: <strong>Verb (普通形) + ものの</strong>, <strong>い-Adj + ものの</strong>, <strong>な-Adj + な/である + ものの</strong>, <strong>Nomen + である + ものの</strong>. Der zweite Satzteil enthält eine negative Überraschung, ein Problem oder eine Einschränkung.',
          examples: [
            { jp: '日本語を3年勉強したものの、まだ上手に話せない。', romaji: 'Nihongo o sannen benkyō shita mono no, mada jōzu ni hanasenai.', de: 'Obwohl ich drei Jahre Japanisch gelernt habe, kann ich es immer noch nicht gut sprechen.' },
            { jp: '新しいパソコンを買ったものの、使い方がわからない。', romaji: 'Atarashii pasokon o katta mono no, tsukaikata ga wakaranai.', de: 'Ich habe zwar einen neuen Computer gekauft, weiß aber nicht, wie man ihn benutzt.' },
            { jp: '資格は取ったものの、就職先が見つからない。', romaji: 'Shikaku wa totta mono no, shūshokusaki ga mitsukaranai.', de: 'Zwar habe ich die Qualifikation erworben, aber ich finde keine Arbeitsstelle.' },
          ],
          tip: '～ものの drückt oft Frustration oder Enttäuschung aus: „Ich habe mir so Mühe gegeben, aber trotzdem..." Es ist formeller als ～けど und wird häufig in Schrifttexten verwendet.'
        },
        {
          heading: '～とはいえ — Auch wenn man sagt, dass... / Trotzdem',
          text: '～とはいえ setzt sich zusammen aus と (Zitat), は (Thema), いえ (sagen; eine klassische Form von 言う). Wörtlich: „Auch wenn man (das) sagt..." Es räumt eine allgemeine Aussage, Annahme oder Behauptung ein, stellt aber fest, dass die <strong>Realität nicht so einfach ist</strong>. Die Konstruktion ist: <strong>Satz (普通形) + とはいえ</strong> oder <strong>Nomen + とはいえ</strong>.',
          examples: [
            { jp: '春とはいえ、まだ寒い日が続いている。', romaji: 'Haru to wa ie, mada samui hi ga tsuzuite iru.', de: 'Auch wenn es Frühling ist, dauern die kalten Tage noch an.' },
            { jp: '子供とはいえ、礼儀は守るべきだ。', romaji: 'Kodomo to wa ie, reigi wa mamoru beki da.', de: 'Auch wenn es ein Kind ist, sollte es Anstand wahren.' },
            { jp: '安全だとはいえ、油断は禁物だ。', romaji: 'Anzen da to wa ie, yudan wa kinmotsu da.', de: 'Auch wenn es sicher ist, ist Unachtsamkeit verboten.' },
          ],
          tip: '～とはいえ ist eleganter und analytischer als ～ものの. Es wird oft verwendet, um eine verbreitete Meinung einzuräumen und dann eine differenziertere Sichtweise hinzuzufügen.'
        }
      ]
    },

    // ===================== LEKTION 73 =====================
    {
      id: 'lesson-73',
      number: 73,
      title: '～わけにはいかない',
      subtitle: 'Das geht einfach nicht — Moralische Pflicht und soziale Normen',
      level: 'N2',
      intro: 'Der Ausdruck ～わけにはいかない bedeutet „ich kann nicht einfach..." oder „es geht nicht, dass..." und drückt aus, dass etwas aus moralischen, sozialen oder situativen Gründen nicht getan werden kann — auch wenn man es vielleicht möchte oder könnte. Es geht nicht um physische Unfähigkeit, sondern um Pflichtgefühl, soziale Normen oder die Umstände. Ein unverzichtbarer N2-Ausdruck.',
      sections: [
        {
          heading: '～わけにはいかない — Ich kann nicht einfach...',
          text: 'わけ bedeutet „Grund, Sinn" und ～わけにはいかない bedeutet wörtlich „es gibt keinen Grund, warum ich das tun könnte" — also: die Umstände erlauben es nicht. Es drückt aus, dass eine Handlung aus <strong>moralischen, sozialen oder situativen Gründen</strong> nicht vertretbar ist. Die Konstruktion ist: <strong>Verb (辞書形) + わけにはいかない</strong>. Es wird oft für Dinge verwendet, die man gerne tun würde, aber aus Verantwortungsgefühl nicht kann.',
          examples: [
            { jp: '具合が悪くても、今日は休むわけにはいかない。', romaji: 'Guai ga warukutemo, kyō wa yasumu wake ni wa ikanai.', de: 'Auch wenn es mir schlecht geht, kann ich heute nicht einfach fehlen.' },
            { jp: '秘密を聞いたので、他の人に話すわけにはいかない。', romaji: 'Himitsu o kiita node, hoka no hito ni hanasu wake ni wa ikanai.', de: 'Da ich das Geheimnis erfahren habe, kann ich es nicht einfach anderen erzählen.' },
            { jp: 'みんなが頑張っているのに、一人だけ帰るわけにはいかない。', romaji: 'Minna ga ganbatte iru no ni, hitori dake kaeru wake ni wa ikanai.', de: 'Wenn alle sich anstrengen, kann ich nicht als Einziger nach Hause gehen.' },
          ],
          tip: '～わけにはいかない ≠ ～できない! できない = physische/technische Unfähigkeit. わけにはいかない = soziale/moralische Unmöglichkeit. „Ich könnte schon, aber ich darf/sollte nicht."'
        },
        {
          heading: '～ないわけにはいかない — Ich muss... (doppelte Verneinung)',
          text: 'Die doppelt verneinte Form ～ないわけにはいかない bedeutet „ich <strong>muss</strong> etwas tun" — die Umstände lassen mir keine andere Wahl. Wörtlich: „Es geht nicht, es nicht zu tun." Die Konstruktion ist: <strong>Verb (ない-Form) + わけにはいかない</strong>. Es klingt stärker als ～なければならない, weil es die situative Notwendigkeit betont.',
          examples: [
            { jp: '招待されたので、行かないわけにはいかない。', romaji: 'Shōtai sareta node, ikanai wake ni wa ikanai.', de: 'Da ich eingeladen wurde, muss ich hingehen.' },
            { jp: '上司に頼まれたので、断らないわけにはいかない... いや、断れない。', romaji: 'Jōshi ni tanomareta node, kotowaranai wake ni wa ikanai... iya, kotowarenai.', de: 'Da der Chef mich gebeten hat, kann ich nicht nicht ablehnen... nein, ich kann nicht ablehnen.' },
            { jp: '子供の将来のために、働かないわけにはいかない。', romaji: 'Kodomo no shōrai no tame ni, hatarakanai wake ni wa ikanai.', de: 'Um der Zukunft meines Kindes willen muss ich arbeiten.' }
          ],
          tip: 'Die doppelte Verneinung klingt im Deutschen etwas umständlich, ist aber im Japanischen völlig natürlich. Sie drückt eine stärkere Pflicht aus als einfaches ～なければならない.'
        }
      ]
    },

    // ===================== LEKTION 74 =====================
    {
      id: 'lesson-74',
      number: 74,
      title: '～ざるを得ない',
      subtitle: 'Es bleibt mir nichts anderes übrig — Unvermeidlichkeit',
      level: 'N2',
      intro: 'Der Ausdruck ～ざるを得ない (ざるをえない) bedeutet „ich kann nicht umhin, zu..." oder „mir bleibt nichts anderes übrig, als..." und drückt aus, dass man etwas tun muss, auch wenn man es eigentlich nicht möchte. Es ist eine formelle Art zu sagen: „Die Umstände zwingen mich dazu." Dieser Ausdruck verwendet die klassische Verneinungsform ～ざる und klingt sehr gewählt.',
      sections: [
        {
          heading: '～ざるを得ない — Es bleibt nichts anderes übrig als...',
          text: '～ざる ist die klassische japanische Verneinungsform (wie ～ない, aber aus dem Altjapanischen). 得ない (えない) bedeutet „nicht können". Zusammen: „Man kann es nicht nicht tun" = „Man muss es tun." Die Konstruktion ist: <strong>Verb (ない-Stamm) + ざるを得ない</strong>. Ausnahme: する → <strong>せざるを得ない</strong> (nicht しざる!). Es drückt eine <strong>widerwillige Notwendigkeit</strong> aus — man würde lieber nicht, aber die Umstände lassen keine Wahl.',
          examples: [
            { jp: '証拠がそろっている以上、認めざるを得ない。', romaji: 'Shōko ga sorotte iru ijō, mitomezaru o enai.', de: 'Angesichts der vorliegenden Beweise bleibt nichts anderes übrig, als es anzuerkennen.' },
            { jp: '予算の関係で、計画を変更せざるを得なかった。', romaji: 'Yosan no kankei de, keikaku o henkō sezaru o enakatta.', de: 'Aus Budgetgründen blieb uns nichts anderes übrig, als den Plan zu ändern.' },
            { jp: '体調が悪く、参加を断念せざるを得ない。', romaji: 'Taichō ga waruku, sanka o dannen sezaru o enai.', de: 'Da es mir gesundheitlich schlecht geht, muss ich leider auf die Teilnahme verzichten.' },
          ],
          tip: 'Achtung bei する: Die Form ist せざるを得ない, NICHT しざるを得ない. Das ist eine der häufigsten Fehlerquellen in der N2-Prüfung!'
        },
        {
          heading: 'Vergleich: ざるを得ない vs. わけにはいかない vs. しかない',
          text: 'Alle drei drücken Notwendigkeit aus, aber mit unterschiedlichen Nuancen. <strong>～ざるを得ない</strong> = „Die Umstände zwingen mich" (widerwillig, formell). <strong>～ないわけにはいかない</strong> = „Soziale/moralische Pflicht lässt es nicht anders zu." <strong>～しかない</strong> = „Es gibt keine andere Möglichkeit" (sachlich, neutral). ～ざるを得ない ist am formellsten und drückt am stärksten das Gefühl des Widerwillens aus.',
          examples: [
            { jp: '上司の命令なので、従わざるを得ない。', romaji: 'Jōshi no meirei na node, shitagawazaru o enai.', de: 'Da es ein Befehl des Chefs ist, bleibt mir nichts anderes übrig, als zu gehorchen. (Widerwillig)' },
            { jp: '招待されたので、出席しないわけにはいかない。', romaji: 'Shōtai sareta node, shusseki shinai wake ni wa ikanai.', de: 'Da ich eingeladen wurde, muss ich erscheinen. (Soziale Pflicht)' },
            { jp: '他に方法がないので、歩くしかない。', romaji: 'Hoka ni hōhō ga nai node, aruku shika nai.', de: 'Da es keine andere Möglichkeit gibt, bleibt nur Laufen. (Sachlich)' }
          ],
          tip: 'In der N2-Prüfung werden diese drei gerne als Auswahlmöglichkeiten angeboten. Achte auf den Kontext: Widerwille → ざるを得ない, soziale Pflicht → わけにはいかない, keine Alternative → しかない.'
        }
      ]
    },

    // ===================== LEKTION 75 =====================
    {
      id: 'lesson-75',
      number: 75,
      title: '～かねる・かねない',
      subtitle: 'Beim besten Willen nicht — und: Es könnte passieren',
      level: 'N2',
      intro: 'Die Ausdrücke ～かねる und ～かねない sehen ähnlich aus, haben aber völlig unterschiedliche Bedeutungen. ～かねる bedeutet „ich kann leider nicht..." (höfliche Ablehnung), während ～かねない bedeutet „es könnte durchaus passieren, dass..." (negative Möglichkeit). Beide sind wichtige N2-Punkte und werden in der Prüfung gerne verwechselt — genau deshalb ist es wichtig, sie zusammen zu lernen.',
      sections: [
        {
          heading: '～かねる — Ich kann leider nicht... (höfliche Ablehnung)',
          text: 'かねる (兼ねる) bedeutet in diesem Kontext „nicht in der Lage sein" und wird als <strong>höfliche, indirekte Ablehnung</strong> verwendet. Es drückt aus: „Ich würde gerne, aber leider kann ich nicht." Die Konstruktion ist: <strong>Verb (ます-Stamm) + かねる</strong>. Dieser Ausdruck ist im Geschäftsjapanisch äußerst verbreitet und wirkt deutlich höflicher als ein direktes ～できません.',
          examples: [
            { jp: 'その件については、お答えしかねます。', romaji: 'Sono ken ni tsuite wa, okotae shikanemasu.', de: 'Zu dieser Angelegenheit kann ich leider keine Auskunft geben.' },
            { jp: 'ご要望には応じかねます。', romaji: 'Go-yōbō ni wa ōjikanemasu.', de: 'Ihrem Wunsch kann ich leider nicht entsprechen.' },
            { jp: 'この条件では、賛成しかねます。', romaji: 'Kono jōken de wa, sansei shikanemasu.', de: 'Unter diesen Bedingungen kann ich leider nicht zustimmen.' },
          ],
          tip: '～かねます ist die Standard-Höflichkeitsform im Kundenservice und Geschäftsleben. Wo ein Deutscher „leider nicht möglich" sagt, sagt der Japaner ～かねます.'
        },
        {
          heading: '～かねない — Es könnte durchaus passieren, dass... (Warnung)',
          text: '～かねない ist die Verneinung von かねる und bedeutet wörtlich „es ist nicht so, dass es nicht passieren kann" — also: <strong>es besteht die Gefahr, dass etwas Negatives passiert</strong>. Die Konstruktion ist: <strong>Verb (ます-Stamm) + かねない</strong>. Es wird fast ausschließlich für <em>negative, unerwünschte Möglichkeiten</em> verwendet und dient als Warnung.',
          examples: [
            { jp: 'そんな無理をしたら、倒れかねないよ。', romaji: 'Sonna muri o shitara, taore kanenai yo.', de: 'Wenn du dich so überanstrengst, könntest du zusammenbrechen.' },
            { jp: 'この問題を放置すれば、大事故になりかねない。', romaji: 'Kono mondai o hōchi sureba, dai jiko ni narikanenai.', de: 'Wenn man dieses Problem ignoriert, könnte es zu einem schweren Unfall kommen.' },
            { jp: '不注意な発言は、誤解を招きかねない。', romaji: 'Fuchūi na hatsugen wa, gokai o maneki kanenai.', de: 'Unvorsichtige Äußerungen könnten zu Missverständnissen führen.' },
          ],
          tip: 'Eselsbrücke: かねる = „kann nicht" (höflich). かねない = „kann durchaus" (Warnung). Die Verneinung kehrt die Bedeutung komplett um — das ist ein typischer N2-Stolperstein!'
        }
      ]
    },

    // ===================== LEKTION 76 =====================
    {
      id: 'lesson-76',
      number: 76,
      title: '～っぽい・がち・気味',
      subtitle: 'Tendenz, Neigung, ein Hauch von...',
      level: 'N2',
      intro: 'Diese Lektion behandelt drei Suffixe, die alle eine Art Tendenz oder Neigung ausdrücken, aber mit unterschiedlichen Nuancen. ～っぽい bedeutet „-artig, -mäßig" und drückt einen Eindruck aus. ～がち bedeutet „dazu neigen, häufig" und beschreibt eine unerwünschte Tendenz. ～気味 bedeutet „ein Hauch von, leicht" und beschreibt einen leichten Zustand. Alle drei sind N2-Klassiker.',
      sections: [
        {
          heading: '～っぽい — -artig / -mäßig / Wirkt wie...',
          text: '～っぽい wird an Nomen, Verben (ます-Stamm) oder Adjektivstämme gehängt und drückt aus, dass etwas den <strong>Eindruck oder Anschein</strong> von etwas hat — auch wenn es das vielleicht gar nicht ist. Die Konstruktion ist: <strong>Nomen/Verb-Stamm/Adj-Stamm + っぽい</strong>. Es wird wie ein い-Adjektiv konjugiert (っぽくない, っぽかった). Es kann sowohl neutral als auch leicht negativ sein.',
          examples: [
            { jp: '彼は怒りっぽい性格だ。', romaji: 'Kare wa okorippoi seikaku da.', de: 'Er hat ein aufbrausendes Temperament. (Neigt zum Wütendwerden)' },
            { jp: 'この色は白っぽい。', romaji: 'Kono iro wa shiroppoi.', de: 'Diese Farbe ist weißlich. (Wirkt weiß)' },
            { jp: '最近、忘れっぽくなった。', romaji: 'Saikin, wasureppoku natta.', de: 'In letzter Zeit bin ich vergesslich geworden.' },
          ],
          tip: 'っぽい bei Farben = „-lich" (weißlich, bläulich). Bei Personen = oft negativ (kindisch, vergesslich, aufbrausend). Bei Materialien = „wirkt wie" (安っぽい = wirkt billig).'
        },
        {
          heading: '～がち — Dazu neigen / Häufig (unerwünscht)',
          text: '～がち drückt aus, dass jemand oder etwas eine <strong>unerwünschte Tendenz</strong> hat — etwas passiert häufiger als gewünscht. Die Konstruktion ist: <strong>Verb (ます-Stamm) + がち</strong> oder <strong>Nomen + がち</strong>. ～がち wird wie ein な-Adjektiv verwendet (がちな, がちに). Es hat fast immer eine <em>negative</em> Konnotation.',
          examples: [
            { jp: '彼は遅刻しがちだ。', romaji: 'Kare wa chikoku shigachi da.', de: 'Er neigt dazu, zu spät zu kommen.' },
            { jp: '冬は風邪を引きがちだ。', romaji: 'Fuyu wa kaze o hikigachi da.', de: 'Im Winter neigt man dazu, sich zu erkälten.' },
            { jp: '留守がちで、なかなか会えない。', romaji: 'Rusu gachi de, nakanaka aenai.', de: 'Er ist häufig nicht zu Hause, sodass man ihn schwer treffen kann.' },
          ],
          tip: '～がち beschreibt immer etwas Unerwünschtes. Man sagt nicht 「成功しがち」 (neigt zum Erfolg) — das wäre unnatürlich. Es geht immer um problematische Tendenzen.'
        },
        {
          heading: '～気味 — Ein Hauch von / Leicht / Etwas',
          text: '～気味 (ぎみ) drückt aus, dass ein Zustand <strong>leicht, ansatzweise</strong> vorhanden ist — nicht voll ausgeprägt, aber spürbar. Die Konstruktion ist: <strong>Verb (ます-Stamm) + 気味</strong> oder <strong>Nomen + 気味</strong>. ～気味 wird wie ein な-Adjektiv oder Nomen behandelt. Es wird häufig für körperliche Zustände und allgemeine Tendenzen verwendet.',
          examples: [
            { jp: '最近、太り気味だ。', romaji: 'Saikin, futorigimi da.', de: 'In letzter Zeit habe ich etwas zugenommen.' },
            { jp: '風邪気味なので、早めに寝ます。', romaji: 'Kaze gimi na node, hayame ni nemasu.', de: 'Da ich eine leichte Erkältung habe, gehe ich früh schlafen.' },
            { jp: 'このプロジェクトは遅れ気味だ。', romaji: 'Kono purojekuto wa okure gimi da.', de: 'Dieses Projekt hat etwas Verspätung.' },
          ],
          tip: 'Vergleich: っぽい = Eindruck/Anschein (wirkt wie X). がち = häufige negative Tendenz (neigt zu X). 気味 = leichter Zustand (etwas X, ein Hauch von X).'
        }
      ]
    },

    // ===================== LEKTION 77 =====================
    {
      id: 'lesson-77',
      number: 77,
      title: '～に限って・に限り',
      subtitle: 'Ausgerechnet! — Begrenzung und Ironie',
      level: 'N2',
      intro: 'Der Ausdruck ～に限って hat zwei verschiedene Verwendungen: Die erste bedeutet „nur, beschränkt auf" (formelle Einschränkung) und die zweite drückt Ironie oder Erstaunen aus: „Ausgerechnet X..." Beide Bedeutungen sind für N2 relevant und werden in unterschiedlichen Kontexten verwendet.',
      sections: [
        {
          heading: '～に限り / に限って① — Nur / Beschränkt auf',
          text: '限る (かぎる) bedeutet „begrenzen, beschränken". ～に限り/に限って in der ersten Bedeutung drückt eine <strong>formelle Einschränkung oder Begrenzung</strong> aus. Die Konstruktion ist: <strong>Nomen + に限り/に限って</strong>. Diese Verwendung ist typisch für Regeln, Angebote, Ankündigungen und offizielle Mitteilungen.',
          examples: [
            { jp: '本日に限り、全品20%オフです。', romaji: 'Honjitsu ni kagiri, zenpin nijū pāsento ofu desu.', de: 'Nur heute: 20% Rabatt auf alle Artikel.' },
            { jp: '会員に限り、特別な割引があります。', romaji: 'Kaiin ni kagiri, tokubetsu na waribiki ga arimasu.', de: 'Nur für Mitglieder gibt es einen besonderen Rabatt.' },
            { jp: '一人一回に限って、応募できます。', romaji: 'Hitori ikkai ni kagitte, ōbo dekimasu.', de: 'Man kann sich nur einmal pro Person bewerben.' },
          ],
          tip: '～に限り ist formeller als ～だけ und wird besonders in Werbeaktionen, Regelwerken und offiziellen Ankündigungen verwendet.'
        },
        {
          heading: '～に限って② — Ausgerechnet... (Ironie)',
          text: 'In der zweiten Bedeutung drückt ～に限って <strong>Ironie, Überraschung oder Ärger</strong> aus: „Ausgerechnet in dieser Situation..." oder „Gerade wenn man es nicht braucht..." Es beschreibt Situationen, in denen Murphy\'s Law zuschlägt — gerade das, was nicht passieren sollte, passiert. Die Konstruktion ist: <strong>Nomen + に限って</strong>.',
          examples: [
            { jp: '傘を持っていない日に限って、雨が降る。', romaji: 'Kasa o motte inai hi ni kagitte, ame ga furu.', de: 'Ausgerechnet an dem Tag, an dem ich keinen Schirm dabeihabe, regnet es.' },
            { jp: '急いでいる時に限って、電車が遅れる。', romaji: 'Isoide iru toki ni kagitte, densha ga okureru.', de: 'Ausgerechnet wenn man es eilig hat, kommt der Zug zu spät.' },
            { jp: 'うちの子に限って、そんなことはしない。', romaji: 'Uchi no ko ni kagitte, sonna koto wa shinai.', de: 'Ausgerechnet mein Kind würde so etwas nie tun. (Typische Elternaussage)' },
          ],
          tip: 'Die ironische Bedeutung von ～に限って beschreibt das Gefühl: „Es passiert immer genau dann, wenn es am schlimmsten ist!" Achte in der Prüfung auf den Kontext, um die zwei Bedeutungen zu unterscheiden.'
        }
      ]
    },

    // ===================== LEKTION 78 =====================
    {
      id: 'lesson-78',
      number: 78,
      title: '～向け・向き',
      subtitle: 'Für wen? Für was? — Zielgruppe und Eignung',
      level: 'N2',
      intro: 'Die Ausdrücke ～向け (むけ) und ～向き (むき) beschreiben beide, für wen oder was etwas gedacht oder geeignet ist, haben aber unterschiedliche Nuancen. ～向け bedeutet „speziell für... konzipiert/gerichtet" (bewusste Zielgruppe), während ～向き bedeutet „geeignet für / passend für" (natürliche Eignung). Beide sind im Alltag und in der N2-Prüfung wichtig.',
      sections: [
        {
          heading: '～向け — Speziell für... / Gerichtet an...',
          text: '向ける (むける) bedeutet „richten auf, ausrichten". ～向け drückt aus, dass etwas <strong>bewusst für eine bestimmte Zielgruppe konzipiert</strong> wurde. Es ist eine aktive Entscheidung des Herstellers, Autors oder Anbieters. Die Konstruktion ist: <strong>Nomen + 向け(の)</strong>. Typische Kontexte sind: Produkte, Bücher, Kurse, Sendungen, Webseiten.',
          examples: [
            { jp: 'この教科書は初心者向けです。', romaji: 'Kono kyōkasho wa shoshinsha muke desu.', de: 'Dieses Lehrbuch ist für Anfänger konzipiert.' },
            { jp: '子供向けのアニメが人気だ。', romaji: 'Kodomo muke no anime ga ninki da.', de: 'Anime für Kinder ist beliebt.' },
            { jp: '外国人向けの日本語コースに申し込んだ。', romaji: 'Gaikokujin muke no Nihongo kōsu ni mōshikonda.', de: 'Ich habe mich für einen Japanischkurs für Ausländer angemeldet.' },
          ],
          tip: '～向け impliziert immer eine bewusste Entscheidung: Jemand hat dieses Produkt/Angebot gezielt für diese Zielgruppe gemacht.'
        },
        {
          heading: '～向き — Geeignet für / Passend für',
          text: '向く (むく) bedeutet „gerichtet sein, passen". ～向き drückt aus, dass etwas <strong>von Natur aus für jemanden oder etwas geeignet</strong> ist — nicht unbedingt bewusst so konzipiert, sondern einfach passend. Die Konstruktion ist: <strong>Nomen + 向き(の)</strong>. Es beschreibt eine natürliche Eignung oder Passung.',
          examples: [
            { jp: 'この仕事は几帳面な人向きだ。', romaji: 'Kono shigoto wa kichōmen na hito muki da.', de: 'Diese Arbeit ist für sorgfältige Menschen geeignet.' },
            { jp: 'この辛い料理は子供向きではない。', romaji: 'Kono karai ryōri wa kodomo muki de wa nai.', de: 'Dieses scharfe Essen ist nicht für Kinder geeignet.' },
            { jp: '南向きの部屋は明るくて暖かい。', romaji: 'Minami muki no heya wa akarukute atatakai.', de: 'Ein nach Süden ausgerichtetes Zimmer ist hell und warm.' },
          ],
          tip: 'Unterschied: 子供向けの本 = ein Buch, das speziell für Kinder geschrieben wurde. 子供向きの本 = ein Buch, das zufällig auch für Kinder passend ist. 向け = gezielt konzipiert. 向き = natürlich passend.'
        }
      ]
    },

    // ===================== LEKTION 79 =====================
    {
      id: 'lesson-79',
      number: 79,
      title: '～末に・あげく',
      subtitle: 'Nach langem Ringen — Ergebnisse nach Anstrengung',
      level: 'N2',
      intro: 'Diese Lektion behandelt zwei Ausdrücke, die beide „nach langem..." oder „als Ergebnis von..." bedeuten, aber mit unterschiedlichen Nuancen. ～末に beschreibt ein Ergebnis nach langer Überlegung oder Anstrengung (neutral bis positiv). ～あげく beschreibt ein Ergebnis nach langer Mühe, das enttäuschend oder negativ ist. Der Unterschied in der Konnotation ist entscheidend für die N2-Prüfung.',
      sections: [
        {
          heading: '～末に / 末の — Am Ende von / Nach langem...',
          text: '末 (すえ) bedeutet „Ende, Schluss". ～末に drückt aus, dass nach einer <strong>langen Phase der Anstrengung, Überlegung oder des Ringens</strong> ein Ergebnis eintritt. Es ist <strong>neutral bis positiv</strong> — das Ergebnis kann gut oder schlecht sein, aber die Anstrengung wird respektiert. Die Konstruktion ist: <strong>Verb (た-Form) + 末に</strong> oder <strong>Nomen + の末に</strong>.',
          examples: [
            { jp: '長い話し合いの末に、ようやく合意に達した。', romaji: 'Nagai hanashiai no sue ni, yōyaku gōi ni tasshita.', de: 'Nach langen Gesprächen wurde endlich eine Einigung erzielt.' },
            { jp: '悩んだ末に、転職することに決めた。', romaji: 'Nayanda sue ni, tenshoku suru koto ni kimeta.', de: 'Nach langem Überlegen habe ich mich entschieden, den Job zu wechseln.' },
            { jp: '試行錯誤の末、ようやく解決策を見つけた。', romaji: 'Shikō sakugo no sue, yōyaku kaiketsusaku o mitsuketa.', de: 'Nach vielem Ausprobieren fand ich endlich eine Lösung.' },
          ],
          tip: '～末に wird oft mit Wörtern wie ようやく (endlich) und ついに (schließlich) kombiniert, die das Gefühl der Erleichterung nach langer Anstrengung verstärken.'
        },
        {
          heading: '～あげく(に) — Nach all dem... und dann (negativ)',
          text: 'あげく (挙げ句) bedeutet wörtlich „das letzte Ergebnis" und drückt aus, dass nach einer <strong>langen, mühsamen Phase</strong> ein <strong>enttäuschendes oder negatives Ergebnis</strong> eintritt. Die Nuance ist: „Man hat sich so angestrengt, und am Ende ist es trotzdem schiefgegangen." Die Konstruktion ist: <strong>Verb (た-Form) + あげく(に)</strong> oder <strong>Nomen + の + あげく(に)</strong>.',
          examples: [
            { jp: '散々迷ったあげく、何も買わなかった。', romaji: 'Sanzan mayotta ageku, nani mo kawanakatta.', de: 'Nach endlosem Hin und Her habe ich am Ende nichts gekauft.' },
            { jp: '長時間議論したあげく、結論が出なかった。', romaji: 'Chōjikan giron shita ageku, ketsuron ga denakatta.', de: 'Nach stundenlanger Diskussion kam kein Ergebnis heraus.' },
            { jp: '口論のあげく、二人は別れてしまった。', romaji: 'Kōron no ageku, futari wa wakarete shimatta.', de: 'Nach ständigem Streit haben sich die beiden schließlich getrennt.' },
          ],
          tip: 'Merke: ～末に = Ergebnis nach Anstrengung (neutral/positiv möglich). ～あげく = Ergebnis nach Anstrengung (fast immer negativ/enttäuschend). In der Prüfung achte auf die Stimmung des Satzes!'
        }
      ]
    },

    // ===================== LEKTION 80 =====================
    {
      id: 'lesson-80',
      number: 80,
      title: '～にしたがって',
      subtitle: 'Dem Fluss folgend — Parallele Veränderung und Gehorsam',
      level: 'N2',
      intro: 'Der Ausdruck ～にしたがって (に従って) hat zwei Hauptbedeutungen: „je mehr... desto..." (parallele Veränderung, ähnlich wie ～につれて) und „gemäß / entsprechend" (einer Regel oder Anweisung folgend). Beide Bedeutungen leiten sich vom Verb 従う (したがう, „folgen, gehorchen") ab und sind für die N2-Prüfung relevant.',
      sections: [
        {
          heading: '～にしたがって① — Je mehr... desto... (parallele Veränderung)',
          text: 'In der ersten Bedeutung beschreibt ～にしたがって eine <strong>parallele, graduelle Veränderung</strong>: Wenn sich X verändert, verändert sich Y proportional dazu. Die Konstruktion ist: <strong>Verb (辞書形) + にしたがって</strong>. Diese Bedeutung ist sehr ähnlich zu ～につれて und ～に伴って, aber にしたがって betont stärker das „Folgen" — Y folgt der Veränderung von X wie ein natürlicher Verlauf.',
          examples: [
            { jp: '高度が上がるにしたがって、気温が下がる。', romaji: 'Kōdo ga agaru ni shitagatte, kion ga sagaru.', de: 'Je höher die Höhe steigt, desto mehr sinkt die Temperatur.' },
            { jp: '都市化が進むにしたがって、緑地が減少している。', romaji: 'Toshika ga susumu ni shitagatte, ryokuchi ga genshō shite iru.', de: 'Je weiter die Urbanisierung voranschreitet, desto mehr nehmen die Grünflächen ab.' },
            { jp: '日本語が上手になるにしたがって、日本の文化も深く理解できるようになった。', romaji: 'Nihongo ga jōzu ni naru ni shitagatte, Nihon no bunka mo fukaku rikai dekiru yō ni natta.', de: 'Je besser mein Japanisch wurde, desto tiefer konnte ich auch die japanische Kultur verstehen.' },
          ],
          tip: 'にしたがって, につれて und に伴って überschneiden sich in der Bedeutung „je mehr... desto..." Bei graduellen Veränderungen sind alle drei oft austauschbar.'
        },
        {
          heading: '～にしたがって② / に従い — Gemäß / Entsprechend (Anweisung)',
          text: 'In der zweiten Bedeutung drückt ～にしたがって aus, dass man einer <strong>Regel, Anweisung, Vorschrift oder Person folgt</strong>. Es bedeutet „gemäß, entsprechend, nach". Die Konstruktion ist: <strong>Nomen + にしたがって/に従い</strong>. Die formellere Variante ～に従い wird in offiziellen Texten bevorzugt.',
          examples: [
            { jp: '医者の指示にしたがって、薬を飲んでください。', romaji: 'Isha no shiji ni shitagatte, kusuri o nonde kudasai.', de: 'Bitte nehmen Sie die Medizin gemäß den Anweisungen des Arztes ein.' },
            { jp: 'ルールに従い、行動してください。', romaji: 'Rūru ni shitagai, kōdō shite kudasai.', de: 'Bitte handeln Sie gemäß den Regeln.' },
            { jp: '案内表示にしたがって進んでください。', romaji: 'Annai hyōji ni shitagatte susunde kudasai.', de: 'Bitte folgen Sie den Hinweisschildern.' },
          ],
          tip: 'Die zwei Bedeutungen lassen sich leicht unterscheiden: Wenn ein Verb davor steht (変わる, 進む) → parallele Veränderung. Wenn ein Nomen davor steht (指示, ルール, 命令) → Anweisung/Regel folgen.'
        }
      ]
    },

    // ===================== LEKTION 81 =====================
    {
      id: 'lesson-81',
      number: 81,
      title: '質問のことば',
      subtitle: 'Fragewörter — 何・誰・どこ・いつ・どう・なぜ',
      level: 'N5',
      intro: 'Fragen stellen ist der schnellste Weg, eine Sprache zu lernen — und im Japanischen sind Fragewörter erfreulich unkompliziert. Anders als im Deutschen musst du keine Satzstellung umdrehen: Das Fragewort rutscht einfach an die Stelle der gesuchten Information, und am Satzende kommt か. In dieser Lektion lernst du die wichtigsten Fragewörter kennen und siehst, wie flexibel sie einsetzbar sind. Trau dich ruhig, viel zu fragen — Japaner freuen sich über jede Frage, die auf Japanisch kommt!',
      sections: [
        {
          heading: '何・誰・どこ・いつ — Was, Wer, Wo, Wann',
          text: 'Die vier Grundfragen decken den Großteil aller Alltagssituationen ab. <strong>何 (なに/なん)</strong> fragt nach Dingen („was?"), <strong>誰 (だれ)</strong> nach Personen („wer?"), <strong>どこ</strong> nach Orten („wo/wohin?") und <strong>いつ</strong> nach Zeitpunkten („wann?"). Beachte: 何 wird vor bestimmten Lauten zu なん (z.B. 何ですか = なんですか), vor Partikeln bleibt es oft なに (何を = なにを). Das Fragewort steht genau dort im Satz, wo normalerweise die Antwort stehen würde.',
          examples: [
            { jp: 'これは何ですか。', romaji: 'Kore wa nan desu ka.', de: 'Was ist das?' },
            { jp: '誰が来ましたか。', romaji: 'Dare ga kimashita ka.', de: 'Wer ist gekommen?' },
            { jp: 'トイレはどこですか。', romaji: 'Toire wa doko desu ka.', de: 'Wo ist die Toilette?' },
          ],
          tip: 'いつ braucht kein に, wenn es als Fragewort steht: いつ行きますか (Wann gehst du?) — aber die Antwort braucht oft に: 三時に行きます.'
        },
        {
          heading: 'どう・なぜ/どうして — Wie und Warum',
          text: '<strong>どう</strong> fragt nach der Art und Weise („wie?") oder nach einer Meinung/Bewertung. <strong>なぜ</strong> und <strong>どうして</strong> fragen beide nach dem Grund („warum?"), wobei どうして etwas weicher und gesprächiger klingt, während なぜ eher schriftlich oder formell wirkt. Im Alltag hört man oft auch なんで, das noch lockerer ist. Die Antwort auf eine Warum-Frage enthält typischerweise から (weil) am Satzende.',
          examples: [
            { jp: '日本語はどうですか。', romaji: 'Nihongo wa dō desu ka.', de: 'Wie ist Japanisch (so für dich)?' },
            { jp: 'どうして遅れましたか。', romaji: 'Dōshite okuremashita ka.', de: 'Warum hast du dich verspätet?' },
            { jp: 'なぜ日本語を勉強していますか。', romaji: 'Naze nihongo o benkyō shite imasu ka.', de: 'Warum lernst du Japanisch?' },
          ],
          tip: 'どう vs どうやって: どう fragt allgemein nach dem „Wie" (Zustand/Meinung), どうやって fragt nach der konkreten Methode (wie genau macht man das?).'
        },
        {
          heading: 'いくら・いくつ — Wie viel / Wie viele',
          text: '<strong>いくら</strong> fragt nach dem Preis („wie viel kostet es?") und ist eines der nützlichsten Wörter beim Einkaufen. <strong>いくつ</strong> fragt nach der Anzahl („wie viele?") oder nach dem Alter (bei Kindern). Beide Wörter sind unverzichtbar im Alltag. Bei spezifischeren Mengenangaben verwendet man Zählwörter: 何人 (なんにん, wie viele Personen), 何個 (なんこ, wie viele Stück), 何枚 (なんまい, wie viele flache Dinge).',
          examples: [
            { jp: 'これはいくらですか。', romaji: 'Kore wa ikura desu ka.', de: 'Wie viel kostet das?' },
            { jp: 'りんごはいくつありますか。', romaji: 'Ringo wa ikutsu arimasu ka.', de: 'Wie viele Äpfel gibt es?' },
            { jp: '何人で行きますか。', romaji: 'Nannin de ikimasu ka.', de: 'Mit wie vielen Personen geht ihr?' },
          ],
          tip: 'いくつですか kann auch „Wie alt bist du?" bedeuten — aber nur bei kleinen Kindern. Bei Erwachsenen fragt man höflicher: おいくつですか oder 何歳ですか (なんさいですか).'
        }
      ]
    },

    // ===================== LEKTION 82 =====================
    {
      id: 'lesson-82',
      number: 82,
      title: 'いる & ある',
      subtitle: '存在動詞 — Existenzverben',
      level: 'N5',
      intro: 'Wo im Deutschen ein einziges „es gibt" reicht, unterscheidet Japanisch streng zwischen Lebendigem und Nicht-Lebendigem. いる ist für alles, was sich aus eigenem Antrieb bewegen kann — Menschen, Tiere, Insekten. ある ist für alles andere — Bücher, Gebäude, Ideen, Termine. Dieses Konzept klingt zunächst ungewohnt, wird aber schnell zur zweiten Natur. Diese beiden Verben gehören zu den häufigsten Wörtern im Japanischen überhaupt, also lohnt es sich, sie gründlich zu verinnerlichen.',
      sections: [
        {
          heading: 'いる — Für Lebewesen',
          text: '<strong>いる</strong> (höflich: います) drückt die Existenz oder den Aufenthaltsort von <strong>belebten Wesen</strong> aus — Menschen, Tiere, Fische, Insekten. Die Grundstruktur ist: <strong>Ort に + Lebewesen が + います</strong> (an Ort X gibt es Y) oder <strong>Lebewesen は + Ort に + います</strong> (Y ist an Ort X). Die Verneinung ist いません, die Vergangenheit いました.',
          examples: [
            { jp: '庭に猫がいます。', romaji: 'Niwa ni neko ga imasu.', de: 'Im Garten ist eine Katze.' },
            { jp: '田中さんは教室にいます。', romaji: 'Tanaka-san wa kyōshitsu ni imasu.', de: 'Tanaka ist im Klassenzimmer.' },
            { jp: '兄弟はいますか。', romaji: 'Kyōdai wa imasu ka.', de: 'Hast du Geschwister? (Wörtlich: Gibt es Geschwister?)' },
          ],
          tip: 'Auch Roboter und Geister: Figuren, denen man eine Art Eigenleben zuschreibt, nutzen oft いる — z.B. ロボットがいる. Im Zweifelsfall: Kann es sich von selbst bewegen? → いる.'
        },
        {
          heading: 'ある — Für Gegenstände und Abstraktes',
          text: '<strong>ある</strong> (höflich: あります) ist für <strong>unbelebte Dinge</strong> — Gegenstände, Gebäude, Pflanzen, abstrakte Konzepte und auch Termine oder Ereignisse. Die Struktur ist identisch zu いる, nur das Verb wechselt: <strong>Ort に + Ding が + あります</strong>. Die Verneinung ist ありません, die Vergangenheit ありました. Wichtig: Auch Pflanzen nutzen ある, obwohl sie „leben" — sie bewegen sich nicht eigenständig.',
          examples: [
            { jp: '机の上に本があります。', romaji: 'Tsukue no ue ni hon ga arimasu.', de: 'Auf dem Tisch liegt ein Buch.' },
            { jp: 'コンビニはあそこにあります。', romaji: 'Konbini wa asoko ni arimasu.', de: 'Der Konbini ist dort drüben.' },
            { jp: '明日テストがあります。', romaji: 'Ashita tesuto ga arimasu.', de: 'Morgen gibt es einen Test.' },
          ],
          tip: 'ある wird auch für Ereignisse benutzt: パーティーがある (es gibt eine Party), 会議がある (es gibt ein Meeting). Obwohl Menschen dabei sind, ist das Ereignis selbst unbelebt.'
        },
        {
          heading: 'Verneinung und häufige Muster',
          text: 'Die Verneinung funktioniert bei beiden Verben regelmäßig: いません / ありません (höflich) bzw. いない / ない (casual). Ein besonders nützliches Muster ist die Frage <strong>〜はありますか</strong> (haben Sie...?), die man beim Einkaufen ständig braucht. Auch die Kombination mit も (auch/sogar) ist wichtig: 何もない (es gibt nichts), 誰もいない (es ist niemand da).',
          examples: [
            { jp: '冷蔵庫に何もありません。', romaji: 'Reizōko ni nani mo arimasen.', de: 'Im Kühlschrank ist nichts.' },
            { jp: '部屋に誰もいません。', romaji: 'Heya ni dare mo imasen.', de: 'Im Zimmer ist niemand.' },
            { jp: 'すみません、Sサイズはありますか。', romaji: 'Sumimasen, esu-saizu wa arimasu ka.', de: 'Entschuldigung, haben Sie Größe S?' },
          ],
          tip: 'Merkhilfe: Fragewort + も + Verneinung = totale Verneinung. 何も (nichts), 誰も (niemand), どこにも (nirgendwo). Das funktioniert mit allen Fragewörtern!'
        }
      ]
    },

    // ===================== LEKTION 83 =====================
    {
      id: 'lesson-83',
      number: 83,
      title: '数え方の基本',
      subtitle: 'Zählwörter — つ・人・個・枚・本・杯',
      level: 'N5',
      intro: 'Japanisch zählt nicht einfach „eins, zwei, drei" — man braucht fast immer ein Zählwort (助数詞, じょすうし), das zur Form oder Art des gezählten Objekts passt. Flache Dinge werden anders gezählt als runde, lange anders als kleine. Das klingt zunächst überwältigend, aber keine Panik: Mit dem universellen つ-Zähler und einer Handvoll weiterer Zählwörter kommst du im Alltag bestens zurecht. Japaner verwenden selbst oft den つ-Zähler, wenn sie gerade nicht wissen, welches spezielle Zählwort passt.',
      sections: [
        {
          heading: 'Der つ-Zähler — Dein Rettungsring',
          text: 'Der <strong>つ-Zähler</strong> (ひとつ, ふたつ, みっつ...) verwendet die alt-japanischen Zahlen und funktioniert als <strong>universeller Zähler</strong> für fast alles — besonders wenn man das spezifische Zählwort nicht kennt. Er geht von ひとつ (1) bis とお (10); darüber hinaus wechselt man auf spezifische Zähler oder nutzt einfach die sino-japanischen Zahlen. Die Formen klingen anfangs ungewohnt, weil sie komplett anders als いち, に, さん sind.',
          examples: [
            { jp: 'りんごをみっつください。', romaji: 'Ringo o mittsu kudasai.', de: 'Drei Äpfel, bitte.' },
            { jp: 'ひとつだけ質問があります。', romaji: 'Hitotsu dake shitsumon ga arimasu.', de: 'Ich habe nur eine Frage.' },
            { jp: 'ケーキをふたつ買いました。', romaji: 'Kēki o futatsu kaimashita.', de: 'Ich habe zwei Kuchen gekauft.' },
          ],
          tip: 'Die Reihe auswendig lernen: ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお. Ab 11 gibt es keine つ-Form mehr — dann nimmt man spezifische Zähler.'
        },
        {
          heading: '人・個・枚 — Personen, Stücke, flache Dinge',
          text: '<strong>人 (にん/り)</strong> zählt Personen — aber Vorsicht: 一人 (ひとり) und 二人 (ふたり) sind unregelmäßig, ab drei wird es regelmäßig (三人 = さんにん). <strong>個 (こ)</strong> zählt kleine, kompakte, runde Dinge wie Eier, Äpfel, Bonbons. <strong>枚 (まい)</strong> zählt flache, dünne Dinge wie Papier, Teller, T-Shirts, Tickets, Pizzen. Diese drei Zähler decken zusammen mit つ schon einen Großteil des Alltags ab.',
          examples: [
            { jp: '三人で食べに行きました。', romaji: 'Sannin de tabe ni ikimashita.', de: 'Wir sind zu dritt essen gegangen.' },
            { jp: '卵を六個買いました。', romaji: 'Tamago o rokko kaimashita.', de: 'Ich habe sechs Eier gekauft.' },
            { jp: '切符を二枚ください。', romaji: 'Kippu o nimai kudasai.', de: 'Zwei Fahrkarten, bitte.' },
          ],
          tip: 'Bei 個 gibt es Lautveränderungen: いっこ (1), ろっこ (6), はっこ (8), じゅっこ (10). Diese sogenannten „促音変化" (Lautverdoppelungen) kommen bei vielen Zählwörtern vor.'
        },
        {
          heading: '本・杯 — Lange Dinge und Getränke',
          text: '<strong>本 (ほん/ぼん/ぽん)</strong> zählt lange, dünne Dinge — Stifte, Flaschen, Bäume, Regenschirme, Filme, Telefonanrufe und sogar Zuglinien. Die Aussprache wechselt: いっぽん, にほん, さんぼん, よんほん... <strong>杯 (はい/ばい/ぱい)</strong> zählt Gefäße mit Inhalt — Tassen, Gläser, Schüsseln. Auch hier wechselt die Aussprache: いっぱい, にはい, さんばい. Um nach der Anzahl zu fragen, setzt man 何 (なん) vor das Zählwort: 何本 (なんぼん), 何杯 (なんばい), 何人 (なんにん).',
          examples: [
            { jp: 'ペンを三本持っています。', romaji: 'Pen o sanbon motte imasu.', de: 'Ich habe drei Stifte.' },
            { jp: 'コーヒーを一杯飲みました。', romaji: 'Kōhī o ippai nomimashita.', de: 'Ich habe eine Tasse Kaffee getrunken.' },
            { jp: '何人来ますか。', romaji: 'Nannin kimasu ka.', de: 'Wie viele Personen kommen?' },
          ],
          tip: 'Wenn du das passende Zählwort vergisst, nimm einfach den つ-Zähler oder die bloße Zahl — man wird dich trotzdem verstehen. Perfektion kommt mit der Zeit!'
        }
      ]
    },

    // ===================== LEKTION 84 =====================
    {
      id: 'lesson-84',
      number: 84,
      title: '時間の表現',
      subtitle: 'Zeitausdrücke — 前に・後で・時・てから・ごろ・まで・から・間',
      level: 'N5',
      intro: 'Zeit spielt in jeder Sprache eine zentrale Rolle, und Japanisch hat ein elegantes System, um zeitliche Beziehungen auszudrücken. In dieser Lektion lernst du die wichtigsten Zeitwörter und -partikel kennen — von „bevor" über „nachdem" und „erst dann" bis hin zu „während". Mit diesen Bausteinen kannst du erzählen, was du wann gemacht hast, was du als Nächstes vorhast und wie dein Tagesablauf aussieht. Die gute Nachricht: Die meisten Formen folgen klaren, logischen Mustern.',
      sections: [
        {
          heading: '前に・後で・てから — Vorher, Nachher und erst dann',
          text: '<strong>前に (まえに)</strong> bedeutet „bevor" oder „vor" und wird entweder an ein Verb in der Grundform (辞書形) oder an ein Nomen + の angehängt. <strong>後で (あとで)</strong> bedeutet „nachdem" oder „nach" und folgt auf die た-Form eines Verbs oder auf ein Nomen + の. <strong>～てから</strong> bedeutet ebenfalls „nachdem", betont aber die Reihenfolge stärker: erst A, dann B. Diese drei Muster sind unverzichtbar, um zeitliche Abfolgen zu beschreiben. Beachte: 前に kann auch räumlich „vor" bedeuten (建物の前に = vor dem Gebäude).',
          examples: [
            { jp: '寝る前に歯を磨きます。', romaji: 'Neru mae ni ha o migakimasu.', de: 'Bevor ich schlafe, putze ich mir die Zähne.' },
            { jp: '食べた後でコーヒーを飲みます。', romaji: 'Tabeta ato de kōhī o nomimasu.', de: 'Nachdem ich gegessen habe, trinke ich Kaffee.' },
            { jp: '家に帰ってから宿題をします。', romaji: 'Ie ni kaette kara shukudai o shimasu.', de: 'Erst nachdem ich nach Hause gekommen bin, mache ich Hausaufgaben.' },
            { jp: '授業の前に予習します。', romaji: 'Jugyō no mae ni yoshū shimasu.', de: 'Vor dem Unterricht bereite ich mich vor.' },
          ],
          tip: '前に nimmt die Grundform (辞書形), nicht die ます-Form: 食べる前に (richtig), 食べます前に (falsch). 後で nimmt die た-Form: 食べた後で. ～てから klingt oft stärker nach „und erst dann".'
        },
        {
          heading: '時・ごろ — Zeitpunkt und ungefähre Zeit',
          text: '<strong>時 (とき)</strong> bedeutet „als" oder „wenn" und wird an Verben, Adjektive oder Nomen + の angehängt: 子供の時 (als ich ein Kind war), 暇な時 (wenn ich frei bin), 食べる時 (wenn ich esse). <strong>ごろ</strong> bedeutet „ungefähr (um)" bei Uhrzeiten und Zeitangaben: 三時ごろ (ungefähr um drei). Verwechsle ごろ nicht mit ぐらい — ごろ ist für Zeitpunkte, ぐらい für Zeitdauern und Mengen.',
          examples: [
            { jp: '日本にいた時、毎日ラーメンを食べました。', romaji: 'Nihon ni ita toki, mainichi rāmen o tabemashita.', de: 'Als ich in Japan war, habe ich jeden Tag Ramen gegessen.' },
            { jp: '七時ごろ起きます。', romaji: 'Shichi-ji goro okimasu.', de: 'Ich stehe ungefähr um sieben auf.' },
            { jp: '暇な時、映画を見ます。', romaji: 'Hima na toki, eiga o mimasu.', de: 'Wenn ich frei bin, schaue ich Filme.' },
          ],
          tip: '時 ist extrem vielseitig — Vergangenheit vor 時 (食べた時 = als ich aß) und Gegenwart vor 時 (食べる時 = wenn ich esse/bevor ich esse). Der Tempus vor 時 beeinflusst die Bedeutung!'
        },
        {
          heading: 'から・まで・間 — Von, Bis, Während',
          text: '<strong>から</strong> markiert den Startpunkt einer Zeitspanne („ab/von/seit"), <strong>まで</strong> den Endpunkt („bis"). Zusammen bilden sie das Paar: 九時から五時まで (von 9 bis 5). <strong>間 (あいだ)</strong> bedeutet „während" oder „in der Zeitspanne" und wird oft mit に kombiniert (間に = während [eines Zeitraums], irgendwann innerhalb). Ohne に betont 間 die gesamte Dauer: 夏休みの間 (die gesamten Sommerferien über).',
          examples: [
            { jp: '月曜日から金曜日まで働きます。', romaji: 'Getsuyōbi kara kinyōbi made hatarakimasu.', de: 'Ich arbeite von Montag bis Freitag.' },
            { jp: '授業は何時までですか。', romaji: 'Jugyō wa nanji made desu ka.', de: 'Bis wann geht der Unterricht?' },
            { jp: '寝ている間に雪が降りました。', romaji: 'Nete iru aida ni yuki ga furimashita.', de: 'Während ich schlief, hat es geschneit.' },
          ],
          tip: 'から kann auch „weil" bedeuten (Grund), nicht nur „ab" (Zeit). Der Kontext macht es klar: 時間がないから (weil ich keine Zeit habe) vs 三時から (ab drei Uhr).'
        }
      ]
    },

    // ===================== LEKTION 85 =====================
    {
      id: 'lesson-85',
      number: 85,
      title: 'もう & まだ',
      subtitle: 'Schon, noch, noch nicht, nicht mehr',
      level: 'N5',
      intro: 'Zwei kleine Wörter, vier große Bedeutungen — もう und まだ gehören zu den Wörtern, die man vom ersten Tag an braucht. „Hast du schon gegessen?" „Nein, noch nicht." „Lernst du noch?" „Nein, nicht mehr." Solche Sätze sind im Alltag allgegenwärtig, und das Schöne ist: Die Logik hinter もう und まだ ist kristallklar, wenn man sie einmal als System versteht. Es geht immer um die Frage, ob ein erwarteter Zustandswechsel bereits stattgefunden hat — oder eben noch nicht.',
      sections: [
        {
          heading: 'もう + Vergangenheit — „Schon gemacht"',
          text: '<strong>もう</strong> kombiniert mit einer <strong>positiven Vergangenheitsform</strong> bedeutet „schon, bereits". Es signalisiert, dass eine erwartete Handlung abgeschlossen ist. Die Frage もう〜ましたか (Hast du schon...?) ist eine der häufigsten Alltagsfragen überhaupt. Auf die Frage もう食べましたか antwortet man entweder はい、もう食べました (Ja, schon) oder いいえ、まだです (Nein, noch nicht).',
          examples: [
            { jp: 'もう宿題をしましたか。', romaji: 'Mō shukudai o shimashita ka.', de: 'Hast du die Hausaufgaben schon gemacht?' },
            { jp: 'はい、もうしました。', romaji: 'Hai, mō shimashita.', de: 'Ja, hab ich schon.' },
            { jp: 'もう昼ごはんを食べました。', romaji: 'Mō hirugohan o tabemashita.', de: 'Ich habe schon Mittagessen gegessen.' },
          ],
          tip: 'もう kann auch „bald / gleich" bedeuten, wenn es mit Gegenwart/Zukunft kombiniert wird: もう行きます (Ich gehe jetzt gleich), もうすぐ来ます (Er kommt gleich). Hier drückt もう eine unmittelbar bevorstehende Veränderung aus.'
        },
        {
          heading: 'まだ — „Noch" und „Noch nicht"',
          text: '<strong>まだ + positive Form</strong> bedeutet „noch, immer noch" — ein Zustand dauert an, der irgendwann enden wird. <strong>まだ + negative Form</strong> (oder einfach まだです) bedeutet „noch nicht" — etwas Erwartetes ist noch nicht eingetreten. まだです ist die Standard-Kurzantwort auf もう〜ましたか-Fragen und extrem häufig im Alltag.',
          examples: [
            { jp: 'まだ雨が降っています。', romaji: 'Mada ame ga futte imasu.', de: 'Es regnet immer noch.' },
            { jp: 'まだ食べていません。', romaji: 'Mada tabete imasen.', de: 'Ich habe noch nicht gegessen.' },
            { jp: 'レポートはまだですか。', romaji: 'Repōto wa mada desu ka.', de: 'Ist der Bericht noch nicht fertig?' },
          ],
          tip: 'まだ + ている = ein Zustand dauert an (まだ寝ている = schläft noch). まだ + ていない = eine erwartete Handlung steht noch aus (まだ寝ていない = ist noch nicht eingeschlafen).'
        },
        {
          heading: 'もう + Verneinung — „Nicht mehr"',
          text: '<strong>もう + negative Form</strong> bedeutet „nicht mehr / nicht länger" — ein Zustand, der früher bestand, ist jetzt vorbei. Das ist die vierte und letzte Kombination des Systems. Zusammengefasst ergibt sich ein elegantes Viereck: もう+positiv = schon; まだ+positiv = noch/immer noch; まだ+negativ = noch nicht; もう+negativ = nicht mehr. Dieses System ist vollkommen symmetrisch und logisch.',
          examples: [
            { jp: 'もうお酒は飲みません。', romaji: 'Mō osake wa nomimasen.', de: 'Ich trinke keinen Alkohol mehr.' },
            { jp: 'もう子供じゃありません。', romaji: 'Mō kodomo ja arimasen.', de: 'Ich bin kein Kind mehr.' },
            { jp: 'あの店はもうありません。', romaji: 'Ano mise wa mō arimasen.', de: 'Den Laden gibt es nicht mehr.' },
          ],
          tip: 'Das Vierer-System auf einen Blick: もう＋肯定 = schon ✓ | まだ＋肯定 = noch ↔ | まだ＋否定 = noch nicht ✗→ | もう＋否定 = nicht mehr ←✗. Lerne dieses Muster als Einheit — es kommt in jeder JLPT-Prüfung vor!'
        }
      ]
    },

    // ===================== LEKTION 86 =====================
    {
      id: 'lesson-86',
      number: 86,
      title: '比較の基本',
      subtitle: 'Vergleiche — より・ほう・一番',
      level: 'N5',
      intro: 'Vergleichen gehört zu den grundlegendsten Dingen, die wir in einer Sprache tun: Was ist größer, was schmeckt besser, wer ist schneller? Im Japanischen funktionieren Vergleiche anders als im Deutschen — es gibt keine Steigerungsformen wie „größer" oder „am größten". Stattdessen nutzt man Konstruktionen mit より (als), ほう (Seite/Alternative) und 一番 (Nummer eins). Klingt ungewohnt, ist aber letztlich einfacher als das deutsche System mit seinen unregelmäßigen Formen.',
      sections: [
        {
          heading: 'AはBより〜 — A ist [mehr] als B',
          text: 'Die Grundstruktur des Vergleichs ist <strong>A は B より + Adjektiv + です</strong>. Das bedeutet: „A ist [adjektiv]-er als B." Das Adjektiv bleibt in seiner Grundform — kein „-er" nötig! より bedeutet wörtlich so etwas wie „von B aus gesehen" oder „verglichen mit B". Die Reihenfolge ist flexibel, aber A は B より ist die häufigste Anordnung.',
          examples: [
            { jp: '東京は大阪より大きいです。', romaji: 'Tōkyō wa Ōsaka yori ōkii desu.', de: 'Tokyo ist größer als Osaka.' },
            { jp: '夏は冬より好きです。', romaji: 'Natsu wa fuyu yori suki desu.', de: 'Den Sommer mag ich lieber als den Winter.' },
            { jp: '日本語は英語より難しいです。', romaji: 'Nihongo wa eigo yori muzukashii desu.', de: 'Japanisch ist schwieriger als Englisch.' },
          ],
          tip: 'Im Japanischen ändert sich das Adjektiv NIE: 大きい bleibt 大きい, egal ob Grundform oder Vergleich. Nur der Kontext (より) zeigt, dass verglichen wird.'
        },
        {
          heading: 'AのほうがBより〜 — Betonte Vergleiche',
          text: 'Wenn du betonen willst, welche Seite im Vergleich hervorsticht, nutzt du <strong>A のほうが B より + Adjektiv</strong>. ほう bedeutet „Seite" oder „Alternative" und macht den Vergleich expliziter. Diese Form ist besonders häufig in Antworten auf Vergleichsfragen. Man kann den より-Teil auch weglassen, wenn der Vergleichspartner aus dem Kontext klar ist: Aのほうが好きです (Ich mag A lieber).',
          examples: [
            { jp: '電車のほうがバスより速いです。', romaji: 'Densha no hō ga basu yori hayai desu.', de: 'Die Bahn ist schneller als der Bus.' },
            { jp: 'こっちのほうが安いです。', romaji: 'Kotchi no hō ga yasui desu.', de: 'Dieses hier ist günstiger.' },
            { jp: '紅茶のほうが好きです。', romaji: 'Kōcha no hō ga suki desu.', de: 'Ich mag Tee lieber (als das andere).' },
          ],
          tip: 'ほう wird oft in Empfehlungen verwendet: こっちのほうがいいですよ (Dieses hier ist besser!). Sehr nützlich beim Einkaufen und Entscheiden.'
        },
        {
          heading: '一番 & どちらが〜 — Superlativ und Vergleichsfragen',
          text: '<strong>一番 (いちばん)</strong> bedeutet „am meisten / Nummer eins" und wird direkt vor das Adjektiv gesetzt, um den Superlativ auszudrücken: 一番 + Adjektiv. Für Vergleichsfragen zwischen zwei Dingen nutzt man <strong>どちらが〜ですか</strong> (Welches von beiden ist...?). Bei drei oder mehr Dingen fragt man mit <strong>どれが一番〜ですか</strong> oder <strong>何が一番〜ですか</strong>.',
          examples: [
            { jp: '日本で一番高い山は富士山です。', romaji: 'Nihon de ichiban takai yama wa Fuji-san desu.', de: 'Der höchste Berg in Japan ist der Fuji.' },
            { jp: 'コーヒーと紅茶とどちらが好きですか。', romaji: 'Kōhī to kōcha to dochira ga suki desu ka.', de: 'Was magst du lieber, Kaffee oder Tee?' },
            { jp: '何が一番おいしかったですか。', romaji: 'Nani ga ichiban oishikatta desu ka.', de: 'Was war am leckersten?' },
          ],
          tip: '一番 kann auch als „am liebsten" verwendet werden: 一番好きな食べ物は何ですか (Was ist dein Lieblingsessen?). Und: で markiert den Rahmen des Superlativs — クラスで一番 (in der Klasse am meisten), 世界で一番 (auf der Welt am meisten).'
        }
      ]
    },

    // ===================== LEKTION 87 =====================
    {
      id: 'lesson-87',
      number: 87,
      title: 'あげる・もらう・くれる 入門',
      subtitle: 'Geben & Empfangen — Die Perspektive zählt',
      level: 'N5',
      intro: 'Im Deutschen gibt es ein „geben" und ein „bekommen" — fertig. Japanisch hingegen hat gleich drei Grundverben fürs Geben und Empfangen, und die Wahl hängt davon ab, wer gibt, wer empfängt und aus wessen Perspektive erzählt wird. Das klingt anfangs verwirrend, aber es steckt ein wunderschönes System dahinter, das Respekt und soziale Beziehungen in die Sprache einwebt. Fangen wir mit den Grundlagen an — die höflicheren Varianten kommen in späteren Lektionen.',
      sections: [
        {
          heading: 'あげる — Ich gebe (weg von mir)',
          text: '<strong>あげる</strong> bedeutet „geben" und wird verwendet, wenn der Sprecher (oder jemand aus der Gruppe des Sprechers) etwas an eine andere Person gibt. Die Richtung geht <strong>weg vom Sprecher</strong>. Die Grundstruktur ist: <strong>Geber は Empfänger に Objekt を あげる</strong>. あげる kann auch verwendet werden, wenn eine dritte Person einer anderen dritten Person etwas gibt — solange es nicht „an mich" gerichtet ist.',
          examples: [
            { jp: '友達に本をあげました。', romaji: 'Tomodachi ni hon o agemashita.', de: 'Ich habe meinem Freund ein Buch gegeben.' },
            { jp: '母は妹にケーキをあげました。', romaji: 'Haha wa imōto ni kēki o agemashita.', de: 'Meine Mutter hat meiner Schwester Kuchen gegeben.' },
            { jp: '田中さんに何をあげますか。', romaji: 'Tanaka-san ni nani o agemasu ka.', de: 'Was gibst du Tanaka?' },
          ],
          tip: 'Wichtig: Sage NIE 私にあげる für „jemand gibt MIR etwas" — dafür brauchst du くれる. あげる geht immer weg vom Sprecher!'
        },
        {
          heading: 'くれる — Jemand gibt mir (zu mir hin)',
          text: '<strong>くれる</strong> bedeutet ebenfalls „geben", aber die Richtung ist umgekehrt: Jemand gibt dem Sprecher (oder seiner In-Group) etwas. Die Bewegung geht <strong>zum Sprecher hin</strong>. くれる enthält immer eine Nuance der Dankbarkeit — der Sprecher empfindet die Gabe als freundliche Geste. Die Struktur ist: <strong>Geber が/は (私に) Objekt を くれる</strong>. Das 私に wird oft weggelassen, weil es durch くれる schon klar ist.',
          examples: [
            { jp: '友達が本をくれました。', romaji: 'Tomodachi ga hon o kuremashita.', de: 'Mein Freund hat mir ein Buch gegeben.' },
            { jp: '先生は丁寧に説明してくれました。', romaji: 'Sensei wa teinei ni setsumei shite kuremashita.', de: 'Der Lehrer hat (mir) freundlicherweise genau erklärt.' },
            { jp: '誰がこれをくれましたか。', romaji: 'Dare ga kore o kuremashita ka.', de: 'Wer hat mir das gegeben?' },
          ],
          tip: 'くれる drückt immer Dankbarkeit aus. 〜てくれる (jemand tut etwas für mich) ist eines der häufigsten und wichtigsten Muster im Japanischen — es zeigt, dass man die Handlung des anderen wertschätzt.'
        },
        {
          heading: 'もらう — Ich empfange (ich bekomme)',
          text: '<strong>もらう</strong> bedeutet „bekommen/empfangen" und wird aus der Perspektive des Empfängers verwendet. Die Struktur ist: <strong>Empfänger は Geber に/から Objekt を もらう</strong>. Im Gegensatz zu くれる (wo der Geber im Fokus steht) steht bei もらう der Empfänger im Mittelpunkt. Auch もらう enthält eine Nuance der Dankbarkeit. Mit に oder から markiert man die Quelle.',
          examples: [
            { jp: '友達に本をもらいました。', romaji: 'Tomodachi ni hon o moraimashita.', de: 'Ich habe von meinem Freund ein Buch bekommen.' },
            { jp: '誕生日に何をもらいましたか。', romaji: 'Tanjōbi ni nani o moraimashita ka.', de: 'Was hast du zum Geburtstag bekommen?' },
            { jp: '会社からボーナスをもらいました。', romaji: 'Kaisha kara bōnasu o moraimashita.', de: 'Ich habe von der Firma einen Bonus bekommen.' },
          ],
          tip: 'Einfache Merkhilfe: あげる = ↑ weg von mir, くれる = ↓ zu mir hin, もらう = ← ich nehme entgegen. Denk an den Pfeil und du wählst immer richtig!'
        }
      ]
    },

    // ===================== LEKTION 88 =====================
    {
      id: 'lesson-88',
      number: 88,
      title: '～ましょう・～ませんか',
      subtitle: 'Vorschläge & Einladungen — Zusammen etwas tun',
      level: 'N5',
      intro: 'Wie schlägt man auf Japanisch vor, gemeinsam etwas zu tun? Wie lädt man höflich ein? Und wie bietet man Hilfe an? In dieser Lektion lernst du drei eng verwandte Formen kennen, die alle auf der ます-Form aufbauen. Der Unterschied zwischen ihnen liegt in der Nuance: von der lockeren Aufforderung über die höfliche Einladung bis zum zuvorkommenden Hilfsangebot. Alle drei Formen sind extrem häufig im Alltag und in der JLPT-Prüfung.',
      sections: [
        {
          heading: '～ましょう — „Lass uns...!"',
          text: '<strong>～ましょう</strong> wird gebildet, indem man ます durch ましょう ersetzt. Es drückt einen <strong>Vorschlag oder eine gemeinsame Absicht</strong> aus — „Lass uns X tun!" Der Sprecher geht dabei davon aus, dass der andere mitmacht. Es ist energisch, positiv und etwas direkter als ～ませんか. Man verwendet es, wenn man sich relativ sicher ist, dass der andere einverstanden ist.',
          examples: [
            { jp: '一緒に食べましょう。', romaji: 'Issho ni tabemashō.', de: 'Lass uns zusammen essen!' },
            { jp: '映画を見ましょう。', romaji: 'Eiga o mimashō.', de: 'Lass uns einen Film schauen!' },
            { jp: 'そろそろ帰りましょう。', romaji: 'Sorosoro kaerimashō.', de: 'Lass uns so langsam nach Hause gehen.' },
          ],
          tip: 'ましょう klingt entschlossen — wie „Los geht\'s!" Wenn du höflicher und vorsichtiger einladen willst, nimm ませんか.'
        },
        {
          heading: '～ませんか — „Möchten Sie nicht...?"',
          text: '<strong>～ませんか</strong> wird gebildet, indem man ます durch ませんか ersetzt. Wörtlich ist es eine verneinte Frage: „Tun Sie es nicht?" Aber pragmatisch ist es eine <strong>höfliche Einladung</strong>: „Möchten Sie nicht...? Hätten Sie Lust...?" Es ist zurückhaltender als ましょう und lässt dem Gegenüber die Freiheit, abzulehnen. Daher ist es die bevorzugte Form, wenn man jemanden einlädt, den man nicht so gut kennt.',
          examples: [
            { jp: '一緒にお茶を飲みませんか。', romaji: 'Issho ni ocha o nomimasen ka.', de: 'Möchten Sie nicht zusammen Tee trinken?' },
            { jp: '今度カラオケに行きませんか。', romaji: 'Kondo karaoke ni ikimasen ka.', de: 'Wollen wir nächstes Mal Karaoke gehen?' },
            { jp: '週末、映画を見ませんか。', romaji: 'Shūmatsu, eiga o mimasen ka.', de: 'Wollen wir am Wochenende einen Film schauen?' },
          ],
          tip: 'ませんか ist DIE Form für Einladungen und Verabredungen. In der JLPT-Hörverständnis-Prüfung kommt sie ständig vor!'
        },
        {
          heading: '～ましょうか — „Soll ich...?"',
          text: '<strong>～ましょうか</strong> (ましょう + か) hat zwei Bedeutungen: (1) <strong>Hilfsangebot</strong>: „Soll ich X für Sie tun?" — hier bietet der Sprecher freundlich seine Hilfe an. (2) <strong>Gemeinsame Entscheidung</strong>: „Sollen wir X tun?" — hier sucht der Sprecher Zustimmung für einen gemeinsamen Plan. Die Bedeutung ergibt sich aus dem Kontext.',
          examples: [
            { jp: '荷物を持ちましょうか。', romaji: 'Nimotsu o mochimashō ka.', de: 'Soll ich das Gepäck tragen?' },
            { jp: '窓を開けましょうか。', romaji: 'Mado o akemashō ka.', de: 'Soll ich das Fenster öffnen?' },
            { jp: '何時に会いましょうか。', romaji: 'Nanji ni aimashō ka.', de: 'Um wie viel Uhr sollen wir uns treffen?' },
          ],
          tip: 'Unterschied auf den Punkt: ましょう = „Los!" (Entschluss), ませんか = „Wie wäre es?" (Einladung), ましょうか = „Soll ich / Sollen wir?" (Angebot/Frage). Alle drei sind höflich, aber in verschiedenen Situationen passend.'
        }
      ]
    },

    // ===================== LEKTION 89 =====================
    {
      id: 'lesson-89',
      number: 89,
      title: '～ながら・～たり～たりする',
      subtitle: 'Gleichzeitig & abwechselnd — Mehrere Aktionen',
      level: 'N5',
      intro: 'Manchmal tut man zwei Dinge gleichzeitig, manchmal macht man abwechselnd dies und das. Japanisch hat für beide Situationen elegante Strukturen: ながら für gleichzeitige Handlungen und たり〜たりする für eine lose Aufzählung von Aktivitäten. Beide Formen sind im Alltag extrem nützlich und werden schon ab N5 erwartet. Wenn du beschreiben willst, wie dein Tag aussieht oder was du so in deiner Freizeit machst, wirst du diese Formen ständig brauchen.',
      sections: [
        {
          heading: '～ながら — Zwei Dinge gleichzeitig',
          text: '<strong>～ながら</strong> drückt aus, dass zwei Handlungen <strong>gleichzeitig</strong> stattfinden — wie „während" im Deutschen. Die Bildung ist einfach: <strong>Verb-ます-Stamm + ながら + Haupthandlung</strong>. Wichtig: Die Haupthandlung (= das Wichtigere) steht am Satzende, die Nebenhandlung (= das Nebenbei) steht vor ながら. Beide Handlungen müssen vom selben Subjekt ausgeführt werden.',
          examples: [
            { jp: '音楽を聴きながら勉強します。', romaji: 'Ongaku o kikinagara benkyō shimasu.', de: 'Ich lerne, während ich Musik höre.' },
            { jp: '歩きながら電話しないでください。', romaji: 'Arukinagara denwa shinaide kudasai.', de: 'Bitte telefoniere nicht beim Gehen.' },
            { jp: 'テレビを見ながらご飯を食べます。', romaji: 'Terebi o minagara gohan o tabemasu.', de: 'Ich esse, während ich fernsehe.' },
          ],
          tip: 'Die Nebenhandlung vor ながら ist die WENIGER wichtige Tätigkeit. 歌いながら料理する = Ich koche (Hauptsache) und singe dabei (nebenbei). Die Reihenfolge zählt!'
        },
        {
          heading: '～たり～たりする — Dies und das tun',
          text: '<strong>～たり～たりする</strong> zählt <strong>mehrere Handlungen lose auf</strong>, ohne Anspruch auf Vollständigkeit — wie „unter anderem X und Y machen". Die Bildung: <strong>Verb た-Form + り</strong> für jede Aktivität, am Ende steht <strong>する</strong> (します). Man listet meistens zwei bis drei Aktivitäten auf, aber auch eine einzige たり-Form ist möglich (dann bedeutet es „so etwas wie X tun"). Die Form funktioniert auch mit Adjektiven und Nomen.',
          examples: [
            { jp: '週末は本を読んだり映画を見たりします。', romaji: 'Shūmatsu wa hon o yondari eiga o mitari shimasu.', de: 'Am Wochenende lese ich Bücher, schaue Filme und so weiter.' },
            { jp: '日本で寿司を食べたり温泉に入ったりしました。', romaji: 'Nihon de sushi o tabetari onsen ni haittari shimashita.', de: 'In Japan habe ich unter anderem Sushi gegessen und in Onsen gebadet.' },
            { jp: '天気は暑かったり寒かったりします。', romaji: 'Tenki wa atsukattari samukattari shimasu.', de: 'Das Wetter ist mal heiß, mal kalt.' },
          ],
          tip: 'Vergiss das する am Ende nicht! 読んだり見たり... → 読んだり見たりします。Das する trägt die Zeitform (します, しました, したい etc.).'
        },
        {
          heading: 'ながら vs たり〜たりする — Der Unterschied',
          text: 'Beide Formen beschreiben mehrere Handlungen, aber auf grundlegend verschiedene Weise: <strong>ながら</strong> = zwei Dinge <strong>gleichzeitig</strong> (Musik hören UND lernen, zur selben Zeit). <strong>たり〜たりする</strong> = mehrere Dinge <strong>abwechselnd oder aufzählend</strong> (lesen, fernsehen, spazieren — nicht unbedingt zur selben Zeit). Bei ながら muss das Subjekt identisch sein; bei たり nicht zwingend, wenn es ein übergreifendes Thema gibt.',
          examples: [
            { jp: 'コーヒーを飲みながら新聞を読みます。', romaji: 'Kōhī o nominagara shinbun o yomimasu.', de: 'Ich lese Zeitung, während ich Kaffee trinke. (gleichzeitig)' },
            { jp: '休みの日は買い物をしたり掃除をしたりします。', romaji: 'Yasumi no hi wa kaimono o shitari sōji o shitari shimasu.', de: 'An freien Tagen gehe ich einkaufen, putze und so. (abwechselnd)' },
            { jp: '散歩したり写真を撮ったりして楽しみました。', romaji: 'Sanpo shitari shashin o tottari shite tanoshimimashita.', de: 'Ich hatte Spaß mit Spazierengehen, Fotografieren und so weiter.' },
          ],
          tip: 'Eselsbrücke: ながら = gleichzeitig (multitasking), たり = nacheinander oder lose aufgezählt (Liste). Wenn du „unter anderem" sagen willst, nimm たり!'
        }
      ]
    },

    // ===================== LEKTION 90 =====================
    {
      id: 'lesson-90',
      number: 90,
      title: '～すぎる・～やすい・～にくい',
      subtitle: 'Zu viel, leicht zu, schwer zu — Verben & Adjektive modifizieren',
      level: 'N5',
      intro: 'Wie sagt man „zu teuer", „leicht zu verstehen" oder „schwer zu lesen"? Im Japanischen hängt man dafür einfach Suffixe an den Verbstamm oder Adjektivstamm — kein Umschreiben nötig. Diese drei Formen sind unglaublich praktisch und gehören zum absoluten Grundwortschatz. Du wirst sie täglich brauchen: beim Einkaufen (高すぎる!), beim Lernen (わかりやすい!), beim Essen (食べにくい...). In dieser Lektion lernst du alle drei kennen und vermeidest die typischen Anfängerfehler.',
      sections: [
        {
          heading: '～すぎる — Zu viel / Übertreiben',
          text: '<strong>～すぎる</strong> bedeutet „zu viel / zu sehr" und drückt aus, dass etwas das angemessene Maß überschreitet. Die Bildung: <strong>Verb-ます-Stamm + すぎる</strong> (食べすぎる = zu viel essen) oder <strong>い-Adjektiv ohne い + すぎる</strong> (高すぎる = zu teuer) oder <strong>な-Adjektiv + すぎる</strong> (静かすぎる = zu ruhig). すぎる verhält sich selbst wie ein る-Verb und kann konjugiert werden: すぎます, すぎた, すぎない.',
          examples: [
            { jp: '昨日、食べすぎました。', romaji: 'Kinō, tabesugimashita.', de: 'Gestern habe ich zu viel gegessen.' },
            { jp: 'このバッグは高すぎます。', romaji: 'Kono baggu wa takasugimasu.', de: 'Diese Tasche ist zu teuer.' },
            { jp: '昨夜、飲みすぎて頭が痛いです。', romaji: 'Sakuya, nomisugite atama ga itai desu.', de: 'Ich habe gestern Abend zu viel getrunken und habe Kopfschmerzen.' },
            { jp: 'この部屋は静かすぎます。', romaji: 'Kono heya wa shizukasugimasu.', de: 'Dieses Zimmer ist zu ruhig. (な-Adjektiv + すぎる)' },
          ],
          tip: 'Häufiger Fehler: 高いすぎる (falsch!) — das い muss weg! Richtig: 高すぎる. Bei な-Adjektiven fällt な weg: 静か＋すぎる = 静かすぎる. Und: いい/良い wird zu よすぎる (nicht いすぎる).'
        },
        {
          heading: '～やすい — Leicht zu tun',
          text: '<strong>～やすい</strong> bedeutet „leicht zu / einfach zu" und beschreibt, dass eine Handlung ohne Mühe möglich ist. Die Bildung ist simpel: <strong>Verb-ます-Stamm + やすい</strong>. Das Ergebnis verhält sich wie ein い-Adjektiv: わかりやすい (leicht verständlich), 使いやすい (benutzerfreundlich), 読みやすい (leicht zu lesen). Man kann es also normal steigern und verneinen: やすくない, やすかった.',
          examples: [
            { jp: 'この本は読みやすいです。', romaji: 'Kono hon wa yomiyasui desu.', de: 'Dieses Buch ist leicht zu lesen.' },
            { jp: 'この辞書は使いやすいです。', romaji: 'Kono jisho wa tsukaiyasui desu.', de: 'Dieses Wörterbuch ist benutzerfreundlich.' },
            { jp: '先生の説明はわかりやすかったです。', romaji: 'Sensei no setsumei wa wakariyasukatta desu.', de: 'Die Erklärung des Lehrers war leicht verständlich.' },
          ],
          tip: 'やすい kann auch „dazu neigen" bedeuten: 風邪をひきやすい (man wird leicht erkältet), 忘れやすい (man vergisst leicht). Kontext entscheidet, ob es um Einfachheit oder Tendenz geht.'
        },
        {
          heading: '～にくい — Schwer zu tun',
          text: '<strong>～にくい</strong> ist das Gegenteil von やすい und bedeutet „schwer zu / schwierig zu". Die Bildung ist identisch: <strong>Verb-ます-Stamm + にくい</strong>. Auch にくい verhält sich wie ein い-Adjektiv. Wichtig: にくい beschreibt eine <strong>objektive Schwierigkeit</strong> — die Sache selbst ist schwer zu tun. Wenn es eher um ein <strong>psychologisches Unbehagen</strong> geht (z.B. etwas Peinliches zu sagen), nutzt man stattdessen づらい — aber das kommt erst in höheren Levels.',
          examples: [
            { jp: 'この漢字は覚えにくいです。', romaji: 'Kono kanji wa oboenikui desu.', de: 'Dieses Kanji ist schwer zu merken.' },
            { jp: 'この靴は歩きにくいです。', romaji: 'Kono kutsu wa arukinikui desu.', de: 'Diese Schuhe sind unbequem zum Laufen.' },
            { jp: '小さい字は読みにくいです。', romaji: 'Chiisai ji wa yominikui desu.', de: 'Kleine Schrift ist schwer zu lesen.' },
          ],
          tip: 'Das Trio auf einen Blick: すぎる = zu viel (Übermaß), やすい = leicht (einfach/neigend), にくい = schwer (objektiv schwierig). Alle drei werden an den ます-Stamm gehängt: 食べ＋すぎる, 食べ＋やすい, 食べ＋にくい. Einmal den Stamm kennen, dreimal anwenden!'
        }
      ]
    },

    // ===================== LEKTION 91 =====================
    {
      id: 'lesson-91',
      number: 91,
      title: '～てください・～ないでください',
      subtitle: 'Bitten & Verbote — Höflich um eine Handlung bitten',
      level: 'N5',
      intro: 'Mit ～てください bittet man höflich darum, dass jemand etwas tut. Mit ～ないでください bittet man darum, etwas nicht zu tun. Beide Formen gehören zum absoluten N5-Kernbestand und tauchen im Alltag ständig auf: im Unterricht, in Durchsagen, in Geschäften und in der JLPT-Prüfung.',
      sections: [
        {
          heading: '～てください — „Bitte tun Sie ...“',
          text: 'Die Form wird mit der <strong>て-Form + ください</strong> gebildet. Sie ist höflich, aber direkt. Man verwendet sie für Anweisungen, Bitten und Hinweise. Im Vergleich zu einem nackten Imperativ klingt ～てください deutlich weicher und alltagstauglicher.',
          examples: [
            { jp: 'もう一度言ってください。', romaji: 'Mō ichido itte kudasai.', de: 'Bitte sagen Sie es noch einmal.' },
            { jp: 'ここに名前を書いてください。', romaji: 'Koko ni namae o kaite kudasai.', de: 'Bitte schreiben Sie hier Ihren Namen.' },
            { jp: '少し待ってください。', romaji: 'Sukoshi matte kudasai.', de: 'Bitte warten Sie kurz.' },
          ],
          tip: 'ください steht fast immer nach der て-Form. Lerne häufige Blöcke direkt als Einheit: 待ってください, 見てください, 聞いてください.'
        },
        {
          heading: '～ないでください — „Bitte nicht ...“',
          text: 'Für eine negative Bitte nimmt man die <strong>ない-Form + でください</strong>. Die Bedeutung ist „Bitte tun Sie nicht ...“. Diese Form ist in Regeln, Hinweisen und höflichen Ermahnungen sehr häufig.',
          examples: [
            { jp: 'ここで写真を撮らないでください。', romaji: 'Koko de shashin o toranaide kudasai.', de: 'Bitte machen Sie hier keine Fotos.' },
            { jp: '心配しないでください。', romaji: 'Shinpai shinaide kudasai.', de: 'Bitte machen Sie sich keine Sorgen.' },
            { jp: '授業中に話さないでください。', romaji: 'Jugyōchū ni hanasanaide kudasai.', de: 'Bitte sprechen Sie nicht während des Unterrichts.' },
          ],
          tip: 'Nicht verwechseln: ～ないでください ist eine höfliche Bitte, kein hartes Verbot. Härtere Regeln stehen oft mit ～てはいけない oder ～てはいけません.'
        },
        {
          heading: 'Bitte vs. Verbot',
          text: 'Positiv und negativ bilden ein Paar: ～てください fordert eine Handlung an, ～ないでください verhindert eine Handlung. Für N5 ist wichtig, dass beide Formen funktional sicher erkannt und produziert werden können.',
          examples: [
            { jp: '窓を開けてください。', romaji: 'Mado o akete kudasai.', de: 'Bitte öffnen Sie das Fenster.' },
            { jp: '窓を開けないでください。', romaji: 'Mado o akenaide kudasai.', de: 'Bitte öffnen Sie das Fenster nicht.' },
          ],
          tip: 'Typischer JLPT-Fokus: dieselbe Verbwurzel einmal positiv, einmal negativ. Achte also sauber auf て-Form vs. ない-Form.'
        }
      ]
    },

    // ===================== LEKTION 92 =====================
    {
      id: 'lesson-92',
      number: 92,
      title: '～たことがある',
      subtitle: 'Erfahrung ausdrücken — „Schon einmal ...“',
      level: 'N5',
      intro: 'Mit ～たことがある spricht man über Erfahrungen: etwas schon einmal getan haben. Die Form ist für Gespräche über Reisen, Essen, Hobbys und Lebensereignisse zentral und gehört klar in den Anfängerbereich.',
      sections: [
        {
          heading: 'Bildung und Grundbedeutung',
          text: 'Gebildet wird die Form mit <strong>Verb in der た-Form + ことがある</strong>. Die Bedeutung ist nicht „ich habe jetzt getan“, sondern „ich habe die Erfahrung gemacht“. Es geht also um Erlebnisse in der Vergangenheit, nicht um einen konkreten abgeschlossenen Zeitpunkt.',
          examples: [
            { jp: '日本へ行ったことがあります。', romaji: 'Nihon e itta koto ga arimasu.', de: 'Ich war schon einmal in Japan.' },
            { jp: '納豆を食べたことがありません。', romaji: 'Nattō o tabeta koto ga arimasen.', de: 'Ich habe noch nie Natto gegessen.' },
            { jp: '富士山を見たことがありますか。', romaji: 'Fuji-san o mita koto ga arimasu ka.', de: 'Haben Sie den Fuji schon einmal gesehen?' },
          ],
          tip: '～たことがある fragt nach Erfahrung, nicht nach Gewohnheit. Für Gewohnheiten braucht man andere Formen wie よく～ます oder いつも～ます.'
        },
        {
          heading: 'Konkretes Ereignis vs. Erfahrung',
          text: 'Ein Satz mit ～たことがある lässt den genauen Zeitpunkt offen. Wenn du sagen willst, wann etwas passiert ist, benutzt du meist eine normale Vergangenheitsform. Das ist ein wichtiger Unterschied für das Hörverstehen und für Satzumformungen.',
          examples: [
            { jp: '去年、京都へ行きました。', romaji: 'Kyonen, Kyōto e ikimashita.', de: 'Letztes Jahr bin ich nach Kyoto gefahren.' },
            { jp: '京都へ行ったことがあります。', romaji: 'Kyōto e itta koto ga arimasu.', de: 'Ich war schon einmal in Kyoto.' },
          ],
          tip: 'Wenn ein exakter Zeitpunkt wie 昨日, 去年 oder 三時に wichtig ist, ist oft die normale Vergangenheitsform die passendere Wahl.'
        }
      ]
    },

    // ===================== LEKTION 93 =====================
    {
      id: 'lesson-93',
      number: 93,
      title: '～んです・～のです',
      subtitle: 'Erklären und Nuancen geben — Hintergrund, Grund, Gefühl',
      level: 'N5',
      intro: '～んです und ～のです gehören zu den wichtigsten Gesprächsformen im Japanischen. Sie machen eine Aussage erklärend, begründend oder emotional eingefärbt. Anfänger begegnen dieser Struktur sehr früh, verstehen sie aber oft zu spät systematisch.',
      sections: [
        {
          heading: 'Was ～んです ausdrückt',
          text: 'Mit <strong>～んです / ～のです</strong> gibt man einer Aussage den Charakter von Erklärung, Hintergrundinformation oder Rechtfertigung. In lockerer Sprache hört man meist ～んです, in formellerer Sprache auch ～のです. Inhaltlich sind beide sehr nah.',
          examples: [
            { jp: '今日は行けないんです。', romaji: 'Kyō wa ikenai n desu.', de: 'Ich kann heute nämlich nicht gehen.' },
            { jp: '日本語を勉強しているんです。', romaji: 'Nihongo o benkyō shite iru n desu.', de: 'Ich lerne nämlich Japanisch.' },
            { jp: 'どうして遅れたんですか。', romaji: 'Dōshite okureta n desu ka.', de: 'Warum haben Sie sich verspätet?' },
          ],
          tip: 'In Fragen klingt ～んですか oft weniger hart als eine nackte Frage. Es signalisiert: „Ich möchte den Hintergrund verstehen.“'
        },
        {
          heading: 'Bildung',
          text: 'Nach Verben und い-Adjektiven hängt man direkt <strong>んです</strong> an. Nach Nomen und な-Adjektiven braucht man <strong>な + んです</strong>. Dieser kleine Unterschied ist prüfungsrelevant.',
          examples: [
            { jp: '忙しいんです。', romaji: 'Isogashii n desu.', de: 'Ich bin nämlich beschäftigt.' },
            { jp: '学生なんです。', romaji: 'Gakusei na n desu.', de: 'Ich bin nämlich Student.' },
            { jp: '便利なんです。', romaji: 'Benri na n desu.', de: 'Es ist nämlich praktisch.' },
          ],
          tip: 'Merke: Nomen/な-Adjektiv brauchen な. Das ist einer der häufigsten Anfängerfehler bei dieser Struktur.'
        }
      ]
    },

    // ===================== LEKTION 94 =====================
    {
      id: 'lesson-94',
      number: 94,
      title: '～と思います・～つもりです',
      subtitle: 'Meinung und Absicht — Denken vs. Vorhaben',
      level: 'N5',
      intro: 'Mit ～と思います drückt man eine Meinung oder Vermutung aus. Mit ～つもりです spricht man über eine feste Absicht. Beide Muster sind für einfache Gespräche über Pläne und Einschätzungen unverzichtbar und sollten im Anfängerbereich sauber getrennt werden.',
      sections: [
        {
          heading: '～と思います — „Ich denke, dass ...“',
          text: 'Die Struktur ist <strong>Satz + と思います</strong>. Damit formuliert man eine Meinung, Einschätzung oder vorsichtige Behauptung. Besonders in höflicher Kommunikation ist ～と思います sehr wichtig, weil Aussagen damit weniger hart klingen.',
          examples: [
            { jp: 'この本はおもしろいと思います。', romaji: 'Kono hon wa omoshiroi to omoimasu.', de: 'Ich denke, dieses Buch ist interessant.' },
            { jp: '明日は雨だと思います。', romaji: 'Ashita wa ame da to omoimasu.', de: 'Ich denke, morgen regnet es.' },
            { jp: '田中さんはまだ来ないと思います。', romaji: 'Tanaka-san wa mada konai to omoimasu.', de: 'Ich denke, Tanaka kommt noch nicht.' },
          ],
          tip: 'Vor と思います steht ein kompletter Satz. Bei Nomen und な-Adjektiven braucht man im neutralen Stil ein だ: 静かだと思います.'
        },
        {
          heading: '～つもりです — „Ich habe vor ...“',
          text: 'Die Form <strong>Verb im Wörterbuch / ない-Form + つもりです</strong> drückt eine klare Absicht aus. Sie ist stärker als ein bloßer Plan und zeigt, dass der Sprecher innerlich schon entschieden hat.',
          examples: [
            { jp: '来年日本へ行くつもりです。', romaji: 'Rainen Nihon e iku tsumori desu.', de: 'Ich habe vor, nächstes Jahr nach Japan zu fahren.' },
            { jp: '今日はお酒を飲まないつもりです。', romaji: 'Kyō wa osake o nomanai tsumori desu.', de: 'Ich habe vor, heute keinen Alkohol zu trinken.' },
            { jp: '大学で日本語を勉強するつもりです。', romaji: 'Daigaku de Nihongo o benkyō suru tsumori desu.', de: 'Ich habe vor, an der Uni Japanisch zu studieren.' },
          ],
          tip: 'Nicht verwechseln: ～と思います = Meinung, ～つもりです = Absicht. Das sind zwei verschiedene kommunikative Funktionen.'
        }
      ]
    },

    // ===================== LEKTION 95 =====================
    {
      id: 'lesson-95',
      number: 95,
      title: '～だけ・～しか～ない',
      subtitle: 'Begrenzen und Ausschließen — „nur“ auf zwei Arten',
      level: 'N5',
      intro: 'Japanisch hat mehrere Wege, „nur“ zu sagen. Die wichtigsten für Anfänger sind ～だけ und ～しか～ない. Beide haben ähnliche Grundbedeutung, aber die Nuance ist unterschiedlich: ～だけ ist neutral, ～しか～ない klingt stärker und schließt andere Möglichkeiten aus.',
      sections: [
        {
          heading: '～だけ — neutrale Begrenzung',
          text: '<strong>～だけ</strong> bedeutet schlicht „nur, bloß“. Es beschreibt eine Begrenzung ohne starke emotionale Zusatzbedeutung. Man hängt だけ direkt an Nomen, Pronomen oder manchmal auch an Phrasen.',
          examples: [
            { jp: '水だけ飲みます。', romaji: 'Mizu dake nomimasu.', de: 'Ich trinke nur Wasser.' },
            { jp: '今日は一時間だけ勉強しました。', romaji: 'Kyō wa ichijikan dake benkyō shimashita.', de: 'Ich habe heute nur eine Stunde gelernt.' },
            { jp: '私だけ知っています。', romaji: 'Watashi dake shitte imasu.', de: 'Nur ich weiß es.' },
          ],
          tip: '～だけ ist sachlich und neutral. Es passt oft, wenn du einfach eine Menge, Zeit oder Person begrenzen willst.'
        },
        {
          heading: '～しか～ない — nichts außer ...',
          text: 'Mit <strong>～しか + negative Form</strong> sagt man: „Es gibt nichts außer ...“, „ich habe nur ... und sonst nichts“. Diese Struktur ist stärker als だけ und wirkt oft einschränkender.',
          examples: [
            { jp: '千円しかありません。', romaji: 'Sen-en shika arimasen.', de: 'Ich habe nur 1000 Yen.' },
            { jp: '日本語しか話せません。', romaji: 'Nihongo shika hanasemasen.', de: 'Ich kann nur Japanisch sprechen.' },
            { jp: '日曜日しか休みません。', romaji: 'Nichiyōbi shika yasumimasen.', de: 'Ich habe nur am Sonntag frei.' },
          ],
          tip: 'Nach しか folgt fast immer eine Verneinung. Genau diese Kombination ist der Kern der Struktur und wird im JLPT oft gezielt abgefragt.'
        }
      ]
    },

    // ===================== LEKTION 96 =====================
    {
      id: 'lesson-96',
      number: 96,
      title: '～のが好き・上手・下手',
      subtitle: 'Nominalisierte Handlungen — Was man mag oder gut kann',
      level: 'N5',
      intro: 'Wenn eine Handlung selbst zum Thema wird, benutzt man im Anfängerjapanisch oft の. Besonders häufig sind die Muster ～のが好き, ～のが上手 und ～のが下手. Damit spricht man über Vorlieben und Fähigkeiten, ohne komplizierte Nebensätze zu bauen.',
      sections: [
        {
          heading: 'Handlungen mit の nominalisieren',
          text: 'Mit <strong>Verb im Wörterbuch + の</strong> macht man aus einer Handlung etwas, über das man sprechen kann. Danach folgt oft <strong>が</strong>, weil diese nominalisierte Handlung das Thema von 好き, 上手 oder 下手 wird.',
          examples: [
            { jp: '本を読むのが好きです。', romaji: 'Hon o yomu no ga suki desu.', de: 'Ich lese gern Bücher.' },
            { jp: '料理をするのが上手です。', romaji: 'Ryōri o suru no ga jōzu desu.', de: 'Er/Sie kann gut kochen.' },
            { jp: '漢字を書くのが下手です。', romaji: 'Kanji o kaku no ga heta desu.', de: 'Ich bin schlecht darin, Kanji zu schreiben.' },
          ],
          tip: 'Das Muster ist sehr produktiv: Verb + の + が + Bewertung. Es gehört zu den Grundbausteinen für natürliches Anfängerjapanisch.'
        },
        {
          heading: '～のは～です — eine Handlung definieren oder hervorheben',
          text: 'Mit <strong>Verb + のは～です</strong> stellt man eine Handlung als Thema hin und macht dann eine Aussage darüber. Das ist nützlich für Definitionen, Kontraste und einfache Erklärungen.',
          examples: [
            { jp: '私の趣味は写真を撮るのです。', romaji: 'Watashi no shumi wa shashin o toru no desu.', de: 'Mein Hobby ist Fotografieren.' },
            { jp: '日本語を勉強するのは楽しいです。', romaji: 'Nihongo o benkyō suru no wa tanoshii desu.', de: 'Japanisch zu lernen ist schön.' },
            { jp: '朝早く起きるのは大変です。', romaji: 'Asa hayaku okiru no wa taihen desu.', de: 'Früh aufzustehen ist anstrengend.' },
          ],
          tip: '～のが好き and ～のは～です sind verwandt, aber nicht gleich: が markiert oft das Bewertete, は das Thema des ganzen Satzes.'
        }
      ]
    },

    // ===================== LEKTION 97 =====================
    {
      id: 'lesson-97',
      number: 97,
      title: '～かもしれない・～ほうがいい',
      subtitle: 'Vermutung und Rat — Unsicherheit und Empfehlung',
      level: 'N4',
      intro: 'Ab N4 muss man nicht nur Tatsachen ausdrücken, sondern auch Wahrscheinlichkeiten und Empfehlungen. Genau dafür sind ～かもしれない und ～ほうがいい zentral: Das eine macht Aussagen vorsichtig, das andere gibt Rat.',
      sections: [
        {
          heading: '～かもしれない — „vielleicht, möglicherweise“',
          text: 'Die Struktur <strong>Satz + かもしれない</strong> drückt eine unsichere Vermutung aus. Sie ist vorsichtiger als でしょう und deutlich nützlicher für Alltagssprache auf N4. Nomen und な-Adjektive stehen direkt davor, ohne だ: 雪かもしれない, 静かかもしれない.',
          examples: [
            { jp: '明日は雪かもしれません。', romaji: 'Ashita wa yuki kamo shiremasen.', de: 'Morgen schneit es vielleicht.' },
            { jp: '田中さんはもう帰ったかもしれない。', romaji: 'Tanaka-san wa mō kaetta kamo shirenai.', de: 'Tanaka ist vielleicht schon nach Hause gegangen.' },
            { jp: 'あの店は有名かもしれません。', romaji: 'Ano mise wa yūmei kamo shiremasen.', de: 'Dieser Laden ist vielleicht berühmt.' },
          ],
          tip: 'かもしれない ist inhaltlich unsicher. Es passt nicht gut, wenn du sehr überzeugt klingst. Dann wäre きっと oder でしょう näher.'
        },
        {
          heading: '～ほうがいい / ～たほうがいい — Rat geben',
          text: 'Mit <strong>Verb im Wörterbuch + ほうがいい</strong> oder häufiger <strong>Verb in der た-Form + ほうがいい</strong> gibt man einen Rat: „du solltest besser ...“. Die た-Variante ist im modernen Gebrauch besonders häufig.',
          examples: [
            { jp: '早く寝たほうがいいです。', romaji: 'Hayaku neta hō ga ii desu.', de: 'Du solltest besser früh schlafen gehen.' },
            { jp: 'この薬を飲んだほうがいいです。', romaji: 'Kono kusuri o nonda hō ga ii desu.', de: 'Du solltest dieses Medikament nehmen.' },
            { jp: '無理をしないほうがいいです。', romaji: 'Muri o shinai hō ga ii desu.', de: 'Du solltest es lieber nicht übertreiben.' },
          ],
          tip: 'Mit der negativen Form kann man auch von etwas abraten: 行かないほうがいい, 言わないほうがいい.'
        }
      ]
    },

    // ===================== LEKTION 98 =====================
    {
      id: 'lesson-98',
      number: 98,
      title: '～てみる・～ておく・～てある',
      subtitle: 'Ausprobieren, vorbereiten, Ergebniszustand',
      level: 'N4',
      intro: 'Diese drei て-Form-Konstruktionen sind klassische N4-Muster. Sie sehen ähnlich aus, haben aber unterschiedliche Funktionen: ～てみる bedeutet ausprobieren, ～ておく bedeutet vorbereiten oder etwas so belassen, und ～てある beschreibt einen absichtlich hergestellten Zustand.',
      sections: [
        {
          heading: '～てみる — etwas einmal ausprobieren',
          text: 'Mit <strong>て-Form + みる</strong> sagt man, dass man etwas testweise tut. Das ursprüngliche Verb 見る verliert hier die Bedeutung „sehen“ und wird zu einer Hilfsform für Erfahrung oder Versuch.',
          examples: [
            { jp: 'このケーキを食べてみます。', romaji: 'Kono kēki o tabete mimasu.', de: 'Ich probiere diesen Kuchen einmal.' },
            { jp: 'もう一度やってみてください。', romaji: 'Mō ichido yatte mite kudasai.', de: 'Bitte versuchen Sie es noch einmal.' },
            { jp: '日本で住んでみたいです。', romaji: 'Nihon de sunde mitai desu.', de: 'Ich würde gern einmal versuchen, in Japan zu leben.' },
          ],
          tip: '～てみる ist sehr produktiv: 着てみる, 使ってみる, 聞いてみる. Es geht immer um einen Versuch oder Test.'
        },
        {
          heading: '～ておく — vorher tun oder so belassen',
          text: 'Die Form <strong>て-Form + おく</strong> bedeutet oft „im Voraus tun“, also vorbereiten. Sie kann aber auch bedeuten, etwas bewusst in einem bestimmten Zustand zu lassen. In gesprochener Sprache wird ておく oft zu とく zusammengezogen.',
          examples: [
            { jp: '旅行の前にホテルを予約しておきます。', romaji: 'Ryokō no mae ni hoteru o yoyaku shite okimasu.', de: 'Ich reserviere das Hotel vorher.' },
            { jp: '後で読むので、ここに置いておきます。', romaji: 'Ato de yomu node, koko ni oite okimasu.', de: 'Ich lasse es hier liegen, weil ich es später lese.' },
            { jp: '大事ですから、メモしておいてください。', romaji: 'Daiji desu kara, memo shite oite kudasai.', de: 'Bitte notieren Sie es sich, weil es wichtig ist.' },
          ],
          tip: 'Vorbereitung ist die Standardbedeutung. Wenn du „für später“ hörst oder liest, ist ～ておく oft die richtige Analyse.'
        },
        {
          heading: '～てある — absichtlich hergestellter Zustand',
          text: 'Mit <strong>て-Form + ある</strong> beschreibt man einen Zustand, der durch eine bewusste Handlung entstanden ist. Das Subjekt ist oft das Objekt der ursprünglichen Handlung. Dadurch unterscheidet sich ～てある klar von ～ている.',
          examples: [
            { jp: '机の上に名前が書いてあります。', romaji: 'Tsukue no ue ni namae ga kaite arimasu.', de: 'Der Name steht auf den Tisch geschrieben.' },
            { jp: 'ドアが開けてあります。', romaji: 'Doa ga akete arimasu.', de: 'Die Tür ist geöffnet worden und steht offen.' },
            { jp: '会議の資料はもう準備してあります。', romaji: 'Kaigi no shiryō wa mō junbi shite arimasu.', de: 'Die Unterlagen für die Besprechung sind schon vorbereitet.' },
          ],
          tip: '～てある impliziert Absicht. Bei einer natürlichen Zustandsbeschreibung ohne Fokus auf Vorbereitung ist oft ～ている passender.'
        }
      ]
    },

    // ===================== LEKTION 99 =====================
    {
      id: 'lesson-99',
      number: 99,
      title: '～ていく・～てくる',
      subtitle: 'Veränderung und Richtung — von jetzt weg, bis jetzt her',
      level: 'N4',
      intro: '～ていく und ～てくる kombinieren eine Handlung mit einer Bewegungs- oder Zeitperspektive. Diese Strukturen sind für N4 wichtig, weil sie nicht nur physische Richtung, sondern auch Entwicklungen über die Zeit ausdrücken.',
      sections: [
        {
          heading: 'Räumliche Richtung',
          text: 'Wörtlich kann ～ていく „etwas tun und weggehen“ und ～てくる „etwas tun und herkommen“ bedeuten. Diese konkrete Bewegungsbedeutung ist der einfachste Einstieg.',
          examples: [
            { jp: 'コンビニで飲み物を買ってきます。', romaji: 'Konbini de nomimono o katte kimasu.', de: 'Ich gehe schnell ein Getränk kaufen und komme zurück.' },
            { jp: '友だちは先に帰っていきました。', romaji: 'Tomodachi wa saki ni kaette ikimashita.', de: 'Mein Freund ist schon nach Hause gegangen.' },
          ],
          tip: 'Bei ～てくる ist der Sprecher-Bezug stark: etwas bewegt sich zu mir / bis hierher. Bei ～ていく entfernt sich etwas vom Sprecher.'
        },
        {
          heading: 'Entwicklung über die Zeit',
          text: 'Sehr wichtig auf N4 ist die metaphorische Bedeutung: <strong>～ていく</strong> beschreibt eine Veränderung von jetzt an nach vorne, <strong>～てくる</strong> eine Entwicklung, die bis jetzt entstanden ist.',
          examples: [
            { jp: 'これから日本語をもっと勉強していきます。', romaji: 'Kore kara Nihongo o motto benkyō shite ikimasu.', de: 'Ich werde von jetzt an weiter Japanisch lernen.' },
            { jp: 'だんだん寒くなってきました。', romaji: 'Dandan samuku natte kimashita.', de: 'Es ist allmählich kalt geworden.' },
            { jp: '人が増えていきます。', romaji: 'Hito ga fuete ikimasu.', de: 'Die Zahl der Menschen wird weiter zunehmen.' },
          ],
          tip: 'N4-Prüfungsfrage: Hat die Veränderung schon bis jetzt stattgefunden? Dann oft ～てくる. Geht sie von jetzt an weiter? Dann oft ～ていく.'
        }
      ]
    },

    // ===================== LEKTION 100 =====================
    {
      id: 'lesson-100',
      number: 100,
      title: '～ことにする・～ことになる',
      subtitle: 'Entscheidung und Ergebnis — selbst wählen vs. festgelegt werden',
      level: 'N4',
      intro: 'Diese beiden Muster sehen fast gleich aus, drücken aber unterschiedliche Perspektiven aus. ～ことにする beschreibt eine bewusste Entscheidung, ～ことになる ein Ergebnis oder eine Festlegung. Genau dieser Perspektivwechsel ist zentral für N4.',
      sections: [
        {
          heading: '～ことにする — ich entscheide mich dafür',
          text: 'Mit <strong>Verb im Wörterbuch / ない-Form + ことにする</strong> drückt man eine eigene Entscheidung aus. Der Fokus liegt auf der aktiven Wahl des Sprechers.',
          examples: [
            { jp: '毎日日本語を勉強することにしました。', romaji: 'Mainichi Nihongo o benkyō suru koto ni shimashita.', de: 'Ich habe beschlossen, jeden Tag Japanisch zu lernen.' },
            { jp: '今日はタクシーで行くことにします。', romaji: 'Kyō wa takushī de iku koto ni shimasu.', de: 'Ich entscheide mich heute dafür, mit dem Taxi zu fahren.' },
            { jp: '甘い物はあまり食べないことにしています。', romaji: 'Amai mono wa amari tabenai koto ni shite imasu.', de: 'Ich habe mir angewöhnt, nicht viele Süßigkeiten zu essen.' },
          ],
          tip: '～ことにしている beschreibt oft eine selbst gesetzte Gewohnheit oder Regel.'
        },
        {
          heading: '～ことになる — es wird so festgelegt / es ergibt sich',
          text: 'Mit <strong>Verb + ことになる</strong> sagt man, dass etwas beschlossen wurde oder sich als Ergebnis ergibt. Die Entscheidung kommt nicht als aktiver persönlicher Entschluss des Sprechers rüber, sondern als Regel, Beschluss oder Folge.',
          examples: [
            { jp: '来月大阪へ出張することになりました。', romaji: 'Raigetsu Ōsaka e shutchō suru koto ni narimashita.', de: 'Es steht fest, dass ich nächsten Monat nach Osaka auf Geschäftsreise fahre.' },
            { jp: '会議は三時から始まることになっています。', romaji: 'Kaigi wa sanji kara hajimaru koto ni natte imasu.', de: 'Es ist vorgesehen, dass die Besprechung um drei Uhr beginnt.' },
            { jp: '雨なので、試合は中止になることになりました。', romaji: 'Ame na node, shiai wa chūshi ni naru koto ni narimashita.', de: 'Wegen des Regens wurde beschlossen, das Spiel abzusagen.' },
          ],
          tip: 'Kurzformel: ～ことにする = ich entscheide. ～ことになる = es wird entschieden / es ergibt sich.'
        }
      ]
    },

    // ===================== LEKTION 101 =====================
    {
      id: 'lesson-101',
      number: 101,
      title: '～ようにする・～ようになる',
      subtitle: 'Bemühung und Veränderung — daran arbeiten, dazu kommen',
      level: 'N4',
      intro: 'Mit ～ようにする spricht man über bewusste Anstrengung oder Gewohnheitsbildung. Mit ～ようになる beschreibt man eine Veränderung: etwas wird möglich, üblich oder Realität. Die beiden Strukturen sind für Lernfortschritte, Gesundheitsziele und Alltagsgewohnheiten sehr wichtig.',
      sections: [
        {
          heading: '～ようにする — sich bemühen, etwas so zu machen',
          text: 'Die Struktur <strong>Verb im Wörterbuch / ない-Form + ようにする</strong> bedeutet, dass man sich bewusst bemüht, etwas zu tun oder nicht zu tun. Es geht nicht um ein einmaliges Entscheiden, sondern um wiederholte Anstrengung.',
          examples: [
            { jp: '毎日漢字を書くようにしています。', romaji: 'Mainichi kanji o kaku yō ni shite imasu.', de: 'Ich versuche, jeden Tag Kanji zu schreiben.' },
            { jp: '夜はコーヒーを飲まないようにしています。', romaji: 'Yoru wa kōhī o nomanai yō ni shite imasu.', de: 'Ich achte darauf, abends keinen Kaffee zu trinken.' },
            { jp: '先生はゆっくり話すようにしています。', romaji: 'Sensei wa yukkuri hanasu yō ni shite imasu.', de: 'Der Lehrer bemüht sich, langsam zu sprechen.' },
          ],
          tip: '～ようにする ist oft weicher als ～ことにする, weil der Schwerpunkt auf Bemühung und Gewohnheit liegt, nicht auf einer einzelnen Entscheidung.'
        },
        {
          heading: '～ようになる — es wird möglich / es ändert sich',
          text: 'Mit <strong>Verb im Wörterbuch / ない-Form + ようになる</strong> beschreibt man eine Veränderung, nach der etwas möglich wird oder üblich ist. Besonders häufig ist die Form mit Potentialverben.',
          examples: [
            { jp: '日本語の新聞が読めるようになりました。', romaji: 'Nihongo no shinbun ga yomeru yō ni narimashita.', de: 'Ich kann jetzt japanische Zeitungen lesen.' },
            { jp: '早く起きるようになりました。', romaji: 'Hayaku okiru yō ni narimashita.', de: 'Ich bin dazu gekommen, früh aufzustehen.' },
            { jp: '最近、野菜をよく食べるようになりました。', romaji: 'Saikin, yasai o yoku taberu yō ni narimashita.', de: 'In letzter Zeit esse ich häufiger Gemüse.' },
          ],
          tip: '～ようになる beschreibt das Ergebnis einer Veränderung. Es ist keine Absicht, sondern ein neuer Zustand oder eine neue Fähigkeit.'
        }
      ]
    },

    // ===================== LEKTION 102 =====================
    {
      id: 'lesson-102',
      number: 102,
      title: '～し・～まま・～間に・～までに',
      subtitle: 'Weitere N4-Kernmuster — Gründe, Zustand, Zeitraum, Frist',
      level: 'N4',
      intro: 'Einige der häufigsten N4-Muster sind klein, aber funktional sehr wichtig. ～し verbindet Gründe locker, ～まま beschreibt einen unveränderten Zustand, ～間に markiert ein Zeitfenster und ～までに eine Deadline. Diese Formen kommen in Texten und Hörverstehen sehr oft vor.',
      sections: [
        {
          heading: '～し — Gründe und Aufzählung',
          text: 'Mit <strong>～し</strong> verbindet man mehrere Gründe oder Eigenschaften in lockerer Weise. Es klingt gesprochener und offener als eine streng logische Verbindung mit から oder ので.',
          examples: [
            { jp: 'この店は安いし、おいしいです。', romaji: 'Kono mise wa yasui shi, oishii desu.', de: 'Dieser Laden ist günstig und außerdem lecker.' },
            { jp: '今日は忙しいし、雨も降っています。', romaji: 'Kyō wa isogashii shi, ame mo futte imasu.', de: 'Heute bin ich beschäftigt, und außerdem regnet es.' },
          ],
          tip: '～し listet oft nur einen Teil der Gründe auf. Es klingt wie: „unter anderem auch deshalb ...“'
        },
        {
          heading: '～まま — in diesem Zustand bleiben',
          text: '<strong>～まま</strong> beschreibt, dass etwas unverändert bleibt. Häufig ist die Struktur <strong>Verb in der た-Form / ない-Form + まま</strong> sowie <strong>Nomen + のまま</strong>.',
          examples: [
            { jp: '電気をつけたまま寝ました。', romaji: 'Denki o tsuketa mama nemashita.', de: 'Ich bin eingeschlafen, ohne das Licht auszumachen.' },
            { jp: '靴のまま入らないでください。', romaji: 'Kutsu no mama hairanaide kudasai.', de: 'Bitte kommen Sie nicht mit Schuhen herein.' },
          ],
          tip: '～まま markiert oft einen Zustand, der eigentlich geändert werden sollte, aber so geblieben ist.'
        },
        {
          heading: '～間に und ～までに — Zeitfenster vs. Frist',
          text: '<strong>～間に</strong> bedeutet „während / in der Zeit, in der ...“, <strong>～までに</strong> bedeutet „bis spätestens ...“. Der Unterschied ist für N4 zentral: 間に beschreibt ein offenes Zeitfenster, までに eine Deadline.',
          examples: [
            { jp: '日本にいる間に、京都へ行きたいです。', romaji: 'Nihon ni iru aida ni, Kyōto e ikitai desu.', de: 'Solange ich in Japan bin, möchte ich nach Kyoto fahren.' },
            { jp: '寝ている間に雨が降りました。', romaji: 'Nete iru aida ni ame ga furimashita.', de: 'Während ich schlief, hat es geregnet.' },
            { jp: '五時までにレポートを出してください。', romaji: 'Goji made ni repōto o dashite kudasai.', de: 'Bitte geben Sie den Bericht bis spätestens fünf Uhr ab.' },
          ],
          tip: 'Merksatz: 間に = irgendwann innerhalb des Zeitraums. までに = spätestens an diesem Punkt.'
        }
      ]
    },

    // ===================== LEKTION 103 =====================
    {
      id: 'lesson-103',
      number: 103,
      title: 'へ・と・も・や',
      subtitle: 'Wichtige N5-Partikeln — Richtung, Begleitung, auch, unvollständige Liste',
      level: 'N5',
      intro: 'Diese vier Partikeln wirken klein, tragen aber sehr viel Bedeutung. Auf N5 müssen sie schnell und sicher erkannt werden, weil sie in fast jedem Text vorkommen. Gerade weil sie so kurz sind, werden sie in Aufgaben oft verwechselt.',
      sections: [
        {
          heading: 'へ — Richtung',
          text: '<strong>へ</strong> markiert die Richtung einer Bewegung. Es bedeutet oft „nach“ oder „zu“ im Sinn von Zielrichtung. Wichtig: Es betont eher die Richtung als das Erreichen des Ortes.',
          examples: [
            { jp: '学校へ行きます。', romaji: 'Gakkō e ikimasu.', de: 'Ich gehe zur Schule.' },
            { jp: '日本へ来ました。', romaji: 'Nihon e kimashita.', de: 'Ich bin nach Japan gekommen.' },
          ],
          tip: 'Auf N5 wird へ oft mit に verglichen. へ betont die Richtung, に das Ziel oder den Ankunftspunkt.'
        },
        {
          heading: 'と・も・や — mit, auch, und so weiter',
          text: '<strong>と</strong> verbindet vollständige Nomenlisten oder markiert Begleitung. <strong>も</strong> bedeutet „auch“. <strong>や</strong> listet Beispiele auf und signalisiert, dass die Liste nicht vollständig ist.',
          examples: [
            { jp: '友だちと映画を見ます。', romaji: 'Tomodachi to eiga o mimasu.', de: 'Ich schaue mit einem Freund einen Film.' },
            { jp: '私も行きます。', romaji: 'Watashi mo ikimasu.', de: 'Ich gehe auch.' },
            { jp: '机の上に本やノートがあります。', romaji: 'Tsukue no ue ni hon ya nōto ga arimasu.', de: 'Auf dem Tisch liegen Bücher, Hefte und so weiter.' },
          ],
          tip: 'と bei Listen wirkt vollständig: AとB = A und B. や bei Listen wirkt offen: AやB = A, B und andere Dinge.'
        }
      ]
    },

    // ===================== LEKTION 104 =====================
    {
      id: 'lesson-104',
      number: 104,
      title: 'の・ね・よ',
      subtitle: 'Besitz, Erklärungston und Gesprächspartikeln im Anfängerbereich',
      level: 'N5',
      intro: 'Auch diese Formen sind elementar. の verbindet Dinge miteinander, ね sucht Zustimmung oder weiche Bestätigung, und よ gibt neue Information mit Nachdruck weiter. Wer diese Unterschiede nicht früh verinnerlicht, klingt schnell unnatürlich oder missversteht Hörtexte.',
      sections: [
        {
          heading: 'の — Besitz, Zugehörigkeit, Beschreibung',
          text: '<strong>の</strong> verbindet Nomen und zeigt Besitz, Zugehörigkeit oder eine beschreibende Beziehung. Es ist viel breiter als das deutsche Genitiv-s und daher ein Kernbaustein fast aller einfachen Nominalphrasen.',
          examples: [
            { jp: 'これは私の本です。', romaji: 'Kore wa watashi no hon desu.', de: 'Das ist mein Buch.' },
            { jp: '日本語の先生です。', romaji: 'Nihongo no sensei desu.', de: 'Er/Sie ist Japanischlehrer/in.' },
            { jp: '駅の前に銀行があります。', romaji: 'Eki no mae ni ginkō ga arimasu.', de: 'Vor dem Bahnhof ist eine Bank.' },
          ],
          tip: 'の ist nicht nur Besitz. Es kann auch Kategorie, Ort, Material oder Thema verbinden: 日本の会社, 木の机, 音楽の本.'
        },
        {
          heading: 'ね und よ — Gesprächsnuancen',
          text: '<strong>ね</strong> sucht Zustimmung oder teilt ein Gefühl mit dem Gegenüber. <strong>よ</strong> liefert Information, die der Sprecher betonen oder neu mitteilen will. Beide Partikeln stehen oft am Satzende und verändern den Ton deutlich.',
          examples: [
            { jp: '今日は寒いですね。', romaji: 'Kyō wa samui desu ne.', de: 'Heute ist es kalt, nicht wahr?' },
            { jp: 'その店は安いですよ。', romaji: 'Sono mise wa yasui desu yo.', de: 'Dieser Laden ist günstig, sage ich dir.' },
            { jp: 'きれいですね。', romaji: 'Kirei desu ne.', de: 'Schön, oder?' },
          ],
          tip: 'Faustregel: ね = wir teilen das, よ = ich gebe dir das. Genau dieser Tonunterschied ist in Dialogen wichtig.'
        }
      ]
    },

    // ===================== LEKTION 105 =====================
    {
      id: 'lesson-105',
      number: 105,
      title: '～ずつ・～など・～とか',
      subtitle: 'Verteilen, Beispiele nennen, lockere Aufzählungen',
      level: 'N4',
      intro: 'Diese kleineren Formen sind typisch N4: ～ずつ verteilt Mengen gleichmäßig, ～など nennt Beispiele in eher schriftlicher oder neutraler Sprache, und ～とか ist die lockere gesprochene Variante für Beispiele oder vage Zitate.',
      sections: [
        {
          heading: '～ずつ — jeweils, Stück für Stück',
          text: '<strong>～ずつ</strong> bedeutet „jeweils“ oder „nach und nach“. Es wird oft an Zahlen oder Mengenangaben angehängt und beschreibt eine gleichmäßige Verteilung oder schrittweise Veränderung.',
          examples: [
            { jp: '一人に二枚ずつ配ってください。', romaji: 'Hitori ni nimai zutsu kubatte kudasai.', de: 'Bitte verteilen Sie an jede Person je zwei Blätter.' },
            { jp: '毎日少しずつ勉強しています。', romaji: 'Mainichi sukoshi zutsu benkyō shite imasu.', de: 'Ich lerne jeden Tag Stück für Stück.' },
          ],
          tip: '～ずつ hängt oft direkt an Zahlen oder Mengen: 一つずつ, 三人ずつ, 少しずつ.'
        },
        {
          heading: '～など und ～とか — Beispiele nennen',
          text: '<strong>～など</strong> heißt „zum Beispiel, und so weiter“ und klingt eher neutral oder etwas formeller. <strong>～とか</strong> wirkt gesprochener und lockerer. Beide zeigen, dass die Aufzählung nicht vollständig ist.',
          examples: [
            { jp: '週末は本を読んだり、映画を見たり、散歩したりします。', romaji: 'Shūmatsu wa hon o yondari, eiga o mitari, sanpo shitari shimasu.', de: 'Am Wochenende lese ich, schaue Filme, gehe spazieren und so weiter.' },
            { jp: '果物では、りんごやバナナなどが好きです。', romaji: 'Kudamono de wa, ringo ya banana nado ga suki desu.', de: 'Von Früchten mag ich zum Beispiel Äpfel und Bananen.' },
            { jp: '休みの日は映画とかゲームとかしています。', romaji: 'Yasumi no hi wa eiga toka gēmu toka shite imasu.', de: 'An freien Tagen mache ich so Sachen wie Filme schauen oder spielen.' },
          ],
          tip: 'など wirkt etwas geordneter, とか spontaner. Für Dialoge und Hörverstehen ist とか besonders wichtig.'
        }
      ]
    },

    // ===================== LEKTION 106 =====================
    {
      id: 'lesson-106',
      number: 106,
      title: '～みたいだ・～そうだ',
      subtitle: 'Aussehen und Hörensagen — zwei ähnliche, aber verschiedene Muster',
      level: 'N4',
      intro: 'Diese beiden Formen werden von Lernenden oft verwechselt, weil beide etwas Nicht-Faktisches ausdrücken. Trotzdem haben sie unterschiedliche Quellen: ～みたいだ ist ein Eindruck oder Vergleich, ～そうだ kann auf N4 besonders als Hörensagen auftreten.',
      sections: [
        {
          heading: '～みたいだ — „scheint wie“, „sieht aus wie“',
          text: '<strong>～みたいだ</strong> drückt einen Eindruck, Vergleich oder subjektive Vermutung aus. Es klingt gesprochener als ようだ und ist im Alltag sehr häufig. Es kann sich auf Beobachtung oder Gefühl stützen.',
          examples: [
            { jp: 'あの人は先生みたいです。', romaji: 'Ano hito wa sensei mitai desu.', de: 'Diese Person sieht aus wie ein Lehrer.' },
            { jp: '外は雨みたいです。', romaji: 'Soto wa ame mitai desu.', de: 'Draußen scheint es zu regnen.' },
            { jp: 'このパン、ケーキみたいに甘いです。', romaji: 'Kono pan, kēki mitai ni amai desu.', de: 'Dieses Brot ist süß wie Kuchen.' },
          ],
          tip: '～みたいだ ist oft subjektiv und alltagssprachlich. Es ist nützlich, wenn man nicht hart behaupten will.'
        },
        {
          heading: '～そうだ — Hörensagen',
          text: 'Das <strong>伝聞-そうだ</strong> bedeutet „ich habe gehört, dass ...“. Es basiert also auf Information von anderen, nicht auf eigener Beobachtung. Für N4 ist wichtig, dieses そうだ vom Aussehens-そう zu trennen.',
          examples: [
            { jp: '天気予報によると、明日は暑いそうです。', romaji: 'Tenki yohō ni yoru to, ashita wa atsui sō desu.', de: 'Laut Wetterbericht soll es morgen heiß werden.' },
            { jp: '田中さんは来月結婚するそうです。', romaji: 'Tanaka-san wa raigetsu kekkon suru sō desu.', de: 'Ich habe gehört, dass Tanaka nächsten Monat heiratet.' },
            { jp: 'この店のラーメンはおいしいそうです。', romaji: 'Kono mise no rāmen wa oishii sō desu.', de: 'Ich habe gehört, dass das Ramen in diesem Laden gut sein soll.' },
          ],
          tip: 'Prüfungsrelevant: Beim Hörensagen-そう bleibt die Satzform vor そう meist unverändert. Beim Aussehens-そう wird anders gebildet, zum Beispiel おいしそう.'
        }
      ]
    },

    // ===================== LEKTION 107 =====================
    {
      id: 'lesson-107',
      number: 107,
      title: '～たがる・～ようとする',
      subtitle: 'Wunsch anderer Personen und der Versuch, etwas zu tun',
      level: 'N4',
      intro: 'Mit ～たい drückt man den eigenen Wunsch aus. Sobald es um den Wunsch anderer geht, wird auf N4 meist ～たがる wichtig. ～ようとする wiederum beschreibt den Versuch oder den unmittelbar bevorstehenden Beginn einer Handlung.',
      sections: [
        {
          heading: '～たがる — der Wunsch einer anderen Person',
          text: 'Da man nicht direkt in den Kopf anderer Menschen schauen kann, nutzt man für den Wunsch einer dritten Person oft <strong>Verb-Stamm + たがる</strong>. Die Form beschreibt beobachtbares Verhalten oder eine erkennbare Tendenz.',
          examples: [
            { jp: '弟は新しいゲームをほしがっています。', romaji: 'Otōto wa atarashii gēmu o hoshigatte imasu.', de: 'Mein kleiner Bruder will unbedingt ein neues Spiel.' },
            { jp: '子どもたちは外で遊びたがっています。', romaji: 'Kodomotachi wa soto de asobitagatte imasu.', de: 'Die Kinder wollen draußen spielen.' },
            { jp: '彼は一人で行きたがりません。', romaji: 'Kare wa hitori de ikitagarimasen.', de: 'Er will nicht allein gehen.' },
          ],
          tip: 'Für die eigene Person benutzt man normalerweise ～たい, nicht ～たがる.'
        },
        {
          heading: '～ようとする — versuchen / gerade dabei sein',
          text: 'Mit <strong>Verb in der Volitionalform + とする</strong> beschreibt man, dass jemand etwas versucht oder kurz davor ist, etwas zu tun. Die Struktur ist häufig in Erzählungen und Situationen, in denen eine Handlung beinahe beginnt.',
          examples: [
            { jp: 'ドアを開けようとしましたが、開きませんでした。', romaji: 'Doa o akeyō to shimashita ga, akimasen deshita.', de: 'Ich habe versucht, die Tür zu öffnen, aber sie ging nicht auf.' },
            { jp: '出かけようとしたとき、電話が鳴りました。', romaji: 'Dekakeyō to shita toki, denwa ga narimashita.', de: 'Als ich gerade losgehen wollte, klingelte das Telefon.' },
            { jp: '猫が魚を食べようとしています。', romaji: 'Neko ga sakana o tabeyō to shite imasu.', de: 'Die Katze ist gerade dabei, den Fisch fressen zu wollen.' },
          ],
          tip: 'Typischer N4-Effekt: „gerade im Begriff sein“. Besonders oft erscheint ～ようとしたとき.'
        }
      ]
    },

    // ===================== LEKTION 108 =====================
    {
      id: 'lesson-108',
      number: 108,
      title: '～はずがない・～せいで・～おかげで',
      subtitle: 'Starke Schlussfolgerung und Ursache — negativ oder positiv',
      level: 'N4',
      intro: 'Diese drei Muster helfen, Schlussfolgerungen und Ursachen differenziert auszudrücken. ～はずがない verneint eine Erwartung stark, ～せいで nennt eine negative Ursache, ～おかげで eine positive. Genau diese Nuancen sind auf N4 wichtig.',
      sections: [
        {
          heading: '～はずがない — „das kann unmöglich so sein“',
          text: 'Mit <strong>Satz + はずがない</strong> sagt der Sprecher, dass etwas nach seiner Überzeugung unmöglich ist. Die Form ist stärker als eine bloße Verneinung und baut auf Erwartung oder Logik auf.',
          examples: [
            { jp: 'あのまじめな人がうそをつくはずがありません。', romaji: 'Ano majime na hito ga uso o tsuku hazu ga arimasen.', de: 'Es ist ausgeschlossen, dass diese ernsthafte Person lügt.' },
            { jp: '今日は日曜日ですから、銀行が開いているはずがないです。', romaji: 'Kyō wa nichiyōbi desu kara, ginkō ga aite iru hazu ga nai desu.', de: 'Heute ist Sonntag, also kann die Bank unmöglich offen sein.' },
          ],
          tip: 'Die Form basiert auf einer klaren Erwartung. Sie klingt stärker als でしょう or と思います.'
        },
        {
          heading: '～せいで und ～おかげで — negative und positive Ursache',
          text: '<strong>～せいで</strong> markiert eine negative Ursache: „wegen ... leider“. <strong>～おかげで</strong> markiert eine positive Ursache: „dank ...“. Inhaltlich sind sie Gegenspieler und werden oft zusammen gelernt.',
          examples: [
            { jp: '雨のせいで、試合が中止になりました。', romaji: 'Ame no sei de, shiai ga chūshi ni narimashita.', de: 'Wegen des Regens wurde das Spiel abgesagt.' },
            { jp: '寝不足のせいで、頭が痛いです。', romaji: 'Nebusoku no sei de, atama ga itai desu.', de: 'Wegen Schlafmangels habe ich Kopfschmerzen.' },
            { jp: '先生のおかげで、日本語が好きになりました。', romaji: 'Sensei no okage de, Nihongo ga suki ni narimashita.', de: 'Dank meines Lehrers habe ich Japanisch mögen gelernt.' },
          ],
          tip: 'Wenn die Folge gut ist, passt せいで fast nie. Wenn die Folge schlecht ist, passt おかげで fast nie. Genau diese Wertung ist der Kern.'
        }
      ]
    },

    // ===================== LEKTION 109 =====================
    {
      id: 'lesson-109',
      number: 109,
      title: 'ようだ・らしい・みたいだ・そうだ',
      subtitle: 'N3-Kontrast — Eindruck, Hörensagen, typische Eigenschaft',
      level: 'N3',
      intro: 'Diese vier Formen tauchen schon früher auf, aber erst auf N3 muss man sie sauber gegeneinander abgrenzen können. Alle drücken Unsicherheit oder indirekte Information aus, aber sie tun das aus unterschiedlichen Quellen und mit unterschiedlicher Nuance.',
      sections: [
        {
          heading: 'ようだ und みたいだ — Eindruck und Vergleich',
          text: '<strong>ようだ</strong> klingt neutraler und etwas schriftlicher, <strong>みたいだ</strong> gesprochener und subjektiver. Beide drücken einen Eindruck, Vergleich oder eine aus Beobachtung abgeleitete Vermutung aus. Inhaltlich sind sie oft nah, stilistisch aber nicht identisch.',
          examples: [
            { jp: '外は雨のようです。', romaji: 'Soto wa ame no yō desu.', de: 'Draußen scheint es zu regnen.' },
            { jp: '彼は本当に先生みたいです。', romaji: 'Kare wa hontō ni sensei mitai desu.', de: 'Er wirkt wirklich wie ein Lehrer.' },
            { jp: 'この町は昔より静かなようだ。', romaji: 'Kono machi wa mukashi yori shizuka na yō da.', de: 'Diese Stadt scheint ruhiger zu sein als früher.' },
          ],
          tip: 'ようだ passt besser in erklärende oder schriftlichere Sätze, みたいだ besser in lockere Gespräche.'
        },
        {
          heading: 'らしい — Hörensagen oder typische Eigenschaft',
          text: '<strong>らしい</strong> hat zwei Hauptfunktionen: Es kann Hörensagen ausdrücken („anscheinend“) oder eine typische Eigenschaft („typisch für“) markieren. Gerade diese Doppelfunktion macht らしい zu einem typischen N3-Fall.',
          examples: [
            { jp: '田中さんは今日は来ないらしいです。', romaji: 'Tanaka-san wa kyō wa konai rashii desu.', de: 'Anscheinend kommt Tanaka heute nicht.' },
            { jp: 'あの人は本当に子どもらしいですね。', romaji: 'Ano hito wa hontō ni kodomo rashii desu ne.', de: 'Diese Person ist wirklich sehr kindlich / typisch Kind.' },
            { jp: '春らしい天気になりました。', romaji: 'Haru rashii tenki ni narimashita.', de: 'Es ist frühlingshaft geworden.' },
          ],
          tip: 'Wenn らしい „typisch“ bedeutet, ist es nicht bloß Vermutung, sondern Charakterisierung.'
        },
        {
          heading: 'そうだ — Hörensagen vs. Aussehen',
          text: '<strong>そうだ</strong> bleibt eine typische Verwechslungsstelle. Als Hörensagen bedeutet es „ich habe gehört“. Als 様態-そう beschreibt es den sichtbaren Eindruck: „sieht ... aus“. Beide Formen klingen gleich, werden aber anders gebildet und anders begründet.',
          examples: [
            { jp: 'ニュースによると、台風が来るそうです。', romaji: 'Nyūsu ni yoru to, taifū ga kuru sō desu.', de: 'Laut Nachrichten soll ein Taifun kommen.' },
            { jp: 'このケーキはおいしそうです。', romaji: 'Kono kēki wa oishisō desu.', de: 'Dieser Kuchen sieht lecker aus.' },
            { jp: '彼はとても疲れていそうだ。', romaji: 'Kare wa totemo tsukarete isō da.', de: 'Er sieht sehr müde aus.' },
          ],
          tip: 'N3-relevant ist nicht nur die Einzelbedeutung, sondern die sichere Unterscheidung zwischen Quelle der Information und wahrgenommener Erscheinung.'
        }
      ]
    },

    // ===================== LEKTION 110 =====================
    {
      id: 'lesson-110',
      number: 110,
      title: 'わけだ・わけではない・ということだ',
      subtitle: 'Schlussfolgerung und Umformulierung — etwas logisch einordnen',
      level: 'N3',
      intro: 'Auf N3 wird Sprache abstrakter. Man sagt nicht mehr nur, was passiert, sondern erklärt, was logisch daraus folgt, was damit gemeint ist oder was gerade nicht pauschal behauptet werden soll. Genau dafür sind わけだ, わけではない und ということだ zentral.',
      sections: [
        {
          heading: 'わけだ — „das heißt also“, „kein Wunder“',
          text: '<strong>わけだ</strong> drückt eine logische Folgerung oder Einsicht aus. Der Sprecher ordnet eine Information ein und macht klar: Wenn das stimmt, ist das Ergebnis verständlich oder logisch.',
          examples: [
            { jp: '毎日三時間勉強しているなら、上手になるわけだ。', romaji: 'Mainichi sanjikan benkyō shite iru nara, jōzu ni naru wake da.', de: 'Wenn du jeden Tag drei Stunden lernst, ist es logisch, dass du besser wirst.' },
            { jp: '今日は祝日です。だから銀行が閉まっているわけです。', romaji: 'Kyō wa shukujitsu desu. Dakara ginkō ga shimatte iru wake desu.', de: 'Heute ist Feiertag. Deshalb ist die Bank natürlich geschlossen.' },
          ],
          tip: 'わけだ ist nicht bloß „also“, sondern eine begründete logische Einordnung.'
        },
        {
          heading: 'わけではない — nicht unbedingt / nicht pauschal',
          text: 'Mit <strong>～わけではない</strong> grenzt man eine Aussage ein: „es ist nicht so, dass ...“ oder „nicht unbedingt“. Diese Struktur ist typisch, wenn man pauschale Schlussfolgerungen zurücknimmt.',
          examples: [
            { jp: '高いものが全部いいわけではありません。', romaji: 'Takai mono ga zenbu ii wake de wa arimasen.', de: 'Es ist nicht so, dass alles Teure gut ist.' },
            { jp: '日本人だからといって、みんな寿司が好きなわけではない。', romaji: 'Nihonjin da kara to itte, minna sushi ga suki na wake de wa nai.', de: 'Nur weil jemand Japaner ist, heißt das nicht, dass alle Sushi mögen.' },
          ],
          tip: 'わけではない verneint oft nicht den ganzen Inhalt, sondern eine zu starke Verallgemeinerung.'
        },
        {
          heading: 'ということだ — Hörensagen oder Zusammenfassung',
          text: '<strong>ということだ</strong> kann Information wiedergeben („es heißt, dass ...“) oder eine Aussage zusammenfassend umformulieren („das bedeutet also ...“). Auf N3 muss man beide Lesarten aus dem Kontext erkennen.',
          examples: [
            { jp: '天気予報では、明日は雪だということです。', romaji: 'Tenki yohō de wa, ashita wa yuki da to iu koto desu.', de: 'Laut Wetterbericht soll es morgen schneien.' },
            { jp: '電車が止まった。つまり、今日は会社に遅れるということだ。', romaji: 'Densha ga tomatta. Tsumari, kyō wa kaisha ni okureru to iu koto da.', de: 'Der Zug ist stehen geblieben. Das heißt also, dass ich heute zu spät zur Arbeit komme.' },
          ],
          tip: 'Wenn ということだ wie indirekte Rede wirkt, ist es Hörensagen. Wenn es etwas aus Vorigem ableitet, ist es Zusammenfassung oder Schlussfolgerung.'
        }
      ]
    },

    // ===================== LEKTION 111 =====================
    {
      id: 'lesson-111',
      number: 111,
      title: 'うちに・間に・たびに',
      subtitle: 'N3-Zeitmuster — während, solange, jedes Mal wenn',
      level: 'N3',
      intro: 'Diese drei Formen beziehen sich alle auf wiederkehrende oder begrenzte Zeiträume, aber sie funktionieren nicht gleich. Auf N3 geht es darum, fein zu unterscheiden, ob sich innerhalb eines Zeitfensters etwas ändert, ob etwas während eines Zustands geschieht oder ob jede Wiederholung eines Ereignisses gemeint ist.',
      sections: [
        {
          heading: 'うちに — solange noch, bevor sich etwas ändert',
          text: '<strong>うちに</strong> beschreibt ein Zeitfenster, in dem man etwas tun sollte, bevor sich die Situation verändert. Oft steckt eine Idee von „solange noch ...“ oder „bevor es zu spät ist“ darin.',
          examples: [
            { jp: '若いうちに、いろいろ経験したほうがいい。', romaji: 'Wakai uchi ni, iroiro keiken shita hō ga ii.', de: 'Solange man jung ist, sollte man verschiedene Erfahrungen machen.' },
            { jp: '熱いうちに食べてください。', romaji: 'Atsui uchi ni tabete kudasai.', de: 'Bitte iss es, solange es noch heiß ist.' },
          ],
          tip: 'うちに enthält oft einen impliziten Wandel: später ist die Gelegenheit vorbei oder die Bedingungen ändern sich.'
        },
        {
          heading: '間に — während eines Zeitraums',
          text: '<strong>間に</strong> markiert ein Ereignis oder eine Handlung, die innerhalb eines laufenden Zeitraums stattfindet. Der Fokus liegt stärker auf dem Zeitraum selbst als bei うちに.',
          examples: [
            { jp: '留守の間に、荷物が届きました。', romaji: 'Rusu no aida ni, nimotsu ga todokimashita.', de: 'Während ich weg war, wurde ein Paket geliefert.' },
            { jp: '日本に住んでいる間に、たくさん友だちができました。', romaji: 'Nihon ni sunde iru aida ni, takusan tomodachi ga dekimashita.', de: 'Während ich in Japan lebte, habe ich viele Freunde gefunden.' },
          ],
          tip: 'Wenn ein konkretes Ereignis mitten in einem Zeitraum passiert, ist 間に oft die natürliche Wahl.'
        },
        {
          heading: 'たびに — jedes Mal wenn',
          text: '<strong>たびに</strong> drückt Wiederholung aus: Immer wenn X passiert, folgt Y. Es ist regelmäßiger und allgemeiner als ein einmaliger Zeitzusammenhang.',
          examples: [
            { jp: 'この歌を聞くたびに、学生時代を思い出します。', romaji: 'Kono uta o kiku tabi ni, gakusei jidai o omoidashimasu.', de: 'Jedes Mal, wenn ich dieses Lied höre, denke ich an meine Studienzeit.' },
            { jp: '会うたびに、彼は元気になります。', romaji: 'Au tabi ni, kare wa genki ni narimasu.', de: 'Jedes Mal, wenn wir uns treffen, wird er besser gelaunt.' },
          ],
          tip: 'たびに beschreibt keine einmalige Situation, sondern ein wiederholtes Muster.'
        }
      ]
    },

    // ===================== LEKTION 112 =====================
    {
      id: 'lesson-112',
      number: 112,
      title: 'こと・の の使い分け',
      subtitle: 'Nominalisierung auf N3 — abstrakt, konkret, subjektiv',
      level: 'N3',
      intro: 'Sowohl こと als auch の können aus einem Satzteil ein Nomen machen. Auf N5/N4 reicht oft ein grobes Gefühl, aber auf N3 muss man präziser werden: Wann klingt こと natürlicher, wann の, und was ändert sich an Ton und Perspektive?',
      sections: [
        {
          heading: 'こと — abstrakt, allgemein, formeller',
          text: '<strong>こと</strong> wirkt abstrakter und wird oft für Regeln, Tatsachen, Konzepte oder formellere Aussagen verwendet. Es passt gut, wenn die Handlung als Idee oder Sachverhalt behandelt wird.',
          examples: [
            { jp: '外国語を学ぶことは大切です。', romaji: 'Gaikokugo o manabu koto wa taisetsu desu.', de: 'Es ist wichtig, Fremdsprachen zu lernen.' },
            { jp: '約束を守ることが必要です。', romaji: 'Yakusoku o mamoru koto ga hitsuyō desu.', de: 'Es ist notwendig, Versprechen zu halten.' },
          ],
          tip: 'In Regeln, Vorschriften und allgemeinen Aussagen ist こと oft natürlicher als の.'
        },
        {
          heading: 'の — konkreter, wahrnehmbarer, persönlicher',
          text: '<strong>の</strong> wirkt konkreter und näher an einem beobachtbaren Ereignis. Es wird oft benutzt, wenn es um direkte Wahrnehmung, persönliche Erfahrung oder emotional nähere Situationen geht.',
          examples: [
            { jp: '子どもが公園で遊んでいるのを見ました。', romaji: 'Kodomo ga kōen de asonde iru no o mimashita.', de: 'Ich habe gesehen, wie Kinder im Park spielen.' },
            { jp: '彼が笑うのが好きです。', romaji: 'Kare ga warau no ga suki desu.', de: 'Ich mag es, wenn er lacht.' },
          ],
          tip: 'Bei Verben der Wahrnehmung wie 見る, 聞く, 感じる ist の sehr häufig.'
        },
        {
          heading: 'Grenzfälle und Stilgefühl',
          text: 'In manchen Sätzen sind beide möglich, aber nicht mit exakt demselben Ton. こと klingt oft sachlicher oder formeller, の persönlicher oder unmittelbarer. Genau dieses Stilgefühl wird ab N3 wichtig.',
          examples: [
            { jp: '日本語を勉強することが楽しいです。', romaji: 'Nihongo o benkyō suru koto ga tanoshii desu.', de: 'Japanisch zu lernen macht Spaß. (etwas sachlicher)' },
            { jp: '日本語を勉強するのが楽しいです。', romaji: 'Nihongo o benkyō suru no ga tanoshii desu.', de: 'Japanisch zu lernen macht Spaß. (etwas persönlicher)' },
          ],
          tip: 'Die grammatische Möglichkeit allein reicht nicht. Auf N3 zählt, welche Form in der Situation natürlicher klingt.'
        }
      ]
    },

    // ===================== LEKTION 113 =====================
    {
      id: 'lesson-113',
      number: 113,
      title: '受け身・使役・使役受け身',
      subtitle: 'N3-Systematik — etwas erleiden, veranlassen, dazu gezwungen werden',
      level: 'N3',
      intro: 'Passiv und Kausativ kennt man schon aus N4. Auf N3 reicht das aber nicht mehr. Jetzt geht es darum, die drei verwandten Systeme zusammen zu sehen: Passiv, Kausativ und Kausativ-Passiv. Wer diese Beziehungen versteht, macht weniger Form- und Bedeutungsfehler.',
      sections: [
        {
          heading: '受け身 — etwas erfahren oder betroffen sein',
          text: 'Die Passivform beschreibt nicht nur „etwas wird getan“, sondern im Japanischen oft auch, dass jemand von einer Handlung betroffen ist. Diese Betroffenheit ist für das japanische Passiv zentral.',
          examples: [
            { jp: '私は先生にほめられました。', romaji: 'Watashi wa sensei ni homeraremashita.', de: 'Ich wurde vom Lehrer gelobt.' },
            { jp: '弟にケーキを食べられました。', romaji: 'Otōto ni kēki o taberaremashita.', de: 'Mein kleiner Bruder hat mir den Kuchen weggegessen.' },
          ],
          tip: 'Gerade das „Leidenspassiv“ ist ein klassischer N3-Punkt: Der Sprecher ist betroffen, auch wenn die Handlung nicht direkt auf ihn gerichtet ist.'
        },
        {
          heading: '使役 — jemanden etwas tun lassen / veranlassen',
          text: 'Mit der Kausativform veranlasst oder erlaubt man, dass jemand etwas tut. Ob eher „lassen“ oder „zwingen“ gemeint ist, hängt stark vom Kontext ab.',
          examples: [
            { jp: '先生は学生に本を読ませました。', romaji: 'Sensei wa gakusei ni hon o yomasemashita.', de: 'Der Lehrer ließ die Schüler ein Buch lesen.' },
            { jp: '母は子どもを早く寝させました。', romaji: 'Haha wa kodomo o hayaku nesasemashita.', de: 'Die Mutter ließ das Kind früh schlafen gehen.' },
          ],
          tip: 'Bei Kausativsätzen ist die Rollenverteilung wichtig: Wer veranlasst, wer handelt tatsächlich?'
        },
        {
          heading: '使役受け身 — dazu gezwungen werden',
          text: 'Die Kausativ-Passivform verbindet beide Ideen: Jemand wird dazu gebracht oder gezwungen, etwas zu tun. Sie ist formell komplexer, aber in N3-Lesetexten und Hörverstehen sehr relevant.',
          examples: [
            { jp: '私は父に野菜を食べさせられました。', romaji: 'Watashi wa chichi ni yasai o tabesaseraremashita.', de: 'Mein Vater zwang mich dazu, Gemüse zu essen.' },
            { jp: '学生たちは毎日漢字を書かせられています。', romaji: 'Gakuseitachi wa mainichi kanji o kakaserarete imasu.', de: 'Die Studenten werden jeden Tag dazu gebracht, Kanji zu schreiben.' },
          ],
          tip: 'N3-Ziel ist nicht nur die Bildung, sondern das sichere Erkennen der Beziehung zwischen den drei Formen und ihrer jeweiligen Perspektive.'
        }
      ]
    },

    // ===================== LEKTION 114 =====================
    {
      id: 'lesson-114',
      number: 114,
      title: 'ものの・にもかかわらず・くせに',
      subtitle: 'Konzessive N3-Muster — obwohl, trotz, und trotzdem mit Haltung',
      level: 'N3',
      intro: 'Alle drei Formen verbinden zwei Inhalte, die nicht gut zusammenpassen: Etwas gilt, aber das erwartete Ergebnis tritt nicht ein. Auf N3 muss man jedoch mehr können als nur „obwohl“ übersetzen. Entscheidend sind Stil, Stärke und Haltung des Sprechers.',
      sections: [
        {
          heading: 'ものの — formell und zurückhaltend',
          text: '<strong>ものの</strong> bedeutet „zwar ... aber“ oder „obwohl“, klingt aber eher schriftlich und zurückhaltend. Es passt gut zu sachlichen Texten, Erklärungen und formelleren Aussagen, bei denen der Sprecher nüchtern bleibt.',
          examples: [
            { jp: '日本語は勉強しているものの、まだ十分に話せません。', romaji: 'Nihongo wa benkyō shite iru mono no, mada jūbun ni hanasemasen.', de: 'Ich lerne zwar Japanisch, kann es aber noch nicht gut genug sprechen.' },
            { jp: '春になったものの、まだ寒い日が続いています。', romaji: 'Haru ni natta mono no, mada samui hi ga tsuzuite imasu.', de: 'Es ist zwar Frühling geworden, aber die kalten Tage dauern noch an.' },
          ],
          tip: 'ものの klingt eher beobachtend als emotional. Für Vorwürfe ist es fast nie die beste Wahl.'
        },
        {
          heading: 'にもかかわらず — trotz, entgegen der Erwartung',
          text: '<strong>にもかかわらず</strong> ist stärker und formeller. Es markiert einen klaren Widerspruch zwischen Tatsache und Ergebnis. Der Ausdruck passt besonders gut in schriftliche Sprache, Berichte und argumentierende Texte.',
          examples: [
            { jp: '雨にもかかわらず、多くの人が来ました。', romaji: 'Ame ni mo kakawarazu, ōku no hito ga kimashita.', de: 'Trotz des Regens sind viele Leute gekommen.' },
            { jp: '彼は病気だったにもかかわらず、仕事を続けた。', romaji: 'Kare wa byōki datta ni mo kakawarazu, shigoto o tsuzuketa.', de: 'Obwohl er krank war, arbeitete er weiter.' },
          ],
          tip: 'にもかかわらず ist sachlich stark und eher schriftsprachlich. Es klingt schwerer als のに.'
        },
        {
          heading: 'くせに — trotz ...! mit Kritik oder Ärger',
          text: '<strong>くせに</strong> bedeutet ebenfalls „obwohl“, trägt aber fast immer eine negative Haltung des Sprechers: Vorwurf, Ärger, Kritik oder Spott. Genau diese emotionale Färbung macht くせに prüfungsrelevant.',
          examples: [
            { jp: '知らないくせに、知っているふりをしている。', romaji: 'Shiranai kuse ni, shitte iru furi o shite iru.', de: 'Obwohl er es nicht weiß, tut er so, als wüsste er es.' },
            { jp: '彼は学生のくせに、毎日高い店で食べている。', romaji: 'Kare wa gakusei no kuse ni, mainichi takai mise de tabete iru.', de: 'Obwohl er Student ist, isst er jeden Tag in teuren Restaurants.' },
          ],
          tip: 'くせに ist subjektiv und oft scharf. In höflichen Situationen sollte man vorsichtig damit sein.'
        }
      ]
    },

    // ===================== LEKTION 115 =====================
    {
      id: 'lesson-115',
      number: 115,
      title: 'ところだ・ところで・ところを',
      subtitle: 'N3-Zeitpunkt und Situation — gerade, in dem Moment, obwohl gerade',
      level: 'N3',
      intro: 'Die ところ-Gruppe gehört zu den klassischen N3-Stolpersteinen. Die Formen sehen ähnlich aus, drücken aber unterschiedliche Momente, Übergänge und situative Einbettungen aus. Genau hier reicht reines Auswendiglernen nicht mehr.',
      sections: [
        {
          heading: '～ところだ — kurz vor, gerade dabei, gerade fertig',
          text: '<strong>ところだ</strong> markiert den Zeitpunkt einer Handlung sehr präzise. Wörterbuchform + ところだ bedeutet „kurz davor sein“, ているところだ „gerade dabei sein“, たところだ „gerade abgeschlossen haben“.',
          examples: [
            { jp: 'これから出かけるところです。', romaji: 'Kore kara dekakeru tokoro desu.', de: 'Ich bin gerade im Begriff, auszugehen.' },
            { jp: '今、昼ご飯を食べているところです。', romaji: 'Ima, hirugohan o tabete iru tokoro desu.', de: 'Ich esse gerade Mittag.' },
            { jp: 'さっき家に帰ったところです。', romaji: 'Sakki ie ni kaetta tokoro desu.', de: 'Ich bin gerade eben nach Hause gekommen.' },
          ],
          tip: 'Auf N3 ist wichtig, dass jede Verbform vor ところ einen anderen Zeitpunkt markiert.'
        },
        {
          heading: '～ところで — selbst wenn / übrigens / genau dann',
          text: '<strong>ところで</strong> hat mehrere Funktionen, die man aus dem Kontext erkennen muss. Als Satzverbindung heißt es oft „übrigens“. In Mustern wie ～たところで bedeutet es „selbst wenn ...“, oft mit der Nuance, dass das Ergebnis wenig bringt.',
          examples: [
            { jp: '今から急いだところで、もう間に合わない。', romaji: 'Ima kara isoida tokoro de, mō maniawanai.', de: 'Selbst wenn wir uns jetzt beeilen, schaffen wir es nicht mehr rechtzeitig.' },
            { jp: 'ところで、来週の会議は何時ですか。', romaji: 'Tokoro de, raishū no kaigi wa nanji desu ka.', de: 'Übrigens, um wie viel Uhr ist die Besprechung nächste Woche?' },
          ],
          tip: 'Die Funktion „übrigens“ ist sehr häufig im Gespräch, die Konditionalbedeutung eher typisch für N3-Grammatikfragen.'
        },
        {
          heading: '～ところを — obwohl gerade / in dem Moment, in dem',
          text: '<strong>ところを</strong> beschreibt eine Situation, in der jemand gerade beschäftigt oder in einem bestimmten Zustand ist, und dann etwas anderes passiert. Häufig klingt eine leichte Entschuldigung oder Rücksichtnahme mit.',
          examples: [
            { jp: 'お忙しいところを、ありがとうございます。', romaji: 'Oisogashii tokoro o, arigatō gozaimasu.', de: 'Vielen Dank, obwohl Sie gerade beschäftigt sind.' },
            { jp: '寝ているところを起こしてしまって、すみません。', romaji: 'Nete iru tokoro o okoshite shimatte, sumimasen.', de: 'Entschuldigung, dass ich dich geweckt habe, obwohl du gerade geschlafen hast.' },
          ],
          tip: 'ところを ist oft in höflichen Formeln zu finden und beschreibt ein störendes Eingreifen in eine laufende Situation.'
        }
      ]
    },

    // ===================== LEKTION 116 =====================
    {
      id: 'lesson-116',
      number: 116,
      title: 'べきだ・わけにはいかない・ざるをえない',
      subtitle: 'Pflicht, Unmöglichkeit, äußerer Zwang — drei Arten von „müssen“',
      level: 'N3',
      intro: 'Auf N3 reicht ein einfaches ～なければならない nicht mehr. Jetzt muss man unterscheiden, ob etwas moralisch geboten ist, ob man etwas sozial oder situativ nicht tun kann oder ob man praktisch keine Wahl hat. Diese drei Muster decken genau diese Unterschiede ab.',
      sections: [
        {
          heading: 'べきだ — man sollte, es wäre richtig',
          text: '<strong>べきだ</strong> drückt eine normative Bewertung aus: Etwas ist moralisch, logisch oder sozial gesehen das Richtige. Es klingt stärker und wertender als ほうがいい.',
          examples: [
            { jp: '約束は守るべきです。', romaji: 'Yakusoku wa mamoru beki desu.', de: 'Versprechen sollte man halten.' },
            { jp: 'もっと早く相談するべきだった。', romaji: 'Motto hayaku sōdan suru beki datta.', de: 'Ich hätte früher Rat einholen sollen.' },
          ],
          tip: 'べきだ ist oft allgemeiner und normativer als ein einfacher Rat. Es klingt schnell stark oder kritisch.'
        },
        {
          heading: 'わけにはいかない — man kann nicht einfach ...',
          text: '<strong>～わけにはいかない</strong> bedeutet, dass man etwas aus sozialen, moralischen oder situativen Gründen nicht tun kann. Nicht weil es physisch unmöglich wäre, sondern weil die Umstände es nicht erlauben.',
          examples: [
            { jp: '明日は試験があるから、休むわけにはいかない。', romaji: 'Ashita wa shiken ga aru kara, yasumu wake ni wa ikanai.', de: 'Morgen ist eine Prüfung, also kann ich nicht einfach fehlen.' },
            { jp: 'みんなが働いているのに、私だけ帰るわけにはいきません。', romaji: 'Minna ga hataraite iru noni, watashi dake kaeru wake ni wa ikimasen.', de: 'Alle arbeiten noch, da kann ich nicht einfach als Einziger gehen.' },
          ],
          tip: 'Der Kern ist sozialer oder innerer Zwang, nicht reine Unmöglichkeit.'
        },
        {
          heading: 'ざるをえない — man ist gezwungen',
          text: '<strong>～ざるをえない</strong> ist eine formellere Struktur für „man kommt nicht umhin, man muss wohl“. Sie drückt aus, dass äußere Umstände praktisch keine andere Wahl lassen.',
          examples: [
            { jp: '電車が止まったので、タクシーを使わざるをえなかった。', romaji: 'Densha ga tomatta node, takushī o tsukawazaru o enakatta.', de: 'Da der Zug stehen geblieben ist, musste ich wohl ein Taxi nehmen.' },
            { jp: 'この状況では、計画を変えざるをえません。', romaji: 'Kono jōkyō de wa, keikaku o kae zaru o emasen.', de: 'In dieser Situation bleibt uns nichts anderes übrig, als den Plan zu ändern.' },
          ],
          tip: 'ざるをえない wirkt formeller als なければならない und betont eher den Zwang durch Umstände als eine Regel.'
        }
      ]
    },

    // ===================== LEKTION 117 =====================
    {
      id: 'lesson-117',
      number: 117,
      title: 'あまり～ない・ばかりか・どころか',
      subtitle: 'Grad und Kontrast — nicht besonders, nicht nur, ganz im Gegenteil',
      level: 'N3',
      intro: 'Diese drei Muster arbeiten alle mit Erwartung und Abweichung, aber auf sehr unterschiedliche Weise. あまり～ない schwächt eine Aussage ab, ばかりか erweitert sie überraschend, und どころか kehrt die Erwartung oft komplett um. Genau deshalb sind sie typische N3-Kontraststrukturen.',
      sections: [
        {
          heading: 'あまり～ない — nicht besonders, nicht viel',
          text: '<strong>あまり + negative Form</strong> bedeutet „nicht besonders“ oder „nicht viel“. Es wirkt meist weicher als eine harte Verneinung und beschreibt einen niedrigen Grad statt eines absoluten Neins.',
          examples: [
            { jp: '最近、あまりテレビを見ません。', romaji: 'Saikin, amari terebi o mimasen.', de: 'In letzter Zeit schaue ich nicht besonders viel fern.' },
            { jp: 'この料理はあまり好きじゃありません。', romaji: 'Kono ryōri wa amari suki ja arimasen.', de: 'Dieses Gericht mag ich nicht besonders.' },
            { jp: '今日はあまり寒くないですね。', romaji: 'Kyō wa amari samukunai desu ne.', de: 'Heute ist es nicht besonders kalt, oder?' },
          ],
          tip: 'あまり steht klassisch mit einer Verneinung. Genau diese Kombination wird oft direkt abgefragt.'
        },
        {
          heading: 'ばかりか — nicht nur ..., sondern sogar',
          text: '<strong>ばかりか</strong> bedeutet „nicht nur ..., sondern auch / sogar“. Es fügt überraschend zusätzliche Information hinzu und klingt etwas gehobener als だけでなく; auch die Nuance ist stärker.',
          examples: [
            { jp: '彼は日本語ばかりか、中国語も話せます。', romaji: 'Kare wa Nihongo bakari ka, Chūgokugo mo hanasemasu.', de: 'Er spricht nicht nur Japanisch, sondern auch Chinesisch.' },
            { jp: 'その店は高いばかりか、サービスも悪い。', romaji: 'Sono mise wa takai bakari ka, sābisu mo warui.', de: 'Dieser Laden ist nicht nur teuer, sondern hat auch schlechten Service.' },
          ],
          tip: 'ばかりか trägt oft eine stärkere Überraschungs- oder Kritiknuance als bloßes „auch“.'
        },
        {
          heading: 'どころか — ganz im Gegenteil',
          text: '<strong>どころか</strong> markiert, dass die Erwartung völlig danebenliegt. Statt „nicht nur“ bedeutet es oft eher „von wegen“ oder „ganz im Gegenteil“. Das Muster ist stark kontrastiv.',
          examples: [
            { jp: '忙しいどころか、今日は一日中ひまです。', romaji: 'Isogashii dokoro ka, kyō wa ichinichijū hima desu.', de: 'Von beschäftigt kann keine Rede sein, ich bin heute den ganzen Tag frei.' },
            { jp: '彼は日本に十年住んでいるから、日本語が下手どころか、とても上手だ。', romaji: 'Kare wa Nihon ni jūnen sunde iru kara, Nihongo ga heta dokoro ka, totemo jōzu da.', de: 'Er lebt seit zehn Jahren in Japan, also ist sein Japanisch ganz im Gegenteil sehr gut.' },
          ],
          tip: 'どころか korrigiert eine falsche Annahme viel stärker als でも oder しかし.'
        }
      ]
    },

    // ===================== LEKTION 118 =====================
    {
      id: 'lesson-118',
      number: 118,
      title: 'に違いない・はずだ・はずがない',
      subtitle: 'Schlussfolgerung auf N3 — sicher, erwartet, unmöglich',
      level: 'N3',
      intro: 'Diese drei Muster bilden eine klare Skala der Schlussfolgerung. はずだ drückt Erwartung aus, に違いない fast sichere Überzeugung, und はずがない verneint eine Erwartung entschieden. Auf N3 ist die feine Abstufung wichtiger als die grobe Übersetzung.',
      sections: [
        {
          heading: 'はずだ — es müsste so sein',
          text: '<strong>はずだ</strong> bedeutet, dass der Sprecher auf Grundlage von Wissen oder Logik erwartet, dass etwas zutrifft. Es ist stark, aber nicht absolut. Die Aussage bleibt eine Schlussfolgerung.',
          examples: [
            { jp: '田中さんは今ごろ家に着いているはずです。', romaji: 'Tanaka-san wa imagoro ie ni tsuite iru hazu desu.', de: 'Tanaka müsste inzwischen zu Hause angekommen sein.' },
            { jp: '今日は日曜日だから、銀行は休みのはずだ。', romaji: 'Kyō wa nichiyōbi da kara, ginkō wa yasumi no hazu da.', de: 'Heute ist Sonntag, also müsste die Bank geschlossen sein.' },
          ],
          tip: 'はずだ ist Erwartung aus Grundwissen, nicht bloß ein vages Gefühl.'
        },
        {
          heading: 'に違いない — es ist sicher so',
          text: '<strong>に違いない</strong> bedeutet „muss unbedingt so sein“ oder „es besteht kaum Zweifel“. Es wirkt stärker und subjektiv überzeugter als はずだ.',
          examples: [
            { jp: 'あの店の前にたくさん人が並んでいる。きっとおいしいに違いない。', romaji: 'Ano mise no mae ni takusan hito ga narande iru. Kitto oishii ni chigainai.', de: 'Vor diesem Laden stehen viele Leute an. Der muss sicher gut sein.' },
            { jp: '彼がそんなことを言ったなら、何か理由があるに違いない。', romaji: 'Kare ga sonna koto o itta nara, nanika riyū ga aru ni chigainai.', de: 'Wenn er so etwas gesagt hat, muss es sicher einen Grund geben.' },
          ],
          tip: 'に違いない klingt oft entschiedener und persönlicher als はずだ.'
        },
        {
          heading: 'はずがない — das kann unmöglich stimmen',
          text: '<strong>はずがない</strong> ist die negative Gegenform zu einer Erwartung. Der Sprecher hält etwas aufgrund von Wissen oder Logik für unmöglich.',
          examples: [
            { jp: 'あの人が約束を忘れるはずがない。', romaji: 'Ano hito ga yakusoku o wasureru hazu ga nai.', de: 'Es ist unmöglich, dass diese Person ein Versprechen vergisst.' },
            { jp: 'まだ九時ですから、店が閉まっているはずがありません。', romaji: 'Mada kuji desu kara, mise ga shimatte iru hazu ga arimasen.', de: 'Es ist erst neun Uhr, also kann der Laden unmöglich schon geschlossen sein.' },
          ],
          tip: 'Die drei Formen sollte man als System lernen: erwartet, sehr sicher, unmöglich.'
        }
      ]
    },

    // ===================== LEKTION 119 =====================
    {
      id: 'lesson-119',
      number: 119,
      title: 'ことは～が・ないことはない・なくはない',
      subtitle: 'Abgeschwächte Einräumung — irgendwie ja, aber nicht ganz',
      level: 'N3',
      intro: 'Diese Strukturen sind typisch N3, weil sie nicht mehr nur Fakten ausdrücken, sondern Haltung, Zurückhaltung und feine Abstufung. Der Sprecher sagt nicht schlicht ja oder nein, sondern räumt etwas ein und relativiert es sofort wieder.',
      sections: [
        {
          heading: 'ことは～が — zwar ..., aber',
          text: '<strong>Verb/Adjektiv + ことは～が</strong> räumt eine Tatsache ein, signalisiert aber direkt, dass noch ein Vorbehalt folgt. Es klingt oft vorsichtig, diplomatisch oder etwas reserviert.',
          examples: [
            { jp: '日本語は分かることは分かりますが、速くは話せません。', romaji: 'Nihongo wa wakaru koto wa wakarimasu ga, hayaku wa hanasemasen.', de: 'Japanisch verstehe ich schon, aber schnell sprechen kann ich nicht.' },
            { jp: '行きたいことは行きたいんですが、時間がありません。', romaji: 'Ikitai koto wa ikitai n desu ga, jikan ga arimasen.', de: 'Ich würde schon gern hingehen, aber ich habe keine Zeit.' },
          ],
          tip: 'Die Wiederholung desselben Ausdrucks ist kein Fehler, sondern Teil der Struktur.'
        },
        {
          heading: 'ないことはない — nicht völlig unmöglich',
          text: '<strong>ないことはない</strong> bedeutet, dass etwas nicht komplett ausgeschlossen ist. Die Nuance ist meist: „es geht schon irgendwie, aber ideal ist es nicht“. Es ist eine abgeschwächte positive Einräumung.',
          examples: [
            { jp: '一人でもできないことはないですが、少し大変です。', romaji: 'Hitori demo dekinai koto wa nai desu ga, sukoshi taihen desu.', de: 'Allein geht es schon irgendwie, aber es ist etwas anstrengend.' },
            { jp: 'その案も悪くないことはない。', romaji: 'Sono an mo warukunai koto wa nai.', de: 'Dieser Vorschlag ist nicht völlig schlecht.' },
          ],
          tip: 'ないことはない ist oft zurückhaltend zustimmend, aber selten enthusiastisch.'
        },
        {
          heading: 'なくはない — kompakter und umgangssprachlicher',
          text: '<strong>なくはない</strong> ist eine kürzere, etwas gesprochene Variante von ないことはない. Die Bedeutung ist ähnlich: „nicht ganz unmöglich“ oder „man könnte schon sagen, dass ...“.',
          examples: [
            { jp: 'この店、少し高いけど、行けなくはない。', romaji: 'Kono mise, sukoshi takai kedo, ikenaku wa nai.', de: 'Dieser Laden ist zwar etwas teuer, aber man kann schon hingehen.' },
            { jp: '食べられなくはないけど、また買いたいとは思わない。', romaji: 'Taberarenaku wa nai kedo, mata kaitai to wa omowanai.', de: 'Man kann es schon essen, aber ich würde es nicht noch einmal kaufen wollen.' },
          ],
          tip: 'なくはない klingt natürlicher in lockererer Sprache, ないことはない etwas vollständiger und erklärender.'
        }
      ]
    },

    // ===================== LEKTION 120 =====================
    {
      id: 'lesson-120',
      number: 120,
      learningOrder: 13.5,
      title: '～に行く',
      subtitle: 'Zweck einer Bewegung — irgendwohin gehen, um etwas zu tun',
      level: 'N5',
      intro: 'Mit ～に行く verbindet man Bewegung mit einem Zweck. Diese Form ist im Alltag extrem häufig: essen gehen, einkaufen gehen, Freunde treffen gehen. Für Anfänger ist sie ein wichtiger Schritt von einfachen Verbformen hin zu kleinen Satzmustern.',
      sections: [
        {
          heading: 'Grundstruktur',
          text: 'Die Standardform ist <strong>Verb-Stamm + に行く</strong>. Der Stamm steht also vor に, nicht die Wörterbuchform. Die Bedeutung ist: „gehen, um ... zu tun“. Statt 行く kann auch 来る oder 帰る stehen.',
          examples: [
            { jp: '友だちと映画を見に行きます。', romaji: 'Tomodachi to eiga o mi ni ikimasu.', de: 'Ich gehe mit einem Freund einen Film schauen.' },
            { jp: 'パンを買いに行きました。', romaji: 'Pan o kai ni ikimashita.', de: 'Ich bin Brot kaufen gegangen.' },
            { jp: '図書館へ勉強しに来ました。', romaji: 'Toshokan e benkyō shi ni kimashita.', de: 'Ich bin in die Bibliothek gekommen, um zu lernen.' },
          ],
          tip: 'Wichtig ist der Verb-Stamm: 食べに行く, 見に行く, 買いに行く, 勉強しに行く.'
        },
        {
          heading: 'Bewegung plus Ziel',
          text: 'Vor dem Bewegungsverb steht oft noch ein Ort mit へ oder に. So kombiniert man Zielort und Zweck in einem Satz. Diese Struktur ist für Alltagssätze besonders produktiv.',
          examples: [
            { jp: '週末にレストランへ食べに行きます。', romaji: 'Shūmatsu ni resutoran e tabe ni ikimasu.', de: 'Am Wochenende gehe ich ins Restaurant essen.' },
            { jp: '駅に友だちを迎えに行きます。', romaji: 'Eki ni tomodachi o mukae ni ikimasu.', de: 'Ich gehe zum Bahnhof, um einen Freund abzuholen.' },
          ],
          tip: 'Viele Lehrbücher behandeln ～に行く früh, weil es mehrere Grundlagen verbindet: Verb-Stamm, Partikel und Bewegungsverben.'
        }
      ]
    },

    // ===================== LEKTION 122 =====================
    {
      id: 'lesson-122',
      number: 122,
      learningOrder: 19.5,
      title: '～なくてもいい・～なければならない',
      subtitle: 'Nicht müssen und müssen — Pflicht sauber ausdrücken',
      level: 'N5',
      intro: 'Wer über Regeln und Verpflichtungen sprechen will, braucht auf N5 zwei Gegenspieler: ～なくてもいい für „nicht müssen“ und ～なければならない für „müssen“. Gerade weil sich beide Formen ähnlich sehen, sollten sie früh als Paar gelernt werden.',
      sections: [
        {
          heading: '～なくてもいい — nicht müssen',
          text: '<strong>ない-Form ohne い + くてもいい</strong> bedeutet, dass etwas nicht notwendig ist. Es heißt nicht „darf nicht“, sondern nur „man braucht es nicht zu tun“.',
          examples: [
            { jp: '今日は来なくてもいいです。', romaji: 'Kyō wa konakute mo ii desu.', de: 'Du musst heute nicht kommen.' },
            { jp: '全部食べなくてもいいですよ。', romaji: 'Zenbu tabenakute mo ii desu yo.', de: 'Du musst nicht alles essen.' },
          ],
          tip: 'Nicht verwechseln: ～なくてもいい = nicht müssen, ～てはいけない = nicht dürfen.'
        },
        {
          heading: '～なければならない — müssen',
          text: '<strong>ない-Form ohne い + ければならない</strong> drückt Pflicht oder Notwendigkeit aus. Die Form ist länger als im Deutschen, aber sehr häufig und grundlegend.',
          examples: [
            { jp: '毎日漢字を勉強しなければなりません。', romaji: 'Mainichi kanji o benkyō shinakereba narimasen.', de: 'Ich muss jeden Tag Kanji lernen.' },
            { jp: '明日は早く起きなければならない。', romaji: 'Ashita wa hayaku okinakereba naranai.', de: 'Ich muss morgen früh aufstehen.' },
          ],
          tip: 'Die Struktur ist formal recht lang. Viele Lernende verstehen sie leichter, wenn sie sie zuerst als festen Block lernen.'
        }
      ]
    },

    // ===================== LEKTION 123 =====================
    {
      id: 'lesson-123',
      number: 123,
      learningOrder: 22.5,
      title: 'か・どんな・でしょう',
      subtitle: 'Fragen und vorsichtige Vermutung auf N5',
      level: 'N5',
      intro: 'Diese drei Bausteine sind sehr häufig, aber oft zu implizit gelernt. Mit か bildet man Fragen, mit どんな fragt man nach Art oder Typ, und mit でしょう formuliert man vorsichtige Vermutung oder sucht Zustimmung.',
      sections: [
        {
          heading: 'か und どんな',
          text: '<strong>か</strong> ist die Standard-Fragepartikel am Satzende. <strong>どんな</strong> fragt nach der Art oder Beschaffenheit eines Nomens: „was für ein ...?“ Zusammen sind beide für einfache Gespräche unverzichtbar.',
          examples: [
            { jp: 'これは何ですか。', romaji: 'Kore wa nan desu ka.', de: 'Was ist das?' },
            { jp: 'どんな音楽が好きですか。', romaji: 'Donna ongaku ga suki desu ka.', de: 'Was für Musik magst du?' },
            { jp: '田中さんはどんな人ですか。', romaji: 'Tanaka-san wa donna hito desu ka.', de: 'Was für ein Mensch ist Tanaka?' },
          ],
          tip: 'どんな steht direkt vor dem Nomen: どんな本, どんな先生, どんな料理.'
        },
        {
          heading: 'でしょう — vorsichtige Vermutung',
          text: '<strong>でしょう</strong> bedeutet je nach Kontext „wahrscheinlich“, „nicht wahr?“ oder eine höfliche abgeschwächte Vermutung. Auf N5 reicht es, die Grundfunktion als vorsichtige Aussage oder Zustimmungsfrage sicher zu erkennen.',
          examples: [
            { jp: '明日は雨でしょう。', romaji: 'Ashita wa ame deshō.', de: 'Morgen wird es wohl regnen.' },
            { jp: 'この本は高いでしょう？', romaji: 'Kono hon wa takai deshō?', de: 'Dieses Buch ist teuer, oder?' },
          ],
          tip: 'でしょう klingt weicher als eine harte Behauptung. Genau deshalb ist es im höflichen Alltagsjapanisch so häufig.'
        }
      ]
    },

    // ===================== LEKTION 124 =====================
    {
      id: 'lesson-124',
      number: 124,
      learningOrder: 5.5,
      title: '～てしまう・～ちゃう',
      subtitle: 'Abschluss und Bedauern — ganz fertig oder leider passiert',
      level: 'N4',
      intro: '～てしまう ist eines der häufigsten N4-Muster, weil es zwei sehr nützliche Bedeutungen verbindet: vollständigen Abschluss und unerwünschtes Geschehen. Die umgangssprachliche Form ～ちゃう / ～じゃう ist im Alltag besonders wichtig.',
      sections: [
        {
          heading: 'Ganz fertig / vollständig tun',
          text: 'Mit <strong>て-Form + しまう</strong> kann man ausdrücken, dass eine Handlung vollständig abgeschlossen wurde. Je nach Kontext klingt das neutral oder leicht betont.',
          examples: [
            { jp: '宿題をもうしてしまいました。', romaji: 'Shukudai o mō shite shimaimashita.', de: 'Ich habe die Hausaufgaben schon komplett gemacht.' },
            { jp: 'この本は一日で読んでしまった。', romaji: 'Kono hon wa ichinichi de yonde shimatta.', de: 'Ich habe dieses Buch in einem Tag ausgelesen.' },
          ],
          tip: 'Diese neutrale Abschlussbedeutung wird oft übersehen, weil viele zuerst nur die Bedauernsbedeutung lernen.'
        },
        {
          heading: 'Leider passiert / aus Versehen',
          text: 'Sehr häufig drückt ～てしまう Bedauern, Pech oder einen unerwünschten Ausgang aus. In gesprochener Sprache wird daraus oft ～ちゃう oder ～じゃう.',
          examples: [
            { jp: '財布を忘れてしまいました。', romaji: 'Saifu o wasurete shimaimashita.', de: 'Ich habe leider meinen Geldbeutel vergessen.' },
            { jp: 'ケーキを全部食べちゃった。', romaji: 'Kēki o zenbu tabechatta.', de: 'Ich habe den Kuchen leider ganz aufgegessen.' },
          ],
          tip: '～ちゃう ist umgangssprachlich, aber extrem häufig. Für natürliches Hörverstehen auf N4 sollte man es sicher erkennen.'
        }
      ]
    },

    // ===================== LEKTION 125 =====================
    {
      id: 'lesson-125',
      number: 125,
      learningOrder: 8.5,
      title: '～ても・～でも・～かどうか',
      subtitle: 'Auch wenn und ob — Offenheit und Unsicherheit ausdrücken',
      level: 'N4',
      intro: 'Mit diesen Formen löst man drei sehr praktische Kommunikationsaufgaben: Zugeständnisse machen, Beispiele offen lassen und Unsicherheit zwischen zwei Möglichkeiten ausdrücken. Genau deshalb gehören sie in eine eigene N4-Lektion.',
      sections: [
        {
          heading: '～ても / ～でも — auch wenn',
          text: '<strong>Verb in der て-Form + も</strong> und <strong>Nomen/な-Adjektiv + でも</strong> bedeuten „auch wenn“ oder „selbst wenn“. Die Form zeigt, dass das Ergebnis trotz einer Bedingung gilt.',
          examples: [
            { jp: '雨が降っても行きます。', romaji: 'Ame ga futte mo ikimasu.', de: 'Auch wenn es regnet, gehe ich.' },
            { jp: '日曜日でも働きます。', romaji: 'Nichiyōbi demo hatarakimasu.', de: 'Ich arbeite sogar sonntags / auch wenn Sonntag ist.' },
          ],
          tip: '～ても beschreibt keine normale Bedingung wie たら oder ば, sondern eine Bedingung, die das Ergebnis gerade nicht verhindert.'
        },
        {
          heading: '～かどうか — ob oder nicht',
          text: '<strong>普通形 + かどうか</strong> bedeutet „ob ... oder nicht“. Die Struktur macht aus einer Ja/Nein-Frage einen eingebetteten Nebensatz.',
          examples: [
            { jp: '彼が来るかどうか分かりません。', romaji: 'Kare ga kuru ka dō ka wakarimasen.', de: 'Ich weiß nicht, ob er kommt.' },
            { jp: 'この店が開いているかどうか調べます。', romaji: 'Kono mise ga aite iru ka dō ka shirabemasu.', de: 'Ich prüfe, ob dieser Laden geöffnet ist.' },
          ],
          tip: '～かどうか ist besonders häufig mit Verben wie 知る, 分かる, 聞く, 決める.'
        }
      ]
    },

    // ===================== LEKTION 126 =====================
    {
      id: 'lesson-126',
      number: 126,
      learningOrder: 6.5,
      title: '～たばかり・～ところだ',
      subtitle: 'Gerade eben und genau im Moment',
      level: 'N4',
      intro: 'Beide Muster beziehen sich auf zeitliche Nähe, aber aus unterschiedlichen Blickwinkeln. ～たばかり blickt auf etwas zurück, das gerade passiert ist, während ～ところだ einen sehr genauen Zeitpunkt rund um eine Handlung markiert.',
      sections: [
        {
          heading: '～たばかり — gerade erst getan',
          text: '<strong>Verb in der た-Form + ばかり</strong> bedeutet „gerade erst getan“. Wichtig ist dabei eher das Gefühl von zeitlicher Nähe als die objektive Uhrzeit.',
          examples: [
            { jp: 'さっき食べたばかりです。', romaji: 'Sakki tabeta bakari desu.', de: 'Ich habe gerade erst gegessen.' },
            { jp: '日本へ来たばかりなので、まだ友だちが少ないです。', romaji: 'Nihon e kita bakari na node, mada tomodachi ga sukunai desu.', de: 'Ich bin erst kürzlich nach Japan gekommen, deshalb habe ich noch wenige Freunde.' },
          ],
          tip: 'ばかり ist subjektiv. Auch etwas, das vor einigen Tagen passiert ist, kann als ～たばかり empfunden werden.'
        },
        {
          heading: '～ところだ — kurz davor, gerade dabei, gerade fertig',
          text: '<strong>Wörterbuchform / ている / た + ところだ</strong> markiert sehr präzise, ob eine Handlung bevorsteht, gerade läuft oder eben abgeschlossen ist.',
          examples: [
            { jp: '今から出かけるところです。', romaji: 'Ima kara dekakeru tokoro desu.', de: 'Ich bin gerade im Begriff loszugehen.' },
            { jp: '今、電話しているところです。', romaji: 'Ima, denwa shite iru tokoro desu.', de: 'Ich telefoniere gerade.' },
            { jp: '今、帰ったところです。', romaji: 'Ima, kaetta tokoro desu.', de: 'Ich bin gerade eben zurückgekommen.' },
          ],
          tip: '～ところだ ist zeitlich präziser als ～たばかり. Für N4 reicht es, die drei Zeitpunkte sicher auseinanderzuhalten.'
        }
      ]
    },

    // ===================== LEKTION 127 =====================
    {
      id: 'lesson-127',
      number: 127,
      learningOrder: 7.5,
      title: '～始める・～続ける・～終わる',
      subtitle: 'Phasen einer Handlung — anfangen, weitermachen, beenden',
      level: 'N4',
      intro: 'Diese drei Verbkombinationen sind typische N4-Bausteine, weil sie sehr produktiv sind und direkt an den Verb-Stamm angeschlossen werden. Sie helfen, Handlungen als Prozess zu beschreiben.',
      sections: [
        {
          heading: 'Beginn, Fortsetzung, Abschluss',
          text: 'Die Bildung ist jeweils <strong>Verb-Stamm + 始める / 続ける / 終わる</strong>. Damit beschreibt man, dass eine Handlung beginnt, andauert oder abgeschlossen wird.',
          examples: [
            { jp: '雨が降り始めました。', romaji: 'Ame ga furihajimemashita.', de: 'Es hat angefangen zu regnen.' },
            { jp: '彼は三時間話し続けました。', romaji: 'Kare wa sanjikan hanashitsuzukemashita.', de: 'Er hat drei Stunden lang weitergeredet.' },
            { jp: '本を読み終わったら、寝ます。', romaji: 'Hon o yomiowattara, nemasu.', de: 'Wenn ich das Buch zu Ende gelesen habe, gehe ich schlafen.' },
          ],
          tip: 'Diese drei Hilfsverben sind sehr produktiv. Wer den Verb-Stamm sicher beherrscht, kann sofort viele neue Ausdrücke bilden.'
        }
      ]
    },

    // ===================== LEKTION 128 =====================
    {
      id: 'lesson-128',
      number: 128,
      learningOrder: 15.5,
      title: '～てほしい・～させてください・～させてもらう',
      subtitle: 'Wunsch, Erlaubnis und sich etwas erlauben lassen',
      level: 'N4',
      intro: 'Diese drei Formen sind wichtig, weil sie soziale Interaktion präziser machen: wünschen, dass jemand etwas tut, um Erlaubnis bitten, selbst etwas tun zu dürfen. Gerade auf N4 wird damit die Ausdrucksweise deutlich natürlicher.',
      sections: [
        {
          heading: '～てほしい — wollen, dass jemand etwas tut',
          text: '<strong>Person に + て-Form + ほしい</strong> bedeutet, dass der Sprecher möchte, dass jemand eine Handlung ausführt. Es ist etwas anderes als ～たい, das den eigenen Wunsch beschreibt.',
          examples: [
            { jp: '母に少し休んでほしいです。', romaji: 'Haha ni sukoshi yasunde hoshii desu.', de: 'Ich möchte, dass meine Mutter sich etwas ausruht.' },
            { jp: '先生にもう一度説明してほしい。', romaji: 'Sensei ni mō ichido setsumei shite hoshii.', de: 'Ich möchte, dass der Lehrer es noch einmal erklärt.' },
          ],
          tip: '～てほしい drückt den Wunsch des Sprechers aus, nicht die Verpflichtung des anderen.'
        },
        {
          heading: '～させてください / ～させてもらう',
          text: '<strong>～させてください</strong> bedeutet „lassen Sie mich bitte ...“. <strong>～させてもらう</strong> bedeutet, dass man die Erlaubnis oder Gelegenheit erhält, etwas zu tun. Beide bauen auf der Kausativform auf.',
          examples: [
            { jp: '先に帰らせてください。', romaji: 'Saki ni kaerasete kudasai.', de: 'Bitte lassen Sie mich früher nach Hause gehen.' },
            { jp: '今日は発表させてもらいました。', romaji: 'Kyō wa happyō sasete moraimashita.', de: 'Heute durfte ich präsentieren.' },
          ],
          tip: '～させてもらう klingt oft dankbar oder demütig, weil die Erlaubnis des anderen mitschwingt.'
        }
      ]
    },

    // ===================== LEKTION 129 =====================
    {
      id: 'lesson-129',
      number: 129,
      learningOrder: 9.5,
      title: '～ばよかった・～たらどう',
      subtitle: 'Rückblickender Rat und Vorschlag',
      level: 'N4',
      intro: 'Diese beiden Strukturen drücken Rat aus, aber aus zwei verschiedenen Perspektiven: einmal rückblickend mit Bedauern, einmal als aktueller Vorschlag. Genau dieser Unterschied ist didaktisch wichtig.',
      sections: [
        {
          heading: '～ばよかった — hätte sollen',
          text: '<strong>Verb in der ば-Form + よかった</strong> bedeutet, dass etwas im Nachhinein besser gewesen wäre. Es drückt Bedauern oder rückblickenden Rat aus.',
          examples: [
            { jp: 'もっと早く寝ればよかった。', romaji: 'Motto hayaku nereba yokatta.', de: 'Ich hätte früher schlafen sollen.' },
            { jp: '傘を持ってくればよかったです。', romaji: 'Kasa o motte kureba yokatta desu.', de: 'Ich hätte einen Regenschirm mitbringen sollen.' },
          ],
          tip: 'Die Form schaut zurück. Sie ist kein aktueller Vorschlag, sondern ein nachträgliches Urteil.'
        },
        {
          heading: '～たらどう — wie wäre es, wenn',
          text: '<strong>Verb in der たら-Form + どう</strong> ist ein Vorschlag: „Wie wäre es, wenn du ...?“ Die Form klingt meist direkt, aber alltagstauglich.',
          examples: [
            { jp: '少し休んだらどうですか。', romaji: 'Sukoshi yasundara dō desu ka.', de: 'Wie wäre es, wenn du dich etwas ausruhst?' },
            { jp: '先生に聞いたらどう？', romaji: 'Sensei ni kiitara dō?', de: 'Wie wäre es, wenn du den Lehrer fragst?' },
          ],
          tip: '～たらどう ist gegenwartsbezogen, ～ばよかった rückblickend. Genau diese zeitliche Perspektive trennt beide Formen.'
        }
      ]
    },

    // ===================== LEKTION 130 =====================
    {
      id: 'lesson-130',
      number: 130,
      learningOrder: 12.5,
      title: '～だけでなく・～ばかり・～ほど～ない',
      subtitle: 'Erweitern, Begrenzen, Vergleichen',
      level: 'N4',
      intro: 'Diese drei Muster sind typische N4-Strukturen für Umfang und Vergleich. Man erweitert eine Aussage, grenzt sie stark ein oder formuliert einen negativen Vergleich. Gerade in Lesetexten kommen solche Unterschiede häufig vor.',
      sections: [
        {
          heading: '～だけでなく und ～ばかり',
          text: '<strong>～だけでなく</strong> bedeutet „nicht nur ..., sondern auch“. <strong>～ばかり</strong> bedeutet „nichts als / nur“. Beide arbeiten mit Umfang, aber in entgegengesetzter Richtung.',
          examples: [
            { jp: '彼は日本語だけでなく、中国語も話せます。', romaji: 'Kare wa Nihongo dake de naku, Chūgokugo mo hanasemasu.', de: 'Er spricht nicht nur Japanisch, sondern auch Chinesisch.' },
            { jp: '最近、甘い物ばかり食べています。', romaji: 'Saikin, amai mono bakari tabete imasu.', de: 'In letzter Zeit esse ich nur süße Sachen.' },
          ],
          tip: 'ばかり klingt oft stärker und subjektiver als だけ.'
        },
        {
          heading: '～ほど～ない — nicht so ... wie',
          text: '<strong>A は B ほど ～ない</strong> bedeutet „A ist nicht so ... wie B“. Das Muster ist ein negativer Vergleich und ergänzt die bekannten Komparativformen mit より.',
          examples: [
            { jp: '今日は昨日ほど寒くないです。', romaji: 'Kyō wa kinō hodo samukunai desu.', de: 'Heute ist es nicht so kalt wie gestern.' },
            { jp: '電車はバスほど遅くありません。', romaji: 'Densha wa basu hodo osoku arimasen.', de: 'Der Zug ist nicht so langsam wie der Bus.' },
          ],
          tip: '～ほど～ない ist eine feste Vergleichsform. Sie sollte als Ganzes erkannt werden, nicht Wort für Wort.'
        }
      ]
    },

    // ===================== LEKTION 131 =====================
    {
      id: 'lesson-131',
      number: 131,
      learningOrder: 13.5,
      title: '～によると・～について',
      subtitle: 'Informationsquelle und Thema — laut, bezüglich',
      level: 'N4',
      intro: 'Diese beiden Muster gehören zu typischen Übergangsstrukturen vom alltäglichen Gespräch zu etwas sachlicherer Sprache. Mit ～によると nennt man eine Informationsquelle, mit ～について ein Thema oder einen Gegenstand der Rede.',
      sections: [
        {
          heading: '～によると — laut, gemäß',
          text: '<strong>Nomen + によると</strong> markiert die Quelle einer Information: „laut ...“. Die Struktur ist sehr häufig in Nachrichten, Berichten und indirekten Aussagen.',
          examples: [
            { jp: '天気予報によると、明日は晴れです。', romaji: 'Tenki yohō ni yoru to, ashita wa hare desu.', de: 'Laut Wetterbericht wird es morgen sonnig.' },
            { jp: '友だちの話によると、その店は安いそうです。', romaji: 'Tomodachi no hanashi ni yoru to, sono mise wa yasui sō desu.', de: 'Laut meinem Freund soll dieser Laden günstig sein.' },
          ],
          tip: '～によると steht oft zusammen mit Hörensagenstrukturen wie そうだ oder ということだ.'
        },
        {
          heading: '～について — über, bezüglich',
          text: '<strong>Nomen + について</strong> bedeutet „über, bezüglich“. Es markiert das Thema einer Erklärung, Diskussion oder Untersuchung.',
          examples: [
            { jp: '日本の文化について勉強しています。', romaji: 'Nihon no bunka ni tsuite benkyō shite imasu.', de: 'Ich lerne über japanische Kultur.' },
            { jp: 'この問題について話しましょう。', romaji: 'Kono mondai ni tsuite hanashimashō.', de: 'Lass uns über dieses Problem sprechen.' },
          ],
          tip: '～について ist sachlicher als bloß ～のこと. Genau das macht es zu einem wichtigen N4-Baustein.'
        }
      ]
    },

    // ===================== LEKTION 132 =====================
    {
      id: 'lesson-132',
      number: 132,
      learningOrder: 4.5,
      title: '～方',
      subtitle: 'Wie man etwas tut — Art und Weise erklären',
      level: 'N4',
      intro: '～方 ist ein kleines, aber sehr nützliches N4-Muster. Es macht aus einer Handlung ein Nomen im Sinn von „Art und Weise, wie man etwas macht“. Dadurch kann man sehr einfach nach Anleitungen fragen oder Dinge erklären.',
      sections: [
        {
          heading: 'Grundbildung',
          text: 'Die Form ist <strong>Verb-Stamm + 方</strong>. Sie bedeutet „die Art, ... zu tun“ oder „wie man ... macht“. Typische Beispiele sind 使い方, 読み方, 書き方. Bei する-Verben steht meist das Nomen mit の vor 仕方 (しかた): 勉強の仕方, 説明の仕方.',
          examples: [
            { jp: 'この漢字の読み方を教えてください。', romaji: 'Kono kanji no yomikata o oshiete kudasai.', de: 'Bitte erklären Sie mir, wie man dieses Kanji liest.' },
            { jp: 'このアプリの使い方が分かりません。', romaji: 'Kono apuri no tsukaikata ga wakarimasen.', de: 'Ich weiß nicht, wie man diese App benutzt.' },
            { jp: '箸の持ち方を練習しています。', romaji: 'Hashi no mochikata o renshū shite imasu.', de: 'Ich übe, wie man Stäbchen hält.' },
          ],
          tip: '～方 ist kein vollständiger Satz, sondern ein Nomen. Deshalb kann es mit を, が, は und anderen Partikeln verwendet werden.'
        }
      ]
    },

    // ===================== LEKTION 133 =====================
    {
      id: 'lesson-133',
      number: 133,
      learningOrder: 6.25,
      title: '～ずに・～ないで',
      subtitle: 'Ohne zu ... — etwas auslassen oder bewusst nicht tun',
      level: 'N4',
      intro: 'Beide Muster bedeuten meist „ohne zu ...“, aber sie klingen nicht gleich. ～ないで ist alltagssprachlich und sehr häufig, ～ずに wirkt etwas schriftlicher oder formeller. Auf N4 sollte man beide sicher erkennen.',
      sections: [
        {
          heading: '～ないで — ohne zu ...',
          text: '<strong>ない-Form + で</strong> drückt aus, dass eine Handlung nicht getan wird und stattdessen etwas anderes passiert. Die Form ist in Gesprächen sehr häufig.',
          examples: [
            { jp: '朝ご飯を食べないで学校へ行きました。', romaji: 'Asagohan o tabenai de gakkō e ikimashita.', de: 'Ich bin ohne Frühstück zur Schule gegangen.' },
            { jp: '何も言わないで帰ってしまった。', romaji: 'Nanimo iwanai de kaette shimatta.', de: 'Er ist gegangen, ohne etwas zu sagen.' },
          ],
          tip: '～ないで kann je nach Kontext auch wie eine negative Bitte wirken, deshalb immer den Satzkontext beachten.'
        },
        {
          heading: '～ずに — formelleres „ohne zu“',
          text: '<strong>ない-Form ohne ない + ずに</strong> hat fast dieselbe Kernbedeutung, klingt aber schriftlicher oder etwas gehobener. Nur bei する wird zu せずに.',
          examples: [
            { jp: '傘を持たずに出かけました。', romaji: 'Kasa o motazu ni dekakemashita.', de: 'Ich bin ohne Regenschirm weggegangen.' },
            { jp: '彼は何もせずに一日を過ごした。', romaji: 'Kare wa nani mo sezu ni ichinichi o sugoshita.', de: 'Er hat den Tag verbracht, ohne etwas zu tun.' },
          ],
          tip: 'Für N4 reicht: ～ないで ist alltagssprachlich, ～ずに etwas formeller. Inhaltlich liegen sie nah beieinander.'
        }
      ]
    },

    // ===================== LEKTION 136 =====================
    {
      id: 'lesson-136',
      number: 136,
      learningOrder: 12.75,
      title: '～さえ・～こそ',
      subtitle: 'Starke Betonung — sogar und gerade',
      level: 'N4',
      intro: 'Mit ～さえ und ～こそ lenkt man die Aufmerksamkeit sehr gezielt. Beide wirken klein, verändern aber die Aussage stark. Genau deshalb sind sie typische N4-Partikel mit großer Wirkung.',
      sections: [
        {
          heading: '～さえ — sogar, selbst',
          text: '<strong>～さえ</strong> bedeutet „sogar“ oder „selbst“. Es hebt etwas hervor, das normalerweise nicht erwartet würde. Dadurch bekommt der Satz oft eine Überraschungs- oder Grenznuance.',
          examples: [
            { jp: '子どもでさえ知っています。', romaji: 'Kodomo de sae shitte imasu.', de: 'Sogar Kinder wissen das.' },
            { jp: '忙しくて、水さえ飲んでいません。', romaji: 'Isogashikute, mizu sae nonde imasen.', de: 'Ich bin so beschäftigt, dass ich nicht einmal Wasser getrunken habe.' },
          ],
          tip: '～さえ wird oft benutzt, um eine Untergrenze zu markieren: nicht einmal X.'
        },
        {
          heading: '～こそ — gerade, genau',
          text: '<strong>～こそ</strong> betont: gerade X, genau X. Es hebt ein Element besonders stark hervor und klingt oft überzeugter oder emotionaler als は oder が.',
          examples: [
            { jp: '今こそ勉強する時です。', romaji: 'Ima koso benkyō suru toki desu.', de: 'Jetzt gerade ist die Zeit zu lernen.' },
            { jp: 'あなたこそ本当に親切です。', romaji: 'Anata koso hontō ni shinsetsu desu.', de: 'Gerade Sie sind wirklich freundlich.' },
          ],
          tip: '～こそ hebt positiv oder kontrastiv hervor. Es sagt nicht nur „dieses“, sondern „genau dieses“.'
        }
      ]
    },

    // ===================== LEKTION 137 =====================
    {
      id: 'lesson-137',
      number: 137,
      learningOrder: 15.25,
      title: '命令形・～なさい',
      subtitle: 'Starke Aufforderungen — Befehl und schulische Anweisung',
      level: 'N4',
      intro: 'Diese Formen sollte man auf N4 vor allem verstehen und situativ richtig einordnen. Sie sind viel stärker als höfliche Bitten und deshalb pragmatisch sensibel. Die Frage ist nicht nur, wie sie gebildet werden, sondern wann sie natürlich oder unhöflich wirken.',
      sections: [
        {
          heading: '命令形 — direkter Befehl',
          text: 'Die <strong>命令形</strong> ist eine direkte Befehlsform. Sie wirkt stark, oft hart, und wird vor allem in bestimmten sozialen Rollen, in Warnungen oder in emotionalen Situationen verwendet.',
          examples: [
            { jp: '早く来い。', romaji: 'Hayaku koi.', de: 'Komm schnell!' },
            { jp: 'やめろ！', romaji: 'Yamero!', de: 'Hör auf!' },
          ],
          tip: 'Die Form sollte früh erkannt werden, auch wenn man sie selbst meist nicht aktiv verwenden sollte.'
        },
        {
          heading: '～なさい — etwas weicher, aber immer noch autoritär',
          text: '<strong>Verb-Stamm + なさい</strong> klingt weicher als der reine Imperativ, bleibt aber eine klare Anweisung. Typisch ist die Verwendung durch Eltern, Lehrer oder andere Personen in übergeordneter Position.',
          examples: [
            { jp: '早く寝なさい。', romaji: 'Hayaku nenasai.', de: 'Geh früh schlafen.' },
            { jp: '教科書を開きなさい。', romaji: 'Kyōkasho o hirakinasai.', de: 'Schlagt das Lehrbuch auf.' },
          ],
          tip: '～なさい ist höflicher als die reine Befehlsform, aber nicht neutral. Es passt nur in bestimmte Hierarchien.'
        }
      ]
    },

    // ===================== LEKTION 138 =====================
    {
      id: 'lesson-138',
      number: 138,
      learningOrder: 10.5,
      title: '～くする・～にする',
      subtitle: 'Etwas verändern — etwas adjektivisch machen',
      level: 'N4',
      intro: 'Mit diesen beiden Strukturen beschreibt man, dass man etwas in einen anderen Zustand bringt. Sie bauen direkt auf den Adjektiven auf und sind für alltagsnahe Aussagen sehr praktisch: leiser machen, kürzer machen, sauber machen.',
      sections: [
        {
          heading: '～くする und ～にする',
          text: 'Bei い-Adjektiven nimmt man <strong>くする</strong>, bei な-Adjektiven und Nomen <strong>にする</strong>. Die Bedeutung ist: „etwas so machen, in diesen Zustand bringen“.',
          examples: [
            { jp: '音を小さくしてください。', romaji: 'Oto o chiisaku shite kudasai.', de: 'Bitte machen Sie den Ton leiser.' },
            { jp: '部屋をきれいにしました。', romaji: 'Heya o kirei ni shimashita.', de: 'Ich habe das Zimmer sauber gemacht.' },
            { jp: '会議の時間を三時にします。', romaji: 'Kaigi no jikan o sanji ni shimasu.', de: 'Wir legen die Besprechung auf drei Uhr fest.' },
          ],
          tip: 'Nicht verwechseln mit ～くなる / ～になる. する ist bewusstes Verändern, なる beschreibt eher eine Veränderung als Ergebnis.'
        }
      ]
    },

    // ===================== LEKTION 139 =====================
    {
      id: 'lesson-139',
      number: 139,
      learningOrder: 15.75,
      title: '～ていただけませんか・～てくださいませんか',
      subtitle: 'Sehr höfliche Bitten',
      level: 'N4',
      intro: 'Diese beiden Formen gehören zu den wichtigsten höflichen Bitten unterhalb der fortgeschrittenen Keigo-Welt. Sie bauen auf schon bekannten て-Formen auf, sind aber viel vorsichtiger und respektvoller als ～てください.',
      sections: [
        {
          heading: '～ていただけませんか',
          text: '<strong>て-Form + いただけませんか</strong> bedeutet sehr höflich „Könnten Sie bitte ...?“. Die Form drückt aus, dass der Sprecher die Handlung des anderen demütig erbeten möchte.',
          examples: [
            { jp: 'もう一度説明していただけませんか。', romaji: 'Mō ichido setsumei shite itadakemasen ka.', de: 'Könnten Sie es bitte noch einmal erklären?' },
            { jp: 'ここに名前を書いていただけませんか。', romaji: 'Koko ni namae o kaite itadakemasen ka.', de: 'Könnten Sie bitte hier Ihren Namen schreiben?' },
          ],
          tip: 'いただく ist die demütige Perspektive von „bekommen“. Genau deshalb klingt die Bitte besonders höflich.'
        },
        {
          heading: '～てくださいませんか',
          text: '<strong>て-Form + くださいませんか</strong> ist ebenfalls sehr höflich und etwas klassischer oder formeller. Die Funktion ist fast dieselbe: eine respektvolle Bitte formulieren.',
          examples: [
            { jp: '少し待ってくださいませんか。', romaji: 'Sukoshi matte kudasaimasen ka.', de: 'Könnten Sie bitte einen Moment warten?' },
            { jp: '住所を教えてくださいませんか。', romaji: 'Jūsho o oshiete kudasaimasen ka.', de: 'Könnten Sie mir bitte die Adresse sagen?' },
          ],
          tip: 'Beide Formen sind höflicher als ～てください. Für N4 ist wichtig, sie sicher zu erkennen und ungefähr stilistisch einzuordnen.'
        }
      ]
    },

    // ===================== LEKTION 141 =====================
    {
      id: 'lesson-141',
      number: 141,
      learningOrder: 18.25,
      title: '～くなる・～になる',
      subtitle: 'Sich verändern – etwas wird anders',
      level: 'N5',
      intro: 'Mit ～くなる und ～になる beschreibt man Veränderungen. Die Struktur ist früh wichtig, weil sie direkt mit Adjektiven, Nomen und Alltagsthemen wie Wetter, Sprache, Alter oder Gesundheit verbunden ist.',
      sections: [
        {
          heading: 'い-Adjektive + ～くなる',
          text: 'Bei <strong>い-Adjektiven</strong> wird das い zu く und dann folgt なる. So beschreibt man, dass etwas „... wird“.',
          examples: [
            { jp: '寒くなりました。', romaji: 'Samuku narimashita.', de: 'Es ist kalt geworden.' },
            { jp: '日本語が少し上手になりました。', romaji: 'Nihongo ga sukoshi jōzu ni narimashita.', de: 'Mein Japanisch ist ein bisschen besser geworden.' },
          ],
          tip: 'Bei い-Adjektiven immer an い → く denken: 高い → 高くなる.'
        },
        {
          heading: 'な-Adjektive und Nomen + ～になる',
          text: 'Bei <strong>な-Adjektiven und Nomen</strong> verwendet man に + なる. Auch damit beschreibt man eine Veränderung des Zustands.',
          examples: [
            { jp: '部屋が静かになりました。', romaji: 'Heya ga shizuka ni narimashita.', de: 'Das Zimmer ist ruhig geworden.' },
            { jp: '先生になりたいです。', romaji: 'Sensei ni naritai desu.', de: 'Ich möchte Lehrer werden.' },
            { jp: 'もう十時になりました。', romaji: 'Mō jūji ni narimashita.', de: 'Es ist schon zehn Uhr geworden.' },
          ],
          tip: '～にする bedeutet „etwas bewusst so machen“, ～になる bedeutet „es wird so“.'
        }
      ]
    },

    // ===================== LEKTION 142 =====================
    {
      id: 'lesson-142',
      number: 142,
      learningOrder: 20.25,
      title: '～のは～です',
      subtitle: 'Handlungen nominalisieren und gezielt hervorheben',
      level: 'N5',
      intro: 'Mit ～のは～です macht man aus einer Handlung ein Thema oder hebt gezielt hervor, worum es geht. Das Muster ist für einfache Definitionen, Vorlieben und Kontraste sehr nützlich und kommt im JLPT regelmäßig vor.',
      sections: [
        {
          heading: 'Grundmuster',
          text: '<strong>Verb / Satz + のは + Nomen / Adjektiv + です</strong> bedeutet grob: „Das ... ist ...“. Damit wird die ganze Handlung vor の zu einem thematischen Block.',
          examples: [
            { jp: '本を読むのは楽しいです。', romaji: 'Hon o yomu no wa tanoshii desu.', de: 'Bücher zu lesen macht Spaß.' },
            { jp: '難しいのは漢字です。', romaji: 'Muzukashii no wa kanji desu.', de: 'Das Schwierige sind die Kanji.' },
          ],
          tip: 'Das Muster ähnelt ～のが好き, aber hier geht es nicht um Vorlieben, sondern um Benennung oder Hervorhebung.'
        },
        {
          heading: 'Kontrast und Fokus',
          text: 'Sehr oft nutzt man ～のは～です, um in mehreren Möglichkeiten genau eine Sache hervorzuheben oder zu kontrastieren.',
          examples: [
            { jp: '好きなのは音楽ですが、得意なのは絵です。', romaji: 'Suki na no wa ongaku desu ga, tokui na no wa e desu.', de: 'Was ich mag, ist Musik, aber gut kann ich Zeichnen.' },
            { jp: '毎日するのは復習です。', romaji: 'Mainichi suru no wa fukushū desu.', de: 'Was ich jeden Tag mache, ist Wiederholung.' },
          ],
          tip: 'In JLPT-Aufgaben ist oft wichtig, welcher Teil vor und welcher Teil nach のは steht.'
        }
      ]
    },

    // ===================== LEKTION 143 =====================
    {
      id: 'lesson-143',
      number: 143,
      learningOrder: 4.75,
      title: '意向形 ～よう・～おう',
      subtitle: 'Lass uns … / ich werde …',
      level: 'N4',
      intro: 'Die Volitionalform ist die kurze Form für Absicht, Selbstaufforderung und gemeinsames Vorhaben. Sie ist auf N4 wichtig, weil sie sowohl in direkter Kommunikation als auch in Mustern wie ～と思う oder ～とする weiterverwendet wird.',
      sections: [
        {
          heading: 'Bildung',
          text: 'Bei う-Verben wechselt die letzte Silbe in die お-Reihe + う, bei る-Verben wird る zu よう. する wird zu しよう, 来る zu こよう.',
          examples: [
            { jp: '行く → 行こう', romaji: 'Iku → ikō', de: 'gehen → lass uns gehen / ich werde gehen' },
            { jp: '食べる → 食べよう', romaji: 'Taberu → tabeyō', de: 'essen → lass uns essen / ich werde essen' },
            { jp: '勉強する → 勉強しよう', romaji: 'Benkyō suru → benkyō shiyō', de: 'lernen → lass uns lernen' },
          ],
          tip: 'Die Volitionalform ist nicht dasselbe wie ～ましょう. ～ましょう ist höflicher, ～よう direkter und kürzer.'
        },
        {
          heading: 'Typische Verwendung',
          text: 'Die Form drückt gemeinsames Vorhaben oder eigene Absicht aus. In lockeren Gesprächen ist sie sehr häufig.',
          examples: [
            { jp: '今日は早く寝よう。', romaji: 'Kyō wa hayaku neyō.', de: 'Heute werde ich früh schlafen gehen.' },
            { jp: '週末はいっしょに出かけよう。', romaji: 'Shūmatsu wa issho ni dekakeyō.', de: 'Lass uns am Wochenende zusammen ausgehen.' },
          ],
          tip: 'Für JLPT ist wichtig, die Volitionalform auch dann zu erkennen, wenn sie nicht wie ein Vorschlag, sondern wie eine innere Entscheidung klingt.'
        }
      ]
    },

    // ===================== LEKTION 145 =====================
    {
      id: 'lesson-145',
      number: 145,
      learningOrder: 9.75,
      title: '～ことがある',
      subtitle: 'Manchmal geschieht etwas',
      level: 'N4',
      intro: 'Diese N4-Struktur darf nicht mit ～たことがある für Erfahrung verwechselt werden. ～ことがある bedeutet hier, dass etwas gelegentlich vorkommt oder manchmal der Fall ist.',
      sections: [
        {
          heading: 'Gelegentlichkeit ausdrücken',
          text: '<strong>普通形 + ことがある</strong> bedeutet „es kommt vor, dass ...“ oder „manchmal ...“. Sehr oft steht ein Adverb wie ときどき oder たまに dazu.',
          examples: [
            { jp: '忙しい時は朝ご飯を食べないことがあります。', romaji: 'Isogashii toki wa asagohan o tabenai koto ga arimasu.', de: 'Wenn ich beschäftigt bin, kommt es vor, dass ich nicht frühstücke.' },
            { jp: 'たまにこの駅で有名な人を見ることがあります。', romaji: 'Tama ni kono eki de yūmei na hito o miru koto ga arimasu.', de: 'Manchmal sieht man an diesem Bahnhof berühmte Leute.' },
          ],
          tip: '～たことがある = schon einmal erlebt. ～ことがある = kommt manchmal vor. Die Zeiten sind der Schlüssel.'
        }
      ]
    },

    // ===================== LEKTION 147 =====================
    {
      id: 'lesson-147',
      number: 147,
      learningOrder: 14.25,
      title: '～っぽい・～かける・～出す',
      subtitle: 'Wirkt wie, halb angefangen, plötzlich anfangen',
      level: 'N4',
      intro: 'Diese drei Muster sind produktiv und in Alltagssprache sehr häufig. Sie helfen, Nuancen von „wirkt irgendwie“, „halb begonnen“ und „plötzlich einsetzen“ kurz und natürlich auszudrücken.',
      sections: [
        {
          heading: '～っぽい',
          text: '<strong>Nomen / Verb-Stamm + っぽい</strong> bedeutet „wirkt wie“, „hat etwas von“ oder auch „neigt zu“. Die Form ist relativ umgangssprachlich.',
          examples: [
            { jp: 'あの人は子どもっぽいです。', romaji: 'Ano hito wa kodomo-ppoi desu.', de: 'Diese Person wirkt kindlich.' },
            { jp: '忘れっぽいので、メモします。', romaji: 'Wasureppoi node, memo shimasu.', de: 'Ich neige zum Vergessen, deshalb mache ich mir Notizen.' },
          ],
          tip: '～っぽい ist oft alltagssprachlicher und leichter als ein längerer erklärender Satz.'
        },
        {
          heading: '～かける und ～出す',
          text: '<strong>Verb-Stamm + かける</strong> bedeutet, dass etwas angefangen, aber noch nicht zu Ende geführt ist. <strong>Verb-Stamm + 出す</strong> bedeutet, dass etwas plötzlich einsetzt oder beginnt.',
          examples: [
            { jp: '読みかけの本が机の上にあります。', romaji: 'Yomikake no hon ga tsukue no ue ni arimasu.', de: 'Ein halbgelesenes Buch liegt auf dem Tisch.' },
            { jp: '子どもが急に泣き出しました。', romaji: 'Kodomo ga kyū ni naki-dashimashita.', de: 'Das Kind fing plötzlich an zu weinen.' },
          ],
          tip: '～かける = angefangen, noch nicht fertig. ～出す = Beginn setzt ein.'
        }
      ]
    },

    // ===================== LEKTION 148 =====================
    {
      id: 'lesson-148',
      number: 148,
      learningOrder: 14.5,
      title: '～直す・～合う・～てすむ／～ずにすむ',
      subtitle: 'Noch einmal tun, gegenseitig tun, ohne etwas auszukommen',
      level: 'N4',
      intro: 'Diese drei Gruppen sind für N4 praktisch, weil sie aus einfachen Verben sofort neue Bedeutungen machen. Genau solche produktiven Muster tauchen in JLPT-Aufgaben häufig auf.',
      sections: [
        {
          heading: '～直す und ～合う',
          text: '<strong>Verb-Stamm + 直す</strong> bedeutet „noch einmal tun / korrigieren“. <strong>Verb-Stamm + 合う</strong> bedeutet „etwas miteinander / gegenseitig tun“.',
          examples: [
            { jp: 'もう一度書き直してください。', romaji: 'Mō ichido kaki-naoshite kudasai.', de: 'Bitte schreiben Sie es noch einmal neu.' },
            { jp: '友だちとよく話し合います。', romaji: 'Tomodachi to yoku hanashiaimasu.', de: 'Ich bespreche Dinge oft mit Freunden.' },
          ],
          tip: '～合う hat oft die Nuance, dass beide Seiten aktiv beteiligt sind.'
        },
        {
          heading: '～てすむ / ～ずにすむ',
          text: '<strong>て-Form + すむ</strong> bedeutet, dass etwas ausreicht oder genügt. <strong>～ずにすむ</strong> bedeutet, dass man um etwas Unangenehmes herumkommt.',
          examples: [
            { jp: 'メールで連絡すれば、電話しなくてすみます。', romaji: 'Mēru de renraku sureba, denwa shinakute sumimasu.', de: 'Wenn man per Mail Bescheid gibt, muss man nicht telefonieren.' },
            { jp: '早く出たので、電車に遅れずにすみました。', romaji: 'Hayaku deta node, densha ni okurezu ni sumimashita.', de: 'Weil ich früh losgegangen bin, bin ich um eine Verspätung herumgekommen.' },
          ],
          tip: '～ずにすむ hat oft die Nuance von Erleichterung: „zum Glück musste ich nicht ...“.'
        }
      ]
    },

    // ===================== LEKTION 149 =====================
    {
      id: 'lesson-149',
      number: 149,
      learningOrder: 14.75,
      title: '～ふりをする',
      subtitle: 'So tun als ob',
      level: 'N4',
      intro: 'Mit ～ふりをする beschreibt man Verhalten, das nur gespielt oder vorgetäuscht ist. Das Muster ist für Dialoge, Lesetexte und typische Alltagssituationen auf N4 sehr nützlich.',
      sections: [
        {
          heading: 'Grundmuster',
          text: '<strong>普通形 + ふりをする</strong> bedeutet „so tun, als ob ...“. Sehr häufig steht davor auch ein Adjektiv oder eine Verbform.',
          examples: [
            { jp: '知っているふりをしないでください。', romaji: 'Shitte iru furi o shinaide kudasai.', de: 'Bitte tu nicht so, als wüsstest du es.' },
            { jp: '彼は聞こえないふりをしました。', romaji: 'Kare wa kikoenai furi o shimashita.', de: 'Er tat so, als würde er es nicht hören.' },
            { jp: '元気なふりをしていますが、本当は疲れています。', romaji: 'Genki na furi o shite imasu ga, hontō wa tsukarete imasu.', de: 'Ich tue so, als wäre ich fit, aber eigentlich bin ich müde.' },
          ],
          tip: '～ふりをする beschreibt gespieltes Verhalten, nicht die Realität.'
        }
      ]
    }
    ,

    // ===================== LEKTION 150 =====================
    {
      id: 'lesson-150',
      number: 150,
      learningOrder: 3,
      title: 'こと vs の',
      subtitle: 'Zwei Arten zu nominalisieren',
      level: 'N5/N4',
      intro: 'Sehr viele N5- und N4-Muster verwenden こと oder の, ohne dass frueh einmal systematisch erklaert wird, warum mal das eine und mal das andere steht. Genau deshalb ist diese Lektion wichtig: こと wirkt meist abstrakter und allgemeiner, の oft konkreter, unmittelbarer oder staerker an eine beobachtete Handlung gebunden.',
      sections: [
        {
          heading: 'Die Grundidee',
          text: '<strong>こと</strong> und <strong>の</strong> machen aus einer Handlung oder einem ganzen Satz etwas nomenaehnliches. So kann man ueber „das Tun“, „die Tatsache, dass ...“ oder „das Ereignis“ sprechen. Der Unterschied ist nicht absolut, aber als N5/N4-Regel hilft: こと klingt abstrakter, の konkreter und naeher an einer realen Szene.',
          examples: [
            { jp: '日本語を勉強することは大切です。', romaji: 'Nihongo o benkyō suru koto wa taisetsu desu.', de: 'Japanisch zu lernen ist wichtig.' },
            { jp: '子どもが外で遊ぶのを見るのが好きです。', romaji: 'Kodomo ga soto de asobu no o miru no ga suki desu.', de: 'Ich sehe Kindern gern beim Draussenspielen zu.' }
          ],
          tip: 'Merksatz fuer den Einstieg: こと = eher „die Sache / das Tun“, の = eher „das konkrete Geschehen vor Augen“.'
        },
        {
          heading: 'Wann こと besonders natuerlich ist',
          text: '<strong>こと</strong> passt oft, wenn etwas allgemein, abstrakt oder regelhaft klingt. Deshalb begegnet es sehr haeufig in Mustern wie ことができる, ことにする, ことになる oder たことがある. Dort geht es weniger um eine konkret beobachtete Szene als um Faehigkeit, Erfahrung, Entscheidung oder Regel.',
          examples: [
            { jp: '漢字を読むことができます。', romaji: 'Kanji o yomu koto ga dekimasu.', de: 'Ich kann Kanji lesen.' },
            { jp: '日本へ行ったことがあります。', romaji: 'Nihon e itta koto ga arimasu.', de: 'Ich war schon einmal in Japan.' },
            { jp: '毎朝走ることにしています。', romaji: 'Maiasa hashiru koto ni shite imasu.', de: 'Ich mache es mir zur Regel, jeden Morgen zu laufen.' }
          ],
          tip: 'Wenn die Form schon als festes Grammatikmuster gelernt wird, ist oft automatisch こと vorgesehen.'
        },
        {
          heading: 'Wann の besonders natuerlich ist',
          text: '<strong>の</strong> klingt oft natuerlicher, wenn eine Handlung als konkrete, wahrnehmbare Sache bewertet, beobachtet oder emotional kommentiert wird. Deshalb steht es sehr haeufig bei 好き, 上手, 下手, 見る, 聞く oder in Fokusmustern wie のは～です.',
          examples: [
            { jp: '音楽を聞くのが好きです。', romaji: 'Ongaku o kiku no ga suki desu.', de: 'Ich hoere gern Musik.' },
            { jp: '彼が走っているのを見ました。', romaji: 'Kare ga hashitte iru no o mimashita.', de: 'Ich habe gesehen, wie er lief.' },
            { jp: '難しいのは発音です。', romaji: 'Muzukashii no wa hatsuon desu.', de: 'Das Schwierige ist die Aussprache.' }
          ],
          tip: 'Wenn du innerlich „die Szene“ oder „das, was ich sehe/hoere“ mitdenkst, ist の oft die bessere Wahl.'
        },
        {
          heading: 'Typische Lernpaare',
          text: 'Deutschsprachige Lernende stolpern oft ueber Paare, die aehnlich aussehen, aber nicht gleich funktionieren. <strong>～のが好き</strong> ist ein sehr haeufiges Muster. <strong>～ことが好き</strong> klingt in vielen Standardsituationen schwerer oder unnatuerlicher. Umgekehrt ist bei ことができる fast immer こと zu erwarten.',
          examples: [
            { jp: '本を読むのが好きです。', romaji: 'Hon o yomu no ga suki desu.', de: 'Ich lese gern Buecher.' },
            { jp: '本を読むことができます。', romaji: 'Hon o yomu koto ga dekimasu.', de: 'Ich kann Buecher lesen.' },
            { jp: '説明することはできますが、上手に話すのは難しいです。', romaji: 'Setsumei suru koto wa dekimasu ga, jōzu ni hanasu no wa muzukashii desu.', de: 'Ich kann es erklaeren, aber fluessig zu sprechen ist schwierig.' }
          ],
          tip: 'Die Frage ist oft nicht „welches Wort heisst was?“, sondern „welche Art von Inhalt wird nominalisiert: Faehigkeit/Regel oder konkrete Handlung?“'
        }
      ]
    },

    // ===================== LEKTION 153 =====================
    {
      id: 'lesson-153',
      number: 153,
      learningOrder: 13.6,
      title: '～がる',
      subtitle: 'Gefuehle anderer an ihrem Verhalten erkennen',
      level: 'N4',
      intro: 'Mit ～がる beschreibt man nicht den eigenen inneren Zustand, sondern wie jemand anderes sichtbar reagiert oder etwas zu empfinden scheint. Genau deshalb ist die Form auf N4 wichtig: Man lernt, zwischen direkter Selbstbeschreibung und beobachtbarem Verhalten anderer sauber zu unterscheiden.',
      sections: [
        {
          heading: 'Die Grundidee',
          text: '<strong>～がる</strong> haengt sich typischerweise an Adjektive oder Zustandswoerter und zeigt, dass jemand ein Gefuehl oder eine Reaktion nach aussen hin erkennen laesst. Der Sprecher behauptet also nicht einfach, die andere Person „ist innerlich so“, sondern: sie zeigt dieses Verhalten.',
          examples: [
            { jp: '弟は犬を怖がります。', romaji: 'Otōto wa inu o kowagarimasu.', de: 'Mein kleiner Bruder hat Angst vor Hunden / zeigt Angst vor Hunden.' },
            { jp: '子どもがその音を嫌がっています。', romaji: 'Kodomo ga sono oto o iyagatte imasu.', de: 'Das Kind zeigt, dass es dieses Geraeusch nicht mag.' }
          ],
          tip: '～がる ist besonders nuetzlich, wenn du nicht in den Kopf der anderen Person schauen willst, sondern ihr Verhalten beschreibst.'
        },
        {
          heading: 'Typische Formen: 怖がる, 嫌がる, 欲しがる',
          text: 'Einige Woerter kommen mit ～がる besonders haeufig vor. Dazu gehoeren <strong>怖がる</strong>, <strong>嫌がる</strong> und <strong>欲しがる</strong>. Gerade 欲しがる ist wichtig, weil man bei anderen Personen nicht einfach ほしい benutzen sollte.',
          examples: [
            { jp: '娘は注射を怖がっています。', romaji: 'Musume wa chūsha o kowagatte imasu.', de: 'Meine Tochter hat sichtbar Angst vor Spritzen.' },
            { jp: '彼は新しいスマホを欲しがっています。', romaji: 'Kare wa atarashii sumaho o hoshigatte imasu.', de: 'Er zeigt, dass er ein neues Smartphone haben will.' },
            { jp: 'その猫は抱かれるのを嫌がる。', romaji: 'Sono neko wa dakareru no o iyagaru.', de: 'Diese Katze mag es nicht, hochgehoben zu werden.' }
          ],
          tip: '欲しがる ist fuer andere Personen oft die natuerlichere Wahl als einfach ほしい.'
        },
        {
          heading: 'Der Kontrast zu ～たい, ～ほしい und ～たがる',
          text: '<strong>～たい</strong> und <strong>～ほしい</strong> benutzt man in erster Linie fuer die eigenen Wuensche oder sehr direkte Fragen. Bei anderen Personen ist das oft zu direkt. Dafuer gibt es sichtbare Wunschformen wie <strong>～たがる</strong> und die breitere Reaktionsform <strong>～がる</strong>. ～たがる gehoert also funktional in dieselbe Familie, aber speziell fuer Verben im Wunschbereich.',
          examples: [
            { jp: '私は帰りたいです。', romaji: 'Watashi wa kaeritai desu.', de: 'Ich will nach Hause.' },
            { jp: '彼は帰りたがっています。', romaji: 'Kare wa kaeritagatte imasu.', de: 'Er zeigt, dass er nach Hause will.' },
            { jp: '彼は新しい本を欲しがっています。', romaji: 'Kare wa atarashii hon o hoshigatte imasu.', de: 'Er scheint dieses neue Buch haben zu wollen.' }
          ],
          tip: 'Selbstwunsch und beobachteter Wunsch duerfen nicht vermischt werden. Genau dafuer braucht man diese Formenfamilie.'
        },
        {
          heading: 'Typische Lernfallen',
          text: 'Viele Lernende sagen ueber andere Personen direkt ～たい oder ～ほしい, obwohl Japanisch hier zurueckhaltender ist. Eine zweite Fehlerquelle ist, ～がる zu benutzen, obwohl gar kein beobachtbares Verhalten vorliegt. Die Form lebt von sichtbaren Anzeichen, Reaktionen oder Gewohnheiten.',
          examples: [
            { jp: '子どもは暗い部屋を怖がります。', romaji: 'Kodomo wa kurai heya o kowagarimasu.', de: 'Kinder haben oft Angst vor dunklen Zimmern.' },
            { jp: '彼は人前で話すのを嫌がっています。', romaji: 'Kare wa hitomae de hanasu no o iyagatte imasu.', de: 'Er zeigt, dass er nicht gern vor Leuten spricht.' }
          ],
          tip: 'Ein guter Kontrollsatz ist: „Woran sehe ich das?“ Wenn es sichtbare Anzeichen gibt, passt ～がる oft gut.'
        }
      ]
    }
  ];

  // Render lessons by level progression (N5 -> N1) and didactic order, not file order.
  // Future additions should set `learningOrder` within their level when they need a
  // specific position; otherwise they fall back behind the curated order of that level.
  var LEVEL_DISPLAY_ORDER = ['N5', 'N5/N4', 'N4', 'N4/N3', 'N3', 'N3/N2', 'N2', 'N2/N1', 'N1'];
  // BEGIN REVIEWED ADVANCED LESSONS
  LESSONS.push.apply(LESSONS, [
  {
    "id": "lesson-n1-pretext",
    "number": 146,
    "title": "～にかこつけて / ～にかまけて",
    "subtitle": "Vorwand oder völlige Vereinnahmung?",
    "level": "N1",
    "grammarIds": [
      "n1-nikakotsukete",
      "n1-nikamakete"
    ],
    "intro": "Beide Ausdrücke erklären ein Verhalten mit einem anderen Umstand. Entscheidend ist, ob jemand diesen Umstand als Vorwand benutzt oder so davon beansprucht wird, dass anderes liegen bleibt.",
    "sections": [
      {
        "heading": "にかこつけて — etwas als Vorwand nutzen",
        "text": "Nomen + にかこつけて. Der genannte Grund wird vorgeschoben, um eine andere Absicht zu verfolgen. Der Sprecher betrachtet das meist kritisch. Ein neutraler Anlass wird eher mit をきっかけに ausgedrückt.",
        "examples": [
          {
            "jp": "出張にかこつけて、友人に会いに行った。",
            "romaji": "Shucchō ni kakotsukete, yūjin ni ai ni itta.",
            "de": "Unter dem Vorwand einer Dienstreise besuchte er einen Freund."
          },
          {
            "jp": "忙しさにかこつけて、返事を先延ばしにした。",
            "romaji": "Isogashisa ni kakotsukete, henji o saki nobashi ni shita.",
            "de": "Mit Geschäftigkeit als Vorwand schob ich die Antwort hinaus."
          }
        ]
      },
      {
        "heading": "にかまけて — davon in Beschlag genommen",
        "text": "Nomen + にかまけて. Arbeit, Vergnügen oder eine andere Beschäftigung nimmt jemanden völlig ein. Häufig folgt eine vernachlässigte Pflicht. Anders als bei にかこつけて muss kein vorgeschobener Grund vorliegen.",
        "examples": [
          {
            "jp": "仕事にかまけて、家族との時間を大切にしてこなかった。",
            "romaji": "Shigoto ni kamakete, kazoku to no jikan o taisetsu ni shite konakatta.",
            "de": "Ich war so von der Arbeit beansprucht, dass ich die Zeit mit meiner Familie vernachlässigte."
          },
          {
            "jp": "遊びにかまけて、宿題を忘れていた。",
            "romaji": "Asobi ni kamakete, shukudai o wasurete ita.",
            "de": "Vor lauter Spielen hatte ich die Hausaufgaben vergessen."
          }
        ],
        "tip": "Selbstprüfung: Ist 忙しい nur eine Ausrede? Dann にかこつけて. Wird jemand tatsächlich von der Arbeit vereinnahmt? Dann にかまけて."
      }
    ]
  },
  {
    "id": "lesson-n1-unavoidable",
    "number": 147,
    "title": "～ずにはおかない / ～ずにはすまない",
    "subtitle": "Sichere Wirkung oder unvermeidliche Pflicht",
    "level": "N1",
    "grammarIds": [
      "n1-zu-ni-wa-okanai",
      "n1-zu-ni-wa-sumanai",
      "n1-nai-de-wa-sumanai"
    ],
    "intro": "Die ähnliche Form verdeckt einen wichtigen Unterschied: Eine Wirkung wird sicher eintreten, oder eine Handlung ist aus Verantwortung unvermeidlich. Beide verwenden den negativen Verbstamm; する wird zu せず.",
    "sections": [
      {
        "heading": "ずにはおかない — wird sicher bewirken",
        "text": "ない-Form ohne ない + ずにはおかない. Der Sprecher erwartet eine starke, unvermeidliche Wirkung oder drückt einen festen Entschluss aus. Besonders typisch sind Verben wie 感動させる und 驚かせる.",
        "examples": [
          {
            "jp": "この映画は見る人を感動させずにはおかない。",
            "romaji": "Kono eiga wa miru hito o kandō sasezu ni wa okanai.",
            "de": "Dieser Film wird die Zuschauer unweigerlich bewegen."
          },
          {
            "jp": "彼女の発言は議論を呼ばずにはおかないだろう。",
            "romaji": "Kanojo no hatsugen wa giron o yobazu ni wa okanai darō.",
            "de": "Ihre Äußerung wird bestimmt eine Diskussion auslösen."
          }
        ]
      },
      {
        "heading": "ずにはすまない — darum kommt man nicht herum",
        "text": "Eine Entschuldigung, Erklärung oder andere notwendige Reaktion lässt sich unter den Umständen nicht vermeiden. Die Variante ないではすまない hat dieselbe Grundbedeutung. Es geht häufig um soziale oder moralische Verantwortung.",
        "examples": [
          {
            "jp": "人に迷惑をかけた以上、謝らずにはすまない。",
            "romaji": "Hito ni meiwaku o kaketa ijō, ayamarazu ni wa sumanai.",
            "de": "Weil ich anderen Umstände gemacht habe, komme ich um eine Entschuldigung nicht herum."
          },
          {
            "jp": "これほど大きな変更は、説明しないではすまない。",
            "romaji": "Kore hodo ōkina henkō wa, setsumei shinai de wa sumanai.",
            "de": "Eine so große Änderung kann nicht ohne Erklärung bleiben."
          }
        ],
        "tip": "Probe: Eine Geschichte bewegt ihre Leser → 感動させずにはおかない. Man muss sich für einen Fehler entschuldigen → 謝らずにはすまない."
      }
    ]
  },
  {
    "id": "lesson-n1-concessions",
    "number": 148,
    "title": "～ならいざしらず / ～ならまだしも",
    "subtitle": "Ausnahmen einräumen und Grenzen ziehen",
    "level": "N1",
    "grammarIds": [
      "n1-naraizashirazu",
      "n1-naramad ashimo"
    ],
    "intro": "Beide Muster stellen zwei Fälle gegenüber. Der erste wird ausgenommen oder gerade noch akzeptiert, der zweite wird kritisch beurteilt. Die Wertung sollte im Kontext deutlich werden.",
    "sections": [
      {
        "heading": "ならいざしらず — bei A vielleicht, aber nicht bei B",
        "text": "Nomen + ならいざしらず. Der Sprecher lässt den ersten Fall ausdrücklich beiseite und betont, dass sein Urteil für den zweiten gilt. Häufig steht ein Gegensatz wie 昔 versus 今 oder 初心者 versus 経験者.",
        "examples": [
          {
            "jp": "昔ならいざしらず、今は海外にも簡単に連絡できる。",
            "romaji": "Mukashi nara iza shirazu, ima wa kaigai ni mo kantan ni renraku dekiru.",
            "de": "Früher mag das anders gewesen sein, aber heute erreicht man Menschen im Ausland leicht."
          },
          {
            "jp": "初心者ならいざしらず、経験者がこの手順を知らないのは困る。",
            "romaji": "Shoshinsha nara iza shirazu, keikensha ga kono tejun o shiranai no wa komaru.",
            "de": "Bei Anfängern wäre es verständlich; bei Erfahrenen ist Unkenntnis dieses Ablaufs problematisch."
          }
        ]
      },
      {
        "heading": "ならまだしも — A wäre noch hinnehmbar",
        "text": "Nomen oder ein nominalisierter Sachverhalt + ならまだしも. Der erste Fall liegt noch innerhalb einer akzeptablen Grenze, der zweite überschreitet sie. Die Bedeutung ist nicht bloß eine neutrale Bedingung.",
        "examples": [
          {
            "jp": "一日ならまだしも、一週間も返事がないのは心配だ。",
            "romaji": "Ichinichi nara mada shimo, isshūkan mo henji ga nai no wa shinpai da.",
            "de": "Ein Tag wäre noch verständlich; eine Woche ohne Antwort macht mir Sorgen."
          },
          {
            "jp": "冗談ならまだしも、本気で言っているなら問題だ。",
            "romaji": "Jōdan nara mada shimo, honki de itte iru nara mondai da.",
            "de": "Als Scherz wäre es noch hinnehmbar, aber ernst gemeint wäre es ein Problem."
          }
        ],
        "tip": "Für eine erkennbare Toleranzgrenze passt ならまだしも besonders gut. ならいざしらず nimmt einen anderen Fall aus der Aussage heraus."
      }
    ]
  },
  {
    "id": "lesson-n1-only-then",
    "number": 149,
    "title": "～にして初めて / ～て初めて",
    "subtitle": "Wann eine Erfahrung wirklich Verständnis bringt",
    "level": "N1",
    "grammarIds": [
      "n1-nishitehajimete",
      "n2-te-hajimete"
    ],
    "intro": "Beide Muster bedeuten in passenden Kontexten „erst dann“. Die Anschlussform zeigt, ob eine Handlung oder ein bestimmter Zeitpunkt beziehungsweise Zustand als Voraussetzung genannt wird.",
    "sections": [
      {
        "heading": "て初めて — erst nachdem etwas geschieht",
        "text": "Verb in der て-Form + 初めて. Die Erfahrung ermöglicht eine Einsicht oder Veränderung, die vorher nicht möglich war. Das unterscheidet sich von 初めて日本に行く: Dort heißt es lediglich zum ersten Mal nach Japan fahren.",
        "examples": [
          {
            "jp": "一人で暮らして初めて、家事の大変さが分かった。",
            "romaji": "Hitori de kurashite hajimete, kaji no taihensa ga wakatta.",
            "de": "Erst als ich allein lebte, begriff ich, wie viel Arbeit der Haushalt macht."
          },
          {
            "jp": "説明を聞いて初めて、間違いに気づいた。",
            "romaji": "Setsumei o kiite hajimete, machigai ni kizuita.",
            "de": "Erst durch die Erklärung bemerkte ich den Fehler."
          }
        ]
      },
      {
        "heading": "にして初めて — erst auf dieser Stufe",
        "text": "Nomen + にして初めて. Schriftsprachlich betont: Erst in diesem Alter, in dieser Lage oder mit diesem Maß an Erfahrung wird etwas möglich. Die Form präsentiert die Voraussetzung als besonders bedeutsam.",
        "examples": [
          {
            "jp": "四十歳にして初めて、自分の店を持った。",
            "romaji": "Yonjussai ni shite hajimete, jibun no mise o motta.",
            "de": "Erst mit vierzig eröffnete ich mein eigenes Geschäft."
          },
          {
            "jp": "長年の経験にして初めて可能になる判断もある。",
            "romaji": "Naganen no keiken ni shite hajimete kanō ni naru handan mo aru.",
            "de": "Manche Einschätzungen werden erst durch langjährige Erfahrung möglich."
          }
        ],
        "tip": "Verb vor der Lücke? 暮らして初めて. Altersangabe als hervorgehobene Schwelle? 四十歳にして初めて."
      }
    ]
  },
  {
    "id": "lesson-n1-reproach",
    "number": 150,
    "title": "～ものを / ～ではあるまいし",
    "subtitle": "Bedauern und Vorwürfe erkennen",
    "level": "N1",
    "grammarIds": [
      "n1-mono-wo",
      "n1-de-wa-aru-mai-shi"
    ],
    "intro": "Diese Muster transportieren eine Haltung des Sprechers. Wer nur den Sachverhalt übersetzt, übersieht leicht Bedauern, Kritik oder einen belehrenden Ton. Für neutrale Bitten sind sie selten die beste Wahl.",
    "sections": [
      {
        "heading": "ものを — es hätte anders kommen können",
        "text": "Verb oder Adjektiv in der normalen Form + ものを. Oft steht vorher eine Bedingung: Hätte jemand anders gehandelt, wäre ein besseres Ergebnis möglich gewesen. Der zweite Teil kann unausgesprochen bleiben.",
        "examples": [
          {
            "jp": "早く相談してくれれば、手伝えたものを。",
            "romaji": "Hayaku sōdan shite kurereba, tetsudaeta mono o.",
            "de": "Hättest du früher mit mir gesprochen, hätte ich dir doch helfen können."
          },
          {
            "jp": "傘を持っていけばよかったものを、置いてきてしまった。",
            "romaji": "Kasa o motte ikeba yokatta mono o, oite kite shimatta.",
            "de": "Ich hätte den Schirm mitnehmen sollen, habe ihn aber liegen lassen."
          }
        ]
      },
      {
        "heading": "ではあるまいし — schließlich ist es nicht …",
        "text": "Nomen + ではあるまいし. Der ausgeschlossene Fall dient als Begründung für Kritik oder eine Aufforderung. 子供ではあるまいし klingt schnell herablassend. In höflicher Zusammenarbeit besser direkt und sachlich formulieren.",
        "examples": [
          {
            "jp": "子供ではあるまいし、自分で片付けなさい。",
            "romaji": "Kodomo de wa aru mai shi, jibun de katazukenasai.",
            "de": "Du bist schließlich kein Kind mehr; räum selbst auf."
          },
          {
            "jp": "試験ではあるまいし、そんなに緊張しなくてもいい。",
            "romaji": "Shiken de wa aru mai shi, sonna ni kinchō shinakute mo ii.",
            "de": "Es ist doch keine Prüfung; du musst nicht so angespannt sein."
          }
        ],
        "tip": "ものを blickt häufig bedauernd auf eine verpasste Möglichkeit. ではあるまいし zieht einen kritischen Vergleich im Hier und Jetzt."
      }
    ]
  },
  {
    "id": "lesson-n1-side-actions",
    "number": 151,
    "title": "～がてら / ～かたがた / ～ともなく",
    "subtitle": "Nebenabsicht, förmlicher Anlass oder ohne Absicht",
    "level": "N1",
    "grammarIds": [
      "n1-gatera",
      "n1-katagata",
      "n1-tomonaku-tomonashini"
    ],
    "intro": "Nicht jede beiläufige Handlung funktioniert gleich. がてら verbindet Zwecke, かたがた nennt einen förmlichen Anlass, und ともなく beschreibt eine Handlung ohne klare Absicht.",
    "sections": [
      {
        "heading": "がてら — die Gelegenheit mitnutzen",
        "text": "Nomen oder ます-Stamm + がてら. Eine Handlung wird mit einer zweiten verbunden, oft bei einem Weg nach draußen. Anders als ながら geht es häufig um zwei Zwecke desselben Ausflugs, nicht um exakte Gleichzeitigkeit.",
        "examples": [
          {
            "jp": "散歩がてら、パンを買いに行った。",
            "romaji": "Sanpo gatera, pan o kai ni itta.",
            "de": "Bei einem Spaziergang ging ich auch Brot kaufen."
          },
          {
            "jp": "友人を駅まで送りがてら、買い物をした。",
            "romaji": "Yūjin o eki made okuri gatera, kaimono o shita.",
            "de": "Ich begleitete meinen Freund zum Bahnhof und erledigte dabei Einkäufe."
          }
        ]
      },
      {
        "heading": "かたがた — aus diesem Anlass zugleich",
        "text": "Nomen + かたがた. Förmlich, besonders mit お礼・お詫び・ご挨拶 und einem Besuch. Nicht beliebig an jedes Verb anschließen.",
        "examples": [
          {
            "jp": "お礼かたがた、ご挨拶に伺いました。",
            "romaji": "Orei katagata, goaisatsu ni ukagaimashita.",
            "de": "Ich bin gekommen, um mich zu bedanken und Sie zugleich zu begrüßen."
          },
          {
            "jp": "ご報告かたがた、先生をお訪ねした。",
            "romaji": "Gohōkoku katagata, sensei o otazune shita.",
            "de": "Ich besuchte die Lehrperson auch, um Bericht zu erstatten."
          }
        ]
      },
      {
        "heading": "ともなく — ohne klare Absicht",
        "text": "Wörterbuchform + ともなく, besonders bei 見る・聞く・考える. Eine Wahrnehmung läuft ungezielt ab. Dies ist kein weiterer Zweck eines geplanten Besuchs.",
        "examples": [
          {
            "jp": "見るともなく窓の外を見ていた。",
            "romaji": "Miru tomo naku mado no soto o mite ita.",
            "de": "Ich schaute gedankenverloren aus dem Fenster."
          },
          {
            "jp": "聞くともなく聞いていた話が、急に気になった。",
            "romaji": "Kiku tomo naku kiite ita hanashi ga, kyū ni ki ni natta.",
            "de": "Das Gespräch, dem ich beiläufig zugehört hatte, weckte plötzlich mein Interesse."
          }
        ],
        "tip": "Zwei bewusst verbundene Zwecke → がてら. Förmlicher Besuchsanlass → かたがた. Ungezielte Wahrnehmung → ともなく."
      }
    ]
  },
  {
    "id": "lesson-n1-instant",
    "number": 152,
    "title": "～が早いか / ～たとたん",
    "subtitle": "Kaum geschehen – schon passiert das Nächste",
    "level": "N1",
    "grammarIds": [
      "n1-ga-hayai-ka",
      "n3-totan"
    ],
    "intro": "Beide Ausdrücke verbinden zwei Ereignisse, die fast gleichzeitig ablaufen. たとたん ist alltäglich und betont oft die Überraschung; が早いか ist schriftsprachlich und betont die Schnelligkeit einer bewussten Handlung.",
    "sections": [
      {
        "heading": "たとたん — genau in dem Moment (N3)",
        "text": "Verb (た-Form) + とたん(に). Das zweite Ereignis kommt meist unerwartet und ist nicht vom Sprecher gesteuert. Sehr häufig im Gespräch.",
        "examples": [
          {
            "jp": "ドアを開けたとたん、猫が飛び出してきた。",
            "romaji": "Doa o aketa totan, neko ga tobidashite kita.",
            "de": "Genau als ich die Tür öffnete, sprang die Katze heraus."
          },
          {
            "jp": "立ち上がったとたんに、めまいがした。",
            "romaji": "Tachiagatta totan ni, memai ga shita.",
            "de": "In dem Moment, als ich aufstand, wurde mir schwindlig."
          }
        ]
      },
      {
        "heading": "が早いか — kaum dass (N1)",
        "text": "Verb (Wörterbuchform / た-Form) + が早いか. Jemand handelt blitzschnell nach dem ersten Ereignis. Typisch für erzählende Texte; der zweite Teil ist keine Bitte und kein Wille.",
        "examples": [
          {
            "jp": "彼は電話を切るが早いか、部屋を飛び出した。",
            "romaji": "Kare wa denwa o kiru ga hayai ka, heya o tobidashita.",
            "de": "Kaum hatte er aufgelegt, stürmte er aus dem Zimmer."
          },
          {
            "jp": "子どもはおもちゃを受け取るが早いか、箱を開け始めた。",
            "romaji": "Kodomo wa omocha o uketoru ga hayai ka, hako o akehajimeta.",
            "de": "Kaum hatte das Kind das Spielzeug bekommen, begann es die Schachtel zu öffnen."
          }
        ],
        "tip": "Ist das zweite Ereignis eine Überraschung, die einem passiert (めまいがした)? Dann たとたん. Handelt jemand absichtlich und sofort (飛び出した)? Dann passt が早いか – oder ebenso や否や."
      }
    ]
  },
  {
    "id": "lesson-n1-tendency",
    "number": 153,
    "title": "～きらいがある / ～がち",
    "subtitle": "Neigungen beschreiben – neutral oder kritisch?",
    "level": "N1",
    "grammarIds": [
      "n1-kirai-ga-aru",
      "n4-gachi"
    ],
    "intro": "Beide Ausdrücke beschreiben, dass etwas häufig vorkommt oder jemand zu etwas neigt. がち ist alltäglich und beschreibt eher Zustände; きらいがある urteilt aus der Distanz über eine unerwünschte Eigenschaft.",
    "sections": [
      {
        "heading": "がち — kommt oft vor (N3)",
        "text": "Verb (ます-Stamm) / Nomen + がち. Häufig bei Dingen, die man nicht ganz steuern kann: 病気がち, 遅れがち, 曇りがち. Meist leicht negativ, aber nicht wertend.",
        "examples": [
          {
            "jp": "冬は運動不足になりがちだ。",
            "romaji": "Fuyu wa undō busoku ni narigachi da.",
            "de": "Im Winter bewegt man sich leicht zu wenig."
          },
          {
            "jp": "この時計は最近遅れがちだ。",
            "romaji": "Kono tokei wa saikin okuregachi da.",
            "de": "Diese Uhr geht in letzter Zeit oft nach."
          }
        ]
      },
      {
        "heading": "きらいがある — hat die (schlechte) Angewohnheit (N1)",
        "text": "Verb (Wörterbuchform) / Nomen + の + きらいがある. Beschreibt eine Charaktereigenschaft oder Haltung, die der Sprecher kritisiert. Nur für Menschen, Gruppen und ihr Verhalten.",
        "examples": [
          {
            "jp": "彼は人の話を最後まで聞かないきらいがある。",
            "romaji": "Kare wa hito no hanashi o saigo made kikanai kirai ga aru.",
            "de": "Er hat die Angewohnheit, anderen nicht bis zum Ende zuzuhören."
          },
          {
            "jp": "日本の会議は結論を先送りにするきらいがある。",
            "romaji": "Nihon no kaigi wa ketsuron o sakiokuri ni suru kirai ga aru.",
            "de": "Japanische Besprechungen neigen dazu, Entscheidungen zu vertagen."
          }
        ],
        "tip": "Eine Uhr oder das Wetter kann nicht きらいがある – dafür がち. Wer ein Urteil über das Verhalten einer Person fällt, greift zu きらいがある."
      }
    ]
  },
  {
    "id": "lesson-n1-at-least",
    "number": 154,
    "title": "～ないまでも / ～なりとも",
    "subtitle": "Wenigstens das – mit weniger zufrieden sein",
    "level": "N1",
    "grammarIds": [
      "n1-nai-made-mo",
      "n1-nari-tomo"
    ],
    "intro": "Beide Ausdrücke senken die Erwartung: Das Ideal ist nicht erreichbar, aber ein Minimum soll es sein. ないまでも nennt das unerreichte Ideal ausdrücklich; なりとも hängt an einer kleinen Menge.",
    "sections": [
      {
        "heading": "ないまでも — wenn schon nicht X, dann wenigstens Y",
        "text": "Verb (ない-Form) + までも, danach das Minimum, oft mit せめて oder 少なくとも. Typisch: ～とは言わないまでも.",
        "examples": [
          {
            "jp": "満点とは言わないまでも、八十点は取りたい。",
            "romaji": "Manten to wa iwanai made mo, hachijutten wa toritai.",
            "de": "Ich will nicht sagen die volle Punktzahl, aber achtzig Punkte möchte ich schon."
          },
          {
            "jp": "手伝わないまでも、邪魔はしないでほしい。",
            "romaji": "Tetsudawanai made mo, jama wa shinaide hoshii.",
            "de": "Wenn du schon nicht hilfst, dann stör wenigstens nicht."
          }
        ]
      },
      {
        "heading": "なりとも — auch wenn es nur wenig ist",
        "text": "Mengenangabe (少し, 多少, 一目, わずか) + なりとも. Höflich-schriftlich, häufig in Bitten, Wünschen und Stellenanzeigen.",
        "examples": [
          {
            "jp": "多少なりとも力になれればと思います。",
            "romaji": "Tashō nari tomo chikara ni narereba to omoimasu.",
            "de": "Ich hoffe, zumindest ein wenig helfen zu können."
          },
          {
            "jp": "一日なりとも早く回復されることを願っています。",
            "romaji": "Ichinichi nari tomo hayaku kaifuku sareru koto o negatte imasu.",
            "de": "Ich wünsche Ihnen, dass Sie auch nur einen Tag früher genesen."
          }
        ],
        "tip": "Nennt der Satz das Ideal (満点, 毎日) und dann das Minimum? ないまでも. Steht nur eine kleine Menge (少し, 多少) im Mittelpunkt? なりとも – im Alltag einfach でも."
      }
    ]
  },
  {
    "id": "lesson-n1-face",
    "number": 155,
    "title": "～こととて / ～手前",
    "subtitle": "Begründen, um Nachsicht zu bitten oder das Gesicht zu wahren",
    "level": "N1",
    "grammarIds": [
      "n1-koto-tote",
      "n1-temae"
    ],
    "intro": "Beide Ausdrücke begründen etwas mit Blick auf andere Menschen. こととて bittet um Verständnis für einen Fehler; 手前 erklärt, warum man sich wegen des eigenen Ansehens zu etwas gezwungen sieht.",
    "sections": [
      {
        "heading": "こととて — weil ja … (bitte um Nachsicht)",
        "text": "Verb / Nomen + の + こととて. Altmodisch-höflich, vor allem in Entschuldigungen: Der Grund soll den Fehler verständlich machen.",
        "examples": [
          {
            "jp": "初めてのこととて、うまくできず申し訳ありません。",
            "romaji": "Hajimete no koto tote, umaku dekizu mōshiwake arimasen.",
            "de": "Da es das erste Mal war, hat es nicht gut geklappt – das tut mir leid."
          },
          {
            "jp": "何分急なこととて、お返事が遅れました。",
            "romaji": "Nanibun kyū na koto tote, ohenji ga okuremashita.",
            "de": "Da alles so plötzlich kam, hat sich meine Antwort verzögert."
          }
        ]
      },
      {
        "heading": "手前 — mit Rücksicht auf das eigene Ansehen",
        "text": "Verb (た-Form / Wörterbuchform) / Nomen + の + 手前. Man hat etwas gesagt oder steht vor anderen und kann deshalb nicht zurück. Danach folgt meist ～わけにはいかない oder ～しかない.",
        "examples": [
          {
            "jp": "皆の前で約束した手前、やめるわけにはいかない。",
            "romaji": "Mina no mae de yakusoku shita temae, yameru wake ni wa ikanai.",
            "de": "Da ich es vor allen versprochen habe, kann ich nicht aufhören."
          },
          {
            "jp": "部下の手前、上司が弱音を吐くわけにはいかない。",
            "romaji": "Buka no temae, jōshi ga yowane o haku wake ni wa ikanai.",
            "de": "Vor den Mitarbeitern darf der Chef keine Schwäche zeigen."
          }
        ],
        "tip": "Entschuldigt man sich für etwas Geschehenes? こととて. Erklärt man, warum man etwas tun muss, um sein Gesicht zu wahren? 手前."
      }
    ]
  },
  {
    "id": "lesson-n1-extreme",
    "number": 156,
    "title": "～ったらない / ～極まりない",
    "subtitle": "Gefühle und Urteile auf die Spitze treiben",
    "level": "N1",
    "grammarIds": [
      "n1-ttara-nai",
      "n1-kiwamarinai"
    ],
    "intro": "Beide Ausdrücke bedeuten „äußerst“. ったらない klingt gesprochen und drückt ein eigenes Gefühl aus; 極まりない ist steif-schriftlich und bewertet ein Verhalten oder einen Zustand.",
    "sections": [
      {
        "heading": "ったらない — unbeschreiblich (gesprochen)",
        "text": "い-Adj + ったらない; mit Nomen auf ～さ: ～といったらない. Oft für eigene Gefühle wie Angst, Scham, Einsamkeit oder Ärger.",
        "examples": [
          {
            "jp": "一人の夜は寂しいったらない。",
            "romaji": "Hitori no yoru wa sabishii ttara nai.",
            "de": "Allein verbrachte Abende sind furchtbar einsam."
          },
          {
            "jp": "あの時の悔しさといったらなかった。",
            "romaji": "Ano toki no kuyashisa to ittara nakatta.",
            "de": "Mein Ärger damals war unbeschreiblich."
          }
        ]
      },
      {
        "heading": "極まりない — äußerst (schriftlich, wertend)",
        "text": "な-Adj-Stamm + 極まりない / 極まる. Typisch mit 失礼, 危険, 不愉快, 無責任. Klingt amtlich oder empört und passt zu Kritik an einem Verhalten.",
        "examples": [
          {
            "jp": "運転中のスマホ操作は危険極まりない。",
            "romaji": "Unten chū no sumaho sōsa wa kiken kiwamarinai.",
            "de": "Das Smartphone beim Fahren zu bedienen ist äußerst gefährlich."
          },
          {
            "jp": "連絡もなく約束を破るとは、失礼極まりない。",
            "romaji": "Renraku mo naku yakusoku o yaburu to wa, shitsurei kiwamarinai.",
            "de": "Ohne Nachricht eine Verabredung platzen zu lassen, ist äußerst unhöflich."
          }
        ],
        "tip": "い-Adjektiv und eigenes Gefühl im Gespräch? ったらない. な-Adjektiv und ein kritisches Urteil in formellem Ton? 極まりない."
      }
    ]
  },
  {
    "id": "lesson-n1-ikan",
    "number": 157,
    "title": "いかんせん / ～いかんでは",
    "subtitle": "Zwei Ausdrücke mit 如何（いかん）",
    "level": "N1",
    "grammarIds": [
      "n1-ikansen",
      "n1-ikan-de-wa"
    ],
    "intro": "Beide Ausdrücke gehen auf das klassische 如何 („wie“) zurück, haben aber ganz verschiedene Aufgaben: いかんせん bedauert ein Hindernis, ～いかんでは macht ein Ergebnis von etwas abhängig.",
    "sections": [
      {
        "heading": "いかんせん — leider lässt sich nichts machen",
        "text": "Satzeinleitend, meist nach einem が／けれど-Satz mit dem Positiven: Man würde gern, aber das Hindernis ist stärker.",
        "examples": [
          {
            "jp": "行きたい気持ちはあるが、いかんせんお金がない。",
            "romaji": "Ikitai kimochi wa aru ga, ikansen okane ga nai.",
            "de": "Lust hätte ich schon, aber leider fehlt mir das Geld."
          },
          {
            "jp": "アイデアは面白い。いかんせん実現は難しい。",
            "romaji": "Aidea wa omoshiroi. Ikansen jitsugen wa muzukashii.",
            "de": "Die Idee ist interessant. Leider ist sie schwer umzusetzen."
          }
        ]
      },
      {
        "heading": "～いかんでは — je nach …",
        "text": "Nomen (+ の) + いかんでは / いかんによっては. Das Ergebnis hängt vom genannten Faktor ab; Gegenstück: ～いかんによらず („unabhängig von“).",
        "examples": [
          {
            "jp": "試験の結果いかんでは、留年もあり得る。",
            "romaji": "Shiken no kekka ikan de wa, ryūnen mo arieru.",
            "de": "Je nach Prüfungsergebnis ist auch eine Wiederholung des Jahres möglich."
          },
          {
            "jp": "天候のいかんによっては、試合が中止になる。",
            "romaji": "Tenkō no ikan ni yotte wa, shiai ga chūshi ni naru.",
            "de": "Je nach Wetter wird das Spiel abgesagt."
          }
        ],
        "tip": "Steht der Ausdruck am Satzanfang und klagt über ein Hindernis? いかんせん. Folgt er einem Nomen und nennt eine Bedingung? いかんでは."
      }
    ]
  }
]);
  var reviewedLessonPatterns = {
  "lesson-1": [
    "wa",
    "ga"
  ],
  "lesson-2": [
    "wo",
    "ni",
    "de"
  ],
  "lesson-3": [
    "desu",
    "masu",
    "masen",
    "mashita",
    "masen-deshita",
    "ja-nai",
    "deshita",
    "ja-nakatta"
  ],
  "lesson-4": [
    "i-adj-present",
    "i-adj-negative",
    "i-adj-past",
    "i-adj-past-negative",
    "na-adj-present",
    "na-adj-negative",
    "na-adj-past",
    "na-adj-past-negative"
  ],
  "lesson-5": [
    "te-form"
  ],
  "lesson-6": [
    "mashita",
    "masen-deshita",
    "i-adj-past",
    "i-adj-past-negative",
    "na-adj-past",
    "deshita",
    "ja-nakatta"
  ],
  "lesson-7": [
    "masen",
    "i-adj-negative",
    "na-adj-negative",
    "ja-nai",
    "mada",
    "n5-masen-ka"
  ],
  "lesson-8": [
    "tai",
    "ga-hoshii",
    "n4-tehoshii",
    "koto-ga-dekiru"
  ],
  "lesson-9": [
    "kara-because",
    "node",
    "kedo",
    "noni"
  ],
  "lesson-10": [
    "tara",
    "n4-ba",
    "n4-to-conditional",
    "n4-nara"
  ],
  "lesson-11": [
    "n4-rareru",
    "keigo-sonkeigo-reraru"
  ],
  "lesson-12": [
    "n4-saseru",
    "n4-sasetekudasai",
    "n4-saserareru"
  ],
  "lesson-13": [
    "n4-teageru",
    "n4-tekureru",
    "n4-temorau",
    "keigo-kenjougo-sashiageru",
    "keigo-sonkeigo-kudasaru",
    "keigo-kenjougo-itadaku"
  ],
  "lesson-14": [
    "n4-potential"
  ],
  "lesson-15": [
    "te-iru"
  ],
  "lesson-16": [
    "n4-sou-appearance",
    "n4-adj-souna",
    "n4-you-da",
    "n4-mitai-da",
    "n4-rashii",
    "n4-rashii-adj",
    "n4-sou-hearsay"
  ],
  "lesson-17": [
    "n4-relative-clause"
  ],
  "lesson-18": [
    "n4-tame-ni",
    "n4-you-ni-purpose",
    "n4-you-ni-naru",
    "n4-you-ni-suru",
    "n4-you-ni-shiteiru"
  ],
  "lesson-19": [
    "n4-toiu",
    "n4-tte",
    "to-omoimasu"
  ],
  "lesson-20": [
    "n3-keigo-sonkei",
    "keigo-sonkeigo-oninaru",
    "keigo-sonkeigo-reraru",
    "n3-keigo-kenjou",
    "keigo-kenjougo-osuru"
  ],
  "lesson-21": [
    "n4-you-ni-suru",
    "n4-you-ni-shiteiru",
    "n4-you-ni-naru"
  ],
  "lesson-22": [
    "te-shimau",
    "n4-te-shimau-casual"
  ],
  "lesson-23": [
    "n4-tabakari",
    "n4-bakari-p",
    "n3-bakari-ka",
    "n3-bakari-ni"
  ],
  "lesson-24": [
    "n4-koto-ni-suru",
    "n4-koto-ni-naru",
    "n3-koto-ni-suru-2"
  ],
  "lesson-25": [
    "n4-wake-da",
    "n2-wake-ga-nai",
    "n4-wake-ni-ikanai",
    "n3-wake-dewa-nai"
  ],
  "lesson-26": [
    "n4-toshite",
    "n4-ni-totte",
    "n4-ni-yotte"
  ],
  "lesson-27": [
    "n2-ippou-de",
    "n2-ippou-da",
    "n3-hanmen"
  ],
  "lesson-28": [
    "n4-ni-taishite",
    "n4-ni-tsuite"
  ],
  "lesson-29": [
    "n3-mono-da",
    "n2-mono-dewa-nai",
    "n2-mono-dakara"
  ],
  "lesson-30": [
    "n4-koso",
    "n3-te-koso",
    "n3-kara-koso"
  ],
  "lesson-31": [
    "temo-ii",
    "n4-tewa-ikenai",
    "n4-cha-ikenai",
    "nakutemo-ii"
  ],
  "lesson-32": [
    "n3-bakari-ka",
    "n1-nomi-narazu"
  ],
  "lesson-33": [
    "n3-tara-ii-ba-ii"
  ],
  "lesson-34": [
    "n4-hazu-da",
    "n4-hazu-ga-nai"
  ],
  "lesson-35": [
    "n4-tame-ni",
    "n4-you-ni-purpose"
  ],
  "lesson-36": [
    "n3-ni-shite-wa",
    "n3-wari-ni"
  ],
  "lesson-37": [
    "n4-beki-da"
  ],
  "lesson-38": [
    "n3-kiri",
    "n3-ppanashi"
  ],
  "lesson-39": [
    "n1-monogaaru",
    "n3-to-iu-mono-da",
    "n3-mono-da"
  ],
  "lesson-40": [
    "n4-ni-taishite",
    "n3-ni-kurabete",
    "n3-ni-kanshite"
  ],
  "lesson-41": [
    "n3-ba-hodo"
  ],
  "lesson-42": [
    "n3-ppoi-negative",
    "n4-ppoi",
    "n4-gachi",
    "n3-gimi"
  ],
  "lesson-43": [
    "n2-ni-shite-mo",
    "n3-to-shitemo",
    "n2-ni-seyo"
  ],
  "lesson-44": [
    "n3-zaruwoenai",
    "n4-wake-ni-ikanai"
  ],
  "lesson-45": [
    "n2-kaneru"
  ],
  "lesson-46": [
    "n2-ni-hoka-naranai",
    "n2-ni-suginai"
  ],
  "lesson-47": [
    "n1-tari-tomo-nai",
    "n1-sura",
    "n1-dani"
  ],
  "lesson-48": [
    "n2-wo-motte",
    "n1-wo-fumaete",
    "n1-wo-yoginaku-sareru"
  ],
  "lesson-49": [
    "n1-to-mo-naru-to"
  ],
  "lesson-50": [
    "n1-n-bakari-ni",
    "n1-majiki",
    "n1-bekarazu"
  ],
  "lesson-51": [
    "n2-nagara-mo",
    "n3-tsutsu",
    "n3-mono-no"
  ],
  "lesson-52": [
    "n1-ni-itaru",
    "n1-ni-itatte-wa"
  ],
  "lesson-53": [
    "n1-wo-yoso-ni",
    "n1-wo-mono-tomo-sezu-ni"
  ],
  "lesson-54": [
    "n1-te-yamanai",
    "n1-ni-taenai",
    "n1-ni-katakunai"
  ],
  "lesson-55": [
    "n1-ga-saigo-tara-saigo",
    "n1-ya-inaya",
    "n1-nari"
  ],
  "lesson-56": [
    "n1-gotoki",
    "n1-ikan-ni-yorazu"
  ],
  "lesson-57": [
    "n1-kiwamarinai",
    "n1-no-kiwami",
    "n1-no-itari",
    "n1-kagirida"
  ],
  "lesson-58": [
    "n3-ni-oite",
    "n1-ni-sokushite",
    "n1-ni-soku-suru",
    "n2-wo-motte"
  ],
  "lesson-59": [
    "n3-ni-tomonatte",
    "n3-ni-tsurete"
  ],
  "lesson-60": [
    "n3-o-kikkake-ni",
    "n2-wo-keiki-ni"
  ],
  "lesson-61": [
    "n3-ni-motozuite"
  ],
  "lesson-62": [
    "n3-o-towazu",
    "n3-ni-kakawarazu"
  ],
  "lesson-63": [
    "n3-ue-de",
    "n2-ue-wa"
  ],
  "lesson-64": [
    "n3-ni-ojite"
  ],
  "lesson-65": [
    "n3-ni-watatte"
  ],
  "lesson-66": [
    "n2-wo-megutte"
  ],
  "lesson-67": [
    "n1-ni-sakidatte"
  ],
  "lesson-68": [
    "n3-o-tsujite"
  ],
  "lesson-69": [
    "n2-ni-saishite"
  ],
  "lesson-70": [
    "n3-shidai"
  ],
  "lesson-71": [
    "n3-ta-tokoro",
    "n4-tokoro-da"
  ],
  "lesson-72": [
    "n3-mono-no",
    "n2-to-wa-ie"
  ],
  "lesson-73": [
    "n4-wake-ni-ikanai"
  ],
  "lesson-74": [
    "n3-zaruwoenai"
  ],
  "lesson-75": [
    "n2-kaneru",
    "keigo-teinei-kanemasu"
  ],
  "lesson-76": [
    "n3-ppoi-negative",
    "n4-ppoi",
    "n4-gachi",
    "n3-gimi"
  ],
  "lesson-77": [
    "n2-ni-kagiri",
    "n2-ni-kagitte"
  ],
  "lesson-78": [
    "n3-muke",
    "n3-muki"
  ],
  "lesson-79": [
    "n2-sue-ni",
    "n2-ageku"
  ],
  "lesson-80": [
    "n3-ni-shitagatte"
  ],
  "lesson-82": [
    "ga-iru",
    "ga-aru",
    "n5-question-word-ka-mo"
  ],
  "lesson-83": [
    "counters"
  ],
  "lesson-84": [
    "mae-ni",
    "ato-de",
    "te-kara",
    "toki",
    "n5-goro",
    "kara",
    "made",
    "n4-aida-ni"
  ],
  "lesson-85": [
    "mou",
    "mada"
  ],
  "lesson-86": [
    "yori",
    "no-hou-ga",
    "n4-yori",
    "ichiban"
  ],
  "lesson-88": [
    "mashou",
    "n5-masen-ka",
    "mashou-ka"
  ],
  "lesson-89": [
    "nagara",
    "tari-tari"
  ],
  "lesson-90": [
    "sugiru",
    "n4-adj-sugiru",
    "n4-yasui",
    "n4-nikui"
  ],
  "lesson-91": [
    "te-kudasai",
    "naide-kudasai"
  ],
  "lesson-92": [
    "ta-koto-ga-aru"
  ],
  "lesson-93": [
    "n-desu"
  ],
  "lesson-94": [
    "to-omoimasu",
    "tsumori"
  ],
  "lesson-95": [
    "dake",
    "shika-nai"
  ],
  "lesson-96": [
    "no-ga-suki",
    "no-wa-desu"
  ],
  "lesson-97": [
    "kamoshirenai",
    "hou-ga-ii",
    "n4-ta-hou-ga-ii"
  ],
  "lesson-98": [
    "te-miru",
    "n4-teoku",
    "n4-tearu"
  ],
  "lesson-99": [
    "n4-teiku",
    "n4-tekuru"
  ],
  "lesson-100": [
    "n4-koto-ni-suru",
    "n4-koto-ni-naru"
  ],
  "lesson-101": [
    "n4-you-ni-suru",
    "n4-you-ni-naru"
  ],
  "lesson-102": [
    "n4-shi",
    "n4-mama",
    "n4-aida-ni",
    "n4-made-ni"
  ],
  "lesson-103": [
    "e",
    "to",
    "mo",
    "ya"
  ],
  "lesson-104": [
    "no",
    "ne",
    "yo"
  ],
  "lesson-105": [
    "n4-zutsu",
    "n4-nado",
    "n4-toka"
  ],
  "lesson-106": [
    "n4-mitai-da",
    "n4-sou-hearsay"
  ],
  "lesson-107": [
    "n4-tagaru",
    "n4-you-to-suru"
  ],
  "lesson-108": [
    "n4-hazu-ga-nai",
    "n4-sei-de",
    "n4-okage-de"
  ],
  "lesson-109": [
    "n4-you-da",
    "n4-mitai-da",
    "n4-rashii",
    "n4-rashii-adj",
    "n4-sou-hearsay",
    "n4-sou-appearance"
  ],
  "lesson-110": [
    "n4-wake-da",
    "n3-wake-dewa-nai",
    "n2-to-iu-koto-da"
  ],
  "lesson-111": [
    "n3-uchi-ni",
    "n4-aida-ni",
    "n3-tabi-ni"
  ],
  "lesson-113": [
    "n4-rareru",
    "n4-saseru",
    "n4-saserareru"
  ],
  "lesson-114": [
    "n3-mono-no",
    "n3-ni-mo-kakawarazu",
    "n3-kuseni"
  ],
  "lesson-115": [
    "n4-tokoro-da",
    "n3-ta-tokoro-de",
    "n1-tokoro-wo"
  ],
  "lesson-116": [
    "n4-beki-da",
    "n4-wake-ni-ikanai",
    "n3-zaruwoenai"
  ],
  "lesson-117": [
    "n5-amari-nai",
    "n3-bakari-ka",
    "n3-dokoro-ka"
  ],
  "lesson-118": [
    "n4-hazu-da",
    "n3-ni-chigainai",
    "n4-hazu-ga-nai"
  ],
  "lesson-119": [
    "n4-koto-wa-ga",
    "n3-nai-koto-wa-nai"
  ],
  "lesson-120": [
    "ni-iku"
  ],
  "lesson-122": [
    "nakutemo-ii",
    "nakereba-naranai",
    "n4-nai-to-ikenai",
    "n4-nakya-nakucha"
  ],
  "lesson-123": [
    "ka",
    "donna",
    "deshou"
  ],
  "lesson-124": [
    "te-shimau",
    "n4-te-shimau-casual"
  ],
  "lesson-125": [
    "temo",
    "n5-demo-suggestion",
    "n4-ka-dou-ka"
  ],
  "lesson-126": [
    "n4-tabakari",
    "n4-tokoro-da"
  ],
  "lesson-127": [
    "n4-hajimeru",
    "n4-tsuzukeru",
    "n4-owaru"
  ],
  "lesson-128": [
    "n4-tehoshii",
    "n4-sasetekudasai",
    "n4-sasete-morau"
  ],
  "lesson-129": [
    "n4-ba-yokatta",
    "n4-tara-dou"
  ],
  "lesson-130": [
    "n4-dake-de-naku",
    "n4-bakari-p",
    "n4-hodo-nai"
  ],
  "lesson-131": [
    "n4-ni-yoru-to",
    "n4-ni-tsuite"
  ],
  "lesson-132": [
    "kata"
  ],
  "lesson-133": [
    "naide",
    "n4-zu-ni"
  ],
  "lesson-136": [
    "n4-sae",
    "n4-koso"
  ],
  "lesson-137": [
    "n4-imperative",
    "n4-nasai"
  ],
  "lesson-138": [
    "n4-ku-suru"
  ],
  "lesson-139": [
    "n4-te-itadakemasenka",
    "n4-te-kudasaimasenka"
  ],
  "lesson-141": [
    "ku-naru-ni-naru"
  ],
  "lesson-142": [
    "no-wa-desu",
    "n4-no-wa-da"
  ],
  "lesson-143": [
    "n4-volitional"
  ],
  "lesson-145": [
    "n4-koto-ga-aru"
  ],
  "lesson-147": [
    "n4-ppoi",
    "n4-kakeru",
    "n4-dasu"
  ],
  "lesson-148": [
    "n4-naosu",
    "n4-au",
    "n2-kiru",
    "n4-te-sumu"
  ],
  "lesson-149": [
    "n4-souni-suru"
  ],
  "lesson-153": [
    "n4-garu"
  ]
};
  LESSONS.forEach(function (lesson) {
    if (reviewedLessonPatterns[lesson.id]) lesson.grammarIds = reviewedLessonPatterns[lesson.id];
  });
  // END REVIEWED ADVANCED LESSONS


  var LEVEL_DISPLAY_INDEX = {};
  LEVEL_DISPLAY_ORDER.forEach(function (level, index) {
    LEVEL_DISPLAY_INDEX[level] = index;
  });

  var DIDACTIC_ORDER_BY_LEVEL = {
    'N5': [
      'lesson-3', 'lesson-1', 'lesson-2', 'lesson-103', 'lesson-104',
      'lesson-81', 'lesson-82', 'lesson-4', 'lesson-5',
      'lesson-6', 'lesson-7', 'lesson-88', 'lesson-91', 'lesson-120',
      'lesson-83', 'lesson-84', 'lesson-85', 'lesson-86',
      'lesson-95', 'lesson-96', 'lesson-141', 'lesson-122', 'lesson-123',
      'lesson-142', 'lesson-87', 'lesson-92', 'lesson-93', 'lesson-94',
      'lesson-89', 'lesson-90'
    ],
    'N5/N4': [
      'lesson-8', 'lesson-9', 'lesson-150'
    ],
    'N4': [
      'lesson-31', 'lesson-14', 'lesson-15', 'lesson-98', 'lesson-99',
      'lesson-97', 'lesson-100', 'lesson-101', 'lesson-10', 'lesson-105',
      'lesson-102', 'lesson-106', 'lesson-108', 'lesson-13',
      'lesson-11', 'lesson-12', 'lesson-107', 'lesson-124', 'lesson-125',
      'lesson-153', 'lesson-126', 'lesson-127', 'lesson-128', 'lesson-129', 'lesson-130',
      'lesson-131', 'lesson-132', 'lesson-133',
      'lesson-136', 'lesson-137', 'lesson-138', 'lesson-139', 'lesson-143',
      'lesson-145', 'lesson-147', 'lesson-148',
      'lesson-149'
    ],
    'N4/N3': [
      'lesson-17', 'lesson-18', 'lesson-16', 'lesson-19', 'lesson-20'
    ],
    'N3': [
      'lesson-112', 'lesson-111', 'lesson-115', 'lesson-22', 'lesson-24',
      'lesson-21', 'lesson-35', 'lesson-33', 'lesson-34', 'lesson-118',
      'lesson-109', 'lesson-110', 'lesson-25', 'lesson-23', 'lesson-32',
      'lesson-117', 'lesson-36', 'lesson-114', 'lesson-37', 'lesson-116',
      'lesson-119', 'lesson-38', 'lesson-113'
    ]
  };

  var DIDACTIC_ORDER_INDEX = {};
  Object.keys(DIDACTIC_ORDER_BY_LEVEL).forEach(function (level) {
    DIDACTIC_ORDER_INDEX[level] = {};
    DIDACTIC_ORDER_BY_LEVEL[level].forEach(function (lessonId, index) {
      DIDACTIC_ORDER_INDEX[level][lessonId] = index;
    });
  });

  LESSONS.forEach(function (lesson, index) {
    lesson.originalNumber = lesson.number;
    lesson._fileIndex = index;
  });

  LESSONS.sort(function (a, b) {
    var aLevelIndex = Object.prototype.hasOwnProperty.call(LEVEL_DISPLAY_INDEX, a.level) ? LEVEL_DISPLAY_INDEX[a.level] : 999;
    var bLevelIndex = Object.prototype.hasOwnProperty.call(LEVEL_DISPLAY_INDEX, b.level) ? LEVEL_DISPLAY_INDEX[b.level] : 999;
    var levelDelta = aLevelIndex - bLevelIndex;
    if (levelDelta !== 0) return levelDelta;

    var aLevelOrder = DIDACTIC_ORDER_INDEX[a.level] || {};
    var bLevelOrder = DIDACTIC_ORDER_INDEX[b.level] || {};
    var aDidactic = typeof a.learningOrder === 'number' ? a.learningOrder : aLevelOrder[a.id];
    var bDidactic = typeof b.learningOrder === 'number' ? b.learningOrder : bLevelOrder[b.id];

    var aHasDidactic = typeof aDidactic === 'number';
    var bHasDidactic = typeof bDidactic === 'number';
    if (aHasDidactic && bHasDidactic && aDidactic !== bDidactic) return aDidactic - bDidactic;
    if (aHasDidactic !== bHasDidactic) return aHasDidactic ? -1 : 1;

    if (a.originalNumber !== b.originalNumber) return a.originalNumber - b.originalNumber;
    return a._fileIndex - b._fileIndex;
  });

  LESSONS.forEach(function (lesson, index) {
    lesson.number = index + 1;
  });

  var lessonById = {};
  LESSONS.forEach(function (lesson) {
    lessonById[lesson.id] = lesson;
  });

  function overrideLesson(id, patch) {
    var lesson = lessonById[id];
    if (!lesson) return;
    Object.keys(patch).forEach(function (key) {
      lesson[key] = patch[key];
    });
  }

  overrideLesson('lesson-122', {
    title: '～なくてもいい・～なければならない',
    subtitle: 'Nicht müssen und müssen – Pflicht sauber ausdrücken',
    intro: 'Wer über Regeln, Hausaufgaben, Termine oder Alltagspflichten sprechen will, braucht auf N5 zwei Gegenspieler: ～なくてもいい für „nicht müssen“ und ～なければならない für „müssen“. Gerade weil beide Formen lang aussehen und schnell mit „nicht dürfen“ verwechselt werden, lohnt sich hier echtes Systemverständnis statt bloßes Auswendiglernen.',
    sections: [
      {
        heading: '～なくてもいい — nicht müssen',
        text: '<strong>ない-Form ohne い + くてもいい</strong> bedeutet, dass etwas nicht notwendig ist. Der entscheidende Punkt ist: Die Handlung ist erlaubt, aber nicht Pflicht. Deshalb heißt die Form nicht „du darfst nicht“, sondern „du musst nicht“. Genau dieser Unterschied ist im Deutschen eine klassische Fehlerquelle.',
        examples: [
          { jp: '今日は来なくてもいいです。', romaji: 'Kyō wa konakute mo ii desu.', de: 'Du musst heute nicht kommen.' },
          { jp: '全部食べなくてもいいですよ。', romaji: 'Zenbu tabenakute mo ii desu yo.', de: 'Du musst nicht alles essen.' },
          { jp: 'まだ答えなくてもいいです。', romaji: 'Mada kotaenakute mo ii desu.', de: 'Du musst noch nicht antworten.' }
        ],
        tip: 'Nicht verwechseln: ～なくてもいい = nicht müssen, ～てはいけない = nicht dürfen.'
      },
      {
        heading: '～なければならない — müssen',
        text: '<strong>ない-Form ohne い + ければならない</strong> drückt Pflicht oder Notwendigkeit aus. Wörtlich steckt die Logik „wenn man es nicht tut, geht es nicht“ dahinter. Das klingt zunächst umständlich, hilft aber beim Lernen: Die japanische Form baut eine negative Bedingung, die praktisch auf eine Pflicht hinausläuft.',
        examples: [
          { jp: '毎日漢字を勉強しなければなりません。', romaji: 'Mainichi kanji o benkyō shinakereba narimasen.', de: 'Ich muss jeden Tag Kanji lernen.' },
          { jp: '明日は早く起きなければならない。', romaji: 'Ashita wa hayaku okinakereba naranai.', de: 'Ich muss morgen früh aufstehen.' },
          { jp: 'この紙に名前を書かなければなりません。', romaji: 'Kono kami ni namae o kakanakereba narimasen.', de: 'Sie müssen auf dieses Blatt Ihren Namen schreiben.' }
        ],
        tip: 'Die Struktur ist formal recht lang. Viele Lernende verstehen sie leichter, wenn sie sie zuerst als festen Block lernen.'
      },
      {
        heading: 'Wie du beide Formen gedanklich trennst',
        text: 'Stell dir immer die Frage: <strong>Ist die Handlung Pflicht?</strong> Wenn ja, brauchst du ～なければならない. Wenn nein, aber sie wäre okay, passt ～なくてもいい. So vermeidest du den häufigsten Anfängerfehler, nämlich ～なくてもいい als Verbot zu lesen.',
        examples: [
          { jp: '明日は制服を着なくてもいいです。', romaji: 'Ashita wa seifuku o kinakute mo ii desu.', de: 'Morgen muss man keine Uniform tragen.' },
          { jp: '明日は制服を着なければなりません。', romaji: 'Ashita wa seifuku o kinakereba narimasen.', de: 'Morgen muss man Uniform tragen.' }
        ],
        tip: 'Wenn du im Deutschen „musst nicht“ sagen würdest, ist fast nie ein Verbot gemeint.'
      },
      {
        heading: 'Typische Kurz- und Alltagsvarianten',
        text: 'Im echten Sprachgebrauch erscheinen neben ～なければならない oft kürzere Formen wie ～なきゃ, ～なくちゃ oder ～ないと. Für N5 musst du sie noch nicht alle aktiv benutzen, aber du solltest wissen, dass sie dieselbe Grundidee ausdrücken: „ich muss“.',
        examples: [
          { jp: 'もう行かないと。', romaji: 'Mō ikanai to.', de: 'Ich muss jetzt los.' },
          { jp: '宿題をしなくちゃ。', romaji: 'Shukudai o shinakucha.', de: 'Ich muss die Hausaufgaben machen.' }
        ],
        tip: 'Für die Prüfung ist die lange Standardform sicherer. Für Dialoge und Hörverstehen sind die Kurzformen aber Gold wert.'
      }
    ]
  });

  overrideLesson('lesson-123', {
    title: 'か・どんな・でしょう',
    subtitle: 'Fragen und vorsichtige Vermutung auf N5',
    intro: 'Diese drei Bausteine sind extrem häufig, werden aber oft nur halb verstanden. Mit か bildet man Fragen, mit どんな fragt man nach Art oder Typ, und mit でしょう macht man Aussagen weicher oder sucht Zustimmung. Der gemeinsame Nenner ist nicht die Form, sondern die Gesprächsfunktion: fragen, präzisieren, vorsichtig einschätzen.',
    sections: [
      {
        heading: 'か — die neutrale Fragepartikel',
        text: '<strong>か</strong> steht typischerweise am Satzende und macht aus einer Aussage eine Frage. Anders als im Deutschen braucht Japanisch dafür keine Umstellung der Wortstellung. Man sagt also fast denselben Satz wie bei einer Aussage, nur mit か am Ende.',
        examples: [
          { jp: 'これは何ですか。', romaji: 'Kore wa nan desu ka.', de: 'Was ist das?' },
          { jp: '田中さんは学生ですか。', romaji: 'Tanaka-san wa gakusei desu ka.', de: 'Ist Tanaka Student?' },
          { jp: 'もう食べましたか。', romaji: 'Mō tabemashita ka.', de: 'Hast du schon gegessen?' }
        ],
        tip: 'Gerade für Anfänger ist das befreiend: In Japanisch bleibt die Satzstruktur meist ruhig, die Frage sitzt am Ende.'
      },
      {
        heading: 'どんな — nach Art, Typ oder Eindruck fragen',
        text: '<strong>どんな + Nomen</strong> fragt nicht nach Identität, sondern nach Beschaffenheit: „was für ein ...?“. Damit unterscheidet es sich von 何, das eher nach dem Ding selbst fragt. どんな ist also ideal, wenn die Kategorie schon klar ist, aber du mehr Details willst.',
        examples: [
          { jp: 'どんな音楽が好きですか。', romaji: 'Donna ongaku ga suki desu ka.', de: 'Was für Musik magst du?' },
          { jp: '田中さんはどんな人ですか。', romaji: 'Tanaka-san wa donna hito desu ka.', de: 'Was für ein Mensch ist Tanaka?' },
          { jp: 'どんな映画を見たいですか。', romaji: 'Donna eiga o mitai desu ka.', de: 'Was für einen Film möchtest du sehen?' }
        ],
        tip: 'どんな steht direkt vor dem Nomen: どんな本, どんな先生, どんな料理.'
      },
      {
        heading: 'でしょう — vorsichtige Vermutung',
        text: '<strong>でしょう</strong> bedeutet je nach Kontext „wahrscheinlich“, „oder?“ oder eine höflich abgeschwächte Vermutung. Es macht eine Aussage weicher als ein nacktes です. Genau deshalb klingt es oft erwachsener und sozial geschickter als eine harte Behauptung.',
        examples: [
          { jp: '明日は雨でしょう。', romaji: 'Ashita wa ame deshō.', de: 'Morgen wird es wohl regnen.' },
          { jp: 'この本は高いでしょう？', romaji: 'Kono hon wa takai deshō?', de: 'Dieses Buch ist teuer, oder?' },
          { jp: 'もう終わったでしょう。', romaji: 'Mō owatta deshō.', de: 'Es ist doch wohl schon fertig, oder?' }
        ],
        tip: 'でしょう klingt weicher als eine harte Behauptung. Genau deshalb ist es im höflichen Alltagsjapanisch so häufig.'
      },
      {
        heading: 'Wann benutze ich was?',
        text: 'Diese drei Formen erfüllen unterschiedliche Gesprächsaufgaben. <strong>か</strong> macht aus einem Satz eine direkte Frage. <strong>どんな</strong> präzisiert, wonach du überhaupt fragst. <strong>でしょう</strong> ist keine normale Informationsfrage, sondern eher eine vorsichtige Einschätzung oder eine Bitte um Bestätigung.',
        examples: [
          { jp: 'これは本ですか。', romaji: 'Kore wa hon desu ka.', de: 'Ist das ein Buch?' },
          { jp: 'これはどんな本ですか。', romaji: 'Kore wa donna hon desu ka.', de: 'Was für ein Buch ist das?' },
          { jp: 'これは高いでしょう？', romaji: 'Kore wa takai deshō?', de: 'Das ist teuer, oder?' }
        ],
        tip: 'Wenn du echte neue Information willst, ist か meist die sichere Wahl. でしょう setzt oft voraus, dass du schon eine Vermutung hast.'
      }
    ]
  });

  overrideLesson('lesson-127', {
    title: '～始める・～続ける・～終わる',
    subtitle: 'Phasen einer Handlung – anfangen, weitermachen, beenden',
    intro: 'Diese drei Verbkombinationen sind typische N4-Bausteine, weil sie eine Handlung nicht einfach nur als Tatsache beschreiben, sondern als Prozess: etwas beginnt, läuft weiter oder ist vollständig abgeschlossen. Genau damit klingt dein Japanisch sofort narrativer und präziser.',
    sections: [
      {
        heading: 'Bildung: Verb-Stamm + Hilfsverb',
        text: 'Die Bildung ist jeweils <strong>Verb-Stamm + 始める / 続ける / 終わる</strong>. Das erste Verb liefert die eigentliche Handlung, das zweite zeigt ihre Phase. Weil alles sehr regelmäßig gebildet wird, sind diese Muster besonders produktiv.',
        examples: [
          { jp: '雨が降り始めました。', romaji: 'Ame ga furihajimemashita.', de: 'Es hat angefangen zu regnen.' },
          { jp: '彼は三時間話し続けました。', romaji: 'Kare wa sanjikan hanashitsuzukemashita.', de: 'Er hat drei Stunden lang weitergeredet.' },
          { jp: '本を読み終わったら、寝ます。', romaji: 'Hon o yomiowattara, nemasu.', de: 'Wenn ich das Buch zu Ende gelesen habe, gehe ich schlafen.' }
        ],
        tip: 'Diese drei Hilfsverben sind sehr produktiv. Wer den Verb-Stamm sicher beherrscht, kann sofort viele neue Ausdrücke bilden.'
      },
      {
        heading: '～始める — der Beginn setzt ein',
        text: '<strong>～始める</strong> markiert den Punkt, an dem eine Handlung einsetzt. Besonders häufig ist die Form mit Wetter, Emotionen, Gewohnheiten oder körperlichen Reaktionen. Sie ist oft dynamischer als ein einfacher Satz mit „beginnen“, weil sie die Handlung unmittelbar anlaufen lässt.',
        examples: [
          { jp: '子どもが急に泣き始めました。', romaji: 'Kodomo ga kyū ni nakihajimemashita.', de: 'Das Kind fing plötzlich an zu weinen.' },
          { jp: '日本語を勉強し始めてから、毎日忙しいです。', romaji: 'Nihongo o benkyō shihajimete kara, mainichi isogashii desu.', de: 'Seit ich angefangen habe, Japanisch zu lernen, bin ich jeden Tag beschäftigt.' }
        ],
        tip: '～始める beschreibt den Start der Handlung selbst, nicht nur den Entschluss dazu.'
      },
      {
        heading: '～続ける und ～終わる — Prozess vs. Abschluss',
        text: '<strong>～続ける</strong> beschreibt, dass etwas andauert oder bewusst fortgeführt wird. <strong>～終わる</strong> zeigt dagegen, dass eine Handlung vollständig abgeschlossen ist. Genau dieser Gegensatz ist in Texten wichtig: einmal liegt der Fokus auf Dauer, einmal auf dem Endpunkt.',
        examples: [
          { jp: '彼女は雨の中でも走り続けました。', romaji: 'Kanojo wa ame no naka demo hashiritsuzukemashita.', de: 'Sie lief sogar im Regen weiter.' },
          { jp: 'レポートを書き終わったので、少し休みます。', romaji: 'Repōto o kakiowattano de, sukoshi yasumimasu.', de: 'Ich habe den Bericht fertiggeschrieben, deshalb ruhe ich mich kurz aus.' }
        ],
        tip: '～終わる ist stärker als nur Vergangenheit: Es sagt nicht nur, dass etwas passiert ist, sondern dass es wirklich fertig ist.'
      },
      {
        heading: 'Typische Fehler und Grenzen',
        text: 'Nicht jedes Verb klingt mit allen drei Formen gleich natürlich. Prozesshafte Tätigkeiten wie 読む, 書く, 話す, 働く passen besonders gut. Bei punktuellen oder statischen Verben muss man genauer hinsehen. Außerdem darf man diese Formen nicht mit getrennten Vollverben verwechseln: 話し続ける ist enger und idiomatischer als ずっと話す.',
        examples: [
          { jp: '本を読み続ける', romaji: 'Hon o yomitsuzukeru', de: 'Ein typischer natürlicher Fall: ein Vorgang wird fortgesetzt.' },
          { jp: 'ずっと本を読む', romaji: 'Zutto hon o yomu', de: 'Auch möglich, aber weniger als feste Prozessform markiert.' }
        ],
        tip: 'Wenn du dir unsicher bist, frag dich: Kann diese Handlung wirklich als Prozess mit Anfang, Dauer oder Ende gedacht werden?'
      }
    ]
  });

  overrideLesson('lesson-132', {
    title: '～方',
    subtitle: 'Wie man etwas tut – Art und Weise erklären',
    intro: '～方 ist ein kleines, aber sehr nützliches N4-Muster. Es macht aus einer Handlung ein Nomen im Sinn von „Art und Weise, wie man etwas macht“. Gerade deshalb taucht es überall auf: in Erklärungen, Bedienungsanleitungen, Unterricht, Apps, Kochrezepten und Rückfragen wie „Wie benutzt man das?“',
    sections: [
      {
        heading: 'Grundbildung',
        text: 'Die Form ist <strong>Verb-Stamm + 方</strong>. Sie bedeutet „die Art, ... zu tun“ oder „wie man ... macht“. Typische Beispiele sind 使い方, 読み方, 書き方. Bei する-Verben steht meist das Nomen mit の vor 仕方 (しかた): 勉強の仕方, 説明の仕方.',
        examples: [
          { jp: 'この漢字の読み方を教えてください。', romaji: 'Kono kanji no yomikata o oshiete kudasai.', de: 'Bitte erklären Sie mir, wie man dieses Kanji liest.' },
          { jp: 'このアプリの使い方が分かりません。', romaji: 'Kono apuri no tsukaikata ga wakarimasen.', de: 'Ich weiß nicht, wie man diese App benutzt.' },
          { jp: '箸の持ち方を練習しています。', romaji: 'Hashi no mochikata o renshū shite imasu.', de: 'Ich übe, wie man Stäbchen hält.' }
        ],
        tip: '～方 ist kein vollständiger Satz, sondern ein Nomen. Deshalb kann es mit を, が, は und anderen Partikeln verwendet werden.'
      },
      {
        heading: 'Wofür man ～方 im Alltag benutzt',
        text: 'Mit ～方 fragt man nicht einfach nur nach einer Handlung, sondern nach einer <strong>Methode</strong>. Das ist der Unterschied zu einem direkten Fragewortsatz. ～方 ist besonders praktisch, wenn du über wiederverwendbares Wissen sprichst: die Benutzung, die Lesung, die Zubereitung, die Aussprache.',
        examples: [
          { jp: 'この料理の作り方を知っていますか。', romaji: 'Kono ryōri no tsukurikata o shitte imasu ka.', de: 'Wissen Sie, wie man dieses Gericht zubereitet?' },
          { jp: '敬語の使い方がまだ難しいです。', romaji: 'Keigo no tsukaikata ga mada muzukashii desu.', de: 'Die Art, Keigo zu benutzen, ist für mich noch schwierig.' }
        ],
        tip: '～方 ist ideal, wenn du „wie macht man X?“ als Thema behandelst, nicht nur in einer konkreten Situation.'
      },
      {
        heading: '～方 vs. どうやって',
        text: 'Beide können mit „wie?“ übersetzt werden, aber sie funktionieren anders. <strong>どうやって</strong> fragt direkt nach dem Vorgehen in einem Satz. <strong>～方</strong> macht aus dem Vorgehen selbst ein Nomen. Dadurch kann man über „die Art zu ...“ sprechen, sie erklären, beurteilen oder lernen.',
        examples: [
          { jp: 'どうやって行きますか。', romaji: 'Dōyatte ikimasu ka.', de: 'Wie kommt man hin?' },
          { jp: '行き方を教えてください。', romaji: 'Ikikata o oshiete kudasai.', de: 'Bitte erklären Sie mir den Weg / wie man dorthin kommt.' }
        ],
        tip: 'Wenn du „erklären“, „lernen“, „wissen“, „verstehen“ oder „zeigen“ sagen willst, passt ～方 oft besonders gut.'
      },
      {
        heading: 'Typische Stolperpunkte',
        text: 'Lernende versuchen oft, ganze Sätze vor 方 zu setzen. Das ist falsch. Vor 方 steht normalerweise der Verb-Stamm oder eine feste nominalisierte Verbform. Außerdem darf man ～方 nicht mit dem höflichen Wort 方 (かた, Person) verwechseln: Beide werden gleich geschrieben und gelesen, bedeuten aber etwas anderes.',
        examples: [
          { jp: '読み方', romaji: 'yomikata', de: 'Lesung / Art zu lesen' },
          { jp: 'この方', romaji: 'kono kata', de: 'diese Person (anderes Wort, anderes Muster)' }
        ],
        tip: 'Bei Grammatik mit ～方 immer zuerst fragen: Geht es um eine Methode oder um eine Person?'
      }
    ]
  });

  overrideLesson('lesson-136', {
    title: '～さえ・～こそ',
    subtitle: 'Sogar und gerade dieses eine',
    intro: 'Mit diesen beiden Partikeln wird eine Aussage nicht laenger, aber deutlich schaerfer. ～さえ markiert oft eine ueberraschende Untergrenze oder ein „sogar“, waehrend ～こそ gezielt hervorhebt: gerade dieses, genau hier, ausgerechnet jetzt. Ihr didaktischer Wert liegt in der Betonung, nicht in der Grundinformation.',
    sections: [
      {
        heading: '～さえ — sogar, selbst, nicht einmal',
        text: '<strong>Nomen + さえ</strong> hebt etwas hervor, das schon an der Grenze liegt: sogar X, selbst X oder in der Verneinung nicht einmal X. Dadurch bekommt der Satz oft eine Nuance von Ueberraschung, Minimalgrenze oder starker Einschränkung.',
        examples: [
          { jp: '子どもでさえ知っています。', romaji: 'Kodomo de sae shitte imasu.', de: 'Sogar Kinder wissen das.' },
          { jp: '忙しくて、水さえ飲んでいません。', romaji: 'Isogashikute, mizu sae nonde imasen.', de: 'Ich bin so beschaeftigt, dass ich nicht einmal Wasser getrunken habe.' }
        ],
        tip: 'Gerade in negativen Saetzen ist ～さえ sehr stark: „nicht einmal X“.'
      },
      {
        heading: '～こそ — gerade, genau, ausgerechnet',
        text: '<strong>Nomen + こそ</strong> setzt einen starken Fokus auf genau dieses Element. Die Aussage klingt dadurch oft engagierter, emotionaler oder kontrastiver als mit は oder が. Man hebt etwas nicht nur hervor, sondern praesentiert es als den eigentlichen Kern.',
        examples: [
          { jp: '今こそ勉強する時です。', romaji: 'Ima koso benkyō suru toki desu.', de: 'Gerade jetzt ist die Zeit zu lernen.' },
          { jp: 'あなたこそ本当に親切です。', romaji: 'Anata koso hontō ni shinsetsu desu.', de: 'Gerade Sie sind wirklich freundlich.' }
        ],
        tip: '～こそ klingt oft ueberzeugt oder emotional. Es ist mehr als nur ein neutrales Thema.'
      },
      {
        heading: 'Wie sich beide unterscheiden',
        text: '<strong>～さえ</strong> zieht eine Grenze nach unten oder nach aussen: sogar dieses Unerwartete. <strong>～こそ</strong> zeigt auf einen Kernpunkt: genau dieses Element ist entscheidend. Beide betonen, aber nicht in derselben Richtung.',
        examples: [
          { jp: '名前さえ分かれば大丈夫です。', romaji: 'Namae sae wakareba daijōbu desu.', de: 'Wenn wir nur den Namen kennen, ist alles in Ordnung.' },
          { jp: '努力こそ大切です。', romaji: 'Doryoku koso taisetsu desu.', de: 'Gerade Anstrengung ist wichtig.' }
        ],
        tip: 'Ein guter Kontrast: ～さえ = sogar / wenigstens, ～こそ = genau das.'
      },
      {
        heading: 'Typische Lernfallen',
        text: 'Lernende verwechseln ～さえ oft mit einem neutralen „auch“, obwohl die Partikel staerker und grenzmarkierend ist. Bei ～こそ wird haeufig nur „besonders“ gelernt, obwohl es oft gezielte Gegenueberstellung oder Nachdruck ausdrueckt. Beide brauchen also Kontextgefuehl, nicht nur Woerterbuchwissen.',
        examples: [
          { jp: '時間さえあれば行けます。', romaji: 'Jikan sae areba ikemasu.', de: 'Wenn ich wenigstens Zeit haette, koennte ich gehen.' },
          { jp: '今こそ変わるべきです。', romaji: 'Ima koso kawaru beki desu.', de: 'Gerade jetzt sollte man sich aendern.' }
        ],
        tip: 'Nicht fragen „wie uebersetze ich das Wort?“, sondern „welche Art von Betonung bringt es in diesen Satz?“'
      }
    ]
  });

  overrideLesson('lesson-137', {
    title: '命令形・～なさい',
    subtitle: 'Direkte Befehle und autoritaere Anweisungen',
    intro: 'Diese Formen sollte man auf N4 vor allem sicher erkennen und pragmatisch einordnen. Sie sind deutlich staerker als hoefliche Bitten und wirken schnell hart oder hierarchisch. Genau deshalb reicht reine Formenlehre hier nicht; man muss wissen, wann die Form natuerlich, grob oder typisch fuer bestimmte Rollen ist.',
    sections: [
      {
        heading: '命令形 — direkter Befehl',
        text: 'Die <strong>命令形</strong> ist eine direkte Befehlsform. Sie kommt oft in Warnungen, emotionalen Ausrufen, Militaer-/Sportton, Manga, Filmen oder sehr rauen Gespraechen vor. Im normalen hoeflichen Alltag sollte man sie nur selten selbst aktiv benutzen.',
        examples: [
          { jp: '早く来い。', romaji: 'Hayaku koi.', de: 'Komm schnell!' },
          { jp: 'やめろ！', romaji: 'Yamero!', de: 'Hoer auf!' },
          { jp: '急げ！', romaji: 'Isoge!', de: 'Beeil dich!' }
        ],
        tip: 'Fuer Lernende ist Verstehen wichtiger als aktiver Gebrauch. Die Form klingt schnell hart.'
      },
      {
        heading: '～なさい — weicher, aber immer noch von oben nach unten',
        text: '<strong>Verb-Stamm + なさい</strong> ist milder als die reine Befehlsform, bleibt aber eine klare Anweisung. Typisch ist die Verwendung durch Eltern, Lehrer oder Personen mit formaler Autoritaet. Gegenueber Gleichgestellten oder Fremden kann sie schnell bevormundend wirken.',
        examples: [
          { jp: '早く寝なさい。', romaji: 'Hayaku nenasai.', de: 'Geh frueh schlafen.' },
          { jp: '教科書を開きなさい。', romaji: 'Kyōkasho o hirakinasai.', de: 'Schlagt das Lehrbuch auf.' }
        ],
        tip: '～なさい ist nicht neutral-hoeflich. Es setzt eine Hierarchie oder Erziehungsrolle voraus.'
      },
      {
        heading: 'Abgrenzung zu ～てください',
        text: '<strong>～てください</strong> ist eine hoefliche Bitte. <strong>～なさい</strong> ist eine Anweisung. <strong>命令形</strong> ist ein echter Befehl. Genau diese soziale Abstufung ist der Kern der Lektion und fuer natuerliches Japanisch wichtiger als die reine Konjugation.',
        examples: [
          { jp: '座ってください。', romaji: 'Suwatte kudasai.', de: 'Bitte setzen Sie sich.' },
          { jp: '座りなさい。', romaji: 'Suwarinasai.', de: 'Setz dich hin.' },
          { jp: '座れ。', romaji: 'Suware.', de: 'Hinsetzen.' }
        ],
        tip: 'Wenn du die Hoehe der sozialen Spannung hoerst, hast du die Lektion verstanden.'
      },
      {
        heading: 'Typische natuerliche Kontexte',
        text: 'In Warnschildern, Sport, Anime, militärischem Ton, elterlichen Anweisungen oder Klassenzimmern wirken diese Formen oft natuerlich. In normalen freundlichen Alltagsgespraechen dagegen sind sie meist zu stark. Deshalb muss man immer Kontext und Beziehung mitlesen.',
        examples: [
          { jp: '入るな。', romaji: 'Hairu na.', de: 'Nicht eintreten.' },
          { jp: 'ちゃんとしなさい。', romaji: 'Chanto shinasai.', de: 'Benehm dich ordentlich.' }
        ],
        tip: 'Diese Lektion ist stark pragmatisch: dieselbe Form kann passend, streng oder unhoeflich wirken, je nach Szene.'
      }
    ]
  });

  overrideLesson('lesson-141', {
    title: '～くなる・～になる',
    subtitle: 'Sich verändern – etwas wird anders',
    intro: 'Mit ～くなる und ～になる beschreibt man Veränderungen. Die Struktur ist früh wichtig, weil sie direkt mit Adjektiven, Nomen und Alltagsthemen wie Wetter, Sprache, Alter oder Gesundheit verbunden ist. Der didaktisch wichtigste Punkt ist dabei nicht die Form, sondern die Perspektive: etwas wird anders, ohne dass man unbedingt sagt, wer es aktiv verändert hat.',
    sections: [
      {
        heading: 'い-Adjektive + ～くなる',
        text: 'Bei <strong>い-Adjektiven</strong> wird das い zu く und dann folgt なる. So beschreibt man, dass etwas „... wird“. Die Veränderung kann natürlich eintreten oder einfach nur festgestellt werden; der Satz muss keinen Handelnden nennen.',
        examples: [
          { jp: '寒くなりました。', romaji: 'Samuku narimashita.', de: 'Es ist kalt geworden.' },
          { jp: '日本語が少し上手になりました。', romaji: 'Nihongo ga sukoshi jōzu ni narimashita.', de: 'Mein Japanisch ist ein bisschen besser geworden.' },
          { jp: '暗くなる前に帰りましょう。', romaji: 'Kuraku naru mae ni kaerimashō.', de: 'Lass uns zurückgehen, bevor es dunkel wird.' }
        ],
        tip: 'Bei い-Adjektiven immer an い → く denken: 高い → 高くなる.'
      },
      {
        heading: 'な-Adjektive und Nomen + ～になる',
        text: 'Bei <strong>な-Adjektiven und Nomen</strong> verwendet man に + なる. Auch damit beschreibt man eine Veränderung des Zustands. Besonders häufig ist die Form bei Rollen, Berufen, Uhrzeiten, Gewohnheiten und Eigenschaften.',
        examples: [
          { jp: '部屋が静かになりました。', romaji: 'Heya ga shizuka ni narimashita.', de: 'Das Zimmer ist ruhig geworden.' },
          { jp: '先生になりたいです。', romaji: 'Sensei ni naritai desu.', de: 'Ich möchte Lehrer werden.' },
          { jp: 'もう十時になりました。', romaji: 'Mō jūji ni narimashita.', de: 'Es ist schon zehn Uhr geworden.' }
        ],
        tip: '～にする bedeutet „etwas bewusst so machen“, ～になる bedeutet „es wird so“.'
      },
      {
        heading: '～になる vs. ～にする',
        text: 'Diese beiden Formen gehören zusammen. <strong>～になる</strong> beschreibt das Ergebnis oder die eingetretene Veränderung. <strong>～にする</strong> beschreibt die bewusste Entscheidung oder aktive Veränderung durch jemanden. Gerade im Deutschen übersetzt man beide oft mit „machen/werden“, deshalb muss die Perspektive bewusst geübt werden.',
        examples: [
          { jp: '部屋がきれいになりました。', romaji: 'Heya ga kirei ni narimashita.', de: 'Das Zimmer ist sauber geworden.' },
          { jp: '部屋をきれいにしました。', romaji: 'Heya o kirei ni shimashita.', de: 'Ich habe das Zimmer sauber gemacht.' }
        ],
        tip: 'Wenn du nach dem Handelnden fragst, bist du oft eher bei ～にする. Wenn du nur den neuen Zustand beschreibst, eher bei ～になる.'
      },
      {
        heading: 'Typische Alltagssituationen',
        text: 'Die Form ist im Alltag viel breiter als nur bei Adjektivübungen. Mit ～になる spricht man über Wetterwechsel, körperliche Entwicklung, Sprachfortschritt, Gewohnheiten, soziale Rollen und sogar Uhrzeiten. Genau deshalb ist die Struktur so zentral: Sie verbindet Grammatik direkt mit echter Kommunikation.',
        examples: [
          { jp: '春になると、この公園はきれいになります。', romaji: 'Haru ni naru to, kono kōen wa kirei ni narimasu.', de: 'Wenn Frühling wird, wird dieser Park schön.' },
          { jp: '日本に来てから、魚が好きになりました。', romaji: 'Nihon ni kite kara, sakana ga suki ni narimashita.', de: 'Seit ich nach Japan gekommen bin, mag ich Fisch gern.' }
        ],
        tip: 'Bei Vorlieben ist ～好きになる besonders häufig: nicht nur „mögen“, sondern „anfangen zu mögen“.'
      }
    ]
  });

  overrideLesson('lesson-142', {
    title: '～のは～です',
    subtitle: 'Handlungen nominalisieren und gezielt hervorheben',
    intro: 'Mit ～のは～です macht man aus einer Handlung ein Thema oder hebt gezielt hervor, worum es geht. Das Muster ist für Definitionen, Fokus und kleine Kontraste sehr nützlich. Sein Mehrwert liegt nicht darin, dass es „kompliziert“ wäre, sondern darin, dass es Gespräche strukturieren kann: Was genau ist schwierig, was genau magst du, worum geht es hier eigentlich?',
    sections: [
      {
        heading: 'Grundmuster',
        text: '<strong>Verb / Satz + のは + Nomen / Adjektiv + です</strong> bedeutet grob: „Das ... ist ...“. Damit wird die ganze Handlung vor の zu einem thematischen Block. Man spricht also nicht mehr nur über ein Wort, sondern über die Tätigkeit oder den ganzen Sachverhalt als Thema.',
        examples: [
          { jp: '本を読むのは楽しいです。', romaji: 'Hon o yomu no wa tanoshii desu.', de: 'Bücher zu lesen macht Spaß.' },
          { jp: '難しいのは漢字です。', romaji: 'Muzukashii no wa kanji desu.', de: 'Das Schwierige sind die Kanji.' },
          { jp: '一番大切なのは毎日続けることです。', romaji: 'Ichiban taisetsu na no wa mainichi tsuzukeru koto desu.', de: 'Das Wichtigste ist, jeden Tag dranzubleiben.' }
        ],
        tip: 'Das Muster ähnelt ～のが好き, aber hier geht es nicht um Vorlieben, sondern um Benennung oder Hervorhebung.'
      },
      {
        heading: 'Kontrast und Fokus',
        text: 'Sehr oft nutzt man ～のは～です, um in mehreren Möglichkeiten genau eine Sache hervorzuheben oder zu kontrastieren. Die Struktur ist damit ideal für Erklärungen wie „Was schwer ist, ist X“ oder „Was ich jeden Tag mache, ist Y“. Sie lenkt das Gespräch sehr bewusst auf einen Teilaspekt.',
        examples: [
          { jp: '好きなのは音楽ですが、得意なのは絵です。', romaji: 'Suki na no wa ongaku desu ga, tokui na no wa e desu.', de: 'Was ich mag, ist Musik, aber gut kann ich Zeichnen.' },
          { jp: '毎日するのは復習です。', romaji: 'Mainichi suru no wa fukushū desu.', de: 'Was ich jeden Tag mache, ist Wiederholung.' },
          { jp: '日本語で難しいのは助詞です。', romaji: 'Nihongo de muzukashii no wa joshi desu.', de: 'Was im Japanischen schwierig ist, sind die Partikeln.' }
        ],
        tip: 'In JLPT-Aufgaben ist oft wichtig, welcher Teil vor und welcher Teil nach のは steht.'
      },
      {
        heading: '～のは～です vs. ～のが好き / 上手 / 下手',
        text: 'Diese Strukturen sehen ähnlich aus, haben aber andere Funktionen. <strong>～のが好き</strong> bewertet eine Handlung als etwas, das man mag. <strong>～のは～です</strong> macht die Handlung selbst zum Thema und sagt dann etwas darüber. Das ist ein funktionaler Unterschied, kein bloßes Formdetail.',
        examples: [
          { jp: '本を読むのが好きです。', romaji: 'Hon o yomu no ga suki desu.', de: 'Ich lese gern Bücher.' },
          { jp: '本を読むのは楽しいです。', romaji: 'Hon o yomu no wa tanoshii desu.', de: 'Bücher zu lesen macht Spaß.' }
        ],
        tip: 'Wenn du eine Vorliebe bewertest, ist ～のが oft natürlicher. Wenn du definierst oder hervorhebst, passt ～のは～です.'
      },
      {
        heading: 'Typische Anfängerfehler',
        text: 'Lernende benutzen die Struktur oft überall dort, wo ein einfacherer Satz natürlicher wäre. ～のは～です ist stark fokussierend. Wenn gar nichts kontrastiert oder definiert wird, klingt ein normaler Satz oft leichter. Die Form ist also kein Ersatz für jeden Satz mit Verb + です, sondern ein Werkzeug für Schwerpunktsetzung.',
        examples: [
          { jp: '日本語を勉強するのは大変です。', romaji: 'Nihongo o benkyō suru no wa taihen desu.', de: 'Japanisch zu lernen ist anstrengend.' },
          { jp: '日本語は大変です。', romaji: 'Nihongo wa taihen desu.', de: 'Japanisch ist anstrengend. (allgemeiner, weniger fokussiert)' }
        ],
        tip: 'Wenn du innerlich „was X betrifft“ oder „das Schwierige ist ...“ mitsprechen kannst, passt die Struktur oft gut.'
      }
    ]
  });

  overrideLesson('lesson-145', {
    title: '～ことがある',
    subtitle: 'Manchmal geschieht etwas',
    intro: 'Diese N4-Struktur darf nicht mit ～たことがある für Erfahrung verwechselt werden. ～ことがある bedeutet hier, dass etwas gelegentlich vorkommt oder manchmal der Fall ist. Der didaktische Kern ist also nicht „Erlebnis in der Vergangenheit“, sondern „eine Sache ist hin und wieder der Fall“.',
    sections: [
      {
        heading: 'Gelegentlichkeit ausdrücken',
        text: '<strong>普通形 + ことがある</strong> bedeutet „es kommt vor, dass ...“ oder „manchmal ...“. Sehr oft steht ein Adverb wie ときどき oder たまに dazu.',
        examples: [
          { jp: '忙しい時は朝ご飯を食べないことがあります。', romaji: 'Isogashii toki wa asagohan o tabenai koto ga arimasu.', de: 'Wenn ich beschäftigt bin, kommt es vor, dass ich nicht frühstücke.' },
          { jp: 'たまにこの駅で有名な人を見ることがあります。', romaji: 'Tama ni kono eki de yūmei na hito o miru koto ga arimasu.', de: 'Manchmal sieht man an diesem Bahnhof berühmte Leute.' },
          { jp: '日曜日でも仕事に行くことがあります。', romaji: 'Nichiyōbi demo shigoto ni iku koto ga arimasu.', de: 'Manchmal kommt es vor, dass ich sogar sonntags zur Arbeit gehe.' }
        ],
        tip: '～たことがある = schon einmal erlebt. ～ことがある = kommt manchmal vor. Die Zeiten sind der Schlüssel.'
      },
      {
        heading: 'Erfahrung vs. Gewohnheit vs. gelegentlicher Fall',
        text: 'Diese drei Bereiche liegen nah beieinander, sind aber nicht gleich. <strong>～たことがある</strong> fragt nach einem Erlebnis in deinem Leben. <strong>よく～ます / いつも～ます</strong> beschreibt Gewohnheit. <strong>～ことがある</strong> sitzt dazwischen: nicht regelmäßig, aber eben manchmal.',
        examples: [
          { jp: '日本へ行ったことがあります。', romaji: 'Nihon e itta koto ga arimasu.', de: 'Ich war schon einmal in Japan.' },
          { jp: '毎朝コーヒーを飲みます。', romaji: 'Maiasa kōhī o nomimasu.', de: 'Ich trinke jeden Morgen Kaffee.' },
          { jp: '忙しい日は朝ご飯を食べないことがあります。', romaji: 'Isogashii hi wa asagohan o tabenai koto ga arimasu.', de: 'An stressigen Tagen kommt es vor, dass ich nicht frühstücke.' }
        ],
        tip: 'Frag dich: rede ich über ein Erlebnis, eine Regelmäßigkeit oder einen gelegentlichen Fall?'
      },
      {
        heading: 'Wann die Form natürlich klingt',
        text: '～ことがある klingt besonders natürlich, wenn man eine gewisse Distanz oder Verallgemeinerung ausdrücken will. Die Form wirkt weniger direkt als ein bloßes „manchmal“. Deshalb passt sie gut zu Erklärungen, Berichten über Lebensgewohnheiten oder vorsichtigen Aussagen über Ausnahmen.',
        examples: [
          { jp: 'この辺では冬に雪が降ることがあります。', romaji: 'Kono hen de wa fuyu ni yuki ga furu koto ga arimasu.', de: 'In dieser Gegend kommt es im Winter vor, dass es schneit.' },
          { jp: '彼は急に怒ることがあります。', romaji: 'Kare wa kyū ni okoru koto ga arimasu.', de: 'Es kommt vor, dass er plötzlich wütend wird.' }
        ],
        tip: 'Die Form ist oft etwas erklärender und distanzierter als ein nacktes ときどき.'
      }
    ]
  });

  overrideLesson('lesson-124', {
    title: '～てしまう・～ちゃう',
    subtitle: 'Vollständig erledigt oder leider passiert',
    intro: 'Diese Form ist deshalb so wichtig, weil sie zwei sehr alltagstaugliche Bedeutungen verbindet: Etwas ist ganz abgeschlossen, oder etwas ist leider passiert. Wer nur die Form lernt, verpasst den eigentlichen Punkt: Man muss im Kontext entscheiden, ob der Fokus auf Vollständigkeit oder auf Bedauern liegt.',
    sections: [
      {
        heading: 'Grundbildung und Alltagsform',
        text: '<strong>て-Form + しまう</strong> ist die Standardform. In lockerer Sprache wird daraus oft <strong>～ちゃう / ～じゃう</strong>. Beide Formen gehören zusammen; die Kurzform ist keine andere Grammatik, sondern dieselbe Funktion in alltagssprachlicher Verpackung.',
        examples: [
          { jp: '宿題をしてしまいました。', romaji: 'Shukudai o shite shimaimashita.', de: 'Ich habe die Hausaufgaben ganz erledigt.' },
          { jp: 'もう食べちゃった。', romaji: 'Mō tabechatta.', de: 'Ich habe es schon aufgegessen.' }
        ],
        tip: 'Wenn du in Dialogen ～ちゃった hörst, steckt oft einfach ～てしまった dahinter.'
      },
      {
        heading: 'Bedeutung 1: ganz fertig / vollständig',
        text: 'Oft bedeutet die Form einfach, dass etwas komplett abgeschlossen ist. Dann liegt kein Bedauern vor, sondern nur das Gefühl: Die Sache ist durch, fertig, zu Ende gebracht. Gerade bei Aufgaben, Essen, Lesen oder Aufräumen ist diese Lesart sehr häufig.',
        examples: [
          { jp: 'この本は今日読んでしまいたいです。', romaji: 'Kono hon wa kyō yonde shimaitai desu.', de: 'Ich möchte dieses Buch heute ganz zu Ende lesen.' },
          { jp: 'レポートを全部書いてしまいました。', romaji: 'Repōto o zenbu kaite shimaimashita.', de: 'Ich habe den Bericht komplett fertiggeschrieben.' }
        ],
        tip: 'Wenn im Deutschen gut "ganz" oder "komplett" passt, ist oft diese Lesart gemeint.'
      },
      {
        heading: 'Bedeutung 2: leider / aus Versehen passiert',
        text: 'Sehr oft trägt ～てしまう einen Beiklang von Bedauern, Pech oder ungewolltem Geschehen. Genau dann übersetzt man nicht einfach neutral, sondern eher mit "leider", "versehentlich" oder "am Ende doch". Diese emotionale Färbung ist im Gebrauch wichtiger als die reine Form.',
        examples: [
          { jp: '財布を忘れてしまいました。', romaji: 'Saifu o wasurete shimaimashita.', de: 'Ich habe leider mein Portemonnaie vergessen.' },
          { jp: '大事なメールを消しちゃった。', romaji: 'Daiji na mēru o keshichatta.', de: 'Ich habe aus Versehen eine wichtige Mail gelöscht.' }
        ],
        tip: 'Nicht die Grammatik allein trägt das Bedauern. Oft helfen Situation und Tonfall bei der richtigen Lesart.'
      },
      {
        heading: 'Wie du beide Lesarten auseinanderhältst',
        text: 'Frag dich immer: Klingt der Satz wie ein neutrales Fertigwerden oder wie ein unerwünschtes Ergebnis? Bei 食べてしまった kann je nach Kontext beides gemeint sein: "ich habe alles aufgegessen" oder "ups, jetzt ist alles weg". Genau diese Doppelfunktion macht die Form so lebendig.',
        examples: [
          { jp: 'ケーキを全部食べてしまいました。', romaji: 'Kēki o zenbu tabete shimaimashita.', de: 'Ich habe den Kuchen ganz aufgegessen.' },
          { jp: 'ケーキを一人で食べてしまいました。', romaji: 'Kēki o hitori de tabete shimaimashita.', de: 'Ich habe den Kuchen leider allein aufgegessen.' }
        ],
        tip: 'Wenn du innerlich "leider" mitsprechen kannst, bist du meist bei der Bedauerns-Lesart.'
      }
    ]
  });

  overrideLesson('lesson-125', {
    title: '～ても・～でも・～かどうか',
    subtitle: 'Zugeständnis, Beispiele und offene Ja-nein-Fragen',
    intro: 'Diese Lektion bündelt drei häufige Muster, die im Deutschen schnell ähnlich wirken, aber unterschiedliche Gesprächsaufgaben erfüllen: Zugeständnisse machen, Beispiele offen lassen und zwischen Ja oder Nein offenlassen. Der Mehrwert liegt hier in der Trennung der Funktionen, nicht in der bloßen Form.',
    sections: [
      {
        heading: '～ても — auch wenn bei Verben und Adjektiven',
        text: '<strong>て-Form + も</strong> bedeutet "auch wenn" oder "selbst wenn". Man akzeptiert also eine Bedingung, sagt aber: Das Hauptergebnis bleibt trotzdem bestehen. Das Muster ist besonders häufig bei kleinen Einwänden, Erlaubnissen oder Aussagen wie "auch wenn es regnet".',
        examples: [
          { jp: '雨が降っても行きます。', romaji: 'Ame ga futte mo ikimasu.', de: 'Ich gehe auch wenn es regnet.' },
          { jp: '高くても買いたいです。', romaji: 'Takakute mo kaitai desu.', de: 'Ich möchte es auch dann kaufen, wenn es teuer ist.' }
        ],
        tip: '～ても ist kein "weil", sondern ein "trotzdem".'
      },
      {
        heading: '～でも — auch mit Nomen und als offenes Beispiel',
        text: '<strong>Nomen + でも</strong> kann ebenfalls "auch wenn" bedeuten, aber sehr häufig dient es als offenes Beispiel im Sinn von "zum Beispiel". Dann ist gerade wichtig, dass die genannte Sache nur eine mögliche Option ist und nicht die einzige.',
        examples: [
          { jp: 'お茶でも飲みませんか。', romaji: 'Ocha demo nomimasen ka.', de: 'Wollen wir vielleicht einen Tee oder so trinken?' },
          { jp: '日曜日でも働くことがあります。', romaji: 'Nichiyōbi demo hataraku koto ga arimasu.', de: 'Es kommt vor, dass ich sogar sonntags arbeite.' }
        ],
        tip: 'Bei Angeboten klingt ～でも oft weich und unverbindlich: nur ein Vorschlag, keine Festlegung.'
      },
      {
        heading: '～かどうか — ob oder nicht',
        text: '<strong>普通形 + かどうか</strong> macht aus einer Ja-nein-Frage einen eingebetteten Nebensatz: "ob ...". Damit kann man über Unsicherheit sprechen, ohne die Frage direkt an die andere Person zu stellen. Genau deshalb taucht die Form oft mit 分かる, 知る, 決める, 確かめる auf.',
        examples: [
          { jp: '行くかどうかまだ決めていません。', romaji: 'Iku ka dō ka mada kimete imasen.', de: 'Ich habe noch nicht entschieden, ob ich gehe.' },
          { jp: 'その店が開いているかどうか知っていますか。', romaji: 'Sono mise ga aite iru ka dō ka shitte imasu ka.', de: 'Wissen Sie, ob dieses Geschäft geöffnet ist?' }
        ],
        tip: 'Wenn im Deutschen gut "ob" passt, ist ～かどうか fast immer ein guter Kandidat.'
      },
      {
        heading: 'Wann benutze ich was?',
        text: '<strong>～ても</strong> akzeptiert eine Bedingung. <strong>～でも</strong> nennt oft ein Beispiel oder verstärkt "sogar". <strong>～かどうか</strong> beschreibt Unsicherheit zwischen Ja und Nein. Wer diese drei Aufgaben klar trennt, verwechselt die Formen im Alltag kaum noch.',
        examples: [
          { jp: '疲れても勉強します。', romaji: 'Tsukarete mo benkyō shimasu.', de: 'Ich lerne auch wenn ich müde bin.' },
          { jp: 'コーヒーでも飲みましょう。', romaji: 'Kōhī demo nomimashō.', de: 'Lass uns einen Kaffee oder so trinken.' },
          { jp: '彼が来るかどうか分かりません。', romaji: 'Kare ga kuru ka dō ka wakarimasen.', de: 'Ich weiß nicht, ob er kommt.' }
        ],
        tip: 'Die häufigste Verwechslung ist ～でも als "ob" zu lesen. Das ist fast nie richtig.'
      }
    ]
  });

  overrideLesson('lesson-126', {
    title: '～たばかり・～ところだ',
    subtitle: 'Zeitliche Nähe richtig sehen',
    intro: 'Beide Muster wirken auf den ersten Blick ähnlich, weil sie etwas sehr Zeitnahes beschreiben. Didaktisch wichtig ist aber die Perspektive: ～たばかり blickt zurück auf etwas, das gerade erst passiert ist, während ～ところだ den genauen Zeitpunkt einer Handlung markiert, also kurz davor, mitten darin oder direkt danach.',
    sections: [
      {
        heading: '～たばかり — gerade erst getan',
        text: '<strong>た-Form + ばかり</strong> bedeutet, dass eine Handlung erst vor kurzer Zeit abgeschlossen wurde. Die "Kurze Zeit" ist dabei subjektiv. Es geht also nicht um Sekunden auf der Uhr, sondern um das Gefühl: Das ist noch frisch.',
        examples: [
          { jp: 'さっき食べたばかりです。', romaji: 'Sakki tabeta bakari desu.', de: 'Ich habe doch gerade erst gegessen.' },
          { jp: '日本に来たばかりなので、まだ道が分かりません。', romaji: 'Nihon ni kita bakari na no de, mada michi ga wakarimasen.', de: 'Ich bin erst vor Kurzem nach Japan gekommen, deshalb kenne ich die Wege noch nicht.' }
        ],
        tip: 'Bei ～たばかり geht es oft um das Gefühl "erst kürzlich", nicht um einen exakt messbaren Moment.'
      },
      {
        heading: '～ところだ — genau vor, während oder nach der Handlung',
        text: '<strong>辞書形 / ている / た + ところだ</strong> markiert den exakten Punkt im Ablauf: kurz davor, gerade mitten drin oder direkt fertig. Das Muster ist deshalb präziser und technischer als ～たばかり.',
        examples: [
          { jp: '今から出かけるところです。', romaji: 'Ima kara dekakeru tokoro desu.', de: 'Ich bin gerade im Begriff loszugehen.' },
          { jp: '今、電話しているところです。', romaji: 'Ima, denwa shite iru tokoro desu.', de: 'Ich telefoniere gerade.' },
          { jp: 'ちょうど終わったところです。', romaji: 'Chōdo owatta tokoro desu.', de: 'Ich bin genau jetzt fertig geworden.' }
        ],
        tip: '～ところだ ist stärker an den Handlungszeitpunkt gebunden als ～たばかり.'
      },
      {
        heading: 'Der Kernunterschied',
        text: 'Mit <strong>～たばかり</strong> sagst du: Es ist noch nicht lange her. Mit <strong>～たところだ</strong> sagst du: Die Handlung ist genau jetzt eben abgeschlossen. Deshalb ist ～たところだ oft punktueller, während ～たばかり subjektiver und alltagssprachlicher wirkt.',
        examples: [
          { jp: '昼ご飯を食べたばかりです。', romaji: 'Hirugohan o tabeta bakari desu.', de: 'Ich habe gerade erst zu Mittag gegessen.' },
          { jp: '昼ご飯を食べたところです。', romaji: 'Hirugohan o tabeta tokoro desu.', de: 'Ich bin genau jetzt mit dem Mittagessen fertig.' }
        ],
        tip: 'Wenn du "eben gerade jetzt" betonen willst, passt ～ところだ oft besser.'
      },
      {
        heading: 'Typische Fehler deutscher Lernender',
        text: 'Viele Lernende behandeln beide Formen als perfekte Synonyme. Das führt zu unnatürlichen Sätzen. Außerdem wird ～ところだ oft zu breit benutzt, obwohl eigentlich nur eine frische Erinnerung gemeint ist. Nicht jede "gerade erst"-Aussage braucht den exakt markierten Zeitpunkt.',
        examples: [
          { jp: '結婚したばかりです。', romaji: 'Kekkon shita bakari desu.', de: 'Ich habe erst vor Kurzem geheiratet.' },
          { jp: '今、会議が終わったところです。', romaji: 'Ima, kaigi ga owatta tokoro desu.', de: 'Die Besprechung ist genau jetzt zu Ende gegangen.' }
        ],
        tip: 'Perspektive zuerst, Form danach: frische Erinnerung oder exakter Zeitpunkt?'
      }
    ]
  });

  overrideLesson('lesson-128', {
    title: '～てほしい・～させてください・～させてもらう',
    subtitle: 'Wunsch, Erlaubnis und Erlaubnis bekommen',
    intro: 'Diese drei Formen liegen kommunikativ nah beieinander, weil sie alle mit anderen Menschen und ihren Handlungen zu tun haben. Genau deshalb müssen sie sauber getrennt werden: Bei ～てほしい geht es um einen Wunsch an andere, bei ～させてください um die Bitte um Erlaubnis und bei ～させてもらう darum, dass man die Erlaubnis oder Gelegenheit tatsächlich bekommt.',
    sections: [
      {
        heading: '～てほしい — ich möchte, dass jemand etwas tut',
        text: '<strong>て-Form + ほしい</strong> sagt nicht "ich will etwas", sondern "ich möchte, dass jemand etwas tut". Die Form ist also beziehungsbezogen. Sie klingt natürlicher, wenn der Wunsch nicht zu hart oder befehlend formuliert wird.',
        examples: [
          { jp: 'もう少しゆっくり話してほしいです。', romaji: 'Mō sukoshi yukkuri hanashite hoshii desu.', de: 'Ich möchte, dass du etwas langsamer sprichst.' },
          { jp: '親には元気でいてほしい。', romaji: 'Oya ni wa genki de ite hoshii.', de: 'Ich möchte, dass meine Eltern gesund bleiben.' }
        ],
        tip: 'Für direkte Bitten ist ～てください oft klarer. ～てほしい beschreibt eher den eigenen Wunsch.'
      },
      {
        heading: '～させてください — bitte lassen Sie mich',
        text: '<strong>使役形 + ください</strong> ist eine Bitte um Erlaubnis, selbst etwas tun zu dürfen. Der Sprecher stellt also nicht nur seinen Wunsch dar, sondern bittet aktiv um Zustimmung. Genau deshalb hört man die Form oft in formelleren Situationen.',
        examples: [
          { jp: '先に帰らせてください。', romaji: 'Saki ni kaerasete kudasai.', de: 'Bitte lassen Sie mich früher nach Hause gehen.' },
          { jp: '少し考えさせてください。', romaji: 'Sukoshi kangaesasete kudasai.', de: 'Bitte geben Sie mir etwas Zeit zum Nachdenken.' }
        ],
        tip: 'Die Form klingt nicht wie ein Befehl, sondern wie eine Bitte um Spielraum oder Erlaubnis.'
      },
      {
        heading: '～させてもらう — ich darf / konnte dank Erlaubnis',
        text: '<strong>使役形 + もらう</strong> zeigt, dass man eine Erlaubnis, Möglichkeit oder Begünstigung bekommt. Der Fokus liegt also nicht mehr auf der Bitte, sondern auf dem Verhältnis: Jemand lässt mich etwas tun. Die Form trägt oft einen Dankbarkeits- oder Höflichkeitsbeiklang.',
        examples: [
          { jp: '今日は早く帰らせてもらいました。', romaji: 'Kyō wa hayaku kaerasete moraimashita.', de: 'Ich durfte heute früher nach Hause gehen.' },
          { jp: '会議で意見を言わせてもらいます。', romaji: 'Kaigi de iken o iwasete moraimasu.', de: 'Ich werde bei der Besprechung meine Meinung äußern dürfen.' }
        ],
        tip: '～させてもらう klingt oft demütiger als ein einfaches "ich tue das jetzt".'
      },
      {
        heading: 'Wann welches Muster?',
        text: '<strong>～てほしい</strong> richtet den Blick auf die Handlung der anderen Person. <strong>～させてください</strong> bittet um Erlaubnis für die eigene Handlung. <strong>～させてもらう</strong> beschreibt, dass diese Erlaubnis oder Möglichkeit besteht oder gewährt wurde.',
        examples: [
          { jp: '先生にもう一度説明してほしいです。', romaji: 'Sensei ni mō ichido setsumei shite hoshii desu.', de: 'Ich möchte, dass der Lehrer es noch einmal erklärt.' },
          { jp: 'もう一度説明させてください。', romaji: 'Mō ichido setsumei sasete kudasai.', de: 'Bitte lassen Sie mich es noch einmal erklären.' },
          { jp: 'もう一度説明させてもらいました。', romaji: 'Mō ichido setsumei sasete moraimashita.', de: 'Ich durfte es noch einmal erklären.' }
        ],
        tip: 'Der häufigste Fehler ist, Wunsch und Erlaubnis durcheinanderzuschieben.'
      }
    ]
  });

  overrideLesson('lesson-130', {
    title: '～だけでなく・～ばかり・～ほど～ない',
    subtitle: 'Erweitern, einengen und vergleichen',
    intro: 'Diese drei Muster gehören zusammen, weil sie Aussagen nicht einfach nur machen, sondern in ihrem Umfang steuern. Man erweitert eine Aussage über einen ersten Punkt hinaus, man engt sie stark ein oder man formuliert einen negativen Vergleich. Genau diese Blickrichtung sollte man mitlernen.',
    sections: [
      {
        heading: '～だけでなく — nicht nur ... sondern auch',
        text: '<strong>Nomen / Verb + だけでなく</strong> erweitert eine Aussage: Es bleibt nicht bei einem Punkt, sondern es kommt noch etwas dazu. Im Deutschen klingt oft "nicht nur ..., sondern auch ..." natürlich.',
        examples: [
          { jp: '彼は日本語だけでなく、中国語も話せます。', romaji: 'Kare wa Nihongo dake de naku, Chūgokugo mo hanasemasu.', de: 'Er spricht nicht nur Japanisch, sondern auch Chinesisch.' },
          { jp: 'この店は安いだけでなく、おいしいです。', romaji: 'Kono mise wa yasui dake de naku, oishii desu.', de: 'Dieses Restaurant ist nicht nur günstig, sondern auch lecker.' }
        ],
        tip: 'Das Muster erweitert. Es zählt nicht bloß zwei Dinge auf, sondern sprengt eine Erwartung.'
      },
      {
        heading: '～ばかり — fast nur / ständig / lauter',
        text: 'Mit <strong>～ばかり</strong> sagt man, dass etwas überwiegend oder auffällig oft vorkommt. Je nach Kontext kann die Form neutral, kritisch oder leicht klagend klingen. Genau diese Nuance ist wichtiger als eine starre Ein-Wort-Übersetzung.',
        examples: [
          { jp: '甘い物ばかり食べています。', romaji: 'Amai mono bakari tabete imasu.', de: 'Ich esse dauernd nur Süßes.' },
          { jp: 'あの人は文句ばかり言う。', romaji: 'Ano hito wa monku bakari iu.', de: 'Diese Person beschwert sich ständig.' }
        ],
        tip: '～ばかり wirkt oft emotionaler als ein neutrales "hauptsächlich".'
      },
      {
        heading: '～ほど～ない — nicht so ... wie',
        text: '<strong>A は B ほど ... ない</strong> ist ein negativer Vergleich: A ist nicht so ... wie B. Anders als im Deutschen benutzt Japanisch hier keine eigene Komparativendung, sondern einen Vergleich mit ほど plus Verneinung.',
        examples: [
          { jp: '今年は去年ほど寒くないです。', romaji: 'Kotoshi wa kyonen hodo samukunai desu.', de: 'Dieses Jahr ist es nicht so kalt wie letztes Jahr.' },
          { jp: '電車はバスほど遅くありません。', romaji: 'Densha wa basu hodo osoku arimasen.', de: 'Der Zug ist nicht so langsam wie der Bus.' }
        ],
        tip: 'Ohne die Verneinung funktioniert das Muster nicht. Die Negation ist Teil der Vergleichslogik.'
      },
      {
        heading: 'Wie sich die drei Funktionen unterscheiden',
        text: '<strong>～だけでなく</strong> öffnet die Aussage nach außen. <strong>～ばかり</strong> verengt sie auf eine starke Häufung. <strong>～ほど～ない</strong> stellt zwei Dinge vergleichend nebeneinander. Wer diese Bewegungsrichtung versteht, merkt sich die Formen viel leichter.',
        examples: [
          { jp: '彼は勉強だけでなく、運動もします。', romaji: 'Kare wa benkyō dake de naku, undō mo shimasu.', de: 'Er lernt nicht nur, sondern treibt auch Sport.' },
          { jp: '彼は勉強ばかりしています。', romaji: 'Kare wa benkyō bakari shite imasu.', de: 'Er lernt ständig nur.' },
          { jp: '彼は弟ほど背が高くない。', romaji: 'Kare wa otōto hodo se ga takakunai.', de: 'Er ist nicht so groß wie sein jüngerer Bruder.' }
        ],
        tip: 'Ein guter Lerntrick: erweitern, einengen, vergleichen.'
      }
    ]
  });

  overrideLesson('lesson-131', {
    title: '～によると・～について',
    subtitle: 'Quelle nennen und Thema setzen',
    intro: 'Diese beiden Formen bringen Sprache einen Schritt weg vom reinen Alltagssatz hin zu berichtender und erklärender Sprache. Genau deshalb begegnet man ihnen oft in Nachrichten, Vorträgen, Unterricht und sachlichen Gesprächen. Didaktisch wichtig ist die Trennung: Quelle gegen Thema.',
    sections: [
      {
        heading: '～によると — laut / nach',
        text: '<strong>Nomen + によると</strong> nennt die Informationsquelle. Der Sprecher sagt also nicht selbst "das ist wahr", sondern verweist auf das, was laut einer Person, Nachricht oder Quelle gilt.',
        examples: [
          { jp: '天気予報によると、明日は雪です。', romaji: 'Tenkiyohō ni yoru to, ashita wa yuki desu.', de: 'Laut Wetterbericht schneit es morgen.' },
          { jp: '先生によると、来週テストがあるそうです。', romaji: 'Sensei ni yoru to, raishū tesuto ga aru sō desu.', de: 'Laut dem Lehrer soll es nächste Woche einen Test geben.' }
        ],
        tip: '～によると führt keine Meinung ein, sondern markiert eine Quelle.'
      },
      {
        heading: '～について — über / bezüglich',
        text: '<strong>Nomen + について</strong> setzt ein Thema im Sinn von "über". Man redet, schreibt, denkt, lernt oder fragt also in Bezug auf dieses Thema. Die Form ist sachlich und in Schule, Beruf und Erklärtexten sehr häufig.',
        examples: [
          { jp: '日本の歴史について勉強しています。', romaji: 'Nihon no rekishi ni tsuite benkyō shite imasu.', de: 'Ich lerne über die japanische Geschichte.' },
          { jp: 'その問題について話しましょう。', romaji: 'Sono mondai ni tsuite hanashimashō.', de: 'Lass uns über dieses Problem sprechen.' }
        ],
        tip: 'Wenn im Deutschen natürlich "über" oder "bezüglich" passt, ist ～について oft richtig.'
      },
      {
        heading: 'Quelle vs. Thema',
        text: '<strong>～によると</strong> beantwortet die Frage: Woher kommt die Information? <strong>～について</strong> beantwortet: Worum geht es? Diese beiden Fragen sollte man innerlich getrennt halten. Dann wirken die Formen sofort logisch.',
        examples: [
          { jp: 'ニュースによると、台風が近づいています。', romaji: 'Nyūsu ni yoru to, taifū ga chikazuite imasu.', de: 'Laut den Nachrichten nähert sich ein Taifun.' },
          { jp: '台風についてニュースで読みました。', romaji: 'Taifū ni tsuite nyūsu de yomimashita.', de: 'Ich habe in den Nachrichten über den Taifun gelesen.' }
        ],
        tip: 'Die häufigste Verwechslung ist, Quelle und Gesprächsthema nicht zu unterscheiden.'
      },
      {
        heading: 'Natürliche Gebrauchssituationen',
        text: '～によると klingt besonders natürlich mit Wetterbericht, Nachrichten, Lehrern, Studien, Zeitungen oder offiziellen Informationen. ～について taucht sehr oft mit 話す, 書く, 考える, 調べる, 勉強する auf. Diese Verbpartner mitzulernen ist didaktisch sinnvoller als die Form isoliert zu pauken.',
        examples: [
          { jp: '先生によると、この表現は少し古いそうです。', romaji: 'Sensei ni yoru to, kono hyōgen wa sukoshi furui sō desu.', de: 'Laut dem Lehrer ist dieser Ausdruck etwas altmodisch.' },
          { jp: '環境問題についてレポートを書いています。', romaji: 'Kankyō mondai ni tsuite repōto o kaite imasu.', de: 'Ich schreibe einen Bericht über Umweltprobleme.' }
        ],
        tip: 'Lerne nicht nur die Partikelgruppe, sondern auch die typischen Begleitverben.'
      }
    ]
  });

  overrideLesson('lesson-133', {
    title: '～ずに・～ないで',
    subtitle: 'Ohne etwas zu tun',
    intro: 'Beide Formen bedeuten oft "ohne zu ...", sind aber nicht austauschbar in Ton und Stil. Genau hier liegt der Mehrwert dieser Lektion: nicht nur die Form kennen, sondern verstehen, wann die alltagssprachliche Lösung natürlicher ist und wann die etwas schriftlichere Variante passt.',
    sections: [
      {
        heading: '～ないで — alltagssprachlich und sehr häufig',
        text: '<strong>ない-Form + で</strong> ist die häufigste Form für "ohne zu ...". Sie klingt direkt, natürlich und ist im gesprochenen Japanisch sehr verbreitet. Gerade in einfachen Alltagssätzen ist sie fast immer die sichere Wahl.',
        examples: [
          { jp: '朝ご飯を食べないで出かけました。', romaji: 'Asagohan o tabenaide dekakemashita.', de: 'Ich bin losgegangen, ohne zu frühstücken.' },
          { jp: '何も言わないで帰ってしまった。', romaji: 'Nanimo iwanaide kaette shimatta.', de: 'Er ist weggegangen, ohne etwas zu sagen.' }
        ],
        tip: 'Wenn du spontan sprichst, ist ～ないで meist die natürlichste Standardlösung.'
      },
      {
        heading: '～ずに — etwas formeller oder schriftlicher',
        text: '<strong>ない-Form ohne ない + ずに</strong> bedeutet ebenfalls "ohne zu ...", wirkt aber etwas schriftlicher, formeller oder fester. Gerade in erklärenden Texten, schriftlichen Aufgaben oder gehobenerem Stil begegnet man dieser Form häufig.',
        examples: [
          { jp: '彼は理由を言わずに出て行った。', romaji: 'Kare wa riyū o iwazu ni dete itta.', de: 'Er ging hinaus, ohne den Grund zu nennen.' },
          { jp: '朝から何も食べずに働いています。', romaji: 'Asa kara nanimo tabezu ni hataraite imasu.', de: 'Ich arbeite seit dem Morgen, ohne etwas gegessen zu haben.' }
        ],
        tip: 'する ist eine wichtige Ausnahme: しないで, aber せずに.'
      },
      {
        heading: 'Bedeutung gleich, Register verschieden',
        text: 'In vielen Situationen ist der Bedeutungsunterschied klein. Der eigentliche Unterschied liegt oft im Register. <strong>～ないで</strong> klingt neutral und gesprochener, <strong>～ずに</strong> etwas kompakter und schriftlicher. Deshalb sollte man nicht nur fragen "ist es grammatisch richtig?", sondern auch "welcher Ton passt hier?".',
        examples: [
          { jp: 'メモを見ないで答えてください。', romaji: 'Memo o minaide kotaete kudasai.', de: 'Bitte antworten Sie ohne auf Ihre Notizen zu schauen.' },
          { jp: '準備をせずに本番を迎えた。', romaji: 'Junbi o sezu ni honban o mukaeta.', de: 'Er ging ohne Vorbereitung in die eigentliche Aufführung.' }
        ],
        tip: 'Für JLPT-Lesen ist ～ずに wichtig, auch wenn man im Alltag selbst häufiger ～ないで sagt.'
      },
      {
        heading: 'Nicht mit Verbot verwechseln',
        text: 'Weil ～ないで auch in Bitten wie "～ないでください" vorkommt, verwechseln Lernende die Form manchmal mit einem Verbot. In dieser Lektion geht es aber um die Verknüpfung "ohne zu ...". Der Satz beschreibt also meist zwei Handlungen, von denen eine ausbleibt.',
        examples: [
          { jp: '靴を脱がないで部屋に入りました。', romaji: 'Kutsu o nuganai de heya ni hairimashita.', de: 'Ich bin ins Zimmer gegangen, ohne die Schuhe auszuziehen.' },
          { jp: '彼は謝らずにそのまま帰った。', romaji: 'Kare wa ayamarazu ni sono mama kaetta.', de: 'Er ging einfach nach Hause, ohne sich zu entschuldigen.' }
        ],
        tip: 'Frage dich: Ist es ein Verbot oder beschreibt der Satz einen ausgelassenen Schritt?'
      }
    ]
  });

  overrideLesson('lesson-138', {
    title: '～くする・～にする',
    subtitle: 'Etwas aktiv in einen neuen Zustand bringen',
    intro: 'Diese Formen bauen auf Adjektiven auf und sagen: Jemand verändert aktiv einen Zustand. Genau das unterscheidet sie von ～くなる und ～になる, die eher das Ergebnis oder die eingetretene Veränderung beschreiben. Das ist die zentrale Achse dieser Lektion.',
    sections: [
      {
        heading: 'い-Adjektive + ～くする',
        text: 'Bei <strong>い-Adjektiven</strong> wird das い zu く und dann folgt する. So sagt man, dass jemand etwas aktiv "... macht". Das ist sehr häufig bei Lautstärke, Länge, Helligkeit, Preis oder Größe.',
        examples: [
          { jp: '音を小さくしてください。', romaji: 'Oto o chiisaku shite kudasai.', de: 'Bitte machen Sie den Ton leiser.' },
          { jp: '字をもっと大きくしました。', romaji: 'Ji o motto ōkiku shimashita.', de: 'Ich habe die Schrift größer gemacht.' }
        ],
        tip: 'Bei い-Adjektiven immer an die Umformung い → く denken.'
      },
      {
        heading: 'な-Adjektive und Nomen + ～にする',
        text: 'Bei <strong>な-Adjektiven und Nomen</strong> benutzt man に + する. Auch hier geht es darum, dass jemand aktiv entscheidet oder bewirkt, dass etwas so wird. Gerade bei Entscheidungen ist ～にする extrem häufig.',
        examples: [
          { jp: '部屋をきれいにしました。', romaji: 'Heya o kirei ni shimashita.', de: 'Ich habe das Zimmer sauber gemacht.' },
          { jp: '飲み物はお茶にします。', romaji: 'Nomimono wa ocha ni shimasu.', de: 'Ich nehme als Getränk Tee.' }
        ],
        tip: '～にする heißt sehr oft nicht nur "machen", sondern auch "sich für etwas entscheiden".'
      },
      {
        heading: '～くする / ～にする vs. ～くなる / ～になる',
        text: 'Das wichtigste Gegensatzpaar ist hier <strong>aktiv verändern</strong> gegen <strong>zu einem Zustand werden</strong>. Mit する gibt es meist einen Handelnden oder eine bewusste Entscheidung. Mit なる steht das Ergebnis oder die eingetretene Veränderung im Vordergrund.',
        examples: [
          { jp: '部屋を静かにしました。', romaji: 'Heya o shizuka ni shimashita.', de: 'Ich habe das Zimmer ruhig gemacht.' },
          { jp: '部屋が静かになりました。', romaji: 'Heya ga shizuka ni narimashita.', de: 'Das Zimmer ist ruhig geworden.' }
        ],
        tip: 'Wenn du nach dem Handelnden fragen kannst, bist du oft eher bei する.'
      },
      {
        heading: 'Typische Gebrauchssituationen',
        text: 'Die Formen tauchen nicht nur in Adjektivübungen auf. Im Alltag sagt man leiser machen, kürzer machen, sauber machen, warm machen, auf Tee festlegen oder Termine auf eine Uhrzeit setzen. Gerade diese konkreten Situationen machen die Grammatik lebendig.',
        examples: [
          { jp: '会議を三時にします。', romaji: 'Kaigi o sanji ni shimasu.', de: 'Wir legen die Besprechung auf drei Uhr.' },
          { jp: 'スープを少し熱くしてください。', romaji: 'Sūpu o sukoshi atsuku shite kudasai.', de: 'Bitte machen Sie die Suppe etwas heißer.' }
        ],
        tip: 'Lerne die Form zusammen mit typischen Alltagshandlungen, nicht nur mit abstrakten Adjektivtabellen.'
      }
    ]
  });

  overrideLesson('lesson-139', {
    title: '～ていただけませんか・～てくださいませんか',
    subtitle: 'Sehr höflich bitten ohne hart zu klingen',
    intro: 'Diese beiden Muster sind wichtig, weil sie Bitten deutlich höflicher und vorsichtiger machen als ein einfaches ～てください. Der didaktische Kern ist hier nicht die reine Übersetzung, sondern die soziale Wirkung: respektvoll, zurückhaltend und oft passend in formelleren oder distanzierteren Situationen.',
    sections: [
      {
        heading: '～ていただけませんか — dürfte ich Sie bitten ...?',
        text: '<strong>て-Form + いただけませんか</strong> ist eine sehr höfliche Bitte. Die Form klingt zurückhaltend, weil sie wörtlich eher in Richtung "könnte ich von Ihnen bekommen" geht. Im Gebrauch entspricht sie oft "Wären Sie so freundlich, ...?"',
        examples: [
          { jp: 'もう一度説明していただけませんか。', romaji: 'Mō ichido setsumei shite itadakemasen ka.', de: 'Könnten Sie es bitte noch einmal erklären?' },
          { jp: 'こちらに名前を書いていただけませんか。', romaji: 'Kochira ni namae o kaite itadakemasen ka.', de: 'Könnten Sie bitte hier Ihren Namen schreiben?' }
        ],
        tip: 'Diese Form ist besonders nützlich in Service, Beruf und offiziellen Situationen.'
      },
      {
        heading: '～てくださいませんか — würden Sie bitte ...?',
        text: '<strong>て-Form + くださいませんか</strong> ist ebenfalls sehr höflich, aber der Ton kann etwas direkter oder klassischer wirken als bei いただけませんか. Beide sind nah beieinander; wichtig ist vor allem, dass sie viel weicher sind als ein simples ～てください.',
        examples: [
          { jp: '少し待ってくださいませんか。', romaji: 'Sukoshi matte kudasaimasen ka.', de: 'Würden Sie bitte einen Moment warten?' },
          { jp: '窓を開けてくださいませんか。', romaji: 'Mado o akete kudasaimasen ka.', de: 'Würden Sie bitte das Fenster öffnen?' }
        ],
        tip: 'Wenn dir いただけませんか zu schwer vorkommt, ist くださいませんか oft eine gute zweite höfliche Option.'
      },
      {
        heading: 'Der Unterschied zu ～てください',
        text: '<strong>～てください</strong> ist höflich, aber relativ direkt. <strong>～ていただけませんか / ～てくださいませんか</strong> machen dieselbe Bitte vorsichtiger und sozial weicher. Gerade in Situationen mit Distanz, Hierarchie oder formellem Ton ist das ein spürbarer Unterschied.',
        examples: [
          { jp: '住所を書いてください。', romaji: 'Jūsho o kaite kudasai.', de: 'Bitte schreiben Sie die Adresse auf.' },
          { jp: '住所を書いていただけませんか。', romaji: 'Jūsho o kaite itadakemasen ka.', de: 'Könnten Sie bitte die Adresse aufschreiben?' }
        ],
        tip: 'Nicht nur die Grammatik ändert sich, sondern die Beziehung zwischen Sprecher und Hörer.'
      },
      {
        heading: 'Wann die Formen natürlich sind',
        text: 'Diese Bitten passen besonders gut bei Kundenkontakt, an Rezeptionen, in Mails, im Unterricht oder überall dort, wo man respektvoll Raum lässt. Im engen Freundeskreis klingen sie dagegen schnell zu schwer oder zu distanziert.',
        examples: [
          { jp: '資料を送っていただけませんか。', romaji: 'Shiryō o okutte itadakemasen ka.', de: 'Könnten Sie mir bitte die Unterlagen schicken?' },
          { jp: 'もう少しゆっくり話してくださいませんか。', romaji: 'Mō sukoshi yukkuri hanashite kudasaimasen ka.', de: 'Würden Sie bitte etwas langsamer sprechen?' }
        ],
        tip: 'Ein höfliches Muster ist nur dann gut, wenn es zur Situation passt. Zu viel Höflichkeit kann auch Distanz erzeugen.'
      }
    ]
  });

  overrideLesson('lesson-147', {
    title: '～っぽい・～かける・～出す',
    subtitle: 'Wirkt so, halb begonnen, plötzlich eingesetzt',
    intro: 'Diese drei Muster sind kompakt, aber sehr lebendig. Sie helfen dabei, alltagssprachlich feine Übergänge auszudrücken: etwas wirkt irgendwie so, etwas ist halb angefangen oder etwas setzt plötzlich ein. Der große Lernwert liegt hier in typischen Szenen und nicht in abstrakten Definitionen.',
    sections: [
      {
        heading: '～っぽい — wirkt irgendwie wie',
        text: '<strong>Nomen / Verb-Stamm + っぽい</strong> drückt eine lockere, oft subjektive Einschätzung aus: etwas wirkt so, hat etwas von oder tendiert dazu. Die Form ist alltagssprachlich und oft emotionaler als eine nüchterne Beschreibung.',
        examples: [
          { jp: 'この色は子どもっぽいですね。', romaji: 'Kono iro wa kodomoppoi desu ne.', de: 'Diese Farbe wirkt kindlich.' },
          { jp: '彼は忘れっぽいです。', romaji: 'Kare wa wasureppoi desu.', de: 'Er ist vergesslich.' }
        ],
        tip: '～っぽい klingt subjektiver und lockerer als ein sachliches Adjektiv.'
      },
      {
        heading: '～かける — halb angefangen / noch nicht fertig',
        text: '<strong>Verb-Stamm + かける</strong> zeigt, dass eine Handlung begonnen wurde, aber noch nicht abgeschlossen ist. Oft steckt ein Gefühl von "halb offen" oder "noch in der Luft" darin. Besonders häufig ist die Form mit Essen, Lesen, Sagen, Bauen oder Aufräumen.',
        examples: [
          { jp: '食べかけのパンが机の上にあります。', romaji: 'Tabekake no pan ga tsukue no ue ni arimasu.', de: 'Auf dem Tisch liegt ein angebissenes Brot.' },
          { jp: '言いかけてやめました。', romaji: 'Iikakete yamemashita.', de: 'Ich wollte etwas sagen und habe dann aufgehört.' }
        ],
        tip: '～かける beschreibt nicht nur den Start, sondern besonders das Unvollendete.'
      },
      {
        heading: '～出す — plötzlich anfangen',
        text: '<strong>Verb-Stamm + 出す</strong> markiert oft einen plötzlichen Beginn. Die Form ist dynamischer als ein neutrales ～始める und kommt besonders oft mit Bewegungen, Geräuschen, Lachen, Weinen oder Wetter vor.',
        examples: [
          { jp: '子どもが急に泣き出しました。', romaji: 'Kodomo ga kyū ni nakidashimashita.', de: 'Das Kind fing plötzlich an zu weinen.' },
          { jp: '雨が降り出した。', romaji: 'Ame ga furidashita.', de: 'Es fing an zu regnen.' }
        ],
        tip: 'Wenn etwas plötzlich losgeht, klingt ～出す oft natürlicher als ～始める.'
      },
      {
        heading: 'Typische Alltagsszenen und Kontraste',
        text: '<strong>～っぽい</strong> beschreibt einen Eindruck. <strong>～かける</strong> beschreibt ein unvollendetes Stadium. <strong>～出す</strong> beschreibt einen plötzlichen Start. Diese drei Muster sind also nicht thematisch gleich, aber alle markieren einen Zwischenstatus statt einer schlichten Tatsache.',
        examples: [
          { jp: '彼は怒りっぽいです。', romaji: 'Kare wa okorippoi desu.', de: 'Er wird schnell wütend.' },
          { jp: '読みかけの本を持っています。', romaji: 'Yomikake no hon o motte imasu.', de: 'Ich habe ein halb gelesenes Buch bei mir.' },
          { jp: 'みんなが笑い出しました。', romaji: 'Minna ga waraidashimashita.', de: 'Alle fingen plötzlich an zu lachen.' }
        ],
        tip: 'Lerne die Formen als Szenentypen: Eindruck, halbfertig, plötzlich los.'
      }
    ]
  });

  overrideLesson('lesson-148', {
    title: '～直す・～合う・～てすむ／～ずにすむ',
    subtitle: 'Wiederholen, gegenseitig tun und glimpflich auskommen',
    intro: 'Diese Lektion ist didaktisch wichtig, weil sie mehrere sehr produktive Verbzusatzmuster zusammenbringt, die leicht zu knapp erklaert werden. Dabei steckt viel echter Sprachwert darin: etwas korrigierend noch einmal tun, etwas wechselseitig tun, etwas ganz zu Ende bringen oder mit wenig Schaden aus einer Situation herauskommen.',
    sections: [
      {
        heading: '～直す — noch einmal tun und dabei korrigieren',
        text: '<strong>Verb-Stamm + 直す</strong> bedeutet nicht einfach nur "noch einmal tun", sondern oft "neu machen, um es besser oder richtig zu machen". Die Form trägt also häufig einen Korrektur- oder Reparaturgedanken.',
        examples: [
          { jp: 'この作文を書き直してください。', romaji: 'Kono sakubun o kakinaoshite kudasai.', de: 'Bitte schreiben Sie diesen Aufsatz noch einmal neu.' },
          { jp: '予定を考え直します。', romaji: 'Yotei o kangaenaoshimasu.', de: 'Ich überdenke den Plan noch einmal.' }
        ],
        tip: '～直す ist stärker als nur もう一度. Oft steckt Verbesserung oder Korrektur mit drin.'
      },
      {
        heading: '～合う — gegenseitig oder miteinander',
        text: '<strong>Verb-Stamm + 合う</strong> beschreibt eine wechselseitige oder gemeinsame Handlung. Die Beteiligten tun also etwas miteinander oder füreinander. Sehr häufig sind Beispiele wie 助け合う, 話し合う, 分け合う.',
        examples: [
          { jp: '困った時は助け合うことが大切です。', romaji: 'Komatta toki wa tasukeau koto ga taisetsu desu.', de: 'Wenn es schwierig wird, ist es wichtig, einander zu helfen.' },
          { jp: 'みんなでよく話し合いましょう。', romaji: 'Minna de yoku hanashiaimashō.', de: 'Lasst uns alles gut miteinander besprechen.' }
        ],
        tip: 'Nicht jedes Verb passt natürlich zu ～合う. Es funktioniert am besten, wenn Gegenseitigkeit wirklich sinnvoll ist.'
      },
      {
        heading: '～切る — ganz zu Ende tun',
        text: '<strong>Verb-Stamm + 切る</strong> bedeutet, dass man eine Handlung vollstaendig zu Ende bringt. Dabei steckt oft ein Gefuehl von Konsequenz, Vollendung oder Durchhalten mit drin. Gerade bei Dingen wie lesen, aufessen, aufbrauchen oder durchhalten ist das Muster sehr natuerlich.',
        examples: [
          { jp: 'この本を一日で読み切りました。', romaji: 'Kono hon o ichinichi de yomikirimashita.', de: 'Ich habe dieses Buch in einem Tag komplett zu Ende gelesen.' },
          { jp: '水を全部使い切ってしまいました。', romaji: 'Mizu o zenbu tsukaikitte shimaimashita.', de: 'Ich habe das Wasser ganz aufgebraucht.' },
          { jp: '最後まで走り切った。', romaji: 'Saigo made hashirikitta.', de: 'Ich habe das Rennen bis zum Ende durchgezogen.' }
        ],
        tip: '～切る betont die Vollendung selbst. Es ist oft staerker und entschlossener als ein neutrales „fertig machen“.'
      },
      {
        heading: '～てすむ / ～ずにすむ — glimpflich davonkommen',
        text: '<strong>てすむ</strong> und <strong>ずにすむ</strong> bedeuten, dass eine Sache ausreicht oder dass man ohne etwas Schwierigeres auskommt. Oft steckt die Idee drin: Zum Glück reicht das, oder man muss etwas Unangenehmes nicht tun.',
        examples: [
          { jp: '病院へ行きましたが、薬を飲んで済みました。', romaji: 'Byōin e ikimashita ga, kusuri o nonde sumimashita.', de: 'Ich war zwar beim Arzt, aber mit Medikamenten war es erledigt.' },
          { jp: '予約があったので、長く待たずに済みました。', romaji: 'Yoyaku ga atta no de, nagaku matazu ni sumimashita.', de: 'Da ich reserviert hatte, musste ich nicht lange warten.' }
        ],
        tip: 'Oft klingt im Deutschen gut "zum Glück reichte ..." oder "ich musste nicht ...".'
      },
      {
        heading: 'Wann welches Muster?',
        text: '<strong>～直す</strong> nimmt denselben Vorgang noch einmal in Angriff. <strong>～合う</strong> verbindet mehrere Beteiligte in einer wechselseitigen Handlung. <strong>～切る</strong> bringt etwas ganz bis zum Ende. <strong>～てすむ / ～ずにすむ</strong> beschreibt ein Ergebnis, bei dem eine einfachere Loesung genuegt oder etwas Unangenehmes vermieden wird.',
        examples: [
          { jp: '答えをもう一度見直して、書き直しました。', romaji: 'Kotae o mō ichido minaoshite, kakinaoshimashita.', de: 'Ich habe die Antwort noch einmal geprüft und neu geschrieben.' },
          { jp: '家族で生活費を出し合っています。', romaji: 'Kazoku de seikatsuhi o dashiatte imasu.', de: 'In meiner Familie legen wir alle gemeinsam Geld für die Lebenshaltungskosten zusammen.' },
          { jp: '昼休みに弁当を食べ切りました。', romaji: 'Hiruyasumi ni bentō o tabekirimashita.', de: 'Ich habe mein Bento in der Mittagspause ganz aufgegessen.' },
          { jp: 'タクシーを使ったので、遅刻せずに済みました。', romaji: 'Takushī o tsukatta no de, chikoku sezu ni sumimashita.', de: 'Weil ich ein Taxi genommen habe, kam ich zum Glück nicht zu spät.' }
        ],
        tip: 'Die Muster teilen keine Bedeutung. Sie teilen nur, dass sie aus einfachen Verben sehr produktive neue Nuancen machen.'
      },
      {
        heading: 'Typische Lernfallen',
        text: 'Viele Lernende lesen <strong>～直す</strong> zu mechanisch als "wiederholen", obwohl oft Verbesserung gemeint ist. Bei <strong>～合う</strong> wird manchmal vergessen, dass Gegenseitigkeit semantisch passen muss. <strong>～切る</strong> wird leicht mit bloßer Vergangenheit verwechselt, obwohl die Vollendung entscheidend ist. Und <strong>～ずにすむ</strong> wird leicht zu wörtlich analysiert, obwohl der echte Sinn oft "zum Glueck nicht muessen" ist.',
        examples: [
          { jp: '考え直した結果、行かないことにしました。', romaji: 'Kangaenaoshita kekka, ikanai koto ni shimashita.', de: 'Nachdem ich noch einmal darüber nachgedacht habe, habe ich beschlossen nicht zu gehen.' },
          { jp: '全部食べ切るのは大変でした。', romaji: 'Zenbu tabekiru no wa taihen deshita.', de: 'Alles komplett aufzuessen war anstrengend.' },
          { jp: '少し話し合えば、けんかせずに済んだかもしれません。', romaji: 'Sukoshi hanashiaeba, kenka sezu ni sunda kamo shiremasen.', de: 'Wenn wir etwas miteinander gesprochen hätten, hätten wir den Streit vielleicht vermeiden können.' }
        ],
        tip: 'Bei ～ずにすむ lohnt sich fast immer die Kontrollfrage: Was musste am Ende gerade nicht passieren?'
      }
    ]
  });

  overrideLesson('lesson-149', {
    title: '～ふりをする',
    subtitle: 'So tun als ob',
    intro: 'Mit ～ふりをする beschreibt man Verhalten, das nur gespielt oder vorgetäuscht ist. Die Form ist für Dialoge, Lesetexte und Alltagssituationen sehr nützlich, weil sie nicht einfach eine Lüge beschreibt, sondern das sichtbare „So-tun-als-ob“. Genau darin liegt ihr Charakter.',
    sections: [
      {
        heading: 'Grundmuster',
        text: '<strong>普通形 + ふりをする</strong> bedeutet „so tun, als ob ...“. Sehr häufig steht davor eine Verbform, aber auch Adjektive und Zustände sind möglich. Wichtig ist: Es geht nicht darum, was wirklich stimmt, sondern um das Verhalten, das nach außen gezeigt wird.',
        examples: [
          { jp: '知っているふりをしないでください。', romaji: 'Shitte iru furi o shinaide kudasai.', de: 'Bitte tu nicht so, als wüsstest du es.' },
          { jp: '彼は聞こえないふりをしました。', romaji: 'Kare wa kikoenai furi o shimashita.', de: 'Er tat so, als würde er es nicht hören.' },
          { jp: '元気なふりをしていますが、本当は疲れています。', romaji: 'Genki na furi o shite imasu ga, hontō wa tsukarete imasu.', de: 'Ich tue so, als wäre ich fit, aber eigentlich bin ich müde.' }
        ],
        tip: '～ふりをする beschreibt gespieltes Verhalten, nicht die Realität.'
      },
      {
        heading: 'Typische Formen davor',
        text: 'Besonders häufig steht vor ふりをする ein Zustand, den man vortäuscht: wissen, nicht hören, ruhig bleiben, gesund wirken, überrascht sein. Dadurch klingt die Struktur im Alltag oft psychologisch oder sozial gefärbt: Jemand will Eindruck steuern oder etwas verbergen.',
        examples: [
          { jp: '分からないふりをするのは失礼です。', romaji: 'Wakaranai furi o suru no wa shitsurei desu.', de: 'So zu tun, als würde man es nicht verstehen, ist unhöflich.' },
          { jp: '彼女は平気なふりをしていました。', romaji: 'Kanojo wa heiki na furi o shite imashita.', de: 'Sie tat so, als wäre alles in Ordnung.' }
        ],
        tip: 'Die Form passt besonders gut, wenn innerer Zustand und äußeres Verhalten auseinanderfallen.'
      },
      {
        heading: '～ふりをする vs. einfach lügen',
        text: '～ふりをする ist nicht einfach gleichbedeutend mit „lügen“. Bei 嘘をつく sagt jemand etwas Falsches. Bei ～ふりをする zeigt jemand durch Verhalten einen falschen Eindruck. Das kann auch ohne Worte passieren. Genau deshalb ist die Form in Szenen und Erzähltexten so häufig.',
        examples: [
          { jp: '彼は忙しいふりをして、話を聞きませんでした。', romaji: 'Kare wa isogashii furi o shite, hanashi o kikimasen deshita.', de: 'Er tat beschäftigt und hörte deshalb nicht zu.' },
          { jp: '何も見ていないふりをしました。', romaji: 'Nanimo mite inai furi o shimashita.', de: 'Ich tat so, als hätte ich nichts gesehen.' }
        ],
        tip: 'Wenn die Täuschung über Körpersprache, Reaktion oder Haltung läuft, ist ～ふりをする oft genau richtig.'
      },
      {
        heading: 'Pragmatische Nuance',
        text: 'Die Form trägt oft einen leicht kritischen Unterton. Wer „so tut als ob“, versteckt etwas, schützt sich, vermeidet Verantwortung oder will eine Situation steuern. In Erzählungen kann die Form aber auch Mitgefühl ausdrücken, etwa wenn jemand tapfer wirkt, obwohl er leidet.',
        examples: [
          { jp: '母は心配しているのに、何でもないふりをしました。', romaji: 'Haha wa shinpai shite iru noni, nandemo nai furi o shimashita.', de: 'Obwohl meine Mutter sich Sorgen machte, tat sie so, als wäre nichts.' },
          { jp: '彼はみんなの前で泣かないふりをした。', romaji: 'Kare wa minna no mae de nakanai furi o shita.', de: 'Er tat vor allen so, als würde er nicht weinen.' }
        ],
        tip: 'Achte auf den Kontext: Die Form kann vorwurfsvoll, traurig, tapfer oder ironisch klingen.'
      }
    ]
  });

  // Lesson text in another language (en/grammar-lessons-text.js, built by scripts/build-english.cjs
  // from the final German lessons above). It replaces whole lessons whose German was unchanged at
  // build time; a lesson with a different section or example count keeps its German.
  var lessonTranslations = window.GRAMMAR_LESSONS_TRANSLATION || null;
  if (lessonTranslations) {
    LESSONS.forEach(function (lesson) {
      var t = lessonTranslations[lesson.id];
      if (!t || !Array.isArray(t.sections) || t.sections.length !== lesson.sections.length) return;
      var fits = t.sections.every(function (sec, i) { return (sec.examples || []).length === (lesson.sections[i].examples || []).length; });
      if (!fits) return;
      ['title', 'subtitle', 'intro'].forEach(function (key) { if (typeof t[key] === 'string') lesson[key] = t[key]; });
      t.sections.forEach(function (sec, i) {
        var target = lesson.sections[i];
        ['heading', 'text', 'tip'].forEach(function (key) { if (typeof sec[key] === 'string') target[key] = sec[key]; });
        (sec.examples || []).forEach(function (text, j) { if (typeof text === 'string') target.examples[j].de = text; });
      });
    });
  }

  function resolveLessonReferencePlaceholders(text, numberById) {
    if (!text || typeof text !== 'string') return text;
    return text.replace(/\[\[lesson:(lesson-\d+)\]\]/g, function (_, lessonId) {
      var lessonNumber = numberById[lessonId];
      return lessonNumber ? ('Lektion ' + lessonNumber) : 'dieser Lektion';
    });
  }

  var lessonNumberById = {};
  LESSONS.forEach(function (lesson) {
    lessonNumberById[lesson.id] = lesson.number;
  });

  LESSONS.forEach(function (lesson) {
    lesson.intro = resolveLessonReferencePlaceholders(lesson.intro, lessonNumberById);
    lesson.subtitle = resolveLessonReferencePlaceholders(lesson.subtitle, lessonNumberById);
    lesson.sections.forEach(function (section) {
      section.heading = resolveLessonReferencePlaceholders(section.heading, lessonNumberById);
      section.text = resolveLessonReferencePlaceholders(section.text, lessonNumberById);
      section.tip = resolveLessonReferencePlaceholders(section.tip, lessonNumberById);
    });
  });

  function buildLessonSearchText(lesson) {
    var parts = [lesson.title, lesson.subtitle, lesson.intro];
    lesson.sections.forEach(function (section) {
      parts.push(section.heading, section.text, section.tip);
      if (section.examples) {
        section.examples.forEach(function (example) {
          parts.push(example.jp, example.romaji, example.de);
        });
      }
    });
    return parts.filter(Boolean).join(' ').toLowerCase();
  }

  // A title in Latin letters as well ("The て-form" → "The te-form"), so "te form" finds it.
  function romanizeKana(text) {
    var romanize = window.NIHONGO_LOOKUP && window.NIHONGO_LOOKUP.romanize;
    return romanize ? String(text || '').replace(/[ぁ-ゖァ-ヺー]+/g, romanize) : '';
  }

  LESSONS.forEach(function (lesson) {
    lesson._titleRomaji = /[ぁ-ゖァ-ヺ]/.test(lesson.title) ? romanizeKana(lesson.title) : '';
    lesson._searchText = buildLessonSearchText(lesson) + (lesson._titleRomaji ? ' ' + lesson._titleRomaji.toLowerCase() : '');
    lesson._renderedContent = null;
  });

  // =====================================================
  // === RENDERING & UI LOGIC ===
  // =====================================================

  function escapeLessonText(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Example sentence with furigana from example-furigana.js (see appendJapaneseExample in section-configs.js).
  function lessonJapaneseHtml(text) {
    var segments = typeof getFuriganaSegments === 'function' ? getFuriganaSegments(text, getExampleFurigana(text)) : null;
    if (!segments) return '<div class="gl-example-jp" lang="ja">' + text + '</div>';
    return '<div class="gl-example-jp has-furigana" lang="ja">' + segments.map(function (segment) {
      var base = escapeLessonText(segment.text);
      return segment.reading ? '<ruby>' + base + '<rt>' + escapeLessonText(segment.reading) + '</rt></ruby>' : base;
    }).join('') + '</div>';
  }

  function renderLessonContent(lesson) {
    var html = '<div class="gl-intro">' + lesson.intro + '</div>';
    if (lesson.grammarIds && lesson.grammarIds.length) {
      html += '<div class="gl-section"><h4 class="gl-section-heading">' + tr('Muster nachschlagen') + '</h4>';
      lesson.grammarIds.forEach(function (id) {
        var pattern = (window.GRAMMAR_DATA || []).find(function (g) { return g.id === id; });
        if (pattern) html += '<button type="button" class="btn btn-pill" data-grammar-reference="' + id + '">' + pattern.pattern + '</button> ';
      });
      html += '</div>';
    }

    lesson.sections.forEach(function (sec) {
      html += '<div class="gl-section">';
      html += '<h4 class="gl-section-heading">' + sec.heading + '</h4>';
      if (sec.text) {
        html += '<div class="gl-section-text">' + sec.text + '</div>';
      }
      if (sec.examples && sec.examples.length > 0) {
        html += '<div class="gl-examples">';
        sec.examples.forEach(function (ex) {
          html += '<div class="gl-example">';
          html += lessonJapaneseHtml(ex.jp);
          if (ex.romaji) {
            html += '<div class="gl-example-romaji">' + ex.romaji + '</div>';
          }
          html += '<div class="gl-example-de">' + ex.de + '</div>';
          html += '</div>';
        });
        html += '</div>';
      }
      if (sec.tip) {
        html += '<div class="gl-tip">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' +
          '<span>' + sec.tip + '</span></div>';
      }
      html += '</div>';
    });

    return html;
  }


  var api = window.Lessons = { view: 'reference', selected: null, count: LESSONS.length };
  var query = '', level = 'all', indexScroll = 0, readingScroll = {};
  var controls, index, reader, visible = LESSONS.slice();
  function persist() { if (window.app.workspace) window.app.workspace.save(); }
  function commit() { if (window.app.workspace) window.app.workspace.commit(); window.app.updateCount(); }
  function button(text, action, cls) {
    var el = document.createElement('button'); el.type = 'button'; el.textContent = text; el.className = cls || ''; el.onclick = action; return el;
  }
  function filter() {
    // Matching as in the other searches and the global search (matchTerms, section-configs.js).
    var q = normalizeQuery(query);
    visible = LESSONS.filter(function (lesson) {
      return (level === 'all' || lesson.level.indexOf(level) !== -1) &&
        (!q || !!matchTerms(q, function (t) { return findText(lesson._searchText, t) !== -1 || null; }));
    });
    api.count = visible.length;
    index.querySelectorAll('[data-lesson]').forEach(function (card) { card.classList.toggle('hidden', !visible.some(function (lesson) { return lesson.id === card.dataset.lesson; })); });
    document.getElementById('gl-no-results').classList.toggle('hidden', !!visible.length);
    document.getElementById('gl-count').textContent = tr('{count} Lektionen', { count: visible.length });
    document.getElementById('gl-reset').hidden = document.getElementById('gl-count').hidden = !query && level === 'all';
    controls.querySelectorAll('.gl-level').forEach(function (btn) { var active = btn.dataset.gllevel === level; btn.classList.toggle('active', active); btn.setAttribute('aria-pressed', String(active)); });
    controls.querySelector('.lesson-filter-summary').textContent = (query ? tr('„{query}“', { query: query }) + ' · ' : '') + (level === 'all' ? tr('Alle Level') : level);
    if (api.view === 'lessons') window.app.updateCount();
    persist();
  }
  function showIndex(silent) {
    if (!silent) { persist(); if (api.selected) readingScroll[api.selected] = window.scrollY; }
    var previous = api.selected;
    api.selected = null;
    reader.classList.add('hidden'); index.classList.remove('hidden');
    if (!silent) {
      commit();
      var card = Array.from(index.querySelectorAll('[data-lesson]')).find(function (el) { return el.dataset.lesson === previous; });
      if (card) card.querySelector('button').focus({ preventScroll: true });
      window.scrollTo(0, indexScroll);
    }
  }
  function openLesson(id, silent) {
    var lesson = LESSONS.find(function (entry) { return entry.id === id; });
    if (!lesson) { showIndex(true); window.app.workspace.message(tr('Diese Lektion wurde nicht gefunden. Wähle eine Lektion aus der Übersicht.')); return; }
    if (!silent) { persist(); if (api.selected) readingScroll[api.selected] = window.scrollY; else indexScroll = window.scrollY; }
    api.selected = id;
    index.classList.add('hidden'); reader.classList.remove('hidden'); reader.innerHTML = '';
    var header = document.createElement('header');
    header.appendChild(button(tr('← Alle Lektionen'), function () { showIndex(); }));
    var heading = document.createElement('h2'); heading.id = 'lesson-title'; heading.tabIndex = -1; heading.textContent = lesson.title; header.appendChild(heading);
    var sub = document.createElement('p'); sub.className = 'lesson-subtitle'; sub.textContent = lesson.level + ' · ' + lesson.subtitle; header.appendChild(sub); reader.appendChild(header);
    var body = document.createElement('div'); body.className = 'gl-card-body'; body.innerHTML = renderLessonContent(lesson); reader.appendChild(body);
    // Words in the examples and Japanese in the text open their entry where they stand (sentence-lookup.js).
    if (window.SentenceLookup) {
      var hint = window.SentenceLookup.hint(); if (hint) body.prepend(hint);
      body.querySelectorAll('.gl-example-jp').forEach(function (sentence) { window.SentenceLookup.prepare(sentence); });
      window.SentenceLookup.inline(body);
    }
    body.querySelectorAll('table').forEach(function (table) {
      var region = document.createElement('div'); region.className = 'lesson-table-region'; region.tabIndex = 0; region.setAttribute('role', 'region'); region.setAttribute('aria-label', tr('Lektionstabelle, horizontal scrollbar')); table.before(region); region.appendChild(table);
    });
    body.addEventListener('click', function (event) {
      var ref = event.target.closest('[data-grammar-reference]');
      if (ref) window.app.workspace.openRelated('grammar', function (g) { return g.id === ref.dataset.grammarReference; });
      var link = event.target.closest('[data-lesson-link]');
      if (link) { event.preventDefault(); openLesson(link.dataset.lessonLink); }
    });
    var nav = document.createElement('div'); nav.className = 'lesson-reader-nav';
    var pos = visible.indexOf(lesson);
    var prev = button(tr('← Vorherige Lektion'), function () { openLesson(visible[pos - 1].id); }); prev.disabled = pos <= 0;
    var next = button(tr('Nächste Lektion →'), function () { openLesson(visible[pos + 1].id); }); next.disabled = pos < 0 || pos >= visible.length - 1;
    nav.appendChild(prev); nav.appendChild(next); reader.appendChild(nav);
    if (!silent) { commit(); heading.focus({ preventScroll: true }); window.scrollTo(0, readingScroll[id] || 0); }
  }
  function setView(view, silent) {
    if (!silent) { persist(); window.app.workspace.dismiss(); }
    api.view = view;
    var lessons = view === 'lessons';
    document.getElementById('grammar-controls').classList.toggle('grammar-lessons-view', lessons);
    document.querySelector('.workspace').classList.toggle('lessons-open', lessons);
    document.getElementById('grammar-grid').classList.toggle('hidden', lessons);
    document.getElementById('grammar-no-results').classList.toggle('hidden', lessons || !!window.app.sections.grammar.filteredItems.length);
    controls.classList.toggle('hidden', !lessons);
    index.classList.toggle('hidden', !lessons || !!api.selected);
    reader.classList.toggle('hidden', !lessons || !api.selected);
    document.querySelectorAll('#grammar-view-toggle button').forEach(function (btn) { var active = btn.dataset.view === view; btn.classList.toggle('active', active); btn.setAttribute('aria-pressed', String(active)); });
    if (!silent) commit();
  }
  function initLessons() {
    if (window.__grammarLessonsInitialized) return;
    var host = document.getElementById('grammar-tab');
    document.querySelector('#grammar-controls .search-bar').classList.add('grammar-ref-search');
    controls = document.createElement('div'); controls.id = 'gl-controls'; controls.className = 'hidden';
    controls.innerHTML = '<label class="field-label" for="gl-search">' + tr('Lektionen durchsuchen') + '</label><div class="search-bar"><div class="search-field"><svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input id="gl-search" placeholder="' + tr('Thema, Grammatik oder Erklärung') + '" autocomplete="off"><button id="gl-clear-search" class="btn-clear" aria-label="' + tr('Suche löschen') + '">×</button></div></div><div class="filters"><div class="filter-field"><span id="gl-level-label" class="filter-group-label">JLPT</span><div class="level-filters" role="group" aria-labelledby="gl-level-label"></div></div><span id="gl-count" class="gl-count" role="status"></span></div><div class="filter-summary"><span class="lesson-filter-summary"></span><button id="gl-reset">' + tr('Filter zurücksetzen') + '</button></div>';
    ['all', 'N5', 'N4', 'N3', 'N2', 'N1'].forEach(function (value) {
      var btn = button(value === 'all' ? tr('Alle') : value, function () { level = value; filter(); }, 'filter-btn gl-level'); btn.dataset.gllevel = value; controls.querySelector('.level-filters').appendChild(btn);
    });
    document.getElementById('grammar-controls').appendChild(controls);
    var search = controls.querySelector('input');
    search.addEventListener('input', function () { query = search.value.trim(); controls.querySelector('.btn-clear').classList.toggle('visible', !!query); filter(); });
    controls.querySelector('#gl-clear-search').onclick = function () { search.value = ''; query = ''; filter(); search.focus(); };
    controls.querySelector('#gl-reset').onclick = function () { search.value = ''; query = ''; level = 'all'; filter(); search.focus(); };
    index = document.createElement('div'); index.id = 'grammar-lessons'; index.className = 'gl-container hidden';
    LESSONS.forEach(function (lesson) {
      var card = document.createElement('div'); card.className = 'gl-card'; card.dataset.lesson = lesson.id;
      var header = button('', function () { openLesson(lesson.id); }, 'gl-card-header');
      header.innerHTML = '<span class="gl-card-number">' + lesson.number + '</span><span class="gl-card-titles"><span class="gl-card-title">' + lesson.title + '</span><span class="gl-card-subtitle">' + lesson.subtitle + '</span></span><span class="gl-card-level card-level ' + lesson.level.split('/')[0] + '">' + lesson.level + '</span><span class="gl-card-chevron">→</span>';
      card.appendChild(header); index.appendChild(card);
    });
    var empty = document.createElement('div'); empty.id = 'gl-no-results'; empty.className = 'no-results hidden'; empty.setAttribute('role', 'status'); empty.textContent = tr('Keine Lektionen gefunden. Setze die Filter zurück oder ändere die Suche.'); index.appendChild(empty);
    reader = document.createElement('article'); reader.id = 'lesson-reader'; reader.className = 'lesson-reader hidden'; reader.setAttribute('aria-labelledby', 'lesson-title');
    host.prepend(reader); host.prepend(index);
    document.querySelectorAll('#grammar-view-toggle button').forEach(function (btn) { btn.addEventListener('click', function () { setView(btn.dataset.view); }); });
    window.__grammarLessonsInitialized = true;
    filter();
  }
  api.setView = setView;
  api.open = openLesson;
  api.snapshot = function () { return { view: api.view, selected: api.selected, query: query, level: level, indexScroll: indexScroll, readingScroll: Object.assign({}, readingScroll) }; };
  api.restore = function (state, id) {
    if (state) { query = state.query || ''; level = state.level || 'all'; indexScroll = state.indexScroll || 0; readingScroll = Object.assign({}, state.readingScroll); }
    controls.querySelector('input').value = query; filter();
    setView('lessons', true);
    if (id || (state && state.selected)) openLesson(id || state.selected, true); else showIndex(true);
  };
  window.GRAMMAR_LESSONS = LESSONS;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLessons);
  else initLessons();
})();
