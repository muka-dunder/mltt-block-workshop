'use strict';
const assert = require('node:assert/strict');
const M = require('../src/core/mltt.js');
const { levels, cards, nat, close } = require('../src/levels/index.js');

const identityCardNames = [
  'isContr', 'isProp', 'isSet', 'isEquiv', 'equiv',
  'sym', 'trans', 'cong', 'sym_trans',
  'isProp_of_isContr', 'isContr_of_isProp', 'isContr_path', 'isSet_of_isProp',
  'unit_contr', 'prod_unit_equiv', 'swap_equiv', 'curry_equiv',
  'isProp_unit', 'isProp_empty', 'eqb', 'code', 'code_refl', 'code_prop',
  'decode', 'encode', 'decode_encode', 'isSet_nat',
];
const expectedLevels = [
  'id_sym', 'id_trans', 'id_cong', 'id_sym_trans', 'prop_contr', 'contr_prop',
  'contr_path', 'prop_set', 'swap_equiv', 'curry_equiv', 'prod_unit',
  'nat_code_prop', 'nat_set',
];
const targetOf = {
  id_sym: 'sym', id_trans: 'trans', id_cong: 'cong', id_sym_trans: 'sym_trans',
  prop_contr: 'isContr_of_isProp', contr_prop: 'isProp_of_isContr',
  contr_path: 'isContr_path', prop_set: 'isSet_of_isProp',
  swap_equiv: 'swap_equiv', curry_equiv: 'curry_equiv', prod_unit: 'prod_unit_equiv',
  nat_code_prop: 'code_prop', nat_set: 'isSet_nat',
};

const getLevel = id => {
  const level = levels.find(item => item.id === id);
  assert(level, 'Missing identity level: ' + id);
  return level;
};

// Playability: every constructor in the closed reference term must have a palette block,
// and every card reference must be offered in cardNames (with a card block in the palette).
const paletteBlock = {
  var: 'tt_var', pi: 'tt_pi', sigma: 'tt_sigma', lam: 'tt_lam', app: 'tt_app',
  pair: 'tt_pair', fst: 'tt_fst', snd: 'tt_snd', id: 'tt_id',
  refl: 'tt_refl', J: 'tt_eliminator_J', natrec: 'tt_eliminator_ind_nat',
  unitrec: 'tt_eliminator_ind_unit', sigind: 'tt_eliminator_ind_sigma',
  absurd: 'tt_absurd', nat: 'tt_nat', zero: 'tt_zero', suc: 'tt_suc',
  unit: 'tt_unit', star: 'tt_star', empty: 'tt_empty', U: 'tt_U',
  annot: 'tt_annot', if: 'tt_if', bool: 'tt_bool',
  true: 'tt_true', false: 'tt_false', ref: 'tt_card',
};
const eliminatorBlock = {
  J: 'tt_eliminator_J', ind_nat: 'tt_eliminator_ind_nat',
  ind_unit: 'tt_eliminator_ind_unit', ind_sigma: 'tt_eliminator_ind_sigma',
  natrec: 'tt_eliminator_ind_nat', unitrec: 'tt_eliminator_ind_unit',
  sigind: 'tt_eliminator_ind_sigma',
};
const metadataKeys = new Set(['src', 'tyValue', 'value', 'eliminatorLevels']);
function playabilityErrors(level) {
  const errors = [];
  const add = message => errors.push(level.id + ': ' + message);
  const walk = term => {
    if (!term || typeof term !== 'object') return;
    if (term.t === 'ref') {
      if (!(level.cardNames || []).includes(term.name)) add('card ' + term.name + ' is missing from cardNames');
      if (!(level.palette || []).includes('tt_card')) add('card ' + term.name + ' needs tt_card in palette');
      return;
    }
    if (term.t === 'symbol') {
      const block = eliminatorBlock[term.name];
      if (!block) add('unmapped eliminator symbol ' + term.name);
      else if (!(level.palette || []).includes(block)) add('eliminator ' + term.name + ' needs ' + block + ' in palette');
      return;
    }
    if (term.t) {
      const block = paletteBlock[term.t];
      if (!block) add('unmapped constructor ' + term.t);
      else if (!(level.palette || []).includes(block)) add('constructor ' + term.t + ' needs ' + block + ' in palette');
    }
    for (const [key, value] of Object.entries(term)) {
      if (key === 't' || metadataKeys.has(key)) continue;
      if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === 'object') walk(value);
    }
  };
  if (level.solution) walk(level.solution);
  else add('missing closed solution');
  return errors;
}

// Registration: base cards first, then the 27 identity cards in dependency order.
assert.equal(identityCardNames.length, 27);
assert.deepEqual(cards.slice(-27).map(card => card.name), identityCardNames, 'Identity cards keep their dependency order');
for (const name of identityCardNames) {
  const card = cards.find(item => item.name === name);
  assert(card, 'Missing identity card: ' + name);
  assert.equal(card.id, 'preset_' + name + '_v1', 'Stable card identity: ' + name);
  assert.equal(card.kind, 'theorem');
  assert(card.description, 'Every identity card carries a bilingual description: ' + name);
  const probe = { type: 'tt_answer', inputs: { TERM: { type: 'tt_symbol', fields: { REF: card.id } } } };
  const checked = M.checkWorkshop({ givens: [], entry: true }, probe, cards.map(item => item.declaration));
  assert(checked.ok, 'Identity card fails to check: ' + name + ' :: ' + (checked.error && checked.error.message || ''));
  card.typeText = checked.declarations.find(item => item.id === card.id).typeText;
}

// Bool and if may only appear inside the two cards that define the Nat code.
const hasBool = block => !!block && (['tt_bool', 'tt_if', 'tt_true', 'tt_false'].includes(block.type) ||
  Object.values(block.inputs || {}).some(hasBool));
for (const name of identityCardNames) {
  const card = cards.find(item => item.name === name);
  const contains = hasBool(card.declaration.inputs.TYPE) || hasBool(card.declaration.inputs.VALUE);
  assert.equal(contains, name === 'eqb' || name === 'code', 'Only eqb and code contain Bool/if: ' + name);
}

// A declaration tree is serialized by Blockly, so every nested block id must be unique.
const blockIds = block => {
  const out = [];
  const visit = node => {
    if (!node || typeof node !== 'object') return;
    if (node.id) out.push(node.id);
    for (const child of Object.values(node.inputs || {})) visit(child);
  };
  visit(block);
  return out;
};
for (const name of identityCardNames) {
  const card = cards.find(item => item.name === name);
  const ids = blockIds(card.declaration);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate block id in card ' + name);
}

// Levels: 13 identity levels appended after the existing series.
const identityLevels = levels.filter(level => level.series === 'identity').sort((a, b) => a.seriesOrder - b.seriesOrder);
assert.deepEqual(identityLevels.map(level => level.id), expectedLevels, 'Identity series order');
assert.equal(levels.length, 64, '51 existing objects plus 13 identity levels');
assert.equal(levels.filter(level => level.series).length, 60, '60 exposed levels across the curated series');
assert.deepEqual(levels.slice(25, 38).map(level => level.id), expectedLevels, 'Identity levels occupy indices 25-37, keeping L0-L22 and R0,R1 stable');

const cardNames = new Set(cards.map(card => card.name));
for (const level of identityLevels) {
  const result = M.checkLevel(level, level.solution);
  assert(result.ok, level.id + ': ' + (result.error && result.error.message || 'incomplete reference solution'));
  for (const key of ['title', 'titleZh', 'tag', 'tagZh', 'story', 'storyZh']) {
    assert(level[key], 'Missing bilingual field ' + key + ' on ' + level.id);
  }
  assert(Array.isArray(level.hints) && level.hints.length > 0, 'Missing hints on ' + level.id);
  for (const name of level.cardNames || []) {
    assert(cardNames.has(name), 'Unknown card ' + name + ' in ' + level.id + ' cardNames');
  }
  // The card a lesson proves must never be draggable inside its own palette.
  assert(!(level.cardNames || []).includes(targetOf[level.id]), 'Target card leaks into its own palette: ' + level.id);
  const gaps = playabilityErrors(level);
  assert.equal(gaps.length, 0, 'Playability gaps:\n' + gaps.join('\n'));
}

// The strengthened guard must reject the pre-fix nat_code_prop metadata.
const oldNatCode = getLevel('nat_code_prop');
const oldGaps = playabilityErrors({
  ...oldNatCode,
  palette: ['tt_eliminator_ind_nat', 'tt_lam', 'tt_var', 'tt_app', 'tt_card', 'tt_id'],
  cardNames: ['eqb', 'code', 'isProp_unit', 'isProp_empty'],
});
assert(oldGaps.length > 0, 'The playability guard rejects the old nat_code_prop metadata');
for (const required of ['tt_pi', 'tt_nat', 'tt_suc', 'tt_zero', 'isProp']) {
  assert(oldGaps.some(message => message.includes(required)),
    'The playability guard catches the old nat_code_prop missing ' + required);
}

// The three hardest identity lessons ship partial scaffolds that pre-fill the
// outer structure while leaving the key proof slots for the learner.
for (const id of ['contr_path', 'nat_code_prop', 'nat_set']) {
  const level = getLevel(id);
  assert(Array.isArray(level.scaffoldPaths), 'Missing scaffoldPaths on ' + id);
  assert(level.scaffoldPaths.length > 0, 'Empty scaffoldPaths on ' + id);
  assert.deepEqual(level.scaffoldPaths, level.scaffoldPaths.filter(path => Array.isArray(path) && path.length > 0),
    'Every scaffold path on ' + id + ' must be a non-empty input path');
}

// Wrong answers are rejected by the ordinary checker, not by special cases.
assert(!M.checkLevel(getLevel('contr_prop'), M.REFL).ok, 'refl cannot prove isProp A from a contraction');
assert(!M.checkLevel(getLevel('prop_set'), M.Lam('x', M.REFL)).ok, 'A bare refl is not an isSet proof');
assert(!M.checkLevel(getLevel('prop_set'), M.Lam('x', M.Lam('y', M.Lam('p', M.Lam('q', M.REFL))))).ok,
  'refl cannot identify two arbitrary paths');
assert(M.checkLevel(getLevel('nat_set'), getLevel('nat_set').solution).ok, 'The isSet_nat reference solution checks');

// Computation: decoding the reflexivity code of 2 returns the reflexivity path.
const two = close(nat(2));
const decoded = M.App(M.App(M.App(M.Ref('decode'), two), two), M.App(M.Ref('code_refl'), two));
assert(M.conv(M.evalTm([], decoded), M.evalTm([], M.REFL)), 'decode 2 2 (code_refl 2) computes to refl');

console.log('PASS: 27 identity cards, 13 identity levels, playable palettes, reference solutions, no target-card leakage and wrong-answer rejection');
