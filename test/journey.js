'use strict';
const assert = require('node:assert/strict');
const M = require('../src/core/mltt.js');
const { levels, cards, nat, close } = require('../src/levels/index.js');
const get = id => {
  const level = levels.find(item => item.id === id);
  assert(level, 'Missing level: ' + id);
  return level;
};
const addBlock = { type: 'tt_symbol', fields: { REF: 'preset_add_v1', NAME: 'another_name' }, inputs: {} };
const checkedAdd = M.checkWorkshop({ givens: [], entry: true }, { type: 'tt_answer', inputs: { TERM: addBlock } }, cards.map(card => card.declaration));
assert(checkedAdd.ok, checkedAdd.error?.message);
assert.equal(checkedAdd.term.name, 'add', 'Preset cards use the same stable declaration identity as player cards');
assert(M.conv(M.infer([], checkedAdd.term), M.infer([], M.Ref('add'))));
assert(M.conv(M.evalTm([], M.App(M.App(checkedAdd.term, close(nat(2))), close(nat(3)))), M.evalTm([], close(nat(5)))));
assert.equal(cards[0].declaration.type, 'tt_declare');
assert.equal(cards[0].declaration.fields.KIND, 'definition');
assert(cards.every(card => card.kind === 'theorem'), 'Preset constructions belong to the theorem category');
const inductionCard = { type: 'tt_symbol', fields: { REF: 'preset_add_zero_v1' } };
const checkedInduction = M.checkWorkshop({ givens: [], entry: true }, { type: 'tt_answer', inputs: { TERM: inductionCard } }, cards.map(card => card.declaration));
assert(checkedInduction.ok, checkedInduction.error?.message);
assert.deepEqual(checkedInduction.assumptions, [], 'The complete induction theorem introduces no axioms');
const brokenCard = structuredClone(cards[0].declaration);
brokenCard.inputs.VALUE = { type: 'tt_true' };
assert(!M.checkWorkshop({ givens: [], entry: true }, { type: 'tt_answer', inputs: { TERM: addBlock } }, [brokenCard]).ok, 'Preset definitions receive ordinary type checks');
const shadow = structuredClone(cards[0].declaration); shadow.id = 'different_add';
assert.equal(M.checkWorkshop({ givens: [], entry: true }, { type: 'tt_answer', inputs: { TERM: addBlock } }, [shadow]).error.code, 'E_DECLARATION');
const series = name => levels.filter(level => level.series === name).sort((a, b) => a.seriesOrder - b.seriesOrder);
const expectedSeries = {
  journey: ['L0', 'L1', 'L3', 'journey_beta', 'L8', 'L9', 'journey_iota_unit', 'L11', 'L12', 'journey_pair', 'L13', 'L15'],
  functions: ['L2', 'L4', 'L5', 'L6', 'function_compose', 'function_curry', 'journey_eta_fun'],
  numbers: ['journey_nat', 'journey_double', 'journey_delta', 'journey_induction', 'journey_ind_nat'],
  dependent: ['L7', 'dependent_constant', 'dependent_pi', 'L17', 'L14', 'L16', 'L20', 'L19', 'L21'],
  logic: ['logic_keep_first', 'logic_keep_second', 'logic_modus_ponens', 'logic_syllogism', 'logic_and_intro',
    'logic_and_elim_left', 'logic_and_elim_right', 'logic_true_intro', 'logic_false_elim',
    'logic_contradiction', 'logic_contrapositive', 'L22', 'R0', 'R1'],
  identity: ['id_sym', 'id_trans', 'id_cong', 'id_sym_trans', 'prop_contr', 'contr_prop', 'contr_path',
    'prop_set', 'swap_equiv', 'curry_equiv', 'prod_unit', 'nat_code_prop', 'nat_set'],
};
for (const [name, ids] of Object.entries(expectedSeries)) {
  assert.deepEqual(series(name).map(level => level.id), ids, name + ' series order');
}
assert.deepEqual(Object.fromEntries(Object.keys(expectedSeries).map(name => [name, series(name).length])),
  { journey: 12, functions: 7, numbers: 5, dependent: 9, logic: 14, identity: 13 }, 'Series sizes');
assert.equal(levels.length, 64, '64 total level objects');
assert.equal(levels.filter(level => level.series).length, 60, '60 exposed levels across the six curated series');
assert.deepEqual(levels.slice(25, 38).map(level => level.id), expectedSeries.identity, 'Identity levels occupy the stable 25-37 block');
assert.equal(new Set(levels.map(level => level.id)).size, levels.length);
assert.deepEqual(levels.slice(0, 23).map(level => level.id), Array.from({ length: 23 }, (_, i) => 'L' + i), 'Existing indexed references remain stable');
assert.deepEqual(levels.slice(23, 25).map(level => level.id), ['R0', 'R1']);
for (const id of ['L10', 'L18', 'logic_double_neg', 'logic_and_curry']) {
  assert.equal(get(id).series, undefined, id + ' stays hidden from every series but keeps its stable ID');
}
for (const id of ['L12', 'journey_pair']) {
  assert(get(id).title && get(id).titleZh, 'Every curated level has a bilingual title: ' + id);
}
assert.notEqual(get('L12').title, get('journey_pair').title, 'Curated titles are unique');
assert.deepEqual({
  L1: get('L1').recommendedBranch,
  L3: get('L3').recommendedBranch,
  L15: get('L15').recommendedBranch,
  journey_eta_fun: get('journey_eta_fun').recommendedBranch,
  journey_ind_nat: get('journey_ind_nat').recommendedBranch,
  R1: get('R1').recommendedBranch,
  L21: get('L21').recommendedBranch,
  nat_set: get('nat_set').recommendedBranch,
}, {
  L1: 'functions', L3: 'functions', L15: 'numbers',
  journey_eta_fun: 'numbers', journey_ind_nat: 'logic', R1: 'dependent', L21: 'identity',
  nat_set: undefined,
}, 'Every series ends with a forward branch link');

const exposedLevels = levels.filter(item => item.series);
assert.equal(exposedLevels.length, 60, 'The reference-solution sweep covers all 60 exposed levels');
assert(exposedLevels.some(item => item.series === 'identity' && item.id === 'nat_set'), 'The reference-solution sweep includes the identity series');
const LEVELS_ZH_CN = require('../src/i18n/locales/levels.zh-CN.js');
for (const level of exposedLevels) {
  const result = M.checkLevel(level, level.solution);
  assert(result.ok, level.id + ': ' + (result.error?.message || 'incomplete reference solution'));
  assert(level.titleZh, 'Missing Chinese display title: ' + level.id);
  assert(Number.isInteger(level.seriesOrder));
  const localized = LEVELS_ZH_CN[level.id];
  assert(localized, 'Missing Chinese locale entry: ' + level.id);
  assert(Array.isArray(level.hints) && level.hints.length >= 2, 'Expected at least two English hints: ' + level.id);
  assert(level.hints.every(hint => typeof hint === 'string' && hint.trim().length > 0), 'Empty English hint: ' + level.id);
  assert(Array.isArray(localized.hints), 'Missing Chinese hints: ' + level.id);
  assert.equal(localized.hints.length, level.hints.length, 'Chinese hint count mismatch: ' + level.id);
  assert(localized.hints.every(hint => typeof hint === 'string' && hint.trim().length > 0), 'Empty Chinese hint: ' + level.id);
}

const key = (term, input) => {
  if (input === 'BODY') return ['pi', 'sigma'].includes(term.t) ? 'cod' : 'body';
  if (input === 'DOM') return 'dom';
  return { F: 'f', A: 'a', B: 'b', TY: 'ty', L: 'l', R: 'r', N: 'n', P: 'p',
    E: 'e', X: 'x', Y: 'y', TERM: 'term', TYPE: 'ty' }[input];
};
function holeAt(term, path) {
  if (!path.length) return M.Hole('journey-step');
  const property = key(term, path[0]);
  assert(property && term[property], 'Invalid scaffold slot ' + path.join('/'));
  return { ...term, [property]: holeAt(term[property], path.slice(1)) };
}
for (const level of levels.filter(item => item.scaffoldPaths)) {
  let incomplete = level.solution;
  for (const path of level.scaffoldPaths) incomplete = holeAt(incomplete, path);
  const result = M.checkLevel(level, incomplete);
  // Workspace checking separately collects visible sockets. This core check
  // verifies that retaining the surrounding binders causes no scope/type error.
  assert(!result.error || result.error.code === 'E_HOLE', 'A scaffold must retain well-scoped typed holes: ' + level.id);
}

const double = get('journey_double').solution;
for (let n = 0; n < 4; n++) {
  assert(M.conv(M.evalTm([M.evalTm([], close(nat(n)))], double), M.evalTm([], close(nat(2 * n)))), 'Doubling reference at ' + n);
}
assert(!M.checkLevel(get('journey_induction'), M.Lam('n', M.REFL)).ok, 'The induction theorem needs its step for an unknown n');
assert(!M.checkLevel(get('dependent_constant'), M.Lam('x', M.Var(0))).ok, 'A family returns a type, not an input value');
assert(!M.checkLevel(get('dependent_pi'), M.Var(2)).ok, 'The whole dependent function type must be reconstructed');
assert(!M.checkLevel(get('function_compose'), M.Lam('x', M.Var(0))).ok, 'Composition must produce the target type C');
const natural = get('journey_nat');
assert.equal(natural.requireBlock, 'tt_suc');
assert.equal(M.checkBlocks(natural, { type: 'tt_zero', inputs: {} }).error.code, 'E_REQUIRE');
assert(M.checkBlocks(natural, { type: 'tt_suc', inputs: { N: { type: 'tt_zero', inputs: {} } } }).ok);
const rawInduction = get('journey_ind_nat');
assert.equal(rawInduction.requireBlock, 'tt_eliminator_ind_nat', 'The raw induction level requires the natural-number eliminator');
assert.deepEqual(rawInduction.answerBinders.map(binder => binder.name), ['n']);
assert(M.checkLevel(rawInduction, rawInduction.solution).ok, 'The raw eliminator reference solution checks');
assert(!M.checkLevel(rawInduction, M.REFL).ok, 'refl cannot prove add n 0 = n for an unknown n');
assert(!M.checkLevel(rawInduction, M.ZERO).ok, 'The numeral 0 alone does not inhabit the equality goal');
const noSucCong = { ...rawInduction.solution, a: M.Lam('k', M.Lam('ih', M.Var(0), null), null) };
assert(!M.checkLevel(rawInduction, noSucCong).ok, 'The induction step must apply suc_cong instead of returning ih unchanged');
console.log('PASS: six curated series in the approved order, stable legacy IDs, scoped scaffolds, reference computation and wrong-answer rejection');
