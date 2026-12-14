/* Simplified Chinese level text. */
(function (global) {
  'use strict';
  const LEVELS_ZH_CN = {
    R1: {
      title: '规则里的判断', tag: '前提与判断',
      story: '提交槽内的函数应用横线卡嵌着两张 ⊢ 判断卡。在第一张里填 f，第二张里填 x；横线下面由这两个判断得到 f x : B。',
      hints: ['紫色卡片上半部列条件，⊢ 后的槽填写这个判断中的项。', '第一张判断卡填 f，第二张填 x；两张卡使用相同的已知条件。', '把 Π-elim 放进规则槽，再在下方判断中填入 f x；检查器会验证结论与规则推出的结果一致。']
    },
    R0: {
      title: '你的第一张推导', tag: '函数应用规则 · Π 消去',
      story: '补全横线上方的两个前提，在横线右侧插入 Π-elim，并在下方构造结论 f x : B。',
      hints: ['第一个前提需要函数，把 f 拖进横线上方的第一个槽。', '第二个前提需要参数，把 x 拖进第二个槽。', '将 Π-elim 拖入规则槽，再用函数应用积木构造 f x，填进下方结论的空槽。']
    },
    L0: {
      title: '你是谁', tag: '变量',
      story: '答案槽左边有局部变量 x : A：悬停 x 弹出变量积木，再把它拖进答案槽。',
      hints: ['目标 ? : A 要一个类型为 A 的项。', '在答案槽左边找到 x : A；把鼠标悬停在 x 上会弹出变量积木。', '把变量积木拖进答案槽并点“检查”；它会自动绑定到答案槽的 x。']
    },
    L1: {
      title: '原样返回', tag: 'λ 与作用域',
      story: '局部变量在 λ 中诞生：它的名字只在函数体内可见。',
      hints: ['目标是 A → A：你需要一个接受 A 并返回 A 的函数。', '把 λ 拖进答案槽，将它绑定的变量命名为 x。', '在 λ 的函数体内放一个变量积木：下拉菜单里只有它自己的 x。']
    },
    L2: {
      title: '外层变量', tag: 'λ 与外层变量',
      story: 'λ 会绑定一个新变量；答案槽中的 x 位于外层，仍然可以使用。',
      hints: ['上下文中已经有 x : A；目标是 B → A。', '先用 λ 引入 y : B。', '函数体必须返回一个 A：使用外层的 x，不要用 y。']
    },
    L3: {
      title: '使用一个函数', tag: '应用',
      story: '函数等待接受参数：f 接受一个 A，而 x 恰好是 A。',
      hints: ['答案槽里有局部变量 f : A → B 和 x : A。', '把应用积木拖进答案槽：函数放左边，参数放右边。', '将鼠标悬停在 f / x 上获取变量积木，然后构造 f x。']
    },
    L4: {
      title: '连续应用', tag: '连续应用',
      story: 'f 先接受一个 A，再接受一个 B；x 和 y 恰好是这两个参数。',
      hints: ['答案槽里有局部变量 f : A → B → C、x : A 和 y : B。', '先计算 f x：它得到一个类型为 B → C 的函数。', '再传入 y：f x y（应用按左结合）。']
    },
    L5: {
      title: '多参数与部分应用', tag: '部分应用',
      story: 'f 接受一个 A 后，剩下的 B → C 本身就是答案；这就是柯里化。',
      hints: ['目标是 B → C；注意 f x 已经具有这个类型。', 'f : A → B → C 接受一个 A，剩下的就是 B → C。', '无需 λ：用应用积木构造 f x 即可。']
    },
    L6: {
      title: '推断类型', tag: '类型推断',
      story: '给定项 f x。推断它的类型并提交类型本身。',
      hints: ['项是 f x。由于 f : A → B 且 x : A，应用结果是 B。', '这里填写的是类型：提交 f x 的结果类型 B。', 'B 是答案槽中的局部变量。将鼠标悬停在 B 上，把变量积木拖进类型空槽。']
    },
    L7: {
      title: '类型跟着参数变', tag: '依赖函数应用',
      story: '现在 f 是依赖函数。将它应用于 a 并推断结果类型：值域会随参数变化。',
      hints: ['给定项是 f a；冒号右边的空槽要你填写它的类型。', 'f 的结果类型提到了输入变量 x，代入 a 后得到由 B 和 a 组成的类型。', '用应用积木把 B 和 a 组合成 B a，填进类型槽。']
    },
    L8: {
      title: '唯一的一颗星', tag: '1（单元类型）',
      story: '单元类型 1 恰好有一个规范元素：★。',
      hints: ['目标是单元类型 1。', '它的引入规则给出 ★ : 1。', '把 ★ 拖进答案槽。']
    },
    L9: {
      title: '拆开单元', tag: '1-消去',
      story: '使用类型族 C 消去一个单元类型的值。由 c : C ★ 可得项 ind_unit u C c 的类型为 C u。',
      hints: ['C : 1 → Type 是一个类型族，u : 1，且 c : C ★。', '使用消去规则：ind_unit u C c。', '它返回 C u，即把类型族应用于这个单元值。']
    },
    L10: {
      title: '单元类型：计算', tag: '1-计算',
      story: '当输入为 ★ 时，ind_unit 计算为基本情况：ind_unit ★ C c ≡ c。',
      hints: ['目标是 C ★。c 已经具有这个类型，但本关要求使用计算规则。', '构造 ind_unit ★ C c：当 u = ★ 时，消去子（eliminator）会化简为基本情况 c。', '用普通应用积木依次给 ind_unit 传入 ★、类型族 C 和基本情况 c。']
    },
    L11: {
      title: '从空推出一切', tag: '0-消去',
      story: '空类型 0 没有元素。从 e : 0 可以推出任何结论。',
      hints: ['0 是空类型：它没有引入规则。', '消去规则：由 e : 0 可构造任意类型 A 的项 absurd e。', '拖出 absurd，把 e 放进去。']
    },
    L12: {
      title: '打包两个东西', tag: 'x（积类型）',
      story: '积类型 A x B 将一个 A 和一个 B 配成一对。',
      hints: ['目标是积类型 A x B（非依赖的 Sigma 类型）。', '引入规则：把一个 A 和一个 B 配成一对。', '拖出配对积木，然后把 a 和 b 放进两个槽中。']
    },
    L13: {
      title: '拆开一个包裹', tag: 'Sigma 消去',
      story: '用 with_pair 拆开包裹 p : Σ x : A. B x，再从分支 λa. λb. ? 里返回类型为 A 的第一项 a。',
      hints: ['包裹 p 已经在上下文里。', 'with_pair 打开 p，给分支提供 a : A 和 b : B a。', '返回类型为 A 的那一项。']
    },
    L14: {
      title: '用 ind_sigma 取第二项', tag: 'Sigma 消去',
      story: '对积形式的 Sigma 类型使用 ind_sigma 定义 snd。',
      hints: ['用 λ 引入 p。目标变为 B。', '用 ind_sigma 消去 p；动机恒为 B。', '在归纳步骤中绑定 a : A 和 b : B，然后返回 b。']
    },
    L15: {
      title: '相等类型：引入', tag: 'Id',
      story: '相等类型 Id A a a 表示“a 等于 a”这一命题；refl 证明定义相等，是它的一个项。',
      hints: ['相等类型 Id A a a 是证明 a 等于 a 的类型。', '它的引入规则是 refl。', '把 refl 拖进答案槽。']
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
      title: '相等可以拿来用', tag: '传输',
      story: '如果 x 和 y 相等，B x 中的项就能沿着相等证据搬到 B y。用 transport 卡片搬运 b。',
      hints: ['transport 卡片已经封装好等式消去机制。', '缺少的输入槽需要一个类型为 B x 的项。', '上下文正好提供了这份起点材料。']
    },
    L20: {
      title: '类型也是项', tag: '宇宙',
      story: '在 MLTT 中，类型本身也是项，类型之间也可以相等。Type 0 属于 Type 1。',
      hints: ['对任意类型 A，A 自然等于 A。', '直接使用 refl。', '注意 Id 的第一个参数是 Type 0 本身。']
    },
    L21: {
      title: '传递性', tag: '两次消去',
      story: '最终挑战：给定 x = y 和 y = z，证明 x = z。基点和动机都要选对。',
      hints: ['目标是 Id A x z，上下文里有 p : Id A x y 和 q : Id A y z。', '对 q 做 ind_eq 消去，以左端 y 为基点；动机把 x 固定在等式左端。', '起点证据用 p : Id A x y；走到终点 z 时，动机正好实例化为 Id A x z。']
    },
    L22: {
      title: '三重否定', tag: '直觉主义与经典逻辑',
      story: '¬P 即 P → 0。三重否定消去在直觉主义逻辑中成立；真正无法证明的是双重否定消去 not not P → P。',
      hints: ['先将 not P 展开为 P → 0；目标变成 ((P→0)→0)→0 蕴含 P→0。', '引入两个 λ：λh. λp.；现在需要构造 0。', 'h 需要一个 (P→0)→0，也就是“给我一个 P→0，我就给你 0”：写出 λk. k p。']
    },
    journey_ind_nat: {
      title: '用原始归纳规则', tag: '归纳',
      story: '用原始的自然数消去子证明 add n 0 = n。动机必须提到 k：归纳走到哪个数 k，就证哪个数的等式 add k 0 = k。',
      hints: ['目标是 Id ℕ (add n 0) n；ind_{ℕ} 沿 n 走一遍，需要动机、起点和接力步。', '动机必须提到归纳变量 k，这样走到 suc k 时目标才变成 suc k 的等式；写死 n 的动机接不上。', '起点：add 0 0 计算成 0，所以 refl 证明 Id ℕ 0 0。', '接力：在 suc k 处 add (suc k) 0 计算成 suc (add k 0)；把 ih 交给 suc_cong，得到同取后继的等式。']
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
      hints: ['目标是构造 isContr A = Σ c : A. Π x : A. Id A c x，上下文有 H : isProp A 和 a : A。', '取 a 作中心；对任意 x，H a x : Id A a x 就是收缩。', '用配对积木把中心和收缩打包；不需要消去子。']
    },
    contr_path: {
      title: '可缩类型的相等（进阶）', tag: '可缩的相等类型',
      story: '在可缩类型中，先从 x 走到中心，再走到 y。收缩消去 q，并在起点情形使用 sym_trans。',
      hints: ['把 c 拆成 <a, s>，其中 s : Π x. a = x。', 'x = y 的中心是 trans (sym (s x)) (s y)。', '在基点 x 处用 J 消去 q。', '动机必须在每个终点 z 处重新计算中心。', '在起点情形，中心化简为 trans (sym (s x)) (s x)，也就是 sym_trans (s x)。']
    },
    prop_set: {
      title: '命题是集合', tag: '命题 → 集合',
      story: '展开 isSet：由 H 和 x 得到可缩的 A，再取其可缩的相等类型，最后用“可缩即命题”。',
      hints: ['目标是 isSet A：对任意 x、y : A，证明类型 Id A x y 是命题。', '先用 H : isProp A 和固定的 x 让 A 可缩；找那张“命题加点即可缩”的卡片。', '再把可缩性带到路径空间 Id A x y，最后用“可缩类型是命题”收尾。']
    },
    prod_unit: {
      title: '乘积与单元', tag: '等价 · A × 1',
      story: '等价由一个函数、一个逆和两个逐点同伦组成。用 fst 与 λa. <a, ★>，再消去序对。',
      hints: ['目标是等价 (A × 1) ≃ A：给出正向函数、逆和两条同伦。', '正向用 fst，逆向用 λa. ⟨a, ★⟩；在 A 上的复合计算成 a，同伦填 refl。', '在 A × 1 上的复合要把序对 p 拆成 (a, b)；用 unit_contr b 和 cong 证明 ⟨a, ★⟩ = ⟨a, b⟩。']
    },
    swap_equiv: {
      title: '交换乘积', tag: '等价 · 交换',
      story: '交换在定义上就是自己的逆。序对 η 让两个复合都等于恒等，所以两个同伦都是 refl。',
      hints: ['目标是等价 (A × B) ≃ (B × A)；按准逆定义需要正向函数、逆和两条同伦。', '两个方向都可以用交换两个分量的 swap 函数。', '交换两次由配对 η 定义地回到原配对，所以两条同伦都是 refl。']
    },
    curry_equiv: {
      title: '柯里化等价', tag: '等价 · 柯里化',
      story: '柯里化与反柯里化在 β 和 η 下互逆。两个复合都化简为恒等，所以两个同伦都是 refl。',
      hints: ['目标是等价 (A × B → C) ≃ (A → B → C)；需要正向函数、逆和两条同伦。', '柯里化取 a、b 后把序对交给 h；反柯里化取序对后把两个投影交给 k。', '两个复合由配对 η 和函数 η 回到原函数，所以两条同伦都是 refl。']
    },
    nat_code_prop: {
      title: '自然数相等的编码（进阶）', tag: '自然数 · 编码族',
      story: 'code 是一个 Bool 测试，而不是递归类型族。先对 m、再对 k 做归纳，证明 Π m k. isProp (code m k)。',
      hints: ['目标是证明 Π m k : ℕ. isProp (code m k)；code 用 eqb 比较 m 和 k，并在 1 与 0 之间选择。', '外层先对 m 归纳；动机要保留对 k 的 Π，这样内层归纳对任意 k 都仍然可用。', '内层对 k 归纳：相等的零情形 code 算成 1，用 isProp_unit；不匹配的零/后继情形算成 0，用 isProp_empty。', 'suc/suc 情形 code 化简为 code m1 j，正好交给内层归纳假设。']
    },
    nat_set: {
      title: '自然数是集合（最终挑战）', tag: '自然数 · 集合性',
      story: '先把路径编码进 code 族，再解码回来。code_prop 说明两个编码相等，于是 p 与 q 相等。',
      hints: ['目标是 isSet ℕ：对任意 x、y 和任意两条路径 p、q : Id ℕ x y，证明 p = q。', '使用上一课的 encode–decode 对：encode 把路径送进 code x y，decode 再把它送回来。', 'decode_encode 说明 decode (encode p) = p；code_prop 说明 code x y 中任意两个编码相等。', '用等式串起来：p = decode (encode p)，再对两个编码应用 decode，最后接回 decode (encode q) = q。']
    },
    journey_beta: {
      title: '第一次计算', tag: 'β 计算',
      story: '左边已经固定。先算 (λx. x) y，再把算出来的结果填到右边。',
      hints: ['恒等函数 (λx. x) 会把收到的参数原样交回去。', '右边填 y；检查器会把 (λx. x) y 化简成 y。']
    },
    journey_iota_unit: {
      title: '单元类型的计算', tag: 'ι 计算',
      story: '消去子（eliminator）遇到 ★，就会化简成基本情况 c。把 c 填到右边。',
      hints: ['消去子遇到 ★ 时会直接化简成基本情况，不再看类型族。', '右边填 c；ind_unit ★ C c 会计算成 c。']
    },
    journey_delta: {
      title: '用 add 算一算', tag: 'δ 计算',
      story: 'add 是透明的，会真的去算。把 2 + 2 的结果填到右边。',
      hints: ['add 是透明定义，检查器会真的把 2 + 2 算出来，而不是停在 add 2 2。', '需要由 suc 和 0 搭出数字：在 0 外套四层 suc 就得到 4。']
    },
    journey_eta_fun: {
      title: '函数的 η 规则', tag: 'η 规则',
      story: 'λx. f x 和 f 做的是同一件事，所以定义相等。右边填 f。',
      hints: ['λx. f x 只是把参数交给 f，所以它的行为和 f 完全一样。', '右边填 f；根据 η 规则，λx. f x 与 f 定义相等。']
    },
    logic_keep_first: {
      title: '留下第一个', tag: '蕴含',
      story: '先给你一个 A，再给你一个 B，A 还在。用两个 λ 把它交回去。',
      hints: ['目标 A → B → A 要留下第一个输入，而不是第二个。', '用两个 λ 依次收下 A 和 B，然后返回第一个变量。']
    },
    logic_keep_second: {
      title: '留下第二个', tag: '蕴含',
      story: '先给你一个 A，再给你一个 B，这次答案取后面的 B。',
      hints: ['目标 A → B → B 要留下第二个输入，而不是第一个。', '用两个 λ 依次收下 A 和 B，然后返回第二个变量。']
    },
    logic_modus_ponens: {
      title: '使用蕴含', tag: '肯定前件',
      story: '如果 A 成立，且 A 能推出 B，那么 B 成立。把 A 喂给规则。',
      hints: ['目标要把一个 A 和一条规则 A → B 变成一个 B。', '用两个 λ 把 a : A 和 f : A → B 引入作用域。', '用应用积木把 a 交给 f，就得到 B。']
    },
    logic_syllogism: {
      title: '串起两条规则', tag: '复合',
      story: 'A 推出 B，B 推出 C，所以 A 推出 C。把两台机器接起来。',
      hints: ['目标要把 A → B 和 B → C 串起来，让一个 A 最终变成 C。', '用三个 λ 把 f : A → B、g : B → C 和 a : A 引入作用域。', '先把 a 交给 f，再把得到的那个结果交给 g。']
    },
    logic_and_intro: {
      title: '打包两个条件', tag: '合取引入',
      story: '有 A 也有 B，就把它们打包成 A × B。',
      hints: ['要构造序对 A × B，手里需要同时有一个 A 和一个 B。', '用两个 λ 收下 a : A 和 b : B，再用配对积木把它们打包。']
    },
    logic_and_elim_left: {
      title: '取出左边', tag: '合取消去',
      story: '从打包好的 A × B 里取出 A。',
      hints: ['已知一个打包好的 A × B，目标是取出左边的 A。', '用 λ 把 p : A × B 引入作用域。', '对 p 使用 fst，投影出左边那一项。']
    },
    logic_and_elim_right: {
      title: '取出右边', tag: '合取消去',
      story: '从打包好的 A × B 里取出 B。',
      hints: ['已知一个打包好的 A × B，目标是取出右边的 B。', '用 λ 把 p : A × B 引入作用域。', '对 p 使用 snd，投影出右边那一项。']
    },
    logic_true_intro: {
      title: '真很容易', tag: '真',
      story: '无论手里有什么，都能推出真（单元类型）。',
      hints: ['真是单元类型 1，它唯一的规范证明就是 ★。', '用 λ 收下任意一个 A，然后在函数体里返回 ★。']
    },
    logic_false_elim: {
      title: '从假推出一切', tag: '爆炸原理',
      story: '如果你拿到了假（空类型）的证明，就能推出任何结论。',
      hints: ['假是空类型 0：一旦拿到它的证明，就能推出任意 A。', '用 λ 把 e : 0 引入作用域。', '对 e 使用 absurd，就能得到目标类型 A 的项。']
    },
    logic_contradiction: {
      title: '不能自相矛盾', tag: '否定',
      story: 'A 和“非 A”不能同时成立。用 A 去撞非 A。',
      hints: ['同时拥有 A 和“非 A”应该会推出空类型 0。', '用 λ 把 a : A 和 na : A → 0 引入作用域。', '把 a 交给 na，就得到 0。']
    },
    logic_contrapositive: {
      title: '逆否命题', tag: '否定',
      story: 'A 推出 B，那么非 B 推出非 A。',
      hints: ['如果 A 推出 B，那么“非 B”应该推出“非 A”，也就是推出 0。', '用 λ 把 f : A → B、nb : B → 0 和 a : A 引入作用域。', '先把 a 交给 f 得到 B，再把这个 B 交给 nb 得到 0。']
    },
    journey_pair: {
      title: '第二格看第一格', tag: '依赖序对',
      story: '第一格装什么，决定第二格应该装哪种东西。把已经配好的 a 和 b 装进同一个序对吧！',
      hints: ['目标是依赖序对类型 Σ x : A. B x，上下文提供了 a 和 b。', '第一格类型是 A；选 a，第二格的类型就变成 B a。', 'b : B a 符合第二格；用配对积木把两者打包。']
    },
    journey_nat: {
      title: '从零开始', tag: '自然数',
      story: '自然数从 0 开始；suc 表示再往前走一步。题目已经放好了 suc，给它一个自然数作为起点吧。',
      hints: ['目标是自然数 ℕ，而且外层已经放好了 suc，正等着填它的输入。', 'suc 接收一个自然数并产出它的后继，所以输入也必须具有类型 ℕ。', '把 ℕ 的起点 0 放进 suc，就搭出最简的一步。']
    },
    journey_double: {
      title: '重复工作', tag: '递归',
      story: '把数字翻倍：0 的两倍还是 0，输入每增加一步，结果就增加两步。补上递归步骤，让机器工作起来吧！',
      hints: ['目标是在 repeat_nat 里补上递归步骤，让机器把输入翻倍。', 'repeat_nat n 从 0 起步，每遇到一个后继就套用步骤 λk. λih，其中 ih 是 k 的两倍。', '下一阶的两倍比 ih 多 2，所以在 ih 外面套两层 suc。']
    },
    journey_induction: {
      title: '第一次归纳', tag: '归纳证明',
      story: '起点已经站稳，这关专心练习归纳的接力一步：用 ih，把 k + 0 = k 推进到下一阶。完整归纳证明可以在 add_zero 定理的详情里查看。',
      hints: ['目标是归纳接力步 add (suc k) 0 = suc k；k 和 ih 已在作用域里。', 'add (suc k) 0 计算成 suc (add k 0)，所以需要一个把等式两边同取后继的引理。', '把 (add k 0)、k 和 ih 交给 suc_cong 卡片，完成这一步。']
    },
    function_compose: {
      title: '函数复合', tag: '函数复合',
      story: 'f 把 A 变成 B，g 再把 B 变成 C。把两台机器接起来，做成一台 A → C 的新机器吧！',
      hints: ['目标是构造 A → C 的函数：先用 f : A → B，再用 g : B → C。', '用 λ 收下 x : A，再把 x 交给 f 得到一个 B。', '把结果 f x 交给 g，整个函数体的类型就是 C。']
    },
    function_curry: {
      title: '柯里化', tag: '柯里化',
      story: 'h 习惯一次收到一整个序对。现在把它包装一下，让调用者可以先交 A，再交 B，最后得到 C。',
      hints: ['目标 A → B → C 一次只接收一个参数，而 h 要的是一个完整的序对 A × B。', '用两个 λ 依次收下 a : A 和 b : B。', '把 a 和 b 打包成 ⟨a, b⟩，再交给 h，就得到 C。']
    },
    dependent_constant: {
      title: '常量类型族', tag: '类型族',
      story: '函数也可以返回一个类型。无论交进来哪个 A 类型的对象，都返回类型 A 本身，做一台最简单的类型生产机吧。',
      hints: ['目标是函数 A → Type 0，所以函数的返回值是一个类型，而不是 A 里的元素。', '用 λ 收下一个 A 类型的输入，此时函数体的目标类型变成 Type 0。', '直接返回上下文里的类型 A；这个输入用不上，可以用 _ 留空。']
    },
    dependent_pi: {
      title: '构造依赖函数类型', tag: 'Π 类型',
      story: '这次要填写一整个函数类型。留意 B 后面的参数：它需要引用 Π 在函数类型内部引入的那个名字。',
      hints: ['目标是把 f 的类型重新拼出来，它是一个在 A 上的依赖函数类型。', '使用 Π 积木，绑定 x : A，并让 x 在右边的结果类型槽里可见。', '在结果类型槽里，把类型族 B 应用到刚刚绑定的 x，组成 B x。']
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = LEVELS_ZH_CN;
  global.LEVELS_ZH_CN = LEVELS_ZH_CN;
})(typeof globalThis !== 'undefined' ? globalThis : this);
