// Short journey lessons introduce one idea; optional workshops unpack the details.
export const JOURNEY_GUIDES = {
  L0: {
    'zh-CN': `一句话：x : A 读作“x 属于 A”；A 是类型标签，x 是类型为 A 的项，目标 ? : A 要的正是 x。

欢迎来到积木工坊！先不用被一堆数学名词吓到，我们从一个最简单的小问题开始：如果手头已经有一件现成的东西，怎样把它交给题目？

看看画布上的紫色卡片，它叫作一张“判断（Judgment）”，我们可以像读句子一样从上往下读它：
1. 顶部左上角的符号“Γ”（大写希腊字母，读作 Gamma）代表“上下文（Context）”，也就是你的“已知条件 / 材料清单”。紧跟在 Γ 后面的声明用逗号隔开，冒号“:”读作“属于”或“具有类型”——你可以把“类型”想成分类标签（比如“水果”），把“项”想成贴着这个标签的具体物品（比如一颗苹果）。因此，A : Type 0 表示“A 是一个类型”，x : A 表示“我们手头已经有了一个名叫 x 的项，它属于类型 A”。
2. 下方的符号“⊢”（读作“在这些条件下”）把条件和目标连起来。后面的“? : A”表示：冒号右边规定了目标类型是 A，冒号左边留了一个空槽，等你放入一个真正属于 A 的项。

去左侧材料区找找看吧！请分清“类型标签 A”和“属于该类型的具体对象 x”，谁才是这里真正需要交上去的那一个？`,
    en: `In one line: x : A reads “x belongs to A”; A is the type label and x is a term of type A, so the goal ? : A is asking for x.

Welcome to the block workshop! No need to memorize heavy jargon right away—let's start with a simple question: how do you hand the puzzle something you already have?

The purple card on the canvas is called a “judgment”. We can read it from top to bottom like a sentence:
1. At the top-left, the symbol “Γ” (the capital Greek letter Gamma) stands for the “context”—your list of given assumptions and available materials. The declarations after Γ are separated by commas, and the colon “:” means “has type” or “belongs to”. Think of a type as a category label (like “Fruit”) and a term as a concrete item carrying that label (like an apple). So A : Type 0 says “A is a type”, and x : A says “you already have a term named x of type A”.
2. Below that, the turnstile symbol “⊢” reads “under these conditions…”. After ⊢, “? : A” fixes the required type A on the right of the colon and leaves an empty term slot on the left.

Check the materials on the left! Be careful to distinguish the category label A from an actual item x inside it—which one belongs in the slot?`
  },
  L1: {
    'zh-CN': `一句话：目标是 A → A；用 λ 引入参数 x : A，再把 x 原样返回。

这一关材料清单里只声明了类型 A : Type 0，手头却连一个 A 类型的具体对象都没有！先别急着说“无米难炊”，抬头看看冒号右边的目标类型：A → A。

什么是 A → A？它代表一种“函数类型”。你可以把函数想象成一台加工机器，或者一份约定：“只要以后有人交给我一个 A 类型的输入，我就能产出一个 A 类型的输出。”既然现在手里没有现成的 A，题目其实是让你造出这样一台“收 A 还 A”的机器！

造机器的工具，就是左侧工具箱里的 λ（读作 Lambda）积木。λ 的意思是：“假设我收到了一个输入，我先给它起个名字，再决定函数体里怎么算出结果。”当你把 λ 放进答案槽后，类型检查器就会顺着目标 A → A，自动确定这个参数的类型正是 A。

不过要记住一条很关键的规则——“作用域（Scope）”：由 λ 创造出来的参数名字，只能在这台 λ 机器的内部（函数体里）使用，跑出机器外面就看不见了。你可以从左侧局部变量区拖出它的引用，或者把鼠标悬停在参数名字上直接取用。想一想：拿到一个 A 后，最省力地交还一个 A 的方式是什么？`,
    en: `In one line: the goal A → A asks for a machine that returns an A; introduce x : A with λ and return x.

In this puzzle, the context only declares the type A : Type 0 and gives you no ready-made elements of A! Before thinking you have nothing to work with, look at the target type after the colon: A → A.

What is A → A? It is a “function type”. Think of a function as a processing machine or a promise: “Whenever someone gives me an input of type A in the future, I will return an output of type A.” Even without an A in hand right now, you can build that machine!

The tool for building a function is the λ (lambda) block in the toolbox. A λ says: “Suppose I receive an input; let me give it a name and describe what my body returns.” Once you place λ in the answer slot, the goal A → A tells the checker that its parameter has type A.

Keep one golden rule in mind—called “scope”: the parameter bound by λ exists only inside that λ's body. You can grab a reference to it from the local-variable shelf on the left, or hover over the parameter name. Now that your machine has received an A and needs to return an A, what is the simplest thing its body can output?`
  },
  L3: {
    'zh-CN': `一句话：f : A → B 是一条规则，x : A 是它需要的事实；把 x 喂给 f 就得到 B。

前面我们学会了用 λ 自己“制造”函数机器；这一课正好反过来，我们来学习如何“启动”一台已经造好的函数机器！

先读读 Γ 后面的材料清单：
• f : A → B —— 一台现成的加工机器 f。它的类型说明书写得很清楚：给我一份 A 类型的原料，我就吐出一份 B 类型的成品。
• x : A —— 这恰好就是一份 A 类型的原料！
再看下方的目标：我们需要交出一个 B 类型的项。手里虽然没有现成的 B，但既有能生产 B 的机器，又有它正等着吃的原料，把它们接起来不就行了吗？

在类型论中，把参数喂给函数的动作叫作“函数应用（Application）”，要用左侧的“应用”积木来完成。它有两个插槽，分工截然不同：左边放要调用的“函数”，右边放交给它的“参数”。只有把函数和参数真正拼进应用积木里（光把两块积木并排放在画布上可不会发生反应哦！），检查器才会核对参数类型是否符合机器要求。

留意左右顺序：谁负责加工，谁是被加工的材料？放反了可就通不过检查啦。`,
    en: `In one line: f : A → B is a rule and x : A is the fact it needs; feed x to f to get B.

Earlier you built a new function machine with λ. Here, let's do the reverse: run a machine that has already been built for you!

Read the materials listed after Γ:
• f : A → B — a ready-made function machine named f. Its type tells you its rule: feed it an input of type A, and it produces an output of type B.
• x : A — an object of type A, matching the exact input f is waiting for!
Meanwhile, the target asks for a term of type B. You don't have a B directly, but you do have a machine that makes B and the exact ingredient it needs.

In type theory, feeding an argument to a function is called “function application”, done with the application block on the left. It has two slots with distinct roles: the left slot holds the function, and the right slot holds its argument. Simply placing two blocks side by side on the canvas does nothing—you must connect them inside an application block so the checker can verify that the argument fits.

Pay attention to the order: which block is the machine, and which is its input?`
  },
  L7: {
    'zh-CN': `一句话：B : A → Type 是关于 A 的类型族；f a 把 a 代入 B，结果类型是 B a。

（小提示：这一课是依赖类型（Dependent Types）的第一课；如果你对“把函数应用到参数”“推断函数类型”还不太熟，可以先做函数工坊的 L2–L6，这一课只额外需要把同样的应用用于依赖函数和类型族。）

咦？有没有发现这一关的判断卡反过来了？以前都是冒号右边写好类型、左边留空让你造项；这回冒号左边的项 f a 已经锁好了，空槽跑到了冒号右边！现在请你扮演一小会儿“类型检查器”——推断出 f a 究竟是什么类型。

作为依赖类型的第一课，这一课带你见识类型论最强大的超能力——“依赖类型（Dependent Types）”。看看条件区里的两个新搭档：
1. B : A → Type 0 —— 它也是一台函数机器，只不过输入一个 A 之后，吐出来的不是普通物品，而是一个“类型”！所以我们叫它“类型族（Type Family）”，就像一台按订单定制分类标签的小机器。
2. f : Π x : A. B x —— 注意看箭头右边写着 B x，里面用到了输入参数的名字 x！这说明 f 是一台“依赖函数”：你传入不同的具体参数，它返回的结果类型也会跟着把 x 替换成那个参数！

现在左边的项 f a 已经把具体参数 a 喂给了 f。想一想：结果类型 B x 里的 x 会被谁顶替？另外要注意，单独的 B 只是一台还没吃参数的“类型族机器”，要想得到具体类型，别忘了应用积木同样可以把“类型族”和“它的参数”组合起来哦！`,
    en: `In one line: B : A → Type is a type family over A; f a substitutes a into B, so its type is B a.

(Friendly note: this lesson opens Dependent types; if applying functions or inferring function types is still new, try Function workshop lessons L2–L6 first—this lesson only adds dependent application on top of that.)

Notice how the judgment card has flipped! In earlier puzzles, the type on the right of “:” was fixed and you built a term on the left. Here, the term f a on the left is already locked in place, while the empty slot sits on the right—your turn to play type checker and infer the type of f a!

As the first lesson in Dependent types, this level introduces the superpower of MLTT: “Dependent Types”. Look at the two declarations in the context:
1. B : A → Type 0 — a function whose return value is itself a type! We call B a “type family”: give it an input of type A, and it produces a custom type for that input.
2. f : Π x : A. B x — notice how the result type B x mentions the input variable x! That makes f a “dependent function”: whatever concrete argument you pass into f gets substituted for x in its return type.

In the given expression f a, the function f receives the specific argument a. What should replace x in the result type? Remember: bare B is still a family waiting for an input—and application blocks work on type families and their arguments too!`
  },
  L8: {
    'zh-CN': `一句话：单元类型 1 只有一个元素 ★；目标就是 1，直接把 ★ 放进答案槽。

接下来我们认识类型论世界里最娇小的基础类型——“单元类型（Unit Type）”，记作数字 1。

什么是单元类型 1？你可以把它想象成一个只装了一颗纪念星的小盒子：盒子外面的分类标签叫作“1”，而盒子里面有且仅有的一枚标准物品（称作“规范元素”）叫作“★”。在编程里，它就像不携带额外信息的空结果；在逻辑里，它代表不证自明的“真”。

再读一眼画布上的判断卡：Γ 后面跟着一个符号“∅”，表示“空上下文”——也就是说，这一关没有任何额外假设或现成变量。你可能会奇怪：“条件区空空的，我拿什么来交差呢？”别忘了，单元类型 1 自带了构造元素的方法（引入规则：★ : 1）！

左侧工具箱里同时摆着“1”和“★”两块积木。千万看清冒号两边谁是谁：题目要的是“装在盒子里的那颗星（项）”，还是“盒子本身的标签（类型）”？`,
    en: `In one line: unit type 1 has exactly one element ★; the goal is 1, so place ★ in the answer slot.

Now let's meet the tiniest data type in MLTT: the “Unit Type”, written 1.

Think of the unit type 1 as a miniature box containing a single canonical badge: the label on the box is the type 1, while the sole item inside it is the star ★. In programming, 1 behaves like a trivial result carrying no extra data; in logic, it stands for a self-evident truth.

Look at the top of the judgment card: the symbol “∅” right after Γ means the context is empty—you have no extra assumptions or pre-made variables this time. How can you build anything from an empty context? Because the unit type comes with its own built-in constructor (its introduction rule: ★ : 1)!

Both 1 and ★ appear in the toolbox on the left. Check which side of the colon is empty: is the puzzle asking for the box's label (a type) or the badge inside it (a term)?`
  },
  journey_pair: {
    'zh-CN': `前面每张卡片都只交出一个孤零零的值；如果想把“两件有关系的东西”一起打包交出去，就要请出“序对（Pair）”啦！序对就像一个双格收纳盒，先装好第一格，再装好第二格，合起来就是一份完整的数据。

仔细读读本关的目标类型：Σ x : A. B x（读作“依赖对类型”）。它对两个格子分别提出了要求：
• 第一格（x）必须装一个类型为 A 的项；
• 第二格必须装一个类型为 B x 的项——注意这里写着 x！也就是说，第二格里究竟允许装什么类型，会跟着第一格具体选了谁而变化！

再看看条件区给你备好的材料：a : A 和 b : B a。先想清楚第一格准备放进谁，再顺着类型里的 x 推算一下，第二格要求的类型 B x 会变成谁？

本关不需要你凭空制造新东西，只要从左侧找到合适的配对积木 ⟨ , ⟩，按目标规定的先后顺序把两件材料放进对应的格子里就行。`,
    en: `So far every puzzle has asked for a single item. What if you want to bundle two related items together into one package? Meet the “pair”! A pair is like a two-compartment box: fill the first slot and the second slot, and together they form one value.

Read the target type carefully: Σ x : A. B x (called a “dependent pair type”). It sets a rule for each compartment:
• The first slot (named x) must hold a term of type A;
• The second slot must hold a term of type B x—notice the x! The required type of the second compartment depends on whichever value you place in the first compartment!

Check your context: you are given a : A and b : B a. Once you decide what goes into the first slot, what does B x specialize to for the second slot?

You don't need to invent any new data here—just grab the pair block ⟨ , ⟩ and pack the supplied items in the exact order the type describes.`
  },
  L13: {
    'zh-CN': `一句话：用 with_pair 拆开 p : Σ x : A. B x，再从分支里返回第一项 a : A。

在“第二格看第一格（The second slot depends）”一课里，我们把两件相关物品“打包”进了依赖序对；这一课反过来，我们来体验怎样把包裹“拆开”，把里面的第一项取出来！

先看看条件区和目标：Γ 里已经备好了类型 A、类型族 B，以及现成的包裹 p : Σ x : A. B x，而你只需要直接交出一个 A（连外层的函数外壳都不用自己搭啦）。

再看看画布上这块新朋友——橙色（或命名）的定理卡片“with_pair”：它就像一台现成的“拆包工具”，题目已经帮你接好了 A、B、p，把最繁琐的拆包接线全都收进了卡片内部。当它打开包裹 p 时，会把里面装的两件物品摆到最后一行“λa. λb. ?”的工作台上：
• 第一格的局部变量 a : A；
• 第二格的局部变量 b : B a。

现在唯一空着的，就是这个拆包分支最后要交出去的结果。对照目标 A，再看看工作台上的 a 和 b，谁的类型正好匹配呢？（好奇 with_pair 内部是怎么搭出来的？右键点击这张卡片选择“查看类型与构造…”，就能看到里面仍然是你熟悉的普通拼图 ind_sigma 哦！）`,
    en: `In one line: open p : Σ x : A. B x with with_pair, then return the first component a : A.

In “The second slot depends”, we packed two related items into a dependent pair. Now let's open one up and extract its first component!

Check the context and goal: Γ already gives you A, the type family B, and a ready-made package p : Σ x : A. B x, and your goal is simply A (no outer function wrapper needed here).

Look at the new named theorem card on the canvas, “with_pair”: it acts like a ready-made box opener, with A, B, and p already wired up and the fixed unpacking machinery tucked neatly inside. When with_pair opens p, it places both contents onto the workbench of the final branch “λa. λb. ?”:
• first item a : A;
• second item b : B a.

Only the final return slot of that branch is empty. Compare the goal A with the types of a and b on the workbench—which one should you hand back? (Curious how with_pair works inside? Right-click the card and choose “View type and construction…” to inspect the ordinary ind_sigma blocks behind it!)`
  },
  journey_nat: {
    'zh-CN': `一句话：自然数从 0 开始，用 suc 往上走一步；题目已放好外层 suc，把 0 填进去就得到 1。

自然数家族（写作 ℕ）正式登场啦！在类型论里，自然数不是一串现成的阿拉伯数字，而是像搭台阶一样一级一级“构造”出来的：
• 0 : ℕ 是所有自然数的起点；
• suc（Successor，后继）是一步“往上加 1”的积木：只要给它喂一个自然数，它就能产出下一个自然数。

于是，0 是零，suc 0 就是 1，suc (suc 0) 就是 2，每多套一层 suc，数字就往前走一步！有趣的是，这种写法让每个自然数自带“构造历史”——看到有几层 suc，就知道它是从 0 走了几步过来的。

看看画布：题目已经为你放好了外层的 suc 积木，只等你往它的输入槽里填入一个自然数作为起点。先试着把最小的起点放进去，亲手搭出数字 1 吧！（也可以试着再多套几层 suc，点选积木看看它们的类型是不是依然为 ℕ；不过千万别把类型标签 ℕ 放进项的位置哦。）

这种“起点 + 下一步”的台阶结构非常关键；在“重复工作（Repeat the work）”一课里，我们马上要用它来驱动一台能自动重复工作的机器！`,
    en: `In one line: natural numbers start at 0 and suc takes one step up; with the outer suc already placed, fill in 0 to build 1.

Meet the natural numbers, whose type is written ℕ! In type theory, numbers aren't opaque symbols—they are built step by step like a staircase:
• 0 : ℕ is the starting point;
• suc (short for “successor”, meaning +1) takes any natural number and produces the next one.

That makes 0 zero, suc 0 one, suc (suc 0) two, and so on—every extra suc wrapper steps one unit forward, so each number literally carries its own construction history!

On your canvas, a suc block is already waiting for a natural-number input. Try plugging in the smallest starting point to construct the number 1! (Feel free to stack extra suc blocks to see that every step still has type ℕ—just remember not to put the type label ℕ itself into a term slot.)

This “base + next step” pattern is the foundation for “Repeat the work”, where we'll build a machine that repeats work automatically!`
  },
  journey_double: {
    'zh-CN': `一句话：起点是 0（两倍还是 0），递归步骤每遇到一个后继就在 ih 上多套两层 suc。

现在我们来体验自然数递归，给条件区里的自然数 n 算出一个“两倍的结果”！因为 n : ℕ 已经放在 Γ 里，所以目标只要交出一个 ℕ 就行啦。

画布上摆着一张新定理卡片 repeat_nat，题目已经替你接成了简洁的骨架：repeat_nat n 0 (λk. λih. ?)。怎么让一台机器处理任意大的自然数呢？它的思路就像跑接力赛，依次只需要三样东西：
1. 要沿台阶走一遍的自然数：n；
2. 起点（n = 0 时）的答案：已经填好了 0，因为 0 的两倍还是 0；
3. 接力步骤（λk. λih. ?）：当机器已经对前一个数 k 算出了结果 ih（在翻倍的做法里，ih 就是 2 × k）时，下一步该怎么算？

你完全不用从头数起！只要盯住那份现成的接力棒 ih：当输入从 k 迈向 suc k（多走 1 步）时，翻倍的结果应该在 ih 的基础上再往前走几步呢？用左侧的 suc 积木加工 ih 吧！

（小提示：右键点击 repeat_nat 选择“查看类型与构造…”，可以看到它内部其实是用 ind_nat 实现、并把输出固定为 ℕ 的普通拼图。本关“检查”先核对返回类型是否为 ℕ；参考答案展示的是准确的翻倍步骤。）`,
    en: `In one line: start at 0 (twice zero is still zero); at each successor, wrap the previous result ih in two more suc steps.

Now let's try natural-number recursion to compute “twice n” for the number n : ℕ in Γ! Because n is already in your context, the goal is simply ℕ.

The canvas uses a theorem card called “repeat_nat”, pre-wired as: repeat_nat n 0 (λk. λih. ?). Like a relay race, it handles any natural number using three inputs:
1. The number n to walk down;
2. The starting answer at 0: already set to 0, because twice zero is zero;
3. The relay step (λk. λih. ?): given the previous number k and the machine's already-computed result ih for k (meaning twice k), how do we produce the next result for suc k?

You don't need to start over from 0! Focus on the relay baton ih: when the input increases from k to suc k (+1), how many steps forward should the doubled output advance beyond ih? Build that step with suc!

(Tip: right-click repeat_nat and choose “View type and construction…” to see the ind_nat blocks inside with a fixed ℕ output type. Checking verifies that your branch returns a ℕ; the reference answer demonstrates exact doubling.)`
  },
  L15: {
    'zh-CN': `一句话：相等类型 Id A a a 的标准证据是 refl——同一个东西等于它自己。

在日常数学里，我们常写“a = a”或“2 + 2 = 4”。但在类型论里，马丁-洛夫做了一个极其精妙的设计：没有单独一套“等号逻辑”，而是把“两个东西相等”这件事本身，也变成一种类型！

这就是本关目标里的“恒等类型（Identity Type）”：Id A a b。它有三个部分：第一个是 A（规定要在哪个类型里比较），后面是两个待比较的项 a 和 b。所以 Id A a a 读作：“在类型 A 中，a 与 a 相等”这一命题所对应的证据类型。

既然“等式”是一种类型，那么“证明等式成立”就等于“造出一个属于该类型的项（证据）”！怎么造出最基本的相等证据呢？依靠自反性公理（Reflexivity）：世间万物天然等于它自己。左侧工具箱里的 refl 积木就是这把万能钥匙——检查器会顺着目标 Id A a a 自动核对等号两边是不是同一个东西。

分清三个角色：a 是被比较的对象，Id 是写出等式命题的标签，而 refl 才是真正交上去的相等证明！`,
    en: `In one line: the canonical proof of Id A a a is refl—a thing is equal to itself.

In everyday math, we write equations like “a = a”. Martin-Löf had a brilliant idea for expressing equality inside type theory: turn an equality statement itself into a type!

Meet the “Identity Type”, written Id A a b. It names the common type A where both items live, followed by the two endpoints a and b. So Id A a a is the type of evidence proving “within A, a equals a”.

Because an equality claim is a type, proving an equation means constructing a term (a piece of evidence!) that inhabits that type. The most fundamental equality rule is reflexivity: every object equals itself, constructed by the block “refl”. The checker reads the goal Id A a a and verifies that both sides match.

Keep the three roles separate: a is the object being compared, Id writes the equality proposition, and refl is the proof term you submit!`
  },
  L19: {
    'zh-CN': `在“相等也是一种类型（Equality is a type）”一课里，我们造出了相等证据；这一课来看看相等证据能拿来干什么大事——答案是当作一座“跨类型搬运数据的桥梁（Transport）”！

读读 Γ 里的设定：类型 A 里有两个点 x 和 y，p : Id A x y 是它们相等的证据；同时还有一个类型族 B : A → Type 0，在 x 处生成类型 B x，在 y 处生成类型 B y。现在你手里有一份属于 B x 的材料 b，可目标却要交出一个属于 B y 的项！

站在检查器的角度，B x 和 B y 写法不同，不能直接把 b 当作答案；但是有了相等桥梁 p，定理卡片“transport”就能把“起点房间 B x”里的货物，顺着桥梁 p 安全运到“终点房间 B y”！

画布上已经用 transport 接好了 A、B、x、y 和桥梁 p，只留下最后一个“要搬运的起点材料”空槽：既然要从 B x 出发去往 B y，看看 Γ 里哪件材料恰好住在 B x 房间里？

（想看看这座桥底层是怎么搭出来的？右键点击 transport 选择“查看类型与构造…”，里面用等式消去子 ind_eq（通常简记为 J，积木上显示为 ind_{=}）和目标族 λw. λq. B w 把“沿相等搬运”封装成了这张卡片！）`,
    en: `Now that you can construct equality evidence, let's put it to work—as a bridge that carries data across related types (“Transport”)!

Read the context Γ: x and y are two points in A, and p : Id A x y is evidence that x equals y. Meanwhile, a type family B : A → Type 0 gives a room B x at x and a room B y at y. You already hold an item b : B x, yet the goal demands a term in B y!

To the type checker, B x and B y look different, so you cannot submit b directly. With the equality bridge p, however, the theorem card “transport” carries cargo from the starting room B x safely across to the destination room B y!

On the canvas, A, B, x, y, and the bridge p are already connected to transport, leaving only the final slot for the “starting cargo” of type B x. Which item in Γ lives in B x and is ready to cross the bridge?

(Curious how the bridge itself is built? Right-click transport and select “View type and construction…” to inspect the equality eliminator ind_eq (usually abbreviated J; shown on the block as ind_{=}) and the motive λw. λq. B w inside!)`
  },
  journey_induction: {
    'zh-CN': `一句话：把归纳假设 ih : add k 0 = k 交给 suc_cong，就得到后继一步 add (suc k) 0 = suc k。

这一课我们来证明一个经典的数学事实：“任何自然数加上 0 还是它自己（add n 0 = n）”。

完整的定理已经收在卡片“add_zero”里了；而这一关把数学归纳法最核心的那一环——“接力一步”单独请到了桌面上，让你亲手把证明往前推一阶！看看 Γ 里给你的两样宝贝：
• 前一个自然数 k : ℕ；
• 接力棒 ih : Id ℕ (add k 0) k —— 表示“k + 0 = k”这件事已经证明好啦！
而下方的目标向前跨了一步：Id ℕ (add (suc k) 0) (suc k)。因为加法 add 按第一个参数递归，所以检查器会自动把左边的 add (suc k) 0 算成 suc (add k 0)——也就是说，你需要证明的是“suc (add k 0) = suc k”！

再看画布上摆好的助手卡片 suc_cong：它的本领是“只要给我两个自然数，再给我它们相等的证明，我就能证明它们的后继也相等”。题目已经帮你把 add k 0 和 k 传进去了，最后一个空槽正等着“add k 0 与 k 相等的证据”！

抬头看看 Γ：谁正好就是这份接力棒呢？填好过关之后，别忘了右键点击卡片库里的 add_zero（选择“查看类型与构造…”），看看 refl 怎样稳住起点 0、再用 ind_nat 把你刚刚这一步接力连成覆盖全部自然数的完整证明！`,
    en: `In one line: feed the induction hypothesis ih : add k 0 = k to suc_cong to get the successor step add (suc k) 0 = suc k.

This lesson proves a classic theorem: “adding zero to any natural number leaves it unchanged (add n 0 = n).”

The complete theorem already lives in the card “add_zero”; here, we zoom in on the heart of mathematical induction—the relay step from k to suc k! Check the two treasures in Γ:
• the previous number k : ℕ;
• the relay baton ih : Id ℕ (add k 0) k, telling you that “k + 0 = k” is already proved!
Meanwhile, the target steps forward by one: Id ℕ (add (suc k) 0) (suc k). Because addition recurses on its first argument, the checker computes add (suc k) 0 to suc (add k 0)—so you need to prove “suc (add k 0) = suc k”!

Look at the helper card suc_cong on the canvas: give it two numbers and a proof that they are equal, and it proves their successors are equal too. The canvas already passes add k 0 and k into suc_cong, leaving just the final evidence slot for why add k 0 equals k.

Look at Γ: which item is that exact relay baton? Once you pass, try right-clicking add_zero in the card shelf (“View type and construction…”) to see how refl settles 0 and ind_nat chains this exact step across every natural number!`
  },
  L2: {
    'zh-CN': `一句话：目标是 B → A；用 λ 收下 B 类型输入，忽略它并返回外层的 x : A。

欢迎来到函数工坊！先来看看这一关的条件与目标：条件区里已经有了两个类型 A、B，以及一个现成的项 x : A；而下方的目标类型是 B → A——要你建造一台“接收 B、返回 A”的函数机器。

很多同学一看到这里就犯嘀咕：“我收到的输入是 B 类型的，又没有办法把 B 变成 A，这怎么可能造出 A 呢？”其实这里藏着两个非常实用的小秘密：
1. 作用域是嵌套的：站在 λ 函数体里面时，你既看得到 λ 自己刚刚接收的新参数（内层），也依然看得到顶部条件区里早就准备好的 x（外层）！
2. 函数不是非得“用掉”它的输入：一台机器完全有权收下你投进去的 B 类型参数，然后置之不理，直接把外层现成的 A 交出来。

动手时先根据目标确定外层 λ 的输入类型是什么、输出类型又是什么；挑选变量时永远看“类型是否匹配”，别被刚刚新起的名字带偏啦。`,
    en: `In one line: the goal B → A asks for a machine that accepts a B and returns A; bind the B with λ, ignore it, and return the outer x : A.

Welcome to the Function Workshop! Look at what you have and what you need: the context gives types A and B along with a term x : A, while the goal B → A asks for a function machine that accepts a B and returns an A.

At first glance this feels tricky: “If my machine only receives a B, and I have no way to turn a B into an A, how can I return an A?” Two helpful facts unlock it:
1. Scopes nest: from inside a λ's body, you can see both the function's own new parameter (inner scope) and the outer declaration x : A from the top context (outer scope)!
2. A function never has to use its input: it is completely valid to accept an argument of type B, set it aside, and return an A that was already available outside.

Always match variables by their types rather than automatically reaching for the newest parameter!`
  },
  L5: {
    'zh-CN': `一句话：箭头向右结合，f : A → B → C 其实是 A → (B → C)；只喂第一个参数，剩下的就是一台 B → C 的新函数。

如果一台函数机器本来需要两个参数，而我们只给它喂了第一个参数就停下来，会发生什么？来看看本关的条件与目标：条件里有 f : A → B → C 和 x : A，而目标类型写着 B → C！

秘密在于箭头“→”的结合方向——类型论中的箭头是向右结合的，所以 A → B → C 的真实结构其实是 A → (B → C)。换句话说，f 是一台“吃进一个 A 后，就会吐出一台 B → C 新机器”的母机！

很多同学看到目标 B → C 带了个箭头，就会条件反射地去拖 λ 积木自己造函数。但在动手之前先停下来想想：如果你把手头的 x : A 喂给 f，吐出来的成果本身属于什么类型？

这就是编程和类型论中非常有名的“部分应用（Partial Application）”：多参数函数只接收前面一部分参数后，剩下的计算本身就是一台完完整整的新函数！画一下 f 类型被消耗掉第一段后的剩余部分，看看这一关到底需不需要 λ 吧。`,
    en: `In one line: arrows group to the right, so f : A → B → C is really A → (B → C); feed it just x : A and the result is already a new function of type B → C.

What happens if a function expects two inputs, and you only feed it the first one? Look at the puzzle: you have f : A → B → C and x : A, and the goal is B → C!

The secret lies in how arrows group: arrows in types associate to the right, so A → B → C really means A → (B → C). In other words, f is a function that takes an A and returns a brand-new function of type B → C!

Whenever learners see an arrow in the goal (B → C), their instinct is to grab a λ block and build a function from scratch. Before doing that, ask yourself: if you apply f to x : A once, what type does the resulting expression already have?

This technique is called “partial application”: supplying the first argument to a multi-argument function leaves a complete function waiting for the remaining argument. Cross off the first part of f's type and see what remains!`
  },
  function_compose: {
    'zh-CN': `这一关我们来亲手搭一条“两段式加工流水线”！条件区有两台现成的机器：f : A → B（把 A 加工成 B）和 g : B → C（把 B 加工成 C），而本关目标是要你合成一台 A → C 的新机器。

仔细观察两台机器的接口：第一台 f 吐出的成品类型是 B，恰好严丝合缝地对上了第二台 g 要吃的原料类型 B！这说明我们可以把它们前后串起来，完全不需要额外材料。

怎么组装这条流水线呢？
1. 先看目标 A → C：最外层需要一台接收 A 类型输入的函数机器，所以先放一块 λ，把未来收到的材料接进来。
2. 进到函数体后，你手头有了那份 A：先让谁来加工它，再把半成品交给谁？记住应用积木的结构——当内层一块应用积木被放进外层应用的右边（参数槽）时，内层算出的半成品就会直接流进外层那台机器里继续加工！

在心里默念一遍数据的流动路线“A → B → C”，顺着接口把这两步接起来吧。`,
    en: `Let's assemble a two-stage pipeline! You have two ready-made machines: f : A → B (turns an A into a B) and g : B → C (turns a B into a C). Your goal is to combine them into a single machine of type A → C.

Look at their interfaces: f's output type B matches g's input type B! That means you can wire f's output straight into g's input without needing any extra materials.

How do you wire them up?
1. Start from the goal A → C: use an outer λ block to receive the incoming input of type A.
2. Inside the body, you have that A in hand: which machine must process it first, and which machine takes the intermediate result? Remember how nesting application blocks works: placing an inner application inside the right (argument) slot of an outer application feeds the inner result directly into the outer function!

Trace the data flow A → B → C in your head as you snap the stages together.`
  },
  function_curry: {
    'zh-CN': `还记得装两样东西的序对吗？本关条件区给了机器 h : (A × B) → C——这台机器的脾气比较“挑剔”，它要求你把 A 和 B 打包成一个完整的序对 ⟨a, b⟩，才肯一次性处理出 C；可本关目标 A → B → C 却想要一台“分两次分别接收 A 和 B”的新机器！

别去改动原本的 h，我们在它外面套一层“接口适配器”就行：新机器先用第一层 λ 收下 A，再用第二层 λ 收下 B；等两份原料在最内层凑齐了，再顺手把它们装进一个普通序对里，交给老机器 h 去处理！

沿着目标 A → B → C 从外往里读，目标中有几个箭头，就需要搭几层 λ。进入最内层的函数体时，外层收到的两个参数都会同时处于你的视野（作用域）里，可以一起拿来打包。

想一想 h 原本需要什么形状的输入，再去工具箱里找对打包积木吧——把“一次收一对”转换成“分两次收两个”，这就是函数式编程里著名的“柯里化（Currying）”！`,
    en: `Remember how pairs bundle two items together? Here you are given h : (A × B) → C—a machine that expects a single packaged pair of type A × B and returns a C. However, your goal is A → B → C: a function that receives an A first, then a B, and finally returns a C!

Instead of changing h, wrap an adapter around it: use two λs to collect an A and a B one at a time; once both pieces are in hand inside the innermost body, pack them into a pair and feed that pair to h!

Read the goal A → B → C from outside in to see how many λ layers you need. Inside the innermost body, both parameters remain in scope together so you can combine them.

Check what input shape h expects and grab the matching packaging block—converting a function on pairs into a function that takes arguments one by one is the famous technique called “currying”!`
  },
  dependent_constant: {
    'zh-CN': `欢迎来到依赖类型工坊！我们先用一个最温柔的小热身开场：这一关的目标是 A → Type 0——做一个不管输入什么 A，永远返回同一个类型 A 的“常量类型族”。

仔细对比一下它和普通“恒等函数”的差别：
• 普通恒等函数的目标 A → A：接收一个 A 类型的项，返回一个 A 类型的项；
• 这一关的目标 A → Type 0：依然接收一个 A 类型的项，但冒号后面的箭头指向了 Type 0！这说明函数体里要交出去的，不再是属于 A 的某个普通物品，而是一个“类型本身”！

再看一眼条件区：A : Type 0 告诉我们，A 本身就是住在 Type 0 里的一个类型。在 MLTT 里，类型和普通项用的是完全同一套 λ 与引用积木，所以函数同样可以把类型 A 当作返回值交出去！

先用 λ 搭出函数外形，再看清楚函数体里到底是要“一个属于 A 的项”，还是“一个属于 Type 0 的类型”吧。`,
    en: `Welcome to the Dependent Types workshop! Let's start with a gentle warm-up: the goal A → Type 0 asks for a “constant type family”—a function that receives an input of type A and always returns the type A itself.

Compare this with the ordinary identity function:
• In A → A, the function receives an element of A and returns an element of A;
• Here in A → Type 0, the function still receives an element of A, but the arrow points to Type 0! That means the body must return a TYPE itself, not an element inside A!

Look at the context: A : Type 0 tells you that A is a type living in Type 0. Because MLTT treats types as first-class values, λ functions can return types using the exact same blocks you already know.

Start with a λ for the function shape, then check carefully whether its body expects an element of A or a type belonging to Type 0!`
  },
  dependent_pi: {
    'zh-CN': `在“类型跟着参数变（The type follows the argument）”一课里，我们曾经推断过依赖函数“应用之后”的结果类型；这一课更进一步，请你把一整张“依赖函数类型（Π 类型）”亲手拼出来！

仔细看画布：条件区里声明了 A : Type 0、B : A → Type 0，以及函数 f : Π x : A. B x；而冒号左边的项 f 已经写好并锁住了，空槽在冒号右边——这意味着你要提交的是 f 的完整类型，而不是再去造一个函数项。

从左侧工具箱拖出 Π 积木看看它的结构：它包含一个参数名字、一个“输入类型”槽位，以及一个“结果类型”槽位。最神奇的地方在于：Π 绑定的这个参数名字会直接进入“结果类型”的作用域里，让你能写出“结果类型随具体输入变化”的依赖关系！

先填好 f 接收的输入类型，再进入 Π 右边的“结果类型”槽位。借助已经给你的类型族 B : A → Type 0，想想该把 B 和 Π 自己绑定的那个新参数怎样组合起来？（参数名字可以自己定，关键是右边要引用到这张 Π 自己绑定的那个参数哦！）`,
    en: `In “The type follows the argument” you inferred the result type after applying a dependent function. Here, let's build an entire “dependent function type (Π-type)” yourself!

Look at the canvas: the context gives A : Type 0, B : A → Type 0, and f : Π x : A. B x. The term f on the left of the colon is already locked in place, while the empty slot is on the right—so your task is to assemble the full TYPE of f rather than another function term.

Inspect the Π block from the toolbox: it has a parameter name, an input-type slot, and a result-type slot. Crucially, the parameter bound by Π enters scope inside the result-type slot, allowing the return type to depend on that input!

Fill in the input type first, then look inside the result-type slot. Using the supplied type family B : A → Type 0, how should you combine B with the parameter bound by this Π block? (You can name the parameter anything you like, as long as the result refers to the parameter bound by this Π.)`
  },
  L17: {
    'zh-CN': `还记得“原样返回（Return the input）”一课里那个“收到什么就返回什么”的恒等函数吗？当时它只能处理某一个固定类型 A；今天我们要把它升级成能服务 Type 0 里**所有类型**的“多态恒等函数（Polymorphic Identity Function）”！

读读本关的目标：Π A : Type 0. A → A。从外往里拆成两步约定：
1. 第一步（外层 Π）：先接收一个“类型 A : Type 0”作为参数！注意后面的 A → A 用到了刚刚收到的 A，所以外层 Π 是真正依赖参数的——你传入 ℕ，后面就变成 ℕ → ℕ；你传入 1，后面就变成 1 → 1！
2. 第二步（内层 A → A）：再接收一个“属于刚才那个类型 A 的具体项 x”，然后把它原样交还！

因为有两个箭头约定，所以要嵌套两层 λ：外层 λ 先接住类型，内层 λ 再接住属于那个类型的项。进入最内层函数体时，你会同时看到一个“类型参数”和一个“该类型的项”。看清最终要交还的是谁，千万别把“类型标签”和“标签下的物体”拿反啦！`,
    en: `Remember the identity function from “Return the input” that returns whatever input it receives? Back then it worked for only one fixed type A. Today you will upgrade it to the “polymorphic identity function”, which works for EVERY type in Type 0!

Read the goal Π A : Type 0. A → A from outside in as two successive promises:
1. First promise (outer Π): accept a TYPE A : Type 0 as an input! Notice how the remaining type A → A mentions that A—making the outer Π genuinely dependent (pass ℕ and the rest becomes ℕ → ℕ; pass 1 and it becomes 1 → 1!).
2. Second promise (inner A → A): accept an element x of that very type A, and return it unchanged!

Fulfill both promises by nesting two λ blocks: the outer λ binds the type, and the inner λ binds the element of that type. Inside the innermost body, both the type parameter and its element are in scope—make sure you return the element, not the type label itself!`
  },
  journey_ind_nat: {
    'zh-CN': `一句话：用 ind_nat 对 n 做归纳：动机 λk. Id ℕ (add k 0) k，起点 refl，接力 λk. λih. suc_cong (add k 0) k ih，就能证明 add n 0 = n。

这一课不再直接调用现成的 add_zero 定理卡，而是亲手用自然数消去子 ind_nat 把整份归纳证明搭出来。目标写在判断卡下方：
Id ℕ (add n 0) n
其中 n : ℕ 已经在 Γ 里。也就是说，要交出“add n 0 与 n 相等”的一份证据。

ind_nat 是自然数的消去子（积木上显示为 ind_{ℕ}），它一次接收四个部分：
1. 要沿着走一遍的自然数：n；
2. 动机（motive）λk. Id ℕ (add k 0) k：说明“走到任何一个 k 时，我要证明的目标是什么”；
3. 起点（k = 0）的证据：refl，因为 add 0 0 会计算成 0，目标变成 Id ℕ 0 0；
4. 接力步骤 λk. λih. ...：k 是前一个数，ih 是“add k 0 = k”已经证好的归纳假设。

为什么动机一定要写出 k？因为归纳法不是只证某一个固定的等式，而是要对每个 k 分别证“add k 0 = k”。如果动机写成不依赖 k 的常量（比如直接写 Id ℕ (add n 0) n），那么接力步骤拿到的目标仍然是同一个 n 的等式，和 ih 的端点对不上；只有让动机提到 k，检查器才会在 suc k 处把目标替换成 Id ℕ (add (suc k) 0) (suc k)，ih 才能真正派上用场。

接力步骤怎么写？当输入来到 suc k 时，左边 add (suc k) 0 会因为 add 按第一个参数递归而计算成 suc (add k 0)，所以目标其实是：
Id ℕ (suc (add k 0)) (suc k)
这正好是“把 ih : Id ℕ (add k 0) k 的等号两边同时套一层 suc”。现成的助手卡片 suc_cong 就是干这个的：suc_cong (add k 0) k ih。

动手顺序：拖入 ind_nat，依次喂 n、λ 动机、refl、λk. λih. 分支；最后在分支里用 suc_cong 接上 ih。

小提示：add_zero 卡片就是把这整段 ind_nat 证明打包好的版本；这一课亲手搭一遍，是为了看清“动机、起点、接力”三件套如何咬合。`,
    en: `In one line: induct on n with ind_nat: motive λk. Id ℕ (add k 0) k, base refl, step λk. λih. suc_cong (add k 0) k ih, proving add n 0 = n.

This lesson no longer calls the ready-made add_zero theorem card directly; instead you build the whole induction proof with the natural-number eliminator ind_nat. The goal below the judgment card is:
Id ℕ (add n 0) n
with n : ℕ already in Γ. You must supply evidence that add n 0 equals n.

ind_nat is the natural-number eliminator (shown on the block as ind_{ℕ}). It takes four parts:
1. The natural number to walk along: n.
2. The motive λk. Id ℕ (add k 0) k, saying what must be proved at each k.
3. The base case at k = 0: refl, because add 0 0 computes to 0, so the goal becomes Id ℕ 0 0.
4. The step λk. λih. …, where k is the previous number and ih is the already-proved induction hypothesis “add k 0 = k”.

Why must the motive mention k? Induction does not prove one fixed equation; it proves “add k 0 = k” separately at every k. If the motive ignored k (for example, a constant Id ℕ (add n 0) n), the step would be handed the same fixed goal and the endpoints of ih would not line up. Only a motive that mentions k lets the checker specialize the goal at suc k to Id ℕ (add (suc k) 0) (suc k), where ih actually applies.

How do you write the step? At suc k, the left side add (suc k) 0 computes to suc (add k 0) because add recurses on its first argument. So the real goal is:
Id ℕ (suc (add k 0)) (suc k)
That is exactly “apply suc to both sides of ih : Id ℕ (add k 0) k”. The supplied helper card suc_cong does precisely this: suc_cong (add k 0) k ih.

Assembly order: drag in ind_nat, feed it n, the λ motive, refl, and the λk. λih. branch; inside the branch, finish with suc_cong applied to ih.

Tip: the add_zero card is this exact ind_nat proof packaged up. Building it by hand shows how the motive, base, and step fit together.`
  },
  L20: {
    'zh-CN': `一句话：目标是 Π A : Type 0. Id (Type 0) A A；用 λ 收下类型 A，再用 refl 证明 A 等于它自己。

这一课把“类型也是项”真正用起来：不仅可以把类型放在冒号右边当分类标签，还可以把类型本身放到 Id 的左边，作为被比较的对象。

读目标：
Π A : Type 0. Id (Type 0) A A
外层 Π 先接收一个类型 A : Type 0；箭头右边的 Id (Type 0) A A 表示“在宇宙 Type 0 里，A 与 A 相等”。注意 Id 的第一个参数（这里写 Type 0）规定“在哪个类型里比较”，后面两个端点 A 和 A 都是 Type 0 的项。

怎么造？
1. 先用 λ 收下 A : Type 0，函数体的目标就变成 Id (Type 0) A A。
2. 这个等式两边一模一样，都是 A；用 refl 就能证明。refl 检查的是定义相等，而 A 和 A 字面上就是同一个项。

为什么第一个参数是 Type 0，而不是 A？因为 Id 要比较的是 A 和 A，而 A 自己的类型是 Type 0；所以比较发生在 Type 0 这个“类型的类型”里。Type 0 自己住在 Type 1，但这里我们比较的是 Type 0 里的两个项 A、A，不涉及 Type 1。

小提醒：不要把 Type 0 当成端点的类型写进 Id 的第二个位置；Id 的三个参数依次是“比较所在的类型、左端点、右端点”。画布上为了少写括号，可能显示成 Id Type 0 A A，读的时候仍按“Id (Type 0) A A”来理解。`,
    en: `In one line: the goal is Π A : Type 0. Id (Type 0) A A; use λ to receive the type A, then refl to prove A equals itself.

This lesson puts “types are terms” to work: a type can sit on the right of a colon as a classifier, but it can also sit inside Id as an object being compared.

Read the goal:
Π A : Type 0. Id (Type 0) A A
The outer Π receives a type A : Type 0. The codomain Id (Type 0) A A says “inside the universe Type 0, A equals A”. The first argument of Id (here Type 0) fixes the type in which the comparison happens; the two endpoints A and A are both terms of Type 0.

How to build it:
1. Use λ to receive A : Type 0; the body's goal becomes Id (Type 0) A A.
2. Both sides are literally the same term A, so refl proves it. refl checks definitional equality, and A and A are already the same term.

Why is the first argument Type 0 rather than A? Because Id compares A and A, and A's own type is Type 0; the comparison therefore happens inside Type 0. Type 0 itself lives in Type 1, but here we compare the two Type-0 terms A and A, so Type 1 never appears.

A small caution: do not put Type 0 into the second slot as if it were an endpoint. The three arguments of Id are the type of comparison, the left endpoint, and the right endpoint. The canvas may display the type as Id Type 0 A A to save parentheses; read it as Id (Type 0) A A.`
  },
  L21: {
    'zh-CN': `一句话：把 p : Id A x y 当作起点证据，沿着 q : Id A y z 做一次等式消去，动机 λw r. Id A x w，就得到 Id A x z。

如何读 ind_=（也就是 J）：它一次接收六个参数
• A：在哪个类型里比较；
• a：起点；
• C：动机，形如 C : Π y. Id A a y → Type 0，告诉 J“从 a 走到任意终点 y、手里拿着路径时，要证明什么”；
• d：起点证据 d : C a refl（当终点就是 a、路径是 refl 时，动机要求的东西）；
• b：终点；
• p：一条从 a 到 b 的路径 p : Id A a b。
结果 C b p 就是把起点证据 d 沿着路径送到终点 b 后得到的证明。

在本关里，a := y（q 的左端），C := λw r. Id A x w，d := p（题目的 p : Id A x y 正好充当起点证据），b := z，最后的路径参数填 q。注意这里有两个都叫 p 的东西：J 的参数名 p 是“要沿着走的路径”，本关取它为 q；而题目的 p 则放在 d 的位置。

这一课把两条相等证据接起来：已知
p : Id A x y（x 等于 y）
q : Id A y z（y 等于 z）
目标是 Id A x z（x 等于 z）。

这一课的主题是“两次消去”：两条相等证据都要用上。参考答案选择了最紧凑的写法——把 p 作为起点证据，对 q 做一次 ind_eq 消去；表达式里因此只出现一个 ind_eq，但两条相等都已经参与其中。

关键在于选对消去谁、动机怎么写。参考答案选择消去 q，并让动机保留起点 x：
C := λw r. Id A x w
读作“走到任意终点 w 时，我要证明 x 等于 w”（r 是沿途的相等证据，这里用不到它本身）。

- 起点（也就是 q 的左端 y）：动机实例化成 Id A x y，恰好就是手里的 p，所以把 d := p 交给 ind_eq。
- 终点（q 的右端 z）：把 b := z 和 q 交进去，动机实例化成 Id A x z，正好命中目标。

于是完整构造是：
ind_eq (a := y; C := λw r. Id A x w; d := p; b := z; p := q)
（积木上显示为 ind_{=}(...)；平时也把等式消去子叫作 J。）

为什么不能直接用 refl？因为 x、y、z 都是抽象变量，refl 只能证明 Id A x x 这类两端相同的等式；要从 x = y 和 y = z 得到 x = z，必须用等式消去子把 p 沿着 q 搬运过去。

也可以把两条相等看成“两段路”：p 把你从 x 带到 y，q 把你从 y 带到 z；动机就是“我现在在 w，仍然要证明 x = w”。先站在 y（手里有 p），再沿 q 走到 z。`,
    en: `In one line: take p : Id A x y as the base evidence and eliminate q : Id A y z with motive λw r. Id A x w, yielding Id A x z.

How to read ind_= (that is, J): it takes six arguments at once:
• A: the type in which we are comparing;
• a: the base point;
• C: the motive, of the form C : Π y. Id A a y → Type 0, telling J “for any endpoint y and path from a to y, what must I prove?”;
• d: the base evidence d : C a refl (what the motive asks for when the endpoint is a and the path is refl);
• b: the endpoint;
• p: a path p : Id A a b from a to b.
The result C b p is the proof obtained by carrying the base evidence d along the path to the endpoint b.

In this level, a := y (the left endpoint of q), C := λw r. Id A x w, d := p (the level's p : Id A x y serves as the base evidence), b := z, and the path argument is q. Watch out for the two things named p: J's parameter p is the path to follow—here q—while the level's own p sits in the d slot.

This lesson chains two equality proofs:
p : Id A x y (x equals y)
q : Id A y z (y equals z)
Goal: Id A x z (x equals z).

The theme is “two eliminations”: both equalities must be used. The reference picks the most compact form—it treats p as the base evidence and performs one ind_eq elimination on q. The expression therefore contains a single ind_eq, but both equalities take part.

The key choices are which equality to eliminate and how to write the motive. The reference eliminates q and keeps the starting point x fixed in the motive:
C := λw r. Id A x w
Read it as “at any destination w, I still need to prove x equals w” (r is the equality evidence along the way; the motive itself does not use r).

- Base case (q's left endpoint y): the motive specializes to Id A x y, which is exactly p, so supply d := p to ind_eq.
- Endpoint (q's right endpoint z): pass b := z and q, and the motive specializes to Id A x z—exactly the goal.

The full construction is:
ind_eq (a := y; C := λw r. Id A x w; d := p; b := z; p := q)
(shown on the block as ind_{=}(...); people also call the equality eliminator J).

Why not just use refl? Because x, y, and z are abstract variables. refl proves equations whose two sides are already the same, such as Id A x x. Getting x = z from x = y and y = z requires the equality eliminator to carry p along q.

You can also read the two equalities as two legs of a journey: p takes you from x to y, and q takes you from y to z. The motive says “wherever I am now, I still need x = that place”. Stand at y with p in hand, then follow q to z.`
  },
  L22: {
    'zh-CN': `一句话：把 ¬P 展开成 P → 0；先 λh 再 λp，最后用 h (λk. k p) 造出 0。

这一课练习“三重否定”：¬P 是 P → 0 的简写，所以
¬¬¬P = ((P → 0) → 0) → 0
而目标 ¬P 就是 P → 0。

先把目标从外往里拆：
1. 最外层是一个箭头，左边是 h : ((P → 0) → 0) → 0，右边是 P → 0；用 λh 收下 h。
2. 剩下的目标还是箭头 P → 0；再用 λp 收下 p : P。
3. 现在目标变成空类型 0。手里有 h，它需要一份 ((P → 0) → 0) 才能给出 0。

怎么造 ((P → 0) → 0)？它是一个函数：只要给它一个 k : P → 0，它就要返回 0。可我们手里正好有 p : P，把 p 喂给 k，就得到 k p : 0。于是写 λk. k p，再交给 h：
h (λk. k p) : 0

合起来就是 λh. λp. h (λk. k p)。

注意直觉主义与经典逻辑的区别：三重否定消去 ¬¬¬P → ¬P 在直觉主义逻辑里是成立的，本课可以构造出来；真正不能凭空得到的是双重否定消去 ¬¬P → P。不要把本课的目标和“从非非 P 推出 P”混为一谈。`,
    en: `In one line: expand ¬P as P → 0; open λh then λp, and finish with h (λk. k p) to build 0.

This lesson practices “triple negation”: ¬P abbreviates P → 0, so
¬¬¬P = ((P → 0) → 0) → 0
and the goal ¬P is P → 0.

Peel the goal from the outside in:
1. The outermost arrow has h : ((P → 0) → 0) → 0 on the left and P → 0 on the right; bind h with λh.
2. The remaining goal is still an arrow P → 0; bind p : P with λp.
3. The goal is now the empty type 0. You have h, but h needs a term of type (P → 0) → 0 before it can give you 0.

How do you build (P → 0) → 0? It is a function: given any k : P → 0, it must return 0. You already have p : P, so feeding p to k gives k p : 0. Write λk. k p and hand it to h:
h (λk. k p) : 0

Altogether: λh. λp. h (λk. k p).

Note the intuitionistic/classical distinction: triple-negation elimination ¬¬¬P → ¬P is intuitionistically valid, and this lesson constructs it. What fails intuitionistically is double-negation elimination ¬¬P → P. Do not confuse this goal with “derive P from not not P”.`
  },
};
