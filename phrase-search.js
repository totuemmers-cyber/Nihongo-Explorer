/* "How do I say …?": finds example sentences by their English or German translation, for the global
   search (global-search.js), which loads this file and phrases-data.js the first time a phrase is
   typed. Runs in Node as well (scripts/phrase-test.cjs).

   PhraseSearch.create(sentences, lang) indexes the translations; search(query) returns the best
   sentences. Words match in any form ("wear" finds "wore", "abbiegen" finds "biege … ab") and by the
   everyday synonyms below. Every word that carries meaning has to occur; words like "the", "ich" or
   "haben" only help to order the results. When no sentence has all of them, those that
   share most of the meaning come back as similar sentences (complete: false).
   The order: how much of the query and of the sentence is shared, rare words counting more; then
   the words standing together as typed, the same negation, an easier level. */
(function (root) {
  'use strict';

  // --- Words ---
  function set(text) { var out = Object.create(null); text.split(/\s+/).forEach(function (w) { if (w) out[w] = true; }); return out; }
  // "base form form": every form leads to the base.
  function forms(text) {
    var out = Object.create(null);
    text.split(/\s*;\s*/).forEach(function (line) {
      var words = line.trim().split(/\s+/);
      words.forEach(function (w) { if (w && !out[w]) out[w] = words[0]; });
    });
    return out;
  }

  // One vowel before one consonant: hat, plan, quit.
  var SHORT = /^(?:[^aeiouy]*|qu)[aeiouy][^aeiouywx]$/;
  var EN = {
    // Too common to ask for.
    stop: set('a an the to of i you he she it we they me him her us them my your his its our their mine yours this that these those is am are was were be been being ' +
      'do does did done will would shall should can could may might must have has had having and or but so as at in on for with from by about into than then there here very really just please some any ' +
      'something someone somebody sth sb anything anyone anybody one also let lets s d ll re ve m t oh up out off down over'),
    // They count when nothing else is there, and in the order.
    soft: set('make take get go have want need like put give come look let too'),
    // Get on is not get off: a sentence with the other one of a pair goes to the end.
    opposite: { on: 'off', off: 'on', up: 'down', down: 'up', 'in': 'out', out: 'in', 'with': 'without', before: 'after', after: 'before' },
    question: set('what where when who whom whose why how which'),
    negative: set('not no never nothing nobody none cannot without'),
    forms: forms('be is am are was were been being; have has had having; do does did done doing; go goes went gone going; get gets got gotten getting; make makes made making; ' +
      'take takes took taken taking; come came coming; see saw seen; say said; tell told; think thought; know knew known; give gave given; find found; leave left_ leaving; feel felt; ' +
      'become became; keep kept; begin began begun; show shown; hear heard; run ran running; hold held; bring brought; write wrote written; sit sat sitting; stand stood; lose lost losing; ' +
      'pay paid; meet met; set setting; learn learnt; lead led; understand understood; speak spoke spoken; read reading; spend spent; grow grew grown; win won winning; teach taught; buy bought; send sent; ' +
      'fall fell fallen; cut cutting; build built; sleep slept asleep; wear wore worn; eat ate eaten; drink drank drunk; drive drove driven; ride rode ridden; fly flew flown flies; sing sang sung; ' +
      'swim swam swum swimming; throw threw thrown; catch caught; fight fought; sell sold; break broke broken; choose chose chosen; forget forgot forgotten; wake woke woken; ' +
      'steal stole stolen; freeze froze frozen; hide hid hidden; draw drew drawn; blow blew blown; shake shook shaken; rise rose risen; lie lay lain lying; lend lent; bend bent; burn burnt; dream dreamt; ' +
      'hang hung; hit hitting; hurt hurting; put putting; let letting; shut shutting; quit quitting; stick stuck; bite bit bitten; tear tore torn; swear swore sworn; shine shone; shoot shot; ' +
      'use used using; die dies died dying; tie tied tying; child children; man men; woman women; person people; foot feet; tooth teeth; mouse mice; wife wives; knife knives; life lives; leaf leaves_; ' +
      'half halves; late later latest; early earlier earliest; easy easier easiest; busy busier; happy happier; big bigger biggest; hot hotter hottest; ' +
      'delay delayed; reserve reservation reservations; allergy allergic allergies; bus buses; gas gases; arrive arrival; depart departure; cancel cancelled canceled cancellation; pain painful; ache aches aching; expire expired'),
    synonyms: ['toilet|restroom|bathroom|washroom|loo|lavatory', 'picture|photo|photograph', 'late|delay', 'wear|put on|dress', 'sick|ill|unwell', 'movie|film|cinema', 'subway|metro|underground',
      'apartment|flat', 'vacation|holiday', 'phone|telephone|cellphone|smartphone|mobile', 'buy|purchase', 'luggage|baggage|suitcase', 'bill|check', 'trash|garbage|rubbish|waste', 'elevator|lift',
      'store|shop|supermarket', 'taxi|cab', 'mom|mother|mum', 'dad|father', 'child|kid', 'begin|start', 'finish|end', 'speak|talk', 'big|large|huge', 'small|little|tiny', 'fast|quick|quickly',
      'beautiful|pretty', 'delicious|tasty', 'refrigerator|fridge', 'tv|television', 'bicycle|bike', 'airplane|plane|aeroplane', 'stomachache|bellyache',
      'reserve|book', 'job|work', 'road|street', 'change|transfer|switch', 'repeat|say again', 'broken|break', 'cost|price', 'ticket|fare', 'near|nearby|close', 'nervous|anxious', 'angry|mad', 'glad|happy',
      'medicine|pill|drug|medication', 'doctor|hospital', 'city|town', 'soccer|football', 'autumn|fall', 'marry|married|wedding', 'colleague|coworker', 'boss|manager|supervisor', 'wash|clean', 'sweater|pullover', 'pants|trousers', 'candy|sweets', 'quit|resign', 'ontime|punctual|punctually', 'exam|test|examination', 'laundry|clothes', 'dish|plate', 'rent|hire', 'mistake|error', 'answer|reply', 'choose|select|pick', 'explain|explanation', 'invite|invitation', 'renew|extend', 'plant|flower', 'charge|recharge', 'boring|dull', 'repair|fix', 'arrive|reach', 'money|cash', 'transfer|remit'],
    stem: function (w) {
      var s = w;
      if (/^[a-z]+$/.test(s) && s.length > 3) {
        if (/(ies|ied)$/.test(s) && s.length > 4) s = s.slice(0, -3) + 'y';
        else if (/(ss|x|z|ch|sh)es$/.test(s)) s = s.slice(0, -2);
        else if (/[^sui]s$/.test(s)) s = s.slice(0, -1);
        if (/ing$/.test(s) && /[aeiouy]/.test(s.slice(0, -3)) && s.length > 5) s = base(s.slice(0, -3));
        else if (/[^e]ed$/.test(s) && /[aeiouy]/.test(s.slice(0, -2)) && s.length > 4) s = base(s.slice(0, -2));
        // The e goes, but not where it makes another word: hat and hate, plan and plane.
        if (/e$/.test(s) && s.length > 3 && !SHORT.test(s.slice(0, -1))) s = s.slice(0, -1);
      }
      return s;
      // planned → plan, hated → hate, cooked → cook.
      function base(t) { return /([bdgmnprt])\1$/.test(t) ? t.slice(0, -1) : SHORT.test(t) ? t + 'e' : t; }
    },
    clean: function (text) {
      return text.replace(/\bcan(?:'t|not)\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
        .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would').replace(/'s?\b/g, ' ')
        .replace(/\b(head|stomach|tooth|back) ache/g, '$1ache').replace(/\b(head|stomach|tooth|back)(?: is)? hurts?\b/g, '$1ache')
        .replace(/\bwhat time\b/g, 'when').replace(/\bon time\b/g, 'ontime').replace(/\bworn out\b/g, 'wornout');
    }
  };

  // Prefixes that stand apart in a German sentence: abbiegen, "ich biege links ab".
  var APART = 'heraus|hinaus|raus|rein|runter|hoch|zusammen|zuruck|entlang|vorbei|weiter|wieder|herein|herunter|hinein|kennen|spazieren|fern|fest|frei|statt|teil|nach|auf|aus|bei|ein|her|hin|los|mit|vor|weg|ab|an|um|zu';
  var APART_WORD = new RegExp('^(?:' + APART + ')$'), APART_START = new RegExp('^(' + APART + ')(.{3,})$');
  var INSIDE = new RegExp('^(' + APART + ')(?:ge|zu)(.{4,}(?:t|en))$');
  var DE = {
    stop: set('der die das den dem des ein eine einen einem einer eines ich du er sie es wir ihr mich dich sich uns euch mir dir ihm ihn ihnen mein meine meinen meinem meiner dein deine deinen deinem deiner sein seine seinen seinem seiner ihre ihren ihrem ihrer unser unsere unseren unserem ' +
      'ist bin bist sind seid war waren warst sei gewesen werde wird wirst werden wurde wurden worden habe hast hat haben hatte hatten gehabt kann kannst konnen konnte konnten will willst wollen wollte muss musst mussen musste soll sollte sollen darf durfen mochte mochten mochtest ' +
      'und oder aber dass ob als wie_ zu zum zur in im ins an am auf aus bei beim mit nach von vom vor fur uber unter um durch gegen bis seit ab da dann dort hier so auch noch nur schon sehr ganz mal bitte doch ja denn etwas etw jemand jemanden jemandem jmd jdn jdm man einmal gerade los'),
    soft: set('machen gehen nehmen kommen geben lassen tun stehen bekommen brauchen'),
    opposite: { mit: 'ohne', ohne: 'mit', vor: 'nach', nach: 'vor' },
    question: set('was wo wohin woher wann wer wen wem warum wieso weshalb wie welche welcher welches welchen wieviel'),
    negative: set('nicht kein keine keinen keinem keiner nie niemals nichts niemand ohne'),
    // Umlauts are already plain vowels here (fold).
    forms: forms('nehmen nimm nimmst nimmt nahm nahmst nahmen genommen nommen; geben gib gibst gibt gab gaben gegeben; gehen ging gingen gegangen gangen; kommen kam kamen gekommen; tragen tragt tragst trug trugen getragen; ' +
      'fahren fahrt fahrst fuhr fuhren gefahren; laufen lauft laufst lief liefen gelaufen; schlafen schlaft schlafst schlief schliefen geschlafen; sehen sieh siehst sieht sah sahen gesehen; ' +
      'essen isst iss ass assen gegessen; trinken trank tranken getrunken trunken; sprechen sprich sprichst spricht sprach sprachen gesprochen sprochen; lesen lies liest las lasen gelesen; ' +
      'schreiben schrieb schrieben geschrieben; finden fand fanden gefunden funden; bleiben blieb blieben geblieben; stehen stand standen gestanden; helfen hilf hilfst hilft half halfen geholfen holfen; ' +
      'treffen triff trifft triffst traf trafen getroffen; verlieren verlor verloren; vergessen vergiss vergisst vergass vergassen; beginnen begann begannen begonnen; bringen brachte brachten gebracht bracht; ' +
      'denken dachte dachten gedacht dacht; wissen weiss weisst wusste wussten gewusst; kennen kannte kannten gekannt; ziehen zog zogen gezogen; biegen bog bogen gebogen; fliegen flog flogen geflogen; ' +
      'schliessen schloss schlossen geschlossen; steigen stieg stiegen gestiegen; werfen wirf wirft warf warfen geworfen worfen; fallen fallt fiel fielen gefallen; halten halt haltst hielt hielten gehalten; ' +
      'lassen lasst liess liessen gelassen; rufen rief riefen gerufen; bitten bat baten gebeten; liegen lag lagen gelegen; sitzen sass sassen gesessen sessen; singen sang sangen gesungen; springen sprang sprangen gesprungen; ' +
      'schwimmen schwamm schwammen geschwommen; schneiden schnitt schnitten geschnitten; brechen brich bricht brach brachen gebrochen brochen; sterben stirbt starb starben gestorben storben; ' +
      'waschen wascht wascht wusch wuschen gewaschen; wachsen wachst wuchs wuchsen gewachsen; laden ladt ladst lud luden geladen; schlagen schlagt schlug schlugen geschlagen; fangen fangt fing fingen gefangen; ' +
      'heissen hiess hiessen geheissen; frieren fror froren gefroren; bieten bot boten geboten; scheinen schien schienen geschienen; leihen lieh liehen geliehen; streiten stritt stritten gestritten; ' +
      'reiten ritt ritten geritten; leiden litt litten gelitten; schweigen schwieg schwiegen geschwiegen; steigen stieg stiegen gestiegen; entscheiden entschied entschieden; stehlen stiehlt stahl stahlen gestohlen; ' +
      'riechen roch rochen gerochen; heben hob hoben gehoben; bewerben bewirbt bewarb bewarben beworben; empfehlen empfiehl empfiehlt empfahl empfahlen empfohlen; geniessen genoss genossen; tun tut tat taten getan; ' +
      'binden band banden gebunden bunden; gewinnen gewann gewannen gewonnen; verschwinden verschwand verschwanden verschwunden; treten tritt tritt trat traten getreten; messen misst mass massen gemessen; ' +
      'verspatung verspatet verspaten; reservieren reservierung reservierungen; erkalten erkaltung erkaltet; mude muder; spat spater; fruh fruher fruhen; gross grosser grosste; haus hauser; kind kinder; buch bucher; zahn zahne zahnen; schuh schuhe schuhen; ' +
      'mann manner; stadt stadte; arzt arzte arztin; fuss fusse fussen; hand hande handen; ei eier eiern; allergisch allergie allergien'),
    synonyms: ['toilette|wc|klo|badezimmer', 'handy|smartphone|telefon|mobiltelefon', 'foto|bild|fotografieren', 'zug|bahn', 'bauchschmerzen|magenschmerzen',
      'anziehen|tragen|aufsetzen', 'aufzug|fahrstuhl|lift', 'laden|geschaft|supermarkt', 'lecker|schmecken|kostlich', 'ticket|fahrkarte|karte', 'auto|wagen', 'arzt|doktor', 'anfangen|beginnen', 'reden|sprechen', 'bekommen|kriegen|erhalten',
      'hubsch|schon_', 'kellner|bedienung', 'rad|fahrrad', 'fernseher|fernsehen', 'mama|mutter', 'papa|vater', 'job|arbeit', 'gluckwunsch|gratulieren', 'pullover|pulli', 'wohnung|apartment', 'strasse|weg', 'mull|abfall', 'gepack|koffer', 'preis|kosten',
      'duschen|dusche', 'fruhstucken|fruhstuck', 'verlaufen|verirren|verirrt', 'schnell|rasch', 'verspatung|spat kommen|zu spat', 'medikament|medizin|tablette|arznei|pille', 'wecker|aufwecken', 'chef|vorgesetzter', 'kollege|kollegin', 'bezahlen|zahlen', 'mieten|leihen', 'umziehen|umzug', 'putzen|reinigen', 'mogen|gefallen|lieben', 'ausschalten|ausmachen|abschalten|ausstellen', 'einschalten|anmachen|anschalten', 'aufmachen|offnen|aufhaben', 'zumachen|schliessen|zuhaben', 'rausbringen|hinausbringen|herausbringen|rausstellen', 'spulen|abwaschen|abspulen|geschirr waschen',
      'geschirr|teller', 'kundigen|arbeit aufgeben|stelle aufgeben', 'portemonnaie|geldborse|brieftasche', 'schicken|senden', 'test|prufung|examen', 'antworten|antwort', 'einladen|einladung', 'fehler|irrtum', 'putzen|sauber machen', 'verlangern|erneuern', 'pass|reisepass', 'aufwachen|aufstehen', 'mittagsschlaf|nickerchen', 'uberqueren|uber strasse', 'uberweisen|uberweisung', 'stornieren|absagen|ruckgangig machen', 'reservieren|buchen|buchung', 'zuruckbekommen|zuruckerhalten|erstatten|erstattung', 'speisekarte|menu', 'schwindelig|schwindlig|schwindel', 'funktionieren|klappen'],
    stem: function (w) {
      var known = strong(w);
      if (known) w = known;
      else {
        var inside = INSIDE.exec(w);
        if (inside) { w = inside[1] + inside[2]; w = strong(w) || w; } else if (/^ge.{4,}(t|en)$/.test(w)) w = w.slice(2);
      }
      while (w.length > 3) {
        if (w.length > 5 && /(em|er)$/.test(w)) w = w.slice(0, -2);
        else if (/[estn]$/.test(w) && !/ss$/.test(w)) w = w.slice(0, -1);
        else break;
      }
      return w;
    },
    clean: function (text) {
      // The laundry is not "ich wasche", once ä is a.
      return text.replace(/\bwäsche\b/g, 'schmutzwasche').replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/\bs'/g, 'es ').replace(/'s\b/g, ' es')
        .replace(/\b(kopf|bauch|magen|zahn|hals|rucken)(?:weh\b| (?:tut |tun )?(?:sehr )?(?:weh|schmerzt)\b)/g, '$1schmerzen');
    }
  };
  var PREFIX = new RegExp('^(' + APART + '|be|ver|er|ent|zer|uber|unter)(.{3,})$');
  // The infinitive of an irregular form, also behind a prefix: "abbog" → "abbiegen".
  function strong(w) {
    if (DE.forms[w]) return DE.forms[w];
    var m = PREFIX.exec(w);
    return m && DE.forms[m[2]] ? m[1] + DE.forms[m[2]] : null;
  }

  // --- Reading a text ---
  // The words of a language with their stems.
  function reader(lang) {
    var L = lang === 'de' ? DE : EN, stems = Object.create(null), stopStems = Object.create(null), negativeStems = Object.create(null);
    function words(text) { return L.clean(text.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[-–—/]/g, ' ')).match(/[a-z0-9]+(?:[à-ɏ][a-z]*)*|[.,!?;:]/g) || []; }
    function stemOf(w) {
      var s = stems[w];
      if (s === undefined) s = stems[w] = L.stem(L === EN && L.forms[w] ? L.forms[w] : w);
      return s;
    }
    // The stems of a text in order. A German prefix that stands apart also gives "+ab".
    function read(text) {
      var list = words(text), out = [];
      for (var i = 0; i < list.length; i++) {
        var w = list[i];
        if (/^[.,!?;:]$/.test(w)) continue;
        out.push(stemOf(w));
        if (L === DE && APART_WORD.test(w) && (i === list.length - 1 || /^(?:[.,!?;:]|und|oder)$/.test(list[i + 1]))) out.push('+' + w);
      }
      return out;
    }
    Object.keys(L.stop).forEach(function (w) { stopStems[stemOf(w)] = true; });
    Object.keys(L.negative).forEach(function (w) { negativeStems[stemOf(w)] = true; });
    return { L: L, words: words, stemOf: stemOf, read: read, stopStems: stopStems, negativeStems: negativeStems };
  }
  // The stems that carry meaning (scripts/build-phrases.cjs).
  function stems(text, language) {
    return language.read(text).filter(function (s) { return s.length > 2 && s.charAt(0) !== '+' && !language.stopStems[s]; });
  }

  // --- Index ---
  var LEVEL_COST = { N5: 0, N4: 0.01, N3: 0.03, N2: 0.06, N1: 0.09 };

  // sentences: [{ translation, level, … }]; the objects are returned as they are.
  function create(sentences, lang) {
    var R = reader(lang), L = R.L, words = R.words, stemOf = R.stemOf, read = R.read, stopStems = R.stopStems, negativeStems = R.negativeStems;
    var postings = Object.create(null), sums = new Float64Array(sentences.length), tokens = [];

    sentences.forEach(function (sentence, n) {
      var list = read(sentence.translation);
      tokens.push(' ' + list.join(' ') + ' ');
      list.forEach(function (stem) {
        var at = postings[stem] || (postings[stem] = []);
        if (at[at.length - 1] !== n) at.push(n);
      });
    });
    var keys = Object.keys(postings);
    function weight(stem) {
      if (stem.charAt(0) === '+') return 0;
      if (stopStems[stem]) return 0.4;
      return Math.log(1 + sentences.length / ((postings[stem] || []).length + 1));
    }
    tokens.forEach(function (line, n) { line.trim().split(' ').forEach(function (stem) { sums[n] += weight(stem); }); });

    // --- Search ---
    function union(target, list, quality) { list.forEach(function (n) { if (!(target.get(n) >= quality)) target.set(n, quality); }); }
    // The sentences with one stem: Map(sentence → how well), 1 for the word itself.
    function direct(word) {
      var stem = stemOf(word), found = new Map();
      union(found, postings[stem] || [], 1);
      if (L === DE) {
        var full = strong(word) || word, apart = APART_START.exec(full);
        var rest = apart && postings[stemOf(apart[2])], loose = apart && postings['+' + apart[1]];
        if (rest && loose) { var here = new Set(loose); union(found, rest.filter(function (n) { return here.has(n); }), 1); }
      }
      return found;
    }
    // typed: the words the query had in its place, as good as the word itself.
    function lookup(word, typed) {
      var found = direct(word), stem = stemOf(word);
      // German compounds by their last part: "Reservierung" finds "Hotelreservierung".
      if (L === DE) [stem, word].forEach(function (end) {
        if (end.length >= 5) keys.forEach(function (key) {
          if (key.length > end.length + 2 && key.slice(-end.length) === end) union(found, postings[key], 0.7);
        });
      });
      L.synonyms.forEach(function (line) {
        var group = line.replace(/_/g, '').split('|');
        if (!group.some(function (w) { return w.indexOf(' ') === -1 && stemOf(w) === stem; })) return;
        group.forEach(function (other) {
          var parts = other.split(' ').map(direct);
          var list = Array.from(parts[0].keys()).filter(function (n) { return parts.every(function (p) { return p.has(n); }); });
          union(found, list, other === typed ? 1 : 0.8);
        });
      });
      return found;
    }

    // Two words that are one of the synonyms count as one: "put on" clothes is to wear them.
    function merged(list, typed) {
      L.synonyms.forEach(function (line) {
        var group = line.replace(/_/g, '').split('|'), single = group.find(function (w) { return w.indexOf(' ') === -1; });
        group.forEach(function (other) {
          var parts = other.split(' ');
          if (parts.length < 2 || !single) return;
          for (var i = 0; i + parts.length <= list.length; i++) {
            if (parts.every(function (p, k) { return stemOf(list[i + k]) === stemOf(p); })) {
              list = list.slice(0, i).concat(single, list.slice(i + parts.length));
              if (typed) typed[single] = other;
            }
          }
        });
      });
      return list;
    }
    // "Wann macht es auf?": the verb and its prefix as one word, aufmachen.
    function joined(list) {
      var last = list[list.length - 1], at = -1;
      if (L !== DE || list.length < 2 || !APART_WORD.test(last)) return list;
      for (var i = list.length - 2; i >= 0 && at === -1; i--) {
        if (L.stop[list[i]] || L.question[list[i]]) continue;
        if (lookup(last + (strong(list[i]) || list[i])).size) at = i;
      }
      if (at === -1) return list;
      return list.slice(0, -1).map(function (w, n) { return n === at ? last + (strong(w) || w) : w; });
    }

    // The translation cut into [text, matched] pieces, for the marks in the results.
    function marked(text, query) {
      var wanted = Object.create(null), any = false;
      joined(merged(words(query).filter(function (w) { return !/^[.,!?;:]$/.test(w); }))).forEach(function (w) {
        if (L.stop[w] || L.question[w]) return;
        var stem = stemOf(w), apart = L === DE && APART_START.exec(strong(w) || w);
        wanted[stem] = any = true;
        if (apart && read(text).indexOf('+' + apart[1]) !== -1) { wanted[stemOf(apart[2])] = true; wanted['+' + apart[1]] = true; }
        L.synonyms.forEach(function (line) {
          var group = line.replace(/_/g, '').split('|');
          if (group.some(function (other) { return stemOf(other) === stem; })) group.forEach(function (other) { other.split(' ').forEach(function (part) { if (!L.stop[part]) wanted[stemOf(part)] = true; }); });
        });
      });
      if (!any) return [[text, false]];
      return text.split(/([A-Za-zÀ-ɏ]+(?:['’][a-z]+)?)/).filter(Boolean).map(function (piece) {
        var list = words(piece);
        return [piece, list.length > 0 && list.some(function (w) { return wanted[stemOf(w)] || wanted['+' + w]; })];
      });
    }

    // → [{ sentence, score, complete }], the best first. complete is false for sentences that lack
    // a word of the query, or its "not".
    function search(query, limit) {
      var typed = Object.create(null);
      var list = joined(merged(words(query).filter(function (w) { return !/^[.,!?;:]$/.test(w); }), typed));
      if (!list.length) return [];
      var kinds = list.map(function (w) { return L.negative[w] ? 'negative' : L.question[w] ? 'question' : L.stop[w] ? 'stop' : L.soft[w] || L.soft[L.forms[w]] ? 'soft' : 'word'; });
      var needed = list.filter(function (w, i) { return kinds[i] === 'word'; });
      if (!needed.length) needed = list.filter(function (w, i) { return kinds[i] !== 'stop' && kinds[i] !== 'negative'; });
      // Only common words ("noch einmal bitte"): they have to stand together as typed.
      var fixed = !needed.length;
      if (fixed) {
        needed = list.filter(function (w) { return !/^(?:please|bitte)$/.test(w); });
        if (needed.length < 2) return [];
      }
      var hits = {}, total = 0;
      list.forEach(function (w) { if (!hits[w]) hits[w] = lookup(w, typed[w]); total += weight(stemOf(w)); });
      needed = needed.filter(function (w, i) { return needed.indexOf(w) === i; });
      var counts = new Map();
      needed.forEach(function (w) { hits[w].forEach(function (quality, n) { counts.set(n, (counts.get(n) || 0) + 1); }); });
      var most = 0;
      counts.forEach(function (c) { most = Math.max(most, c); });
      // Not all words together anywhere: the sentences that share most of the meaning, as similar
      // ones; a rare word says more than a frequent one.
      var complete = most === needed.length, parts = new Map(), best = 0;
      if (!complete) {
        if (fixed || !most) return [];
        needed.forEach(function (w) { hits[w].forEach(function (quality, n) { parts.set(n, (parts.get(n) || 0) + weight(stemOf(w)) * quality); }); });
        parts.forEach(function (sum) { best = Math.max(best, sum); });
      }
      var negative = kinds.indexOf('negative') !== -1, question = kinds.indexOf('question') !== -1 || /\?\s*$/.test(query);
      var core = read(query).filter(function (s) { return s.charAt(0) !== '+'; });
      if (fixed) core = needed.map(stemOf);
      else while (core.length > 1 && stopStems[core[0]]) core.shift();
      var literal = core.length > 1 ? ' ' + core.join(' ') + ' ' : null;
      var results = [];
      counts.forEach(function (c, n) {
        if (complete ? c < most : parts.get(n) < best * 0.8) return;
        var shared = 0, line = tokens[n];
        list.forEach(function (w) { var quality = hits[w].get(n); if (quality) shared += weight(stemOf(w)) * quality; });
        var score = 2 * shared / (total + sums[n]) - (LEVEL_COST[sentences[n].level] || 0);
        var together = !!literal && line.indexOf(literal) !== -1;
        if (fixed && !together) return;
        if (together) score += 0.2;
        else if (list.some(function (w) { var other = L.opposite[w]; return other && line.indexOf(' ' + other + ' ') !== -1 && line.indexOf(' ' + w + ' ') === -1; })) score -= 0.4;
        var denies = line.trim().split(' ').some(function (s) { return negativeStems[s]; });
        if (denies !== negative) score -= 0.25;
        if (question && !/\?/.test(sentences[n].translation)) score -= 0.15;
        if (score >= (complete ? 0.3 : 0.2)) results.push({ sentence: sentences[n], score: score, complete: complete && (denies || !negative), at: n });
      });
      results.sort(function (a, b) { return b.score - a.score || a.at - b.at; });
      var seen = Object.create(null), whole = results.length > 0 && results[0].complete;
      return results.filter(function (r) {
        if (whole && !r.complete) return false;
        // Twice the same translation is enough.
        var key = tokens[r.at];
        seen[key] = (seen[key] || 0) + 1;
        return seen[key] <= 2;
      }).slice(0, limit || 20);
    }
    return { search: search, marked: marked };
  }

  root.PhraseSearch = { create: create, reader: reader, stems: stems };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.PhraseSearch;
})(typeof window !== 'undefined' ? window : globalThis);
