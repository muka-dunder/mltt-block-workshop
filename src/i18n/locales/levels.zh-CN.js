/* Simplified Chinese level text. */
(function (global) {
  'use strict';
  const LEVELS_ZH_CN = {
    R1: {
      title: '横线里面的判断', tag: '前提与判断',
      story: '提交槽内的函数应用横线卡嵌着两张 ⊢ 判断卡。在第一张里填 f，第二张里填 x；横线下面由这两个判断得到 f x : B。',
      hints: ['紫色卡片上半部列条件，⊢ 后的槽填写这个判断中的项。', '第一张判断卡填 f，第二张填 x；两张卡使用相同的已知条件。', '把 Π-elim 放进规则槽，再在下方判断中填入 f x；检查器会验证结论与规则推出的结果一致。']
    },
    R0: {
      title: '第一步推导', tag: '函数应用规则 · Π 消去',
      story: '补全横线上方的两个前提，在横线右侧插入 Π-elim，并在下方构造结论 f x : B。',
      hints: ['第一个前提需要函数，把 f 拖进横线上方的第一个槽。', '第二个前提需要参数，把 x 拖进第二个槽。', '将 Π-elim 拖入规则槽，再用函数应用积木构造 f x，填进下方结论的空槽。']
    },
    L0: {
      title: '你是谁', tag: '变量',
      story: '答案槽里已经有局部变量 x : A，直接把它拖进来。',
      hints: ['答案槽左侧写着 x : A，这就是它的局部变量。', '将鼠标悬停在 x 上会弹出变量积木；把它拖进答案槽。', '变量积木会自动绑定到答案槽的 x，这就是 LBM 的作用域规则。']
    },
    L1: {
      title: '创建变量', tag: 'λ 与作用域',
      story: '局部变量在 λ 中诞生：它的名字只在函数体内可见。',
      hints: ['目标是 A → A：你需要一个接受 A 并返回 A 的函数。', '把 λ 拖进答案槽，将它绑定的变量命名为 x。', '在 λ 的函数体内放一个变量积木：下拉菜单里只有它自己的 x。']
    },
    L2: {
      title: '外层的 x', tag: 'λ 与外层变量',
      story: 'λ 会绑定一个新变量；答案槽中的 x 位于外层，仍然可以使用。',
      hints: ['上下文中已经有 x : A；目标是 B → A。', '先用 λ 引入 y : B。', '函数体必须返回一个 A：使用外层的 x，不要用 y。']
    },
    L3: {
      title: '使用函数', tag: '应用',
      story: '函数等待接受参数：f 接受一个 A，而 x 恰好是 A。',
      hints: ['答案槽里有局部变量 f : A → B 和 x : A。', '把应用积木拖进答案槽：函数放左边，参数放右边。', '将鼠标悬停在 f / x 上获取变量积木，然后构造 f x。']
    },
    L4: {
      title: '两层应用', tag: '连续应用',
      story: 'f 先接受一个 A，再接受一个 B；x 和 y 恰好是这两个参数。',
      hints: ['答案槽里有局部变量 f : A → B → C、x : A 和 y : B。', '先计算 f x：它得到一个类型为 B → C 的函数。', '再传入 y：f x y（应用按左结合）。']
    },
    L5: {
      title: '柯里化', tag: '部分应用',
      story: 'f 接受一个 A 后，剩下的 B → C 本身就是答案；这就是柯里化。',
      hints: ['目标是 B → C；注意 f x 已经具有这个类型。', 'f : A → B → C 接受一个 A，剩下的就是 B → C。', '无需 λ：用应用积木构造 f x 即可。']
    },
    L6: {
      title: '推断应用的类型', tag: '类型推断',
      story: '给定项 f x。推断它的类型并提交类型本身。',
      hints: ['项是 f x。由于 f : A → B 且 x : A，应用结果是 B。', '这里填写的是类型：提交 f x 的结果类型 B。', 'B 是答案槽中的局部变量。将鼠标悬停在 B 上，把变量积木拖进类型空槽。']
    },
    L7: {
      title: '推断 Pi 应用的类型', tag: '依赖函数应用',
      story: '现在 f 是依赖函数。将它应用于 a 并推断结果类型：值域会随参数变化。',
      hints: ['f : (x : A) → B x。将 f 应用于 a 得到类型 B a，这是随参数变化的类型。', '这里填写的是类型：用应用积木构造 B a。', '从局部变量中拖出 B 和 a；B 是类型族，a 是参数。']
    },
    L8: {
      title: '单元类型：引入', tag: '1（单元类型）',
      story: '单元类型 1 恰好有一个规范元素：★。',
      hints: ['目标是单元类型 1。', '它的引入规则给出 ★ : 1。', '把 ★ 拖进答案槽。']
    },
    L9: {
      title: '单元类型：消去', tag: '1-消去',
      story: '使用类型族 C 消去一个单元类型的值。由 c : C ★ 可得项 ind_unit u C c 的类型为 C u。',
      hints: ['C : 1 → Type 是一个类型族，u : 1，且 c : C ★。', '使用消去规则：ind_unit u C c。', '它返回 C u，即把类型族应用于这个单元值。']
    },
    L10: {
      title: '单元类型：计算', tag: '1-计算',
      story: '当输入为 ★ 时，ind_unit 计算为基本情况：ind_unit ★ C c ≡ c。',
      hints: ['目标是 C ★。c 已经具有这个类型，但本关要求使用计算规则。', '构造 ind_unit ★ C c：当 u = ★ 时，消去子会化简为基本情况 c。', '用普通应用积木依次给 ind_unit 传入 ★、类型族 C 和基本情况 c。']
    },
    L11: {
      title: '空类型：消去', tag: '0-消去',
      story: '空类型 0 没有元素。从 e : 0 可以推出任何结论。',
      hints: ['0 是空类型：它没有引入规则。', '消去规则：由 e : 0 可构造任意类型 A 的项 absurd e。', '拖出 absurd，把 e 放进去。']
    },
    L12: {
      title: '积类型：引入', tag: 'x（积类型）',
      story: '积类型 A x B 将一个 A 和一个 B 配成一对。',
      hints: ['目标是积类型 A x B（非依赖的 Sigma 类型）。', '引入规则：把一个 A 和一个 B 配成一对。', '拖出配对积木，然后把 a 和 b 放进两个槽中。']
    },
    L13: {
      title: 'Sigma：用归纳定义 fst', tag: 'Sigma 消去',
      story: '使用 ind_sigma 为依赖对定义 fst。',
      hints: ['用 λ 引入 p。目标变为 A。', '用 ind_sigma 消去 p；动机恒为 A。', '在归纳步骤中绑定 a : A 和 b : B a，然后返回 a。']
    },
    L14: {
      title: 'Sigma：用归纳定义 snd', tag: 'Sigma 消去',
      story: '对积形式的 Sigma 类型使用 ind_sigma 定义 snd。',
      hints: ['用 λ 引入 p。目标变为 B。', '用 ind_sigma 消去 p；动机恒为 B。', '在归纳步骤中绑定 a : A 和 b : B，然后返回 b。']
    },
    L15: {
      title: '同一类型：引入', tag: 'Id',
      story: 'refl 证明定义相等，因此它是 Id A a a 的一个项。',
      hints: ['Id A a a 是证明 a 等于 a 的类型。', '它的引入规则是 refl。', '把 refl 拖进答案槽。']
    },
    L16: {
      title: '宇宙', tag: 'Type 0 : Type 1',
      story: '类型也是项：Type 0 属于 Type 1。',
      hints: ['目标是宇宙 Type 1。', '宇宙积木默认的层级是 0。', '检查 Type 0 : Type 1。']
    },
    L17: {
      title: '多态恒等函数', tag: 'Pi 类型与作用域',
      story: 'Pi 类型可以绑定一个类型，并在值域中引用它。这里要构造多态恒等函数。',
      hints: ['目标是 Pi 类型：Π (A : Type) → A → A。它的值域 A → A 依赖于绑定的类型 A。', '用 λ 引入 A。剩余目标是 A → A；再用一个 λ 引入 x : A。', '返回 x。外层 Pi 是依赖的，因为值域引用了 A；内层箭头是非依赖的 Pi。']
    },
    L18: {
      title: '算出来', tag: '定义相等',
      story: 'add 是透明定义。检查器会实际计算它，因此 2 + 2 和 4 定义相等。',
      hints: ['目标两边已经写好；你需要让检查器确认它们相等。', 'add 是透明的，所以检查器会计算它：add 2 2 化简为 4。', '因此 refl 就够了：它证明定义相等，无需归纳。']
    },
    L19: {
      title: '传输', tag: '传输',
      story: '如果 x 和 y 相等，就可以将 B x 中的任何项传输到 B y。这是 J 最实用的用途。',
      hints: ['以 x 为基点，对 p 进行消去。', '动机是 λw q. B w。', 'd 就是 b：它已经属于 B x。']
    },
    L20: {
      title: '类型也是项', tag: '宇宙',
      story: '在 MLTT 中，类型本身也是项，类型之间也可以相等。Type 0 属于 Type 1。',
      hints: ['对任意类型 A，A 自然等于 A。', '直接使用 refl。', '注意 Id 的第一个参数是 Type 0 本身。']
    },
    L21: {
      title: 'BOSS：传递性', tag: '两次消去',
      story: '最终挑战：给定 x = y 和 y = z，证明 x = z。基点和动机都要选对。',
      hints: ['这次对 q 进行消去：q 连接 y 和 z。', '选择 y 作为基点，动机就是 λw r. Id A x w。', 'd 就是 p，它的类型恰好是 Id A x y。']
    },
    L22: {
      title: '三重否定', tag: '直觉主义与经典逻辑',
      story: '¬P 即 P → 0。三重否定消去在直觉主义逻辑中成立；真正无法证明的是双重否定消去 not not P → P。',
      hints: ['先将 not P 展开为 P → 0；目标变成 ((P→0)→0)→0 蕴含 P→0。', '引入两个 λ：λh. λp.；现在需要构造 0。', 'h 需要一个 (P→0)→0，也就是“给我一个 P→0，我就给你 0”：写出 λk. k p。']
    },
    journey_ind_nat: {
      title: '用原始归纳规则', tag: '归纳',
      story: '用原始的自然数消去子证明 add n 0 = n。动机必须提到 k：归纳走到哪个数 k，就证哪个数的等式 add k 0 = k。',
      hints: ['ind_{ℕ} 沿着 n 走一遍，需要四样东西：自然数 n、动机、起点和接力步。', '动机 λk. Id ℕ (add k 0) k 必须提到 k；不依赖 k 的动机无法在 suc k 处把目标变成 ih 能用的形状。', '起点：add 0 0 会算成 0，所以 refl 就能证明 Id ℕ 0 0。', '接力 λk. λih.：add (suc k) 0 会算成 suc (add k 0)，把 ih 交给 suc_cong，就得到 Id ℕ (suc (add k 0)) (suc k)。']
    },
    id_sym: {
      title: '反向相等', tag: '相等 · J',
      story: '已知 p : x = y，要把它反过来得到 y = x。用 J 消去 p，动机要提到终点。',
      hints: ['目标是从 y 回到 x 的路径，而 p 是唯一可用的路径。', '在基点 x 处用 J 消去 p。', '动机 λw q. Id A w x 提到的是终点 w，而不是固定的 x。', '当 w = x、q = refl 时，refl 证明 x = x；到终点就得到 y = x。']
    },
    id_trans: {
      title: '拼接相等', tag: '相等 · J',
      story: '两条路径在中间点 y 相接。消去 q，并把 p 当作起点情形的证明。',
      hints: ['在基点 y 处用 J 消去第二条路径 q。', '动机 λw r. Id A x w 把左端保持在 x。', '起点情形的证明正好是 p : Id A x y。', '当 w = z 时，结果就是 Id A x z。']
    },
    id_cong: {
      title: '函数传递相等', tag: '相等 · J',
      story: '函数把路径 x = y 送到路径 f x = f y。消去 p，并在 f x 处使用 refl。',
      hints: ['在基点 x 处用 J 消去 p。', '动机 λw q. Id B (f x) (f w) 让终点经过 f 变化。', '起点情形 f x = f x 由 refl 证明。', '当 w = y 时，目标正好是 f x = f y。']
    },
    id_sym_trans: {
      title: '一去一回', tag: '相等 · J',
      story: '从 a 走到 x 再立刻走回来。消去 u；在起点情形，两边都会计算成 refl。',
      hints: ['回路 trans (sym u) u 应该是自反的。', '在基点 a 处用 J 消去 u。', '动机 λw q. Id (w = w) (trans (sym q) q) refl 会随 w 改变。', '在起点情形，trans refl refl 会计算成 refl，所以 refl 直接由定义相等证明它。']
    },
    contr_prop: {
      title: '可缩类型是命题', tag: '可缩 → 命题',
      story: '把可缩类型拆成中心 a 和收缩 s，再消去 s x 来比较 x 与 y。',
      hints: ['c : isContr A 是一个序对：中心 a 和收缩 s : Π x. a = x。', '对 x y : A，在基点 a 处用 J 消去 s x。', '动机 λw q. Id A w y 把终点放在左边。', '起点情形的证明是 s y : a = y；当 w = x 时结果就是 x = y。']
    },
    prop_contr: {
      title: '命题加点即可缩', tag: '命题加点',
      story: '命题至多有一个点。给它一个点 a，再用 H a x 作为收缩。',
      hints: ['收缩的中心就是已知的 a。', '对任意 x，H a x 是一条 a = x 的路径。', '把中心和收缩打包成序对；不需要任何消去子。']
    },
    contr_path: {
      title: '可缩类型的相等', tag: '可缩的相等类型',
      story: '在可缩类型中，先从 x 走到中心，再走到 y。收缩消去 q，并在起点情形使用 sym_trans。',
      hints: ['把 c 拆成 <a, s>，其中 s : Π x. a = x。', 'x = y 的中心是 trans (sym (s x)) (s y)。', '在基点 x 处用 J 消去 q。', '动机必须在每个终点 z 处重新计算中心。', '在起点情形，中心化简为 trans (sym (s x)) (s x)，也就是 sym_trans (s x)。']
    },
    prop_set: {
      title: '命题是集合', tag: '命题 → 集合',
      story: '展开 isSet：由 H 和 x 得到可缩的 A，再取其可缩的相等类型，最后用“可缩即命题”。',
      hints: ['展开 isSet：对 x y : A，证明 x = y 是命题。', 'H : isProp A 与 x : A 通过 isContr_of_isProp 让 A 可缩。', 'isContr_path 把可缩性带到相等类型上。', '最后用 isProp_of_isContr：可缩类型是命题。']
    },
    prod_unit: {
      title: '乘积与单元', tag: '等价 · A × 1',
      story: '等价由一个函数、一个逆和两个逐点同伦组成。用 fst 与 λa. <a, ★>，再消去序对。',
      hints: ['取 f := fst，g := λa. <a, ★>。', 'f (g a) 会计算成 a，所以这一侧的同伦是 refl。', '要证 g (f p) = p，用 ind_sigma 消去 p，于是 p = <a, b>。', '把 cong (λu. <a, u>) 用在 unit_contr b 上，就得到 <a, ★> = <a, b>。']
    },
    swap_equiv: {
      title: '交换乘积', tag: '等价 · 交换',
      story: '交换在定义上就是自己的逆。序对 η 让两个复合都等于恒等，所以两个同伦都是 refl。',
      hints: ['定义 swap p := <snd p, fst p>。', '交换在定义上就是自己的逆。', 'swap (swap p) 是 <fst p, snd p>，由序对 η 等于 p。', '因此两个同伦都是 refl。']
    },
    curry_equiv: {
      title: '柯里化等价', tag: '等价 · 柯里化',
      story: '柯里化与反柯里化在 β 和 η 下互逆。两个复合都化简为恒等，所以两个同伦都是 refl。',
      hints: ['f h := λa b. h <a, b>；g k := λp. k (fst p) (snd p)。', 'g (f h) 是 λp. h <fst p, snd p>，由序对 η 与函数 η 等于 h。', 'f (g k) 是 λa b. k a b，由 β 与函数 η 等于 k。', '完全不需要归纳：两个同伦都是 refl。']
    },
    nat_code_prop: {
      title: '自然数相等的编码', tag: '自然数 · 编码族',
      story: 'code 是一个 Bool 测试，而不是递归类型族。先对 m、再对 k 做归纳，证明 Π m k. isProp (code m k)。',
      hints: ['code m k 就是若 eqb m k 则 1 否则 0，并在 Type 0 处标注。', '先对 m 归纳；动机是 Π k. isProp (code m k)，这样内层归纳仍能看到 k。', 'm = 0、k = 0 时 code 计算成 1，用 isProp_unit。', 'm = 0、k = suc j 以及对偶情形都计算成 0，用 isProp_empty。', 'suc/suc 会化简为 code m1 j，用内层归纳假设。']
    },
    nat_set: {
      title: '自然数是集合', tag: '自然数 · 集合性',
      story: '先把路径编码进 code 族，再解码回来。code_prop 说明两个编码相等，于是 p 与 q 相等。',
      hints: ['encode 把 m = k 送到 code m k；decode 把 code m k 送回 m = k。', 'decode_encode 说明 decode (encode p) = p。', 'code_prop 说明 code m k 中任意两个元素都相等。', '用 sym、cong 和 trans 串起 p = decode (encode p) = decode (encode q) = q。']
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = LEVELS_ZH_CN;
  global.LEVELS_ZH_CN = LEVELS_ZH_CN;
})(typeof globalThis !== 'undefined' ? globalThis : this);
