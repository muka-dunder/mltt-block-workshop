'use strict';
const assert = require('node:assert/strict');
const M = require('../src/core/mltt.js');
const { levels } = require('../src/levels/index.js');
const b = (type, inputs = {}, fields = {}, id = type) => ({ type, inputs, fields, id });
const problem = (requirement, submission) => b('tt_problem', { TYPE: requirement, TERM: submission });
const nat = b('tt_nat'), zero = b('tt_zero'), unit = b('tt_unit'), star = b('tt_star');
const typeRequirement = type => b('tt_requirement_type', { TYPE: type });
const inferRequirement = term => b('tt_requirement_infer', { EXPR: term });
const check = (requirement, submission, declarations = []) => M.checkCustomProblem(problem(requirement, submission), declarations);
assert(check(typeRequirement(unit), star).ok);
assert(!check(typeRequirement(unit), zero).ok);
assert(!check(typeRequirement(zero), zero).ok, 'A type requirement must contain a type');
assert(!check(b('tt_requirement_type'), star).ok);
assert(check(inferRequirement(zero), nat).ok);
assert(!check(inferRequirement(zero), unit).ok);
assert(!check(b('tt_requirement_infer'), nat).ok);
const arrow = b('tt_pi', { DOM: nat, BODY: nat });
arrow.binds = { BODY: ['pi-x'] }; arrow.names = { 'pi-x': 'x' };
const h = b('tt_declare', { TYPE: arrow }, { KIND: 'axiom', NAME: 'h' }, 'h');
const refH = b('tt_symbol', {}, { REF: 'h' });
const ordinaryApplication = b('tt_app', { F: refH, A: zero });
const inference = b('tt_rule_app', { F: refH, A: zero, RULE: b('tt_rule_pi_elim') });
const derivationRequirement = kind => b('tt_requirement_derivation', { TYPE: nat }, { RULE_KIND: kind });
assert(check(derivationRequirement('application'), inference, [h]).ok);
assert(check(derivationRequirement('any'), inference, [h]).ok);
assert(!check(derivationRequirement('application'), ordinaryApplication, [h]).ok,
  'A well-typed plain term is not a completed derivation');
assert(!check(derivationRequirement('invented'), inference, [h]).ok);
assert(check(unit, star).ok, 'Legacy raw-type custom requirements stay readable');
const local = b('tt_var', {}, { REF: 'answer-x␟x' });
const preset = problem(typeRequirement(nat), local);
preset.binds = { TYPE: ['answer-x'], TERM: ['answer-x'] }; preset.names = { 'answer-x': 'x' };
assert(M.checkBlocks(levels[0], preset).ok);
assert(!M.checkBlocks(levels[0], { ...preset, inputs: { TYPE: typeRequirement(nat), TERM: zero } }).ok,
  'Preset checking uses the trusted level requirement, not a forged target');
assert(M.checkBlocks(levels[0], { ...preset, type: 'tt_answer' }).ok,
  'Legacy container JSON retains its lexical references');

// A requirement must not lose the submitted card tree's nested contexts.
const universe = b('tt_U', {}, { LEVEL: '0' });
const binding = (id, name, type) => b('tt_binding', { TYPE: type }, { NAME: name }, id);
const ctxRef = declaration => b('tt_var', {}, { REF: 'b' + declaration.id + ':decl\u241f' + declaration.fields.NAME });
const withContext = (card, declarations) => {
  card.contextCount = declarations.length;
  declarations.forEach((declaration, i) => { card.inputs['CONTEXT' + i] = declaration; }); return card;
};
const scopeA = binding('scope-A', 'A', universe);
const scoped = withContext(b('tt_judgment', { TERM: ctxRef(scopeA), TYPE: universe }), [scopeA]);
const scopedProblem = (requirement, term) => {
  const card = problem(requirement, term); card.entryVersion = 2; return card;
};
assert(M.checkCustomProblem(scopedProblem(typeRequirement(universe), scoped), []).ok,
  'A requirement opens the nested judgment context introduced by the submitted card');
assert(!M.checkCustomProblem(scopedProblem(typeRequirement(nat), scoped), []).ok,
  'The requirement still checks the nested term against the required type');

// A legacy (non-canonical) entry with its own context must alias the level's
// givens instead of re-indexing ctx by the binder-only scope position.
const givenContextProblem = (() => {
  const A = binding('given-A', 'A', universe);
  const x = binding('given-x', 'x', ctxRef(A));
  const entry = withContext(b('tt_judgment', { TERM: ctxRef(x), TYPE: ctxRef(A) }), [A, x]);
  return b('tt_problem', { TERM: entry });
})();
assert(M.checkWorkshop(levels[0], givenContextProblem, []).ok,
  'A legacy non-canonical context aliases the level given instead of pushing a duplicate');
assert(M.checkWorkshop(levels[0], { ...givenContextProblem, entryVersion: 2 }, []).ok,
  'The same context checks in canonical mode');

// A custom requirement may mention a binding that the entry itself introduces.
const requirementContextProblem = (() => {
  const A = binding('requirement-A', 'A', universe);
  const a = binding('requirement-a', 'a', ctxRef(A));
  const entry = withContext(b('tt_judgment', { TERM: ctxRef(a), TYPE: ctxRef(A) }), [A, a]);
  const card = b('tt_problem', { TERM: entry, TYPE: typeRequirement(ctxRef(A)) });
  card.entryVersion = 2;
  return card;
})();
assert(M.checkCustomProblem(requirementContextProblem, []).ok,
  'A requirement may mention a binding introduced by the entry context');
assert(!M.checkCustomProblem({
  ...requirementContextProblem,
  inputs: { ...requirementContextProblem.inputs, TYPE: typeRequirement(ctxRef(binding('outside-A', 'A', universe))) },
}, []).ok, 'A requirement cannot mention bindings outside the entry context');
const natural = levels.find(level => level.id === 'journey_nat');
const zeroProblem = { type: 'tt_problem', entryVersion: 2,
  inputs: { TERM: b('tt_judgment', { TYPE: nat, TERM: zero }) } };
assert.equal(M.checkWorkshop(natural, zeroProblem, []).error.code, 'E_REQUIRE',
  'Canonical entries enforce requireBlock too');
const sucProblem = { type: 'tt_problem', entryVersion: 2,
  inputs: { TERM: b('tt_judgment', { TYPE: nat, TERM: b('tt_suc', { N: zero }) }) } };
assert(M.checkWorkshop(natural, sucProblem, []).ok);
console.log('PASS: shared checking containers, type/inference/derivation requirements, preset authority and legacy compatibility');
