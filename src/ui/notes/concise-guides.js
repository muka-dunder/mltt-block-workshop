// Short, beginner-first lesson notes for lessons without a detailed guide.
export const CONCISE_GUIDES = {
  journey_beta: {
    'zh-CN': 'β 计算：`(λx. x) y` 把 y 代入函数体，化简为 y。所以右边填 y。',
    en: 'β-computation: `(λx. x) y` substitutes y into the body and reduces to y. Fill in y.',
  },
  journey_iota_unit: {
    'zh-CN': 'ι 计算：`ind_unit ★ C c` 遇到 ★ 就化简为基本情况 c。右边填 c。',
    en: 'ι-computation: `ind_unit ★ C c` meets ★ and reduces to the base case c. Fill in c.',
  },
  journey_delta: {
    'zh-CN': 'δ 计算：add 是透明定义，`add 2 2` 会算成 4。用 suc 一层层搭出 4：右边填 `suc (suc (suc (suc 0)))`。',
    en: 'δ-computation: add is transparent, so `add 2 2` computes to 4. Build 4 with suc: fill in `suc (suc (suc (suc 0)))`.',
  },
  journey_eta_fun: {
    'zh-CN': 'η 规则：`λx. f x` 和 f 对每个输入结果都一样，所以定义相等。右边填 f。',
    en: 'η-rule: `λx. f x` and f agree on every input, so they are definitionally equal. Fill in f.',
  },
  logic_keep_first: {
    'zh-CN': '先拿到 A，再拿到 B，答案仍是 A。用两个 λ 把第一个参数返回。',
    en: 'Take an A, then a B; the answer is still A. Use two λs and return the first.',
  },
  logic_keep_second: {
    'zh-CN': '先拿到 A，再拿到 B，这次答案取 B。用两个 λ 返回第二个参数。',
    en: 'Take an A, then a B; this time the answer is B. Use two λs and return the second.',
  },
  logic_modus_ponens: {
    'zh-CN': '有 A，也有 A → B，就能得到 B。把 A 应用给规则。',
    en: 'Given A and A → B, you get B. Apply the rule to A.',
  },
  logic_syllogism: {
    'zh-CN': 'A → B 和 B → C 接起来，得到 A → C。先过第一条规则，再过第二条。',
    en: 'Chain A → B and B → C to get A → C: apply the first rule, then the second.',
  },
  logic_and_intro: {
    'zh-CN': '有 A 也有 B，就能构造 A × B。用 pair 打包。',
    en: 'Given A and B, build A × B with pair.',
  },
  logic_and_elim_left: {
    'zh-CN': '合取消去：从打包好的 A × B 里取出左边 A，用 fst 投影。',
    en: 'Conjunction elimination: take the left A out of a packaged A × B with fst.',
  },
  logic_and_elim_right: {
    'zh-CN': '合取消去：从打包好的 A × B 里取出右边 B，用 snd 投影。',
    en: 'Conjunction elimination: take the right B out of a packaged A × B with snd.',
  },
  logic_true_intro: {
    'zh-CN': '真（单元类型 1）永远成立：无论输入什么，函数体都返回唯一的 ★。',
    en: 'Truth (unit type 1) always holds: whatever the input, return the only element ★.',
  },
  logic_false_elim: {
    'zh-CN': '假（0）没有证据；一旦有了 e : 0，就能推出任何 A。',
    en: 'False (0) has no proof; from e : 0, conclude any A.',
  },
  logic_contradiction: {
    'zh-CN': 'A 和“非 A”不能同时成立。把 A 交给非 A，就得到空类型。',
    en: 'A and not A cannot both hold. Feed A to not A to obtain Empty.',
  },
  logic_contrapositive: {
    'zh-CN': 'A → B 的逆否是“非 B → 非 A”：假设非 B 和 A，用 A 推出 B，再用非 B 得到矛盾。',
    en: 'The contrapositive of A → B is not B → not A: assume not B and A, derive B, then contradict not B.',
  },
  logic_double_neg: {
    'zh-CN': '从 A 推出“非非 A”：给一个“非 A”，用它作用到 A 上。',
    en: 'From A derive not not A: take a not A and apply it to A.',
  },
  logic_and_curry: {
    'zh-CN': '把吃序对的函数 f 改写成先吃 A 再吃 B：把两个参数打包再交给 f。',
    en: 'Rewrite a function f on pairs into a function of two arguments: pack them and pass to f.',
  },
};

export const CONCISE_ANSWERS = {
  journey_beta: { 'zh-CN': '把 y 填到右边。检查器会把 `(λx. x) y` 化简为 y，两边定义相等。', en: 'Fill y. The checker reduces `(λx. x) y` to y and sees they are definitionally equal.' },
  journey_iota_unit: { 'zh-CN': '把 c 填到右边。`ind_unit ★ C c` 会化简为 c。', en: 'Fill c. `ind_unit ★ C c` reduces to c.' },
  journey_delta: { 'zh-CN': '把 `suc (suc (suc (suc 0)))` 填到右边。积木里没有现成的数字 4，只能用 suc 一层层搭；add 会真的计算 2 + 2。', en: 'Fill `suc (suc (suc (suc 0)))`. There is no ready-made numeral 4, so build it with suc; add really computes 2 + 2.' },
  journey_eta_fun: { 'zh-CN': '把 f 填到右边。`λx. f x` 与 f 定义相等。', en: 'Fill f. `λx. f x` is definitionally equal to f.' },
};

const LOGIC_ANSWERS = {
  logic_keep_first: 'λa. λb. a', logic_keep_second: 'λa. λb. b', logic_modus_ponens: 'λa. λf. f a',
  logic_syllogism: 'λf. λg. λa. g (f a)', logic_and_intro: 'λa. λb. ⟨a, b⟩',
  logic_and_elim_left: 'λp. fst p', logic_and_elim_right: 'λp. snd p', logic_true_intro: 'λa. ★',
  logic_false_elim: 'λe. absurd e', logic_contradiction: 'λa. λna. na a',
  logic_contrapositive: 'λf. λnb. λa. nb (f a)', logic_double_neg: 'λa. λna. na a',
  logic_and_curry: 'λf. λa. λb. f ⟨a, b⟩',
};
for (const [id, solution] of Object.entries(LOGIC_ANSWERS)) {
  CONCISE_ANSWERS[id] = {
    'zh-CN': `参考构造是 ${solution}。先看清目标对应哪条逻辑规则，再用匹配的构造把它拼出来。`,
    en: `The reference construction is ${solution}. Identify which logical rule the goal uses, then build it with the matching constructor.`,
  };
}
