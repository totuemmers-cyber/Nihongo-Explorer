// Teaching data; editorial sources in scripts/.
window.GRAMMAR_DATA.push.apply(window.GRAMMAR_DATA, [
  {
    "id": "n2-wo-moto-ni",
    "pattern": "～をもとに",
    "level": "N2",
    "category": "Partikel",
    "meaning": "basierend auf, auf Grundlage von",
    "explanation": "をもとに drückt aus, dass etwas als Grundlage, Quelle oder Ausgangspunkt für etwas anderes dient. Häufig bei kreativen Werken oder Entscheidungen verwendet.",
    "formation": "Nomen + をもとに(して) / をもとにした + Nomen",
    "examples": [
      {
        "japanese": "この映画は実話をもとに作られた。",
        "cloze": {
          "start": 7,
          "answer": "をもとに",
          "quiz": {
            "level": "N2",
            "japanese": "この映画は実話をもとに作られた。",
            "german": "Dieser Film wurde basierend auf einer wahren Geschichte gemacht.",
            "start": 7,
            "answer": "をもとに",
            "acceptedAnswers": [
              "をもとに",
              "に基づいて"
            ],
            "distractors": [
              {
                "text": "をもとを",
                "reason": "Die Grundlage wird mit に an 作られた angeschlossen."
              },
              {
                "text": "にもとで",
                "reason": "Die feste Verbindung lautet をもとに."
              },
              {
                "text": "をもとの",
                "reason": "の verlangt hier ein nachfolgendes Nomen."
              }
            ]
          }
        },
        "romaji": "Kono eiga wa jitsuwa o moto ni tsukurareta.",
        "german": "Dieser Film wurde basierend auf einer wahren Geschichte gemacht."
      },
      {
        "japanese": "アンケートの結果をもとに改善策を考えた。",
        "cloze": {
          "start": 8,
          "answer": "をもとに"
        },
        "romaji": "Ankēto no kekka o moto ni kaizen-saku o kangaeta.",
        "german": "Basierend auf den Umfrageergebnissen haben wir Verbesserungsmaßnahmen überlegt."
      }
    ],
    "notes": "Ähnlich wie に基づいて, aber をもとに ist etwas lockerer.",
    "related": [
      "n3-ni-motozuite"
    ]
  },
  {
    "id": "n2-ni-hanshite",
    "pattern": "～に反して",
    "level": "N2",
    "category": "Partikel",
    "meaning": "entgegen, im Widerspruch zu",
    "explanation": "に反して drückt aus, dass etwas dem Erwarteten, Geplanten oder einer Regel widerspricht. Das Ergebnis ist anders als erwartet.",
    "formation": "Nomen + に反して / に反する + Nomen / に反した + Nomen",
    "examples": [
      {
        "japanese": "予想に反して、試合に勝った。",
        "cloze": {
          "start": 2,
          "answer": "に反して",
          "quiz": {
            "level": "N2",
            "japanese": "予想に反して、試合に勝った。",
            "german": "Entgegen der Erwartung haben wir das Spiel gewonnen.",
            "start": 2,
            "answer": "に反して",
            "acceptedAnswers": [
              "に反して"
            ],
            "distractors": [
              {
                "text": "に反した",
                "reason": "Die attributive Form schließt hier nicht den Folgesatz an."
              },
              {
                "text": "に反します",
                "reason": "Die finite Höflichkeitsform verbindet hier nicht die Teilsätze."
              },
              {
                "text": "を反して",
                "reason": "反する verlangt für den Bezug に."
              }
            ]
          }
        },
        "romaji": "Yosō ni hanshite, shiai ni katta.",
        "german": "Entgegen der Erwartung haben wir das Spiel gewonnen."
      },
      {
        "japanese": "親の期待に反する行動を取った。",
        "romaji": "Oya no kitai ni hansuru kōdō o totta.",
        "german": "Er handelte entgegen den Erwartungen seiner Eltern."
      }
    ],
    "notes": "Typisch mit Nomen wie 予想, 期待, 意図, 規則 oder 法律. Klingt schriftsprachlich und formell. Bei Erwartungen kann das Ergebnis positiv oder negativ sein; bei Regeln bezeichnet es einen Verstoß (規則に反する行為).",
    "related": []
  },
  {
    "id": "n2-ni-kagitte",
    "pattern": "～に限って",
    "level": "N2",
    "category": "Partikel",
    "meaning": "ausgerechnet, nur bei",
    "explanation": "に限って drückt Überraschung oder Frustration aus, dass etwas Unerwartetes gerade bei einer bestimmten Person oder in einer bestimmten Situation passiert.",
    "formation": "Nomen + に限って",
    "examples": [
      {
        "japanese": "傘を持っていない日に限って雨が降る。",
        "cloze": {
          "start": 9,
          "answer": "に限って",
          "quiz": {
            "level": "N2",
            "japanese": "傘を持っていない日に限って雨が降る。",
            "german": "Ausgerechnet an Tagen, an denen ich keinen Schirm dabei habe, regnet es.",
            "start": 9,
            "answer": "に限って",
            "acceptedAnswers": [
              "に限って"
            ],
            "distractors": [
              {
                "text": "に限った",
                "reason": "Die attributive Form verbindet hier nicht mit 雨が降る."
              },
              {
                "text": "を限って",
                "reason": "Der Bezug 日 verlangt hier に."
              },
              {
                "text": "に限ります",
                "reason": "Die finite Form beendet den Satz statt den Umstand anzuschließen."
              }
            ]
          }
        },
        "romaji": "Kasa o motte inai hi ni kagitte ame ga furu.",
        "german": "Ausgerechnet an Tagen, an denen ich keinen Schirm dabei habe, regnet es."
      },
      {
        "japanese": "うちの子に限ってそんなことはしない。",
        "cloze": {
          "start": 4,
          "answer": "に限って"
        },
        "romaji": "Uchi no ko ni kagitte sonna koto wa shinai.",
        "german": "Ausgerechnet mein Kind würde so etwas nicht tun."
      }
    ],
    "notes": "Oft mit negativer Überraschung oder Ironie verwendet.",
    "related": [
      "n2-ni-kagirazu",
      "n3-ni-kagiru",
      "n2-ni-kagiri"
    ]
  },
  {
    "id": "n2-ni-kagirazu",
    "pattern": "～に限らず",
    "level": "N2",
    "category": "Partikel",
    "meaning": "nicht beschränkt auf, nicht nur",
    "explanation": "に限らず drückt aus, dass etwas nicht nur für eine bestimmte Sache gilt, sondern auch für andere. Weiter gefasst als だけでなく.",
    "formation": "Nomen + に限らず",
    "examples": [
      {
        "japanese": "この問題は日本に限らず、世界中で起きている。",
        "cloze": {
          "start": 7,
          "answer": "に限らず",
          "quiz": {
            "level": "N2",
            "japanese": "この問題は日本に限らず、世界中で起きている。",
            "german": "Dieses Problem ist nicht auf Japan beschränkt, es tritt weltweit auf.",
            "start": 7,
            "answer": "に限らず",
            "acceptedAnswers": [
              "に限らず"
            ],
            "distractors": [
              {
                "text": "に限る",
                "reason": "Dies beschränkt das Problem gerade auf Japan."
              },
              {
                "text": "に限った",
                "reason": "Dies behauptet eine Beschränkung statt sie zu verneinen."
              },
              {
                "text": "を限らず",
                "reason": "Für den Bereich steht に."
              }
            ]
          }
        },
        "romaji": "Kono mondai wa Nihon ni kagirazu, sekaijū de okite iru.",
        "german": "Dieses Problem ist nicht auf Japan beschränkt, es tritt weltweit auf."
      },
      {
        "japanese": "男性に限らず女性も参加できる。",
        "cloze": {
          "start": 2,
          "answer": "に限らず"
        },
        "romaji": "Dansei ni kagirazu josei mo sanka dekiru.",
        "german": "Nicht nur Männer, auch Frauen können teilnehmen."
      }
    ],
    "notes": "Nicht verwechseln mit に限り (nur, ausschließlich): に限らず hebt die Beschränkung gerade auf. Im zweiten Satzteil steht meist も oder ein umfassender Ausdruck wie 世界中で oder 誰でも. Etwas formeller als だけでなく.",
    "related": [
      "n2-ni-kagitte",
      "n3-o-towazu",
      "n3-ni-kagiru",
      "n2-wo-nozoite",
      "n2-ni-kagiri"
    ]
  },
  {
    "id": "n2-wo-megutte",
    "pattern": "～をめぐって",
    "level": "N2",
    "category": "Partikel",
    "meaning": "um ... herum, bezüglich (Streit/Diskussion)",
    "explanation": "をめぐって wird verwendet, wenn es eine Diskussion, einen Streit oder verschiedene Meinungen zu einem Thema gibt.",
    "formation": "Nomen + をめぐって / をめぐる + Nomen",
    "examples": [
      {
        "japanese": "土地の所有権をめぐって争いが起きた。",
        "cloze": {
          "start": 6,
          "answer": "をめぐって",
          "quiz": {
            "level": "N2",
            "japanese": "土地の所有権をめぐって争いが起きた。",
            "german": "Um das Eigentumsrecht des Grundstücks entbrannte ein Streit.",
            "start": 6,
            "answer": "をめぐって",
            "acceptedAnswers": [
              "をめぐって",
              "に関して"
            ],
            "distractors": [
              {
                "text": "をめぐった",
                "reason": "Die attributive Form verbindet hier nicht mit 争いが起きた."
              },
              {
                "text": "にめぐって",
                "reason": "Die Streitfrage steht hier mit を."
              },
              {
                "text": "をめぐります",
                "reason": "Die finite Form schließt hier nicht den Streitgegenstand an."
              }
            ]
          }
        },
        "romaji": "Tochi no shoyūken o megutte arasoi ga okita.",
        "german": "Um das Eigentumsrecht des Grundstücks entbrannte ein Streit."
      },
      {
        "japanese": "この問題をめぐる議論は続いている。",
        "romaji": "Kono mondai o meguru giron wa tsuzuite iru.",
        "german": "Die Diskussion um dieses Problem dauert an."
      }
    ],
    "notes": "Impliziert immer Meinungsverschiedenheiten oder Konflikte.",
    "related": [
      "n3-ni-kanshite"
    ]
  },
  {
    "id": "n2-ni-atatte",
    "pattern": "～にあたって",
    "level": "N2",
    "category": "Partikel",
    "meaning": "anlässlich, bei Gelegenheit von",
    "explanation": "にあたって wird verwendet, um ein wichtiges Ereignis oder einen besonderen Anlass einzuleiten, bei dem besondere Maßnahmen getroffen oder Worte gesprochen werden.",
    "formation": "Nomen / Verb-Grundform + にあたって / にあたり / にあたっての + Nomen",
    "examples": [
      {
        "japanese": "新年にあたって、目標を立てた。",
        "cloze": {
          "start": 2,
          "answer": "にあたって",
          "quiz": {
            "level": "N2",
            "japanese": "新年にあたって、目標を立てた。",
            "german": "Anlässlich des neuen Jahres habe ich Ziele gesetzt.",
            "start": 2,
            "answer": "にあたって",
            "acceptedAnswers": [
              "にあたって",
              "に際して"
            ],
            "distractors": [
              {
                "text": "にあたった",
                "reason": "Die attributive Form verbindet hier nicht mit 目標を立てた."
              },
              {
                "text": "をあたって",
                "reason": "Der Anlass wird hier mit に markiert."
              },
              {
                "text": "にあたります",
                "reason": "Die finite Form beendet den Satz statt den Anlass anzuschließen."
              }
            ]
          }
        },
        "romaji": "Shinnen ni atatte, mokuhyō o tateta.",
        "german": "Anlässlich des neuen Jahres habe ich Ziele gesetzt."
      },
      {
        "japanese": "出発にあたり、皆様にお礼を申し上げます。",
        "romaji": "Shuppatsu ni atari, minasama ni orei o mōshiagemasu.",
        "german": "Anlässlich der Abreise möchte ich allen meinen Dank aussprechen."
      }
    ],
    "notes": "Formell, häufig in Reden und offiziellen Anlässen.",
    "related": [
      "n1-ni-sakidatte",
      "n3-sai-ni",
      "n2-ni-saishite",
      "n2-ni-mukete"
    ]
  },
  {
    "id": "n2-ni-kuwaete",
    "pattern": "～に加えて",
    "level": "N2",
    "category": "Partikel",
    "meaning": "zusätzlich zu, außerdem",
    "explanation": "に加えて drückt aus, dass zu einer bestehenden Sache noch etwas Weiteres hinzukommt. Betont die Addition.",
    "formation": "Nomen + に加えて / に加え",
    "examples": [
      {
        "japanese": "日本語に加えて、中国語も勉強している。",
        "cloze": {
          "start": 3,
          "answer": "に加えて",
          "quiz": {
            "level": "N2",
            "japanese": "日本語に加えて、中国語も勉強している。",
            "german": "Zusätzlich zu Japanisch lerne ich auch Chinesisch.",
            "start": 3,
            "answer": "に加えて",
            "acceptedAnswers": [
              "に加えて"
            ],
            "distractors": [
              {
                "text": "に加えた",
                "reason": "Die attributive Form schließt hier nicht 中国語も an."
              },
              {
                "text": "を加えて",
                "reason": "Dies macht Japanisch zum hinzugefügten Objekt statt zum Ausgangspunkt der Ergänzung."
              },
              {
                "text": "に加えるます",
                "reason": "ます wird nicht an die Wörterbuchform angehängt."
              }
            ]
          }
        },
        "romaji": "Nihongo ni kuwaete, Chūgokugo mo benkyō shite iru.",
        "german": "Zusätzlich zu Japanisch lerne ich auch Chinesisch."
      },
      {
        "japanese": "雨に加え、強い風も吹いている。",
        "romaji": "Ame ni kuwae, tsuyoi kaze mo fuite iru.",
        "german": "Zusätzlich zum Regen weht auch starker Wind."
      }
    ],
    "notes": "Neutraler und formeller als 上に, das meist mit Nachdruck Gleichgerichtetes aufzählt (beides gut oder beides schlecht). に加え ohne て ist die schriftsprachliche Variante. Im zweiten Satzteil steht häufig も.",
    "related": [
      "n2-ue-ni"
    ]
  },
  {
    "id": "n2-no-moto-de",
    "pattern": "～のもとで",
    "level": "N2",
    "category": "Partikel",
    "meaning": "unter (Leitung/Bedingungen/Einfluss)",
    "explanation": "のもとで drückt aus, dass etwas unter bestimmten Bedingungen, unter jemandes Leitung oder Einfluss geschieht.",
    "formation": "Nomen + のもとで / のもとに",
    "examples": [
      {
        "japanese": "有名な教授のもとで研究を行った。",
        "cloze": {
          "start": 5,
          "answer": "のもとで",
          "quiz": {
            "level": "N2",
            "japanese": "有名な教授のもとで研究を行った。",
            "german": "Unter einem berühmten Professor führte ich Forschung durch.",
            "start": 5,
            "answer": "のもとで",
            "acceptedAnswers": [
              "のもとで"
            ],
            "distractors": [
              {
                "text": "のもとを",
                "reason": "Der Rahmen der Forschung benötigt hier で."
              },
              {
                "text": "のもとの",
                "reason": "の verlangt ein nachfolgendes Nomen statt 研究を行った."
              },
              {
                "text": "をもとで",
                "reason": "Die Zuordnung zum Professor benötigt の."
              }
            ]
          }
        },
        "romaji": "Yūmei na kyōju no moto de kenkyū o okonatta.",
        "german": "Unter einem berühmten Professor führte ich Forschung durch."
      },
      {
        "japanese": "厳しい条件のもとで働いている。",
        "cloze": {
          "start": 5,
          "answer": "のもとで"
        },
        "romaji": "Kibishii jōken no moto de hataraite iru.",
        "german": "Ich arbeite unter strengen Bedingungen."
      }
    ],
    "notes": "Typisch mit Personen (教授, 先生) oder Begriffen wie 指導, 条件, 協力. のもとに ist formeller und steht in festen Wendungen wie 法の下に平等 oder 正義の名のもとに. In Kanji の下で, gelesen もと, nicht した.",
    "related": []
  },
  {
    "id": "n2-nuki-de",
    "pattern": "～抜きで",
    "level": "N2",
    "category": "Partikel",
    "meaning": "ohne, ausgenommen",
    "explanation": "抜きで drückt aus, dass etwas weggelassen oder ausgeschlossen wird. Etwas findet ohne einen bestimmten Bestandteil statt.",
    "formation": "Nomen + 抜きで / 抜きに / 抜きの + Nomen",
    "examples": [
      {
        "japanese": "冗談抜きで話しましょう。",
        "cloze": {
          "start": 2,
          "answer": "抜きで",
          "quiz": {
            "level": "N2",
            "japanese": "冗談抜きで話しましょう。",
            "german": "Lass uns ohne Spaß reden (ernsthaft).",
            "start": 2,
            "answer": "抜きで",
            "acceptedAnswers": [
              "抜きで",
              "なしで"
            ],
            "distractors": [
              {
                "text": "抜くで",
                "reason": "で wird hier nicht an 抜く angehängt."
              },
              {
                "text": "抜きの",
                "reason": "Die attributive Form benötigt ein Nomen."
              },
              {
                "text": "抜きます",
                "reason": "Dies beendet den Satz statt 話しましょう näher zu bestimmen."
              }
            ]
          }
        },
        "romaji": "Jōdan nuki de hanashimashō.",
        "german": "Lass uns ohne Spaß reden (ernsthaft)."
      },
      {
        "japanese": "朝食抜きで出かけた。",
        "cloze": {
          "start": 2,
          "answer": "抜きで"
        },
        "romaji": "Chōshoku nuki de dekaketa.",
        "german": "Ich ging ohne Frühstück aus dem Haus."
      }
    ],
    "notes": "を抜きにして ist eine alternative Form.",
    "related": [
      "n2-nuki-ni-shite"
    ]
  },
  {
    "id": "n2-ue-ni",
    "pattern": "～上に",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "zusätzlich zu, obendrein, darüber hinaus",
    "explanation": "上に drückt aus, dass zu einer bestehenden Eigenschaft oder Situation noch etwas Weiteres hinzukommt. Oft in positiver oder negativer Häufung.",
    "formation": "Verb/い-Adj + 上に / な-Adj + な上に / Nomen + の上に / である上に",
    "examples": [
      {
        "japanese": "この店は安い上に、おいしい。",
        "cloze": {
          "start": 6,
          "answer": "上に",
          "quiz": {
            "level": "N2",
            "japanese": "この店は安い上に、おいしい。",
            "german": "Dieses Restaurant ist günstig und obendrein lecker.",
            "start": 6,
            "answer": "上に",
            "acceptedAnswers": [
              "上に"
            ],
            "distractors": [
              {
                "text": "上を",
                "reason": "Die additive Verbindung lautet 上に."
              },
              {
                "text": "上な",
                "reason": "上 benötigt hier keine な-Verbindung."
              },
              {
                "text": "上でした",
                "reason": "Die Vergangenheitskopula verbindet hier nicht die Eigenschaften."
              }
            ]
          }
        },
        "romaji": "Kono mise wa yasui ue ni, oishii.",
        "german": "Dieses Restaurant ist günstig und obendrein lecker."
      },
      {
        "japanese": "雨が降った上に、風も強くなった。",
        "cloze": {
          "start": 5,
          "answer": "上に"
        },
        "romaji": "Ame ga futta ue ni, kaze mo tsuyoku natta.",
        "german": "Es regnete, und obendrein wurde der Wind stärker."
      }
    ],
    "notes": "Ähnlich wie し, aber formeller. Verstärkt die Aufzählung.",
    "related": [
      "n3-ue-de",
      "n2-ni-kuwaete"
    ]
  },
  {
    "id": "n2-ue-wa",
    "pattern": "～上は",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "da nun einmal, wenn schon ... dann",
    "explanation": "上は drückt aus, dass man angesichts einer bestehenden Tatsache oder Entscheidung konsequent handeln sollte. Impliziert Entschlossenheit.",
    "formation": "Verb-た形 / Verb-Grundform + 上は",
    "examples": [
      {
        "japanese": "引き受けた上は、最後までやるつもりだ。",
        "cloze": {
          "start": 5,
          "answer": "上は",
          "quiz": {
            "level": "N2",
            "japanese": "引き受けた上は、最後までやるつもりだ。",
            "german": "Da ich es nun einmal übernommen habe, beabsichtige ich, es bis zum Ende durchzuziehen.",
            "start": 5,
            "answer": "上は",
            "acceptedAnswers": [
              "上は",
              "以上は",
              "からには"
            ],
            "distractors": [
              {
                "text": "上を",
                "reason": "を bildet hier keine Bedingungsverbindung."
              },
              {
                "text": "上な",
                "reason": "な verbindet hier nicht mit dem Folgesatz."
              },
              {
                "text": "上でした",
                "reason": "Dies beendet den Satz statt die Verpflichtung anzuschließen."
              }
            ]
          }
        },
        "romaji": "Hikiuketa ue wa, saigo made yaru tsumori da.",
        "german": "Da ich es nun einmal übernommen habe, beabsichtige ich, es bis zum Ende durchzuziehen."
      },
      {
        "japanese": "約束した上は、守らなければならない。",
        "cloze": {
          "start": 4,
          "answer": "上は"
        },
        "romaji": "Yakusoku shita ue wa, mamoranakereba naranai.",
        "german": "Wenn man schon ein Versprechen gegeben hat, muss man es halten."
      }
    ],
    "notes": "Ähnlich wie からには und 以上は.",
    "related": [
      "n3-kara-niwa",
      "n2-ijou-wa",
      "n1-temae"
    ]
  },
  {
    "id": "n2-sue-ni",
    "pattern": "～末に",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "nach langem, am Ende von, schließlich",
    "explanation": "末に drückt aus, dass nach einem langen Prozess, viel Mühe oder Überlegung schließlich ein Ergebnis erreicht wurde.",
    "formation": "Verb-た形 + 末(に) / Nomen + の末(に)",
    "examples": [
      {
        "japanese": "長い話し合いの末に、合意に達した。",
        "cloze": {
          "start": 7,
          "answer": "末に",
          "quiz": {
            "level": "N2",
            "japanese": "長い話し合いの末に、合意に達した。",
            "german": "Nach langen Verhandlungen wurde eine Einigung erzielt.",
            "start": 7,
            "answer": "末に",
            "acceptedAnswers": [
              "末に",
              "後に"
            ],
            "distractors": [
              {
                "text": "末を",
                "reason": "を schließt hier kein zeitliches Ergebnis an."
              },
              {
                "text": "末な",
                "reason": "末 ist hier kein な-Adjektiv."
              },
              {
                "text": "末ます",
                "reason": "ます kann nicht direkt an 末 angehängt werden."
              }
            ]
          }
        },
        "romaji": "Nagai hanashiai no sue ni, gōi ni tasshita.",
        "german": "Nach langen Verhandlungen wurde eine Einigung erzielt."
      },
      {
        "japanese": "悩んだ末に、転職を決めた。",
        "cloze": {
          "start": 3,
          "answer": "末に"
        },
        "romaji": "Nayanda sue ni, tenshoku o kimeta.",
        "german": "Nach langem Grübeln habe ich mich für einen Jobwechsel entschieden."
      }
    ],
    "notes": "Betont den langen, mühsamen Prozess vor dem Ergebnis.",
    "related": [
      "n2-ageku"
    ]
  },
  {
    "id": "n2-ippou-de",
    "pattern": "～一方で",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "andererseits, während, einerseits ... andererseits",
    "explanation": "一方で stellt zwei kontrastierende Aspekte oder gleichzeitig existierende Sachverhalte gegenüber.",
    "formation": "Verb-Grundform / い-Adj + 一方で / Nomen + の一方で / な-Adj + な一方で",
    "examples": [
      {
        "japanese": "便利になった一方で、新しい問題も生まれた。",
        "cloze": {
          "start": 6,
          "answer": "一方で",
          "quiz": {
            "level": "N2",
            "japanese": "便利になった一方で、新しい問題も生まれた。",
            "german": "Während es bequemer wurde, entstanden andererseits auch neue Probleme.",
            "start": 6,
            "answer": "一方で",
            "acceptedAnswers": [
              "一方で"
            ],
            "distractors": [
              {
                "text": "一方を",
                "reason": "を bildet hier keinen Gegensatzanschluss."
              },
              {
                "text": "一方な",
                "reason": "な verbindet hier nicht die beiden Entwicklungen."
              },
              {
                "text": "一方ます",
                "reason": "ます kann nicht an das Nomen 一方 angehängt werden."
              }
            ]
          }
        },
        "romaji": "Benri ni natta ippō de, atarashii mondai mo umareta.",
        "german": "Während es bequemer wurde, entstanden andererseits auch neue Probleme."
      },
      {
        "japanese": "彼は厳しい一方で、優しい面もある。",
        "cloze": {
          "start": 5,
          "answer": "一方で"
        },
        "romaji": "Kare wa kibishii ippō de, yasashii men mo aru.",
        "german": "Er ist einerseits streng, hat aber andererseits auch eine sanfte Seite."
      },
      {
        "japanese": "輸出が伸びている一方で、国内の消費は落ち込んでいる。",
        "romaji": "Yushutsu ga nobite iru ippō de, kokunai no shōhi wa ochikonde iru.",
        "german": "Während die Exporte zulegen, bricht der Inlandskonsum ein."
      },
      {
        "japanese": "都市の人口が増えている一方で、地方の人口は減っている。",
        "romaji": "Toshi no jinkō ga fuete iru ippō de, chihō no jinkō wa hette iru.",
        "german": "Während die Bevölkerung der Städte wächst, nimmt die auf dem Land ab."
      }
    ],
    "notes": "Nicht verwechseln mit 一方だ am Satzende (immer mehr, zunehmend). 反面 stellt zwei gegensätzliche Seiten derselben Sache gegenüber; 一方で kann auch zwei verschiedene Sachverhalte nebeneinanderstellen. Am Satzanfang: その一方で.",
    "related": [
      "n3-hanmen",
      "n2-ippou-da"
    ],
    "legacyIds": [
      "n3-ippou-de"
    ]
  },
  {
    "id": "n2-ippou-da",
    "pattern": "～一方だ",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "immer mehr, zunehmend, fortlaufend",
    "explanation": "一方だ drückt aus, dass eine Tendenz oder Veränderung sich kontinuierlich in eine Richtung fortsetzt, meist in negativem Kontext.",
    "formation": "Verb-Grundform + 一方だ",
    "examples": [
      {
        "japanese": "物価は上がる一方だ。",
        "cloze": {
          "start": 6,
          "answer": "一方だ",
          "quiz": {
            "level": "N2",
            "japanese": "物価は上がる一方だ。",
            "german": "Die Preise steigen immer weiter.",
            "start": 6,
            "answer": "一方だ",
            "acceptedAnswers": [
              "一方だ",
              "ばかりだ"
            ],
            "distractors": [
              {
                "text": "一方を",
                "reason": "Die Aussage bleibt ohne abschließendes Prädikat."
              },
              {
                "text": "一方な",
                "reason": "Die attributive な-Form schließt den Satz nicht ab."
              },
              {
                "text": "一方ます",
                "reason": "ます wird nicht unmittelbar an 一方 angehängt."
              }
            ]
          }
        },
        "romaji": "Bukka wa agaru ippō da.",
        "german": "Die Preise steigen immer weiter."
      },
      {
        "japanese": "地球の環境は悪くなる一方だ。",
        "cloze": {
          "start": 10,
          "answer": "一方だ"
        },
        "romaji": "Chikyū no kankyō wa waruku naru ippō da.",
        "german": "Die Umwelt der Erde wird immer schlechter."
      }
    ],
    "notes": "Oft mit negativer Tendenz verwendet, kann aber auch positiv sein.",
    "related": [
      "n2-ippou-de",
      "n2-bakari-da"
    ]
  },
  {
    "id": "n2-to-tomo-ni",
    "pattern": "～とともに",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "zusammen mit, gleichzeitig mit, sowie",
    "explanation": "とともに hat drei Bedeutungen: 1) zusammen mit (einer Person/Sache), 2) gleichzeitig mit einer Veränderung, 3) sowie, und auch.",
    "formation": "Nomen + とともに / Verb-Grundform + とともに",
    "examples": [
      {
        "japanese": "家族とともに幸せな時間を過ごした。",
        "cloze": {
          "start": 2,
          "answer": "とともに",
          "quiz": {
            "level": "N2",
            "japanese": "家族とともに幸せな時間を過ごした。",
            "german": "Ich verbrachte glückliche Zeit zusammen mit der Familie.",
            "start": 2,
            "answer": "とともに",
            "acceptedAnswers": [
              "とともに",
              "と一緒に"
            ],
            "distractors": [
              {
                "text": "とともを",
                "reason": "を bildet hier keine Begleitangabe."
              },
              {
                "text": "とともの",
                "reason": "Die attributive Form benötigt ein Nomen."
              },
              {
                "text": "とともます",
                "reason": "ます kann nicht an ととも angehängt werden."
              }
            ]
          }
        },
        "romaji": "Kazoku to tomo ni shiawase na jikan o sugoshita.",
        "german": "Ich verbrachte glückliche Zeit zusammen mit der Familie."
      },
      {
        "japanese": "技術の発展とともに、生活も変わった。",
        "cloze": {
          "start": 5,
          "answer": "とともに"
        },
        "romaji": "Gijutsu no hatten to tomo ni, seikatsu mo kawatta.",
        "german": "Mit der Entwicklung der Technologie hat sich auch das Leben verändert."
      }
    ],
    "notes": "Formeller als と一緒に und typisch für Schriftsprache und Reden. In Bedeutung 2 nah an につれて: Mit einer Veränderung geht eine zweite einher. Oft in Kanji geschrieben: と共に.",
    "related": [
      "n2-to-douji-ni"
    ]
  },
  {
    "id": "n2-to-douji-ni",
    "pattern": "～と同時に",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "gleichzeitig mit, zugleich",
    "explanation": "と同時に drückt aus, dass zwei Dinge genau gleichzeitig geschehen, oder dass etwas zwei Eigenschaften gleichzeitig besitzt.",
    "formation": "Verb-Grundform / Verb-た形 / Nomen + と同時に",
    "examples": [
      {
        "japanese": "ベルが鳴ると同時に、生徒たちが教室を飛び出した。",
        "cloze": {
          "start": 5,
          "answer": "と同時に",
          "quiz": {
            "level": "N2",
            "japanese": "ベルが鳴ると同時に、生徒たちが教室を飛び出した。",
            "german": "Gleichzeitig mit dem Klingeln stürmten die Schüler aus dem Klassenzimmer.",
            "start": 5,
            "answer": "と同時に",
            "acceptedAnswers": [
              "と同時に",
              "やいなや"
            ],
            "distractors": [
              {
                "text": "と同時を",
                "reason": "を verbindet hier keine gleichzeitigen Ereignisse."
              },
              {
                "text": "と同時な",
                "reason": "な schließt hier keinen Folgesatz an."
              },
              {
                "text": "と同時ます",
                "reason": "ます kann nicht an 同時 angehängt werden."
              }
            ]
          }
        },
        "romaji": "Beru ga naru to dōji ni, seitotachi ga kyōshitsu o tobidashita.",
        "german": "Gleichzeitig mit dem Klingeln stürmten die Schüler aus dem Klassenzimmer."
      },
      {
        "japanese": "彼は医者であると同時に、作家でもある。",
        "cloze": {
          "start": 7,
          "answer": "と同時に"
        },
        "romaji": "Kare wa isha de aru to dōji ni, sakka de mo aru.",
        "german": "Er ist zugleich Arzt und auch Schriftsteller."
      }
    ],
    "notes": "Bei zeitlicher Gleichzeitigkeit folgt meist eine unmittelbare Handlung oder Reaktion. Für zwei Eigenschaften steht Nomen + である (医者であると同時に), oft mit も im zweiten Teil. Gegenüber とともに betont と同時に den exakten Zeitpunkt.",
    "related": [
      "n2-to-tomo-ni"
    ]
  },
  {
    "id": "n2-wa-mochiron",
    "pattern": "～はもちろん",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "natürlich, ganz zu schweigen von",
    "explanation": "はもちろん hebt hervor, dass etwas selbstverständlich ist, und fügt hinzu, dass darüber hinaus noch weitere Dinge gelten.",
    "formation": "Nomen + はもちろん(、Nomen + も)",
    "examples": [
      {
        "japanese": "日本語はもちろん、英語も話せる。",
        "cloze": {
          "start": 3,
          "answer": "はもちろん",
          "quiz": {
            "level": "N2",
            "japanese": "日本語はもちろん、英語も話せる。",
            "german": "Er kann natürlich Japanisch, aber auch Englisch sprechen.",
            "start": 3,
            "answer": "はもちろん",
            "acceptedAnswers": [
              "はもちろん",
              "はもとより"
            ],
            "distractors": [
              {
                "text": "はもちろんな",
                "reason": "もちろん bildet hier keine attributive な-Verbindung."
              },
              {
                "text": "はもちろんを",
                "reason": "を lässt sich hier nicht an die Hervorhebung anhängen."
              },
              {
                "text": "はもちろんます",
                "reason": "ます kann nicht direkt an もちろん angehängt werden."
              }
            ]
          }
        },
        "romaji": "Nihongo wa mochiron, Eigo mo hanaseru.",
        "german": "Er kann natürlich Japanisch, aber auch Englisch sprechen."
      },
      {
        "japanese": "週末はもちろん、平日も忙しい。",
        "cloze": {
          "start": 2,
          "answer": "はもちろん"
        },
        "romaji": "Shūmatsu wa mochiron, heijitsu mo isogashii.",
        "german": "Am Wochenende natürlich, aber auch unter der Woche bin ich beschäftigt."
      }
    ],
    "notes": "Zuerst wird das Naheliegende genannt, dann das Weitergehende, meist mit も. はもとより bedeutet dasselbe, ist aber formeller und schriftsprachlicher. Nicht verwechseln mit はともかく, das das erste Element gerade beiseite lässt.",
    "related": [
      "n2-wa-motoyori",
      "n3-bakari-ka",
      "n2-wa-tomokaku",
      "n2-wa-iu-made-mo-nai"
    ]
  },
  {
    "id": "n2-wa-motoyori",
    "pattern": "～はもとより",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "ganz zu schweigen von, selbstverständlich ... und darüber hinaus",
    "explanation": "はもとより ist die formellere Version von はもちろん. Betont, dass etwas selbstverständlich ist und noch weitere Dinge hinzukommen.",
    "formation": "Nomen + はもとより",
    "examples": [
      {
        "japanese": "彼は国内はもとより、海外でも有名だ。",
        "cloze": {
          "start": 4,
          "answer": "はもとより",
          "quiz": {
            "level": "N2",
            "japanese": "彼は国内はもとより、海外でも有名だ。",
            "german": "Er ist nicht nur im Inland, sondern auch im Ausland berühmt.",
            "start": 4,
            "answer": "はもとより",
            "acceptedAnswers": [
              "はもとより",
              "はもちろん"
            ],
            "distractors": [
              {
                "text": "はもとよりな",
                "reason": "な verbindet hier nicht die beiden Geltungsbereiche."
              },
              {
                "text": "はもとよりを",
                "reason": "を schließt hier nicht 海外でも an."
              },
              {
                "text": "はもとよります",
                "reason": "ます kann nicht so an もとより angehängt werden."
              }
            ]
          }
        },
        "romaji": "Kare wa kokunai wa motoyori, kaigai de mo yūmei da.",
        "german": "Er ist nicht nur im Inland, sondern auch im Ausland berühmt."
      },
      {
        "japanese": "この病院は設備はもとより、スタッフの質も高い。",
        "cloze": {
          "start": 7,
          "answer": "はもとより"
        },
        "romaji": "Kono byōin wa setsubi wa motoyori, sutaffu no shitsu mo takai.",
        "german": "Dieses Krankenhaus hat nicht nur gute Ausstattung, sondern auch qualifiziertes Personal."
      }
    ],
    "notes": "Formeller als はもちろん. Eher in schriftlicher Sprache.",
    "related": [
      "n2-wa-mochiron"
    ]
  },
  {
    "id": "n2-ijou-wa",
    "pattern": "～以上(は)",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "da nun einmal, solange",
    "explanation": "以上は drückt aus, dass man angesichts einer bestehenden Tatsache konsequent handeln muss. Ähnlich wie からには.",
    "formation": "Verb-Grundform / Verb-た形 + 以上(は) / Nomen / な-Adj + である以上(は)",
    "examples": [
      {
        "japanese": "学生である以上、勉強するべきだ。",
        "romaji": "Gakusei de aru ijō, benkyō suru beki da.",
        "german": "Da man nun einmal Student ist, sollte man lernen."
      },
      {
        "japanese": "引き受けた以上は、責任を持ってやる。",
        "cloze": {
          "start": 5,
          "answer": "以上は",
          "quiz": {
            "level": "N2",
            "japanese": "引き受けた以上は、責任を持ってやる。",
            "german": "Da ich es übernommen habe, mache ich es verantwortungsvoll.",
            "start": 5,
            "answer": "以上は",
            "acceptedAnswers": [
              "以上は",
              "上は",
              "からには"
            ],
            "distractors": [
              {
                "text": "以上を",
                "reason": "を bildet hier keine Verpflichtungsbedingung."
              },
              {
                "text": "以上な",
                "reason": "な schließt hier nicht den Folgesatz an."
              },
              {
                "text": "以上ます",
                "reason": "ます kann nicht an 以上 angehängt werden."
              }
            ]
          }
        },
        "romaji": "Hikiuketa ijō wa, sekinin o motte yaru.",
        "german": "Da ich es übernommen habe, mache ich es verantwortungsvoll."
      },
      {
        "japanese": "約束した以上は、必ず守らなければならない。",
        "romaji": "Yakusoku shita ijō wa, kanarazu mamoranakereba naranai.",
        "german": "Wenn man etwas versprochen hat, muss man es auch halten."
      }
    ],
    "notes": "Der zweite Teil drückt meist Pflicht, Entschluss oder Aufforderung aus (べきだ, なければならない, つもりだ). からには klingt persönlicher und eher gesprochen, 上は steifer und schriftsprachlich. Bei Nomen: である以上.",
    "related": [
      "n3-kara-niwa",
      "n2-ue-wa",
      "n1-temae"
    ],
    "legacyIds": [
      "n3-ijou-wa"
    ]
  },
  {
    "id": "n2-irai",
    "pattern": "～以来",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "seit, seitdem",
    "explanation": "以来 drückt aus, dass seit einem bestimmten Zeitpunkt oder Ereignis ein Zustand andauert. Betont die Dauer seit damals.",
    "formation": "Verb-て形 + 以来 / Nomen + 以来",
    "examples": [
      {
        "japanese": "日本に来て以来、毎日日本語を使っている。",
        "cloze": {
          "start": 5,
          "answer": "以来",
          "quiz": {
            "level": "N2",
            "japanese": "日本に来て以来、毎日日本語を使っている。",
            "german": "Seit ich nach Japan gekommen bin, benutze ich jeden Tag Japanisch.",
            "start": 5,
            "answer": "以来",
            "acceptedAnswers": [
              "以来"
            ],
            "distractors": [
              {
                "text": "以前",
                "reason": "Dies bezeichnet vor dem Kommen statt seitdem."
              },
              {
                "text": "以外",
                "reason": "Dies bedeutet außerhalb beziehungsweise außer, nicht seit."
              },
              {
                "text": "以内",
                "reason": "Dies bezeichnet eine Frist oder Grenze statt den Beginn eines fortdauernden Zustands."
              }
            ]
          }
        },
        "romaji": "Nihon ni kite irai, mainichi Nihongo o tsukatte iru.",
        "german": "Seit ich nach Japan gekommen bin, benutze ich jeden Tag Japanisch."
      },
      {
        "japanese": "卒業以来、彼とは会っていない。",
        "cloze": {
          "start": 2,
          "answer": "以来"
        },
        "romaji": "Sotsugyō irai, kare to wa atte inai.",
        "german": "Seit dem Abschluss habe ich ihn nicht mehr getroffen."
      }
    ],
    "notes": "Der Zustand dauert bis zur Gegenwart an.",
    "related": []
  },
  {
    "id": "n2-tokoro-ni",
    "pattern": "～ところに",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "gerade als, just in dem Moment als",
    "explanation": "ところに beschreibt, dass gerade in einem bestimmten Moment (mitten in einer Handlung oder kurz davor/danach) etwas Unerwartetes passiert.",
    "formation": "Verb-ている / Verb-た / Verb-よう としている + ところに",
    "examples": [
      {
        "japanese": "出かけようとしたところに、友達が来た。",
        "cloze": {
          "start": 8,
          "answer": "ところに",
          "quiz": {
            "level": "N2",
            "japanese": "出かけようとしたところに、友達が来た。",
            "german": "Gerade als ich losgehen wollte, kam ein Freund.",
            "start": 8,
            "answer": "ところに",
            "acceptedAnswers": [
              "ところに",
              "ところへ"
            ],
            "distractors": [
              {
                "text": "ところをに",
                "reason": "Zwei solche Kasuspartikeln können hier nicht kombiniert werden."
              },
              {
                "text": "ところな",
                "reason": "な schließt hier nicht 友達が来た an."
              },
              {
                "text": "ところます",
                "reason": "ます kann nicht an ところ angehängt werden."
              }
            ]
          }
        },
        "romaji": "Dekakeyō to shita tokoro ni, tomodachi ga kita.",
        "german": "Gerade als ich losgehen wollte, kam ein Freund."
      },
      {
        "japanese": "寝ているところに電話がかかってきた。",
        "cloze": {
          "start": 4,
          "answer": "ところに"
        },
        "romaji": "Nete iru tokoro ni denwa ga kakatte kita.",
        "german": "Gerade als ich schlief, kam ein Telefonanruf."
      }
    ],
    "notes": "ところを = jemanden bei etwas ertappen/stören.",
    "related": [
      "n3-ta-tokoro",
      "n2-tokoro-wo-miru-to"
    ]
  },
  {
    "id": "n2-mono-dakara",
    "pattern": "～ものだから / ～もんだから",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "weil, da (als Entschuldigung/Erklärung)",
    "explanation": "ものだから gibt einen Grund an und wird oft als Entschuldigung oder Rechtfertigung verwendet. Der Sprecher erklärt, warum etwas passiert ist.",
    "formation": "Verb/い-Adj + ものだから / な-Adj + な + ものだから / Nomen + な + ものだから",
    "examples": [
      {
        "japanese": "道が混んでいたものだから、遅れてしまいました。",
        "cloze": {
          "start": 7,
          "answer": "ものだから",
          "quiz": {
            "level": "N2",
            "japanese": "道が混んでいたものだから、遅れてしまいました。",
            "german": "Weil die Straße verstopft war, habe ich mich verspätet.",
            "start": 7,
            "answer": "ものだから",
            "acceptedAnswers": [
              "ものだから",
              "ので",
              "から"
            ],
            "distractors": [
              {
                "text": "ものをから",
                "reason": "を und から bilden hier keinen Grundanschluss."
              },
              {
                "text": "ものだます",
                "reason": "ます kann nicht an die Kopula だ angehängt werden."
              },
              {
                "text": "ものなから",
                "reason": "Die nominale Grundverbindung lautet ものだから."
              }
            ]
          }
        },
        "romaji": "Michi ga konde ita mono dakara, okurete shimaimashita.",
        "german": "Weil die Straße verstopft war, habe ich mich verspätet."
      },
      {
        "japanese": "あまりにおいしかったものだから、食べすぎた。",
        "cloze": {
          "start": 10,
          "answer": "ものだから"
        },
        "romaji": "Amari ni oishikatta mono dakara, tabesugita.",
        "german": "Weil es so lecker war, habe ich zu viel gegessen."
      },
      {
        "japanese": "急いでいたものだから、忘れ物をした。",
        "romaji": "Isoide ita mono dakara, wasuremono o shita.",
        "german": "Weil ich es eilig hatte, habe ich etwas vergessen."
      },
      {
        "japanese": "初めてだったもんだから、失敗してしまった。",
        "romaji": "Hajimete datta mon dakara, shippai shite shimatta.",
        "german": "Weil es mein erstes Mal war, habe ich versagt."
      }
    ],
    "notes": "Umgangssprachlich auch もんだから. Rechtfertigender Ton.",
    "related": [
      "n3-mono-no",
      "node",
      "n3-mono-da",
      "n1-koto-tote"
    ],
    "legacyIds": [
      "n3-mono-dakara"
    ]
  },
  {
    "id": "n2-koto-dakara",
    "pattern": "～ことだから",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "weil es (jemand) ist, da es sich um ... handelt",
    "explanation": "ことだから wird verwendet, um basierend auf dem bekannten Charakter einer Person eine Vermutung oder Erwartung auszudrücken.",
    "formation": "Nomen + の + ことだから",
    "examples": [
      {
        "japanese": "真面目な田中さんのことだから、きっと時間通りに来るだろう。",
        "cloze": {
          "start": 9,
          "answer": "ことだから",
          "quiz": {
            "level": "N2",
            "japanese": "真面目な田中さんのことだから、きっと時間通りに来るだろう。",
            "german": "Da es der gewissenhafte Tanaka ist, wird er sicher pünktlich kommen.",
            "start": 9,
            "answer": "ことだから",
            "acceptedAnswers": [
              "ことだから"
            ],
            "distractors": [
              {
                "text": "ことをから",
                "reason": "を bildet hier mit から keinen Grundanschluss."
              },
              {
                "text": "ことだます",
                "reason": "ます kann nicht an だ angehängt werden."
              },
              {
                "text": "ことなから",
                "reason": "Die nominale Grundverbindung lautet ことだから."
              }
            ]
          }
        },
        "romaji": "Majime na Tanaka-san no koto dakara, kitto jikan dōri ni kuru darō.",
        "german": "Da es der gewissenhafte Tanaka ist, wird er sicher pünktlich kommen."
      },
      {
        "japanese": "あの人のことだから、また遅刻するに違いない。",
        "cloze": {
          "start": 4,
          "answer": "ことだから"
        },
        "romaji": "Ano hito no koto dakara, mata chikoku suru ni chigai nai.",
        "german": "Da es diese Person ist, wird sie sicher wieder zu spät kommen."
      }
    ],
    "notes": "Basiert auf dem bekannten Charakter der Person.",
    "related": [
      "n2-koto-dashi"
    ]
  },
  {
    "id": "n2-koto-wa-nai",
    "pattern": "～ことはない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "es besteht keine Notwendigkeit, man braucht nicht",
    "explanation": "ことはない beruhigt den Gesprächspartner: Es gibt keinen Grund zur Sorge oder keine Notwendigkeit, etwas zu tun.",
    "formation": "Verb-Grundform + ことはない",
    "examples": [
      {
        "japanese": "そんなに心配することはないよ。",
        "cloze": {
          "start": 8,
          "answer": "ことはない",
          "quiz": {
            "level": "N2",
            "japanese": "そんなに心配することはないよ。",
            "german": "Du brauchst dir nicht so viele Sorgen zu machen.",
            "start": 8,
            "answer": "ことはない",
            "acceptedAnswers": [
              "ことはない"
            ],
            "distractors": [
              {
                "text": "ことはある",
                "reason": "Dies behauptet ein Vorkommen statt fehlender Notwendigkeit."
              },
              {
                "text": "ことはないます",
                "reason": "ない wird nicht mit angehängtem ます höflich gemacht."
              },
              {
                "text": "ことをない",
                "reason": "ない verlangt hier keine Objektpartikel."
              }
            ]
          }
        },
        "romaji": "Sonna ni shinpai suru koto wa nai yo.",
        "german": "Du brauchst dir nicht so viele Sorgen zu machen."
      },
      {
        "japanese": "急ぐことはない、まだ時間がある。",
        "cloze": {
          "start": 2,
          "answer": "ことはない"
        },
        "romaji": "Isogu koto wa nai, mada jikan ga aru.",
        "german": "Du brauchst dich nicht zu beeilen, wir haben noch Zeit."
      }
    ],
    "notes": "Beruhigende Funktion. Ähnlich wie ～なくてもいい.",
    "related": [
      "n2-hodo-no-koto-dewa-nai"
    ]
  },
  {
    "id": "n2-wake-ga-nai",
    "pattern": "～わけがない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "es gibt keinen Grund / es ist unmöglich, dass",
    "explanation": "わけがない drückt eine starke Verneinung aus: Es ist absolut unmöglich oder es gibt keinen logischen Grund, dass etwas so ist.",
    "formation": "Verb-Grundform / い-Adj + わけがない / な-Adj + な + わけがない",
    "examples": [
      {
        "japanese": "彼がそんなことをするわけがない。",
        "cloze": {
          "start": 10,
          "answer": "わけがない",
          "quiz": {
            "level": "N2",
            "japanese": "彼がそんなことをするわけがない。",
            "german": "Es gibt keinen Grund, dass er so etwas tun würde.",
            "start": 10,
            "answer": "わけがない",
            "acceptedAnswers": [
              "わけがない",
              "はずがない"
            ],
            "distractors": [
              {
                "text": "わけがある",
                "reason": "Dies behauptet einen Grund statt die Möglichkeit zurückzuweisen."
              },
              {
                "text": "わけがないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "わけをない",
                "reason": "Die Verneinung benötigt hier が statt を."
              }
            ]
          }
        },
        "romaji": "Kare ga sonna koto o suru wake ga nai.",
        "german": "Es gibt keinen Grund, dass er so etwas tun würde."
      },
      {
        "japanese": "こんな簡単な問題が分からないわけがない。",
        "cloze": {
          "start": 14,
          "answer": "わけがない"
        },
        "romaji": "Konna kantan na mondai ga wakaranai wake ga nai.",
        "german": "Es ist unmöglich, dass man so eine einfache Frage nicht versteht."
      }
    ],
    "notes": "Umgangssprachlich: わけない. Starke Überzeugung des Sprechers.",
    "related": [
      "n4-wake-ni-ikanai",
      "n3-wake-dewa-nai"
    ]
  },
  {
    "id": "n2-to-iu-wake-dewa-nai",
    "pattern": "～というわけではない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "das bedeutet nicht, dass; es heißt nicht, dass",
    "explanation": "というわけではない verneint eine naheliegende Schlussfolgerung. Man korrigiert ein Missverständnis oder eine voreilige Annahme.",
    "formation": "Satz (plain) + というわけではない",
    "examples": [
      {
        "japanese": "日本に住んでいるからといって、日本語が完璧というわけではない。",
        "cloze": {
          "start": 21,
          "answer": "というわけではない",
          "quiz": {
            "level": "N2",
            "japanese": "日本に住んでいるからといって、日本語が完璧というわけではない。",
            "german": "Nur weil man in Japan lebt, heißt das nicht, dass man perfekt Japanisch kann.",
            "start": 21,
            "answer": "というわけではない",
            "acceptedAnswers": [
              "というわけではない"
            ],
            "distractors": [
              {
                "text": "というわけだ",
                "reason": "Dies bestätigt die Schlussfolgerung statt sie einzuschränken."
              },
              {
                "text": "というわけではないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "というわけをない",
                "reason": "Die nominale Verneinung benötigt ではない."
              }
            ]
          }
        },
        "romaji": "Nihon ni sunde iru kara to itte, Nihongo ga kanpeki to iu wake dewa nai.",
        "german": "Nur weil man in Japan lebt, heißt das nicht, dass man perfekt Japanisch kann."
      },
      {
        "japanese": "反対しているというわけではないが、もう少し考えたい。",
        "cloze": {
          "start": 6,
          "answer": "というわけではない"
        },
        "romaji": "Hantai shite iru to iu wake dewa nai ga, mō sukoshi kangaetai.",
        "german": "Es ist nicht so, dass ich dagegen bin, aber ich möchte noch etwas darüber nachdenken."
      }
    ],
    "notes": "Erweiterte Form von わけではない. Besonders bei Schlussfolgerungen.",
    "related": [
      "n3-wake-dewa-nai"
    ]
  },
  {
    "id": "n2-ni-suginai",
    "pattern": "～に過ぎない / ～にすぎない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "nichts weiter als, nur, lediglich",
    "explanation": "にすぎない minimiert die Bedeutung von etwas. Es drückt aus, dass etwas weniger wichtig oder weniger ist, als man denken könnte.",
    "formation": "Verb-Grundform / Nomen + にすぎない",
    "examples": [
      {
        "japanese": "これは私の個人的な意見にすぎない。",
        "cloze": {
          "start": 11,
          "answer": "にすぎない",
          "quiz": {
            "level": "N2",
            "japanese": "これは私の個人的な意見にすぎない。",
            "german": "Dies ist lediglich meine persönliche Meinung.",
            "start": 11,
            "answer": "にすぎない",
            "acceptedAnswers": [
              "にすぎない"
            ],
            "distractors": [
              {
                "text": "にすぎる",
                "reason": "Dies bildet nicht die einschränkende Bedeutung lediglich."
              },
              {
                "text": "にすぎないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "をすぎない",
                "reason": "Der nominale Bezug benötigt hier に."
              }
            ]
          }
        },
        "romaji": "Kore wa watashi no kojinteki na iken ni suginai.",
        "german": "Dies ist lediglich meine persönliche Meinung."
      },
      {
        "japanese": "まだ始まったにすぎない。",
        "cloze": {
          "start": 6,
          "answer": "にすぎない"
        },
        "romaji": "Mada hajimatta ni suginai.",
        "german": "Es hat gerade erst angefangen, nichts weiter."
      },
      {
        "japanese": "それは噂に過ぎない。",
        "romaji": "Sore wa uwasa ni suginai.",
        "german": "Das ist nichts weiter als ein Gerücht."
      },
      {
        "japanese": "私は学生に過ぎません。",
        "romaji": "Watashi wa gakusei ni sugimasen.",
        "german": "Ich bin nur ein Student."
      }
    ],
    "notes": "Bescheidene oder abschwächende Formulierung.",
    "related": [
      "n2-ni-hoka-naranai",
      "dake",
      "shika-nai",
      "n2-uchi-ni-hairanai"
    ],
    "legacyIds": [
      "n3-ni-suginai"
    ]
  },
  {
    "id": "n2-ni-hoka-naranai",
    "pattern": "～にほかならない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "nichts anderes als, genau das ist",
    "explanation": "にほかならない betont stark, dass etwas genau das ist und nichts anderes. Drückt Überzeugung und Nachdruck aus.",
    "formation": "Nomen + にほかならない / ～からにほかならない",
    "examples": [
      {
        "japanese": "成功したのは、努力の結果にほかならない。",
        "cloze": {
          "start": 12,
          "answer": "にほかならない",
          "quiz": {
            "level": "N2",
            "japanese": "成功したのは、努力の結果にほかならない。",
            "german": "Der Erfolg ist nichts anderes als das Ergebnis harter Arbeit.",
            "start": 12,
            "answer": "にほかならない",
            "acceptedAnswers": [
              "にほかならない"
            ],
            "distractors": [
              {
                "text": "にほかなる",
                "reason": "Dies verneint die Identifizierung statt nichts anderes als auszudrücken."
              },
              {
                "text": "にほかなりますない",
                "reason": "Die höfliche Verneinung wird nicht durch ますない gebildet."
              },
              {
                "text": "をほかならない",
                "reason": "Die feste Identifizierung benötigt に."
              }
            ]
          }
        },
        "romaji": "Seikō shita no wa, doryoku no kekka ni hoka naranai.",
        "german": "Der Erfolg ist nichts anderes als das Ergebnis harter Arbeit."
      },
      {
        "japanese": "それは彼の才能にほかならない。",
        "cloze": {
          "start": 7,
          "answer": "にほかならない"
        },
        "romaji": "Sore wa kare no sainō ni hoka naranai.",
        "german": "Das ist nichts anderes als sein Talent."
      }
    ],
    "notes": "Sehr formal und nachdrücklich.",
    "related": [
      "n2-ni-suginai"
    ]
  },
  {
    "id": "n2-kara-miru-to",
    "pattern": "～からみると",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "vom Standpunkt ... aus betrachtet, aus der Sicht von",
    "explanation": "からみると gibt eine Perspektive an, von der aus man eine Situation betrachtet oder beurteilt. Ähnlich wie からすると.",
    "formation": "Nomen + からみると / からみれば / からみて",
    "examples": [
      {
        "japanese": "専門家からみると、この問題は簡単だ。",
        "cloze": {
          "start": 3,
          "answer": "からみると",
          "quiz": {
            "level": "N2",
            "japanese": "専門家からみると、この問題は簡単だ。",
            "german": "Aus Sicht eines Experten ist dieses Problem einfach.",
            "start": 3,
            "answer": "からみると",
            "acceptedAnswers": [
              "からみると",
              "から見れば",
              "からすると"
            ],
            "distractors": [
              {
                "text": "からみるを",
                "reason": "を bildet hier keine Betrachtungsbedingung."
              },
              {
                "text": "からみるます",
                "reason": "ます wird nicht an 見る angehängt."
              },
              {
                "text": "からみればな",
                "reason": "な kann nicht an diese Bedingungsform angehängt werden."
              }
            ]
          }
        },
        "romaji": "Senmonka kara miru to, kono mondai wa kantan da.",
        "german": "Aus Sicht eines Experten ist dieses Problem einfach."
      },
      {
        "japanese": "結果からみて、この方法は効果的だった。",
        "romaji": "Kekka kara mite, kono hōhō wa kōkateki datta.",
        "german": "Vom Ergebnis her betrachtet war diese Methode effektiv."
      }
    ],
    "notes": "Die Perspektive kann eine Person (専門家) oder ein Anhaltspunkt sein (結果, 様子). からみて leitet oft ein Urteil oder eine Vermutung ein. Oft auch から見ると geschrieben; dieselbe Form kann zudem wörtlich gemeint sein (窓から見ると: vom Fenster aus gesehen).",
    "related": [
      "n1-kara-suru-to",
      "n2-kara-iu-to"
    ]
  },
  {
    "id": "n2-ni-shite-mo",
    "pattern": "～にしても",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "selbst wenn, auch wenn, selbst für",
    "explanation": "にしても räumt eine Möglichkeit ein, sagt aber, dass sich am Ergebnis trotzdem nichts ändert, oder drückt aus, dass etwas überraschend ist.",
    "formation": "Verb / い-Adj (Grundform) / Nomen + にしても",
    "examples": [
      {
        "japanese": "忙しいにしても、食事はきちんと取るべきだ。",
        "cloze": {
          "start": 3,
          "answer": "にしても",
          "quiz": {
            "level": "N2",
            "japanese": "忙しいにしても、食事はきちんと取るべきだ。",
            "german": "Selbst wenn man beschäftigt ist, sollte man ordentlich essen.",
            "start": 3,
            "answer": "にしても",
            "acceptedAnswers": [
              "にしても",
              "としても"
            ],
            "distractors": [
              {
                "text": "にしてを",
                "reason": "を bildet hier keine konzessive Verbindung."
              },
              {
                "text": "にするも",
                "reason": "Die Verbindung benötigt die て-Form vor も."
              },
              {
                "text": "にしますも",
                "reason": "Die Höflichkeitsform wird hier nicht mit も verbunden."
              }
            ]
          }
        },
        "romaji": "Isogashii ni shite mo, shokuji wa kichinto toru beki da.",
        "german": "Selbst wenn man beschäftigt ist, sollte man ordentlich essen."
      },
      {
        "japanese": "冗談にしても、ひどすぎる。",
        "cloze": {
          "start": 2,
          "answer": "にしても"
        },
        "romaji": "Jōdan ni shite mo, hidosugiru.",
        "german": "Selbst als Witz ist das zu schlimm."
      }
    ],
    "notes": "Nicht verwechseln mit にしては (für …, gemessen an der Erwartung). としても ist stärker hypothetisch, にしても räumt oft eine Tatsache ein. Verdoppelt: AにしてもBにしても (ob A oder B). Feste Wendung: それにしても (trotzdem, aber wirklich).",
    "related": [
      "n3-to-shitemo",
      "n3-ni-shite-wa"
    ]
  },
  {
    "id": "n2-amari",
    "pattern": "～あまり",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "aufgrund von zu viel, vor lauter",
    "explanation": "あまり drückt aus, dass ein Gefühl oder Zustand so extrem ist, dass es zu einem (oft ungewöhnlichen) Ergebnis führt.",
    "formation": "Verb-Grundform / Verb-た形 + あまり / Nomen + の + あまり",
    "examples": [
      {
        "japanese": "嬉しさのあまり、泣いてしまった。",
        "cloze": {
          "start": 4,
          "answer": "あまり",
          "quiz": {
            "level": "N2",
            "japanese": "嬉しさのあまり、泣いてしまった。",
            "german": "Vor lauter Freude habe ich geweint.",
            "start": 4,
            "answer": "あまり",
            "acceptedAnswers": [
              "あまり"
            ],
            "distractors": [
              {
                "text": "あまりを",
                "reason": "を schließt hier keinen Ursache-Folgesatz an."
              },
              {
                "text": "あまりな",
                "reason": "な verbindet hier nicht mit 泣いてしまった."
              },
              {
                "text": "あまります",
                "reason": "ます kann nicht an das Nomen あまり angehängt werden."
              }
            ]
          }
        },
        "romaji": "Ureshisa no amari, naite shimatta.",
        "german": "Vor lauter Freude habe ich geweint."
      },
      {
        "japanese": "考えすぎたあまり、眠れなくなった。",
        "cloze": {
          "start": 5,
          "answer": "あまり"
        },
        "romaji": "Kangaesugita amari, nemurenaku natta.",
        "german": "Weil ich zu viel nachgedacht habe, konnte ich nicht schlafen."
      }
    ],
    "notes": "Oft mit Emotionen oder intensiven Zuständen.",
    "related": []
  },
  {
    "id": "n2-dake-ni",
    "pattern": "～だけに",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "gerade weil, wie man es erwarten würde",
    "explanation": "だけに drückt aus, dass ein Ergebnis genau dem entspricht, was man angesichts der Umstände erwarten würde. 'Gerade weil' die Bedingung so ist.",
    "formation": "Verb/い-Adj/な-Adj/Nomen + だけに",
    "examples": [
      {
        "japanese": "さすが有名なレストランだけに、料理がおいしい。",
        "cloze": {
          "start": 11,
          "answer": "だけに",
          "quiz": {
            "level": "N2",
            "japanese": "さすが有名なレストランだけに、料理がおいしい。",
            "german": "Wie man es von einem berühmten Restaurant erwarten würde, ist das Essen lecker.",
            "start": 11,
            "answer": "だけに",
            "acceptedAnswers": [
              "だけに",
              "だけあって"
            ],
            "distractors": [
              {
                "text": "だけをに",
                "reason": "を und に bilden hier keinen gemeinsamen Anschluss."
              },
              {
                "text": "だけな",
                "reason": "な schließt hier nicht den begründenden Folgesatz an."
              },
              {
                "text": "だけます",
                "reason": "ます kann nicht an だけ angehängt werden."
              }
            ]
          }
        },
        "romaji": "Sasuga yūmei na resutoran dake ni, ryōri ga oishii.",
        "german": "Wie man es von einem berühmten Restaurant erwarten würde, ist das Essen lecker."
      },
      {
        "japanese": "期待が大きかっただけに、失望も大きかった。",
        "cloze": {
          "start": 8,
          "answer": "だけに"
        },
        "romaji": "Kitai ga ōkikatta dake ni, shitsubō mo ōkikatta.",
        "german": "Gerade weil die Erwartungen groß waren, war die Enttäuschung auch groß."
      }
    ],
    "notes": "Anders als だけあって kann だけに auch negative Folgen ausdrücken (期待が大きかっただけに, 失望も…); だけあって ist fast immer anerkennend. Häufig mit さすが davor oder なおさら bzw. 余計に im zweiten Teil.",
    "related": [
      "n2-dake-atte"
    ]
  },
  {
    "id": "n2-dake-atte",
    "pattern": "～だけあって",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "wie man es erwarten würde, erwartungsgemäß",
    "explanation": "だけあって drückt Anerkennung aus: Das Ergebnis entspricht dem, was man aufgrund einer bekannten Eigenschaft erwartet. Positiver Ton.",
    "formation": "Verb/い-Adj/な-Adj/Nomen + だけあって",
    "examples": [
      {
        "japanese": "10年も日本に住んでいただけあって、日本語がペラペラだ。",
        "cloze": {
          "start": 12,
          "answer": "だけあって",
          "quiz": {
            "level": "N2",
            "japanese": "10年も日本に住んでいただけあって、日本語がペラペラだ。",
            "german": "Wie man es erwarten würde, nachdem er 10 Jahre in Japan gelebt hat, spricht er fließend Japanisch.",
            "start": 12,
            "answer": "だけあって",
            "acceptedAnswers": [
              "だけあって",
              "だけに"
            ],
            "distractors": [
              {
                "text": "だけある",
                "reason": "Die Wörterbuchform verbindet hier nicht den Folgesatz."
              },
              {
                "text": "だけあった",
                "reason": "Die attributive Vergangenheitsform verbindet hier nicht den Folgesatz."
              },
              {
                "text": "だけあります",
                "reason": "Die finite Form beendet den Satz statt die Begründung anzuschließen."
              }
            ]
          }
        },
        "romaji": "Jūnen mo Nihon ni sunde ita dake atte, Nihongo ga perapera da.",
        "german": "Wie man es erwarten würde, nachdem er 10 Jahre in Japan gelebt hat, spricht er fließend Japanisch."
      },
      {
        "japanese": "プロだけあって、さすがに上手だ。",
        "cloze": {
          "start": 2,
          "answer": "だけあって"
        },
        "romaji": "Puro dake atte, sasuga ni jōzu da.",
        "german": "Wie man es von einem Profi erwartet, ist er erwartungsgemäß gut."
      },
      {
        "japanese": "彼はプロだけあって、仕事が速い。",
        "romaji": "Kare wa puro dake atte, shigoto ga hayai.",
        "german": "Wie man es von einem Profi erwarten würde, arbeitet er schnell."
      },
      {
        "japanese": "高いだけあって、品質は良い。",
        "romaji": "Takai dake atte, hinshitsu wa yoi.",
        "german": "Es ist teuer, aber entsprechend gut ist die Qualität."
      }
    ],
    "notes": "Immer positiv/anerkennend. Ähnlich wie だけに, aber stärker anerkennend.",
    "related": [
      "n2-dake-ni",
      "kara-because"
    ],
    "legacyIds": [
      "n1-dakeatte"
    ]
  },
  {
    "id": "n2-ni-kakete-wa",
    "pattern": "～にかけては",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "wenn es um ... geht, was ... angeht",
    "explanation": "にかけては hebt hervor, dass jemand in einem bestimmten Bereich besonders gut oder herausragend ist.",
    "formation": "Nomen + にかけては",
    "examples": [
      {
        "japanese": "料理にかけては、彼の右に出る者はいない。",
        "cloze": {
          "start": 2,
          "answer": "にかけては",
          "quiz": {
            "level": "N2",
            "japanese": "料理にかけては、彼の右に出る者はいない。",
            "german": "Was das Kochen angeht, gibt es niemanden, der ihn übertrifft.",
            "start": 2,
            "answer": "にかけては",
            "acceptedAnswers": [
              "にかけては"
            ],
            "distractors": [
              {
                "text": "をかけては",
                "reason": "Dies macht Kochen zum Objekt von かける statt zum Kompetenzgebiet."
              },
              {
                "text": "にかけるは",
                "reason": "は kann hier nicht an die Wörterbuchform anschließen."
              },
              {
                "text": "にかけますは",
                "reason": "は kann hier nicht an die Höflichkeitsform anschließen."
              }
            ]
          }
        },
        "romaji": "Ryōri ni kakete wa, kare no migi ni deru mono wa inai.",
        "german": "Was das Kochen angeht, gibt es niemanden, der ihn übertrifft."
      },
      {
        "japanese": "スピードにかけては、彼女がチーム一だ。",
        "cloze": {
          "start": 4,
          "answer": "にかけては"
        },
        "romaji": "Supīdo ni kakete wa, kanojo ga chīmu ichi da.",
        "german": "Was Geschwindigkeit angeht, ist sie die Beste im Team."
      }
    ],
    "notes": "Immer positiv, hebt eine Stärke hervor.",
    "related": []
  },
  {
    "id": "n2-koto-ka",
    "pattern": "～ことか",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "wie sehr doch! (Ausruf)",
    "explanation": "ことか drückt starke Emotion aus - Bewunderung, Überraschung oder Sehnsucht. Rhetorischer Ausruf.",
    "formation": "どんなに / どれほど / 何度 + Verb/Adj + ことか",
    "examples": [
      {
        "japanese": "どんなに嬉しかったことか。",
        "cloze": {
          "start": 9,
          "answer": "ことか",
          "quiz": {
            "level": "N2",
            "japanese": "どんなに嬉しかったことか。",
            "german": "Wie glücklich ich doch war!",
            "start": 9,
            "answer": "ことか",
            "acceptedAnswers": [
              "ことか"
            ],
            "distractors": [
              {
                "text": "ことを",
                "reason": "Die Objektpartikel schließt diesen Ausruf nicht ab."
              },
              {
                "text": "ことな",
                "reason": "な bildet hier keinen abschließenden Ausruf."
              },
              {
                "text": "ことます",
                "reason": "ます kann nicht direkt an こと angehängt werden."
              }
            ]
          }
        },
        "romaji": "Donna ni ureshikatta koto ka.",
        "german": "Wie glücklich ich doch war!"
      },
      {
        "japanese": "何度やめようと思ったことか。",
        "cloze": {
          "start": 10,
          "answer": "ことか"
        },
        "romaji": "Nando yameyō to omotta koto ka.",
        "german": "Wie oft ich daran gedacht habe, aufzuhören!"
      }
    ],
    "notes": "Oft mit どんなに, どれほど, 何度 kombiniert.",
    "related": [
      "n2-mono-ka",
      "n2-koto-ni-wa"
    ]
  },
  {
    "id": "n2-mono-ka",
    "pattern": "～ものか / ～もんか",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "auf keinen Fall!, niemals!",
    "explanation": "ものか drückt eine starke Verneinung oder Entschlossenheit aus. Der Sprecher weigert sich entschieden.",
    "formation": "Verb-Grundform / い-Adj + ものか / もんか (umgangssprachlich)",
    "examples": [
      {
        "japanese": "あんな店に二度と行くものか。",
        "cloze": {
          "start": 10,
          "answer": "ものか",
          "quiz": {
            "level": "N2",
            "japanese": "あんな店に二度と行くものか。",
            "german": "In so ein Geschäft gehe ich nie wieder!",
            "start": 10,
            "answer": "ものか",
            "acceptedAnswers": [
              "ものか",
              "もんか"
            ],
            "distractors": [
              {
                "text": "ものだ",
                "reason": "Dies formuliert eine typische Eigenschaft statt die entschiedene Ablehnung."
              },
              {
                "text": "ものをます",
                "reason": "ます kann nicht an diese Partikelverbindung angehängt werden."
              },
              {
                "text": "ものなか",
                "reason": "Die rhetorische Frage verwendet ものか ohne な."
              }
            ]
          }
        },
        "romaji": "Anna mise ni nido to iku mono ka.",
        "german": "In so ein Geschäft gehe ich nie wieder!"
      },
      {
        "japanese": "負けるもんか！",
        "romaji": "Makeru mon ka!",
        "german": "Ich werde auf keinen Fall verlieren!"
      },
      {
        "japanese": "あんな所に二度と行くものか。",
        "romaji": "Anna tokoro ni nido to iku mono ka.",
        "german": "An so einen Ort gehe ich nie wieder!"
      }
    ],
    "notes": "Umgangssprachlich: もんか. Starke emotionale Ablehnung.",
    "related": [
      "n2-koto-ka"
    ],
    "legacyIds": [
      "n3-mono-ka"
    ]
  },
  {
    "id": "n2-ka-to-omottara",
    "pattern": "～かと思ったら",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "gerade als ich dachte, kaum dass",
    "explanation": "かと思ったら drückt aus, dass sich eine Situation überraschend schnell ändert. Kaum glaubte man A, passierte schon B.",
    "formation": "Verb-た形 + かと思ったら / かと思うと",
    "examples": [
      {
        "japanese": "泣いていたかと思ったら、もう笑っている。",
        "cloze": {
          "start": 5,
          "answer": "かと思ったら",
          "quiz": {
            "level": "N2",
            "japanese": "泣いていたかと思ったら、もう笑っている。",
            "german": "Gerade noch weinte er, und schon lacht er wieder.",
            "start": 5,
            "answer": "かと思ったら",
            "acceptedAnswers": [
              "かと思ったら"
            ],
            "distractors": [
              {
                "text": "かを思ったら",
                "reason": "Der Gedankeninhalt benötigt と."
              },
              {
                "text": "かと思うたら",
                "reason": "Die Vergangenheitsbedingung von 思う lautet 思ったら."
              },
              {
                "text": "かと思いますたら",
                "reason": "Die Bedingung wird nicht mit ますたら gebildet."
              }
            ]
          }
        },
        "romaji": "Naite ita ka to omottara, mō waratte iru.",
        "german": "Gerade noch weinte er, und schon lacht er wieder."
      },
      {
        "japanese": "晴れたかと思ったら、また雨が降り出した。",
        "cloze": {
          "start": 3,
          "answer": "かと思ったら"
        },
        "romaji": "Hareta ka to omottara, mata ame ga furidashita.",
        "german": "Gerade als ich dachte, es ist sonnig, fing es wieder an zu regnen."
      }
    ],
    "notes": "Betont den schnellen, überraschenden Wechsel.",
    "related": [
      "n3-totan"
    ]
  },
  {
    "id": "n2-ka-no-you-ni",
    "pattern": "～かのように",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "als ob, als wenn",
    "explanation": "かのように beschreibt etwas, das nicht der Realität entspricht, aber so aussieht oder sich so anfühlt. Vergleich mit einer hypothetischen Situation.",
    "formation": "Verb/い-Adj/な-Adj + である + かのように / Nomen + である + かのように",
    "examples": [
      {
        "japanese": "彼は何も知らないかのように振る舞った。",
        "cloze": {
          "start": 8,
          "answer": "かのように",
          "quiz": {
            "level": "N2",
            "japanese": "彼は何も知らないかのように振る舞った。",
            "german": "Er benahm sich, als ob er nichts wüsste.",
            "start": 8,
            "answer": "かのように",
            "acceptedAnswers": [
              "かのように"
            ],
            "distractors": [
              {
                "text": "かのようを",
                "reason": "を bildet hier keine adverbiale Vergleichsangabe."
              },
              {
                "text": "かのような",
                "reason": "Die attributive Form verlangt ein Nomen statt 振る舞った."
              },
              {
                "text": "かのようます",
                "reason": "ます kann nicht direkt an よう angehängt werden."
              }
            ]
          }
        },
        "romaji": "Kare wa nani mo shiranai ka no yō ni furumatta.",
        "german": "Er benahm sich, als ob er nichts wüsste."
      },
      {
        "japanese": "まるで夢であるかのような出来事だった。",
        "romaji": "Marude yume de aru ka no yō na dekigoto datta.",
        "german": "Es war ein Ereignis, als ob es ein Traum wäre."
      }
    ],
    "notes": "Oft mit まるで kombiniert. Literarisch/formell.",
    "related": [
      "n2-mo-douzen"
    ]
  },
  {
    "id": "n2-wo-keiki-ni",
    "pattern": "～を契機に",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "zum Anlass nehmend, als Wendepunkt",
    "explanation": "を契機に beschreibt ein Ereignis, das als Wendepunkt oder Auslöser für eine wichtige Veränderung diente. Formeller als をきっかけに.",
    "formation": "Nomen + を契機に(して) / を契機として",
    "examples": [
      {
        "japanese": "震災を契機に、防災意識が高まった。",
        "cloze": {
          "start": 2,
          "answer": "を契機に",
          "quiz": {
            "level": "N2",
            "japanese": "震災を契機に、防災意識が高まった。",
            "german": "Das Erdbeben war der Anlass dafür, dass das Katastrophenbewusstsein zunahm.",
            "start": 2,
            "answer": "を契機に",
            "acceptedAnswers": [
              "を契機に",
              "をきっかけに"
            ],
            "distractors": [
              {
                "text": "を契機を",
                "reason": "Die Anlassverbindung endet mit に."
              },
              {
                "text": "に契機に",
                "reason": "Der Ausgangspunkt benötigt hier を."
              },
              {
                "text": "を契機な",
                "reason": "契機 bildet hier keine な-Verbindung."
              }
            ]
          }
        },
        "romaji": "Shinsai o keiki ni, bōsai ishiki ga takamatta.",
        "german": "Das Erdbeben war der Anlass dafür, dass das Katastrophenbewusstsein zunahm."
      },
      {
        "japanese": "結婚を契機に、生活を見直した。",
        "cloze": {
          "start": 2,
          "answer": "を契機に"
        },
        "romaji": "Kekkon o keiki ni, seikatsu o minaoshita.",
        "german": "Die Heirat nahm er zum Anlass, sein Leben zu überdenken."
      }
    ],
    "notes": "Formeller als をきっかけに. Oft bei gesellschaftlichen Veränderungen.",
    "related": [
      "n3-o-kikkake-ni"
    ]
  },
  {
    "id": "n2-ni-todomarazu",
    "pattern": "～にとどまらず",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "nicht beschränkt auf, über ... hinausgehend",
    "explanation": "にとどまらず drückt aus, dass etwas nicht bei einem Punkt stehen bleibt, sondern sich darüber hinaus ausbreitet.",
    "formation": "Nomen + にとどまらず",
    "examples": [
      {
        "japanese": "この問題は一国にとどまらず、世界全体に影響を与えている。",
        "cloze": {
          "start": 7,
          "answer": "にとどまらず",
          "quiz": {
            "level": "N2",
            "japanese": "この問題は一国にとどまらず、世界全体に影響を与えている。",
            "german": "Dieses Problem ist nicht auf ein Land beschränkt, sondern beeinflusst die ganze Welt.",
            "start": 7,
            "answer": "にとどまらず",
            "acceptedAnswers": [
              "にとどまらず",
              "に限らず"
            ],
            "distractors": [
              {
                "text": "にとどまる",
                "reason": "Dies behauptet eine Beschränkung statt deren Überschreitung."
              },
              {
                "text": "にとどまった",
                "reason": "Dies behauptet eine vergangene Beschränkung."
              },
              {
                "text": "をとどまらず",
                "reason": "Der Bereich benötigt bei とどまる に."
              }
            ]
          }
        },
        "romaji": "Kono mondai wa ikkoku ni todomarazu, sekai zentai ni eikyō o ataete iru.",
        "german": "Dieses Problem ist nicht auf ein Land beschränkt, sondern beeinflusst die ganze Welt."
      },
      {
        "japanese": "彼の活躍は国内にとどまらず、海外にも広がっている。",
        "cloze": {
          "start": 7,
          "answer": "にとどまらず"
        },
        "romaji": "Kare no katsuyaku wa kokunai ni todomarazu, kaigai ni mo hirogatte iru.",
        "german": "Seine Aktivitäten gehen über das Inland hinaus und erstrecken sich auch ins Ausland."
      }
    ],
    "notes": "Formell. Ähnlich wie に限らず, aber betont Ausbreitung.",
    "related": [
      "n2-ni-kagirazu"
    ]
  },
  {
    "id": "n2-kagiri-dewa",
    "pattern": "～限りでは",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "soweit (ich weiß/sehen kann)",
    "explanation": "限りでは schränkt eine Aussage auf den eigenen Wissens- oder Wahrnehmungsbereich ein.",
    "formation": "Verb-Grundform / Verb-た形 + 限りでは",
    "examples": [
      {
        "japanese": "私が知っている限りでは、彼は独身だ。",
        "cloze": {
          "start": 7,
          "answer": "限りでは",
          "quiz": {
            "level": "N2",
            "japanese": "私が知っている限りでは、彼は独身だ。",
            "german": "Soweit ich weiß, ist er unverheiratet.",
            "start": 7,
            "answer": "限りでは",
            "acceptedAnswers": [
              "限りでは",
              "限り"
            ],
            "distractors": [
              {
                "text": "限りを",
                "reason": "を bildet hier keine Einschränkung des Wissensbereichs."
              },
              {
                "text": "限りな",
                "reason": "な schließt hier keinen Folgesatz an."
              },
              {
                "text": "限ります",
                "reason": "ます kann hier nicht an das Nomen 限り angehängt werden."
              }
            ]
          }
        },
        "romaji": "Watashi ga shitte iru kagiri dewa, kare wa dokushin da.",
        "german": "Soweit ich weiß, ist er unverheiratet."
      },
      {
        "japanese": "調べた限りでは、問題はなさそうだ。",
        "cloze": {
          "start": 3,
          "answer": "限りでは"
        },
        "romaji": "Shirabeta kagiri dewa, mondai wa nasasō da.",
        "german": "Soweit ich nachgeforscht habe, scheint es kein Problem zu geben."
      }
    ],
    "notes": "Schränkt die Aussage auf eigenes Wissen ein.",
    "related": [
      "n3-kagiri"
    ]
  },
  {
    "id": "n2-to-shitara",
    "pattern": "～としたら",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "angenommen dass, wenn",
    "explanation": "としたら stellt eine hypothetische Annahme auf und fragt, was in diesem Fall passieren würde oder gelten würde.",
    "formation": "Verb/い-Adj/な-Adj/Nomen + だ + としたら / とすれば / とすると",
    "examples": [
      {
        "japanese": "もし宝くじが当たったとしたら、何に使う？",
        "cloze": {
          "start": 10,
          "answer": "としたら",
          "quiz": {
            "level": "N2",
            "japanese": "もし宝くじが当たったとしたら、何に使う？",
            "german": "Angenommen du würdest im Lotto gewinnen, wofür würdest du es ausgeben?",
            "start": 10,
            "answer": "としたら",
            "acceptedAnswers": [
              "としたら",
              "とすれば",
              "とすると"
            ],
            "distractors": [
              {
                "text": "をしたら",
                "reason": "Die angenommene Aussage benötigt と."
              },
              {
                "text": "とするたら",
                "reason": "Die Bedingungsform von する lautet したら."
              },
              {
                "text": "としますたら",
                "reason": "Die Bedingung wird nicht mit ますたら gebildet."
              }
            ]
          }
        },
        "romaji": "Moshi takarakuji ga atatta to shitara, nani ni tsukau?",
        "german": "Angenommen du würdest im Lotto gewinnen, wofür würdest du es ausgeben?"
      },
      {
        "japanese": "彼の言うことが本当だとしたら、大変なことだ。",
        "cloze": {
          "start": 10,
          "answer": "としたら"
        },
        "romaji": "Kare no iu koto ga hontō da to shitara, taihen na koto da.",
        "german": "Wenn das, was er sagt, wahr wäre, wäre es eine ernste Sache."
      }
    ],
    "notes": "としたら/とすれば/とすると sind weitgehend austauschbar.",
    "related": [
      "n3-to-shitemo",
      "n3-to-suru-to"
    ]
  },
  {
    "id": "n2-te-kara-to-iu-mono",
    "pattern": "～てからというもの",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "seit (mit Betonung der Veränderung)",
    "explanation": "てからというもの betont, dass seit einem bestimmten Ereignis eine merkliche, anhaltende Veränderung eingetreten ist.",
    "formation": "Verb-て形 + からというもの",
    "examples": [
      {
        "japanese": "子供が生まれてからというもの、毎日が忙しい。",
        "cloze": {
          "start": 6,
          "answer": "てからというもの",
          "quiz": {
            "level": "N2",
            "japanese": "子供が生まれてからというもの、毎日が忙しい。",
            "german": "Seit das Kind geboren wurde, ist jeder Tag hektisch.",
            "start": 6,
            "answer": "てからというもの",
            "acceptedAnswers": [
              "てからというもの",
              "て以来"
            ],
            "distractors": [
              {
                "text": "てからをいうもの",
                "reason": "Die feste Wendung verbindet den Ausdruck mit と."
              },
              {
                "text": "てからというものます",
                "reason": "ます kann nicht direkt an もの angehängt werden."
              },
              {
                "text": "てからというものな",
                "reason": "な schließt hier keinen Folgesatz an."
              }
            ]
          }
        },
        "romaji": "Kodomo ga umarete kara to iu mono, mainichi ga isogashii.",
        "german": "Seit das Kind geboren wurde, ist jeder Tag hektisch."
      },
      {
        "japanese": "日本に来てからというもの、和食ばかり食べている。",
        "cloze": {
          "start": 4,
          "answer": "てからというもの"
        },
        "romaji": "Nihon ni kite kara to iu mono, washoku bakari tabete iru.",
        "german": "Seit ich nach Japan gekommen bin, esse ich nur japanisches Essen."
      }
    ],
    "notes": "Stärker und emotionaler als ～て以来.",
    "related": [
      "n2-irai"
    ]
  },
  {
    "id": "n2-te-hajimete",
    "pattern": "～て初めて / ～てはじめて",
    "level": "N3",
    "category": "Satzstrukturen",
    "meaning": "erst nachdem, zum ersten Mal durch",
    "explanation": "てはじめて drückt aus, dass man erst durch eine Erfahrung etwas zum ersten Mal erkennt oder versteht.",
    "formation": "Verb-て形 + はじめて",
    "examples": [
      {
        "japanese": "病気になってはじめて、健康のありがたさが分かった。",
        "cloze": {
          "start": 5,
          "answer": "てはじめて",
          "quiz": {
            "level": "N3",
            "japanese": "病気になってはじめて、健康のありがたさが分かった。",
            "german": "Erst als ich krank wurde, verstand ich den Wert der Gesundheit.",
            "start": 5,
            "answer": "てはじめて",
            "acceptedAnswers": [
              "てはじめて"
            ],
            "distractors": [
              {
                "text": "たはじめて",
                "reason": "Die Verbindung zum ersten Erkenntnismoment benötigt die て-Form."
              },
              {
                "text": "てはじめた",
                "reason": "Die Vergangenheitsform verbindet hier nicht mit 健康のありがたさが分かった."
              },
              {
                "text": "てはじめます",
                "reason": "Die finite Höflichkeitsform beendet den Satz."
              }
            ]
          }
        },
        "romaji": "Byōki ni natte hajimete, kenkō no arigatasa ga wakatta.",
        "german": "Erst als ich krank wurde, verstand ich den Wert der Gesundheit."
      },
      {
        "japanese": "日本に来てはじめて、本物の寿司を食べた。",
        "cloze": {
          "start": 4,
          "answer": "てはじめて"
        },
        "romaji": "Nihon ni kite hajimete, honmono no sushi o tabeta.",
        "german": "Erst als ich nach Japan kam, aß ich echtes Sushi."
      },
      {
        "japanese": "親になってはじめて、親の苦労が分かった。",
        "romaji": "Oya ni natte hajimete, oya no kurō ga wakatta.",
        "german": "Erst als ich selbst Kinder hatte, verstand ich, was meine Eltern alles auf sich genommen hatten."
      },
      {
        "japanese": "失って初めて大切さに気づいた。",
        "romaji": "Ushinatte hajimete taisetsusa ni kizuita.",
        "german": "Erst als ich es verlor, erkannte ich seinen Wert."
      }
    ],
    "notes": "Im zweiten Teil steht meist eine Erkenntnis (分かった, 気づいた) oder eine neue Erfahrung, keine Absicht oder Aufforderung. てこそ ist verwandt, betont aber, dass etwas erst dadurch seinen wahren Wert bekommt.",
    "related": [
      "n3-te-koso"
    ],
    "legacyIds": [
      "n3-te-hajimete"
    ]
  },
  {
    "id": "n2-to-itte-mo",
    "pattern": "～といっても",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "auch wenn man sagt, obwohl (Einschränkung)",
    "explanation": "といっても schränkt eine vorherige Aussage ein: Was man gesagt hat, ist zwar wahr, aber es ist nicht so extrem wie man denken könnte.",
    "formation": "Satz (plain) + といっても",
    "examples": [
      {
        "japanese": "日本語ができるといっても、挨拶程度です。",
        "cloze": {
          "start": 7,
          "answer": "といっても",
          "quiz": {
            "level": "N2",
            "japanese": "日本語ができるといっても、挨拶程度です。",
            "german": "Auch wenn ich sage, dass ich Japanisch kann, ist es nur auf Begrüßungsniveau.",
            "start": 7,
            "answer": "といっても",
            "acceptedAnswers": [
              "といっても"
            ],
            "distractors": [
              {
                "text": "をいっても",
                "reason": "Der zitierte Inhalt benötigt と."
              },
              {
                "text": "というも",
                "reason": "Die konzessive Verbindung benötigt 言っても."
              },
              {
                "text": "といいますも",
                "reason": "も wird hier nicht an die Höflichkeitsform angehängt."
              }
            ]
          }
        },
        "romaji": "Nihongo ga dekiru to itte mo, aisatsu teido desu.",
        "german": "Auch wenn ich sage, dass ich Japanisch kann, ist es nur auf Begrüßungsniveau."
      },
      {
        "japanese": "広いといっても、6畳しかない。",
        "cloze": {
          "start": 2,
          "answer": "といっても"
        },
        "romaji": "Hiroi to itte mo, rokujō shika nai.",
        "german": "Auch wenn man sagt, es sei groß, hat es nur 6 Tatami-Matten."
      }
    ],
    "notes": "Korrigiert mögliche Übertreibung der vorherigen Aussage.",
    "related": [
      "n2-to-wa-ie",
      "n3-to-ieba"
    ]
  },
  {
    "id": "n2-to-wa-ie",
    "pattern": "～とはいえ",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "obwohl, auch wenn es so ist, dass",
    "explanation": "とはいえ räumt eine Tatsache ein, fügt aber eine kontrastierende oder einschränkende Information hinzu. Formeller als けど.",
    "formation": "Satz (plain) + とはいえ / Nomen + とはいえ",
    "examples": [
      {
        "japanese": "春とはいえ、まだ寒い日がある。",
        "cloze": {
          "start": 1,
          "answer": "とはいえ",
          "quiz": {
            "level": "N2",
            "japanese": "春とはいえ、まだ寒い日がある。",
            "german": "Obwohl es Frühling ist, gibt es noch kalte Tage.",
            "start": 1,
            "answer": "とはいえ",
            "acceptedAnswers": [
              "とはいえ",
              "だけれども"
            ],
            "distractors": [
              {
                "text": "をはいえ",
                "reason": "Die zitierende Verbindung benötigt と."
              },
              {
                "text": "とはいいます",
                "reason": "Die finite Höflichkeitsform bildet hier keinen konzessiven Anschluss."
              },
              {
                "text": "とはいえな",
                "reason": "な kann nicht an diese Verbindung angehängt werden."
              }
            ]
          }
        },
        "romaji": "Haru to wa ie, mada samui hi ga aru.",
        "german": "Obwohl es Frühling ist, gibt es noch kalte Tage."
      },
      {
        "japanese": "合格したとはいえ、油断はできない。",
        "cloze": {
          "start": 4,
          "answer": "とはいえ"
        },
        "romaji": "Gōkaku shita to wa ie, yudan wa dekinai.",
        "german": "Obwohl ich bestanden habe, darf ich mich nicht entspannen."
      }
    ],
    "notes": "Formelle Schriftsprache.",
    "related": [
      "n2-to-itte-mo",
      "n3-mono-no",
      "n2-to-wa-iu-mono-no"
    ]
  },
  {
    "id": "n2-nagara-mo",
    "pattern": "～ながらも",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "obwohl, trotz",
    "explanation": "ながらも drückt einen Widerspruch aus: Trotz einer bestimmten Eigenschaft oder Situation existiert etwas Gegenteiliges. Betont den Kontrast.",
    "formation": "Verb-ます-Stamm + ながらも / い-Adj + ながらも / Nomen + ながらも",
    "examples": [
      {
        "japanese": "小さいながらも、居心地のいい部屋だ。",
        "cloze": {
          "start": 3,
          "answer": "ながらも",
          "quiz": {
            "level": "N2",
            "japanese": "小さいながらも、居心地のいい部屋だ。",
            "german": "Obwohl es klein ist, ist es ein gemütliches Zimmer.",
            "start": 3,
            "answer": "ながらも",
            "acceptedAnswers": [
              "ながらも",
              "けれども"
            ],
            "distractors": [
              {
                "text": "ながらを",
                "reason": "を bildet hier keinen konzessiven Anschluss."
              },
              {
                "text": "ながらます",
                "reason": "ます kann nicht an ながら angehängt werden."
              },
              {
                "text": "ながらな",
                "reason": "な schließt hier nicht 居心地のいい部屋だ an."
              }
            ]
          }
        },
        "romaji": "Chiisai nagara mo, igokochi no ii heya da.",
        "german": "Obwohl es klein ist, ist es ein gemütliches Zimmer."
      },
      {
        "japanese": "残念ながらも、今回は参加できない。",
        "cloze": {
          "start": 2,
          "answer": "ながらも"
        },
        "romaji": "Zannen nagara mo, konkai wa sanka dekinai.",
        "german": "Obwohl es bedauerlich ist, kann ich diesmal nicht teilnehmen."
      }
    ],
    "notes": "ながら (gleichzeitig) vs. ながらも (obwohl) - Bedeutungsunterschied!",
    "related": [
      "n3-mono-no"
    ]
  },
  {
    "id": "n2-nuki-ni-shite",
    "pattern": "～ぬきにして",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "wenn man ... weglässt, ohne",
    "explanation": "ぬきにして drückt aus, dass man einen bestimmten Aspekt bewusst auslässt oder beiseite lässt.",
    "formation": "Nomen + (は)ぬきにして / ぬきにしても",
    "examples": [
      {
        "japanese": "冗談はぬきにして、真面目に話しましょう。",
        "cloze": {
          "start": 3,
          "answer": "ぬきにして",
          "quiz": {
            "level": "N2",
            "japanese": "冗談はぬきにして、真面目に話しましょう。",
            "german": "Lassen wir die Scherze beiseite und reden wir ernsthaft.",
            "start": 3,
            "answer": "ぬきにして",
            "acceptedAnswers": [
              "ぬきにして",
              "抜きにして"
            ],
            "distractors": [
              {
                "text": "ぬきをして",
                "reason": "Die Wendung verwendet ぬきにする."
              },
              {
                "text": "ぬきにする",
                "reason": "Die Wörterbuchform verbindet hier nicht den Folgesatz."
              },
              {
                "text": "ぬきにします",
                "reason": "Die finite Höflichkeitsform beendet den Satz."
              }
            ]
          }
        },
        "romaji": "Jōdan wa nuki ni shite, majime ni hanashimashō.",
        "german": "Lassen wir die Scherze beiseite und reden wir ernsthaft."
      },
      {
        "japanese": "お世辞ぬきにして、本当に素晴らしい作品だ。",
        "cloze": {
          "start": 3,
          "answer": "ぬきにして"
        },
        "romaji": "Oseji nuki ni shite, hontō ni subarashii sakuhin da.",
        "german": "Ohne Schmeichelei, es ist wirklich ein großartiges Werk."
      }
    ],
    "notes": "Typisch: 冗談はぬきにして, 堅い話はぬきにして. Mit Verneinung oft ～をぬきにしては語れない (ohne … kann man nicht darüber sprechen). 抜きで ist neutraler und meint meist nur „ohne“ (わさび抜きで). Auch als 抜きにして geschrieben.",
    "related": [
      "n2-nuki-de",
      "n2-wo-nozoite"
    ]
  },
  {
    "id": "n2-wo-motte",
    "pattern": "～をもって",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "mit, durch (formal); hiermit",
    "explanation": "をもって wird in formellen Kontexten verwendet: 1) mit einem Mittel/einer Methode, 2) ab einem bestimmten Zeitpunkt (Frist).",
    "formation": "Nomen + をもって",
    "examples": [
      {
        "japanese": "本日をもって、このサービスを終了いたします。",
        "cloze": {
          "start": 2,
          "answer": "をもって",
          "quiz": {
            "level": "N2",
            "japanese": "本日をもって、このサービスを終了いたします。",
            "german": "Hiermit (ab heute) stellen wir diesen Service ein.",
            "start": 2,
            "answer": "をもって",
            "acceptedAnswers": [
              "をもって"
            ],
            "distractors": [
              {
                "text": "をもつて",
                "reason": "Die て-Form von 持つ lautet 持って mit kleinem っ."
              },
              {
                "text": "をもちます",
                "reason": "Die finite Form bildet hier keinen zeitlichen Abschlussanschluss."
              },
              {
                "text": "にをもって",
                "reason": "に und を können hier nicht gemeinsam stehen."
              }
            ]
          }
        },
        "romaji": "Honjitsu o motte, kono sābisu o shūryō itashimasu.",
        "german": "Hiermit (ab heute) stellen wir diesen Service ein."
      },
      {
        "japanese": "誠意をもって対応する。",
        "cloze": {
          "start": 2,
          "answer": "をもって"
        },
        "romaji": "Seii o motte taiō suru.",
        "german": "Mit Aufrichtigkeit reagieren."
      }
    ],
    "notes": "Sehr formell, oft in Ankündigungen und Geschäftssprache.",
    "related": []
  },
  {
    "id": "n2-ni-ataru",
    "pattern": "～に当たる",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "entsprechen, darstellen",
    "explanation": "に当たる drückt aus, dass etwas einer bestimmten Kategorie entspricht oder einem bestimmten Konzept gleichkommt.",
    "formation": "Nomen + に当たる",
    "examples": [
      {
        "japanese": "日本の「お盆」は、ドイツの「Allerheiligen」に当たる。",
        "cloze": {
          "start": 28,
          "answer": "に当たる",
          "quiz": {
            "level": "N2",
            "japanese": "日本の「お盆」は、ドイツの「Allerheiligen」に当たる。",
            "german": "Das japanische 'Obon' entspricht dem deutschen 'Allerheiligen'.",
            "start": 28,
            "answer": "に当たる",
            "acceptedAnswers": [
              "に当たる",
              "に相当する"
            ],
            "distractors": [
              {
                "text": "に当たりまする",
                "reason": "る kann nicht an ます angehängt werden."
              },
              {
                "text": "に当たないます",
                "reason": "Die Verbform wird so nicht gebildet."
              },
              {
                "text": "に当たらない",
                "reason": "Dies verneint die vorgegebene Entsprechung."
              }
            ]
          }
        },
        "romaji": "Nihon no \"Obon\" wa, Doitsu no \"Allerheiligen\" ni ataru.",
        "german": "Das japanische 'Obon' entspricht dem deutschen 'Allerheiligen'."
      },
      {
        "japanese": "彼女は社長の娘に当たる。",
        "cloze": {
          "start": 7,
          "answer": "に当たる"
        },
        "romaji": "Kanojo wa shachō no musume ni ataru.",
        "german": "Sie ist (verwandtschaftlich gesehen) die Tochter des Firmenpräsidenten."
      }
    ],
    "notes": "Oft für Entsprechungen zwischen Sprachen oder Kulturen, für Verwandtschaft (私の姪に当たる) und für Daten (今年は創立50周年に当たる). Nicht verwechseln mit に当たって (anlässlich, bei Gelegenheit von).",
    "related": []
  },
  {
    "id": "n2-to-iu-koto-da",
    "pattern": "～ということだ",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "es heißt dass, das bedeutet",
    "explanation": "ということだ hat zwei Bedeutungen: 1) Hörensagen (man hat gehört, dass), 2) Schlussfolgerung (das bedeutet also).",
    "formation": "Satz (plain) + ということだ",
    "examples": [
      {
        "japanese": "彼は来月結婚するということだ。",
        "cloze": {
          "start": 8,
          "answer": "ということだ",
          "quiz": {
            "level": "N2",
            "japanese": "彼は来月結婚するということだ。",
            "german": "Es heißt, dass er nächsten Monat heiratet.",
            "start": 8,
            "answer": "ということだ",
            "acceptedAnswers": [
              "ということだ",
              "そうだ"
            ],
            "distractors": [
              {
                "text": "をいうことだ",
                "reason": "Für den mitgeteilten Inhalt steht と."
              },
              {
                "text": "ということます",
                "reason": "ます kann nicht direkt an こと angehängt werden."
              },
              {
                "text": "ということな",
                "reason": "Die attributive な-Form beendet hier den Satz nicht."
              }
            ]
          }
        },
        "romaji": "Kare wa raigetsu kekkon suru to iu koto da.",
        "german": "Es heißt, dass er nächsten Monat heiratet."
      },
      {
        "japanese": "つまり、全員賛成だということですね。",
        "romaji": "Tsumari, zen'in sansei da to iu koto desu ne.",
        "german": "Das heißt also, alle sind einverstanden, richtig?"
      }
    ],
    "notes": "Hörensagen oder logische Schlussfolgerung, je nach Kontext.",
    "related": [
      "n3-to-iu-mono-da",
      "n2-to-no-koto-da"
    ]
  },
  {
    "id": "n2-to-iu-mono-dewa-nai",
    "pattern": "～というものではない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "es ist nicht unbedingt so, dass",
    "explanation": "というものではない verneint eine vereinfachte oder absolute Aussage. Die Realität ist komplexer.",
    "formation": "Verb-Grundform / い-Adj / な-Adj + というものではない",
    "examples": [
      {
        "japanese": "お金があれば幸せだというものではない。",
        "cloze": {
          "start": 9,
          "answer": "というものではない",
          "quiz": {
            "level": "N2",
            "japanese": "お金があれば幸せだというものではない。",
            "german": "Es ist nicht so, dass man glücklich ist, nur weil man Geld hat.",
            "start": 9,
            "answer": "というものではない",
            "acceptedAnswers": [
              "というものではない",
              "というわけではない"
            ],
            "distractors": [
              {
                "text": "というものだ",
                "reason": "Dies bestätigt die Gleichsetzung statt sie zurückzuweisen."
              },
              {
                "text": "というものではないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "をいうものではない",
                "reason": "Der zitierte Inhalt benötigt と."
              }
            ]
          }
        },
        "romaji": "Okane ga areba shiawase da to iu mono dewa nai.",
        "german": "Es ist nicht so, dass man glücklich ist, nur weil man Geld hat."
      },
      {
        "japanese": "たくさん食べればいいというものではない。",
        "cloze": {
          "start": 10,
          "answer": "というものではない"
        },
        "romaji": "Takusan tabereba ii to iu mono dewa nai.",
        "german": "Es ist nicht unbedingt so, dass es gut ist, viel zu essen."
      }
    ],
    "notes": "Korrigiert eine zu einfache Sichtweise.",
    "related": [
      "n3-to-iu-mono-da",
      "n2-mono-dewa-nai"
    ]
  },
  {
    "id": "n2-te-bakari-wa-irarenai",
    "pattern": "～てばかりはいられない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "kann nicht nur ... tun, muss auch anders handeln",
    "explanation": "てばかりはいられない drückt aus, dass man nicht endlos in einem Zustand verharren kann und aktiv werden muss.",
    "formation": "Verb-て形 + ばかりはいられない / ばかりもいられない",
    "examples": [
      {
        "japanese": "泣いてばかりはいられない。前に進まなくては。",
        "cloze": {
          "start": 2,
          "answer": "てばかりはいられない",
          "quiz": {
            "level": "N2",
            "japanese": "泣いてばかりはいられない。前に進まなくては。",
            "german": "Ich kann nicht nur weinen. Ich muss vorwärts gehen.",
            "start": 2,
            "answer": "てばかりはいられない",
            "acceptedAnswers": [
              "てばかりはいられない"
            ],
            "distractors": [
              {
                "text": "てばかりはいられます",
                "reason": "Dies bejaht die Möglichkeit, nur zu weinen."
              },
              {
                "text": "てばかりはいられないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "たばかりはいられない",
                "reason": "Nach 泣い wird für diese andauernde Handlung die て-Verbindung benötigt."
              }
            ]
          }
        },
        "romaji": "Naite bakari wa irarenai. Mae ni susumanakute wa.",
        "german": "Ich kann nicht nur weinen. Ich muss vorwärts gehen."
      },
      {
        "japanese": "遊んでばかりはいられない、そろそろ仕事を始めよう。",
        "romaji": "Asonde bakari wa irarenai, sorosoro shigoto o hajimeyō.",
        "german": "Ich kann nicht nur spielen, lass uns langsam mit der Arbeit anfangen."
      }
    ],
    "notes": "Der Unterschied zu てはいられない liegt in ばかり: Man kann nicht ausschließlich so weitermachen. Oft folgt ein Entschluss (なくては, そろそろ…よう). Typische Verben: 泣く, 遊ぶ, 悩む, 喜ぶ (喜んでばかりはいられない).",
    "related": [
      "n2-te-wa-irarenai"
    ]
  },
  {
    "id": "n2-nai-mono-ka",
    "pattern": "～ないものか",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "gibt es nicht eine Möglichkeit zu, kann man nicht irgendwie",
    "explanation": "ないものか drückt einen starken Wunsch aus, dass etwas möglich sein möge. Der Sprecher sucht verzweifelt nach einer Lösung.",
    "formation": "Verb-ない形 + ものか / ものだろうか",
    "examples": [
      {
        "japanese": "もっと簡単にできないものか。",
        "cloze": {
          "start": 8,
          "answer": "ないものか",
          "quiz": {
            "level": "N2",
            "japanese": "もっと簡単にできないものか。",
            "german": "Kann man es nicht irgendwie einfacher machen?",
            "start": 8,
            "answer": "ないものか",
            "acceptedAnswers": [
              "ないものか"
            ],
            "distractors": [
              {
                "text": "ないものをます",
                "reason": "ます kann nicht an diese Partikelverbindung angehängt werden."
              },
              {
                "text": "ないものなか",
                "reason": "Die Wunschfrage verwendet ものか ohne な."
              },
              {
                "text": "ないものかます",
                "reason": "ます kann nicht an die Fragepartikel angehängt werden."
              }
            ]
          }
        },
        "romaji": "Motto kantan ni dekinai mono ka.",
        "german": "Kann man es nicht irgendwie einfacher machen?"
      },
      {
        "japanese": "何とかならないものだろうか。",
        "romaji": "Nantoka naranai mono darō ka.",
        "german": "Kann man da nicht irgendwie etwas machen?"
      },
      {
        "japanese": "何とか解決できないものか。",
        "romaji": "Nantoka kaiketsu dekinai mono ka.",
        "german": "Gibt es keinen Weg, das irgendwie zu lösen?"
      },
      {
        "japanese": "もっと簡単にできないものだろうか。",
        "romaji": "Motto kantan ni dekinai mono darō ka.",
        "german": "Kann man das nicht irgendwie einfacher machen?"
      }
    ],
    "notes": "Rhetorisch, drückt Frustration und Wunsch aus.",
    "related": [],
    "legacyIds": [
      "n1-naimonoka2"
    ]
  },
  {
    "id": "n2-ni-kotaete",
    "pattern": "～にこたえて",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "als Antwort auf, um zu entsprechen",
    "explanation": "にこたえて drückt aus, dass man auf eine Erwartung, Bitte oder Nachfrage reagiert und ihr entspricht.",
    "formation": "Nomen + にこたえて / にこたえる + Nomen",
    "examples": [
      {
        "japanese": "お客様の声にこたえて、新商品を開発した。",
        "cloze": {
          "start": 5,
          "answer": "にこたえて",
          "quiz": {
            "level": "N2",
            "japanese": "お客様の声にこたえて、新商品を開発した。",
            "german": "Als Antwort auf die Kundenstimmen haben wir ein neues Produkt entwickelt.",
            "start": 5,
            "answer": "にこたえて",
            "acceptedAnswers": [
              "にこたえて",
              "に応じて"
            ],
            "distractors": [
              {
                "text": "をこたえて",
                "reason": "Der Anlass der Reaktion benötigt hier に."
              },
              {
                "text": "にこたえた",
                "reason": "Die attributive Form verbindet hier nicht den Folgesatz."
              },
              {
                "text": "にこたえます",
                "reason": "Die finite Form beendet den Satz statt den Anlass anzuschließen."
              }
            ]
          }
        },
        "romaji": "Okyakusama no koe ni kotaete, shin-shōhin o kaihatsu shita.",
        "german": "Als Antwort auf die Kundenstimmen haben wir ein neues Produkt entwickelt."
      },
      {
        "japanese": "期待にこたえるよう、頑張ります。",
        "romaji": "Kitai ni kotaeru yō, ganbarimasu.",
        "german": "Ich werde mich anstrengen, um den Erwartungen gerecht zu werden."
      }
    ],
    "notes": "Typische Nomen: 期待, 要望, 声, 声援, リクエスト. Gemeint ist, dass man erfüllt, was andere wünschen. In Kanji 応えて – nicht verwechseln mit 答える (eine Frage beantworten) und に応じて (je nach).",
    "related": [
      "n3-ni-ojite"
    ]
  },
  {
    "id": "n2-ni-seyo",
    "pattern": "～にせよ/にしろ",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "selbst wenn, ob ... oder",
    "explanation": "にせよ/にしろ räumt verschiedene Möglichkeiten ein, sagt aber, dass das Ergebnis in jedem Fall gleich bleibt.",
    "formation": "Verb-Grundform / Nomen + にせよ / にしろ / AにせよBにせよ",
    "examples": [
      {
        "japanese": "賛成にせよ反対にせよ、意見を言ってください。",
        "romaji": "Sansei ni seyo hantai ni seyo, iken o itte kudasai.",
        "german": "Ob dafür oder dagegen, bitte äußern Sie Ihre Meinung."
      },
      {
        "japanese": "理由が何にしろ、遅刻はよくない。",
        "cloze": {
          "start": 4,
          "answer": "にしろ",
          "quiz": {
            "level": "N2",
            "japanese": "理由が何にしろ、遅刻はよくない。",
            "german": "Was auch immer der Grund sein mag, Zuspätkommen ist nicht gut.",
            "start": 4,
            "answer": "にしろ",
            "acceptedAnswers": [
              "にしろ",
              "にせよ",
              "にしても"
            ],
            "distractors": [
              {
                "text": "にするも",
                "reason": "Die konzessive Verbindung benötigt hier にしろ oder にしても."
              },
              {
                "text": "をしろ",
                "reason": "Dies macht 何 zum Objekt eines Befehls statt was auch immer auszudrücken."
              },
              {
                "text": "にしります",
                "reason": "Die Verbform wird so nicht gebildet."
              }
            ]
          }
        },
        "romaji": "Riyū ga nani ni shiro, chikoku wa yokunai.",
        "german": "Was auch immer der Grund sein mag, Zuspätkommen ist nicht gut."
      }
    ],
    "notes": "にせよ ist formeller, にしろ ist umgangssprachlicher.",
    "related": [
      "n2-ni-shite-mo"
    ]
  },
  {
    "id": "n2-zu-niwa-irarenai",
    "pattern": "～ずにはいられない",
    "level": "N2",
    "category": "Verben",
    "meaning": "kann nicht anders als, muss unwillkürlich",
    "explanation": "ずにはいられない drückt aus, dass man ein Gefühl oder einen Impuls nicht unterdrücken kann. Man tut es unwillkürlich.",
    "formation": "Verb-ない-Stamm + ずにはいられない (する → せずにはいられない)",
    "examples": [
      {
        "japanese": "この映画を見ると、泣かずにはいられない。",
        "cloze": {
          "start": 11,
          "answer": "ずにはいられない",
          "quiz": {
            "level": "N2",
            "japanese": "この映画を見ると、泣かずにはいられない。",
            "german": "Wenn ich diesen Film sehe, kann ich nicht anders als zu weinen.",
            "start": 11,
            "answer": "ずにはいられない",
            "acceptedAnswers": [
              "ずにはいられない"
            ],
            "distractors": [
              {
                "text": "ずにはいられる",
                "reason": "Dies bejaht die Möglichkeit, das Weinen zu unterlassen."
              },
              {
                "text": "ずにはいられないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "ずをはいられない",
                "reason": "Die feste Verbindung benötigt に."
              }
            ]
          }
        },
        "romaji": "Kono eiga o miru to, nakazuni wa irarenai.",
        "german": "Wenn ich diesen Film sehe, kann ich nicht anders als zu weinen."
      },
      {
        "japanese": "彼の冗談を聞くと、笑わずにはいられない。",
        "cloze": {
          "start": 11,
          "answer": "ずにはいられない"
        },
        "romaji": "Kare no jōdan o kiku to, warawazuni wa irarenai.",
        "german": "Wenn ich seine Witze höre, muss ich unwillkürlich lachen."
      }
    ],
    "notes": "Emotionaler als ざるを得ない. Bezieht sich auf Gefühle/Impulse.",
    "related": [
      "n3-zaruwoenai"
    ]
  },
  {
    "id": "n2-te-shou-ga-nai",
    "pattern": "～てしょうがない",
    "level": "N2",
    "category": "Verben",
    "meaning": "man kann nichts dagegen tun, extrem",
    "explanation": "てしょうがない drückt aus, dass ein Gefühl so stark ist, dass man nichts dagegen tun kann. Umgangssprachlicher als てならない.",
    "formation": "Verb-て形 / い-Adj-くて + しょうがない / な-Adj + で + しょうがない",
    "examples": [
      {
        "japanese": "お腹が空いてしょうがない。",
        "cloze": {
          "start": 5,
          "answer": "てしょうがない",
          "quiz": {
            "level": "N2",
            "japanese": "お腹が空いてしょうがない。",
            "german": "Ich bin so hungrig, ich kann nichts dagegen tun.",
            "start": 5,
            "answer": "てしょうがない",
            "acceptedAnswers": [
              "てしょうがない",
              "て仕方がない",
              "てたまらない"
            ],
            "distractors": [
              {
                "text": "てしょうをない",
                "reason": "ない benötigt hier が statt を."
              },
              {
                "text": "てしょうがないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "たしょうがない",
                "reason": "Die Verbindung nach 空い benötigt die て-Form."
              }
            ]
          }
        },
        "romaji": "Onaka ga suite shō ga nai.",
        "german": "Ich bin so hungrig, ich kann nichts dagegen tun."
      },
      {
        "japanese": "気になってしょうがない。",
        "cloze": {
          "start": 4,
          "answer": "てしょうがない"
        },
        "romaji": "Ki ni natte shō ga nai.",
        "german": "Es lässt mir keine Ruhe."
      }
    ],
    "notes": "しかたがない ist die formellere Version. Umgangssprache: しょうがない.",
    "related": [
      "n3-te-tamaranai",
      "n1-ttara-nai"
    ]
  },
  {
    "id": "n2-uru-enai",
    "pattern": "～得る/～得ない",
    "level": "N2",
    "category": "Verben",
    "meaning": "möglich sein / unmöglich sein",
    "explanation": "得る (うる/える) drückt aus, dass etwas möglich ist, 得ない (えない) dass es unmöglich ist. Formell.",
    "formation": "Verb-ます-Stamm + 得る(うる/える) / 得ない(えない)",
    "examples": [
      {
        "japanese": "そんなことはあり得ない。",
        "cloze": {
          "start": 8,
          "answer": "得ない",
          "quiz": {
            "level": "N2",
            "japanese": "そんなことはあり得ない。",
            "german": "So etwas ist unmöglich.",
            "start": 8,
            "answer": "得ない",
            "acceptedAnswers": [
              "得ない",
              "えない"
            ],
            "distractors": [
              {
                "text": "得る",
                "reason": "Dies behauptet Möglichkeit statt Unmöglichkeit."
              },
              {
                "text": "得ないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "得ませんない",
                "reason": "Dies verbindet zwei unvereinbare Verneinungsendungen."
              }
            ]
          }
        },
        "romaji": "Sonna koto wa arienai.",
        "german": "So etwas ist unmöglich."
      },
      {
        "japanese": "十分に起こり得ることだ。",
        "cloze": {
          "start": 6,
          "answer": "得る"
        },
        "romaji": "Jūbun ni okoriuru koto da.",
        "german": "Es ist etwas, das durchaus passieren kann."
      },
      {
        "japanese": "十分起こり得ることだ。",
        "romaji": "Jūbun okoriuru koto da.",
        "german": "Es ist durchaus möglich, dass das passiert."
      }
    ],
    "notes": "得る kann うる oder える gelesen werden. 得ない wird immer えない gelesen.",
    "related": [
      "n4-potential"
    ],
    "legacyIds": [
      "n3-uru-enai"
    ]
  },
  {
    "id": "n2-kiru",
    "pattern": "～きる/きれる/きれない",
    "level": "N3",
    "category": "Verben",
    "meaning": "vollständig tun / schaffen / nicht schaffen können",
    "explanation": "きる drückt aus, dass eine Handlung vollständig oder bis zum Ende durchgeführt wird. きれない bedeutet, dass man es nicht vollständig schaffen kann.",
    "formation": "Verb-ます-Stamm + きる / きれる / きれない",
    "examples": [
      {
        "japanese": "マラソンを走りきった。",
        "romaji": "Marason o hashirikitta.",
        "german": "Ich habe den Marathon bis zum Ende gelaufen."
      },
      {
        "japanese": "食べきれないほどの料理が出た。",
        "cloze": {
          "start": 2,
          "answer": "きれない",
          "quiz": {
            "level": "N3",
            "japanese": "食べきれないほどの料理が出た。",
            "german": "Es wurden so viele Gerichte serviert, dass man sie nicht aufessen konnte.",
            "start": 2,
            "answer": "きれない",
            "acceptedAnswers": [
              "きれない"
            ],
            "distractors": [
              {
                "text": "きれる",
                "reason": "Dies bejaht, dass man alles aufessen kann."
              },
              {
                "text": "きれないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "きりませんない",
                "reason": "Die negative Höflichkeitsform wird nicht nochmals mit ない verbunden."
              }
            ]
          }
        },
        "romaji": "Tabekirenai hodo no ryōri ga deta.",
        "german": "Es wurden so viele Gerichte serviert, dass man sie nicht aufessen konnte."
      },
      {
        "japanese": "マラソンを走り切った。",
        "romaji": "Marason o hashiri kitta.",
        "german": "Ich habe den Marathon zu Ende gelaufen."
      },
      {
        "japanese": "全部使い切ってしまった。",
        "romaji": "Zenbu tsukai kitte shimatta.",
        "german": "Ich habe alles komplett aufgebraucht."
      }
    ],
    "notes": "きる = komplett; きれない = nicht komplett möglich.",
    "related": [
      "n3-nuku",
      "n4-owaru",
      "te-shimau"
    ],
    "legacyIds": [
      "n4-kiru"
    ]
  },
  {
    "id": "n2-mai",
    "pattern": "～まい",
    "level": "N2",
    "category": "Verben",
    "meaning": "werde nicht, wahrscheinlich nicht, will nicht",
    "explanation": "まい drückt aus: 1) starke Absicht, etwas nicht zu tun (Entschlossenheit), 2) Vermutung, dass etwas wahrscheinlich nicht geschehen wird.",
    "formation": "Verb-Grundform + まい / bei Gruppe 2 auch ます-Stamm + まい (食べるまい・食べまい) / するまい・しまい, 来るまい・来まい",
    "examples": [
      {
        "japanese": "二度とあんな失敗はするまい。",
        "cloze": {
          "start": 11,
          "answer": "まい",
          "quiz": {
            "level": "N2",
            "japanese": "二度とあんな失敗はするまい。",
            "german": "So einen Fehler werde ich nie wieder machen.",
            "start": 11,
            "answer": "まい",
            "acceptedAnswers": [
              "まい"
            ],
            "distractors": [
              {
                "text": "ました",
                "reason": "するました verbindet Wörterbuchform und Höflichkeitsendung falsch."
              },
              {
                "text": "ません",
                "reason": "Die höfliche Verneinung lautet しません, nicht するません."
              },
              {
                "text": "ない",
                "reason": "Die Verneinung lautet しない, nicht するない."
              }
            ]
          }
        },
        "romaji": "Nido to anna shippai wa surumai.",
        "german": "So einen Fehler werde ich nie wieder machen."
      },
      {
        "japanese": "彼はもう来るまい。",
        "cloze": {
          "start": 6,
          "answer": "まい"
        },
        "romaji": "Kare wa mō kurumai.",
        "german": "Er wird wohl nicht mehr kommen."
      }
    ],
    "notes": "Etwas altmodisch/literarisch. Alltagssprache: ～ないだろう.",
    "related": []
  },
  {
    "id": "n2-te-wa-irarenai",
    "pattern": "～てはいられない",
    "level": "N2",
    "category": "Verben",
    "meaning": "kann nicht weiter, kann es sich nicht leisten zu",
    "explanation": "てはいられない drückt aus, dass man einen bestimmten Zustand nicht fortsetzen kann, weil die Situation es nicht erlaubt.",
    "formation": "Verb-て形 + はいられない / てもいられない",
    "examples": [
      {
        "japanese": "いつまでも待ってはいられない。",
        "cloze": {
          "start": 7,
          "answer": "てはいられない",
          "quiz": {
            "level": "N2",
            "japanese": "いつまでも待ってはいられない。",
            "german": "Ich kann nicht ewig warten.",
            "start": 7,
            "answer": "てはいられない",
            "acceptedAnswers": [
              "てはいられない"
            ],
            "distractors": [
              {
                "text": "てはいられる",
                "reason": "Dies bejaht die Möglichkeit weiterzuwarten."
              },
              {
                "text": "てはいられないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "たはいられない",
                "reason": "Diese Verbindung benötigt nach 待っ die て-Form."
              }
            ]
          }
        },
        "romaji": "Itsu made mo matte wa irarenai.",
        "german": "Ich kann nicht ewig warten."
      },
      {
        "japanese": "のんびりしてはいられない、締め切りが近い。",
        "cloze": {
          "start": 5,
          "answer": "てはいられない"
        },
        "romaji": "Nonbiri shite wa irarenai, shimekiri ga chikai.",
        "german": "Ich kann nicht gemütlich sein, die Frist ist nahe."
      }
    ],
    "notes": "Oft mit いつまでも, のんびり oder 黙って (黙ってはいられない: kann nicht schweigen). Die Variante てもいられない steckt in der Wendung いてもたってもいられない (vor Unruhe nicht stillhalten können). Grund ist meist Zeitdruck oder innere Unruhe.",
    "related": [
      "n2-te-bakari-wa-irarenai"
    ]
  },
  {
    "id": "n2-you-to-shinai",
    "pattern": "～ようとしない",
    "level": "N2",
    "category": "Verben",
    "meaning": "will nicht (einmal versuchen), weigert sich zu",
    "explanation": "ようとしない drückt aus, dass jemand nicht einmal den Versuch macht, etwas zu tun. Kritischer Unterton.",
    "formation": "Verb-よう形 + としない",
    "examples": [
      {
        "japanese": "子供が野菜を食べようとしない。",
        "cloze": {
          "start": 8,
          "answer": "ようとしない",
          "quiz": {
            "level": "N2",
            "japanese": "子供が野菜を食べようとしない。",
            "german": "Das Kind will kein Gemüse essen (versucht es nicht einmal).",
            "start": 8,
            "answer": "ようとしない",
            "acceptedAnswers": [
              "ようとしない"
            ],
            "distractors": [
              {
                "text": "ようをしない",
                "reason": "Der versuchte Handlungsentschluss wird mit と angeschlossen."
              },
              {
                "text": "ようとしますない",
                "reason": "Die Verneinung wird nicht mit ますない gebildet."
              },
              {
                "text": "ようとする",
                "reason": "Dies behauptet einen Versuch statt dessen Ausbleiben."
              }
            ]
          }
        },
        "romaji": "Kodomo ga yasai o tabeyō to shinai.",
        "german": "Das Kind will kein Gemüse essen (versucht es nicht einmal)."
      },
      {
        "japanese": "彼は自分の間違いを認めようとしない。",
        "cloze": {
          "start": 11,
          "answer": "ようとしない"
        },
        "romaji": "Kare wa jibun no machigai o mitomeyō to shinai.",
        "german": "Er will seinen Fehler nicht einmal anerkennen."
      }
    ],
    "notes": "Impliziert Kritik am fehlenden Willen.",
    "related": [
      "n4-you-to-suru",
      "n2-mo-shinai"
    ]
  },
  {
    "id": "n2-ni-kakawaru",
    "pattern": "～にかかわる",
    "level": "N2",
    "category": "Verben",
    "meaning": "betreffen, zusammenhängen mit, auf dem Spiel stehen",
    "explanation": "にかかわる drückt aus, dass etwas eng mit einer wichtigen Sache verbunden ist oder diese beeinflusst.",
    "formation": "Nomen + にかかわる",
    "examples": [
      {
        "japanese": "命にかかわる問題だ。",
        "cloze": {
          "start": 1,
          "answer": "にかかわる",
          "quiz": {
            "level": "N2",
            "japanese": "命にかかわる問題だ。",
            "german": "Es ist ein Problem, bei dem es um Leben und Tod geht.",
            "start": 1,
            "answer": "にかかわる",
            "acceptedAnswers": [
              "にかかわる"
            ],
            "distractors": [
              {
                "text": "をかかわる",
                "reason": "Der betroffene Bereich benötigt に."
              },
              {
                "text": "にかかわり",
                "reason": "Die Stammform kann hier nicht 問題 attributiv bestimmen."
              },
              {
                "text": "にかかわりまする",
                "reason": "る kann nicht an ます angehängt werden."
              }
            ]
          }
        },
        "romaji": "Inochi ni kakawaru mondai da.",
        "german": "Es ist ein Problem, bei dem es um Leben und Tod geht."
      },
      {
        "japanese": "会社の信用にかかわる事態だ。",
        "cloze": {
          "start": 5,
          "answer": "にかかわる"
        },
        "romaji": "Kaisha no shin'yō ni kakawaru jitai da.",
        "german": "Es ist eine Situation, die den Ruf der Firma betrifft."
      }
    ],
    "notes": "Oft bei ernsten, wichtigen Themen.",
    "related": [
      "n2-ni-kakatte-iru"
    ]
  },
  {
    "id": "n2-mamire",
    "pattern": "～まみれ",
    "level": "N1",
    "category": "Adjektive",
    "meaning": "bedeckt mit, voller (negativ)",
    "explanation": "まみれ wird an Nomen angehängt und bildet ein な-Adjektiv, das beschreibt, dass etwas mit einer unangenehmen Substanz bedeckt oder verschmutzt ist. Fast immer negativ konnotiert. Auch ～だらけ klingt meist negativ; neutral oder positiv sagt man ～でいっぱい.",
    "formation": "Nomen + まみれ (+ の/だ/な)",
    "examples": [
      {
        "japanese": "子供たちが泥まみれになって遊んでいた。",
        "cloze": {
          "start": 6,
          "answer": "まみれ",
          "quiz": {
            "level": "N1",
            "japanese": "子供たちが泥まみれになって遊んでいた。",
            "german": "Die Kinder spielten und waren ganz mit Schlamm bedeckt.",
            "start": 6,
            "answer": "まみれ",
            "acceptedAnswers": [
              "まみれ",
              "だらけ"
            ],
            "distractors": [
              {
                "text": "まみれを",
                "reason": "Vor になって kann hier keine Objektpartikel stehen."
              },
              {
                "text": "まみれな",
                "reason": "まみれなになって verbindet die Formen falsch."
              },
              {
                "text": "まみれます",
                "reason": "ます kann nicht direkt an まみれ angehängt werden."
              }
            ]
          }
        },
        "romaji": "Kodomotachi ga doro-mamire ni natte asonde ita.",
        "german": "Die Kinder spielten und waren ganz mit Schlamm bedeckt."
      },
      {
        "japanese": "汗まみれのシャツを洗濯した。",
        "cloze": {
          "start": 1,
          "answer": "まみれ"
        },
        "romaji": "Ase-mamire no shatsu o sentaku shita.",
        "german": "Ich habe das schweißgetränkte Hemd gewaschen."
      },
      {
        "japanese": "泥まみれになって遊んだ。",
        "romaji": "Doro mamire ni natte asonda.",
        "german": "Wir spielten, bis wir voller Schlamm waren."
      },
      {
        "japanese": "血まみれで倒れていた。",
        "romaji": "Chi mamire de taorete ita.",
        "german": "Er lag blutüberströmt am Boden."
      }
    ],
    "notes": "Typische Kombinationen: 泥まみれ (schlammbedeckt), 汗まみれ (schweißbedeckt), 血まみれ (blutbedeckt), 借金まみれ (hoch verschuldet). Nicht verwechseln mit ～だらけ, das auch für zählbare Dinge verwendet werden kann.",
    "related": [
      "n3-darake",
      "n2-zukume"
    ],
    "legacyIds": [
      "n1-mamire"
    ]
  },
  {
    "id": "n2-zukume",
    "pattern": "～ずくめ",
    "level": "N1",
    "category": "Adjektive",
    "meaning": "nichts als, lauter, nur",
    "explanation": "ずくめ wird an Nomen angehängt und bildet ein な-Adjektiv, das ausdrückt, dass etwas ausschließlich oder durchgehend aus einer bestimmten Sache besteht. Im Gegensatz zu ～だらけ (chaotisch/negativ) kann ずくめ sowohl positiv als auch neutral sein.",
    "formation": "Nomen + ずくめ (+ の/だ)",
    "examples": [
      {
        "japanese": "今日はいいことずくめの一日だった。",
        "cloze": {
          "start": 7,
          "answer": "ずくめ",
          "quiz": {
            "level": "N1",
            "japanese": "今日はいいことずくめの一日だった。",
            "german": "Heute war ein Tag voller guter Dinge.",
            "start": 7,
            "answer": "ずくめ",
            "acceptedAnswers": [
              "ずくめ",
              "ばかり"
            ],
            "distractors": [
              {
                "text": "ずくめを",
                "reason": "を passt nicht vor die folgende Zuordnung の一日."
              },
              {
                "text": "ずくめな",
                "reason": "な und の können hier nicht zusammen anschließen."
              },
              {
                "text": "ずくめます",
                "reason": "ます kann nicht direkt an ずくめ angehängt werden."
              }
            ]
          }
        },
        "romaji": "Kyō wa ii koto zukume no ichinichi datta.",
        "german": "Heute war ein Tag voller guter Dinge."
      },
      {
        "japanese": "黒ずくめの男が立っていた。",
        "cloze": {
          "start": 1,
          "answer": "ずくめ"
        },
        "romaji": "Kuro-zukume no otoko ga tatte ita.",
        "german": "Ein ganz in Schwarz gekleideter Mann stand da."
      },
      {
        "japanese": "今日は良いことずくめだった。",
        "romaji": "Kyō wa yoi koto zukume datta.",
        "german": "Heute passierte nur Gutes."
      },
      {
        "japanese": "黒ずくめの服を着ている。",
        "romaji": "Kuro zukume no fuku o kite iru.",
        "german": "Er trägt durchgehend schwarze Kleidung."
      }
    ],
    "notes": "Häufige Kombinationen: 黒ずくめ (ganz in Schwarz), いいことずくめ (lauter Gutes), ルールずくめ (voller Regeln), 異例ずくめ (lauter Ausnahmen).",
    "related": [
      "n3-darake",
      "n2-mamire"
    ],
    "legacyIds": [
      "n1-zukume"
    ]
  },
  {
    "id": "n2-meku",
    "pattern": "～めく",
    "level": "N1",
    "category": "Adjektive",
    "meaning": "~artig werden, nach ~ aussehen/klingen",
    "explanation": "めく ist ein Suffix, das an bestimmte Nomen angehängt wird und ein Godan-Verb bildet (めく → めいた → めいて). Es drückt aus, dass etwas den Charakter oder die Atmosphäre des Nomens annimmt. Die Anzahl der Kombinationen ist begrenzt — man kann es nicht frei an jedes Nomen hängen.",
    "formation": "Nomen + めく (→ めいた + Nomen / めいて)",
    "examples": [
      {
        "japanese": "風が暖かくなり、春めいてきた。",
        "romaji": "Kaze ga atatakaku nari, haru-meite kita.",
        "german": "Der Wind wurde wärmer und es wurde frühlingshaft.",
        "cloze": {
          "start": 9,
          "answer": "めいてきた",
          "quiz": {
            "level": "N1",
            "japanese": "風が暖かくなり、春めいてきた。",
            "german": "Der Wind wurde wärmer und es wurde frühlingshaft.",
            "start": 9,
            "answer": "めいてきた",
            "acceptedAnswers": [
              "めいてきた"
            ],
            "distractors": [
              {
                "text": "めいてこなかった",
                "reason": "Dies verneint die eingetretene frühlingshafte Veränderung."
              },
              {
                "text": "めくました",
                "reason": "ます wird nicht an die Wörterbuchform angehängt."
              },
              {
                "text": "めいてきたます",
                "reason": "ます wird nicht an die abgeschlossene Vergangenheitsform angehängt."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼の皮肉めいた言い方が気になった。",
        "romaji": "Kare no hiniku-meita iikata ga ki ni natta.",
        "german": "Seine ironisch klingende Ausdrucksweise störte mich."
      },
      {
        "japanese": "春めいた陽気になってきた。",
        "romaji": "Harumei ta yōki ni natte kita.",
        "german": "Das Wetter fängt an, frühlingshaft zu werden."
      },
      {
        "japanese": "彼の話は謎めいている。",
        "romaji": "Kare no hanashi wa nazomeite iru.",
        "german": "Seine Geschichte wirkt geheimnisvoll."
      }
    ],
    "notes": "Gängige Kombinationen: 春めく (frühlingshaft werden), 皮肉めく (ironisch klingen), 謎めく (rätselhaft wirken), 冗談めく (scherzhaft klingen). Achtung: nicht frei kombinierbar!",
    "related": [
      "n4-rashii",
      "n4-ppoi"
    ],
    "legacyIds": [
      "n1-meku"
    ]
  },
  {
    "id": "n2-kaneru",
    "pattern": "～かねる / ～かねない",
    "level": "N2",
    "category": "Adjektive",
    "meaning": "nicht können / durchaus möglich sein",
    "explanation": "かねる hat zwei Formen mit gegensätzlicher Bedeutung: ～かねる bedeutet «kann nicht, ist nicht in der Lage» (Höflichkeitsform der Ablehnung). ～かねない bedeutet «es ist nicht auszuschließen, dass» (Warnung vor negativem Ergebnis). Beide werden an die Verbstamm-Form (ます-Stamm) angehängt.",
    "formation": "Verb-ます-Stamm + かねる / かねない",
    "examples": [
      {
        "japanese": "その要求にはお応えしかねます。",
        "romaji": "Sono yōkyū ni wa okotae shikanemasu.",
        "german": "Dieser Anforderung können wir leider nicht nachkommen."
      },
      {
        "japanese": "このまま放置すれば事故を起こしかねない。",
        "cloze": {
          "start": 15,
          "answer": "かねない",
          "quiz": {
            "level": "N2",
            "japanese": "このまま放置すれば事故を起こしかねない。",
            "german": "Wenn man das so lässt, könnte es durchaus zu einem Unfall kommen.",
            "start": 15,
            "answer": "かねない",
            "acceptedAnswers": [
              "かねない"
            ],
            "distractors": [
              {
                "text": "かねないます",
                "reason": "ない erhält kein angehängtes ます."
              },
              {
                "text": "かねないました",
                "reason": "Die Vergangenheitsform wird nicht mit ないました gebildet."
              },
              {
                "text": "かねまする",
                "reason": "る kann nicht an ます angehängt werden."
              }
            ]
          }
        },
        "romaji": "Kono mama hōchi sureba jiko o okoshi kanenai.",
        "german": "Wenn man das so lässt, könnte es durchaus zu einem Unfall kommen."
      },
      {
        "japanese": "その要望にはお応えしかねます。",
        "romaji": "Sono yōbō ni wa okotae shikanemasu.",
        "german": "Dieser Bitte können wir leider nicht entsprechen."
      },
      {
        "japanese": "賛成しかねる意見だ。",
        "romaji": "Sansei shikaneru iken da.",
        "german": "Eine Meinung, der ich nicht zustimmen kann."
      },
      {
        "japanese": "このままでは事故になりかねない。",
        "romaji": "Kono mama de wa jiko ni narikanenai.",
        "german": "So wie es ist, könnte es zu einem Unfall kommen."
      },
      {
        "japanese": "誤解を招きかねない発言だ。",
        "romaji": "Gokai o manekikanenai hatsugen da.",
        "german": "Eine Aussage, die zu Missverständnissen führen könnte."
      }
    ],
    "notes": "かねる → höfliche Ablehnung (ビジネス). かねない → Warnung vor negativer Möglichkeit. Nur mit negativen/unerwünschten Ergebnissen bei かねない.",
    "related": [
      "n2-uru-enai",
      "n3-osore-ga-aru"
    ],
    "legacyIds": [
      "n3-kaneru",
      "n3-kanenai"
    ]
  },
  {
    "id": "n2-ageku",
    "pattern": "～あげく",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "nach langem ... schließlich (mit schlechtem Ausgang)",
    "explanation": "あげく beschreibt, dass nach einem langen, oft mühsamen oder nervenaufreibenden Vorgang ein meist negatives oder unerwünschtes Ergebnis steht. Häufig in Erzählungen und Beschwerden; verstärkt als あげくの果てに („zu allem Überfluss“).",
    "formation": "Verb (た-Form) + あげく(に) / Nomen + の + あげく(に)",
    "examples": [
      {
        "japanese": "散々迷ったあげく、結局何も買わなかった。",
        "romaji": "Sanzan mayotta ageku, kekkyoku nani mo kawanakatta.",
        "german": "Nach langem Hin und Her habe ich am Ende doch nichts gekauft.",
        "cloze": {
          "start": 5,
          "answer": "あげく",
          "quiz": {
            "level": "N2",
            "japanese": "散々迷ったあげく、結局何も買わなかった。",
            "german": "Nach langem Hin und Her habe ich am Ende doch nichts gekauft.",
            "start": 5,
            "answer": "あげく",
            "acceptedAnswers": [
              "あげく",
              "あげくに",
              "末",
              "末に"
            ],
            "distractors": [
              {
                "text": "うちに",
                "reason": "うちに steht nicht nach der た-Form und bezeichnet keinen Endpunkt nach langem Zögern."
              },
              {
                "text": "とたん",
                "reason": "とたん beschreibt ein plötzliches Ereignis direkt danach und passt nicht zu 散々 und 結局."
              },
              {
                "text": "ついでに",
                "reason": "ついでに bedeutet „bei der Gelegenheit“ und ergibt mit dem enttäuschenden Ergebnis keinen Sinn."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼は上司と口論したあげく、会社を辞めてしまった。",
        "romaji": "Kare wa jōshi to kōron shita ageku, kaisha o yamete shimatta.",
        "german": "Nach einem Streit mit seinem Vorgesetzten hat er am Ende gekündigt."
      },
      {
        "japanese": "長時間の議論のあげく、計画は白紙に戻された。",
        "romaji": "Chōjikan no giron no ageku, keikaku wa hakushi ni modosareta.",
        "german": "Nach stundenlanger Diskussion wurde der Plan schließlich wieder verworfen."
      }
    ],
    "notes": "Im Unterschied zu ～末に, das neutral oder sogar positiv sein kann (悩んだ末に決めた), ist あげく fast immer negativ gefärbt und klingt nach Enttäuschung oder Ärger. Der Hauptsatz beschreibt ein bereits eingetretenes Ergebnis; für Absichten oder Aufforderungen ist あげく ungeeignet.",
    "related": [
      "n2-sue-ni"
    ]
  },
  {
    "id": "n2-ni-saishite",
    "pattern": "～に際して",
    "level": "N2",
    "category": "Partikel",
    "meaning": "anlässlich, bei (einem besonderen Anlass)",
    "explanation": "に際して markiert einen besonderen, meist einmaligen Anlass, bei oder vor dem etwas getan wird: Eröffnung, Vertragsabschluss, Abreise. Sehr formell; typisch für Ansprachen, Anleitungen und Bekanntmachungen. に際し ist noch schriftsprachlicher.",
    "formation": "Nomen + に際して / に際し / に際しての + Nomen; Verb (Wörterbuchform) + に際して",
    "examples": [
      {
        "japanese": "ご利用に際して、以下の注意事項をお読みください。",
        "romaji": "Goriyō ni saishite, ika no chūi jikō o oyomi kudasai.",
        "german": "Bitte lesen Sie vor der Nutzung die folgenden Hinweise.",
        "cloze": {
          "start": 3,
          "answer": "に際して",
          "quiz": {
            "level": "N2",
            "japanese": "ご利用に際して、以下の注意事項をお読みください。",
            "german": "Bitte lesen Sie vor der Nutzung die folgenden Hinweise.",
            "start": 3,
            "answer": "に際して",
            "acceptedAnswers": [
              "に際して",
              "に際し",
              "にあたって",
              "にあたり",
              "の際は",
              "の際には"
            ],
            "distractors": [
              {
                "text": "に対して",
                "reason": "に対して bezeichnet ein Gegenüber oder einen Kontrast, keinen Anlass."
              },
              {
                "text": "にわたって",
                "reason": "にわたって verlangt eine Zeit- oder Raumspanne; ご利用 ist keine Spanne."
              },
              {
                "text": "に応じて",
                "reason": "に応じて bedeutet „entsprechend“; die Hinweise hängen nicht vom Umfang der Nutzung ab."
              }
            ]
          }
        }
      },
      {
        "japanese": "留学するに際して、両親とよく話し合った。",
        "romaji": "Ryūgaku suru ni saishite, ryōshin to yoku hanashiatta.",
        "german": "Vor meinem Auslandsstudium habe ich mich ausführlich mit meinen Eltern besprochen."
      },
      {
        "japanese": "新工場の開設に際し、市長が挨拶を述べた。",
        "romaji": "Shin-kōjō no kaisetsu ni saishi, shichō ga aisatsu o nobeta.",
        "german": "Bei der Eröffnung der neuen Fabrik hielt der Bürgermeister eine Ansprache."
      }
    ],
    "notes": "Ähnlich wie ～にあたって, aber noch förmlicher und stärker auf den Zeitpunkt des Anlasses bezogen; にあたって betont eher die Vorbereitung auf eine Aufgabe. ～際に ist neutraler und auch für Alltägliches möglich (お降りの際に). Für Routinehandlungen wie 食事に際して klingt に際して übertrieben.",
    "related": [
      "n3-sai-ni",
      "n2-ni-atatte"
    ]
  },
  {
    "id": "n2-ni-tsuke",
    "pattern": "～につけ / ～につけて",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "jedes Mal wenn; ob ... oder ...",
    "explanation": "につけ drückt aus, dass ein bestimmter Anlass immer wieder dasselbe Gefühl oder denselben Gedanken auslöst, besonders mit 見る・聞く・思う. Fest: 何かにつけて („bei jeder Gelegenheit“). Als AにつけBにつけ bedeutet es „ob A oder B – in jedem Fall“.",
    "formation": "Verb (Wörterbuchform) + につけ(て) / Nomen + につけ(て); Aにつけ Bにつけ (Gegensatzpaare)",
    "examples": [
      {
        "japanese": "この写真を見るにつけ、故郷のことが思い出される。",
        "romaji": "Kono shashin o miru ni tsuke, kokyō no koto ga omoidasareru.",
        "german": "Jedes Mal, wenn ich dieses Foto sehe, muss ich an meine Heimat denken.",
        "cloze": {
          "start": 7,
          "answer": "につけ",
          "quiz": {
            "level": "N2",
            "japanese": "この写真を見るにつけ、故郷のことが思い出される。",
            "german": "Jedes Mal, wenn ich dieses Foto sehe, muss ich an meine Heimat denken.",
            "start": 7,
            "answer": "につけ",
            "acceptedAnswers": [
              "につけ",
              "につけて",
              "たびに",
              "たび"
            ],
            "distractors": [
              {
                "text": "とたん",
                "reason": "とたん verlangt die た-Form (見たとたん) und beschreibt einen einmaligen Moment, keine Wiederholung."
              },
              {
                "text": "あげく",
                "reason": "あげく steht nach der た-Form und bezeichnet ein schlechtes Endergebnis, keine wiederkehrende Erinnerung."
              },
              {
                "text": "ものの",
                "reason": "ものの ist konzessiv („zwar ..., aber“); zwischen Foto und Erinnerung besteht kein Gegensatz."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼は何かにつけて文句を言う。",
        "romaji": "Kare wa nani ka ni tsukete monku o iu.",
        "german": "Er beschwert sich bei jeder Gelegenheit."
      },
      {
        "japanese": "雨につけ風につけ、母は畑の心配をしている。",
        "romaji": "Ame ni tsuke kaze ni tsuke, haha wa hatake no shinpai o shite iru.",
        "german": "Ob Regen oder Wind – meine Mutter sorgt sich immer um das Feld."
      }
    ],
    "notes": "Anders als ～たびに, das neutral jede Wiederholung zählt, verbindet につけ den Anlass fast immer mit einer inneren Reaktion (思い出す, 感じる, 心配になる); mit reinen Handlungen wie 行くにつけ klingt es unnatürlich. Nicht verwechseln mit ～につれて (proportionale Veränderung: 年をとるにつれて).",
    "related": [
      "n3-tabi-ni",
      "n3-ni-tsurete"
    ]
  },
  {
    "id": "n2-wa-tomokaku",
    "pattern": "～はともかく",
    "level": "N2",
    "category": "Partikel",
    "meaning": "abgesehen von, ... mal beiseite",
    "explanation": "はともかく stellt einen Punkt bewusst zurück, um den wichtigeren hervorzuheben: „X mag sein, wie es will – entscheidend ist Y.“ Oft bei Bewertungen (見た目はともかく味はいい). Neutral bis leicht umgangssprachlich; はともかくとして ist etwas förmlicher.",
    "formation": "Nomen + はともかく(として); Fragesatz + か(どうか) + はともかく",
    "examples": [
      {
        "japanese": "見た目はともかく、味はとてもいい。",
        "romaji": "Mitame wa tomokaku, aji wa totemo ii.",
        "german": "Das Aussehen mal beiseite – der Geschmack ist sehr gut.",
        "cloze": {
          "start": 3,
          "answer": "はともかく",
          "quiz": {
            "level": "N2",
            "japanese": "見た目はともかく、味はとてもいい。",
            "german": "Das Aussehen mal beiseite – der Geschmack ist sehr gut.",
            "start": 3,
            "answer": "はともかく",
            "acceptedAnswers": [
              "はともかく",
              "はともかくとして",
              "はさておき"
            ],
            "distractors": [
              {
                "text": "はおろか",
                "reason": "はおろか steigert zu einem Extrem und verlangt も/さえ, meist mit Verneinung; das passt nicht zu 味はとてもいい."
              },
              {
                "text": "につき",
                "reason": "につき nennt einen formellen Grund („wegen“); das Aussehen ist nicht der Grund für den Geschmack."
              },
              {
                "text": "をめぐって",
                "reason": "をめぐって verlangt einen Streit oder eine Diskussion im Hauptsatz."
              }
            ]
          }
        }
      },
      {
        "japanese": "結果はともかく、最後まで頑張ったことが大切だ。",
        "romaji": "Kekka wa tomokaku, saigo made ganbatta koto ga taisetsu da.",
        "german": "Unabhängig vom Ergebnis – wichtig ist, dass du bis zum Schluss durchgehalten hast."
      },
      {
        "japanese": "実現できるかどうかはともかく、アイデアとしては面白い。",
        "romaji": "Jitsugen dekiru ka dō ka wa tomokaku, aidea to shite wa omoshiroi.",
        "german": "Ob es sich umsetzen lässt, sei dahingestellt – als Idee ist es interessant."
      }
    ],
    "notes": "～はさておき (N1) ist sehr ähnlich, wird aber häufiger zum Themenwechsel benutzt (それはさておき). ～はもちろん bedeutet dagegen „nicht nur X, sondern auch Y“ und schließt X ein, während はともかく X ausklammert. ～ならともかく heißt „wenn es X wäre, ginge es ja noch“.",
    "related": [
      "n1-wasateoite",
      "n2-wa-mochiron",
      "n2-wa-betsu-to-shite"
    ]
  },
  {
    "id": "n2-mo-kamawazu",
    "pattern": "～もかまわず",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "ohne sich um ... zu kümmern, ungeachtet",
    "explanation": "もかまわず beschreibt, dass jemand etwas tut, ohne auf etwas Rücksicht zu nehmen, das man normalerweise beachten würde – Blicke anderer, Kosten, Regen. Meist kritisch aus Sicht des Sprechers über Dritte. Steht nach Nomen oder nach mit の nominalisierten Sätzen.",
    "formation": "Nomen + もかまわず / Verb (einfache Form) + の + もかまわず",
    "examples": [
      {
        "japanese": "彼女は人目もかまわず、大声で泣き出した。",
        "romaji": "Kanojo wa hitome mo kamawazu, ōgoe de nakidashita.",
        "german": "Ohne sich um die Blicke der Leute zu kümmern, fing sie laut an zu weinen.",
        "cloze": {
          "start": 5,
          "answer": "もかまわず",
          "quiz": {
            "level": "N2",
            "japanese": "彼女は人目もかまわず、大声で泣き出した。",
            "german": "Ohne sich um die Blicke der Leute zu kümmern, fing sie laut an zu weinen.",
            "start": 5,
            "answer": "もかまわず",
            "acceptedAnswers": [
              "もかまわず",
              "も気にせず",
              "を気にせず"
            ],
            "distractors": [
              {
                "text": "を問わず",
                "reason": "を問わず steht bei Kategorien wie Alter oder Geschlecht, nicht bei etwas, worauf man Rücksicht nehmen müsste."
              },
              {
                "text": "に沿って",
                "reason": "に沿って bedeutet „entlang, gemäß“; man weint nicht gemäß den Blicken anderer."
              },
              {
                "text": "に応じて",
                "reason": "に応じて bedeutet „entsprechend“ und widerspricht dem rücksichtslosen Verhalten."
              }
            ]
          }
        }
      },
      {
        "japanese": "雨に濡れるのもかまわず、子どもたちは外で遊び続けた。",
        "romaji": "Ame ni nureru no mo kamawazu, kodomotachi wa soto de asobitsuzuketa.",
        "german": "Ohne sich darum zu kümmern, dass sie nass wurden, spielten die Kinder draußen weiter."
      },
      {
        "japanese": "周りの迷惑もかまわず、電車の中で大声で電話する人がいる。",
        "romaji": "Mawari no meiwaku mo kamawazu, densha no naka de ōgoe de denwa suru hito ga iru.",
        "german": "Es gibt Leute, die im Zug laut telefonieren, ohne Rücksicht darauf, dass sie andere stören."
      }
    ],
    "notes": "Im Unterschied zu ～にもかかわらず („obwohl, trotz“), das neutral einen Gegensatz feststellt, betont もかまわず die Rücksichtslosigkeit einer Person. ～を問わず („unabhängig von Kategorien wie Alter“) enthält keine Bewertung. ～をよそに (N1) ist ähnlich, aber schriftsprachlicher.",
    "related": [
      "n3-ni-mo-kakawarazu",
      "n1-wo-yoso-ni"
    ]
  },
  {
    "id": "n2-yara-yara",
    "pattern": "～やら～やら",
    "level": "N2",
    "category": "Partikel",
    "meaning": "unter anderem ... und ...; teils ... teils",
    "explanation": "やら～やら zählt Beispiele aus einer ungeordneten Menge auf und deutet an, dass es noch mehr gab – oft mit dem Gefühl von Chaos, Stress oder gemischten Emotionen (嬉しいやら恥ずかしいやら). Gesprochen und geschrieben; emotionaler als ～とか～とか.",
    "formation": "Nomen / Verb (Wörterbuchform) / い-Adjektiv + やら, Nomen / Verb / い-Adjektiv + やら",
    "examples": [
      {
        "japanese": "引っ越しの準備やら仕事やらで、毎日忙しい。",
        "romaji": "Hikkoshi no junbi yara shigoto yara de, mainichi isogashii.",
        "german": "Mit Umzugsvorbereitungen, Arbeit und allem Möglichen bin ich jeden Tag beschäftigt.",
        "cloze": {
          "start": 7,
          "answer": "やら",
          "quiz": {
            "level": "N2",
            "japanese": "引っ越しの準備やら仕事やらで、毎日忙しい。",
            "german": "Mit Umzugsvorbereitungen, Arbeit und allem Möglichen bin ich jeden Tag beschäftigt.",
            "start": 7,
            "answer": "やら",
            "acceptedAnswers": [
              "やら",
              "や"
            ],
            "distractors": [
              {
                "text": "ばかりか",
                "reason": "ばかりか verlangt im zweiten Glied も oder まで, nicht ein paralleles やら."
              },
              {
                "text": "どころか",
                "reason": "どころか kehrt eine Erwartung ins Gegenteil um; hier werden nur Belastungen aufgezählt."
              },
              {
                "text": "につき",
                "reason": "につき ist eine formelle Begründung und kann nicht Teil einer Aufzählung sein."
              }
            ]
          }
        }
      },
      {
        "japanese": "嬉しいやら恥ずかしいやら、複雑な気持ちだった。",
        "romaji": "Ureshii yara hazukashii yara, fukuzatsu na kimochi datta.",
        "german": "Ich war teils froh, teils verlegen – ein gemischtes Gefühl."
      },
      {
        "japanese": "泣くやら叫ぶやら、会場は大騒ぎになった。",
        "romaji": "Naku yara sakebu yara, kaijō wa ōsawagi ni natta.",
        "german": "Es wurde geweint und geschrien – im Saal herrschte großer Tumult."
      }
    ],
    "notes": "～とか～とか ist neutraler und umgangssprachlicher; ～たり～たり listet Handlungen ohne emotionalen Unterton. Bei やら～やら schwingt dagegen fast immer ein „es war alles zu viel / durcheinander“ mit. Einzelnes やら nach Fragewörtern (何やら, どこへやら) bedeutet dagegen „irgendwie, irgendwo“.",
    "related": [
      "n4-toka",
      "tari-tari",
      "n2-to-iu-ka-to-iu-ka"
    ]
  },
  {
    "id": "n2-kurai-nara",
    "pattern": "～くらいなら / ～ぐらいなら",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "bevor ich ..., lieber ...",
    "explanation": "くらいなら stellt eine sehr unerwünschte Option einer anderen gegenüber, die der Sprecher vorzieht: „Bevor ich X tue, mache ich lieber Y.“ Der Hauptsatz enthält meist ほうがいい, ～たい oder ましだ. Ausdruck einer starken persönlichen Abneigung; gesprochen und geschrieben.",
    "formation": "Verb (Wörterbuchform) + くらいなら / ぐらいなら + ～ほうがいい・ましだ・～たい",
    "examples": [
      {
        "japanese": "あんな会社に戻るくらいなら、転職したほうがましだ。",
        "romaji": "Anna kaisha ni modoru kurai nara, tenshoku shita hō ga mashi da.",
        "german": "Bevor ich zu so einer Firma zurückgehe, wechsle ich lieber den Job.",
        "cloze": {
          "start": 8,
          "answer": "くらいなら",
          "quiz": {
            "level": "N2",
            "japanese": "あんな会社に戻るくらいなら、転職したほうがましだ。",
            "german": "Bevor ich zu so einer Firma zurückgehe, wechsle ich lieber den Job.",
            "start": 8,
            "answer": "くらいなら",
            "acceptedAnswers": [
              "くらいなら",
              "ぐらいなら",
              "よりは",
              "より"
            ],
            "distractors": [
              {
                "text": "ものなら",
                "reason": "ものなら drückt einen kaum erfüllbaren Wunsch aus („wenn ich nur könnte“) und passt nicht zu ましだ."
              },
              {
                "text": "からには",
                "reason": "からには bedeutet „wenn schon, dann auch“ und widerspricht dem Wunsch, nicht zurückzugehen."
              },
              {
                "text": "ばかりに",
                "reason": "ばかりに nennt eine Ursache für ein bedauerliches Ergebnis, keinen Vergleich zweier Optionen."
              }
            ]
          }
        }
      },
      {
        "japanese": "途中でやめるくらいなら、最初からやらないほうがいい。",
        "romaji": "Tochū de yameru kurai nara, saisho kara yaranai hō ga ii.",
        "german": "Wenn du ohnehin mittendrin aufhörst, fang lieber gar nicht erst an."
      },
      {
        "japanese": "人に頼むぐらいなら、自分でやりたい。",
        "romaji": "Hito ni tanomu gurai nara, jibun de yaritai.",
        "german": "Bevor ich jemand anderen darum bitte, mache ich es lieber selbst."
      }
    ],
    "notes": "Anders als das neutrale ～より(は)～ほうがいい drückt くらいなら eine starke Ablehnung der ersten Option aus („das wäre das Allerletzte“). Nicht verwechseln mit ～ものなら (unrealistische Bedingung: 戻れるものなら戻りたい) oder mit bloßem くらい („ungefähr, so sehr“).",
    "related": [
      "n3-kurai-gurai",
      "n1-mononara"
    ]
  },
  {
    "id": "n2-koto-dashi",
    "pattern": "～ことだし",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "da ja (nun einmal) ..., also",
    "explanation": "ことだし nennt einen von mehreren möglichen Gründen, der die folgende Entscheidung, Aufforderung oder den Vorschlag rechtfertigt: „Da ja ..., lass uns ...“. Umgangssprachlich-freundlich; der Hauptsatz enthält oft ～(よ)う, ～ましょう, ～ませんか oder ～ことにする.",
    "formation": "Verb / い-Adjektiv (einfache Form) + ことだし / な-Adjektiv + な + ことだし / Nomen + である + ことだし",
    "examples": [
      {
        "japanese": "雨も止んだことだし、そろそろ出かけようか。",
        "romaji": "Ame mo yanda koto da shi, sorosoro dekakeyō ka.",
        "german": "Jetzt, wo der Regen aufgehört hat – wollen wir langsam los?",
        "cloze": {
          "start": 5,
          "answer": "ことだし",
          "quiz": {
            "level": "N2",
            "japanese": "雨も止んだことだし、そろそろ出かけようか。",
            "german": "Jetzt, wo der Regen aufgehört hat – wollen wir langsam los?",
            "start": 5,
            "answer": "ことだし",
            "acceptedAnswers": [
              "ことだし",
              "し",
              "から",
              "ので"
            ],
            "distractors": [
              {
                "text": "ことに",
                "reason": "ことに steht nur nach Gefühlswörtern (驚いたことに) und begründet keinen Vorschlag."
              },
              {
                "text": "ことなく",
                "reason": "ことなく verlangt die Wörterbuchform und bedeutet „ohne zu“."
              },
              {
                "text": "ものの",
                "reason": "ものの ist konzessiv und kann nicht mit einer Aufforderung wie 出かけようか fortgesetzt werden."
              }
            ]
          }
        }
      },
      {
        "japanese": "皆そろったことだし、会議を始めましょう。",
        "romaji": "Mina sorotta koto da shi, kaigi o hajimemashō.",
        "german": "Da nun alle da sind, fangen wir mit der Besprechung an."
      },
      {
        "japanese": "天気もいいことだし、散歩にでも行きませんか。",
        "romaji": "Tenki mo ii koto da shi, sanpo ni demo ikimasen ka.",
        "german": "Das Wetter ist ja schön – wollen wir nicht einen Spaziergang machen?"
      }
    ],
    "notes": "Im Vergleich zu bloßem ～し klingt ことだし weicher und abwägender. ～ことだから (彼のことだから) stützt dagegen eine Vermutung auf den Charakter einer Person. Der Hauptsatz einer ことだし-Konstruktion ist fast nie eine reine Tatsachenfeststellung, sondern Entschluss, Vorschlag oder Bitte.",
    "related": [
      "n4-shi",
      "n2-koto-dakara"
    ]
  },
  {
    "id": "n2-ta-mono-dewa-nai",
    "pattern": "～たものではない",
    "level": "N2",
    "category": "Verben",
    "meaning": "kann man unmöglich ...; ist unerträglich",
    "explanation": "たものではない (umgangssprachlich たもんじゃない) urteilt stark negativ: Etwas ist so schlecht, dass man es gar nicht erst tun kann – z. B. nicht essen, nicht ansehen. Steht meist mit der Potentialform (食べられた, 見られた). Emotionale, eher gesprochene Sprache.",
    "formation": "Verb (Potentialform, た-Form) + ものではない / もんじゃない",
    "examples": [
      {
        "japanese": "この料理は辛すぎて、とても食べられたものではない。",
        "romaji": "Kono ryōri wa karasugite, totemo taberareta mono de wa nai.",
        "german": "Dieses Gericht ist so scharf, dass man es unmöglich essen kann.",
        "cloze": {
          "start": 17,
          "answer": "たものではない",
          "quiz": {
            "level": "N2",
            "japanese": "この料理は辛すぎて、とても食べられたものではない。",
            "german": "Dieses Gericht ist so scharf, dass man es unmöglich essen kann.",
            "start": 17,
            "answer": "たものではない",
            "acceptedAnswers": [
              "たものではない",
              "たもんじゃない",
              "たものじゃない"
            ],
            "distractors": [
              {
                "text": "たものだ",
                "reason": "たものだ erinnert an Vergangenes („früher habe ich oft ...“) und widerspricht 辛すぎて."
              },
              {
                "text": "たばかりだ",
                "reason": "たばかりだ heißt „gerade erst“ und passt nicht zu とても und dem Urteil über die Schärfe."
              },
              {
                "text": "たどころではない",
                "reason": "どころではない steht nach der Wörterbuchform oder einem Nomen, nicht nach der た-Form."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼の字は汚くて、読めたものではない。",
        "romaji": "Kare no ji wa kitanakute, yometa mono de wa nai.",
        "german": "Seine Handschrift ist so unordentlich, dass man sie unmöglich lesen kann."
      },
      {
        "japanese": "こんな下手な歌、人に聞かせられたもんじゃない。",
        "romaji": "Konna heta na uta, hito ni kikaserareta mon ja nai.",
        "german": "So ein schlechtes Lied kann man unmöglich jemandem vorsingen."
      }
    ],
    "notes": "Nicht verwechseln mit ～ものではない ohne た (Wörterbuchform), das eine Norm ausdrückt („das tut man nicht“: 人の悪口を言うものではない). たものではない ist ein subjektives Urteil über schlechte Qualität. Stärker und emotionaler als ～わけがない oder ～っこない.",
    "related": [
      "n2-mono-dewa-nai",
      "n3-kkonai"
    ]
  },
  {
    "id": "n2-ka-nai-ka-no-uchi-ni",
    "pattern": "～か～ないかのうちに",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "kaum dass ..., (fast) im selben Moment",
    "explanation": "か～ないかのうちに beschreibt, dass die zweite Handlung schon beginnt, als die erste gerade erst (oder noch nicht ganz) abgeschlossen ist: „Kaum hatte ..., schon ...“. Dasselbe Verb steht zweimal. Schriftlich und erzählend; Hauptsatz meist in der Vergangenheit.",
    "formation": "Verb (Wörterbuchform/た-Form) + か + dasselbe Verb (ない-Form) + かのうちに",
    "examples": [
      {
        "japanese": "ベルが鳴るか鳴らないかのうちに、生徒たちは教室を飛び出した。",
        "romaji": "Beru ga naru ka naranai ka no uchi ni, seitotachi wa kyōshitsu o tobidashita.",
        "german": "Die Glocke hatte kaum zu läuten begonnen, da stürmten die Schüler schon aus dem Klassenzimmer.",
        "cloze": {
          "start": 5,
          "answer": "か鳴らないかのうちに",
          "quiz": {
            "level": "N2",
            "japanese": "ベルが鳴るか鳴らないかのうちに、生徒たちは教室を飛び出した。",
            "german": "Die Glocke hatte kaum zu läuten begonnen, da stürmten die Schüler schon aus dem Klassenzimmer.",
            "start": 5,
            "answer": "か鳴らないかのうちに",
            "acceptedAnswers": [
              "か鳴らないかのうちに"
            ],
            "distractors": [
              {
                "text": "か鳴らないうちに",
                "reason": "Die Konstruktion braucht das zweite か vor のうちに."
              },
              {
                "text": "か鳴らないかのあまり",
                "reason": "あまり drückt ein Übermaß aus („vor lauter“), keine zeitliche Nähe."
              },
              {
                "text": "か鳴らないかのたびに",
                "reason": "たびに bezeichnet Wiederholung („jedes Mal“), nicht einen einzigen Moment."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼は横になるかならないかのうちに眠ってしまった。",
        "romaji": "Kare wa yoko ni naru ka naranai ka no uchi ni nemutte shimatta.",
        "german": "Kaum hatte er sich hingelegt, war er schon eingeschlafen."
      },
      {
        "japanese": "電車が止まったか止まらないかのうちに、乗客がドアに押し寄せた。",
        "romaji": "Densha ga tomatta ka tomaranai ka no uchi ni, jōkyaku ga doa ni oshiyoseta.",
        "german": "Kaum war der Zug zum Stehen gekommen, drängten die Fahrgäste zur Tür."
      }
    ],
    "notes": "Im Vergleich zu ～たとたん (etwas Überraschendes passiert direkt danach) betont か～ないかのうちに, dass die erste Handlung noch nicht einmal ganz abgeschlossen ist. ～や否や (N1) ist noch schriftsprachlicher. Der Hauptsatz enthält weder Absicht noch Aufforderung.",
    "related": [
      "n3-totan",
      "n1-ya-inaya"
    ]
  },
  {
    "id": "n2-ni-soui-nai",
    "pattern": "～に相違ない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "zweifellos, ganz sicher",
    "explanation": "に相違ない drückt eine auf Indizien gestützte, feste Überzeugung aus: „Es kann nicht anders sein.“ Bedeutungsgleich mit ～に違いない, aber deutlich schriftsprachlicher und steifer – typisch für Berichte, Kriminalromane, Nachrichten und formelle Schreiben.",
    "formation": "Verb / い-Adjektiv (einfache Form) + に相違ない / な-Adjektiv・Nomen + (である) + に相違ない",
    "examples": [
      {
        "japanese": "現場に残された指紋から見て、犯人は彼に相違ない。",
        "romaji": "Genba ni nokosareta shimon kara mite, hannin wa kare ni sōi nai.",
        "german": "Nach den am Tatort gefundenen Fingerabdrücken ist er zweifellos der Täter.",
        "cloze": {
          "start": 18,
          "answer": "に相違ない",
          "quiz": {
            "level": "N2",
            "japanese": "現場に残された指紋から見て、犯人は彼に相違ない。",
            "german": "Nach den am Tatort gefundenen Fingerabdrücken ist er zweifellos der Täter.",
            "start": 18,
            "answer": "に相違ない",
            "acceptedAnswers": [
              "に相違ない",
              "に違いない",
              "に決まっている"
            ],
            "distractors": [
              {
                "text": "に過ぎない",
                "reason": "に過ぎない spielt etwas herunter („nur“) und drückt keine Gewissheit aus."
              },
              {
                "text": "にかかわらず",
                "reason": "にかかわらず bedeutet „unabhängig von“ und kann keinen Satz abschließen."
              },
              {
                "text": "に越したことはない",
                "reason": "に越したことはない bedeutet „am besten wäre“ und passt nicht zur Schlussfolgerung aus Beweisen."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼の実力なら、合格するに相違ない。",
        "romaji": "Kare no jitsuryoku nara, gōkaku suru ni sōi nai.",
        "german": "Bei seinen Fähigkeiten wird er die Prüfung zweifellos bestehen."
      },
      {
        "japanese": "両者の間には何らかの取引があったに相違ない。",
        "romaji": "Ryōsha no aida ni wa nanraka no torihiki ga atta ni sōi nai.",
        "german": "Zwischen beiden Seiten muss es zweifellos irgendeine Absprache gegeben haben."
      }
    ],
    "notes": "Inhaltlich wie ～に違いない (N3), im Alltagsgespräch wirkt に相違ない aber gestelzt. ～に決まっている ist dagegen umgangssprachlich und subjektiver. In offiziellen Formularen begegnet man der verwandten Formel 上記の通り相違ありません („Die obigen Angaben sind korrekt“).",
    "related": [
      "n3-ni-chigainai",
      "n3-ni-kimatte-iru"
    ]
  },
  {
    "id": "n2-ni-mukete",
    "pattern": "～に向けて",
    "level": "N2",
    "category": "Partikel",
    "meaning": "auf ... hin, mit Blick auf; an ... gerichtet",
    "explanation": "に向けて nennt ein Ziel, auf das eine Handlung ausgerichtet ist – zeitlich (Olympia, Prüfung), inhaltlich (Lösung, Wiederaufbau) oder als Adressat (若者に向けて発信する). Häufig in Nachrichten, Reden und Firmensprache; attributiv als に向けた + Nomen.",
    "formation": "Nomen + に向けて / に向け / に向けた + Nomen",
    "examples": [
      {
        "japanese": "来月の試合に向けて、毎日練習している。",
        "romaji": "Raigetsu no shiai ni mukete, mainichi renshū shite iru.",
        "german": "Mit Blick auf das Spiel nächsten Monat trainiere ich jeden Tag.",
        "cloze": {
          "start": 5,
          "answer": "に向けて",
          "quiz": {
            "level": "N2",
            "japanese": "来月の試合に向けて、毎日練習している。",
            "german": "Mit Blick auf das Spiel nächsten Monat trainiere ich jeden Tag.",
            "start": 5,
            "answer": "に向けて",
            "acceptedAnswers": [
              "に向けて",
              "に向け",
              "に備えて"
            ],
            "distractors": [
              {
                "text": "にわたって",
                "reason": "にわたって verlangt eine Zeit- oder Raumspanne; ein einzelnes Spiel ist keine Spanne."
              },
              {
                "text": "に沿って",
                "reason": "に沿って bedeutet „entlang, gemäß“ (Plan, Richtlinie), nicht „mit Blick auf ein Ereignis“."
              },
              {
                "text": "に反して",
                "reason": "に反して bedeutet „entgegen“ und ergibt mit dem Training keinen Sinn."
              }
            ]
          }
        }
      },
      {
        "japanese": "政府は問題の解決に向けて、新たな対策を発表した。",
        "romaji": "Seifu wa mondai no kaiketsu ni mukete, arata na taisaku o happyō shita.",
        "german": "Die Regierung hat neue Maßnahmen zur Lösung des Problems angekündigt."
      },
      {
        "japanese": "社長は社員に向けてメッセージを送った。",
        "romaji": "Shachō wa shain ni mukete messēji o okutta.",
        "german": "Der Firmenchef richtete eine Botschaft an die Mitarbeiter."
      }
    ],
    "notes": "～に向かって beschreibt eher eine physische Richtung oder Haltung (海に向かって叫ぶ), に向けて dagegen ein angestrebtes Ziel oder eine Zielgruppe. ～向け (N3) ist ein Suffix für Zielgruppen (子供向けの本) und steht direkt am Nomen ohne に.",
    "related": [
      "n3-muke",
      "n2-ni-atatte"
    ]
  },
  {
    "id": "n2-wo-nozoite",
    "pattern": "～を除いて",
    "level": "N2",
    "category": "Partikel",
    "meaning": "außer, mit Ausnahme von",
    "explanation": "を除いて schließt einen Fall ausdrücklich aus: „alle/immer – nur X nicht“. Förmlicher als ～以外(は) und häufig in Regeln, Bekanntmachungen, Wetterberichten und Statistiken. Oft mit Allaussagen wie 全員, 毎日 oder mit Verneinung. Attributiv: を除く + Nomen.",
    "formation": "Nomen + を除いて / を除き / を除く + Nomen / を除けば",
    "examples": [
      {
        "japanese": "日曜日を除いて、毎日営業しています。",
        "romaji": "Nichiyōbi o nozoite, mainichi eigyō shite imasu.",
        "german": "Außer sonntags haben wir täglich geöffnet.",
        "cloze": {
          "start": 3,
          "answer": "を除いて",
          "quiz": {
            "level": "N2",
            "japanese": "日曜日を除いて、毎日営業しています。",
            "german": "Außer sonntags haben wir täglich geöffnet.",
            "start": 3,
            "answer": "を除いて",
            "acceptedAnswers": [
              "を除いて",
              "を除き",
              "以外",
              "以外は"
            ],
            "distractors": [
              {
                "text": "を問わず",
                "reason": "を問わず steht bei einer Kategorie (曜日を問わず), nicht bei einem einzelnen Tag."
              },
              {
                "text": "に限って",
                "reason": "に限って hebt einen Fall als „ausgerechnet/nur“ hervor und widerspricht 毎日."
              },
              {
                "text": "をめぐって",
                "reason": "をめぐって verlangt einen Streit oder eine Diskussion, keine Öffnungszeiten."
              }
            ]
          }
        }
      },
      {
        "japanese": "一人を除いて、全員が賛成した。",
        "romaji": "Hitori o nozoite, zen'in ga sansei shita.",
        "german": "Bis auf eine Person haben alle zugestimmt."
      },
      {
        "japanese": "一部の地域を除き、明日は晴れるでしょう。",
        "romaji": "Ichibu no chiiki o nozoki, ashita wa hareru deshō.",
        "german": "Mit Ausnahme einiger Regionen wird es morgen sonnig."
      }
    ],
    "notes": "Bedeutungsgleich mit ～以外(は), aber formeller. ～を抜きにして (N2) bedeutet „ohne X zu berücksichtigen/einzubeziehen“ und betont das Weglassen eines eigentlich nötigen Elements, nicht eine Ausnahme von einer Regel. を除けば leitet oft eine Einschränkung ein: 値段を除けば完璧だ.",
    "related": [
      "n2-nuki-ni-shite",
      "n2-ni-kagirazu",
      "n2-wa-betsu-to-shite"
    ]
  },
  {
    "id": "n2-wo-hajime-to-suru",
    "pattern": "～をはじめとする / ～をはじめとして",
    "level": "N2",
    "category": "Partikel",
    "meaning": "allen voran ..., angefangen mit ... (und weitere)",
    "explanation": "をはじめとする nennt ein repräsentatives oder besonders wichtiges Beispiel und deutet eine größere Gruppe an: „X und viele andere“. Attributiv vor Nomen (をはじめとする + Nomen), adverbial als をはじめとして. Förmlicher als ～をはじめ; typisch für Nachrichten, Reden und Firmentexte.",
    "formation": "Nomen + をはじめとする / をはじめとした + Nomen; Nomen + をはじめとして、～",
    "examples": [
      {
        "japanese": "東京をはじめとする大都市では、家賃が上がり続けている。",
        "romaji": "Tōkyō o hajime to suru daitoshi de wa, yachin ga agaritsuzukete iru.",
        "german": "In Großstädten, allen voran Tokio, steigen die Mieten weiter.",
        "cloze": {
          "start": 2,
          "answer": "をはじめとする",
          "quiz": {
            "level": "N2",
            "japanese": "東京をはじめとする大都市では、家賃が上がり続けている。",
            "german": "In Großstädten, allen voran Tokio, steigen die Mieten weiter.",
            "start": 2,
            "answer": "をはじめとする",
            "acceptedAnswers": [
              "をはじめとする",
              "をはじめとした",
              "などの"
            ],
            "distractors": [
              {
                "text": "を中心に",
                "reason": "Vor einem Nomen bräuchte es を中心とする; を中心に ist adverbial."
              },
              {
                "text": "をめぐって",
                "reason": "をめぐって („um ... herum streiten“) kann nicht direkt vor 大都市 stehen."
              },
              {
                "text": "をはじめて",
                "reason": "はじめて bedeutet „zum ersten Mal“ und verbindet kein Beispiel mit einem Nomen."
              }
            ]
          }
        }
      },
      {
        "japanese": "校長先生をはじめとして、多くの先生方が卒業式に出席した。",
        "romaji": "Kōchō-sensei o hajime to shite, ōku no sensei-gata ga sotsugyōshiki ni shusseki shita.",
        "german": "Allen voran der Schulleiter nahmen viele Lehrkräfte an der Abschlussfeier teil."
      },
      {
        "japanese": "寿司をはじめとする日本料理は、海外でも人気が高い。",
        "romaji": "Sushi o hajime to suru Nihon ryōri wa, kaigai de mo ninki ga takai.",
        "german": "Die japanische Küche, allen voran Sushi, ist auch im Ausland sehr beliebt."
      }
    ],
    "notes": "～をはじめ (N3) ist die kürzere, etwas weniger förmliche Form mit derselben Bedeutung. Das genannte Beispiel muss typisch oder herausragend für die Gruppe sein. Unterschied zu ～を中心に: Dieses beschreibt einen räumlichen oder thematischen Mittelpunkt, nicht das erste Glied einer Aufzählung.",
    "related": [
      "n3-o-hajime",
      "n3-o-chushin-ni"
    ]
  },
  {
    "id": "n2-te-miseru",
    "pattern": "～てみせる",
    "level": "N2",
    "category": "Verben",
    "meaning": "vorführen; es allen zeigen, fest entschlossen sein",
    "explanation": "てみせる bedeutet 1) etwas vorführen oder demonstrativ eine Haltung zeigen, 2) mit starker Entschlossenheit ankündigen, etwas zu schaffen – „Das werde ich euch beweisen!“. Bedeutung 2 steht in der Wörterbuchform, oft mit 必ず oder きっと.",
    "formation": "Verb (て-Form) + みせる",
    "examples": [
      {
        "japanese": "次の試験では必ず合格してみせる。",
        "romaji": "Tsugi no shiken de wa kanarazu gōkaku shite miseru.",
        "german": "Die nächste Prüfung bestehe ich auf jeden Fall – das werde ich allen zeigen.",
        "cloze": {
          "start": 11,
          "answer": "てみせる",
          "quiz": {
            "level": "N2",
            "japanese": "次の試験では必ず合格してみせる。",
            "german": "Die nächste Prüfung bestehe ich auf jeden Fall – das werde ich allen zeigen.",
            "start": 11,
            "answer": "てみせる",
            "acceptedAnswers": [
              "てみせる",
              "てみせます"
            ],
            "distractors": [
              {
                "text": "てある",
                "reason": "てある verlangt ein transitives Verb und beschreibt einen Zustand, keinen Entschluss."
              },
              {
                "text": "ておく",
                "reason": "ておく bedeutet „im Voraus erledigen“ und passt nicht zum Bestehen einer Prüfung."
              },
              {
                "text": "てばかりいる",
                "reason": "てばかりいる beschreibt eine ständige Gewohnheit und passt nicht zu 次の試験 und 必ず."
              }
            ]
          }
        }
      },
      {
        "japanese": "先生は実際に料理を作ってみせた。",
        "romaji": "Sensei wa jissai ni ryōri o tsukutte miseta.",
        "german": "Die Lehrerin hat das Kochen praktisch vorgeführt."
      },
      {
        "japanese": "彼は平気な顔をしてみせたが、本当は怖かったはずだ。",
        "romaji": "Kare wa heiki na kao o shite miseta ga, hontō wa kowakatta hazu da.",
        "german": "Er gab sich gelassen, aber in Wahrheit hatte er sicher Angst."
      }
    ],
    "notes": "Nicht verwechseln mit ～てみる („ausprobieren“): てみる ist offen im Ergebnis, てみせる in Bedeutung 2 dagegen eine selbstbewusste Ankündigung gegenüber anderen. Die Entschlossenheitsbedeutung ist auf die 1. Person beschränkt; みせる setzt immer ein (gedachtes) Publikum voraus.",
    "related": [
      "te-miru"
    ]
  },
  {
    "id": "n2-ni-shitara",
    "pattern": "～にしたら / ～にすれば",
    "level": "N2",
    "category": "Partikel",
    "meaning": "aus der Sicht von, für (jemanden)",
    "explanation": "にしたら/にすれば versetzt sich in die Lage einer Person oder Gruppe und beschreibt deren Gefühle oder Sichtweise: „Für X ist das (sicher) ...“. Meist über andere Menschen, oft mit Vermutung (だろう). Neutral; にしてみれば betont das Hineinversetzen noch stärker.",
    "formation": "Nomen (Person/Gruppe) + にしたら / にすれば / にしてみれば",
    "examples": [
      {
        "japanese": "子どもにしたら、毎日の塾は大変だろう。",
        "romaji": "Kodomo ni shitara, mainichi no juku wa taihen darō.",
        "german": "Für die Kinder ist die tägliche Nachhilfeschule bestimmt anstrengend.",
        "cloze": {
          "start": 3,
          "answer": "にしたら",
          "quiz": {
            "level": "N2",
            "japanese": "子どもにしたら、毎日の塾は大変だろう。",
            "german": "Für die Kinder ist die tägliche Nachhilfeschule bestimmt anstrengend.",
            "start": 3,
            "answer": "にしたら",
            "acceptedAnswers": [
              "にしたら",
              "にすれば",
              "にしてみれば",
              "にしてみたら",
              "にとって",
              "にとっては"
            ],
            "distractors": [
              {
                "text": "にしては",
                "reason": "にしては drückt eine Abweichung von der Erwartung aus („dafür, dass es Kinder sind“), keine Perspektive."
              },
              {
                "text": "に対して",
                "reason": "に対して bezeichnet ein Gegenüber; die Nachhilfeschule wird nicht gegenüber den Kindern bewertet."
              },
              {
                "text": "にかけては",
                "reason": "にかけては verlangt ein Fachgebiet, in dem jemand hervorragend ist."
              }
            ]
          }
        }
      },
      {
        "japanese": "親にすれば、子どもの将来が一番の心配なのだ。",
        "romaji": "Oya ni sureba, kodomo no shōrai ga ichiban no shinpai na no da.",
        "german": "Für Eltern ist die Zukunft ihrer Kinder nun einmal die größte Sorge."
      },
      {
        "japanese": "観光客にしたら便利なサービスでも、住民にとっては迷惑な場合がある。",
        "romaji": "Kankōkyaku ni shitara benri na sābisu de mo, jūmin ni totte wa meiwaku na baai ga aru.",
        "german": "Auch ein Service, der für Touristen praktisch ist, kann für die Anwohner lästig sein."
      }
    ],
    "notes": "～にとって beschreibt eine allgemeine Bewertung (für X wichtig/schwierig) und wird für Sachen und Personen verwendet; にしたら betont das Mitfühlen mit einer Person und steht fast nur bei Menschen. Nicht verwechseln mit ～にしては („dafür, dass ...“) oder mit ～としたら (hypothetische Bedingung).",
    "related": [
      "n4-ni-totte",
      "n1-kara-suru-to"
    ]
  },
  {
    "id": "n2-nai-kagiri",
    "pattern": "～ないかぎり / ～ない限り",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "solange nicht, außer wenn",
    "explanation": "ないかぎり nennt die einzige Bedingung, unter der sich eine Lage ändern würde: „Solange X nicht passiert, bleibt es bei Y.“ Der Hauptsatz beschreibt meist etwas Negatives oder Unveränderliches. Neutral bis formell; typisch in Warnungen, Regeln und Einschätzungen.",
    "formation": "Verb (ない-Form) + かぎり / 限り; Nomen + でない限り",
    "examples": [
      {
        "japanese": "本人が努力しないかぎり、成績は上がらない。",
        "romaji": "Honnin ga doryoku shinai kagiri, seiseki wa agaranai.",
        "german": "Solange er sich nicht selbst anstrengt, werden seine Noten nicht besser.",
        "cloze": {
          "start": 6,
          "answer": "ないかぎり",
          "quiz": {
            "level": "N2",
            "japanese": "本人が努力しないかぎり、成績は上がらない。",
            "german": "Solange er sich nicht selbst anstrengt, werden seine Noten nicht besser.",
            "start": 6,
            "answer": "ないかぎり",
            "acceptedAnswers": [
              "ないかぎり",
              "ない限り",
              "なければ",
              "ないと",
              "ないことには"
            ],
            "distractors": [
              {
                "text": "ないものの",
                "reason": "ないものの ist konzessiv („zwar nicht ..., aber“); zwischen Nicht-Anstrengen und schlechten Noten besteht kein Gegensatz."
              },
              {
                "text": "ないとたん",
                "reason": "とたん verlangt die た-Form eines bejahten Verbs und beschreibt einen Moment, keine Bedingung."
              },
              {
                "text": "ないついでに",
                "reason": "ついでに verbindet eine Nebenhandlung mit einer Haupthandlung; ein Unterlassen bietet keine „Gelegenheit“."
              }
            ]
          }
        }
      },
      {
        "japanese": "雨が降らない限り、試合は予定通り行われる。",
        "romaji": "Ame ga furanai kagiri, shiai wa yotei-dōri okonawareru.",
        "german": "Sofern es nicht regnet, findet das Spiel wie geplant statt."
      },
      {
        "japanese": "緊急の場合でない限り、この番号には電話しないでください。",
        "romaji": "Kinkyū no baai de nai kagiri, kono bangō ni wa denwa shinaide kudasai.",
        "german": "Rufen Sie diese Nummer bitte nur in Notfällen an."
      }
    ],
    "notes": "～ないことには (N3) ist ähnlich, aber der Hauptsatz ist dort fast immer negativ („ohne X geht es nicht“). ないかぎり kann auch einen positiven Hauptsatz haben (雨が降らない限り行われる). Das bejahte ～限り (N3) bedeutet dagegen „solange/soweit“: 元気な限り働きたい.",
    "related": [
      "n3-kagiri",
      "n3-nai-koto-ni-wa"
    ]
  },
  {
    "id": "n2-koto-ni-wa",
    "pattern": "～ことに(は)",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "zu meiner (Überraschung/Freude ...)",
    "explanation": "ことに(は) stellt ein Gefühl des Sprechers voran, bevor der eigentliche Sachverhalt folgt: 驚いたことに = „Zu meiner Überraschung ...“. Nur mit Gefühlsadjektiven oder -verben (嬉しい, 残念な, 驚いた, 困った). Eher schriftlich, aber auch in Reden und Erzählungen häufig.",
    "formation": "い-Adjektiv + ことに(は) / な-Adjektiv + な + ことに(は) / Verb (た-Form) + ことに(は)",
    "examples": [
      {
        "japanese": "驚いたことに、彼はもう結婚していた。",
        "romaji": "Odoroita koto ni, kare wa mō kekkon shite ita.",
        "german": "Zu meiner Überraschung war er bereits verheiratet.",
        "cloze": {
          "start": 3,
          "answer": "ことに",
          "quiz": {
            "level": "N2",
            "japanese": "驚いたことに、彼はもう結婚していた。",
            "german": "Zu meiner Überraschung war er bereits verheiratet.",
            "start": 3,
            "answer": "ことに",
            "acceptedAnswers": [
              "ことに",
              "ことには"
            ],
            "distractors": [
              {
                "text": "ことで",
                "reason": "ことで nennt eine Ursache oder ein Mittel; die Überraschung hat die Heirat nicht verursacht."
              },
              {
                "text": "ことから",
                "reason": "ことから leitet eine Schlussfolgerung aus einer Tatsache ab, nicht aus einem Gefühl."
              },
              {
                "text": "ことなく",
                "reason": "ことなく verlangt die Wörterbuchform und bedeutet „ohne zu“."
              }
            ]
          }
        }
      },
      {
        "japanese": "残念なことに、そのコンサートは中止になった。",
        "romaji": "Zannen na koto ni, sono konsāto wa chūshi ni natta.",
        "german": "Leider wurde das Konzert abgesagt."
      },
      {
        "japanese": "嬉しいことには、娘が第一志望の大学に合格した。",
        "romaji": "Ureshii koto ni wa, musume ga daiichi shibō no daigaku ni gōkaku shita.",
        "german": "Zu meiner Freude hat meine Tochter die Aufnahmeprüfung für ihre Wunschuniversität bestanden."
      }
    ],
    "notes": "Die Konstruktion drückt immer die Haltung des Sprechers aus, nicht die einer dritten Person. Nicht verwechseln mit ～ことか (N2, Ausruf: どんなに嬉しいことか) oder mit ～ことにする/～ことになる. Im Deutschen entspricht es oft einem Adverb wie „leider“, „glücklicherweise“ oder „erstaunlicherweise“.",
    "related": [
      "n2-koto-ka"
    ]
  },
  {
    "id": "n2-uchi-ni-hairanai",
    "pattern": "～うちに入らない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "zählt nicht als, kann man kaum ... nennen",
    "explanation": "うちに入らない spielt etwas herunter: Es erfüllt nicht die Kriterien, um als X zu gelten – „Das ist doch kein richtiges X.“ Oft bei Mengen oder Leistungen (料理, 運動, 残業), bescheiden oder abwertend. Umgangssprachlich; うち bedeutet hier „Kreis, Bereich“.",
    "formation": "Nomen + の + うちに入らない / い-Adjektiv・Verb (Wörterbuchform) + うちに入らない",
    "examples": [
      {
        "japanese": "30分歩くくらいでは、運動のうちに入らない。",
        "romaji": "Sanjuppun aruku kurai de wa, undō no uchi ni hairanai.",
        "german": "Eine halbe Stunde Spazierengehen zählt doch nicht als Sport.",
        "cloze": {
          "start": 14,
          "answer": "うちに入らない",
          "quiz": {
            "level": "N2",
            "japanese": "30分歩くくらいでは、運動のうちに入らない。",
            "german": "Eine halbe Stunde Spazierengehen zählt doch nicht als Sport.",
            "start": 14,
            "answer": "うちに入らない",
            "acceptedAnswers": [
              "うちに入らない",
              "うちには入らない"
            ],
            "distractors": [
              {
                "text": "うちに入る",
                "reason": "Die bejahte Form widerspricht くらいでは („nur so wenig“)."
              },
              {
                "text": "に過ぎない",
                "reason": "に過ぎない steht direkt nach dem Nomen, nicht nach の."
              },
              {
                "text": "最中だ",
                "reason": "最中だ bedeutet „mitten dabei“ und passt nicht zur Bewertung mit くらいでは."
              }
            ]
          }
        }
      },
      {
        "japanese": "私の料理なんて、料理のうちに入りません。",
        "romaji": "Watashi no ryōri nante, ryōri no uchi ni hairimasen.",
        "german": "Was ich koche, kann man eigentlich gar nicht Kochen nennen."
      },
      {
        "japanese": "この程度の寒さは、寒いうちに入らない。",
        "romaji": "Kono teido no samusa wa, samui uchi ni hairanai.",
        "german": "So eine Kälte zählt doch noch nicht als kalt."
      }
    ],
    "notes": "Anders als ～に過ぎない („nichts weiter als“), das nüchtern einstuft, drückt うちに入らない aus, dass etwas die Schwelle einer Kategorie gar nicht erreicht. Nicht verwechseln mit ～うちに (N3, „während, solange“: 若いうちに).",
    "related": [
      "n2-ni-suginai",
      "n3-uchi-ni"
    ]
  },
  {
    "id": "n2-kara-iu-to",
    "pattern": "～からいうと / ～からいえば / ～からいって",
    "level": "N2",
    "category": "Partikel",
    "meaning": "vom Standpunkt ... aus, gemessen an",
    "explanation": "からいうと nennt den Maßstab oder Standpunkt, nach dem geurteilt wird: Erfahrung, Position, Daten, Fachgebiet. „Von X her gesehen ist ...“. Neutral bis formell; からいって klingt etwas kategorischer. Steht nicht direkt nach Personen (nicht: 私からいうと).",
    "formation": "Nomen + からいうと / からいえば / からいって",
    "examples": [
      {
        "japanese": "私の立場からいうと、その案には賛成できない。",
        "romaji": "Watashi no tachiba kara iu to, sono an ni wa sansei dekinai.",
        "german": "Von meiner Position aus kann ich dem Vorschlag nicht zustimmen.",
        "cloze": {
          "start": 4,
          "answer": "からいうと",
          "quiz": {
            "level": "N2",
            "japanese": "私の立場からいうと、その案には賛成できない。",
            "german": "Von meiner Position aus kann ich dem Vorschlag nicht zustimmen.",
            "start": 4,
            "answer": "からいうと",
            "acceptedAnswers": [
              "からいうと",
              "からいえば",
              "からいって",
              "から言うと",
              "から言えば",
              "からすると",
              "からすれば",
              "から見ると",
              "から見れば"
            ],
            "distractors": [
              {
                "text": "によると",
                "reason": "によると nennt eine Informationsquelle („laut“), keinen Standpunkt für ein eigenes Urteil."
              },
              {
                "text": "をめぐって",
                "reason": "をめぐって verlangt einen Streitpunkt, keinen Beurteilungsmaßstab."
              },
              {
                "text": "にかけては",
                "reason": "にかけては verlangt ein Gebiet, in dem jemand besonders gut ist."
              }
            ]
          }
        }
      },
      {
        "japanese": "実力からいえば、彼がチームで一番だ。",
        "romaji": "Jitsuryoku kara ieba, kare ga chīmu de ichiban da.",
        "german": "Was das Können angeht, ist er der Beste im Team."
      },
      {
        "japanese": "このデータからいって、計画が失敗する可能性は高い。",
        "romaji": "Kono dēta kara itte, keikaku ga shippai suru kanōsei wa takai.",
        "german": "Nach diesen Daten zu urteilen, ist die Wahrscheinlichkeit hoch, dass der Plan scheitert."
      }
    ],
    "notes": "～からすると/～から見ると sind fast austauschbar, können aber auch direkt nach Personen stehen (私からすると). からいうと verlangt dagegen einen abstrakten Standpunkt (立場, 点, 経験). Nicht verwechseln mit ～によると („laut“), das eine Informationsquelle nennt, keinen Beurteilungsmaßstab.",
    "related": [
      "n1-kara-suru-to",
      "n2-kara-miru-to"
    ]
  },
  {
    "id": "n2-bakari-da",
    "pattern": "～ばかりだ",
    "level": "N2",
    "category": "Verben",
    "meaning": "wird immer nur (schlimmer), nimmt ständig zu",
    "explanation": "ばかりだ nach einem Veränderungsverb beschreibt eine Entwicklung, die unaufhaltsam in eine Richtung weitergeht – fast immer zum Schlechteren: 悪くなるばかりだ. Der Sprecher klingt besorgt oder resigniert. Neutral bis schriftlich; auch im Nachrichtenstil.",
    "formation": "Verb (Wörterbuchform, Veränderungsverb) + ばかりだ",
    "examples": [
      {
        "japanese": "薬を飲んでいるのに、症状は悪くなるばかりだ。",
        "romaji": "Kusuri o nonde iru no ni, shōjō wa waruku naru bakari da.",
        "german": "Obwohl ich Medikamente nehme, werden die Symptome immer nur schlimmer.",
        "cloze": {
          "start": 17,
          "answer": "ばかりだ",
          "quiz": {
            "level": "N2",
            "japanese": "薬を飲んでいるのに、症状は悪くなるばかりだ。",
            "german": "Obwohl ich Medikamente nehme, werden die Symptome immer nur schlimmer.",
            "start": 17,
            "answer": "ばかりだ",
            "acceptedAnswers": [
              "ばかりだ",
              "一方だ"
            ],
            "distractors": [
              {
                "text": "べきだ",
                "reason": "べきだ drückt eine Pflicht aus; Symptome „sollen“ nicht schlimmer werden."
              },
              {
                "text": "ことはない",
                "reason": "ことはない bedeutet „es ist nicht nötig“ und ergibt mit のに keinen Sinn."
              },
              {
                "text": "つもりだ",
                "reason": "つもりだ drückt eine Absicht aus; Symptome haben keinen Willen."
              }
            ]
          }
        }
      },
      {
        "japanese": "この町の人口は減るばかりだ。",
        "romaji": "Kono machi no jinkō wa heru bakari da.",
        "german": "Die Bevölkerung dieser Stadt schrumpft immer weiter."
      },
      {
        "japanese": "話し合いは進まず、両国の対立は深まるばかりだった。",
        "romaji": "Hanashiai wa susumazu, ryōkoku no tairitsu wa fukamaru bakari datta.",
        "german": "Die Gespräche kamen nicht voran, und der Konflikt zwischen den beiden Ländern verschärfte sich immer mehr."
      }
    ],
    "notes": "Fast gleichbedeutend mit ～一方だ, doch ばかりだ ist noch stärker auf negative Entwicklungen festgelegt; 一方だ kann auch neutral sein (利用者は増える一方だ). Nicht verwechseln mit ～ばかり (N4, „nur, nichts als“), ～たばかり („gerade erst“) oder ～んばかり (N1, „als ob gleich“).",
    "related": [
      "n2-ippou-da",
      "n4-bakari-p"
    ]
  },
  {
    "id": "n2-mo-nara-mo",
    "pattern": "～も～なら～も",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "X ist nicht besser als Y; beide sind gleich (schlecht)",
    "explanation": "AもAならBもB kritisiert zwei Beteiligte gleichermaßen: „A ist nicht besser als B“ – beide sind im Unrecht. In der festen Form wird dasselbe Nomen wiederholt (親も親なら子も子だ). Umgangssprachlich und deutlich tadelnd.",
    "formation": "Nomen A + も + Nomen A + なら + Nomen B + も + Nomen B + だ",
    "examples": [
      {
        "japanese": "約束を破る夫も夫なら、黙っている妻も妻だ。",
        "romaji": "Yakusoku o yaburu otto mo otto nara, damatte iru tsuma mo tsuma da.",
        "german": "Der Mann bricht sein Versprechen, aber die Frau, die dazu schweigt, ist auch nicht besser.",
        "cloze": {
          "start": 8,
          "answer": "なら",
          "quiz": {
            "level": "N2",
            "japanese": "約束を破る夫も夫なら、黙っている妻も妻だ。",
            "german": "Der Mann bricht sein Versprechen, aber die Frau, die dazu schweigt, ist auch nicht besser.",
            "start": 8,
            "answer": "なら",
            "acceptedAnswers": [
              "なら",
              "だし"
            ],
            "distractors": [
              {
                "text": "から",
                "reason": "から kann nicht an die Wiederholung 夫も夫 angeschlossen werden; es fehlt die Kopula."
              },
              {
                "text": "ほど",
                "reason": "ほど bezeichnet einen Grad und verbindet nicht zwei gleichwertige Vorwürfe."
              },
              {
                "text": "ばかりか",
                "reason": "ばかりか steigert von einem zum anderen Glied, statt beide gleich zu bewerten."
              }
            ]
          }
        }
      },
      {
        "japanese": "親も親なら子も子で、二人とも挨拶ひとつしない。",
        "romaji": "Oya mo oya nara ko mo ko de, futari tomo aisatsu hitotsu shinai.",
        "german": "Elternteil und Kind sind einer wie der andere – beide grüßen nicht einmal."
      },
      {
        "japanese": "売る方も売る方なら、買う方も買う方だ。",
        "romaji": "Uru hō mo uru hō nara, kau hō mo kau hō da.",
        "german": "Wer so etwas verkauft, ist nicht besser als der, der es kauft."
      }
    ],
    "notes": "Nicht verwechseln mit ～も～ば～も (neutrale Aufzählung: 歌も歌えば踊りもする), das auch positiv sein kann. も～なら～も ist fast immer ein Vorwurf an beide Seiten. Ähnlich im Sinn, aber neutraler: どっちもどっちだ („beide sind gleich schuld“).",
    "related": [
      "n2-mo-ba-mo",
      "n1-to-ii-to-ii"
    ]
  },
  {
    "id": "n2-mono-dewa-nai",
    "pattern": "～ものではない / ～もんじゃない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "das tut man nicht, man sollte nicht",
    "explanation": "ものではない nach der Wörterbuchform formuliert eine allgemeine Norm oder Lebensregel: „So etwas tut man nicht.“ Häufig als Ermahnung oder Ratschlag von Älteren gegenüber Jüngeren. Gesprochen oft もんじゃない; wirkt belehrend.",
    "formation": "Verb (Wörterbuchform) + ものではない / もんじゃない",
    "examples": [
      {
        "japanese": "人の悪口を言うものではない。",
        "romaji": "Hito no waruguchi o iu mono de wa nai.",
        "german": "Über andere lästert man nicht.",
        "cloze": {
          "start": 7,
          "answer": "ものではない",
          "quiz": {
            "level": "N2",
            "japanese": "人の悪口を言うものではない。",
            "german": "Über andere lästert man nicht.",
            "start": 7,
            "answer": "ものではない",
            "acceptedAnswers": [
              "ものではない",
              "もんじゃない",
              "ものじゃない",
              "べきではない"
            ],
            "distractors": [
              {
                "text": "ものなら",
                "reason": "ものなら leitet eine Bedingung ein und kann den Satz nicht abschließen."
              },
              {
                "text": "ものの",
                "reason": "ものの ist konzessiv und verlangt einen folgenden Hauptsatz."
              },
              {
                "text": "ものだから",
                "reason": "ものだから nennt einen Grund und verlangt einen folgenden Hauptsatz."
              }
            ]
          }
        }
      },
      {
        "japanese": "夜遅くに一人で出歩くもんじゃないよ。",
        "romaji": "Yoru osoku ni hitori de dearuku mon ja nai yo.",
        "german": "Spät nachts geht man nicht allein raus."
      },
      {
        "japanese": "他人の手紙を勝手に読むものではありません。",
        "romaji": "Tanin no tegami o katte ni yomu mono de wa arimasen.",
        "german": "Fremde Briefe liest man nicht einfach."
      }
    ],
    "notes": "～べきではない drückt eine eher logische oder moralische Pflicht aus, ものではない eine allgemein akzeptierte Sitte („das gehört sich nicht“). Nicht verwechseln mit ～たものではない („kann man unmöglich“: 食べられたものではない) oder ～というものではない („nicht zwangsläufig“).",
    "related": [
      "n3-mono-da",
      "n2-to-iu-mono-dewa-nai",
      "n2-ta-mono-dewa-nai"
    ]
  },
  {
    "id": "n2-ni-tsuki",
    "pattern": "～につき",
    "level": "N2",
    "category": "Partikel",
    "meaning": "wegen (formell); pro, je",
    "explanation": "につき hat zwei Bedeutungen: 1) formelle Begründung auf Schildern, in Aushängen und Mitteilungen (工事中につき = „wegen Bauarbeiten“), 2) Verteilung „pro, je“ (一人につき3枚). Die erste Bedeutung ist typisch schriftlich und amtlich; im Gespräch sagt man ～ので oder ～のため.",
    "formation": "Nomen + につき (Grund); Mengenangabe/Nomen + につき + Menge (pro)",
    "examples": [
      {
        "japanese": "本日は定休日につき、お休みさせていただきます。",
        "romaji": "Honjitsu wa teikyūbi ni tsuki, oyasumi sasete itadakimasu.",
        "german": "Heute ist unser Ruhetag, daher bleibt das Geschäft geschlossen.",
        "cloze": {
          "start": 6,
          "answer": "につき",
          "quiz": {
            "level": "N2",
            "japanese": "本日は定休日につき、お休みさせていただきます。",
            "german": "Heute ist unser Ruhetag, daher bleibt das Geschäft geschlossen.",
            "start": 6,
            "answer": "につき",
            "acceptedAnswers": [
              "につき",
              "のため"
            ],
            "distractors": [
              {
                "text": "について",
                "reason": "について bedeutet „über, bezüglich“ und nennt keinen Grund für die Schließung."
              },
              {
                "text": "に対して",
                "reason": "に対して bezeichnet ein Gegenüber oder einen Kontrast, keinen Grund."
              },
              {
                "text": "にかけて",
                "reason": "にかけて verlangt einen Zeitraum (～から～にかけて)."
              }
            ]
          }
        }
      },
      {
        "japanese": "参加費は一人につき千円です。",
        "romaji": "Sankahi wa hitori ni tsuki sen'en desu.",
        "german": "Die Teilnahmegebühr beträgt 1000 Yen pro Person."
      },
      {
        "japanese": "工事中につき、この道は通行止めです。",
        "romaji": "Kōji-chū ni tsuki, kono michi wa tsūkōdome desu.",
        "german": "Wegen Bauarbeiten ist diese Straße gesperrt."
      }
    ],
    "notes": "Nicht verwechseln mit ～について („über, bezüglich“). Als Begründung steht につき nur nach Nomen und klingt amtlich; bei persönlichen Gründen im Alltag wirkt es steif. In der Bedeutung „pro“ ist es austauschbar mit ～あたり (一人あたり).",
    "related": [
      "n4-ni-tsuite",
      "n1-yue-ni"
    ]
  },
  {
    "id": "n2-ni-kagiri",
    "pattern": "～に限り",
    "level": "N2",
    "category": "Partikel",
    "meaning": "nur, ausschließlich (für)",
    "explanation": "に限り begrenzt eine Regel oder ein Angebot ausdrücklich auf eine bestimmte Gruppe, Zeit oder Bedingung: „nur für X“. Typisch in Werbung, Aushängen und Geschäftsbedingungen (本日に限り). Förmlich; der Hauptsatz beschreibt meist eine Vergünstigung oder Ausnahme.",
    "formation": "Nomen + に限り / に限って (in dieser Bedeutung)",
    "examples": [
      {
        "japanese": "本日に限り、全品二割引きとなります。",
        "romaji": "Honjitsu ni kagiri, zenpin niwaribiki to narimasu.",
        "german": "Nur heute gibt es 20 % Rabatt auf alle Artikel.",
        "cloze": {
          "start": 2,
          "answer": "に限り",
          "quiz": {
            "level": "N2",
            "japanese": "本日に限り、全品二割引きとなります。",
            "german": "Nur heute gibt es 20 % Rabatt auf alle Artikel.",
            "start": 2,
            "answer": "に限り",
            "acceptedAnswers": [
              "に限り",
              "に限って",
              "だけ"
            ],
            "distractors": [
              {
                "text": "にわたって",
                "reason": "にわたって verlangt eine Zeitspanne; ein einzelner Tag ist keine Spanne."
              },
              {
                "text": "にかけて",
                "reason": "にかけて verlangt einen Zeitraum mit Anfangspunkt (～から～にかけて)."
              },
              {
                "text": "に先立って",
                "reason": "に先立って bedeutet „im Vorfeld von“; der Rabatt gilt nicht vor dem heutigen Tag."
              }
            ]
          }
        }
      },
      {
        "japanese": "先着50名様に限り、記念品を差し上げます。",
        "romaji": "Senchaku gojū-mei-sama ni kagiri, kinenhin o sashiagemasu.",
        "german": "Nur die ersten 50 Personen erhalten ein Erinnerungsgeschenk."
      },
      {
        "japanese": "会員の方に限り、駐車場を無料でご利用いただけます。",
        "romaji": "Kaiin no kata ni kagiri, chūshajō o muryō de goriyō itadakemasu.",
        "german": "Nur Mitglieder können den Parkplatz kostenlos nutzen."
      }
    ],
    "notes": "Abgrenzung zu ～に限って in der Bedeutung „ausgerechnet“ (忙しい日に限って…): Dort schwingt Ärger mit, bei に限り nicht. ～に限らず ist das Gegenteil („nicht nur“). ～に限る am Satzende bedeutet wieder etwas anderes: „es geht nichts über“.",
    "related": [
      "n2-ni-kagitte",
      "n2-ni-kagirazu"
    ]
  },
  {
    "id": "n2-zu-jimai",
    "pattern": "～ずじまい",
    "level": "N2",
    "category": "Verben",
    "meaning": "am Ende doch nicht (getan)",
    "explanation": "ずじまい beschreibt, dass man etwas vorhatte oder hätte tun sollen, es aber bis zum Schluss nicht getan hat – und die Gelegenheit nun vorbei ist. Klingt nach Bedauern oder Enttäuschung. Meist als ずじまいだった oder ずじまいで; する wird zu せずじまい.",
    "formation": "Verb (ない-Stamm) + ずじまい (する → せずじまい)",
    "examples": [
      {
        "japanese": "旅行中は忙しくて、結局彼に会えずじまいだった。",
        "romaji": "Ryokō-chū wa isogashikute, kekkyoku kare ni aezu jimai datta.",
        "german": "Während der Reise war ich so beschäftigt, dass ich ihn am Ende gar nicht getroffen habe.",
        "cloze": {
          "start": 15,
          "answer": "ずじまい",
          "quiz": {
            "level": "N2",
            "japanese": "旅行中は忙しくて、結局彼に会えずじまいだった。",
            "german": "Während der Reise war ich so beschäftigt, dass ich ihn am Ende gar nicht getroffen habe.",
            "start": 15,
            "answer": "ずじまい",
            "acceptedAnswers": [
              "ずじまい",
              "ないまま"
            ],
            "distractors": [
              {
                "text": "ずにはいられない",
                "reason": "ずにはいられない („nicht anders können als“) widerspricht dem Sinn, und だった kann nicht direkt an いられない anschließen."
              },
              {
                "text": "ずにすむ",
                "reason": "ずにすむ drückt Erleichterung aus („musste nicht“) und steht nicht vor だった."
              },
              {
                "text": "ざるを得ない",
                "reason": "ざるを得ない („muss notgedrungen“) passt weder zur Bedeutung noch vor だった."
              }
            ]
          }
        }
      },
      {
        "japanese": "せっかく買ったのに、一度も着ずじまいの服がたくさんある。",
        "romaji": "Sekkaku katta no ni, ichido mo kizu jimai no fuku ga takusan aru.",
        "german": "Ich habe viele Kleider, die ich extra gekauft, aber am Ende kein einziges Mal getragen habe."
      },
      {
        "japanese": "忘れ物の持ち主は、わからずじまいだった。",
        "romaji": "Wasuremono no mochinushi wa, wakarazu jimai datta.",
        "german": "Wem die liegen gelassenen Sachen gehörten, blieb letztlich ungeklärt."
      }
    ],
    "notes": "～ないまま ist neutral („ohne dass“), ずじまい betont dagegen, dass die Chance endgültig vorbei ist, und klingt bedauernd. Nicht verwechseln mit ～ずにすむ (N4, „muss nicht, bleibt erspart“), das eine Erleichterung ausdrückt. じまい stammt von しまう („beenden“).",
    "related": [
      "n4-mama",
      "n4-te-sumu"
    ]
  },
  {
    "id": "n2-te-made",
    "pattern": "～てまで",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "sogar so weit gehen, dass ...; um den Preis von",
    "explanation": "てまで drückt aus, dass jemand für ein Ziel zu einem extremen oder unangemessenen Mittel greift: „sogar bis hin zu X“. Der Sprecher bewertet das oft kritisch oder fragt, ob es sich lohnt (～てまで～たくない). Neutral, gesprochen und geschrieben.",
    "formation": "Verb (て-Form) + まで",
    "examples": [
      {
        "japanese": "借金してまで、ブランド品を買いたくはない。",
        "romaji": "Shakkin shite made, burando-hin o kaitaku wa nai.",
        "german": "Ich will keine Markenartikel kaufen, wenn ich mich dafür verschulden muss.",
        "cloze": {
          "start": 3,
          "answer": "てまで",
          "quiz": {
            "level": "N2",
            "japanese": "借金してまで、ブランド品を買いたくはない。",
            "german": "Ich will keine Markenartikel kaufen, wenn ich mich dafür verschulden muss.",
            "start": 3,
            "answer": "てまで",
            "acceptedAnswers": [
              "てまで"
            ],
            "distractors": [
              {
                "text": "てこそ",
                "reason": "てこそ („erst wenn“) hebt eine notwendige Bedingung positiv hervor und passt nicht zur Ablehnung."
              },
              {
                "text": "てばかり",
                "reason": "てばかり verlangt ein folgendes いる und beschreibt eine Gewohnheit."
              },
              {
                "text": "たきり",
                "reason": "たきり („seitdem nicht mehr“) ergibt mit dem Wunschsatz keinen Sinn."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼は徹夜してまで、その仕事を仕上げた。",
        "romaji": "Kare wa tetsuya shite made, sono shigoto o shiageta.",
        "german": "Er hat sogar die Nacht durchgearbeitet, um diese Arbeit fertigzustellen."
      },
      {
        "japanese": "人をだましてまで、お金を稼ぎたいとは思わない。",
        "romaji": "Hito o damashite made, okane o kasegitai to wa omowanai.",
        "german": "Ich will kein Geld verdienen, wenn ich dafür andere betrügen muss."
      }
    ],
    "notes": "Mit Nomen steht einfaches まで („sogar“: 子どもまで知っている). てまで betont dagegen den Preis, den man zahlt. ～てでも ist ähnlich, drückt aber eher Entschlossenheit aus („koste es, was es wolle“: 借金してでも行きたい), während てまで häufig mit Verneinung oder Kritik steht.",
    "related": [
      "temo",
      "n4-sae",
      "n2-te-demo"
    ]
  },
  {
    "id": "n2-to-no-koto-da",
    "pattern": "～とのことだ",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "es heißt, dass; lässt ausrichten, dass",
    "explanation": "とのことだ gibt eine gehörte Information oder Nachricht weiter: „Mir wurde gesagt, dass ...“. Höflicher und förmlicher als ～そうだ (伝聞); typisch in Geschäftskommunikation, E-Mails und beim Ausrichten von Nachrichten (田中さんから、遅れるとのことです).",
    "formation": "Satz (einfache Form) + とのことだ / とのことです",
    "examples": [
      {
        "japanese": "部長は会議に少し遅れるとのことです。",
        "romaji": "Buchō wa kaigi ni sukoshi okureru to no koto desu.",
        "german": "Der Abteilungsleiter lässt ausrichten, dass er etwas später zur Besprechung kommt.",
        "cloze": {
          "start": 11,
          "answer": "とのことです",
          "quiz": {
            "level": "N2",
            "japanese": "部長は会議に少し遅れるとのことです。",
            "german": "Der Abteilungsleiter lässt ausrichten, dass er etwas später zur Besprechung kommt.",
            "start": 11,
            "answer": "とのことです",
            "acceptedAnswers": [
              "とのことです",
              "そうです",
              "ということです"
            ],
            "distractors": [
              {
                "text": "ことです",
                "reason": "ことです ohne との drückt einen Rat aus („man sollte“), keine weitergeleitete Nachricht."
              },
              {
                "text": "ようにです",
                "reason": "ように kann nicht direkt mit です abgeschlossen werden."
              },
              {
                "text": "とのことで",
                "reason": "とのことで verlangt einen Folgesatz und kann den Satz nicht beenden."
              }
            ]
          }
        }
      },
      {
        "japanese": "天気予報によると、明日は大雪になるとのことだ。",
        "romaji": "Tenki yohō ni yoru to, ashita wa ōyuki ni naru to no koto da.",
        "german": "Laut Wettervorhersage soll es morgen heftig schneien."
      },
      {
        "japanese": "先方から、資料を明日までに送ってほしいとのことでした。",
        "romaji": "Senpō kara, shiryō o ashita made ni okutte hoshii to no koto deshita.",
        "german": "Die Gegenseite lässt ausrichten, dass sie die Unterlagen bis morgen braucht."
      }
    ],
    "notes": "Im Unterschied zu ～そうだ (Hörensagen) kann とのこと auch Bitten und Nachrichten wörtlich weitergeben und klingt formeller. ～ということだ (N2) kann zusätzlich eine Schlussfolgerung ausdrücken („das heißt, also“); とのことだ dient nur dem Weiterleiten.",
    "related": [
      "n4-sou-hearsay",
      "n2-to-iu-koto-da",
      "n2-toka-denbun"
    ]
  },
  {
    "id": "n2-ka-to-iu-to",
    "pattern": "～かというと / ～かといえば",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "wenn man fragt, ob ...; ob ... – (nicht unbedingt)",
    "explanation": "かというと greift eine naheliegende Frage oder Schlussfolgerung auf, um sie dann zu beantworten – oft zu verneinen: „Heißt das nun, dass ...? Nicht unbedingt.“ Mit Fragewörtern (なぜかというと) leitet es eine Erklärung ein. Neutral; häufig in Argumentationen.",
    "formation": "Satz (einfache Form) / Fragewort-Satz + かというと / かといえば; oft + そうではない・～わけではない",
    "examples": [
      {
        "japanese": "高い店がおいしいかというと、必ずしもそうではない。",
        "romaji": "Takai mise ga oishii ka to iu to, kanarazushimo sō de wa nai.",
        "german": "Sind teure Restaurants deshalb auch lecker? Nicht unbedingt.",
        "cloze": {
          "start": 8,
          "answer": "かというと",
          "quiz": {
            "level": "N2",
            "japanese": "高い店がおいしいかというと、必ずしもそうではない。",
            "german": "Sind teure Restaurants deshalb auch lecker? Nicht unbedingt.",
            "start": 8,
            "answer": "かというと",
            "acceptedAnswers": [
              "かというと",
              "かといえば",
              "かといったら"
            ],
            "distractors": [
              {
                "text": "からといって",
                "reason": "からといって verlangt eine Schlussfolgerung im Hauptsatz; そうではない beantwortet hier aber eine Frage."
              },
              {
                "text": "かのように",
                "reason": "かのように („als ob“) vergleicht mit einem Schein und passt nicht zu そうではない."
              },
              {
                "text": "かどうか",
                "reason": "かどうか bildet einen eingebetteten Fragesatz, der ein Prädikat wie わからない verlangt."
              }
            ]
          }
        }
      },
      {
        "japanese": "なぜ遅れたかというと、電車が止まっていたからだ。",
        "romaji": "Naze okureta ka to iu to, densha ga tomatte ita kara da.",
        "german": "Warum ich zu spät kam? Weil der Zug stand."
      },
      {
        "japanese": "彼が嫌いかといえば、そういうわけでもない。",
        "romaji": "Kare ga kirai ka to ieba, sō iu wake de mo nai.",
        "german": "Ob ich ihn nicht mag? Das kann man so auch nicht sagen."
      }
    ],
    "notes": "～からといって (N3) weist eine falsche Schlussfolgerung direkt zurück („nur weil ...“); かというと stellt die Frage erst ausdrücklich und beantwortet sie dann. Nach なぜ/どうして folgt fast immer ～からだ. Nicht verwechseln mit ～というと („wenn man von ... spricht“).",
    "related": [
      "n3-kara-toitte",
      "n3-wake-dewa-nai"
    ]
  },
  {
    "id": "n2-mo-douzen",
    "pattern": "～も同然だ",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "so gut wie, praktisch",
    "explanation": "も同然だ drückt aus, dass etwas formal noch nicht der Fall ist, faktisch aber genauso gut schon so ist: „Das ist so gut wie gewonnen.“ Stärker und bildhafter als ～と同じだ. Neutral; oft in Gesprächen, Sport- und Wirtschaftsberichten. Attributiv: も同然の + Nomen.",
    "formation": "Nomen + も同然だ / Verb (た-Form) + も同然だ; Nomen + も同然の + Nomen",
    "examples": [
      {
        "japanese": "ここまで来れば、優勝したも同然だ。",
        "romaji": "Koko made kureba, yūshō shita mo dōzen da.",
        "german": "Wenn wir so weit gekommen sind, haben wir den Titel so gut wie gewonnen.",
        "cloze": {
          "start": 12,
          "answer": "も同然だ",
          "quiz": {
            "level": "N2",
            "japanese": "ここまで来れば、優勝したも同然だ。",
            "german": "Wenn wir so weit gekommen sind, haben wir den Titel so gut wie gewonnen.",
            "start": 12,
            "answer": "も同然だ",
            "acceptedAnswers": [
              "も同然だ",
              "も同然"
            ],
            "distractors": [
              {
                "text": "ばかりだ",
                "reason": "たばかりだ bedeutet „gerade erst“ und passt nicht zur Bedingung ここまで来れば."
              },
              {
                "text": "ことはない",
                "reason": "たことはない („noch nie“) widerspricht der zuversichtlichen Folgerung."
              },
              {
                "text": "にすぎない",
                "reason": "にすぎない („nur“) spielt einen Sieg herunter und passt nicht zur Folgerung."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼とは十年以上一緒に暮らしていて、家族も同然だ。",
        "romaji": "Kare to wa jūnen ijō issho ni kurashite ite, kazoku mo dōzen da.",
        "german": "Wir leben seit über zehn Jahren zusammen – er ist praktisch Familie."
      },
      {
        "japanese": "この車は古すぎて、ただも同然の値段で売られていた。",
        "romaji": "Kono kuruma wa furusugite, tada mo dōzen no nedan de urarete ita.",
        "german": "Das Auto war so alt, dass es praktisch umsonst verkauft wurde."
      }
    ],
    "notes": "～のようだ/～みたいだ vergleichen nur äußerlich („wie“); も同然 behauptet dagegen, dass der Unterschied praktisch keine Rolle mehr spielt. ～に等しい ist gleichbedeutend, aber schriftsprachlicher. ～かのようだ (N2) beschreibt einen Schein, der nicht der Wirklichkeit entspricht.",
    "related": [
      "n2-ka-no-you-ni"
    ]
  },
  {
    "id": "n2-you-dewa",
    "pattern": "～ようでは",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "wenn (man schon) ..., dann (wird das nichts)",
    "explanation": "ようでは (umgangssprachlich ようじゃ) nennt ein unerwünschtes Verhalten oder einen schlechten Zustand als Bedingung und folgert daraus ein negatives Ergebnis: „Wenn du schon daran scheiterst, wird das nichts.“ Kritisch-ermahnend, oft von Vorgesetzten.",
    "formation": "Verb (Wörterbuchform/ない-Form/ている-Form) + ようでは / ようじゃ + negative Folge",
    "examples": [
      {
        "japanese": "こんな簡単な問題が解けないようでは、合格は難しい。",
        "romaji": "Konna kantan na mondai ga tokenai yō de wa, gōkaku wa muzukashii.",
        "german": "Wenn du schon so eine einfache Aufgabe nicht lösen kannst, wird es schwer mit dem Bestehen.",
        "cloze": {
          "start": 13,
          "answer": "ようでは",
          "quiz": {
            "level": "N2",
            "japanese": "こんな簡単な問題が解けないようでは、合格は難しい。",
            "german": "Wenn du schon so eine einfache Aufgabe nicht lösen kannst, wird es schwer mit dem Bestehen.",
            "start": 13,
            "answer": "ようでは",
            "acceptedAnswers": [
              "ようでは",
              "ようじゃ",
              "のでは",
              "ようなら"
            ],
            "distractors": [
              {
                "text": "ように",
                "reason": "ように drückt einen Zweck oder eine Bitte aus („damit“) und ergibt hier keinen Sinn."
              },
              {
                "text": "ようがない",
                "reason": "ようがない steht nach dem ます-Stamm (解きようがない), nicht nach der ない-Form."
              },
              {
                "text": "ようでも",
                "reason": "ようでも („auch wenn es so scheint“) ist konzessiv und widerspricht der Folgerung."
              }
            ]
          }
        }
      },
      {
        "japanese": "毎朝遅刻するようでは、社会人として失格だ。",
        "romaji": "Maiasa chikoku suru yō de wa, shakaijin to shite shikkaku da.",
        "german": "Wer jeden Morgen zu spät kommt, taugt als Berufstätiger nichts."
      },
      {
        "japanese": "そんなことで泣いているようじゃ、この先やっていけないよ。",
        "romaji": "Sonna koto de naite iru yō ja, kono saki yatte ikenai yo.",
        "german": "Wenn du wegen so etwas schon weinst, wirst du später nicht zurechtkommen."
      }
    ],
    "notes": "Anders als neutrales ～ば/～たら enthält ようでは eine Bewertung: Das Verhalten wird als unzureichend kritisiert. Der Hauptsatz ist praktisch immer negativ (困る, 無理だ, だめだ). Nicht verwechseln mit ～ようではないか (N1, „lasst uns ...“) oder ～ようで („es scheint, und ...“).",
    "related": [
      "n4-nara",
      "n3-nai-koto-ni-wa"
    ]
  },
  {
    "id": "n2-wo-kanete",
    "pattern": "～を兼ねて",
    "level": "N2",
    "category": "Partikel",
    "meaning": "zugleich als, verbunden mit",
    "explanation": "を兼ねて drückt aus, dass eine Handlung mehreren Zwecken gleichzeitig dient: „ein Gang zur Bäckerei, zugleich als Spaziergang“. Oft AとBを兼ねて. Neutral bis höflich; häufig in Briefen, Einladungen und Firmenveranstaltungen. Attributiv: を兼ねた + Nomen.",
    "formation": "Nomen + を兼ねて / を兼ねた + Nomen; Nomen A + と + Nomen B + を兼ねて",
    "examples": [
      {
        "japanese": "散歩を兼ねて、駅前のパン屋まで歩いて行った。",
        "romaji": "Sanpo o kanete, ekimae no pan'ya made aruite itta.",
        "german": "Ich bin zur Bäckerei am Bahnhof gelaufen – zugleich als Spaziergang.",
        "cloze": {
          "start": 2,
          "answer": "を兼ねて",
          "quiz": {
            "level": "N2",
            "japanese": "散歩を兼ねて、駅前のパン屋まで歩いて行った。",
            "german": "Ich bin zur Bäckerei am Bahnhof gelaufen – zugleich als Spaziergang.",
            "start": 2,
            "answer": "を兼ねて",
            "acceptedAnswers": [
              "を兼ねて",
              "をかねて",
              "も兼ねて"
            ],
            "distractors": [
              {
                "text": "をめぐって",
                "reason": "をめぐって verlangt einen Streit oder eine Diskussion."
              },
              {
                "text": "を問わず",
                "reason": "を問わず verlangt eine Kategorie (年齢を問わず), keinen Zweck."
              },
              {
                "text": "に反して",
                "reason": "に反して bedeutet „entgegen“ und ergibt mit dem Spaziergang keinen Sinn."
              }
            ]
          }
        }
      },
      {
        "japanese": "新年会と歓迎会を兼ねて、食事会を開いた。",
        "romaji": "Shinnenkai to kangeikai o kanete, shokujikai o hiraita.",
        "german": "Wir haben ein Essen veranstaltet, das zugleich Neujahrs- und Willkommensfeier war."
      },
      {
        "japanese": "趣味と実益を兼ねた仕事を探している。",
        "romaji": "Shumi to jitsueki o kaneta shigoto o sagashite iru.",
        "german": "Ich suche eine Arbeit, bei der sich Hobby und Nutzen verbinden."
      }
    ],
    "notes": "～ついでに (N3) beschreibt eine Nebenhandlung, die sich zufällig anbietet; を兼ねて nennt einen gleichzeitig beabsichtigten Zweck. ～がてら (N1) ist ähnlich, aber schriftsprachlicher und meist mit Bewegungsverben. Schreibweise auch をかねて.",
    "related": [
      "n1-gatera",
      "n1-katagata"
    ]
  },
  {
    "id": "n2-mo-shinai",
    "pattern": "～もしない",
    "level": "N2",
    "category": "Verben",
    "meaning": "nicht einmal (tun)",
    "explanation": "もしない betont empört oder enttäuscht, dass jemand etwas nicht einmal versucht, das selbstverständlich wäre: „Er hat es sich nicht einmal angesehen.“ も tritt zwischen ます-Stamm und しない. Wertend, meist über andere Personen; höflich もしません, verbindend もせず(に).",
    "formation": "Verb (ます-Stamm) + もしない / もしないで / もせず(に)",
    "examples": [
      {
        "japanese": "彼は私の話を聞きもしないで、反対した。",
        "romaji": "Kare wa watashi no hanashi o kiki mo shinai de, hantai shita.",
        "german": "Er hat widersprochen, ohne mir überhaupt zuzuhören.",
        "cloze": {
          "start": 8,
          "answer": "もしないで",
          "quiz": {
            "level": "N2",
            "japanese": "彼は私の話を聞きもしないで、反対した。",
            "german": "Er hat widersprochen, ohne mir überhaupt zuzuhören.",
            "start": 8,
            "answer": "もしないで",
            "acceptedAnswers": [
              "もしないで",
              "もせずに",
              "もせず",
              "さえしないで"
            ],
            "distractors": [
              {
                "text": "さえして",
                "reason": "Die bejahte Form („hörte sogar zu“) widerspricht „ohne zuzuhören“."
              },
              {
                "text": "がちで",
                "reason": "がち beschreibt eine Neigung und verbindet sich nicht sinnvoll mit einem einmaligen Widerspruch."
              },
              {
                "text": "ぬいて",
                "reason": "ぬく bedeutet „bis zum Ende durchziehen“ und widerspricht „ohne zuzuhören“."
              }
            ]
          }
        }
      },
      {
        "japanese": "息子は私が作った料理を食べもしない。",
        "romaji": "Musuko wa watashi ga tsukutta ryōri o tabe mo shinai.",
        "german": "Mein Sohn isst das Essen, das ich gekocht habe, nicht einmal."
      },
      {
        "japanese": "彼女はこちらを見もせずに、部屋を出て行った。",
        "romaji": "Kanojo wa kochira o mi mo sezu ni, heya o dete itta.",
        "german": "Sie verließ das Zimmer, ohne auch nur in unsere Richtung zu schauen."
      }
    ],
    "notes": "Einfaches ～ない stellt nur fest; もしない drückt zusätzlich Kritik oder Enttäuschung aus. ～ようとしない (N2) betont den fehlenden Willen über längere Zeit, もしない die Unterlassung selbst einfachster Handlungen. ～さえしない ist gleichbedeutend, aber noch nachdrücklicher.",
    "related": [
      "n2-you-to-shinai",
      "n4-sae"
    ]
  },
  {
    "id": "n2-buru",
    "pattern": "～ぶる",
    "level": "N2",
    "category": "Verben",
    "meaning": "sich aufspielen als, so tun als ob",
    "explanation": "ぶる bildet Verben mit der Bedeutung „sich (übertrieben) als X geben“: 偉ぶる (sich wichtigmachen), 上品ぶる (vornehm tun), 知ったかぶり (Wissen vortäuschen). Immer abwertend: Jemand täuscht eine Eigenschaft vor oder stellt sie zur Schau. Konjugation wie Gruppe 1.",
    "formation": "Nomen / い-Adjektiv (Stamm) / な-Adjektiv (Stamm) + ぶる (ぶって, ぶらない ...)",
    "examples": [
      {
        "japanese": "彼は少し出世しただけで、すぐに偉ぶる。",
        "romaji": "Kare wa sukoshi shusse shita dake de, sugu ni eraburu.",
        "german": "Kaum ist er ein bisschen aufgestiegen, spielt er sich gleich auf.",
        "cloze": {
          "start": 16,
          "answer": "ぶる",
          "quiz": {
            "level": "N2",
            "japanese": "彼は少し出世しただけで、すぐに偉ぶる。",
            "german": "Kaum ist er ein bisschen aufgestiegen, spielt er sich gleich auf.",
            "start": 16,
            "answer": "ぶる",
            "acceptedAnswers": [
              "ぶる",
              "そうにする"
            ],
            "distractors": [
              {
                "text": "がる",
                "reason": "偉がる ist keine übliche Form; がる beschreibt Gefühle Dritter, keine Angeberei."
              },
              {
                "text": "っぽい",
                "reason": "偉っぽい ist ungebräuchlich, und っぽい kann nicht wie ein Verb mit すぐに stehen."
              },
              {
                "text": "めく",
                "reason": "めく bedeutet „Anzeichen von etwas zeigen“ (春めく) und verbindet sich nicht mit 偉."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼女はいつも上品ぶっているが、本当は気さくな人だ。",
        "romaji": "Kanojo wa itsumo jōhin butte iru ga, hontō wa kisaku na hito da.",
        "german": "Sie tut immer so vornehm, ist aber eigentlich ganz unkompliziert."
      },
      {
        "japanese": "知らないくせに、知ったかぶりをするのはやめなさい。",
        "romaji": "Shiranai kuse ni, shittakaburi o suru no wa yamenasai.",
        "german": "Hör auf, so zu tun, als wüsstest du Bescheid, wenn du es gar nicht weißt."
      }
    ],
    "notes": "～がる (N4) beschreibt Gefühle oder Wünsche Dritter, wie sie nach außen sichtbar sind (寒がる), ohne Vorwurf. ～ぶる unterstellt dagegen Unechtheit oder Angeberei. ～っぽい (N4) bedeutet „wirkt wie, neigt zu“ und ist nicht zwangsläufig negativ.",
    "related": [
      "n4-garu",
      "n4-ppoi"
    ]
  },
  {
    "id": "n2-jou",
    "pattern": "～上（じょう）",
    "level": "N2",
    "category": "Partikel",
    "meaning": "aus ... Sicht, in Bezug auf, ...-mäßig",
    "explanation": "上（じょう） als Suffix an sinojapanischen Nomen bedeutet „vom Standpunkt von, was X betrifft“: 法律上 (rechtlich), 健康上 (gesundheitlich), 教育上 (pädagogisch). Formell und sehr häufig in Nachrichten, Verwaltung und Wirtschaft. Weiter mit の + Nomen oder は/も.",
    "formation": "Nomen (meist sinojapanisch) + 上 / 上は / 上の + Nomen",
    "examples": [
      {
        "japanese": "健康上の理由で、会社を辞めることにした。",
        "romaji": "Kenkō-jō no riyū de, kaisha o yameru koto ni shita.",
        "german": "Aus gesundheitlichen Gründen habe ich beschlossen, die Firma zu verlassen.",
        "cloze": {
          "start": 2,
          "answer": "上",
          "quiz": {
            "level": "N2",
            "japanese": "健康上の理由で、会社を辞めることにした。",
            "german": "Aus gesundheitlichen Gründen habe ich beschlossen, die Firma zu verlassen.",
            "start": 2,
            "answer": "上",
            "acceptedAnswers": [
              "上"
            ],
            "distractors": [
              {
                "text": "的",
                "reason": "的 bildet ein な-Adjektiv und verlangt vor einem Nomen な (健康的な), nicht の."
              },
              {
                "text": "向き",
                "reason": "向き bedeutet „geeignet für“; ein „für die Gesundheit geeigneter Grund“ ergibt keinen Sinn."
              },
              {
                "text": "気味",
                "reason": "気味 bedeutet „leicht, Anflug von“ und steht nicht nach 健康."
              }
            ]
          }
        }
      },
      {
        "japanese": "契約上、この情報は外部に公開できません。",
        "romaji": "Keiyaku-jō, kono jōhō wa gaibu ni kōkai dekimasen.",
        "german": "Vertraglich dürfen wir diese Informationen nicht nach außen weitergeben."
      },
      {
        "japanese": "その映画は、子どもの教育上よくないと言われている。",
        "romaji": "Sono eiga wa, kodomo no kyōiku-jō yokunai to iwarete iru.",
        "german": "Es heißt, dieser Film sei für die Erziehung von Kindern nicht gut."
      }
    ],
    "notes": "Nicht verwechseln mit ～上で (N3, „beim/nachdem“), ～上は (N2, „da nun einmal“) oder ～上に (N2, „zusätzlich“), die うえ gelesen werden. ～的 (N3) bildet dagegen な-Adjektive („-lich, -isch“); 上 bildet adverbiale Bestimmungen oder mit の Attribute.",
    "related": [
      "n3-teki",
      "n3-ue-de"
    ]
  },
  {
    "id": "n2-tai-mono-da",
    "pattern": "～たいものだ / ～てほしいものだ",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "ich würde (wirklich) gern ...; hoffentlich",
    "explanation": "たいものだ bzw. てほしいものだ verstärkt einen Wunsch und gibt ihm einen nachdenklichen, oft feierlichen Ton: „Das würde ich mir wirklich wünschen.“ Häufig bei langfristigen Wünschen oder Hoffnungen an die Allgemeinheit. Gesprochen oft もんだ.",
    "formation": "Verb (ます-Stamm) + たいものだ / Verb (て-Form) + ほしいものだ",
    "examples": [
      {
        "japanese": "一度でいいから、オーロラを見てみたいものだ。",
        "romaji": "Ichido de ii kara, ōrora o mite mitai mono da.",
        "german": "Wenigstens einmal im Leben würde ich wirklich gern Polarlichter sehen.",
        "cloze": {
          "start": 16,
          "answer": "たいものだ",
          "quiz": {
            "level": "N2",
            "japanese": "一度でいいから、オーロラを見てみたいものだ。",
            "german": "Wenigstens einmal im Leben würde ich wirklich gern Polarlichter sehen.",
            "start": 16,
            "answer": "たいものだ",
            "acceptedAnswers": [
              "たいものだ",
              "たいもんだ",
              "たい",
              "たいなあ"
            ],
            "distractors": [
              {
                "text": "たものだ",
                "reason": "たものだ erinnert an Vergangenes („früher oft“) und widerspricht 一度でいいから."
              },
              {
                "text": "たがる",
                "reason": "たがる beschreibt den Wunsch einer dritten Person, nicht den eigenen."
              },
              {
                "text": "たことがある",
                "reason": "Eine Erfahrungsaussage passt nicht zu 一度でいいから („wenigstens einmal“)."
              }
            ]
          }
        }
      },
      {
        "japanese": "子どもたちには、自分の夢を大切にしてほしいものだ。",
        "romaji": "Kodomotachi ni wa, jibun no yume o taisetsu ni shite hoshii mono da.",
        "german": "Ich wünsche mir wirklich, dass die Kinder ihre Träume wertschätzen."
      },
      {
        "japanese": "早く平和な世の中になってほしいものです。",
        "romaji": "Hayaku heiwa na yo no naka ni natte hoshii mono desu.",
        "german": "Hoffentlich wird die Welt bald friedlich."
      }
    ],
    "notes": "Die ものだ-Formen (N3) haben mehrere Funktionen: Norm (するものだ), Erinnerung (したものだ) und Staunen. たいものだ gehört zur Gefühlsbedeutung und darf nicht mit der Erinnerungsform ～たものだ („früher habe ich oft ...“) verwechselt werden. Für spontane, konkrete Wünsche (水が飲みたい) ist es unpassend.",
    "related": [
      "n3-mono-da",
      "n4-tehoshii"
    ]
  },
  {
    "id": "n2-wo-to-shite",
    "pattern": "～を～として / ～を～とする",
    "level": "N2",
    "category": "Partikel",
    "meaning": "X als Y (festlegen, betrachten)",
    "explanation": "を～として/とする legt fest, welche Rolle oder Funktion etwas hat: „X als Y nehmen, X zum Y machen“ – etwa 目標, 目的, 条件, テーマ. Formell; häufig in Regeln, Plänen, Berichten und Nachrichten. Attributiv: を～とする / とした + Nomen.",
    "formation": "Nomen A + を + Nomen B + として / とする / とした + Nomen",
    "examples": [
      {
        "japanese": "彼は日本語の教師になることを目標として、毎日勉強している。",
        "romaji": "Kare wa Nihongo no kyōshi ni naru koto o mokuhyō to shite, mainichi benkyō shite iru.",
        "german": "Mit dem Ziel, Japanischlehrer zu werden, lernt er jeden Tag.",
        "cloze": {
          "start": 16,
          "answer": "として",
          "quiz": {
            "level": "N2",
            "japanese": "彼は日本語の教師になることを目標として、毎日勉強している。",
            "german": "Mit dem Ziel, Japanischlehrer zu werden, lernt er jeden Tag.",
            "start": 16,
            "answer": "として",
            "acceptedAnswers": [
              "として",
              "にして",
              "とし"
            ],
            "distractors": [
              {
                "text": "について",
                "reason": "Nach ～を目標 kann について nicht stehen; es fehlt das Verb, das を regiert."
              },
              {
                "text": "に対して",
                "reason": "に対して kann nicht an ein mit を markiertes Objekt anschließen."
              },
              {
                "text": "によって",
                "reason": "によって („durch, je nach“) kann nicht an ein mit を markiertes Objekt anschließen."
              }
            ]
          }
        }
      },
      {
        "japanese": "このイベントは、地域の活性化を目的とする。",
        "romaji": "Kono ibento wa, chiiki no kasseika o mokuteki to suru.",
        "german": "Diese Veranstaltung hat die Belebung der Region zum Ziel."
      },
      {
        "japanese": "環境問題をテーマとした講演会が開かれた。",
        "romaji": "Kankyō mondai o tēma to shita kōenkai ga hirakareta.",
        "german": "Es fand ein Vortrag zum Thema Umweltprobleme statt."
      }
    ],
    "notes": "Einfaches ～として (N4) bezeichnet eine Rolle des Subjekts (教師として働く). In を～として wird dagegen ein Objekt ausdrücklich zu etwas erklärt. ～を中心として und ～をはじめとして sind feste Varianten dieses Musters.",
    "related": [
      "n4-toshite",
      "n3-o-chushin-ni"
    ]
  },
  {
    "id": "n2-ni-mo-hodo-ga-aru",
    "pattern": "～にもほどがある",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "alles hat seine Grenzen; ... geht wirklich zu weit",
    "explanation": "にもほどがある kritisiert, dass etwas das erträgliche Maß überschreitet: „Auch X hat seine Grenzen!“ – etwa bei Scherzen, Frechheit oder Nachlässigkeit. Stark emotional und vorwurfsvoll; meist gesprochen, in Kommentaren und Leserbriefen auch geschrieben.",
    "formation": "Nomen / い-Adjektiv (Wörterbuchform) / な-Adjektiv (Stamm) + にもほどがある",
    "examples": [
      {
        "japanese": "三時間も遅れてくるなんて、失礼にもほどがある。",
        "romaji": "Sanjikan mo okurete kuru nante, shitsurei ni mo hodo ga aru.",
        "german": "Drei Stunden zu spät zu kommen – das ist wirklich unverschämt!",
        "cloze": {
          "start": 15,
          "answer": "にもほどがある",
          "quiz": {
            "level": "N2",
            "japanese": "三時間も遅れてくるなんて、失礼にもほどがある。",
            "german": "Drei Stunden zu spät zu kommen – das ist wirklich unverschämt!",
            "start": 15,
            "answer": "にもほどがある",
            "acceptedAnswers": [
              "にもほどがある",
              "にも程がある"
            ],
            "distractors": [
              {
                "text": "に越したことはない",
                "reason": "に越したことはない („am besten wäre“) empfiehlt etwas und passt nicht zur Empörung."
              },
              {
                "text": "に限る",
                "reason": "に限る („es geht nichts über“) empfiehlt etwas; Unhöflichkeit wird nicht empfohlen."
              },
              {
                "text": "にかけては",
                "reason": "にかけては verlangt ein Fachgebiet und einen Hauptsatz über besondere Fähigkeiten."
              }
            ]
          }
        }
      },
      {
        "japanese": "冗談にもほどがあるよ。",
        "romaji": "Jōdan ni mo hodo ga aru yo.",
        "german": "Irgendwann hört der Spaß auf!"
      },
      {
        "japanese": "いくら安いからといって、品質が悪いにもほどがある。",
        "romaji": "Ikura yasui kara to itte, hinshitsu ga warui ni mo hodo ga aru.",
        "german": "Auch wenn es billig ist – so schlechte Qualität geht einfach zu weit."
      }
    ],
    "notes": "～すぎる beschreibt nur ein Übermaß; にもほどがある fügt die Empörung des Sprechers hinzu. ～極まりない (N1) ist schriftsprachlich und steht vor allem nach sinojapanischen な-Adjektiven (失礼極まりない). Nicht verwechseln mit ～ほど (N4, Grad/Vergleich).",
    "related": [
      "sugiru",
      "n1-kiwamarinai"
    ]
  },
  {
    "id": "n2-to-mieru",
    "pattern": "～とみえる / ～とみえて",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "anscheinend, offenbar (aufgrund von Anzeichen)",
    "explanation": "とみえる leitet aus einer beobachteten Tatsache eine Vermutung ab: „Offenbar ist ...“ Der Anhaltspunkt wird meist direkt genannt. Schriftsprachlich-erzählend; mit とみえて werden Vermutung und beobachtete Folge verbunden („offenbar ..., denn ...“).",
    "formation": "Satz (einfache Form) + とみえる / とみえて / とみえ",
    "examples": [
      {
        "japanese": "彼は何かいいことがあったとみえて、朝からずっと機嫌がいい。",
        "romaji": "Kare wa nani ka ii koto ga atta to miete, asa kara zutto kigen ga ii.",
        "german": "Offenbar ist ihm etwas Schönes passiert – er ist schon seit dem Morgen gut gelaunt.",
        "cloze": {
          "start": 12,
          "answer": "とみえて",
          "quiz": {
            "level": "N2",
            "japanese": "彼は何かいいことがあったとみえて、朝からずっと機嫌がいい。",
            "german": "Offenbar ist ihm etwas Schönes passiert – er ist schon seit dem Morgen gut gelaunt.",
            "start": 12,
            "answer": "とみえて",
            "acceptedAnswers": [
              "とみえて",
              "とみえ",
              "らしく",
              "ようで"
            ],
            "distractors": [
              {
                "text": "としても",
                "reason": "としても („selbst wenn“) räumt eine Annahme ein; die gute Laune wäre dann unlogisch."
              },
              {
                "text": "とはいえ",
                "reason": "とはいえ („zwar ..., aber“) verlangt einen Gegensatz; gute Laune nach etwas Schönem ist keiner."
              },
              {
                "text": "ばかりに",
                "reason": "ばかりに nennt eine Ursache für ein bedauerliches Ergebnis; gute Laune ist nicht bedauerlich."
              }
            ]
          }
        }
      },
      {
        "japanese": "子どもたちはよほど疲れたとみえる。ぐっすり眠っている。",
        "romaji": "Kodomotachi wa yohodo tsukareta to mieru. Gussuri nemutte iru.",
        "german": "Die Kinder sind offenbar sehr müde. Sie schlafen tief und fest."
      },
      {
        "japanese": "夜中に雨が降ったとみえて、道がぬれている。",
        "romaji": "Yonaka ni ame ga futta to miete, michi ga nurete iru.",
        "german": "Offenbar hat es in der Nacht geregnet – die Straße ist nass."
      }
    ],
    "notes": "～らしい / ～ようだ (N4) sind neutrale Vermutungsformen; とみえる betont stärker den sichtbaren Anhaltspunkt und klingt schriftlicher. Anders als ～そうだ (Aussehen) steht とみえる nach vollständigen Sätzen, oft in der Vergangenheit. Nicht mit dem Verb 見える („sichtbar sein“) verwechseln.",
    "related": [
      "n4-rashii",
      "n4-you-da"
    ]
  },
  {
    "id": "n2-nari-ni",
    "pattern": "～なりに / ～なりの",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "auf seine eigene Weise, im Rahmen seiner Möglichkeiten",
    "explanation": "なりに erkennt an, dass jemand im Rahmen seiner (begrenzten) Möglichkeiten, seines Alters oder seiner Position auf eigene Weise handelt: „Kinder machen sich auf ihre Art Gedanken.“ Oft mit 自分なり, 子どもなり, 私なり. Attributiv: なりの + Nomen. Neutral bis wohlwollend.",
    "formation": "Nomen / Verb・い-Adjektiv (einfache Form) + なりに / なりの + Nomen",
    "examples": [
      {
        "japanese": "子どもは子どもなりに、家族のことを心配している。",
        "romaji": "Kodomo wa kodomo nari ni, kazoku no koto o shinpai shite iru.",
        "german": "Auch Kinder machen sich auf ihre eigene Art Sorgen um die Familie.",
        "cloze": {
          "start": 7,
          "answer": "なりに",
          "quiz": {
            "level": "N2",
            "japanese": "子どもは子どもなりに、家族のことを心配している。",
            "german": "Auch Kinder machen sich auf ihre eigene Art Sorgen um die Familie.",
            "start": 7,
            "answer": "なりに",
            "acceptedAnswers": [
              "なりに"
            ],
            "distractors": [
              {
                "text": "にしては",
                "reason": "にしては erwartet eine Abweichung von der Norm; „Kinder für Kinder“ ergibt keinen Vergleich."
              },
              {
                "text": "ばかりに",
                "reason": "ばかりに nennt eine Ursache für ein bedauerliches Ergebnis und passt nicht zur Wiederholung 子どもは子ども."
              },
              {
                "text": "をめぐって",
                "reason": "をめぐって verlangt einen Streitpunkt und passt nicht zu 心配している."
              }
            ]
          }
        }
      },
      {
        "japanese": "私なりに一生懸命考えた結果です。",
        "romaji": "Watashi nari ni isshōkenmei kangaeta kekka desu.",
        "german": "Das ist das Ergebnis, zu dem ich nach bestem Vermögen gekommen bin."
      },
      {
        "japanese": "安い店には安いなりの良さがある。",
        "romaji": "Yasui mise ni wa yasui nari no yosa ga aru.",
        "german": "Günstige Läden haben ihre ganz eigenen Vorzüge."
      }
    ],
    "notes": "～にしては („dafür, dass“) drückt Überraschung über eine Abweichung aus; なりに dagegen Anerkennung innerhalb von Grenzen. ～らしく bedeutet „wie es sich für X gehört“ (Idealbild), なりに „so gut X eben kann“. Nicht verwechseln mit ～なり (N1, „sobald“) oder ～なり～なり („entweder ... oder“).",
    "related": [
      "n3-ni-shite-wa",
      "n1-nari"
    ]
  },
  {
    "id": "n2-ni-yotte-wa",
    "pattern": "～によっては",
    "level": "N2",
    "category": "Partikel",
    "meaning": "je nach ... (in manchen Fällen)",
    "explanation": "によっては hebt hervor, dass unter bestimmten Umständen ein besonderes, oft unerwartetes oder ungünstiges Ergebnis eintreten kann: „Je nach Fall kann es auch ... sein.“ Typisch: 場合によっては, 人によっては. Neutral bis formell; beliebt in Hinweisen und Geschäftstexten.",
    "formation": "Nomen + によっては",
    "examples": [
      {
        "japanese": "天候によっては、試合が中止になることもあります。",
        "romaji": "Tenkō ni yotte wa, shiai ga chūshi ni naru koto mo arimasu.",
        "german": "Je nach Wetter kann das Spiel auch abgesagt werden.",
        "cloze": {
          "start": 2,
          "answer": "によっては",
          "quiz": {
            "level": "N2",
            "japanese": "天候によっては、試合が中止になることもあります。",
            "german": "Je nach Wetter kann das Spiel auch abgesagt werden.",
            "start": 2,
            "answer": "によっては",
            "acceptedAnswers": [
              "によっては",
              "次第では",
              "によって"
            ],
            "distractors": [
              {
                "text": "にとっては",
                "reason": "にとっては verlangt eine betroffene Person oder Gruppe; das Wetter bewertet nichts."
              },
              {
                "text": "に対しては",
                "reason": "に対しては bezeichnet ein Gegenüber; das Spiel wird nicht gegenüber dem Wetter abgesagt."
              },
              {
                "text": "にしては",
                "reason": "にしては drückt eine Abweichung von der Erwartung aus, keine Bedingung."
              }
            ]
          }
        }
      },
      {
        "japanese": "人によっては、この薬で眠くなる場合がある。",
        "romaji": "Hito ni yotte wa, kono kusuri de nemuku naru baai ga aru.",
        "german": "Bei manchen Menschen kann dieses Medikament Müdigkeit verursachen."
      },
      {
        "japanese": "場合によっては、契約を見直す必要がある。",
        "romaji": "Baai ni yotte wa, keiyaku o minaosu hitsuyō ga aru.",
        "german": "Unter Umständen muss der Vertrag überarbeitet werden."
      }
    ],
    "notes": "Einfaches ～によって (N4, „je nach“) beschreibt allgemeine Unterschiede (国によって文化が違う); によっては greift einen Einzelfall heraus und endet oft mit ～こともある / ～場合がある. ～次第では ist bedeutungsähnlich, betont aber stärker, dass das Ergebnis von dem Faktor abhängt.",
    "related": [
      "n4-ni-yotte",
      "n3-shidai",
      "n2-you-ni-yotte-wa"
    ]
  },
  {
    "id": "n2-to-wa-iu-mono-no",
    "pattern": "～とはいうものの / ～というものの",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "zwar ..., aber; obwohl man sagt, dass",
    "explanation": "とはいうものの räumt eine Tatsache oder Aussage ein und schränkt sie sofort ein: „Man sagt zwar ..., aber in Wirklichkeit ...“. Häufig auch am Satzanfang als Konjunktion. Schriftlich und in Reden; etwas förmlicher als ～といっても.",
    "formation": "Nomen / Satz (einfache Form) + とはいうものの / というものの; satzeinleitend: とはいうものの、～",
    "examples": [
      {
        "japanese": "春とはいうものの、まだ朝晩は寒い。",
        "romaji": "Haru to wa iu mono no, mada asaban wa samui.",
        "german": "Es ist zwar Frühling, aber morgens und abends ist es noch kalt.",
        "cloze": {
          "start": 1,
          "answer": "とはいうものの",
          "quiz": {
            "level": "N2",
            "japanese": "春とはいうものの、まだ朝晩は寒い。",
            "german": "Es ist zwar Frühling, aber morgens und abends ist es noch kalt.",
            "start": 1,
            "answer": "とはいうものの",
            "acceptedAnswers": [
              "とはいうものの",
              "というものの",
              "とはいえ",
              "といっても",
              "とはいっても"
            ],
            "distractors": [
              {
                "text": "というより",
                "reason": "というより korrigiert eine Beschreibung („eher als“); „eher Frühling als kalt“ ergibt keinen Sinn."
              },
              {
                "text": "からといって",
                "reason": "Nach einem Nomen bräuchte es だからといって, und der Hauptsatz müsste eine Schlussfolgerung verneinen."
              },
              {
                "text": "とすれば",
                "reason": "とすれば („angenommen, dass“) ist hypothetisch und widerspricht der tatsächlichen Kälte."
              }
            ]
          }
        }
      },
      {
        "japanese": "日本に10年住んでいるとはいうものの、敬語はいまだに難しい。",
        "romaji": "Nihon ni jūnen sunde iru to wa iu mono no, keigo wa imada ni muzukashii.",
        "german": "Ich lebe zwar seit zehn Jahren in Japan, aber Keigo finde ich immer noch schwierig."
      },
      {
        "japanese": "ダイエットを始めた。とはいうものの、甘いものはやめられない。",
        "romaji": "Daietto o hajimeta. To wa iu mono no, amai mono wa yamerarenai.",
        "german": "Ich habe mit einer Diät angefangen. Trotzdem kann ich von Süßem nicht lassen."
      }
    ],
    "notes": "Sehr nah an ～とはいえ (N2); とはいえ ist knapper und etwas schriftsprachlicher. ～ものの (N3) steht direkt nach einem Satz ohne と(は)いう und räumt eine eigene Tatsache ein. ～といっても betont eher, dass etwas weniger ist als erwartet („Urlaub – aber nur zwei Tage“).",
    "related": [
      "n2-to-wa-ie",
      "n3-mono-no"
    ]
  },
  {
    "id": "n2-te-wa-naranai",
    "pattern": "～てはならない",
    "level": "N2",
    "category": "Verben",
    "meaning": "man darf nicht (formell)",
    "explanation": "てはならない formuliert ein striktes Verbot oder eine moralische Pflicht, etwas zu unterlassen: „Das darf nicht geschehen.“ Förmlicher und allgemeiner als ～てはいけない – typisch für Gesetze, Regeln, Reden und Leitartikel. Gesprochen wirkt es feierlich oder belehrend.",
    "formation": "Verb (て-Form) + はならない / はなりません",
    "examples": [
      {
        "japanese": "この悲劇を決して忘れてはならない。",
        "romaji": "Kono higeki o kesshite wasurete wa naranai.",
        "german": "Diese Tragödie darf niemals vergessen werden.",
        "cloze": {
          "start": 10,
          "answer": "てはならない",
          "quiz": {
            "level": "N2",
            "japanese": "この悲劇を決して忘れてはならない。",
            "german": "Diese Tragödie darf niemals vergessen werden.",
            "start": 10,
            "answer": "てはならない",
            "acceptedAnswers": [
              "てはならない",
              "てはいけない",
              "てはなりません"
            ],
            "distractors": [
              {
                "text": "てもかまわない",
                "reason": "決して verlangt eine Verneinung; てもかまわない ist eine Erlaubnis."
              },
              {
                "text": "てたまらない",
                "reason": "てたまらない drückt ein unerträgliches Gefühl aus und passt nicht zu 決して."
              },
              {
                "text": "てばかりいる",
                "reason": "決して verlangt eine Verneinung; てばかりいる beschreibt eine Gewohnheit."
              }
            ]
          }
        }
      },
      {
        "japanese": "会議の内容を外部に漏らしてはならない。",
        "romaji": "Kaigi no naiyō o gaibu ni morashite wa naranai.",
        "german": "Der Inhalt der Besprechung darf nicht nach außen dringen."
      },
      {
        "japanese": "人の命を軽く扱ってはならない。",
        "romaji": "Hito no inochi o karuku atsukatte wa naranai.",
        "german": "Mit Menschenleben darf man nicht leichtfertig umgehen."
      }
    ],
    "notes": "Verwechslungsgefahr mit ～てならない (N3, ohne は): 心配でならない bedeutet „ich mache mir schrecklich Sorgen“ und drückt ein unkontrollierbares Gefühl aus. てはならない ist dagegen ein Verbot. Im Alltag reicht ～てはいけない; てはならない klingt nach Grundsatz.",
    "related": [
      "n4-tewa-ikenai",
      "n3-te-naranai"
    ]
  },
  {
    "id": "n2-neba-naranai",
    "pattern": "～ねばならない / ～ねばならぬ",
    "level": "N2",
    "category": "Verben",
    "meaning": "müssen (schriftsprachlich)",
    "explanation": "ねばならない ist die schriftsprachliche, etwas altertümliche Entsprechung von ～なければならない: „muss unbedingt“. Wirkt entschlossen und feierlich; typisch für Reden, Leitartikel, Literatur und Mottos. ねばならぬ klingt noch archaischer. する wird zu せねばならない.",
    "formation": "Verb (ない-Stamm) + ねばならない / ねばならぬ (する → せねばならない)",
    "examples": [
      {
        "japanese": "我々はこの問題に真剣に取り組まねばならない。",
        "romaji": "Wareware wa kono mondai ni shinken ni torikumaneba naranai.",
        "german": "Wir müssen uns diesem Problem ernsthaft stellen.",
        "cloze": {
          "start": 15,
          "answer": "ねばならない",
          "quiz": {
            "level": "N2",
            "japanese": "我々はこの問題に真剣に取り組まねばならない。",
            "german": "Wir müssen uns diesem Problem ernsthaft stellen.",
            "start": 15,
            "answer": "ねばならない",
            "acceptedAnswers": [
              "ねばならない",
              "ねばならぬ",
              "なければならない",
              "なくてはならない"
            ],
            "distractors": [
              {
                "text": "ないならない",
                "reason": "ならない kann nicht direkt an die ない-Form anschließen; nötig ist なければ oder ねば."
              },
              {
                "text": "ねばなる",
                "reason": "Die Pflicht-Konstruktion verlangt die verneinte Form ならない."
              },
              {
                "text": "ずじまいだ",
                "reason": "ずじまいだ bedauert etwas Verpasstes („am Ende doch nicht“) und drückt keine Pflicht aus."
              }
            ]
          }
        }
      },
      {
        "japanese": "約束は守らねばならない。",
        "romaji": "Yakusoku wa mamoraneba naranai.",
        "german": "Versprechen muss man halten."
      },
      {
        "japanese": "明日までにこの報告書を完成させねばならない。",
        "romaji": "Ashita made ni kono hōkokusho o kansei saseneba naranai.",
        "german": "Bis morgen muss ich diesen Bericht fertigstellen."
      }
    ],
    "notes": "Bedeutung wie ～なければならない (N5), aber mit schriftsprachlichem, entschlossenem Klang – im lockeren Gespräch wirkt es theatralisch. ～ざるを得ない (N2) bedeutet dagegen „nicht umhinkönnen“, also eine widerwillige Notwendigkeit. Achtung: する wird zu せねば, nicht しねば.",
    "related": [
      "nakereba-naranai",
      "n3-zaruwoenai"
    ]
  },
  {
    "id": "n2-ttara",
    "pattern": "～ったら",
    "level": "N2",
    "category": "Partikel",
    "meaning": "(genervt) was ... angeht; ... also wirklich!",
    "explanation": "ったら greift eine vertraute Person als Thema auf, über die sich der Sprecher ärgert, wundert oder amüsiert: „Meine Mutter also – ständig ...“. Auch als Ausruf nach einem Namen (お母さんったら！). Sehr umgangssprachlich, typisch unter Familie und Freunden.",
    "formation": "Nomen (meist Person) + ったら",
    "examples": [
      {
        "japanese": "うちの母ったら、何度言っても同じ話ばかりするの。",
        "romaji": "Uchi no haha ttara, nando itte mo onaji hanashi bakari suru no.",
        "german": "Meine Mutter also – egal wie oft ich es ihr sage, sie erzählt immer dieselben Geschichten.",
        "cloze": {
          "start": 4,
          "answer": "ったら",
          "quiz": {
            "level": "N2",
            "japanese": "うちの母ったら、何度言っても同じ話ばかりするの。",
            "german": "Meine Mutter also – egal wie oft ich es ihr sage, sie erzählt immer dieselben Geschichten.",
            "start": 4,
            "answer": "ったら",
            "acceptedAnswers": [
              "ったら",
              "ときたら",
              "って"
            ],
            "distractors": [
              {
                "text": "ばかりか",
                "reason": "ばかりか verlangt eine Steigerung mit も im Folgesatz, kein Thema."
              },
              {
                "text": "につき",
                "reason": "につき ist eine amtliche Begründung („wegen“) und passt nicht zur Klage über die Mutter."
              },
              {
                "text": "をめぐって",
                "reason": "をめぐって verlangt einen Streit um etwas; die Mutter ist hier das Thema, nicht der Streitpunkt."
              }
            ]
          }
        }
      },
      {
        "japanese": "田中さんったら、また会議の時間を間違えたみたい。",
        "romaji": "Tanaka-san ttara, mata kaigi no jikan o machigaeta mitai.",
        "german": "Also dieser Tanaka – er hat sich wohl schon wieder in der Besprechungszeit geirrt."
      },
      {
        "japanese": "もう、お兄ちゃんったら！",
        "romaji": "Mō, oniichan ttara!",
        "german": "Mensch, großer Bruder, also wirklich!"
      }
    ],
    "notes": "～ときたら (N1) ist ähnlich, aber fast immer scharf kritisierend und etwas derber; ったら kann auch liebevoll-genervt klingen. Nicht verwechseln mit der Bedingung ～たら oder mit ～ったら als Nachdruck bei Aufforderungen (早くしてったら！ „jetzt mach schon!“).",
    "related": [
      "n1-to-kitara",
      "n4-tte",
      "n3-tteba",
      "n1-ttara-nai"
    ]
  },
  {
    "id": "n2-toka-denbun",
    "pattern": "～とか（伝聞）",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "angeblich, soweit ich gehört habe",
    "explanation": "Satzfinales とか gibt eine gehörte Information unsicher und beiläufig weiter: „Er soll wohl heiraten, habe ich gehört.“ Der Sprecher distanziert sich leicht vom Wahrheitsgehalt. Umgangssprachlich, aber auch in höflichen Gesprächen (～とかで / ～とか聞きました) verbreitet.",
    "formation": "Satz (einfache Form) + とか / とかで / とか聞いた",
    "examples": [
      {
        "japanese": "田中さん、来月結婚するとか。",
        "romaji": "Tanaka-san, raigetsu kekkon suru to ka.",
        "german": "Herr Tanaka soll nächsten Monat heiraten, habe ich gehört.",
        "cloze": {
          "start": 11,
          "answer": "とか",
          "quiz": {
            "level": "N2",
            "japanese": "田中さん、来月結婚するとか。",
            "german": "Herr Tanaka soll nächsten Monat heiraten, habe ich gehört.",
            "start": 11,
            "answer": "とか",
            "acceptedAnswers": [
              "とか",
              "そうだ",
              "らしい",
              "って",
              "そうです"
            ],
            "distractors": [
              {
                "text": "ことか",
                "reason": "ことか ist ein Ausruf des Staunens (どんなに～ことか) und gibt keine Neuigkeit weiter."
              },
              {
                "text": "ことに",
                "reason": "ことに verlangt ein Gefühlswort davor und einen folgenden Satz."
              },
              {
                "text": "ばかりか",
                "reason": "ばかりか verlangt einen Folgesatz mit も und kann den Satz nicht beenden."
              }
            ]
          }
        }
      },
      {
        "japanese": "部長は風邪で休むとかで、今日の会議は延期になった。",
        "romaji": "Buchō wa kaze de yasumu to ka de, kyō no kaigi wa enki ni natta.",
        "german": "Der Abteilungsleiter fehlt wohl wegen einer Erkältung, deshalb wurde die heutige Besprechung verschoben."
      },
      {
        "japanese": "今年の夏は例年より暑くなるとか。",
        "romaji": "Kotoshi no natsu wa reinen yori atsuku naru to ka.",
        "german": "Dieser Sommer soll angeblich heißer werden als sonst."
      }
    ],
    "notes": "～そうだ (伝聞, N4) gibt Gehörtes sachlich weiter; とか klingt vager und beiläufiger, fast wie „oder so“. Nicht verwechseln mit dem aufzählenden ～とか～とか (N4, „zum Beispiel ... und ...“). ～とのことだ ist die förmliche, präzise Entsprechung.",
    "related": [
      "n4-sou-hearsay",
      "n2-to-no-koto-da"
    ]
  },
  {
    "id": "n2-tokoro-wo-miru-to",
    "pattern": "～ところを見ると / ～ところからすると",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "wenn man sieht, dass ...; daraus schließend",
    "explanation": "ところを見ると leitet aus einer konkreten Beobachtung eine Vermutung ab: „So wie er lächelt, ist wohl alles gut gegangen.“ Der Hauptsatz endet meist mit らしい, ようだ, に違いない oder だろう. Neutral; gesprochen und geschrieben.",
    "formation": "Verb / い-Adjektiv (einfache Form) + ところを見ると / ところからすると; Hauptsatz mit らしい・ようだ・に違いない",
    "examples": [
      {
        "japanese": "嬉しそうな顔をしているところを見ると、試験に合格したらしい。",
        "romaji": "Ureshisō na kao o shite iru tokoro o miru to, shiken ni gōkaku shita rashii.",
        "german": "So wie er strahlt, hat er die Prüfung wohl bestanden.",
        "cloze": {
          "start": 11,
          "answer": "ところを見ると",
          "quiz": {
            "level": "N2",
            "japanese": "嬉しそうな顔をしているところを見ると、試験に合格したらしい。",
            "german": "So wie er strahlt, hat er die Prüfung wohl bestanden.",
            "start": 11,
            "answer": "ところを見ると",
            "acceptedAnswers": [
              "ところを見ると",
              "ところからすると",
              "ところから見ると",
              "ところをみると"
            ],
            "distractors": [
              {
                "text": "ところに",
                "reason": "ところに („gerade als“) verlangt ein hinzukommendes Ereignis, keine Vermutung."
              },
              {
                "text": "ところで",
                "reason": "ところで steht in dieser Bedeutung nach der た-Form („selbst wenn“) und passt nicht zu らしい."
              },
              {
                "text": "くせに",
                "reason": "くせに („obwohl“, vorwurfsvoll) verlangt einen Gegensatz; Freude und Bestehen widersprechen sich nicht."
              }
            ]
          }
        }
      },
      {
        "japanese": "電気が消えているところを見ると、もう誰もいないようだ。",
        "romaji": "Denki ga kiete iru tokoro o miru to, mō dare mo inai yō da.",
        "german": "Da das Licht aus ist, ist wohl niemand mehr da."
      },
      {
        "japanese": "何も言わないところからすると、彼は反対なのだろう。",
        "romaji": "Nani mo iwanai tokoro kara suru to, kare wa hantai na no darō.",
        "german": "Da er nichts sagt, ist er wohl dagegen."
      }
    ],
    "notes": "～からすると (N2) nennt allgemein eine Grundlage des Urteils (話し方からすると); ところを見ると verlangt eine konkret beobachtete Handlung oder Situation. Nicht verwechseln mit ～ところを (N1, entschuldigend: お忙しいところを) oder ～ところに („gerade als“).",
    "related": [
      "n1-kara-suru-to",
      "n2-tokoro-ni"
    ]
  },
  {
    "id": "n2-mo-ba-mo",
    "pattern": "～も～ば～も",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "sowohl ... als auch; mal ... mal",
    "explanation": "AもVばBもV reiht zwei Tatsachen gleichen Typs aneinander, meist um Vielseitigkeit oder Gegensätze zu betonen: „Er singt und tanzt auch.“ Häufig in der festen Form ～もあれば～もある („es gibt ... und auch ...“). Neutral bis leicht gehoben; in Gesprächen und Texten.",
    "formation": "Nomen A + も + Verb/Adjektiv (ば-Form) + Nomen B + も + Verb/Adjektiv; fest: ～もあれば～もある",
    "examples": [
      {
        "japanese": "人生には、いい時もあれば悪い時もある。",
        "romaji": "Jinsei ni wa, ii toki mo areba warui toki mo aru.",
        "german": "Im Leben gibt es gute und schlechte Zeiten.",
        "cloze": {
          "start": 9,
          "answer": "あれば",
          "quiz": {
            "level": "N2",
            "japanese": "人生には、いい時もあれば悪い時もある。",
            "german": "Im Leben gibt es gute und schlechte Zeiten.",
            "start": 9,
            "answer": "あれば",
            "acceptedAnswers": [
              "あれば",
              "あるし",
              "あり"
            ],
            "distractors": [
              {
                "text": "あるどころか",
                "reason": "どころか kehrt eine Erwartung um; gute und schlechte Zeiten stehen hier gleichrangig nebeneinander."
              },
              {
                "text": "あるくせに",
                "reason": "くせに ist vorwurfsvoll („obwohl“) und passt nicht zu einer neutralen Lebensweisheit."
              },
              {
                "text": "あるあまり",
                "reason": "あまり („vor lauter“) verlangt ein Gefühl oder Übermaß als Ursache."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼は歌も歌えば、ダンスもする。",
        "romaji": "Kare wa uta mo utaeba, dansu mo suru.",
        "german": "Er singt und tanzt auch."
      },
      {
        "japanese": "この店は値段も安ければ、味もいい。",
        "romaji": "Kono mise wa nedan mo yasukereba, aji mo ii.",
        "german": "In diesem Lokal sind die Preise niedrig und das Essen ist auch noch gut."
      }
    ],
    "notes": "Anders als die Bedingungsform ～ば drückt ば hier keine Bedingung aus, sondern verbindet zwei parallele Aussagen. ～も～し～も (N4) ist gleichbedeutend, aber umgangssprachlicher. ～も～なら～も (N2) sieht ähnlich aus, ist aber ein Vorwurf an beide Seiten.",
    "related": [
      "n4-shi",
      "n2-mo-nara-mo"
    ]
  },
  {
    "id": "n2-wa-betsu-to-shite",
    "pattern": "～は別として / ～は別にして",
    "level": "N2",
    "category": "Partikel",
    "meaning": "abgesehen von, ausgenommen",
    "explanation": "は別として nimmt einen Punkt oder Fall aus der folgenden Aussage heraus: „X ausgenommen, gilt ...“. Anders als bei はともかく wird X nicht als unwichtig abgetan, sondern als Sonderfall behandelt. Neutral bis formell; oft mit Fragesätzen (～かどうかは別として).",
    "formation": "Nomen + は別として / は別にして; Fragesatz + か(どうか) + は別として",
    "examples": [
      {
        "japanese": "一部の専門家は別として、この問題を知る人はほとんどいない。",
        "romaji": "Ichibu no senmonka wa betsu to shite, kono mondai o shiru hito wa hotondo inai.",
        "german": "Abgesehen von einigen Fachleuten kennt kaum jemand dieses Problem.",
        "cloze": {
          "start": 6,
          "answer": "は別として",
          "quiz": {
            "level": "N2",
            "japanese": "一部の専門家は別として、この問題を知る人はほとんどいない。",
            "german": "Abgesehen von einigen Fachleuten kennt kaum jemand dieses Problem.",
            "start": 6,
            "answer": "は別として",
            "acceptedAnswers": [
              "は別として",
              "は別にして",
              "を除いて",
              "を除けば",
              "以外"
            ],
            "distractors": [
              {
                "text": "はもちろん",
                "reason": "はもちろん schließt die Fachleute ein („sowieso, und auch“) und widerspricht ほとんどいない."
              },
              {
                "text": "に限って",
                "reason": "に限って hebt „ausgerechnet“ die Fachleute hervor und ergibt mit dem Rest des Satzes keinen Sinn."
              },
              {
                "text": "をはじめ",
                "reason": "をはじめ nennt ein erstes Beispiel einer Gruppe, die dann gemeinsam etwas tut, keine Ausnahme."
              }
            ]
          }
        }
      },
      {
        "japanese": "好きか嫌いかは別として、この仕事はやらなければならない。",
        "romaji": "Suki ka kirai ka wa betsu to shite, kono shigoto wa yaranakereba naranai.",
        "german": "Ob man sie mag oder nicht – diese Arbeit muss erledigt werden."
      },
      {
        "japanese": "値段は別にして、デザインは申し分ない。",
        "romaji": "Nedan wa betsu ni shite, dezain wa mōshibun nai.",
        "german": "Vom Preis einmal abgesehen, ist das Design tadellos."
      }
    ],
    "notes": "Nahe an ～はともかく: はともかく stellt X als zweitrangig zurück, は別として klammert X sachlich als Sonderfall aus. ～を除いて (N2) schließt ein Element noch formeller aus einer Menge aus und steht typischerweise bei Allaussagen (全員, 毎日).",
    "related": [
      "n2-wa-tomokaku",
      "n2-wo-nozoite"
    ]
  },
  {
    "id": "n2-ni-kakatte-iru",
    "pattern": "～にかかっている",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "hängt ab von, liegt an",
    "explanation": "にかかっている drückt aus, dass ein Ergebnis entscheidend von einem Faktor oder einer Person abhängt: „Der Erfolg hängt von deinem Einsatz ab.“ Betont Verantwortung und Gewicht dieses Faktors. Neutral; häufig in Reden, Sport und Wirtschaft, oft mit ～かどうかは.",
    "formation": "Nomen + にかかっている; Fragesatz + か(どうか) + にかかっている",
    "examples": [
      {
        "japanese": "試合に勝てるかどうかは、選手たちの努力にかかっている。",
        "romaji": "Shiai ni kateru ka dō ka wa, senshutachi no doryoku ni kakatte iru.",
        "german": "Ob wir das Spiel gewinnen, hängt vom Einsatz der Spieler ab.",
        "cloze": {
          "start": 19,
          "answer": "にかかっている",
          "quiz": {
            "level": "N2",
            "japanese": "試合に勝てるかどうかは、選手たちの努力にかかっている。",
            "german": "Ob wir das Spiel gewinnen, hängt vom Einsatz der Spieler ab.",
            "start": 19,
            "answer": "にかかっている",
            "acceptedAnswers": [
              "にかかっている",
              "次第だ",
              "次第である",
              "によって決まる"
            ],
            "distractors": [
              {
                "text": "に過ぎない",
                "reason": "に過ぎない („nur“) spielt herunter und nennt keine Abhängigkeit."
              },
              {
                "text": "に違いない",
                "reason": "に違いない drückt eine Vermutung aus; „ob wir gewinnen, ist sicher der Einsatz“ ergibt keinen Sinn."
              },
              {
                "text": "にわたる",
                "reason": "にわたる verlangt eine Zeit- oder Raumspanne."
              }
            ]
          }
        }
      },
      {
        "japanese": "会社の将来は、この新製品が売れるかどうかにかかっている。",
        "romaji": "Kaisha no shōrai wa, kono shin-seihin ga ureru ka dō ka ni kakatte iru.",
        "german": "Die Zukunft der Firma hängt davon ab, ob sich dieses neue Produkt verkauft."
      },
      {
        "japanese": "合格できるかどうかは、これからの一か月にかかっている。",
        "romaji": "Gōkaku dekiru ka dō ka wa, kore kara no ikkagetsu ni kakatte iru.",
        "german": "Ob du bestehst, entscheidet sich im kommenden Monat."
      }
    ],
    "notes": "～次第だ ist gleichbedeutend, aber knapper (努力次第だ). ～によって (N4) beschreibt neutral eine Abhängigkeit oder Variation (国によって違う); にかかっている betont, dass alles an diesem einen Faktor hängt. Nicht verwechseln mit ～にかかわる (N2, „betreffen, auf dem Spiel stehen“: 命にかかわる).",
    "related": [
      "n3-shidai",
      "n2-ni-kakawaru"
    ]
  },
  {
    "id": "n2-hodo-no-koto-dewa-nai",
    "pattern": "～ほどのことではない / ～ほどのことはない",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "nicht so schlimm, dass man ...; nicht der Rede wert",
    "explanation": "ほどのことではない stellt fest, dass etwas nicht ernst oder wichtig genug ist, um eine bestimmte (übertriebene) Reaktion zu rechtfertigen: „Das ist nicht so schlimm, dass man zum Arzt müsste.“ Beruhigend oder herunterspielend; gesprochen und geschrieben.",
    "formation": "Verb (Wörterbuchform) + ほどのことではない / ほどのことはない; Nomen + ほどのことではない",
    "examples": [
      {
        "japanese": "ちょっとした風邪だから、病院に行くほどのことではない。",
        "romaji": "Chotto shita kaze da kara, byōin ni iku hodo no koto de wa nai.",
        "german": "Es ist nur eine leichte Erkältung – nicht so schlimm, dass ich ins Krankenhaus müsste.",
        "cloze": {
          "start": 17,
          "answer": "ほどのことではない",
          "quiz": {
            "level": "N2",
            "japanese": "ちょっとした風邪だから、病院に行くほどのことではない。",
            "german": "Es ist nur eine leichte Erkältung – nicht so schlimm, dass ich ins Krankenhaus müsste.",
            "start": 17,
            "answer": "ほどのことではない",
            "acceptedAnswers": [
              "ほどのことではない",
              "ほどのことはない",
              "ほどではない",
              "ことはない"
            ],
            "distractors": [
              {
                "text": "ことになる",
                "reason": "ことになる („es läuft darauf hinaus“) widerspricht ちょっとした風邪だから."
              },
              {
                "text": "しかない",
                "reason": "しかない („bleibt nichts anderes übrig“) widerspricht der leichten Erkältung."
              },
              {
                "text": "べきだ",
                "reason": "べきだ fordert den Krankenhausbesuch und passt nicht zur Begründung „nur eine leichte Erkältung“."
              }
            ]
          }
        }
      },
      {
        "japanese": "心配するほどのことはないよ。すぐに治るから。",
        "romaji": "Shinpai suru hodo no koto wa nai yo. Sugu ni naoru kara.",
        "german": "Kein Grund zur Sorge. Das heilt schnell wieder."
      },
      {
        "japanese": "わざわざ謝りに来るほどのことではありませんよ。",
        "romaji": "Wazawaza ayamari ni kuru hodo no koto de wa arimasen yo.",
        "german": "Deswegen müssen Sie doch nicht extra vorbeikommen, um sich zu entschuldigen."
      }
    ],
    "notes": "～ことはない (N2) sagt direkt „es ist nicht nötig“; ほどのことではない begründet dies mit der geringen Tragweite der Sache. ～までもない (N1) bedeutet dagegen „es ist überflüssig, weil ohnehin klar“ (言うまでもない), nicht „zu unbedeutend“.",
    "related": [
      "n2-koto-wa-nai",
      "n1-made-mo-nai"
    ]
  },
  {
    "id": "n2-te-demo",
    "pattern": "～てでも",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "selbst wenn man dafür ... muss; koste es, was es wolle",
    "explanation": "てでも drückt starke Entschlossenheit aus: Um ein Ziel zu erreichen, ist man bereit, sogar ein extremes Mittel einzusetzen – „notfalls sogar ...“. Der Hauptsatz enthält meist einen Wunsch oder Willen (～たい, ～つもりだ, ～なければならない). Gesprochen und geschrieben.",
    "formation": "Verb (て-Form) + でも + Wunsch / Wille / Pflicht",
    "examples": [
      {
        "japanese": "借金をしてでも、この店を続けたい。",
        "romaji": "Shakkin o shite demo, kono mise o tsuzuketai.",
        "german": "Ich will diesen Laden weiterführen, notfalls auch mit Schulden.",
        "cloze": {
          "start": 4,
          "answer": "てでも",
          "quiz": {
            "level": "N2",
            "japanese": "借金をしてでも、この店を続けたい。",
            "german": "Ich will diesen Laden weiterführen, notfalls auch mit Schulden.",
            "start": 4,
            "answer": "てでも",
            "acceptedAnswers": [
              "てでも"
            ],
            "distractors": [
              {
                "text": "たきり",
                "reason": "たきり („seitdem nicht mehr“) ergibt mit dem Wunsch, weiterzumachen, keinen Sinn."
              },
              {
                "text": "たあげく",
                "reason": "あげく beschreibt ein eingetretenes schlechtes Ergebnis und kann nicht mit einem Wunsch (～たい) enden."
              },
              {
                "text": "たとたん",
                "reason": "とたん verlangt ein unmittelbar eingetretenes Ereignis, keinen Wunsch im Hauptsatz."
              }
            ]
          }
        }
      },
      {
        "japanese": "どんなことをしてでも、家族を守るつもりだ。",
        "romaji": "Donna koto o shite demo, kazoku o mamoru tsumori da.",
        "german": "Ich werde meine Familie beschützen, koste es, was es wolle."
      },
      {
        "japanese": "徹夜してでも、明日までにこの資料を仕上げなければならない。",
        "romaji": "Tetsuya shite demo, ashita made ni kono shiryō o shiagenakereba naranai.",
        "german": "Und wenn ich die Nacht durcharbeiten muss – diese Unterlagen müssen bis morgen fertig werden."
      }
    ],
    "notes": "Gegenstück zu ～てまで: てまで steht häufig mit Kritik oder Verneinung („so weit würde ich nicht gehen“), てでも mit positivem Willen („dafür würde ich sogar ...“). Nicht verwechseln mit ～ても (N4, „auch wenn“), das nur einräumt, ohne Entschlossenheit auszudrücken.",
    "related": [
      "n2-te-made",
      "temo"
    ]
  },
  {
    "id": "n2-you-ni-yotte-wa",
    "pattern": "～ようによっては",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "je nachdem, wie man ...; aus einem bestimmten Blickwinkel",
    "explanation": "ようによっては drückt aus, dass sich eine Sache je nach Art des Betrachtens oder Vorgehens ganz anders darstellen kann: „Je nachdem, wie man es sieht, ist das sogar eine Chance.“ Meist mit 考える, 見る, やる; der Hauptsatz enthält oft eine überraschende Sicht.",
    "formation": "Verb (ます-Stamm) + ようによっては",
    "examples": [
      {
        "japanese": "考えようによっては、この失敗もいい経験だ。",
        "romaji": "Kangaeyō ni yotte wa, kono shippai mo ii keiken da.",
        "german": "Je nachdem, wie man es betrachtet, ist auch dieser Misserfolg eine gute Erfahrung.",
        "cloze": {
          "start": 2,
          "answer": "ようによっては",
          "quiz": {
            "level": "N2",
            "japanese": "考えようによっては、この失敗もいい経験だ。",
            "german": "Je nachdem, wie man es betrachtet, ist auch dieser Misserfolg eine gute Erfahrung.",
            "start": 2,
            "answer": "ようによっては",
            "acceptedAnswers": [
              "ようによっては",
              "方によっては"
            ],
            "distractors": [
              {
                "text": "ようがなく",
                "reason": "ようがなく („ohne Möglichkeit“) widerspricht der positiven Umdeutung im Hauptsatz."
              },
              {
                "text": "ようにも",
                "reason": "ようにも verlangt die Volitionalform und eine Verneinung (考えようにも考えられない)."
              },
              {
                "text": "ようとして",
                "reason": "ようとして („beim Versuch, zu ...“) passt nicht zu einer Bewertung wie いい経験だ."
              }
            ]
          }
        }
      },
      {
        "japanese": "やりようによっては、もっと早く終わらせることができる。",
        "romaji": "Yariyō ni yotte wa, motto hayaku owaraseru koto ga dekiru.",
        "german": "Je nachdem, wie man es angeht, kann man es auch schneller erledigen."
      },
      {
        "japanese": "見ようによっては、彼の発言は失礼とも取れる。",
        "romaji": "Miyō ni yotte wa, kare no hatsugen wa shitsurei to mo toreru.",
        "german": "Je nach Blickwinkel kann man seine Äußerung auch als unhöflich auffassen."
      }
    ],
    "notes": "Das Nomen ～よう (ます-Stamm + よう) bedeutet „Art und Weise“ wie in ～ようがない („keine Möglichkeit“). ～によっては (N2) steht nach gewöhnlichen Nomen (場合によっては); ようによっては bezieht sich speziell auf die Art des Tuns oder Denkens. Gleichbedeutend: 考え方によっては.",
    "related": [
      "n2-ni-yotte-wa",
      "n3-you-ga-nai"
    ]
  },
  {
    "id": "n2-wa-iu-made-mo-nai",
    "pattern": "～は言うまでもない / ～は言うまでもなく",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "selbstverständlich, ganz zu schweigen von",
    "explanation": "は言うまでもない stellt fest, dass etwas so offensichtlich ist, dass man es eigentlich nicht erwähnen müsste. Als は言うまでもなく verbindet es etwas Selbstverständliches mit einem weiteren Beispiel: „X natürlich, und auch Y“. Formell; typisch in Reden und Aufsätzen.",
    "formation": "Nomen + は言うまでもない / は言うまでもなく; Satz + の / こと + は言うまでもない",
    "examples": [
      {
        "japanese": "健康が大切なのは言うまでもない。",
        "romaji": "Kenkō ga taisetsu na no wa iu made mo nai.",
        "german": "Dass Gesundheit wichtig ist, versteht sich von selbst.",
        "cloze": {
          "start": 7,
          "answer": "は言うまでもない",
          "quiz": {
            "level": "N2",
            "japanese": "健康が大切なのは言うまでもない。",
            "german": "Dass Gesundheit wichtig ist, versteht sich von selbst.",
            "start": 7,
            "answer": "は言うまでもない",
            "acceptedAnswers": [
              "は言うまでもない",
              "はいうまでもない",
              "は言うまでもありません",
              "はもちろんだ"
            ],
            "distractors": [
              {
                "text": "はともかく",
                "reason": "はともかく verlangt einen folgenden Hauptsatz und kann den Satz nicht beenden."
              },
              {
                "text": "は言うまでもなく",
                "reason": "Die verbindende Form verlangt eine Fortsetzung mit einem weiteren Beispiel."
              },
              {
                "text": "はずがない",
                "reason": "はずがない kann nicht nach dem Themenmarker は stehen und würde die Aussage verneinen."
              }
            ]
          }
        }
      },
      {
        "japanese": "彼は英語は言うまでもなく、フランス語も話せる。",
        "romaji": "Kare wa Eigo wa iu made mo naku, Furansugo mo hanaseru.",
        "german": "Er spricht selbstverständlich Englisch und dazu auch noch Französisch."
      },
      {
        "japanese": "地震の際には、火の始末が重要であることは言うまでもない。",
        "romaji": "Jishin no sai ni wa, hi no shimatsu ga jūyō de aru koto wa iu made mo nai.",
        "german": "Es versteht sich von selbst, dass es bei einem Erdbeben wichtig ist, offenes Feuer zu löschen."
      }
    ],
    "notes": "Die allgemeine Form ～までもない (N1) bedeutet „es ist nicht nötig, zu ...“ und steht mit vielen Verben (説明するまでもない); は言うまでもない ist die feste, sehr häufige Wendung daraus. ～はもちろん (N2) ist gleichbedeutend mit は言うまでもなく, aber weniger förmlich.",
    "related": [
      "n1-made-mo-nai",
      "n2-wa-mochiron"
    ]
  },
  {
    "id": "n2-to-iu-ka-to-iu-ka",
    "pattern": "～というか～というか",
    "level": "N2",
    "category": "Satzstrukturen",
    "meaning": "sei es ... oder ...; wie soll ich sagen",
    "explanation": "というか～というか reiht zwei spontane Beschreibungen aneinander, weil keine allein treffend genug scheint: „Es war – mutig oder eher leichtsinnig.“ Drückt Zögern oder Staunen aus; der Satz endet oft mit einer zusammenfassenden Bewertung. Umgangssprachlich.",
    "formation": "Nomen / な-Adjektiv (Stamm) / Verb・い-Adjektiv (einfache Form) + というか + dito + というか",
    "examples": [
      {
        "japanese": "彼の行動は大胆というか無謀というか、とにかく驚いた。",
        "romaji": "Kare no kōdō wa daitan to iu ka mubō to iu ka, tonikaku odoroita.",
        "german": "Sein Verhalten war kühn oder eher leichtsinnig – jedenfalls war ich verblüfft.",
        "cloze": {
          "start": 7,
          "answer": "というか",
          "quiz": {
            "level": "N2",
            "japanese": "彼の行動は大胆というか無謀というか、とにかく驚いた。",
            "german": "Sein Verhalten war kühn oder eher leichtsinnig – jedenfalls war ich verblüfft.",
            "start": 7,
            "answer": "というか",
            "acceptedAnswers": [
              "というか",
              "っていうか"
            ],
            "distractors": [
              {
                "text": "にしろ",
                "reason": "にしろ～にしろ müsste in beiden Gliedern stehen; gemischt mit というか ist es ungrammatisch."
              },
              {
                "text": "だけに",
                "reason": "Nach einem な-Adjektiv bräuchte だけに ein な (大胆なだけに), und es nennt einen Grund, keine Umschreibung."
              },
              {
                "text": "からといって",
                "reason": "Nach einem な-Adjektiv bräuchte es だからといって, und es verlangt eine verneinte Schlussfolgerung."
              }
            ]
          }
        }
      },
      {
        "japanese": "あの店の料理は、懐かしいというか素朴というか、何だかほっとする味だ。",
        "romaji": "Ano mise no ryōri wa, natsukashii to iu ka soboku to iu ka, nandaka hotto suru aji da.",
        "german": "Das Essen in dem Lokal ist irgendwie nostalgisch oder schlicht – jedenfalls ein Geschmack, bei dem man sich wohlfühlt."
      },
      {
        "japanese": "驚いたというか、あきれたというか、言葉が出なかった。",
        "romaji": "Odoroita to iu ka, akireta to iu ka, kotoba ga denakatta.",
        "german": "Ob aus Staunen oder aus Fassungslosigkeit – mir fehlten die Worte."
      }
    ],
    "notes": "～やら～やら (N2) zählt mehrere Dinge oder Gefühle nebeneinander auf („teils ..., teils ...“); というか～というか sucht nach der passenden Bezeichnung für eine einzige Sache. Einzelnes ～というか korrigiert vage („oder besser gesagt“), ähnlich wie ～というより. Förmlicher: ～といおうか～といおうか.",
    "related": [
      "n2-yara-yara"
    ]
  }
]);
