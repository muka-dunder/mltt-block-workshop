/* Short main journey and optional practice series; stable IDs remain shareable. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  global.MLTTLevelJourney = factory;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (syntax, existing) {
  'use strict';
  const { v, Uo, pi, sigma, lam, app, pair, fst, snd, id, natrec, ref, nat, unitrec, absurd, ann, NATo, REFLo, UNITo, STARo, EMPTYo, ZEROo } = syntax;
  const suc = n => ({ nt: 'suc', n });
  const apply = (f, ...args) => args.reduce(app, f);
  const add = (a, b) => apply(ref('add'), a, b);
  const type = name => ({ name, ty: Uo(0) });
  const types = ['A', 'B', 'C'].map(type);
  const family = { name: 'B', ty: pi('_', v('A'), Uo(0)) };
  const naturalEquality = (a, b) => id(NATo, a, b);
  const base = { givensRaw: [], newBlocks: [], hints: [] };
  const added = [

    {
      ...base, id: 'journey_beta', title: 'First computation', titleZh: '第一次计算',
      tag: 'β computation', tagZh: 'β 计算',
      story: 'The left side is fixed. Compute (λx. x) y and put the result on the right.',
      storyZh: '左边已经固定。先算 (λx. x) y，再把算出来的结果填到右边。',
      givensRaw: [type('A'), { name: 'y', ty: v('A') }],
      equationLeftRaw: app(ann(lam('x', v('x')), pi('_', v('A'), v('A'))), v('y')),
      equationLeftTypeRaw: v('A'),
      solutionRaw: v('y'), solutionText: 'y',
      hints: [
        'An identity function (λx. x) simply hands back whatever argument it receives.',
        'Put y on the right; the checker reduces (λx. x) y to y.',
      ],
      palette: ['tt_var'],
    },
    {
      ...base, id: 'journey_iota_unit', title: 'Unit computation', titleZh: '单元类型的计算',
      tag: 'ι computation', tagZh: 'ι 计算',
      story: 'The eliminator meets ★, so it reduces to the base case c.',
      storyZh: '消去子（eliminator）遇到 ★，就会化简成基本情况 c。把 c 填到右边。',
      givensRaw: [{ name: 'C', ty: pi('_', UNITo, Uo(0)) }, { name: 'c', ty: app(v('C'), STARo) }],
      equationLeftRaw: unitrec(STARo, v('C'), v('c')),
      equationLeftTypeRaw: app(v('C'), STARo),
      solutionRaw: v('c'), solutionText: 'c',
      hints: [
        'An eliminator applied to ★ reduces to the base case, ignoring the type family.',
        'Put c on the right; ind_unit ★ C c computes to c.',
      ],
      palette: ['tt_var'],
    },
    {
      ...base, id: 'journey_delta', title: 'Compute with add', titleZh: '用 add 算一算',
      tag: 'δ computation', tagZh: 'δ 计算',
      story: 'add is transparent. Compute 2 + 2 and fill in the result.',
      storyZh: 'add 是透明的，会真的去算。把 2 + 2 的结果填到右边。',
      givensRaw: [],
      equationLeftRaw: add(suc(suc(ZEROo)), suc(suc(ZEROo))),
      equationLeftTypeRaw: NATo,
      solutionRaw: suc(suc(suc(suc(ZEROo)))), solutionText: '4',
      hints: [
        'add is transparent, so the checker will actually compute 2 + 2 instead of leaving it as add 2 2.',
        'The checker needs a numeral built from suc and 0; wrap suc four times around 0 to get 4.',
      ],
      palette: ['tt_zero', 'tt_suc', 'tt_nat'],
    },
    {
      ...base, id: 'journey_eta_fun', title: 'Function eta', titleZh: '函数的 η 规则',
      tag: 'η computation', tagZh: 'η 规则',
      story: 'λx. f x does exactly what f does, so they are definitionally equal. Put f on the right.',
      storyZh: 'λx. f x 和 f 做的是同一件事，所以定义相等。右边填 f。',
      givensRaw: [type('A'), type('B'), { name: 'f', ty: pi('_', v('A'), v('B')) }],
      equationLeftRaw: ann(lam('x', app(v('f'), v('x'))), pi('_', v('A'), v('B'))),
      equationLeftTypeRaw: pi('_', v('A'), v('B')),
      solutionRaw: v('f'), solutionText: 'f',
      hints: [
        'λx. f x only feeds its argument to f, so it behaves exactly like f.',
        'Put f on the right; the η rule makes λx. f x and f definitionally equal.',
      ],
      palette: ['tt_var'],
    },

    {
      ...base, id: 'logic_keep_first', title: 'Keep the first', titleZh: '留下第一个',
      tag: 'Implication', tagZh: '蕴含',
      story: 'Given A, and then a B, you still have A.',
      storyZh: '先给你一个 A，再给你一个 B，A 还在。用两个 λ 把它交回去。',
      givensRaw: [...types],
      goalRaw: pi('_', v('A'), pi('_', v('B'), v('A'))),
      solutionRaw: lam('a', lam('b', v('a'))), solutionText: 'λa. λb. a',
      hints: [
        'The goal A → B → A keeps the first input rather than the second.',
        'Use two λs to accept an A and then a B, and return the first variable.',
      ],
      palette: ['tt_lam', 'tt_var', 'tt_arrow'],
    },
    {
      ...base, id: 'logic_keep_second', title: 'Keep the second', titleZh: '留下第二个',
      tag: 'Implication', tagZh: '蕴含',
      story: 'Given A, and then a B, the result is B.',
      storyZh: '先给你一个 A，再给你一个 B，这次答案取后面的 B。',
      givensRaw: [...types],
      goalRaw: pi('_', v('A'), pi('_', v('B'), v('B'))),
      solutionRaw: lam('a', lam('b', v('b'))), solutionText: 'λa. λb. b',
      hints: [
        'The goal A → B → B keeps the second input rather than the first.',
        'Use two λs to accept an A and then a B, and return the second variable.',
      ],
      palette: ['tt_lam', 'tt_var', 'tt_arrow'],
    },
    {
      ...base, id: 'logic_modus_ponens', title: 'Use an implication', titleZh: '使用蕴含',
      tag: 'Modus ponens', tagZh: '肯定前件',
      story: 'If A holds, and A implies B, then B holds.',
      storyZh: '如果 A 成立，且 A 能推出 B，那么 B 成立。把 A 喂给规则。',
      givensRaw: [...types],
      goalRaw: pi('_', v('A'), pi('_', pi('_', v('A'), v('B')), v('B'))),
      solutionRaw: lam('a', lam('f', app(v('f'), v('a')))), solutionText: 'λa. λf. f a',
      hints: [
        'The goal asks you to turn an A and a rule A → B into a B.',
        'Use two λs to bring a : A and f : A → B into scope.',
        'Apply f to a with the application block to produce B.',
      ],
      palette: ['tt_lam', 'tt_app', 'tt_var', 'tt_arrow'],
    },
    {
      ...base, id: 'logic_syllogism', title: 'Chain two rules', titleZh: '串起两条规则',
      tag: 'Composition', tagZh: '复合',
      story: 'A leads to B, B leads to C, so A leads to C.',
      storyZh: 'A 推出 B，B 推出 C，所以 A 推出 C。把两台机器接起来。',
      givensRaw: [...types],
      goalRaw: pi('_', pi('_', v('A'), v('B')), pi('_', pi('_', v('B'), v('C')), pi('_', v('A'), v('C')))),
      solutionRaw: lam('f', lam('g', lam('a', app(v('g'), app(v('f'), v('a')))))), solutionText: 'λf. λg. λa. g (f a)',
      hints: [
        'The goal chains A → B and B → C so that an A ends up as a C.',
        'Use three λs to bring f : A → B, g : B → C, and a : A into scope.',
        'Apply f to a first, then feed that result to g.',
      ],
      palette: ['tt_lam', 'tt_app', 'tt_var', 'tt_arrow'],
    },
    {
      ...base, id: 'logic_and_intro', title: 'Package both', titleZh: '打包两个条件',
      tag: 'Conjunction intro', tagZh: '合取引入',
      story: 'A and B together form A × B.',
      storyZh: '有 A 也有 B，就把它们打包成 A × B。',
      givensRaw: [...types],
      goalRaw: pi('_', v('A'), pi('_', v('B'), sigma('_', v('A'), v('B')))),
      solutionRaw: lam('a', lam('b', pair(v('a'), v('b')))), solutionText: 'λa. λb. ⟨a, b⟩',
      hints: [
        'To build a pair A × B you need both an A and a B in hand.',
        'Use two λs to accept a : A and b : B, then pack them with the pair block.',
      ],
      palette: ['tt_lam', 'tt_pair', 'tt_var', 'tt_sigma'],
    },
    {
      ...base, id: 'logic_and_elim_left', title: 'Take the left half', titleZh: '取出左边',
      tag: 'Conjunction elim', tagZh: '合取消去',
      story: 'From a packaged A × B, take out A.',
      storyZh: '从打包好的 A × B 里取出 A。',
      givensRaw: [...types],
      goalRaw: pi('_', sigma('_', v('A'), v('B')), v('A')),
      solutionRaw: lam('p', fst(v('p'))), solutionText: 'λp. fst p',
      hints: [
        'You are given a package A × B and need to get its left component A.',
        'Use λ to accept p : A × B into scope.',
        'Apply fst to p to project out the left part.',
      ],
      palette: ['tt_lam', 'tt_fst', 'tt_var', 'tt_sigma'],
    },
    {
      ...base, id: 'logic_and_elim_right', title: 'Take the right half', titleZh: '取出右边',
      tag: 'Conjunction elim', tagZh: '合取消去',
      story: 'From a packaged A × B, take out B.',
      storyZh: '从打包好的 A × B 里取出 B。',
      givensRaw: [...types],
      goalRaw: pi('_', sigma('_', v('A'), v('B')), v('B')),
      solutionRaw: lam('p', snd(v('p'))), solutionText: 'λp. snd p',
      hints: [
        'You are given a package A × B and need to get its right component B.',
        'Use λ to accept p : A × B into scope.',
        'Apply snd to p to project out the right part.',
      ],
      palette: ['tt_lam', 'tt_snd', 'tt_var', 'tt_sigma'],
    },
    {
      ...base, id: 'logic_true_intro', title: 'Truth is easy', titleZh: '真很容易',
      tag: 'Truth', tagZh: '真',
      story: 'From anything, you can conclude truth.',
      storyZh: '无论手里有什么，都能推出真（单元类型）。',
      givensRaw: [...types],
      goalRaw: pi('_', v('A'), UNITo),
      solutionRaw: lam('a', STARo), solutionText: 'λa. ★',
      hints: [
        'Truth is the unit type 1, and its only canonical proof is ★.',
        'Use λ to accept any A, then return ★ in the body.',
      ],
      palette: ['tt_lam', 'tt_star', 'tt_var', 'tt_unit'],
    },
    {
      ...base, id: 'logic_false_elim', title: 'From false, anything', titleZh: '从假推出一切',
      tag: 'Explosion', tagZh: '爆炸原理',
      story: 'If you have a proof of false, you can conclude anything.',
      storyZh: '如果你拿到了假（空类型）的证明，就能推出任何结论。',
      givensRaw: [...types],
      goalRaw: pi('_', EMPTYo, v('A')),
      solutionRaw: lam('e', absurd(v('e'))), solutionText: 'λe. absurd e',
      hints: [
        'False is the empty type 0: once you have a proof of it, you can conclude any A.',
        'Use λ to accept e : 0 into scope.',
        'Apply absurd to e to produce a term of the goal type A.',
      ],
      palette: ['tt_lam', 'tt_absurd', 'tt_var', 'tt_empty'],
    },
    {
      ...base, id: 'logic_contradiction', title: 'No contradiction', titleZh: '不能自相矛盾',
      tag: 'Negation', tagZh: '否定',
      story: 'A and not A cannot both hold.',
      storyZh: 'A 和“非 A”不能同时成立。用 A 去撞非 A。',
      givensRaw: [...types],
      goalRaw: pi('_', v('A'), pi('_', pi('_', v('A'), EMPTYo), EMPTYo)),
      solutionRaw: lam('a', lam('na', app(v('na'), v('a')))), solutionText: 'λa. λna. na a',
      hints: [
        'Having both A and not A should lead to the empty type 0.',
        'Use λ to accept a : A and na : A → 0 into scope.',
        'Apply na to a to obtain 0.',
      ],
      palette: ['tt_lam', 'tt_app', 'tt_var', 'tt_empty', 'tt_arrow'],
    },
    {
      ...base, id: 'logic_contrapositive', title: 'Contrapositive', titleZh: '逆否命题',
      tag: 'Negation', tagZh: '否定',
      story: 'If A implies B, then not B implies not A.',
      storyZh: 'A 推出 B，那么非 B 推出非 A。',
      givensRaw: [...types],
      goalRaw: pi('_', pi('_', v('A'), v('B')), pi('_', pi('_', v('B'), EMPTYo), pi('_', v('A'), EMPTYo))),
      solutionRaw: lam('f', lam('nb', lam('a', app(v('nb'), app(v('f'), v('a')))))), solutionText: 'λf. λnb. λa. nb (f a)',
      hints: [
        'If A implies B, then not B should imply not A, meaning 0.',
        'Use λ to accept f : A → B, nb : B → 0, and a : A into scope.',
        'Apply f to a to get B, then apply nb to that B to get 0.',
      ],
      palette: ['tt_lam', 'tt_app', 'tt_var', 'tt_empty', 'tt_arrow'],
    },
    {
      ...base, id: 'logic_double_neg', title: 'Double negation intro', titleZh: '双重否定引入',
      tag: 'Negation', tagZh: '否定',
      story: 'A implies not not A.',
      storyZh: 'A 成立，就推出“非非 A”。',
      givensRaw: [...types],
      goalRaw: pi('_', v('A'), pi('_', pi('_', v('A'), EMPTYo), EMPTYo)),
      solutionRaw: lam('a', lam('na', app(v('na'), v('a')))), solutionText: 'λa. λna. na a',
      palette: ['tt_lam', 'tt_app', 'tt_var', 'tt_empty', 'tt_arrow'],
    },
    {
      ...base, id: 'logic_and_curry', title: 'Curry a pair', titleZh: '把序对柯里化',
      tag: 'Currying', tagZh: '柯里化',
      story: 'A function on pairs becomes a function of two arguments.',
      storyZh: '一个吃序对的函数，可以改写成先吃 A 再吃 B 的函数。',
      givensRaw: [...types],
      goalRaw: pi('_', pi('_', sigma('_', v('A'), v('B')), v('C')), pi('_', v('A'), pi('_', v('B'), v('C')))),
      solutionRaw: lam('f', lam('a', lam('b', app(v('f'), pair(v('a'), v('b')))))), solutionText: 'λf. λa. λb. f ⟨a, b⟩',
      palette: ['tt_lam', 'tt_app', 'tt_pair', 'tt_var', 'tt_sigma'],
    },
    {
      ...base, id: 'journey_pair', title: 'The second slot depends', titleZh: '第二格看第一格',
      tag: 'Dependent pairs', tagZh: '依赖序对',
      story: 'The second piece has a type determined by the first. Pack a and b together.',
      storyZh: '第一格装什么，决定第二格应该装哪种东西。把已经配好的 a 和 b 装进同一个序对吧！',
      answerBindersRaw: [type('A'), family, { name: 'a', ty: v('A') }, { name: 'b', ty: app(v('B'), v('a')) }],
      goalRaw: sigma('x', v('A'), app(v('B'), v('x'))),
      solutionRaw: pair(v('a'), v('b')), solutionText: '⟨a, b⟩',
      hints: [
        'The goal is the dependent pair type Σ x : A. B x, and the context supplies a and b.',
        'The first slot has type A; choose a, then the second slot type becomes B a.',
        'b : B a fits the second slot; pack both with the pair block.',
      ],
      palette: ['tt_pair', 'tt_var'],
    },
    {
      ...base, id: 'journey_nat', title: 'Start from zero', titleZh: '从零开始',
      tag: 'Natural numbers', tagZh: '自然数',
      story: 'The successor block is ready. Fill its input with a natural number, starting with zero.',
      storyZh: '自然数从 0 开始；suc 表示再往前走一步。题目已经放好了 suc，给它一个自然数作为起点吧。',
      goalRaw: NATo, solutionRaw: suc(ZEROo), solutionText: 'suc 0',
      hints: [
        'The goal is a natural number ℕ, and the outer suc block is already waiting for its input.',
        'suc takes a natural number and produces its successor, so its input must also have type ℕ.',
        'Put 0 (the starting point of ℕ) into suc to build the simplest step.',
      ],
      palette: ['tt_zero', 'tt_suc', 'tt_nat'], requireBlock: 'tt_suc', requireBlockName: 'suc',
    },
    {
      ...base, id: 'journey_double', title: 'Repeat the work', titleZh: '重复工作',
      tag: 'Recursion', tagZh: '递归',
      story: 'The recursive machine starts at zero. Each successor must add two to the previous result.',
      storyZh: '把数字翻倍：0 的两倍还是 0，输入每增加一步，结果就增加两步。补上递归步骤，让机器工作起来吧！',
      answerBindersRaw: [{ name: 'n', ty: NATo }], goalRaw: NATo,
      solutionRaw: apply(ref('repeat_nat'), v('n'), ZEROo, lam('k', lam('ih', suc(suc(v('ih')))))),
      solutionText: 'repeat_nat n 0 (λk. λih. suc (suc ih))',
      hints: [
        'The goal is to fill in the recursive step of repeat_nat so that it doubles its input.',
        'repeat_nat n starts from 0 and at each successor applies the step λk. λih, where ih is the double of k.',
        'The next double is two more than ih, so wrap ih in suc twice.',
      ],
      palette: ['tt_suc', 'tt_var', 'tt_app', 'tt_lam', 'tt_card'], cardNames: ['repeat_nat'],
      scaffoldPaths: [['A', 'BODY', 'BODY']],
    },
    {
      ...base, id: 'journey_induction', title: 'A proof for every number', titleZh: '第一次归纳',
      tag: 'Induction', tagZh: '归纳证明',
      story: 'Zero is settled. Use the induction hypothesis and the supplied successor-congruence lemma for the next step.',
      storyZh: '起点已经站稳，这关专心练习归纳的接力一步：用 ih，把 k + 0 = k 推进到下一阶。完整归纳证明可以在 add_zero 定理的详情里查看。',
      answerBindersRaw: [{ name: 'k', ty: NATo }, { name: 'ih', ty: naturalEquality(add(v('k'), ZEROo), v('k')) }],
      goalRaw: naturalEquality(add(suc(v('k')), ZEROo), suc(v('k'))),
      solutionRaw: apply(ref('suc_cong'), add(v('k'), ZEROo), v('k'), v('ih')),
      solutionText: 'suc_cong (add k 0) k ih',
      hints: [
        'The goal is the inductive step add (suc k) 0 = suc k; k and ih are already in scope.',
        'add (suc k) 0 computes to suc (add k 0), so you need a lemma that applies suc to both sides.',
        'Feed (add k 0), k, and ih to the suc_cong card to finish the step.',
      ],
      palette: ['tt_app', 'tt_var', 'tt_card', 'tt_zero', 'tt_suc', 'tt_refl'], cardNames: ['add', 'suc_cong', 'add_zero'],
      scaffoldPaths: [['A']],
    },
    {
      ...base, id: 'journey_ind_nat', title: 'Induction with the raw rule', titleZh: '用原始归纳规则',
      tag: 'Induction', tagZh: '归纳',
      story: 'Prove add n 0 = n with the raw natural-number eliminator. The motive must mention k: at every number the recursion reaches, you prove the equation for that number.',
      storyZh: '用原始的自然数消去子证明 add n 0 = n。动机必须提到 k：归纳走到哪个数 k，就证哪个数的等式 add k 0 = k。',
      answerBindersRaw: [{ name: 'n', ty: NATo }],
      goalRaw: naturalEquality(add(v('n'), ZEROo), v('n')),
      goalText: 'Id ℕ (add n 0) n',
      solutionRaw: natrec(v('n'), 'k', naturalEquality(add(v('k'), ZEROo), v('k')), REFLo,
        'k', 'ih', apply(ref('suc_cong'), add(v('k'), ZEROo), v('k'), v('ih'))),
      solutionText: 'ind_{ℕ} n (λk. Id ℕ (add k 0) k) refl (λk. λih. suc_cong (add k 0) k ih)',
      palette: ['tt_eliminator_ind_nat', 'tt_lam', 'tt_var', 'tt_app', 'tt_card', 'tt_refl'],
      cardNames: ['add', 'suc_cong'], requireBlock: 'tt_eliminator_ind_nat',
      hints: [
        'The goal is Id ℕ (add n 0) n; ind_{ℕ} walks along n and needs a motive, a base case, and a step.',
        'The motive must mention the induction variable k so the goal at suc k becomes the equation for suc k; a fixed motive using n will not fit.',
        'Base case: add 0 0 computes to 0, so refl proves Id ℕ 0 0.',
        'Step: at suc k, add (suc k) 0 computes to suc (add k 0); use suc_cong on ih to get the successor equation.',
      ],
    },
    {
      ...base, id: 'function_compose', title: 'Connect two functions', titleZh: '函数复合',
      tag: 'Composition', tagZh: '函数复合',
      story: 'First turn an A into a B, then turn that B into a C.',
      storyZh: 'f 把 A 变成 B，g 再把 B 变成 C。把两台机器接起来，做成一台 A → C 的新机器吧！',
      answerBindersRaw: [...types, { name: 'f', ty: pi('_', v('A'), v('B')) }, { name: 'g', ty: pi('_', v('B'), v('C')) }],
      goalRaw: pi('x', v('A'), v('C')),
      solutionRaw: lam('x', app(v('g'), app(v('f'), v('x')))), solutionText: 'λx. g (f x)',
      hints: [
        'The goal is a function A → C built by running f : A → B first and then g : B → C.',
        'Use λ to accept x : A, then apply f to x to obtain a B.',
        'Apply g to the result f x so the whole body has type C.',
      ],
      palette: ['tt_lam', 'tt_app', 'tt_var'],
    },
    {
      ...base, id: 'function_curry', title: 'Change the way arguments arrive', titleZh: '柯里化',
      tag: 'Currying', tagZh: '柯里化',
      story: 'h takes a whole pair. Build a function that receives the two pieces one at a time.',
      storyZh: 'h 习惯一次收到一整个序对。现在把它包装一下，让调用者可以先交 A，再交 B，最后得到 C。',
      answerBindersRaw: [...types, { name: 'h', ty: pi('_', sigma('_', v('A'), v('B')), v('C')) }],
      goalRaw: pi('a', v('A'), pi('b', v('B'), v('C'))),
      solutionRaw: lam('a', lam('b', app(v('h'), pair(v('a'), v('b'))))), solutionText: 'λa. λb. h ⟨a, b⟩',
      hints: [
        'The goal A → B → C takes its two arguments one at a time, while h expects a single pair A × B.',
        'Use two λs to accept a : A and then b : B.',
        'Pack a and b into the pair ⟨a, b⟩ and apply h to it to get C.',
      ],
      palette: ['tt_lam', 'tt_app', 'tt_pair', 'tt_var'],
    },
    {
      ...base, id: 'dependent_constant', title: 'A constant type family', titleZh: '常量类型族',
      tag: 'Type families', tagZh: '类型族',
      story: 'A type is a valid result too. Return A for every input of type A.',
      storyZh: '函数也可以返回一个类型。无论交进来哪个 A 类型的对象，都返回类型 A 本身，做一台最简单的类型生产机吧。',
      answerBindersRaw: [type('A')], goalRaw: pi('x', v('A'), Uo(0)),
      solutionRaw: lam('_', v('A')), solutionText: 'λ_. A',
      hints: [
        'The goal is a function A → Type 0, so the result of the function is a type, not an element of A.',
        'Use λ to accept an input of type A; the body is then checked against Type 0.',
        'Return the type A from the context; the input can be left unused with _.',
      ],
      palette: ['tt_lam', 'tt_var', 'tt_U'],
    },
    {
      ...base, id: 'dependent_pi', title: 'Build a dependent function type', titleZh: '构造依赖函数类型',
      tag: 'Π types', tagZh: 'Π 类型',
      story: 'The given function returns B x for its own input x. Assemble its whole type.',
      storyZh: '这次要填写一整个函数类型。留意 B 后面的参数：它需要引用 Π 在函数类型内部引入的那个名字。',
      answerBindersRaw: [type('A'), family, { name: 'f', ty: pi('x', v('A'), app(v('B'), v('x'))) }],
      inferTermRaw: v('f'), goalRaw: Uo(0),
      solutionRaw: pi('x', v('A'), app(v('B'), v('x'))), solutionText: 'Π (x : A) → B x',
      hints: [
        'The goal is to reconstruct the type of f, which is a dependent function type over A.',
        'Use the Π block, bind x of type A, and let x be visible in the result-type slot.',
        'In the result-type slot, apply the family B to the bound x to form B x.',
      ],
      palette: ['tt_pi', 'tt_app', 'tt_var'],
    },
  ];
  const catalog = {
    journey: [
      ['L0', 'Who are you', '你是谁'],
      ['L1', 'Return the input', '原样返回'],
      ['L3', 'Use a function', '使用一个函数'],
      ['journey_beta'],
      ['L8', 'One little star', '唯一的一颗星'],
      ['L9', 'Open unit', '拆开单元'],
      ['journey_iota_unit'],
      ['L11', 'From empty, anything', '从空推出一切'],
      ['L12', 'Pair two things', '打包两个东西'],
      ['journey_pair'],
      ['L13', 'Open a package', '拆开一个包裹'],
      ['L15', 'Equality is a type', '相等也是一种类型'],
    ],
    functions: [
      ['L2', 'Keep an outer variable', '外层变量'], ['L4', 'Two layers', '连续应用'],
      ['L5', 'Apply one argument first', '多参数与部分应用'], ['L6', 'Infer the type', '推断类型'],
      ['function_compose'], ['function_curry'], ['journey_eta_fun'],
    ],
    numbers: [['journey_nat'], ['journey_double'], ['journey_delta'], ['journey_induction'], ['journey_ind_nat']],
    dependent: [
      ['L7', 'The type follows the argument', '类型跟着参数变'],
      ['dependent_constant'], ['dependent_pi'], ['L17', 'An identity for every type', '多态恒等函数'],
      ['L14', 'Sigma: snd via ind', '用 ind_sigma 取第二项'], ['L16', 'Universe', '宇宙'],
      ['L20', 'Types are terms', '类型也是项'], ['L19', 'Use an equality', '相等可以拿来用'],
      ['L21', 'BOSS: transitivity', '传递性'],
    ],
    logic: [['logic_keep_first'], ['logic_keep_second'], ['logic_modus_ponens'], ['logic_syllogism'],
      ['logic_and_intro'], ['logic_and_elim_left'], ['logic_and_elim_right'], ['logic_true_intro'],
      ['logic_false_elim'], ['logic_contradiction'], ['logic_contrapositive'],
      ['L22', 'Triple negation', '三重否定'],
      ['R0', 'Your first inference', '你的第一张推导'],
      ['R1', 'Judgments inside a rule', '规则里的判断']],
    identity: [
      ['id_sym', 'Turn a path around', '反向相等'],
      ['id_trans', 'Glue two paths', '拼接相等'],
      ['id_cong', 'Functions carry paths', '函数传递相等'],
      ['id_sym_trans', 'A path there and back', '一去一回'],
      ['prop_contr', 'A point makes a proposition contractible', '命题加点即可缩'],
      ['contr_prop', 'Contractible types are propositions', '可缩类型是命题'],
      ['contr_path', 'Paths in a contractible type (advanced)', '可缩类型的相等（进阶）'],
      ['prop_set', 'Propositions are sets', '命题是集合'],
      ['swap_equiv', 'Swap a product', '交换乘积'],
      ['curry_equiv', 'Curry an argument order', '柯里化等价'],
      ['prod_unit', 'A × 1 is A', '乘积与单元'],
      ['nat_code_prop', 'A code for natural number equality (advanced)', '自然数相等的编码（进阶）'],
      ['nat_set', 'Nat is a set (final challenge)', '自然数是集合（最终挑战）'],
    ],
  };
  const all = [...existing, ...added], byId = new Map(all.map(level => [level.id, level]));
  for (const [series, entries] of Object.entries(catalog)) entries.forEach(([id, title, titleZh], seriesOrder) => {
    const level = byId.get(id);
    Object.assign(level, { series, seriesOrder, returnSeries: series === 'journey' ? null : 'journey' });
    if (title) Object.assign(level, { title, titleZh });
  });

  // The content lane merged summaries into the long guides for every other
  // level, so only the short computation lessons keep a concise story override.
  const concise = {
    journey_beta: ['The left side is fixed. Compute (λx. x) y and put the result on the right.', '左边已经固定。先算 (λx. x) y，再把算出来的结果填到右边。'],
    journey_iota_unit: ['The eliminator meets ★, so it reduces to the base case c.', '消去子（eliminator）遇到 ★，就会化简成基本情况 c。把 c 填到右边。'],
    journey_delta: ['add is transparent. Compute 2 + 2 and fill in the result.', 'add 是透明的，会真的去算。把 2 + 2 的结果填到右边。'],
    journey_eta_fun: ['λx. f x does exactly what f does, so they are definitionally equal. Put f on the right.', 'λx. f x 和 f 做的是同一件事，所以定义相等。右边填 f。'],
  };
  for (const [id, [story, storyZh]] of Object.entries(concise)) {
    const level = byId.get(id); if (level) Object.assign(level, { story, storyZh });
  }
  for (const id of ['L0', 'L1', 'L3', 'journey_beta', 'L7', 'L8', 'journey_iota_unit', 'journey_delta', 'journey_eta_fun']) {
    const level = byId.get(id); if (level) level.answerHoleShadow = true;
  }
  for (const id of ['L0', 'L1', 'L3', 'journey_beta']) { const level = byId.get(id); if (level) level.showTermTypeHints = true; }
  byId.get('L1').recommendedBranch = 'functions';
  byId.get('L3').recommendedBranch = 'functions';
  byId.get('L15').recommendedBranch = 'numbers';
  byId.get('journey_eta_fun').recommendedBranch = 'numbers';
  byId.get('journey_ind_nat').recommendedBranch = 'logic';
  byId.get('L21').recommendedBranch = 'identity';
  byId.get('R1').recommendedBranch = 'dependent';
  Object.assign(byId.get('L13'), {
    story: 'Open the package p : Σ x : A. B x with with_pair and return its first item, of type A.',
    answerBindersRaw: [type('A'), family, { name: 'p', ty: sigma('x', v('A'), app(v('B'), v('x'))) }],
    goalRaw: v('A'), goalText: 'A',
    solutionRaw: apply(ref('with_pair'), v('A'), v('B'), v('p'), lam('a', lam('b', v('a')))),
    solutionText: 'with_pair A B p (λa. λb. a)',
    palette: ['tt_lam', 'tt_var', 'tt_app', 'tt_card'], cardNames: ['with_pair'], newBlocks: [],
    scaffoldPaths: [['A', 'BODY', 'BODY']],
    hints: ['The package p is already in the context.', 'with_pair opens p and gives the branch a : A and b : B a.', 'Return the item whose type is A.'],
  });
  Object.assign(byId.get('L19'), {
    story: 'If x and y are equal, anything in B x can be transported to B y. Use the transport card with p to carry b.',
    solutionRaw: apply(ref('transport'), v('A'), v('B'), v('x'), v('y'), v('p'), v('b')),
    solutionText: 'transport A B x y p b',
    palette: ['tt_app', 'tt_var', 'tt_card'], cardNames: ['transport'], newBlocks: [], scaffoldPaths: [['A']],
    hints: ['transport already contains the equality-elimination machinery.', 'The missing input must have type B x.', 'The context provides exactly that starting material.'],
  });
  Object.assign(byId.get('L0'), { story: 'The left side of the answer slot has a local variable x : A: hover over x to pop out its block, then drag it into the answer slot.', hints: ['The goal ? : A asks for a term of type A.', 'Find x : A to the left of the answer slot; hover over x to pop out a variable block.', 'Drag that variable block into the answer slot and press Check; it binds automatically to the slot\'s x.'] });
  Object.assign(byId.get('L7'), { hints: ['The given term is f a; the empty slot on the right asks for its type.', 'Because f\'s result type mentions the input variable x, substituting a gives a type built from B and a.', 'Fill the type slot with B a using the application block on B and a.'] });
  Object.assign(byId.get('L21'), { hints: ['Goal: Id A x z, with p : Id A x y and q : Id A y z in the context.', 'Eliminate q with ind_eq using its left endpoint y as the base point; choose a motive that keeps x fixed on the left.', 'The base evidence is p : Id A x y; at endpoint z the motive specializes to Id A x z.'] });
  Object.assign(byId.get('prop_set'), { hints: ['The goal is isSet A: for every x y : A, show that the type Id A x y is a proposition.', 'First use H : isProp A with a fixed x to make A contractible; the relevant card adds a point to a proposition.', 'Next transport contractibility to the path space Id A x y, then use that every contractible type is a proposition.'] });
  Object.assign(byId.get('nat_code_prop'), { hints: ['Goal: prove Π m k : ℕ. isProp (code m k); code compares m and k through eqb and selects 1 or 0.', 'Induct on m first; keep the motive as a Π over k so the inner induction still works for any k.', 'In the inner induction on k, equal zero cases compute code to 1 (use isProp_unit) and mismatched zero/successor cases compute to 0 (use isProp_empty).', 'In the suc/suc case code reduces to code m1 j, exactly the inner induction hypothesis.'] });
  Object.assign(byId.get('nat_set'), { hints: ['Goal: isSet ℕ—for any x y and any two paths p, q : Id ℕ x y, prove p = q.', 'Use the encode–decode pair from the previous lesson: encode turns a path into code x y, and decode brings it back.', 'decode_encode says decode (encode p) = p, and code_prop says any two codes in code x y are equal.', 'Chain p = decode (encode p), apply decode to the equality of encodings, and finish with decode (encode q) = q.'] });
  Object.assign(byId.get('swap_equiv'), { hints: ['Goal: (A × B) ≃ (B × A); by the quasi-inverse definition you need a forward map, an inverse, and two homotopies.', 'Both directions can use the same swap function that exchanges the two components.', 'Swapping twice returns the original pair by pair η, so both homotopies are refl.'] }); Object.assign(byId.get('curry_equiv'), { hints: ['Goal: (A × B → C) ≃ (A → B → C); you need a forward map, an inverse, and two homotopies.', 'Curry by taking a, b and passing the pair to h; uncurry by taking a pair and passing its projections to k.', 'Both composites return to the original function by pair η and function η, so both homotopies are refl.'] }); Object.assign(byId.get('prod_unit'), { hints: ['Goal: (A × 1) ≃ A—give a forward map, an inverse, and two homotopies.', 'Use fst for the forward direction and λa. ⟨a, ★⟩ for the inverse; the composite on A computes to a, so that homotopy is refl.', 'For the composite on A × 1, eliminate the pair p into (a, b); then use unit_contr b and cong to prove ⟨a, ★⟩ = ⟨a, b⟩.'] });
  return all;
});
