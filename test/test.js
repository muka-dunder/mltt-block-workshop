'use strict';
const assert = require('assert');
const M = require('../src/core/mltt.js');
const { levels } = require('../src/levels/index.js');
const natFun = { givens: [], goal: M.Pi('_', M.NAT, M.Pi('_', M.NAT, M.NAT)) };

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); pass++; console.log('  [ok] ' + name); }
  catch (e) { fail++; console.log('  [FAIL] ' + name + '\n    ' + (e && e.message)); }
}

console.log('\n== Level reference solutions ==');
for (const lv of levels) {
  t(lv.id + ' ' + lv.title, () => {
    const r = M.checkLevel(lv, lv.solution);
    if (!r.ok) throw new Error((r.error && r.error.message) || ('holes: ' + (r.holes || []).length));
  });
}

console.log('\n== Error paths ==');
t('L0 free variable', () => {
  const r = M.checkLevel(levels[0], M.Var(5));
  assert(!r.ok && r.error.code === 'E_FREE', r.error && r.error.code);
});
t('L0 type mismatch', () => {
  const r = M.checkLevel(levels[0], M.Lam('x', M.U(0)));
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('L6 inference: wrong type rejected', () => {
  const r = M.checkLevel(levels[6], M.Var(3));
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('L7 dependent application inference: wrong type rejected', () => {
  const r = M.checkLevel(levels[7], M.Var(3));
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('L21 refl cannot prove transitivity', () => {
  const r = M.checkLevel(levels[21], M.REFL);
  assert(!r.ok && r.error.code === 'E_REFL', r.error && r.error.code);
});
t('lambda returning Bool rejected', () => {
  const r = M.checkLevel(natFun, M.Lam('m', M.Lam('n', M.TRUE)));
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('applying Nat as a function', () => {
  const r = M.checkLevel(natFun, M.Lam('m', M.Lam('n', M.App(M.Var(0), M.Var(0)))));
  assert(!r.ok && r.error.code === 'E_NOT_FUN', r.error && r.error.code);
});
t('refl on unequal things', () => {
  const lv = {
    givens: [], goal: M.Id(M.NAT, M.ZERO, M.SUC(M.ZERO))
  };
  const r = M.checkLevel(lv, M.REFL);
  assert(!r.ok && r.error.code === 'E_REFL', r.error && r.error.code);
});
t('holes are recorded', () => {
  const lv = { givens: [], goal: M.NAT };
  const r = M.checkLevel(lv, M.Hole('h1'));
  assert(!r.ok && r.holes && r.holes.length === 1, 'hole not recorded');
});

console.log('\n== Block elaboration / scope ==');
const varB = (ref, name, id) => ({ type: 'tt_var', id, fields: { REF: ref, NAME: name }, inputs: {} });
const lamB = (uid, name, body, id) => ({
  type: 'tt_lam', id, binds: { BODY: [uid] }, names: { [uid]: name },
  inputs: { BODY: body }
});

// Synthetic level with goal A -> A, for testing lambda / scope.
const arrowLv = { givens: [], goal: M.Pi('x', M.U(0), M.U(0)) };

t('L0 answer-slot local variable x', () => {
  const uid = 'ab1';
  const blk = {
    type: 'tt_answer', id: 'a1', binds: { TERM: [uid] }, names: { [uid]: 'x' },
    inputs: { TERM: varB(uid, 'x', 'v1') }
  };
  const r = M.checkBlocks(levels[0], blk);
  if (!r.ok) throw new Error(r.error.message);
});
t('variable escapes lambda (stale uid, no same-name binder)', () => {
  const blk = lamB('b1', 'x', varB('nope', 'z', 'v1'), 'l1');
  const r = M.checkBlocks(arrowLv, blk);
  assert(!r.ok && r.error.code === 'E_SCOPE', r.error && r.error.code);
});
t('stale uid after paste still binds by name', () => {
  const blk = lamB('b1', 'x', varB('stale-id', 'x', 'v1'), 'l1');
  const r = M.checkBlocks(arrowLv, blk);
  assert(r.ok, r.error && r.error.message);
});
t('x is not visible in Pi domain', () => {
  const blk = {
    type: 'tt_pi', id: 'p1', binds: { BODY: ['b1'] }, names: { b1: 'x' },
    inputs: { DOM: varB('b1', 'x', 'v1'), BODY: varB('b1', 'x', 'v2') }
  };
  const r = M.checkBlocks(arrowLv, blk);
  assert(!r.ok && r.error.code === 'E_SCOPE', r.error && r.error.code);
});
t('non-dependent arrow elaborates to a Pi with an ignored binder', () => {
  const blk = {
    type: 'tt_arrow', id: 'ar1',
    inputs: { DOM: { type: 'tt_nat' }, COD: { type: 'tt_bool' } }
  };
  const tm = M.elabBlock(blk, []);
  assert(tm.t === 'pi' && tm.dom.t === 'nat' && tm.cod.t === 'bool', 'wrong shape');
  const r = M.checkBlocks({ givens: [], goal: M.U(0) }, blk);
  if (!r.ok) throw new Error(r.error.message);
  const outer = M.elabBlock({
    type: 'tt_arrow', id: 'ar2',
    inputs: { DOM: { type: 'tt_nat' }, COD: { type: 'tt_var', fields: { REF: 'A\u241FA' } } }
  }, [{ uid: 'A', name: 'A' }]);
  assert(outer.cod.t === 'var' && outer.cod.i === 1, 'outer variables must shift under the arrow binder');
});
t('nested shadowing: inner x resolves to index 0', () => {
  const inner = lamB('b2', 'x', varB('b2', 'x', 'v2'), 'l2');
  const blk = lamB('b1', 'x', inner, 'l1');
  const tm = M.elabBlock(blk, []);
  assert(tm.t === 'lam' && tm.body.t === 'lam', 'wrong shape');
  assert(tm.body.body.i === 0, 'inner variable should be de Bruijn 0, got ' + tm.body.body.i);
});
t('empty slot reports E_EMPTY', () => {
  const blk = lamB('b1', 'x', null, 'l1');
  const r = M.checkBlocks(arrowLv, blk);
  assert(!r.ok && r.error.code === 'E_EMPTY', r.error && r.error.code);
});
t('answer slot: wrapping reference solution still passes', () => {
  const blk = {
    type: 'tt_answer', id: 'a1',
    inputs: { TERM: lamB('b1', 'x', varB('b1', 'x', 'v1'), 'l1') }
  };
  const r = M.checkBlocks(arrowLv, blk);
  if (!r.ok) throw new Error(r.error.message);
});
t('answer slot: empty input reports E_EMPTY', () => {
  const blk = { type: 'tt_answer', id: 'a1', inputs: {} };
  const r = M.checkBlocks(levels[0], blk);
  assert(!r.ok && r.error.code === 'E_EMPTY', r.error && r.error.code);
});
t('L6 inference: drag B into type hole', () => {
  const uids = ['uA', 'uB', 'uf', 'ux'];
  const blk = {
    type: 'tt_answer', id: 'a1',
    binds: { TERM: uids },
    names: { uA: 'A', uB: 'B', uf: 'f', ux: 'x' },
    inputs: { TERM: varB(uids[1] + '\u241F' + 'B', 'B', 'v1') }
  };
  const r = M.checkBlocks(levels[6], blk);
  if (!r.ok) throw new Error(r.error.message);
});
t('L7 inference: drag B a into type hole', () => {
  const uids = ['uA', 'uB', 'uf', 'ua'];
  const blk = {
    type: 'tt_answer', id: 'a1',
    binds: { TERM: uids },
    names: { uA: 'A', uB: 'B', uf: 'f', ua: 'a' },
    inputs: {
      TERM: {
        type: 'tt_app', id: 'ap1', inputs: {
          F: varB(uids[1] + '\u241FB', 'B', 'v1'),
          A: varB(uids[3] + '\u241Fa', 'a', 'v2')
        }
      }
    }
  };
  const r = M.checkBlocks(levels[7], blk);
  if (!r.ok) throw new Error(r.error.message);
});
t('L10 computation: answer without ind_unit rejected', () => {
  const uids = ['uC', 'uc'];
  const blk = {
    type: 'tt_answer', id: 'a1',
    binds: { TERM: uids },
    names: { uC: 'C', uc: 'c' },
    inputs: { TERM: varB(uids[1] + '\u241Fc', 'c', 'v1') }
  };
  const r = M.checkBlocks(levels[10], blk);
  assert(!r.ok && r.error.code === 'E_REQUIRE', r.error && r.error.code);
});
const functionBlock = (name, ...args) => args.reduce((f, arg) => ({ type: 'tt_app', inputs: { F: f, A: arg } }),
  { type: 'tt_eliminator_' + name, inputs: {} });
t('L10 computation: ind_unit applied to star C c passes', () => {
  const blk = { type: 'tt_answer', id: 'a1', binds: { TERM: ['uC', 'uc'] }, names: { uC: 'C', uc: 'c' },
    inputs: { TERM: functionBlock('ind_unit', { type: 'tt_star', inputs: {} }, varB('uC␟C', 'C', 'v2'), varB('uc␟c', 'c', 'v3')) } };
  const r = M.checkBlocks(levels[10], blk);
  if (!r.ok) throw new Error(r.error.message);
});
t('L13 Sigma fst: ordinary applications and lambdas elaborate', () => {
  const variable = (uid, name) => varB(uid + '␟' + name, name, uid);
  const lambda = (uid, name, body) => ({ type: 'tt_lam', binds: { BODY: [uid] }, names: { [uid]: name }, inputs: { BODY: body } });
  const blk = { type: 'tt_answer', id: 'a1', binds: { TERM: ['uA', 'uB'] }, names: { uA: 'A', uB: 'B' },
    inputs: { TERM: lambda('uP', 'p', functionBlock('ind_sigma', variable('uA', 'A'), variable('uB', 'B'), variable('uP', 'p'),
      lambda('uM', '_', variable('uA', 'A')), lambda('ua', 'a', lambda('ub', 'b', variable('ua', 'a'))))) } };
  const functionLevel = { givens: [], answerBinders: levels[13].answerBinders.slice(0, 2),
    goal: M.Pi('p', M.Sigma('x', M.Var(1), M.App(M.Var(1), M.Var(0))), M.Var(2)) };
  const r = M.checkBlocks(functionLevel, blk);
  if (!r.ok) throw new Error(r.error.message);
});

console.log('\n== NbE ==');
t('beta: (lambda x. x) 3 = 3', () => {
  const app = M.App(M.Lam('x', M.Var(0)), M.SUC(M.ZERO));
  const a = M.evalTm([], app), b = M.evalTm([], M.SUC(M.ZERO));
  assert(M.conv(a, b));
});
t('iota: ind_nat 0 = z', () => {
  const app = M.NatRec(M.ZERO, M.Lam('_', M.NAT), M.ZERO, M.Lam('k', M.Lam('i', M.SUC(M.Var(0)))));
  assert(M.conv(M.evalTm([], app), M.evalTm([], M.ZERO)));
});
t('iota: ind_unit star = c', () => {
  const c = M.SUC(M.ZERO);
  const rec = M.UnitRec(M.STAR, M.Lam('_', M.NAT), c);
  assert(M.conv(M.evalTm([], rec), M.evalTm([], c)));
});
t('iota: ind_sigma <a,b> = step a b', () => {
  const a = M.ZERO, b = M.SUC(M.ZERO);
  const rec = M.SigmaInd(M.Pair(a, b), M.Lam('p', M.NAT), M.Lam('a', M.Lam('b', M.Var(1))));
  assert(M.conv(M.evalTm([], rec), M.evalTm([], a)));
});
t('delta: add 2 2 = 4', () => {
  const two = M.SUC(M.SUC(M.ZERO));
  const app = M.App(M.App(M.Ref('add'), two), two);
  const four = M.SUC(M.SUC(M.SUC(M.SUC(M.ZERO))));
  assert(M.conv(M.evalTm([], app), M.evalTm([], four)));
});
t('eta: f = lambda x. f x', () => {
  const ctx = [{ name: 'A', ty: M.evalTm([], M.U(0)) }];
  const f = M.evalTm(M.envOf(ctx), M.Var(0));
  assert(M.conv(f, M.evalTm(M.envOf(ctx), M.Lam('y', M.App(M.Var(1), M.Var(0))))));
});
t('not equal: suc 0 != 0', () => {
  assert(!M.conv(M.evalTm([], M.SUC(M.ZERO)), M.evalTm([], M.ZERO)));
});

console.log('\n== Triple negation (L22) ==');
t('L22 reference solution lambda h p. h (lambda k. k p)', () => {
  const lv = levels[22];
  const r = M.checkLevel(lv, lv.solution);
  if (!r.ok) throw new Error((r.error && r.error.message) || 'holes');
});
t('L22 wrong solution lambda h p. h p rejected', () => {
  const lv = levels[22];
  const bad = M.Lam('h', M.Lam('p', M.App(M.Var(1), M.Var(0))));
  const r = M.checkLevel(lv, bad);
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('L22 wrong solution lambda h p. p rejected (type mismatch)', () => {
  const lv = levels[22];
  const bad = M.Lam('h', M.Lam('p', M.Var(0)));
  const r = M.checkLevel(lv, bad);
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('L22 print goal', () => {
  const lv = levels[22];
  const ctx = M.buildCtx(lv.givens);
  const s = M.show(ctx, lv.goal);
  console.log('    ' + s);
  assert(s.includes('\u00ac'), s);
});

console.log('\n== Printing ==');
t('print L1 goal', () => {
  const s = M.show(M.buildCtx(levels[1].givens), levels[1].goal);
  assert(s.includes('\u2192'), s);
  console.log('    ' + s);
});
t('print L21 reference solution', () => {
  const ctx = M.buildCtx(levels[21].givens);
  const s = M.show(ctx, levels[21].solution);
  assert(s.startsWith('ind_{=} A '), s);
  console.log('    ' + s);
});
t('prefix applications parenthesize in argument position', () => {
  const kCtx = [{ name: 'k' }];
  const addSucKZero = M.App(M.App(M.Ref('add'), M.SUC(M.Var(0))), M.ZERO);
  assert.strictEqual(M.show(kCtx, addSucKZero), 'add (suc k) 0');
  assert.strictEqual(M.showTex(kCtx, addSucKZero),
    '\\mathit{add}\\, \\left(\\mathsf{suc}\\,\\mathit{k}\\right)\\, 0');
  assert.strictEqual(M.show([{ name: 'p' }], M.SUC(M.Fst(M.Var(0)))), 'suc (fst p)');
  const rec = M.NatRec(M.Var(0), M.Lam('_', M.NAT), M.ZERO, M.Lam('k', M.Lam('ih', M.Var(0))));
  assert.strictEqual(M.show(kCtx, M.App(M.Ref('f'), rec)),
    'f (ind_{ℕ} k [_. ℕ] 0 [λk. λih. ih])');
  // Top-level prefix forms stay bare and numeric successors stay atomic.
  assert.strictEqual(M.show(kCtx, M.SUC(M.Var(0))), 'suc k');
  assert.strictEqual(M.show(kCtx, rec), 'ind_{ℕ} k [_. ℕ] 0 [λk. λih. ih]');
  assert.strictEqual(M.show([], M.App(M.Ref('f'), M.SUC(M.ZERO))), 'f 1');
});

console.log('\n== usesFree / eliminator notation ==');
t('usesFree: natrec motive Lam(k, Var(0)) is free at 0', () => {
  // Inside the motive lambda Var(0) is its own binder; at the body level it is index 0.
  const mot = M.Lam('k', M.Var(0));
  assert.strictEqual(M.usesFree(mot.body, 0), true);
});
t('usesFree: natrec with a closed motive is not free', () => {
  const rec = M.NatRec(M.ZERO, M.Lam('k', M.NAT), M.ZERO, M.Lam('k', M.Lam('ih', M.NAT)));
  assert.strictEqual(M.usesFree(rec, 0), false);
});
t('usesFree: natrec motive under an outer binder tracks the shifted index', () => {
  // λx. ind_{ℕ} 0 [k. x] 0 [λk. λih. x]: x is index 2 under the motive binder
  // and index 3 under the step's two binders. The old pre-added offsets missed it.
  const rec = M.Lam('x', M.NatRec(M.ZERO, M.Lam('k', M.Var(2)), M.ZERO,
    M.Lam('k', M.Lam('ih', M.Var(3)))));
  assert.strictEqual(M.usesFree(rec, 0), true, 'outer variable must remain visible through motive/step lambdas');
  assert.strictEqual(M.usesFree(rec, 1), false);
});
t('usesFree: Id under an outer binder tracks the shifted index', () => {
  const open = M.Lam('x', M.Id(M.NAT, M.Var(1), M.Var(0)));
  assert.strictEqual(M.usesFree(open, 0), true, 'Var(1) must reach the outer free variable');
  const closed = M.Lam('x', M.Id(M.NAT, M.Var(0), M.Var(0)));
  assert.strictEqual(M.usesFree(closed, 0), false, 'both operands are bound by the lambda');
});
t('dependent Pi prints with the dependent form', () => {
  const mot = M.Lam('k', M.Var(1));
  const step = M.Lam('k', M.Lam('ih', M.Var(0)));
  const dep = M.Pi('n', M.NAT, M.NatRec(M.ZERO, mot, M.ZERO, step));
  assert.strictEqual(M.show([], dep), 'Π n : ℕ. ind_{ℕ} 0 [k. n] 0 [λk. λih. ih]');
});
t('non-dependent codomain prints as an arrow', () => {
  assert.strictEqual(M.show([], M.Pi('n', M.NAT, M.NAT)), 'ℕ → ℕ');
});
t('eliminator notation tables are owned by printing', () => {
  assert.deepStrictEqual(M.ELIMINATOR_TEXT, {
    ind_nat: 'ind_{ℕ}', ind_unit: 'ind_{1}', ind_sigma: 'ind_{Σ}', J: 'ind_{=}',
  });
  assert.deepStrictEqual(M.ELIMINATOR_TEX, {
    ind_nat: '\\mathsf{ind}_{\\mathbb{N}}', ind_unit: '\\mathsf{ind}_{1}',
    ind_sigma: '\\mathsf{ind}_{\\Sigma}', J: '\\mathsf{ind}_{=}',
  });
  const printing = require('../src/core/printing.js');
  assert.strictEqual(printing.usesFree, M.usesFree, 'usesFree must have one implementation');
  assert.strictEqual(printing.ELIMINATOR_TEXT, M.ELIMINATOR_TEXT);
  // The block layer must consume the table instead of redeclaring it.
  const fs = require('fs');
  const path = require('path');
  const blocksSrc = fs.readFileSync(path.join(__dirname, '../src/blockly/blocks.js'), 'utf8');
  assert(blocksSrc.includes('MLTTCreatePrinting'), 'blocks.js should consume the printing table');
  assert(!blocksSrc.includes('ELIMINATOR_LABELS'), 'blocks.js should not redeclare eliminator labels');
});


console.log('\n== Definitional equality ==');
const byId = id => levels.find(level => level.id === id);
t('journey_beta reference answer checks', () => {
  const lv = byId('journey_beta');
  const r = M.checkLevel(lv, lv.solution);
  if (!r.ok) throw new Error(r.error.message);
});
t('journey_delta accepts a definitionally equal term', () => {
  const lv = byId('journey_delta');
  const four = M.SUC(M.SUC(M.SUC(M.SUC(M.ZERO))));
  const r = M.checkLevel(lv, four);
  if (!r.ok) throw new Error(r.error.message);
});
t('journey_delta rejects a non-equal term', () => {
  const lv = byId('journey_delta');
  const five = M.SUC(M.SUC(M.SUC(M.SUC(M.SUC(M.ZERO)))));
  const r = M.checkLevel(lv, five);
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('journey_eta_fun reference answer checks', () => {
  const lv = byId('journey_eta_fun');
  const r = M.checkLevel(lv, lv.solution);
  if (!r.ok) throw new Error(r.error.message);
});
t('journey_eta_fun accepts a checked untyped λx. f x', () => {
  const lv = byId('journey_eta_fun');
  // Context A, B, f; under the lambda f is Var(1) and x is Var(0).
  const eta = M.Lam('x', M.App(M.Var(1), M.Var(0)));
  const r = M.checkLevel(lv, eta);
  if (!r.ok) throw new Error((r.error && r.error.message) || 'η-expanded term rejected');
});
t('journey_eta_fun rejects a right side of the wrong type', () => {
  const lv = byId('journey_eta_fun');
  const r = M.checkLevel(lv, M.Lam('x', M.Var(0)));
  assert(!r.ok && r.error.code === 'E_MISMATCH', r.error && r.error.code);
});
t('journey_eta_fun reports a hole instead of E_HOLE', () => {
  const lv = byId('journey_eta_fun');
  const r = M.checkLevel(lv, M.Hole('eta-hole'));
  assert(!r.ok && r.holes && r.holes.length === 1 && !r.error, 'hole not reported as a goal');
});
t('journey_delta reports notDefinitionalEqual for a same-typed wrong value', () => {
  const lv = byId('journey_delta');
  const three = M.SUC(M.SUC(M.SUC(M.ZERO)));
  const r = M.checkLevel(lv, three);
  assert(!r.ok && r.error.code === 'E_MISMATCH' && r.error.messageKey === 'notDefinitionalEqual', r.error && r.error.code);
});

console.log('\nResult: ' + pass + ' passed, ' + fail + ' failed\n');
process.exit(fail ? 1 : 0);
