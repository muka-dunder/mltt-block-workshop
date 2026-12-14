/* Identity & equivalence preset cards: ordinary declarations checked like player-made cards. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  global.MLTTCreateIdentityCards = factory;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  let serial = 0;
  const node = (type, inputs = {}, fields = {}) => ({ type, id: 'identity_add_' + (++serial), fields, inputs });
  const natural = () => node('tt_nat');
  const boolean = () => node('tt_bool');
  const variable = binding => node('tt_var', {}, { REF: binding.uid + '\u241F' + binding.name });
  function binder(type, name, body, domain) {
    const block = node(type, {}, { XNAME: name });
    const uid = 'b' + block.id + ':x';
    block.binds = { BODY: [uid] }; block.names = { [uid]: name };
    if (domain) block.inputs.DOM = domain;
    block.inputs.BODY = body({ uid, name });
    return block;
  }
  const lambda = (name, body) => binder('tt_lam', name, body);
  const pi = (name, body) => binder('tt_pi', name, body, natural());
  const dependent = (name, domain, body) => binder('tt_pi', name, body, domain);
  const sigma = (name, domain, body) => binder('tt_sigma', name, body, domain);
  const universe = () => node('tt_U', {}, { LEVEL: '0' });
  const apply = (fn, ...args) => args.reduce((f, argument) => node('tt_app', { F: f, A: argument }), fn);
  const ind = name => node('tt_eliminator_' + name);
  const reference = name => node('tt_symbol', {}, { REF: 'preset_' + name + '_v1' });
  const equality = (type, left, right) => node('tt_id', { TY: type, L: left, R: right });
  const successor = value => node('tt_suc', { N: value });
  const zero = () => node('tt_zero');
  const refl = () => node('tt_refl');
  const unit = () => node('tt_unit');
  const star = () => node('tt_star');
  const empty = () => node('tt_empty');
  const trueValue = () => node('tt_true');
  const falseValue = () => node('tt_false');
  const ifThenElse = (condition, whenTrue, whenFalse) => node('tt_if', { B: condition, X: whenTrue, Y: whenFalse });
  const annotate = (term, type) => node('tt_annot', { TERM: term, TYPE: type });
  const pair = (first, second) => node('tt_pair', { A: first, B: second });
  const fst = value => node('tt_fst', { P: value });
  const snd = value => node('tt_snd', { P: value });
  const absurd = value => node('tt_absurd', { E: value });

  const cards = [];
  function card(name, description, type, value) {
    const declaration = { type: 'tt_declare', id: 'preset_' + name + '_v1', fields: { NAME: name, KIND: 'definition' }, inputs: { TYPE: type, VALUE: value } };
    cards.push({ id: declaration.id, name, kind: 'theorem', description, declaration });
  }

  // ---------- definition cards: contractible / proposition / set ----------
  card('isContr',
    '可缩类型：有一个中心 a，使得每个 x 都有 a = x 的路径。\nA contractible type: a center a together with a path a = x for every x.',
    dependent('A', universe(), () => universe()),
    lambda('A', A => sigma('a0', variable(A), a0 =>
      dependent('xi', variable(A), xi => equality(variable(A), variable(a0), variable(xi))))));

  card('isProp',
    '命题：任意两个元素都相等。\nA proposition: any two elements are equal.',
    dependent('A', universe(), () => universe()),
    lambda('A', A => dependent('xp', variable(A), xp =>
      dependent('yp', variable(A), yp => equality(variable(A), variable(xp), variable(yp))))));

  card('isSet',
    '集合：任意两点之间的相等类型都是命题。\nA set: the identity type between any two elements is a proposition.',
    dependent('A', universe(), () => universe()),
    lambda('A', A => dependent('xs', variable(A), xs =>
      dependent('ys', variable(A), ys =>
        dependent('ps', equality(variable(A), variable(xs), variable(ys)), ps =>
          dependent('qs', equality(variable(A), variable(xs), variable(ys)), qs =>
            equality(equality(variable(A), variable(xs), variable(ys)), variable(ps), variable(qs))))))));

  // ---------- definition cards: equivalences ----------
  card('isEquiv',
    'f 是等价：存在逆 g，且 g∘f 与 f∘g 都逐点等于恒等。\nf is an equivalence: an inverse g with pointwise homotopies g∘f ~ id and f∘g ~ id.',
    dependent('A', universe(), A => dependent('B', universe(), B =>
      dependent('f', dependent('_', variable(A), () => variable(B)), () => universe()))),
    lambda('A', A => lambda('B', B => lambda('f', f =>
      sigma('g0', dependent('_', variable(B), () => variable(A)), g0 =>
        sigma('_', dependent('x0', variable(A), x0 => equality(variable(A), apply(variable(g0), apply(variable(f), variable(x0))), variable(x0))), () =>
          dependent('y0', variable(B), y0 => equality(variable(B), apply(variable(f), apply(variable(g0), variable(y0))), variable(y0)))))))));

  const equivBody = lambda('A', A => lambda('B', B =>
    sigma('f', dependent('_', variable(A), () => variable(B)), f =>
      apply(reference('isEquiv'), variable(A), variable(B), variable(f)))));
  card('equiv',
    'A ≃ B：一个 A → B 的函数连同它是等价的证明。\nA ≃ B: a function A → B together with a proof that it is an equivalence.',
    dependent('A', universe(), () => dependent('B', universe(), () => universe())),
    equivBody);

  // ---------- identity core ----------
  card('sym',
    '相等可以反向。\nA path can be reversed.',
    dependent('A', universe(), A => dependent('x', variable(A), x =>
      dependent('y', variable(A), y =>
        dependent('p', equality(variable(A), variable(x), variable(y)), () =>
          equality(variable(A), variable(y), variable(x)))))),
    lambda('A', A => lambda('x', x => lambda('y', y => lambda('p', p =>
      apply(ind('J'), variable(A), variable(x),
        lambda('w', w => lambda('q', () => equality(variable(A), variable(w), variable(x)))),
        refl(), variable(y), variable(p)))))));

  card('trans',
    '相等可以拼接。\nTwo paths can be concatenated.',
    dependent('A', universe(), A => dependent('x', variable(A), x =>
      dependent('y', variable(A), y => dependent('z', variable(A), z =>
        dependent('p', equality(variable(A), variable(x), variable(y)), () =>
          dependent('q', equality(variable(A), variable(y), variable(z)), () =>
            equality(variable(A), variable(x), variable(z)))))))),
    lambda('A', A => lambda('x', x => lambda('y', y => lambda('z', z => lambda('p', p => lambda('q', q =>
      apply(ind('J'), variable(A), variable(y),
        lambda('w', w => lambda('r', () => equality(variable(A), variable(x), variable(w)))),
        variable(p), variable(z), variable(q)))))))));

  card('cong',
    '函数把相等送到相等。\nA function sends equal inputs to equal outputs.',
    dependent('A', universe(), A => dependent('B', universe(), B =>
      dependent('f', dependent('_', variable(A), () => variable(B)), f =>
        dependent('x', variable(A), x => dependent('y', variable(A), y =>
          dependent('p', equality(variable(A), variable(x), variable(y)), () =>
            equality(variable(B), apply(variable(f), variable(x)), apply(variable(f), variable(y))))))))),
    lambda('A', A => lambda('B', B => lambda('f', f => lambda('x', x => lambda('y', y => lambda('p', p =>
      apply(ind('J'), variable(A), variable(x),
        lambda('w', w => lambda('q', () => equality(variable(B), apply(variable(f), variable(x)), apply(variable(f), variable(w))))),
        refl(), variable(y), variable(p)))))))));

  card('sym_trans',
    '先反向再拼回原路等于自反。\nReversing then concatenating a path is reflexivity.',
    dependent('A', universe(), A => dependent('a', variable(A), a =>
      dependent('x', variable(A), x =>
        dependent('u', equality(variable(A), variable(a), variable(x)), u =>
          equality(equality(variable(A), variable(x), variable(x)),
            apply(reference('trans'), variable(A), variable(x), variable(a), variable(x),
              apply(reference('sym'), variable(A), variable(a), variable(x), variable(u)), variable(u)),
            refl()))))),
    lambda('A', A => lambda('a', a => lambda('x', x => lambda('u', u =>
      apply(ind('J'), variable(A), variable(a),
        lambda('w', w => lambda('q', q => equality(
          equality(variable(A), variable(w), variable(w)),
          apply(reference('trans'), variable(A), variable(w), variable(a), variable(w),
            apply(reference('sym'), variable(A), variable(a), variable(w), variable(q)), variable(q)),
          refl()))),
        refl(), variable(x), variable(u)))))));

  // ---------- contractible / proposition / set lemmas ----------
  card('isProp_of_isContr',
    '可缩类型是命题。\nA contractible type is a proposition.',
    dependent('A', universe(), A =>
      dependent('c', apply(reference('isContr'), variable(A)), () =>
        apply(reference('isProp'), variable(A)))),
    lambda('A', A => lambda('c', c => lambda('x', x => lambda('y', y =>
      apply(ind('J'), variable(A), fst(variable(c)),
        lambda('w', w => lambda('q', () => equality(variable(A), variable(w), variable(y)))),
        apply(snd(variable(c)), variable(y)), variable(x), apply(snd(variable(c)), variable(x))))))));

  card('isContr_of_isProp',
    '命题只要有一个点就可缩。\nAn inhabited proposition is contractible.',
    dependent('A', universe(), A =>
      dependent('H', apply(reference('isProp'), variable(A)), H =>
        dependent('a', variable(A), () => apply(reference('isContr'), variable(A))))),
    lambda('A', A => lambda('H', H => lambda('a', a =>
      pair(variable(a), lambda('x', x => apply(variable(H), variable(a), variable(x))))))));

  card('isContr_path',
    '可缩类型的相等类型也可缩。\nPath spaces of a contractible type are contractible.',
    dependent('A', universe(), A =>
      dependent('c', apply(reference('isContr'), variable(A)), c =>
        dependent('x', variable(A), x => dependent('y', variable(A), y =>
          apply(reference('isContr'), equality(variable(A), variable(x), variable(y))))))),
    lambda('A', A => lambda('c', c => lambda('x', x => lambda('y', y =>
      pair(
        apply(reference('trans'), variable(A), variable(x), fst(variable(c)), variable(y),
          apply(reference('sym'), variable(A), fst(variable(c)), variable(x), apply(snd(variable(c)), variable(x))),
          apply(snd(variable(c)), variable(y))),
        lambda('q0', q0 =>
          apply(ind('J'), variable(A), variable(x),
            lambda('z0', z0 => lambda('r0', r0 => equality(
              equality(variable(A), variable(x), variable(z0)),
              apply(reference('trans'), variable(A), variable(x), fst(variable(c)), variable(z0),
                apply(reference('sym'), variable(A), fst(variable(c)), variable(x), apply(snd(variable(c)), variable(x))),
                apply(snd(variable(c)), variable(z0))),
              variable(r0)))),
            apply(reference('sym_trans'), variable(A), fst(variable(c)), variable(x), apply(snd(variable(c)), variable(x))),
            variable(y), variable(q0)))))))));

  card('isSet_of_isProp',
    '命题是集合。\nEvery proposition is a set.',
    dependent('A', universe(), A =>
      dependent('H', apply(reference('isProp'), variable(A)), () =>
        apply(reference('isSet'), variable(A)))),
    lambda('A', A => lambda('H', H => lambda('x', x => lambda('y', y =>
      apply(reference('isProp_of_isContr'), equality(variable(A), variable(x), variable(y)),
        apply(reference('isContr_path'), variable(A),
          apply(reference('isContr_of_isProp'), variable(A), variable(H), variable(x)),
          variable(x), variable(y))))))));

  // ---------- equivalences in the workshop ----------
  card('unit_contr',
    '单元类型只有一个元素：Π u : 1. ★ = u。\nThe unit type has one element: Π u : 1. ★ = u.',
    dependent('u', unit(), u => equality(unit(), star(), variable(u))),
    lambda('u', u => apply(ind('ind_unit'), variable(u),
      lambda('u0', u0 => equality(unit(), star(), variable(u0))), refl())));

  const Ax1 = A => sigma('_', variable(A), () => unit());
  const prodUnitEps = A => lambda('p', p => apply(ind('ind_sigma'),
    variable(A),
    lambda('_', () => unit()),
    variable(p),
    lambda('p0', p0 => equality(Ax1(A), pair(fst(variable(p0)), star()), variable(p0))),
    lambda('a', a => lambda('b', b => apply(reference('cong'), unit(), Ax1(A),
      lambda('u', u => pair(variable(a), variable(u))), star(), variable(b),
      apply(reference('unit_contr'), variable(b)))))));

  card('prod_unit_equiv',
    'A × 1 等价于 A。\nA × 1 is equivalent to A.',
    dependent('A', universe(), A => apply(reference('equiv'), Ax1(A), variable(A))),
    lambda('A', A => pair(
      lambda('p', p => fst(variable(p))),
      pair(
        lambda('a', a => pair(variable(a), star())),
        pair(
          prodUnitEps(A),
          lambda('a', () => refl()))))));

  const swapTerm = () => lambda('p', p => pair(snd(variable(p)), fst(variable(p))));
  card('swap_equiv',
    '乘积交换：A × B ≃ B × A。\nProducts commute: A × B ≃ B × A.',
    dependent('A', universe(), A => dependent('B', universe(), B =>
      apply(reference('equiv'), sigma('_', variable(A), () => variable(B)), sigma('_', variable(B), () => variable(A))))),
    lambda('A', A => lambda('B', B => pair(
      swapTerm(),
      pair(
        swapTerm(),
        pair(lambda('p', () => refl()), lambda('p', () => refl())))))));

  card('curry_equiv',
    '柯里化：(A × B → C) ≃ (A → B → C)。\nCurrying: (A × B → C) ≃ (A → B → C).',
    dependent('A', universe(), A => dependent('B', universe(), B => dependent('C', universe(), C =>
      apply(reference('equiv'),
        dependent('_', sigma('_', variable(A), () => variable(B)), () => variable(C)),
        dependent('_', variable(A), () => dependent('_', variable(B), () => variable(C))))))),
    lambda('A', A => lambda('B', B => lambda('C', C => pair(
      lambda('h', h => lambda('a', a => lambda('b', b =>
        apply(variable(h), pair(variable(a), variable(b)))))),
      pair(
        lambda('k', k => lambda('p', p =>
          apply(variable(k), fst(variable(p)), snd(variable(p))))),
        pair(lambda('h', () => refl()), lambda('k', () => refl()))))))));

  // ---------- Nat sethood helpers ----------
  card('isProp_unit',
    '单元类型是命题。\nThe unit type is a proposition.',
    apply(reference('isProp'), unit()),
    lambda('u1', u1 => lambda('u2', u2 =>
      apply(reference('trans'), unit(), variable(u1), star(), variable(u2),
        apply(reference('sym'), unit(), star(), variable(u1), apply(reference('unit_contr'), variable(u1))),
        apply(reference('unit_contr'), variable(u2))))));

  card('isProp_empty',
    '空类型是命题。\nThe empty type is a proposition.',
    apply(reference('isProp'), empty()),
    lambda('e1', e1 => lambda('e2', () => absurd(variable(e1)))));

  card('eqb',
    '自然数的相等判定（返回 Bool）。\nDecides equality of natural numbers (returns a Bool).',
    dependent('m0', natural(), m0 => dependent('k0', natural(), () => boolean())),
    lambda('m0', m0 => apply(ind('ind_nat'), variable(m0),
      lambda('_', () => dependent('_', natural(), () => boolean())),
      lambda('k1', k1 => apply(ind('ind_nat'), variable(k1),
        lambda('_', () => boolean()), trueValue(),
        lambda('j0', () => lambda('ih0', () => falseValue())))),
      lambda('m1', () => lambda('ih1', ih1 => lambda('k1', k1 => apply(ind('ind_nat'), variable(k1),
        lambda('_', () => boolean()), falseValue(),
        lambda('j0', j0 => lambda('ihj', () => apply(variable(ih1), variable(j0)))))))))));

  const codeFamily = (m, k) => annotate(
    ifThenElse(apply(reference('eqb'), m, k), unit(), empty()), universe());
  const codeAt = (m, k) => apply(reference('code'), m, k);
  card('code',
    '相等编码族：code m k := 若 eqb m k 则 1 否则 0。\nThe equality code family: code m k := if eqb m k then 1 else 0.',
    dependent('m0', natural(), () => dependent('k0', natural(), () => universe())),
    lambda('m0', m0 => lambda('k0', k0 => codeFamily(variable(m0), variable(k0)))));

  card('code_refl',
    'code m m 总是被占据。\ncode m m is always inhabited.',
    dependent('m0', natural(), m0 => codeAt(variable(m0), variable(m0))),
    lambda('m0', m0 => apply(ind('ind_nat'), variable(m0),
      lambda('m1', m1 => codeAt(variable(m1), variable(m1))),
      star(), lambda('m1', () => lambda('ih1', ih1 => variable(ih1))))));

  card('code_prop',
    '编码族逐点都是命题（双重归纳）。\nEvery code m k is a proposition (double induction).',
    dependent('m0', natural(), m0 => dependent('k0', natural(), k0 =>
      apply(reference('isProp'), codeAt(variable(m0), variable(k0))))),
    lambda('m0', m0 => lambda('k0', k0 => apply(ind('ind_nat'), variable(m0),
      lambda('m1', m1 => dependent('k1', natural(), k1 =>
        apply(reference('isProp'), codeAt(variable(m1), variable(k1))))),
      lambda('k1', k1 => apply(ind('ind_nat'), variable(k1),
        lambda('k2', k2 => apply(reference('isProp'), codeAt(zero(), variable(k2)))),
        reference('isProp_unit'),
        lambda('j0', () => lambda('ih0', () => reference('isProp_empty'))))),
      lambda('m1', m1 => lambda('ih1', ih1 => lambda('k1', k1 => apply(ind('ind_nat'), variable(k1),
        lambda('k2', k2 => apply(reference('isProp'), codeAt(successor(variable(m1)), variable(k2)))),
        reference('isProp_empty'),
        lambda('j0', j0 => lambda('ihj', () => apply(variable(ih1), variable(j0)))))))),
      variable(k0)))));

  const decodeBase = lambda('k1', k1 => apply(ind('ind_nat'), variable(k1),
    lambda('k2', k2 => dependent('c2', codeAt(zero(), variable(k2)), () =>
      equality(natural(), zero(), variable(k2)))),
    lambda('u1', () => refl()),
    lambda('j0', () => lambda('ihj', () => lambda('u2', u2 => absurd(variable(u2)))))));

  const decodeStep = (m1, ih1) => lambda('k1', k1 => apply(ind('ind_nat'), variable(k1),
    lambda('k2', k2 => dependent('c2', codeAt(successor(variable(m1)), variable(k2)), () =>
      equality(natural(), successor(variable(m1)), variable(k2)))),
    lambda('u1', u1 => absurd(variable(u1))),
    lambda('j0', j0 => lambda('ihj2', () => lambda('u2', u2 =>
      apply(reference('cong'), natural(), natural(),
        lambda('t1', t1 => successor(variable(t1))), variable(m1), variable(j0),
        apply(apply(variable(ih1), variable(j0)), variable(u2))))))));

  card('decode',
    '从编码回到相等：code m k → m = k。\nDecoding: code m k → m = k.',
    dependent('m0', natural(), m0 => dependent('k0', natural(), k0 =>
      dependent('c0', codeAt(variable(m0), variable(k0)), () =>
        equality(natural(), variable(m0), variable(k0))))),
    lambda('m0', m0 => lambda('k0', k0 => lambda('c0', c0 => apply(
      apply(ind('ind_nat'), variable(m0),
        lambda('m1', m1 => dependent('k1', natural(), k1 =>
          dependent('c1', codeAt(variable(m1), variable(k1)), () =>
            equality(natural(), variable(m1), variable(k1))))),
        decodeBase,
        lambda('m1', m1 => lambda('ih1', ih1 => decodeStep(m1, ih1)))),
      variable(k0), variable(c0))))));

  card('encode',
    '从相等进入编码：m = k → code m k。\nEncoding: m = k → code m k.',
    dependent('m0', natural(), m0 => dependent('k0', natural(), k0 =>
      dependent('p0', equality(natural(), variable(m0), variable(k0)), () =>
        codeAt(variable(m0), variable(k0))))),
    lambda('m0', m0 => lambda('k0', k0 => lambda('p0', p0 =>
      apply(ind('J'), natural(), variable(m0),
        lambda('z0', z0 => lambda('q0', () => codeAt(variable(m0), variable(z0)))),
        apply(reference('code_refl'), variable(m0)), variable(k0), variable(p0))))));

  const diagonal = m => apply(reference('decode'), variable(m), variable(m), apply(reference('code_refl'), variable(m)));
  const decodeEncodeStep = (m1, ih0) => apply(ind('J'),
    equality(natural(), variable(m1), variable(m1)),
    diagonal(m1),
    lambda('z0', z0 => lambda('r0', () => equality(
      equality(natural(), successor(variable(m1)), successor(variable(m1))),
      apply(reference('cong'), natural(), natural(),
        lambda('t1', t1 => successor(variable(t1))), variable(m1), variable(m1), diagonal(m1)),
      apply(reference('cong'), natural(), natural(),
        lambda('t1', t1 => successor(variable(t1))), variable(m1), variable(m1), variable(z0))))),
    refl(), refl(), variable(ih0));

  card('decode_encode',
    '先 encode 再 decode 回到原路径。\nDecoding after encoding returns the original path.',
    dependent('m0', natural(), m0 => dependent('k0', natural(), k0 =>
      dependent('p0', equality(natural(), variable(m0), variable(k0)), p0 =>
        equality(equality(natural(), variable(m0), variable(k0)),
          apply(reference('decode'), variable(m0), variable(k0),
            apply(reference('encode'), variable(m0), variable(k0), variable(p0))),
          variable(p0))))),
    lambda('m0', m0 => lambda('k0', k0 => lambda('p0', p0 =>
      apply(ind('J'), natural(), variable(m0),
        lambda('z0', z0 => lambda('q0', q0 => equality(
          equality(natural(), variable(m0), variable(z0)),
          apply(reference('decode'), variable(m0), variable(z0),
            apply(reference('encode'), variable(m0), variable(z0), variable(q0))),
          variable(q0)))),
        apply(ind('ind_nat'), variable(m0),
          lambda('m1', m1 => equality(
            equality(natural(), variable(m1), variable(m1)),
            diagonal(m1), refl())),
          refl(),
          lambda('m1', m1 => lambda('ih0', ih0 => decodeEncodeStep(m1, ih0)))),
        variable(k0), variable(p0))))));

  card('isSet_nat',
    '自然数是集合。\nThe natural numbers form a set.',
    apply(reference('isSet'), natural()),
    lambda('x0', x0 => lambda('y0', y0 => lambda('p1', p1 => lambda('q1', q1 => {
      const x = () => variable(x0), y = () => variable(y0);
      const p = () => variable(p1), q = () => variable(q1);
      const D = (a, b, t) => apply(reference('decode'), a, b, t);
      const encoded = (a, b, t) => apply(reference('encode'), a, b, t);
      const h1 = () => apply(reference('sym'),
        equality(natural(), x(), y()), D(x(), y(), encoded(x(), y(), p())), p(),
        apply(reference('decode_encode'), x(), y(), p()));
      const h2 = () => apply(reference('cong'),
        codeAt(x(), y()), equality(natural(), x(), y()), lambda('c1', c1 => D(x(), y(), variable(c1))),
        encoded(x(), y(), p()), encoded(x(), y(), q()),
        apply(reference('code_prop'), x(), y(), encoded(x(), y(), p()), encoded(x(), y(), q())));
      const h3 = () => apply(reference('decode_encode'), x(), y(), q());
      const inner = () => apply(reference('trans'), equality(natural(), x(), y()),
        D(x(), y(), encoded(x(), y(), p())), D(x(), y(), encoded(x(), y(), q())), q(),
        h2(), h3());
      return apply(reference('trans'), equality(natural(), x(), y()), p(),
        D(x(), y(), encoded(x(), y(), p())), q(), h1(), inner());
    })))));

  return cards;
});
