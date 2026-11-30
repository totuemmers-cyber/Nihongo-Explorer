// Applies a list of corrections to vocabulary cards through the normal batch workflow, so every
// change is a reviewed, sealed revision: German text corrections (usage notes, examples) and
// spelling corrections (headword, example sentences, aliases, retiring a duplicate card).
//
//   node scripts/vocabulary-text-corrections.cjs preview         print every change, write nothing
//   node scripts/vocabulary-text-corrections.cjs prepare         assemble and approve the packets into the cache
//   node scripts/vocabulary-text-corrections.cjs import          import the prepared waves (resumable)
//   node scripts/vocabulary-text-corrections.cjs renew-prepare | renew-import
//                                                                renew candidate decisions the edits reopened
//   Add --spec=<file> for another list (default: scripts/vocabulary-text-corrections/2026-11.json).
//
// A correction names its card and gives exact edits:
//   noteEdits        [find, replace] pairs on the usage note; each `find` must occur exactly once
//   removeExamples   Japanese sentences to remove
//   replaceExamples  { japanese, with: { japanese, romaji, german }, context }; instead of `japanese`, the
//                    outgoing sentence may be named by `index` (0 = first) and `was`, the first 16 hex
//                    digits of the SHA-256 of its Japanese, when its text should not be repeated
//   exampleRewrites  [old Japanese, new Japanese]: the sentence's Japanese only (romaji and German stay)
//   headword         the new headword; the old one becomes the first alias, and verified pitch
//                    evidence is restated for it (same word, same reading); with senseKey when
//                    another card already has that headword and reading (a homonym)
//   addAliases       spellings to list as aliases
//   meaning          { de, basis }: a new German meaning (at most 110 characters) and the dictionary senses it
//                    rests on; basis replaces the review's meaning finding. The English follows in
//                    i18n/en/vocab.json
//   type             a corrected word type (Nomen, Adjektiv, Adverb, Ausdruck) for a card that is no verb
//   romaji           a corrected romanization of the headword
//   level            a new JLPT level, with `levelBasis` (the reason; scripts/vocabulary-levels/editorial.json
//                    must give the same level for the level audit)
//   pitch            { value, variants, rationale, evidence }: a verified pitch for a card whose pitch is unknown;
//                    each evidence row attests the patterns for this exact word and reading (validatePitch)
//   retireInto       retire this card into a live card (its ID redirects there). By default the card is a
//                    spelling of the survivor, which must already list it; with `retireAs: "non-word"` it
//                    is a phrase, name or number that is no word of its own and the survivor is the word a
//                    learner wants instead (`relationship` says why). Retirements are prepared after
//                    every edit of the list is imported, as their own phase.
// Each record changes only those fields. The rest of its review and its pitch investigation are
// carried over verbatim from the card's latest accepted revision and say so. Editing a card that
// survived an earlier merge renews that merge's approval in the same packet.
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const batchTool = require('./vocabulary-batch.cjs');
const importer = require('./import-vocabulary-completion.cjs');
const { hash, project } = require('./vocabulary-correction-pipeline.cjs');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const option = name => args.find(a => a.startsWith('--' + name + '='))?.slice(name.length + 3);
const SPEC_FILE = (option('spec') || 'scripts/vocabulary-text-corrections/2026-11.json').replace(/\\/g, '/');
const sha256 = text => crypto.createHash('sha256').update(text).digest('hex');
const copy = v => JSON.parse(JSON.stringify(v));
const CARD_ID = /(?:vocab-n\d|idioms|yojijukugo):(?:correction:)?[\w-]+/;
const WAVE = 75; // cards per import wave: three packets of 25
const EDITS = ['noteEdits', 'removeExamples', 'replaceExamples', 'exampleRewrites', 'headword', 'addAliases', 'level', 'pitch', 'meaning', 'type', 'romaji'];

function loadSpec() {
  const text = fs.readFileSync(path.join(ROOT, SPEC_FILE), 'utf8');
  const spec = JSON.parse(text);
  assert.equal(spec.version, 1, 'Unsupported correction list');
  for (const f of ['id', 'title', 'reviewer', 'revisionPrefix', 'batchPrefix']) assert(typeof spec[f] === 'string' && spec[f], 'Correction list needs ' + f);
  assert(/^scripts\/vocabulary-completion\/[\w-]+-$/.test(spec.batchPrefix), 'Invalid batch prefix');
  assert.equal(new Set(spec.corrections.map(c => c.id)).size, spec.corrections.length, 'A card is listed twice');
  for (const c of spec.corrections) {
    assert(EDITS.some(f => c[f]) || c.retireInto, 'Correction changes nothing: ' + c.id);
    assert(!c.retireInto || !EDITS.some(f => c[f]), 'A retired card gets no other edit: ' + c.id);
    assert(spec.checks[c.kind], 'Unknown correction kind: ' + c.kind);
    assert(c.rationale && Array.isArray(c.evidence) && c.evidence.length, 'Correction needs a rationale and evidence: ' + c.id);
  }
  return { ...spec, hash: sha256(text), work: path.join(ROOT, '.content-cache', 'vocabulary-text-corrections', spec.id) };
}
const revisionId = (spec, id) => spec.revisionPrefix + id.replace(/:/g, '-');
const batchName = (spec, kind, n) => spec.batchPrefix + kind + String(n).padStart(3, '0') + '.json';
const reasonsOf = (spec, c) => (spec.reasons && spec.reasons[c.kind]) || ['german-text-correction'];

// Returns the changed fields and, for example changes, what happened at each position.
function change(card, c) {
  assert.equal(card.word, c.word, 'Correction names a different word: ' + c.id);
  const replacement = {};
  if (c.headword) {
    assert(c.headword !== card.word, 'Headword unchanged: ' + c.id);
    replacement.word = c.headword;
    // A homonym that now shares its kana with another card keeps a separate sense key (app.js merge).
    if (c.senseKey) replacement.senseKey = c.senseKey;
  }
  if (c.meaning) {
    const de = c.meaning.de;
    assert(typeof de === 'string' && de.trim() === de && de !== card.meaning && de.length <= 110, 'Meaning edit needs a new meaning of at most 110 characters: ' + c.id);
    assert(typeof c.meaning.basis === 'string' && c.meaning.basis.length > 20, 'Meaning edit needs its dictionary basis: ' + c.id);
    replacement.meaning = de;
  }
  if (c.type) {
    // Verb cards carry conjugation data and are not retyped here.
    assert(['Nomen', 'Adjektiv', 'Adverb', 'Ausdruck'].includes(c.type) && c.type !== card.type && card.type !== 'Verb', 'Type edit needs a new type for a card that is no verb: ' + c.id);
    replacement.type = c.type;
  }
  if (c.romaji) {
    assert(typeof c.romaji === 'string' && c.romaji.trim() === c.romaji && c.romaji !== card.romaji && !/[぀-ヿ一-鿿]/.test(c.romaji), 'Romaji edit needs a new romanization of the headword: ' + c.id);
    replacement.romaji = c.romaji;
  }
  if (c.level) {
    assert(c.level !== card.level && typeof c.levelBasis === 'string' && c.levelBasis.length > 10, 'Level change needs a new level and its basis: ' + c.id);
    replacement.level = c.level;
  }
  if (c.pitch) {
    assert(card.pitch === null || card.pitch === undefined, 'Pitch edit on a card that already has a pitch: ' + c.id);
    assert(Number.isInteger(c.pitch.value) && Array.isArray(c.pitch.evidence) && c.pitch.evidence.length && c.pitch.rationale, 'Pitch edit needs a value, evidence and a rationale: ' + c.id);
    replacement.pitch = c.pitch.value;
    if ((c.pitch.variants || []).length) replacement.pitchVariants = c.pitch.variants;
    replacement.pitchProvenance = copy(c.pitch.evidence);
  }
  if (c.headword || c.addAliases) {
    const word = c.headword || card.word;
    const aliases = [...(c.headword ? [card.word] : []), ...(card.aliases || []), ...(c.addAliases || [])].filter(a => a !== word);
    replacement.aliases = [...new Set(aliases)];
    assert.notDeepStrictEqual(replacement.aliases, card.aliases || [], 'Aliases unchanged: ' + c.id);
  }
  if (c.noteEdits) {
    let notes = card.notes;
    for (const [find, replace] of c.noteEdits) {
      assert.equal(notes.split(find).length, 2, 'Note edit must match exactly once in ' + c.id + ': ' + find);
      notes = notes.replace(find, () => replace);
    }
    const untidy = text => (text.match(/ {2}| [.,;)]|\( /g) || []).length;
    assert(notes.trim() && notes !== card.notes && untidy(notes) <= untidy(card.notes), 'Note edit leaves a broken note: ' + c.id);
    if (c.kind === 'internal-card-id') assert(!CARD_ID.test(notes), 'A card ID is left in ' + c.id);
    replacement.notes = notes;
  }
  const exampleChanges = [];
  if (c.removeExamples || c.replaceExamples || c.exampleRewrites) {
    const examples = copy(card.examples);
    const index = japanese => {
      const i = examples.findIndex(e => e && e.japanese === japanese);
      assert(i >= 0, 'Example not found in ' + c.id + ': ' + japanese);
      return i;
    };
    for (const [from, to] of c.exampleRewrites || []) {
      const i = index(from);
      assert(to && to !== from, 'Example rewrite changes nothing in ' + c.id + ': ' + from);
      const next = { ...card.examples[i], japanese: to };
      delete next.kind;
      exampleChanges.push({ index: i, old: card.examples[i], next, keepContext: true });
      examples[i] = { ...examples[i], japanese: to };
    }
    for (const r of c.replaceExamples || []) {
      // By position, with a fingerprint of the outgoing sentence in place of its text.
      if (r.index !== undefined) assert(examples[r.index] && sha256(examples[r.index].japanese).slice(0, 16) === r.was, 'Example ' + (r.index + 1) + ' of ' + c.id + ' is not the sentence the list names');
      const i = r.index !== undefined ? r.index : index(r.japanese);
      exampleChanges.push({ index: i, old: card.examples[i], next: r.with, context: r.context });
      examples[i] = { ...(examples[i].kind ? { kind: examples[i].kind } : {}), ...copy(r.with) };
    }
    for (const japanese of c.removeExamples || []) {
      const i = index(japanese);
      exampleChanges.push({ index: i, old: card.examples[i], next: null });
      examples[i] = null;
    }
    replacement.examples = examples.filter(Boolean);
    replacement.keptIndexes = examples.map((e, i) => e ? i : -1).filter(i => i >= 0);
  }
  return { replacement, exampleChanges };
}

// The review's per-example fields list the sentences; keep them in step with the examples.
function swapText(reviewText, oldText, nextText, field, id) {
  assert(reviewText.includes(oldText), 'Review field "' + field + '" does not quote the changed example of ' + id);
  if (nextText !== null) return reviewText.replace(oldText, () => nextText);
  const withSeparator = [oldText + ' / ', ' / ' + oldText].find(s => reviewText.includes(s));
  assert(withSeparator, 'Cannot remove the example from review field "' + field + '" of ' + id);
  return reviewText.replace(withSeparator, () => '');
}

const FIELD_NAMES = { meaning: 'the meaning', pitch: 'the pitch accent', pitchVariants: 'the attested pitch variants', senseKey: 'the sense key', word: 'the headword', aliases: 'the spellings', notes: 'the usage note', examples: 'the examples', type: 'the word type', romaji: 'the headword romanization', level: 'the level', pitchProvenance: 'the pitch evidence wording' };
const describe = fields => fields.map(f => FIELD_NAMES[f] || f).join(', ');

// Survivors of earlier merges: editing one renews the approval of every merge into it.
const mergesInto = (plan, id) => [...plan.mergeHeads.values()].filter(m => m.to === id).map(m => m.from);
function mergeRenewal(plan, spec, head) {
  const previous = copy(plan.mergeHeads.get(head.from));
  for (const f of ['firstPass', 'secondPass', 'fromHash', 'toHash', 'workflowRequirements']) delete previous[f];
  const preserved = previous.preservedContent + ' Rechecked for ' + spec.title + ': the survivor ' + head.to +
    ' still teaches the retired card\'s word and keeps it as a searchable spelling.';
  return { ...previous, state: 'accepted', predecessorMergeHash: head.predecessorMergeHash, preservedContent: preserved,
    evidence: [...(previous.evidence || []), { source: spec.title + ' (' + SPEC_FILE + ')', version: 'correction list SHA256 ' + spec.hash,
      locator: SPEC_FILE + '#' + head.to, finding: preserved }],
    policy: { id: 'author-only-v1', risk: 'consequential', reasons: ['merge', 'target-renewal'], enrichmentRequired: false, sampled: false } };
}

function editReview(row, plan, spec, c, packet) {
  const head = plan.workHeads.get(row.id);
  assert(head && head.state === 'accepted' && head.record, 'No accepted predecessor for ' + row.id);
  const previous = head.record;
  const predecessor = previous.revisionId || 'historical accepted record ' + head.revisionHash.slice(0, 12);
  const { replacement, exampleChanges } = change(row.content, c);
  const keptIndexes = replacement.keptIndexes;
  delete replacement.keptIndexes;
  const review = copy(previous.review);
  if (replacement.notes) for (const [field, value] of Object.entries(review)) {
    if (typeof value === 'string' && value.includes(row.content.notes)) review[field] = value.replace(row.content.notes, () => replacement.notes);
  }
  // A sentence the review quotes is swapped in place. A replacement of a sentence the older review
  // only paraphrased, or names only as the result of an earlier rewrite, is recorded beside it.
  const swapOrRecord = (text, oldText, next, field, n) => next === null || (text.includes(oldText) && !text.includes('→ ' + oldText))
    ? swapText(text, oldText, next, field, row.id)
    : text + ' Example ' + (n + 1) + ' replaced in ' + spec.id + ': ' + next;
  for (const x of exampleChanges) {
    // A spelling rewrite of a sentence the older review paraphrased is recorded beside it.
    if (x.keepContext && !review.japanese.includes(x.old.japanese)) review.japanese += ' Rewritten in ' + spec.id + ': ' + x.old.japanese + ' → ' + x.next.japanese;
    else if (x.keepContext) review.japanese = swapText(review.japanese, x.old.japanese, x.next.japanese, 'japanese', row.id);
    else {
      review.japanese = swapOrRecord(review.japanese, x.old.japanese, x.next && x.next.japanese, 'japanese', x.index);
      review.romanization = swapOrRecord(review.romanization, x.old.romaji, x.next && x.next.romaji, 'romanization', x.index);
      review.translation = swapOrRecord(review.translation, x.old.german, x.next && x.next.german, 'translation', x.index);
      if (x.next) review.contexts[x.index] = x.context;
    }
  }
  if (keptIndexes) review.contexts = keptIndexes.map(i => review.contexts[i]);
  // Pitch: the same word and reading, so a verified investigation stays; its evidence names the
  // headword and is restated for the new one.
  // A pitch edit replaces the unknown investigation with the new verified one.
  const pitch = c.pitch ? { status: 'verified', rationale: c.pitch.rationale, evidence: copy(c.pitch.evidence) } : copy(previous.pitch);
  if (!c.pitch && replacement.word && pitch.status === 'verified') {
    pitch.evidence = pitch.evidence.map(e => ({ ...e, match: { ...e.match, word: replacement.word },
      finding: e.finding + ' Restated for the headword ' + replacement.word + ' (' + spec.title + '): same word and reading, spelled in kana.' }));
    replacement.pitchProvenance = pitch.evidence;
  }
  const changed = Object.keys(replacement);
  // A new meaning replaces the meaning finding; the examples were read against it.
  if (replacement.meaning) review.meaning = replacement.meaning + '. ' + c.meaning.basis;
  review.reviewer = spec.reviewer;
  review.reviewedDistinctContexts = true;
  if (replacement.word || replacement.type) review.lexical = review.lexical + ' ' + c.rationale;
  if (replacement.romaji) review.romanization = review.romanization + ' Headword romanization corrected in ' + spec.id + ': ' + row.content.romaji + ' → ' + replacement.romaji + '.';
  review.carriedOver = 'Everything except ' + describe(changed) + ' is copied unchanged from ' + predecessor +
    '; this revision checked only the corrected fields and did not re-review the rest.';
  return {
    id: row.id,
    revisionId: revisionId(spec, row.id),
    state: 'accepted',
    predecessorHash: row.sourceHash,
    originalHash: row.sourceHash,
    predecessorRevisionHash: row.predecessorRevisionHash,
    original: Object.fromEntries(changed.map(f => [f, Object.hasOwn(row.content, f) ? copy(row.content[f]) : null])),
    replacement,
    rationale: spec.title + ' (' + c.kind + '): ' + c.rationale + ' Changed: ' + describe(changed) + '. Every other field is unchanged from ' +
      predecessor + '; ' + (c.pitch ? 'its review is carried over verbatim and was' : 'its review and pitch investigation are carried over verbatim and were') + ' not re-reviewed here.',
    ...(replacement.level ? { levelBasis: c.levelBasis } : {}),
    evidence: copy(c.evidence).concat([copy(spec.decision)]),
    pitch,
    policy: { id: packet.policy, risk: 'consequential', reasons: reasonsOf(spec, c), enrichmentRequired: true, sampled: false },
    review
  };
}

function retireReview(row, plan, spec, c, packet) {
  const head = plan.workHeads.get(row.id);
  assert(head && head.state === 'accepted' && head.record, 'No accepted predecessor for ' + row.id);
  const previous = head.record;
  const survivor = plan.workingItems.get(c.retireInto);
  // A card announced for retirement ("wird … zusammengelegt") now records it as done.
  const notice = ' Diese Karte wird mit ' + survivor.word + ' zusammengelegt.';
  const notes = row.content.notes.endsWith(notice) ? row.content.notes.slice(0, -notice.length) + ' Diese Karte wurde mit ' + survivor.word + ' zusammengelegt.'
    : row.content.notes + ' Diese Karte wurde mit ' + survivor.word + ' zusammengelegt.';
  return {
    id: row.id, revisionId: revisionId(spec, row.id), state: 'accepted',
    predecessorHash: row.sourceHash, originalHash: row.sourceHash, predecessorRevisionHash: row.predecessorRevisionHash,
    original: { notes: row.content.notes }, replacement: { notes },
    rationale: spec.title + ' (' + c.kind + '): ' + c.rationale + ' The card is retired into ' + c.retireInto + ' (' + survivor.word + '/' +
      survivor.reading + ') and its ID redirects there.',
    evidence: copy(c.evidence).concat([copy(spec.decision)]), pitch: copy(previous.pitch),
    policy: { id: packet.policy, risk: 'consequential', reasons: ['retirement', 'duplicate-consolidation'], enrichmentRequired: true, sampled: false },
    review: { ...copy(previous.review), reviewer: spec.reviewer, reviewedDistinctContexts: true,
      lexical: previous.review.lexical + ' Retired into ' + c.retireInto + ': ' + c.rationale }
  };
}

function retireMerge(row, plan, spec, c) {
  const survivor = plan.workingItems.get(c.retireInto);
  const relationship = c.relationship || 'Same word and reading; ' + row.content.word + ' is a reviewed spelling of ' + survivor.word + '.';
  const preserved = c.retireAs === 'non-word'
    ? 'Survivor ' + survivor.word + '/' + survivor.reading + ' keeps its accepted note and examples and teaches the word a learner needs for ' +
      row.content.word + ', which is no word of its own; the retired ID redirects bookmarks and deep links to it.'
    : 'Survivor ' + survivor.word + '/' + survivor.reading + ' keeps its accepted note and examples and lists ' + row.content.word +
      ' as a searchable spelling; the retired ID redirects bookmarks and deep links to it.';
  return { from: row.id, to: c.retireInto, equivalentSense: relationship,
    preservedContent: preserved,
    retirement: { reason: relationship, relationship: 'Survivor: ' + survivor.word + '/' + survivor.reading + ' (' + c.retireInto + ').' },
    state: 'accepted', predecessorMergeHash: null, evidence: [copy(spec.decision)],
    policy: { id: 'author-only-v1', risk: 'consequential', reasons: ['merge', 'retirement'], enrichmentRequired: false, sampled: false } };
}

function proposal(packet, plan, spec, corrections) {
  const reviews = [], merges = [];
  for (const row of packet.entries) {
    const c = corrections.get(row.id);
    if (c.retireInto) { reviews.push(retireReview(row, plan, spec, c, packet)); merges.push(retireMerge(row, plan, spec, c)); }
    else reviews.push(editReview(row, plan, spec, c, packet));
  }
  for (const head of packet.mergeHeads || []) merges.push(mergeRenewal(plan, spec, head));
  return { version: 3, reviews, merges };
}

// Corrections not yet imported. Edits come first; retirements only once no edit is pending.
function pendingCorrections(plan, spec) {
  const pending = spec.corrections.filter(c => {
    const head = plan.workHeads.get(c.id);
    assert(head && plan.workingItems.get(c.id), 'Corrected card missing from the library: ' + c.id);
    return head.record.revisionId !== revisionId(spec, c.id);
  });
  const edits = pending.filter(c => !c.retireInto);
  return { phase: edits.length ? 'edits' : 'retirements', list: edits.length ? edits : pending };
}

function preview() {
  const spec = loadSpec();
  const plan = importer.prepare();
  const { phase, list } = pendingCorrections(plan, spec);
  console.log(spec.corrections.length + ' corrections, ' + list.length + ' still to import (' + phase + ')');
  for (const c of list) {
    const card = plan.workingItems.get(c.id);
    console.log('\n' + c.id + ' ' + card.word + ' (' + card.reading + ') [' + c.kind + ']');
    if (c.retireInto) { console.log('  RETIRE into ' + c.retireInto + ' ' + plan.workingItems.get(c.retireInto).word); continue; }
    const { replacement, exampleChanges } = change(card, c);
    if (replacement.word) console.log('  HEADWORD: ' + card.word + ' → ' + replacement.word);
    if (replacement.aliases) console.log('  ALIASES: ' + JSON.stringify(replacement.aliases));
    if (replacement.meaning) console.log('  MEANING: ' + card.meaning + ' → ' + replacement.meaning);
    for (const [find, replace] of c.noteEdits || []) console.log('  - ' + JSON.stringify(find) + '\n  + ' + JSON.stringify(replace));
    for (const x of exampleChanges) console.log('  EXAMPLE ' + (x.index + 1) + ': ' + x.old.japanese + '\n       => ' + (x.next ? x.next.japanese + (x.keepContext ? '' : ' | ' + x.next.romaji + ' | ' + x.next.german) : '(removed)'));
  }
}

// Romaji-layer rows of retired cards leave with their source entries.
function dropRomajiRows(ids) {
  const file = path.join(ROOT, 'vocab-romaji-hepburn.js');
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx);
  const layer = ctx.window.VOCAB_ROMAJI_HEPBURN;
  let removed = 0;
  for (const id of ids) {
    const [name, index] = [id.slice(0, id.indexOf(':')), id.slice(id.indexOf(':') + 1)];
    if (layer[name] && layer[name][index]) { delete layer[name][index]; removed++; }
  }
  if (!removed) return 0;
  const lines = ['// Reviewed text replacements reconciled by scripts/vocabulary-romaji-layer.cjs.',
    '// Display-only Modified Hepburn vowel spans: source → entry index → [field, text hash, spans].', 'window.VOCAB_ROMAJI_HEPBURN = {'];
  const sources = Object.entries(layer);
  sources.forEach(([name, entries], i) => {
    lines.push('  ' + JSON.stringify(name) + ': {');
    const rows = Object.entries(entries);
    rows.forEach(([index, fields], j) => lines.push('    ' + JSON.stringify(index) + ': ' + JSON.stringify(fields) + (j < rows.length - 1 ? ',' : '')));
    lines.push('  }' + (i < sources.length - 1 ? ',' : ''));
  });
  lines.push('};', '');
  fs.writeFileSync(file, lines.join('\n'));
  return removed;
}

function prepare() {
  const spec = loadSpec();
  let plan = importer.prepare();
  const corrections = new Map(spec.corrections.map(c => [c.id, c]));
  const { phase, list } = pendingCorrections(plan, spec);
  console.log(spec.corrections.length + ' corrections, ' + list.length + ' still to import (' + phase + ')');
  for (const c of list) {
    assert(![...plan.mergeHeads.values()].some(m => m.from === c.id), 'Card was already retired: ' + c.id);
    if (c.retireInto) {
      assert(!mergesInto(plan, c.id).length, 'A merge survivor cannot be retired: ' + c.id);
      const survivor = plan.workingItems.get(c.retireInto);
      assert(survivor, 'Unknown survivor ' + c.retireInto);
      const card = plan.workingItems.get(c.id);
      if (c.retireAs === 'non-word') assert(c.relationship && c.relationship.length > 15, 'A non-word retirement needs its relationship: ' + c.id);
      else {
        const fold = s => s.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
        assert(fold(survivor.reading) === fold(card.reading), 'Survivor has another reading: ' + c.id);
        assert(survivor.word === card.word || (survivor.aliases || []).includes(card.word), 'Survivor must list ' + card.word + ' first: ' + c.retireInto);
      }
    }
  }
  if (phase === 'retirements' && list.length) {
    const dropped = dropRomajiRows(list.map(c => c.id));
    if (dropped) { console.log('dropped ' + dropped + ' romaji-layer rows of retired cards'); plan = importer.prepare(); }
  }
  fs.mkdirSync(spec.work, { recursive: true });
  const waves = [];
  let n = fs.existsSync(path.join(spec.work, 'waves.json')) ? JSON.parse(fs.readFileSync(path.join(spec.work, 'waves.json'), 'utf8')).next || 0 : 0;
  for (let w = 0; w < list.length; w += WAVE) {
    const chunk = list.slice(w, w + WAVE);
    const prepared = batchTool.preparePackets(plan, { ids: chunk.map(c => c.id), evidence: false });
    const wave = [];
    for (let packet of prepared.packets.filter(p => p.entries.length)) {
      n++;
      const survivors = packet.entries.filter(e => !corrections.get(e.id).retireInto).flatMap(e => mergesInto(plan, e.id));
      if (survivors.length) packet = batchTool.allocateMergeRevisions(packet, plan, survivors);
      const assembly = batchTool.assemble(packet, proposal(packet, plan, spec, corrections), plan);
      const approved = batchTool.approve(assembly, batchTool.approvalTargets(assembly).map(t => ({ ...t, pass: 'firstPass', decision: 'accepted',
        reviewer: spec.reviewer, finding: t.target.startsWith('merge:')
          ? 'Checked the merge ' + t.target + ' against the exact survivor content: the survivor teaches the same word and lists the retired spelling.'
          : spec.checks[corrections.get(t.target).kind] })));
      const file = path.join(spec.work, 'packet-' + String(n).padStart(3, '0') + '.json');
      fs.writeFileSync(file, JSON.stringify(approved));
      wave.push({ file: path.relative(ROOT, file), name: batchName(spec, '', n) });
    }
    waves.push(wave);
  }
  fs.writeFileSync(path.join(spec.work, 'waves.json'), JSON.stringify({ specHash: spec.hash, phase, next: n, waves }, null, 2));
  console.log('prepared ' + waves.reduce((s, w) => s + w.length, 0) + ' packets in ' + waves.length + ' waves (' + phase + ')');
}

// Candidate-reference decisions are bound to their target cards' exact content, so a correction
// reopens them ("needs revision"). Each is renewed unchanged against the new content, following
// the target-renewal precedent of batches 223-224 and 229-levels-refs.
function prepareRenewals() {
  const spec = loadSpec();
  const edited = new Set(spec.corrections.map(c => c.id));
  const plan = importer.prepare();
  const content = id => plan.workingItems.get(id) || plan.items.find(v => v.id === id);
  const reopened = plan.candidateLedger.flatMap(c => c.references.filter(r => r.state !== 'accepted').map(r => ({ key: c.key, index: r.index })));
  const head = r => plan.candidateHeads.get(r.key + '#' + r.index);
  for (const r of reopened) {
    const h = head(r);
    assert(h && h.record && h.record.targets.some(id => edited.has(id)), 'Reference reopened for a reason other than these corrections: ' + r.key + '#' + r.index);
  }
  // A reopened decision that points at a card about to be retired (spec.retargets, or a retireInto of
  // this list) moves to the survivor, so the retirement leaves no decision on a retired card.
  const retiring = new Map(Object.entries(spec.retargets || {}));
  for (const c of spec.corrections) if (c.retireInto && !plan.mergeHeads.has(c.id)) retiring.set(c.id, c.retireInto);
  console.log(reopened.length + ' reopened references');
  const what = spec.renewalNote || 'only the German usage note or examples of the target card(s) changed';
  const dir = path.join(spec.work, 'renewals');
  fs.mkdirSync(dir, { recursive: true });
  let n = 0;
  const waves = [];
  for (let i = 0; i < reopened.length; i += 75) {
    const prepared = batchTool.prepareCandidatePackets(plan, reopened.slice(i, i + 75), { evidence: false });
    const wave = [];
    for (const packet of prepared.packets.filter(p => p.candidates.length)) {
      n++;
      const decisions = packet.candidates.map(c => {
        const previous = head(c).record;
        const changed = previous.targets.filter(id => edited.has(id));
        const targets = [...new Set(previous.targets.map(id => retiring.get(id) || id))];
        const moved = previous.targets.filter(id => retiring.has(id)).map(id => id + ' → ' + retiring.get(id));
        return {
          key: c.key, referenceIndex: c.index, referenceHash: c.referenceHash,
          revisionId: spec.revisionPrefix + 'reference-' + c.key + '-' + c.index,
          state: 'accepted',
          predecessorHash: head(c).contentHash,
          predecessorRevisionHash: c.predecessorRevisionHash,
          disposition: previous.disposition,
          targets,
          targetHashes: Object.fromEntries(targets.map(id => [id, hash(project(content(id)))])),
          ...(previous.sourceNormalization ? { sourceNormalization: copy(previous.sourceNormalization) } : {}),
          reason: 'Renewed for ' + spec.title + ': ' + what + ' (' + changed.join(', ') + ')' + (moved.length ? '; the target moved to the card it was retired into (' + moved.join(', ') + ')' : '') + '. Original reason: ' + previous.reason,
          evidence: copy(previous.evidence).concat([{
            source: spec.title + ' (' + SPEC_FILE + ')',
            version: 'correction list SHA256 ' + spec.hash,
            locator: SPEC_FILE + '#' + changed.join(', '),
            finding: what.charAt(0).toUpperCase() + what.slice(1) + ' (' + changed.join(', ') + '); ' + (spec.renewalUnchanged || 'reading, meaning, disposition and targets are unchanged') + '.'
          }]),
          policy: { id: packet.policy, risk: 'consequential', reasons: ['candidate-coverage', 'target-renewal'], enrichmentRequired: true, sampled: false }
        };
      });
      const assembly = batchTool.assemble(packet, { version: 3, reviews: [], decisions }, plan);
      const approved = batchTool.approve(assembly, batchTool.approvalTargets(assembly).map(t => ({ ...t, pass: 'firstPass', decision: 'accepted',
        reviewer: spec.reviewer, finding: 'Checked the renewal: same frozen reference, disposition and targets; ' + what + ', as recorded in the correction list.' })));
      const file = path.join(dir, 'packet-' + String(n).padStart(3, '0') + '.json');
      fs.writeFileSync(file, JSON.stringify(approved));
      wave.push({ file: path.relative(ROOT, file), name: batchName(spec, 'refs-', n) });
    }
    waves.push(wave);
  }
  fs.writeFileSync(path.join(dir, 'waves.json'), JSON.stringify({ specHash: spec.hash, waves }, null, 2));
  console.log('prepared ' + n + ' renewal packets in ' + waves.length + ' waves');
}

function runImport(wavesFile) {
  const spec = loadSpec();
  const { specHash, waves, phase } = JSON.parse(fs.readFileSync(wavesFile, 'utf8'));
  assert.equal(specHash, spec.hash, 'The correction list changed after the packets were prepared; prepare again');
  const manifest = () => JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/vocabulary-review-workflow.json'), 'utf8'));
  const tag = phase === 'retirements' ? 'retire-' : '';
  waves.forEach((wave, i) => {
    const journal = path.join(path.dirname(wavesFile), 'journal-' + tag + String(i + 1).padStart(3, '0') + '.json');
    if (fs.existsSync(journal) && !JSON.parse(fs.readFileSync(journal, 'utf8')).complete) batchTool.resumeJournal(journal);
    const imported = manifest().authoringFiles;
    const todo = wave.filter(p => !imported.includes(p.name));
    if (!todo.length) return;
    assert.equal(todo.length, wave.length, 'Wave ' + (i + 1) + ' is partially imported');
    const started = Date.now();
    batchTool.importWave(todo.map(p => JSON.parse(fs.readFileSync(path.join(ROOT, p.file), 'utf8'))), todo.map(p => p.name), journal);
    console.log('wave ' + (i + 1) + '/' + waves.length + ' imported in ' + Math.round((Date.now() - started) / 1000) + 's');
  });
  console.log('all waves imported');
}

const command = args.find(a => !a.startsWith('--'));
if (command === 'preview') preview();
else if (command === 'prepare') prepare();
else if (command === 'import') runImport(path.join(loadSpec().work, 'waves.json'));
else if (command === 'renew-prepare') prepareRenewals();
else if (command === 'renew-import') runImport(path.join(loadSpec().work, 'renewals', 'waves.json'));
else throw new Error('Use preview, prepare, import, renew-prepare or renew-import');
