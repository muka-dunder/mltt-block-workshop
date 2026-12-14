// HoTT identity-type guide cards, split out of journey-guides.js to stay within the file line budget.
export const IDENTITY_GUIDES = {
  id_sym: {
    'zh-CN': `一句话：手里只有 p : Id A x y，对它做一次路径归纳（J），动机写成 λw q. Id A w x，起点证据用 refl，终点就会把 x = y 反过来变成 y = x。

先读目标：Id A y x，要的是一条从 y 回到 x 的路径。上下文里有 A : Type 0、x : A、y : A，以及 p : Id A x y。p 是唯一连接 x 与 y 的项；x 和 y 是抽象变量，refl 只能证明两端定义相等的等式（比如 Id A x x），所以不能直接交 refl。

等式消去子 J（也就是路径归纳）怎么读？它接收：
1. 起点 a : A；
2. 动机 C : Π w : A. Id A a w → U 0，说明“走到任意终点 w、手里拿着从 a 到 w 的路径 q 时，要证明什么”；
3. 起点证据 d : C a refl；
4. 终点 b : A 和一条路径 p : Id A a b。
结果就是 C b p：把起点处成立的事情沿着 p 搬到终点。

本关取 a := x（p 的起点），b := y，p := p，动机 C := λw q. Id A w x。读作“走到任意终点 w 时，我要证明 w = x”。注意动机里出现的是终点变量 w，而不是固定的 x——这正是“反向”的来源；q 在动机里没有出现，J 允许动机忽略路径证据。

起点：w = x，q = refl。C x refl 就是 Id A x x，refl 直接通过。终点：w = y，q = p，C y p 就是 Id A y x，恰好是目标。完整构造是
J A x (λw q. Id A w x) refl y p。

为什么不能换动机？若写成 λw q. Id A x w，终点会给出 x = y，还是原方向；若动机完全忽略 w，终点就不会把 x 替换成 y，结果类型对不上。J 的动机是唯一能让结果类型随端点变化的地方。

所以 sym 不是一条新公理，而是把“x 等于自己”这份最平凡的证明沿 p 反向搬运的结果。trans、cong、sym_trans 都是同一套 J，只是动机不同。`,
    en: `In one line: with only p : Id A x y in hand, apply path induction (J) with motive λw q. Id A w x and base refl; at the endpoint y the result is y = x.

The goal Id A y x asks for a path from y back to x. The context has A : Type 0, x y : A, and p : Id A x y. p is the only term connecting x and y, and x and y are abstract variables, so refl cannot help: refl proves only equations whose two sides are definitionally equal, such as Id A x x.

How do we read the equality eliminator J (path induction)? It takes a base point a : A, a motive C : Π w : A. Id A a w → U 0, a base proof d : C a refl, an endpoint b : A, and a path p : Id A a b; it returns C b p. Intuitively, J carries a fact proved at a along p to b.

Here take a := x (the source of p), b := y, p := p, and C := λw q. Id A w x. Read it as “at any endpoint w, prove w = x”. The motive mentions the endpoint variable w, not the fixed x—that is where the reversal comes from. q does not occur in the motive; J permits motives that ignore the path evidence.

Base case: w = x, q = refl. C x refl is Id A x x, proved by refl. Endpoint: w = y, q = p, so C y p is Id A y x—exactly the goal. The full term is
J A x (λw q. Id A w x) refl y p.

Why not another motive? With λw q. Id A x w the endpoint would give x = y, the original direction. With a motive that ignores w, the endpoint would never replace x by y and the type would not match. The motive is the only place where J can make the result type depend on the endpoint.

So sym is not a new axiom: it is the most trivial proof “x equals itself” transported backwards along p. trans, cong, and sym_trans are the same J with different motives.`
  },
  id_trans: {
    'zh-CN': `一句话：p : Id A x y 与 q : Id A y z 共享中点 y；对 q 做 J，动机写成 λw r. Id A x w，起点证据用 p，终点就得到 Id A x z。

如果你已经做过“传递性（BOSS: transitivity）”那一关，这里就是把同一个证明作为路径代数的第二步再走一遍：对 q 做 J，动机 λw r. Id A x w，起点证据 p；这次重点看动机和起点证据如何配合。

目标是一条从 x 到 z 的路径，上下文给了两段路：p 从 x 到 y，q 从 y 到 z。直觉上把两段接起来即可；类型论里“接起来”不是新公理，而是对其中一条路径做路径归纳。

参考证明选择消去 q。为什么可以消去 q？因为 q 的起点是 y，而 p 的终点正是 y，p 可以直接充当“起点处已经成立的事情”。

J 的参数：
1. 起点 a := y（q 的左端）；
2. 动机 C := λw r. Id A x w：走到任意终点 w 时，仍要证明 x = w；这里把左端 x 固定住，r 是沿途的路径证据，动机不需要用到它；
3. 起点证据 d := p。把 w = y 代进动机，C y refl 就是 Id A x y，正好是 p；
4. 终点 b := z，路径 q。
结果 C z q 就是 Id A x z。

关键教学点：起点证据不一定非得是 refl。只有当动机在起点处化简成“某个东西等于它自己”时，refl 才够用；本关起点处是 x = y，两端不同，所以必须交 p。这也是 J 比 refl 强的地方：它允许你把一条已经存在的路径当作起点证据。

为什么选 q 而不是 p？消去 p 时，起点是 x；为了在终点 y 得到 x = z，自然的动机在起点处要求的正是目标 x = z 本身，等于把目标当成了起点证据。消去 q 时，起点 y 处正好有 p 可用。参考证明因此选 q。

这项构造在“传递性（BOSS: transitivity）”一课里已经以定理卡片的形式出现过；这里把它拆成原始 J，是为了看清动机和起点证据如何配合。sym_trans 与 isContr_path 都会反复用到“把一条路径当起点证据”这一招。`,
    en: `In one line: p : Id A x y and q : Id A y z share the midpoint y; eliminate q with J, motive λw r. Id A x w, base evidence p, and the endpoint gives Id A x z.

If you have already done the “BOSS: transitivity” level, this walks the same proof once more as the second step of the path algebra: eliminate q with J, motive λw r. Id A x w, base evidence p; this time focus on how the motive and base evidence cooperate.

The goal is a path from x to z, and the context gives two legs: p from x to y and q from y to z. Intuitively we glue them; in type theory gluing is not a new axiom but path induction on one of the legs.

The reference eliminates q. Why is that allowed? q starts at y, and p ends at y, so p can serve directly as the fact already proved at the base point.

J's parameters:
1. base point a := y (the left endpoint of q);
2. motive C := λw r. Id A x w: at any endpoint w, still prove x = w; the left endpoint x stays fixed, and r is the path evidence along the way, which the motive need not use;
3. base evidence d := p. Substituting w = y gives C y refl = Id A x y, exactly p;
4. endpoint b := z and path q.
The result C z q is Id A x z.

The teaching point: the base evidence need not be refl. refl suffices only when the motive at the base point reduces to “something equals itself”. Here the base point demands x = y, whose sides differ, so p must be supplied. This is exactly where J is stronger than refl: it lets an existing path serve as the base evidence.

Why eliminate q rather than p? If we eliminate p, the base point is x; to end at x = z at y, the natural motive asks at the base point for x = z itself, the goal—so the goal would be used as its own base evidence. Eliminating q has p ready at the base point y. The reference therefore chooses q.

This construction already appeared as a theorem card in “BOSS: transitivity”; unpacking it into raw J shows how the motive and the base evidence cooperate. sym_trans and isContr_path repeatedly use the trick of feeding an existing path as base evidence.`
  },
  id_cong: {
    'zh-CN': `一句话：函数 f 把点送到点，也应当把路径送到路径；对 p : Id A x y 做 J，动机写成 λw q. Id B (f x) (f w)，起点是 refl，因为 f x 与 f x 定义相等。

目标 Id B (f x) (f y)：同一个函数 f 作用在 p 的两个端点上。上下文有 A、B : Type 0，f : A → B，x、y : A，p : Id A x y。

为什么不能直接 refl？因为 f x 与 f y 不是定义相等的项：x、y 是抽象变量，f 也没有被具体给出。refl 只能证明两端在计算后相同，所以必须消去 p。

J 的参数：
1. 起点 a := x；
2. 动机 C := λw q. Id B (f x) (f w)。注意动机把 f 作用在终点 w 上，而不是把结果固定成 f y；
3. 起点证据 d := refl : Id B (f x) (f x)。在 w = x 处，目标的两端都是 f x，字面上相同，refl 通过；
4. 终点 b := y，路径 p。
结果 C y p 就是 Id B (f x) (f y)。

为什么动机必须提到 w？如果把动机写成常量 Id B (f x) (f y)，J 在起点处仍然要求 f x = f y，而这不是定义相等的，refl 给不出来；J 也就无法启动。只有当动机把终点 w 放进类型里，起点处才会退化成 f x = f x，终点处才长成 f x = f y。

这就是“函数传递相等”：cong 不是新公理，而是 J 的一个特例。它的用途很广：只要有一条路径，就可以把它送进任何函数。在“乘积与单元（A × 1 is A）”一课里，cong (λu. (a, u)) 会把 unit_contr b : ★ = b 变成 (a,★) = (a,b)；在“自然数是集合（Nat is a set）”一课里，cong (λc. decode c) 会把两个相等的编码变成两条相等的路径。`,
    en: `In one line: a function f sends points to points, so it should send paths to paths; eliminate p : Id A x y with J, motive λw q. Id B (f x) (f w), and base refl because f x and f x are definitionally equal.

The goal Id B (f x) (f y) applies the same function f to both endpoints of p. The context has A, B : Type 0, f : A → B, x, y : A, and p : Id A x y.

Why not refl directly? Because f x and f y are not definitionally equal: x and y are abstract variables and f is arbitrary. refl proves only equations whose sides compute to the same term, so we must eliminate p.

J's parameters:
1. base point a := x;
2. motive C := λw q. Id B (f x) (f w). The motive applies f to the endpoint w rather than fixing the result as f y;
3. base evidence d := refl : Id B (f x) (f x). At w = x both sides are literally f x, so refl passes;
4. endpoint b := y and path p.
The result C y p is Id B (f x) (f y).

Why must the motive mention w? With the constant motive Id B (f x) (f y), J would still demand f x = f y at the base point, which is not definitional, so refl could not start it. Only when the motive puts the endpoint w into the type does the base case collapse to f x = f x and the endpoint grow into f x = f y.

This is “functions carry equality”: cong is not a new axiom but a special case of J. It is widely useful: any path can be pushed through any function. In “A × 1 is A”, cong (λu. (a, u)) turns unit_contr b : ★ = b into (a,★) = (a,b); in “Nat is a set”, cong (λc. decode c) turns equal codes into equal paths.`
  },
  id_sym_trans: {
    'zh-CN': `一句话：对 u : Id A a x 做 J，动机写成 λw q. Id (Id A w w) (trans (sym q) q) refl；在起点 a 处，sym refl 与 trans refl refl 都定义地算成 refl，所以起点证据就是 refl。

目标是一条“路径之间的路径”：
Id (Id A x x) (trans (sym u) u) refl。
外层 Id 比较的是两条路径：一条是“先从 a 到 x，再反向走回来”形成的环 trans (sym u) u，另一条是原地不动的 refl。要证明它们相等，就是在二维层面做一次消去。

为什么不能直接 refl？当 u 是抽象变量时，trans (sym u) u 并不会定义地化简成 refl；只有把 u 消去到起点，它才会计算成 refl。

J 的参数：
1. 起点 a := a（u 的左端）；
2. 动机 C := λw q. Id (Id A w w) (trans (sym q) q) refl。这里要特别小心：动机的“结果类型”本身随 w 变化——外层 Id 的第一个参数从 Id A a a 变成了 Id A w w。这正是路径归纳可以处理“路径空间里的等式”的原因；
3. 起点证据 d := refl。把 w = a、q = refl 代进去：sym refl 计算成 refl，trans refl refl 也计算成 refl，所以目标退化成 Id (Id A a a) refl refl，refl 通过；
4. 终点 b := x，路径 u。
结果就是 trans (sym u) u = refl。

为什么这叫“一去一回”？u 把你从 a 带到 x，sym u 又把你从 x 带回 a；先反向再正向，整体是一个以 x 为基点的环。定理说这个环与原地不动的那条路径相等。它是“消去往返”的减法律：一条路接着它的反向，等于没走。

这条引理在“可缩类型的相等（Paths in a contractible type）”里是关键零件：可缩类型的中心给出的 x → a → y 路径，在 x = x 时会退化成 trans (sym (s x)) (s x) 这样的环；sym_trans 正好把这个环压成 refl，从而给出路径空间收缩的起点证据。`,
    en: `In one line: eliminate u : Id A a x with J, motive λw q. Id (Id A w w) (trans (sym q) q) refl; at the base point a both sym refl and trans refl refl compute to refl, so the base evidence is refl.

The goal is a path between paths:
Id (Id A x x) (trans (sym u) u) refl.
The outer Id compares two paths: the loop trans (sym u) u, “go from a to x and come straight back”, and the stationary path refl. Proving them equal is an elimination one level up.

Why not refl directly? For an abstract u, trans (sym u) u does not definitionally reduce to refl; only when u is eliminated to the base point does the computation happen.

J's parameters:
1. base a := a (the left endpoint of u);
2. motive C := λw q. Id (Id A w w) (trans (sym q) q) refl. Be careful: the result type itself changes with w—the outer Id's type goes from Id A a a to Id A w w. This is exactly what lets path induction handle equations inside a path space;
3. base evidence d := refl. With w = a and q = refl, sym refl computes to refl and trans refl refl also computes to refl, so the goal reduces to Id (Id A a a) refl refl, which refl proves;
4. endpoint b := x and path u.
The result is trans (sym u) u = refl.

Why “there and back”? u takes you from a to x, sym u takes you from x back to a; reversing and then going forward is a loop based at x. The theorem says this loop equals the stationary path. It is a cancellation law: a path followed by its inverse is no journey at all.

This lemma is a key component of “Paths in a contractible type”: the path through the center from x to y, when x = x, becomes a loop trans (sym (s x)) (s x); sym_trans flattens that loop to refl and provides the base evidence for the contraction of the path space.`
  },
  contr_prop: {
    'zh-CN': `一句话：把 c : isContr A 拆成中心 a 与收缩 s : Π x : A. Id A a x；对 s x 做 J，动机写成 λw q. Id A w y，起点证据用 s y，终点就得到 Id A x y，于是 A 是命题。

先把两个定义摊开：
isContr A := Σ a : A. Π x : A. Id A a x
isProp A := Π x : A. Π y : A. Id A x y

c : isContr A 是一个配对：a := fst c 是中心，s := snd c 是收缩，满足 s x : Id A a x 对每个 x 都成立。

目标是一个函数 λx y. ...：固定任意两点 x、y，要造出 Id A x y。手里有两条从中心出发的路径：
s x : Id A a x
s y : Id A a y
如果把 s y 看成“在中心 a 处已经成立的事情”，就可以沿着 s x 把它搬到 x。

J 的参数：
1. 起点 a := a（中心）；
2. 动机 C := λw q. Id A w y。走到任意终点 w 时，要证明 w = y；
3. 起点证据 d := s y : Id A a y。把 w = a 代入，C a refl 就是 Id A a y；
4. 终点 b := x，路径 s x。
结果 C x (s x) 就是 Id A x y。

为什么动机必须写成 w = y？J 会用终点 x 替换动机里的 w。写成 w = y，终点就变成 x = y；若写成 a = y（常量），终点仍是 a = y，得不到目标；若写成 a = w，终点会给出 a = x，方向也不对。只有让 w 出现在左端，终点才会长成 x = y。

为什么一次 J 就够？y 是固定的右端点，s y 在起点处已经提供了 a = y；J 只需要把左端的 a 换成 x。这正是本关的核心：整个证明只有一个 J。

这一课是“可缩 → 命题”的第一级台阶。“命题加点即可缩（A point makes a proposition contractible）”会证明反向（在有居民的前提下）；“可缩类型的相等（Paths in a contractible type）”和“命题是集合（Propositions are sets）”会把这条阶梯接到集合。`,
    en: `In one line: unpack c : isContr A into a center a and a contraction s : Π x : A. Id A a x; eliminate s x with J, motive λw q. Id A w y, base evidence s y, and the endpoint gives Id A x y, so A is a proposition.

First unfold both definitions:
isContr A := Σ a : A. Π x : A. Id A a x
isProp A := Π x : A. Π y : A. Id A x y

A term c : isContr A is a pair: a := fst c is the center and s := snd c is the contraction, with s x : Id A a x for every x.

The goal is a function λx y. …: fix arbitrary points x and y and build Id A x y. Two paths leave the center:
s x : Id A a x
s y : Id A a y
If we regard s y as “the fact already established at the center a”, we can carry it to x along s x.

J's parameters:
1. base point a := a (the center);
2. motive C := λw q. Id A w y. At any endpoint w, prove w = y;
3. base evidence d := s y : Id A a y. Substituting w = a gives C a refl = Id A a y;
4. endpoint b := x and path s x.
The result C x (s x) is Id A x y.

Why must the motive be w = y? J replaces w by the endpoint x. With w = y the endpoint becomes x = y. With a = y (a constant) the endpoint remains a = y and misses the goal; with a = w the endpoint gives a = x, the wrong direction. Only putting w on the left lets the endpoint grow into x = y.

Why does one J suffice? y is fixed as the right endpoint, and s y already supplies a = y at the base point; J only has to replace the left side a by x. The whole proof contains a single J—that is the core of this lesson.

This lesson is the first rung of the ladder “contractible → proposition”. “A point makes a proposition contractible” proves the converse when a point is available; “Paths in a contractible type” and “Propositions are sets” then extend the ladder to sets.`
  },
  prop_contr: {
    'zh-CN': `一句话：命题 H : isProp A 说任意两点相等；取给定的 a 作中心，把 H a x : Id A a x 当作到每个 x 的收缩，就得到 isContr A，完全不需要消去子。

目标 isContr A := Σ c : A. Π x : A. Id A c x。要交的是一个配对：中心，以及“每个点都等于中心”的收缩。

上下文给了：
H : isProp A，即 Π x y : A. Id A x y；
a : A，一个具体的点。
取中心 c := a。对任意 x : A，H a x : Id A a x，恰好就是收缩在 x 处的值。于是
pair a (λx. H a x) : isContr A。

为什么不需要 J？因为命题假设已经把“任意两点相等”直接交到手里；我们只需要把其中一个点选作中心，另一个点当作要被收缩的目标。这里没有新的路径需要消去，也没有需要计算的端点。

需要强调方向：本关是“命题 + 一个点 → 可缩”，不是“命题 → 可缩”。一个空命题（比如 0）是命题，但没有中心，不可能可缩。所以不要把 isProp A 和 isContr A 说成无条件等价；正确的说法是“可缩类型一定是命题”，而“命题只要有一个点就可缩”。这两条合起来说明：在有居民的情况下，命题与可缩类型是同一回事。

“可缩类型的相等（Paths in a contractible type）”会把“可缩”用到路径空间上；“命题是集合（Propositions are sets）”会把本关与“可缩类型是命题”串起来。`,
    en: `In one line: the proposition H : isProp A says any two points are equal; take the given a as the center and H a x : Id A a x as the contraction to each x, and isContr A follows—no eliminator is needed.

The goal is isContr A := Σ c : A. Π x : A. Id A c x. We must supply a pair: a center and a contraction saying every point equals the center.

The context gives:
H : isProp A, i.e. Π x y : A. Id A x y;
a : A, a concrete point.
Take the center c := a. For any x : A, H a x : Id A a x is exactly the contraction at x. Hence
pair a (λx. H a x) : isContr A.

Why is no J needed? The proposition hypothesis already hands us “any two points are equal”; we only choose one point as the center and treat the other as the point to contract. No new path has to be eliminated and no endpoint has to be computed.

Mind the direction: this lesson proves “proposition + a point → contractible”, not “proposition → contractible”. An empty proposition such as 0 is a proposition but has no center, so it cannot be contractible. Do not call isProp A and isContr A unconditionally equivalent; the correct statements are “a contractible type is a proposition” and “a proposition with a point is contractible”. Together they say that, when inhabited, propositions and contractible types coincide.

“Paths in a contractible type” applies contractibility to path spaces; “Propositions are sets” then links this lesson with “Contractible types are propositions”.`
  },
  contr_path: {
    'zh-CN': `一句话：若 c = (a, s) : isContr A，则对任意 x y，Id A x y 的中心是 trans (sym (s x)) (s y)，收缩是对 q 做 J，起点证据用 sym_trans (s x)；所以路径空间也可缩。

目标 Π x : A. Π y : A. isContr (Id A x y)。先固定 x、y，把 isContr 展开：要交一个中心路径 x = y，再交“每条 q : x = y 都等于中心”的收缩。

先造中心。c 给出中心 a 和收缩 s : Π z. Id A a z。从 x 到 y 可以绕道中心：
sym (s x) : Id A x a
s y : Id A a y
trans (sym (s x)) (s y) : Id A x y
记 center x y := trans (sym (s x)) (s y)。

再造收缩：要证 Π q : Id A x y. Id (Id A x y) (center x y) q。对 q 做 J：
1. 起点 a := x（q 的左端）；
2. 动机 C := λz r. Id (Id A x z) (center x z) r。注意 center 必须在 z 处重新计算：从 x 到 z 的绕道路径是 trans (sym (s x)) (s z)，而不是固定的 center x y；
3. 起点证据 d := sym_trans (s x)。在 z = x、r = refl 处，center x x 就是 trans (sym (s x)) (s x)，而 sym_trans (s x) 正好证明它等于 refl；
4. 终点 b := y，路径 q。
结果 C y q 就是 center x y = q，即收缩在 q 处的值。

为什么 sym_trans 不可少？在起点处，center x x 是一个“从 x 到中心再回来”的环；对抽象的 s x，它不会定义地化简成 refl。sym_trans 正是“一去一回”的减法律，把这个环压成 refl，J 才有起点证据。

为什么这不需要 K 或 UIP？证明只用到 c 给出的收缩 s 和路径归纳，从未假设“所有路径都相等”。事实上，本关证明的是一个特殊情形：可缩类型的路径空间可缩。它是“命题是集合”链条的中间一环：命题 + 一个点 → 可缩 → 路径空间可缩 → 路径空间是命题。`,
    en: `In one line: if c = (a, s) : isContr A, then for any x y the center of Id A x y is trans (sym (s x)) (s y), and the contraction is J on q with base evidence sym_trans (s x); hence the path space is contractible too.

The goal is Π x : A. Π y : A. isContr (Id A x y). Fix x and y and unfold isContr: supply a center path x = y and a contraction saying every q : x = y equals the center.

Build the center first. c gives a center a and a contraction s : Π z. Id A a z. We can travel from x to y via the center:
sym (s x) : Id A x a
s y : Id A a y
trans (sym (s x)) (s y) : Id A x y
Write center x y := trans (sym (s x)) (s y).

Now build the contraction: prove Π q : Id A x y. Id (Id A x y) (center x y) q. Eliminate q with J:
1. base point a := x (the left endpoint of q);
2. motive C := λz r. Id (Id A x z) (center x z) r. The center must be recomputed at z: the detour from x to z is trans (sym (s x)) (s z), not the fixed center x y;
3. base evidence d := sym_trans (s x). At z = x and r = refl, center x x is trans (sym (s x)) (s x), and sym_trans (s x) proves exactly that this equals refl;
4. endpoint b := y and path q.
The result C y q is center x y = q, the value of the contraction at q.

Why is sym_trans indispensable? At the base point, center x x is a loop “from x to the center and back”; for an abstract s x it does not definitionally reduce to refl. sym_trans is the there-and-back cancellation law that flattens this loop to refl, giving J its base evidence.

Why does this need neither K nor UIP? The proof uses only the contraction s supplied by c and path induction; it never assumes that all paths are equal. In fact the lesson proves a special case: path spaces of a contractible type are contractible. It is the middle rung of the “propositions are sets” chain: proposition + a point → contractible → contractible path space → the path space is a proposition.`
  },
  prop_set: {
    'zh-CN': `一句话：要证 isSet A，即对任意 x y，Id A x y 是命题；由 H 与 x 得 A 可缩，再由路径空间可缩、可缩即命题，把三张卡片依次接起来即可。

先把 isSet 展开：
isSet A := Π x : A. Π y : A. isProp (Id A x y)
所以目标是 λx y. ...，对每一对 x、y，证明“x = y 这个类型是命题”。

证明是一条三步链：
1. 由 H : isProp A 和 x : A，用 isContr_of_isProp A H x 得到 isContr A。中心是 x，收缩是 H x。
2. 对可缩的 A，用 isContr_path A (上一步) x y 得到 isContr (Id A x y)。
3. 对可缩的 Id A x y，用 isProp_of_isContr (Id A x y) (上一步) 得到 isProp (Id A x y)。

把三步放进 λx y 里：
λx y. isProp_of_isContr (Id A x y)
  (isContr_path A (isContr_of_isProp A H x) x y)
这正是参考构造。

为什么这条链能说明“命题是集合”？命题里任意两点都相等，所以一旦固定 x，整个 A 都以 x 为中心可缩；可缩类型的路径空间又可缩；而可缩类型一定是命题。于是任意两点之间的路径类型是命题——也就是“任意两条路径都相等”。这正是集合的定义：点与点之间没有多余的高维结构。

注意方向：本关证明“命题 → 集合”，不是“集合 → 命题”。集合可以有很多不同的点（比如 ℕ），所以反过来不成立。

这一关表面上是三张卡片，实际上用了两个 J：isContr_path 内部一个，isProp_of_isContr 内部一个——这正是本关的核心：两个 J 藏在卡片内部。isContr_of_isProp 只是配对，不需要消去子。看清每个 J 藏在哪里，比死记卡片顺序更重要。`,
    en: `In one line: to prove isSet A, show that Id A x y is a proposition for every x y; H and x make A contractible, path spaces of a contractible type are contractible, and a contractible type is a proposition—chain the three cards.

Unfold isSet:
isSet A := Π x : A. Π y : A. isProp (Id A x y)
So the goal is λx y. …, proving for each pair x, y that the type x = y is a proposition.

The proof is a three-step chain:
1. From H : isProp A and x : A, isContr_of_isProp A H x gives isContr A. Its center is x and its contraction is H x.
2. For the contractible A, isContr_path A (the previous step) x y gives isContr (Id A x y).
3. For the contractible Id A x y, isProp_of_isContr (Id A x y) (the previous step) gives isProp (Id A x y).

Put the three steps under λx y:
λx y. isProp_of_isContr (Id A x y)
  (isContr_path A (isContr_of_isProp A H x) x y)
This is the reference construction.

Why does the chain show “propositions are sets”? In a proposition any two points are equal, so once x is fixed the whole of A is contractible with center x; path spaces of a contractible type are contractible; and a contractible type is a proposition. Hence the path type between any two points is a proposition—any two paths are equal. That is precisely the definition of a set: no extra higher structure between points.

Mind the direction: this lesson proves “proposition → set”, not “set → proposition”. A set may have many distinct points (ℕ, for example), so the converse fails.

On the surface the lesson is three cards, but two Js are hidden inside: one in isContr_path and one in isProp_of_isContr—that is the core of this lesson: two Js live inside the cards. isContr_of_isProp is only a pair and needs no eliminator. Seeing where each J lives matters more than memorizing the card order.`
  },
  prod_unit: {
    'zh-CN': `一句话：f := fst : A × 1 → A 与 g := λa. (a, ★) : A → A × 1 互为逆；f ∘ g ~ id_A 由 refl，g ∘ f ~ id_{A×1} 由 Σ 消去、unit_contr 和 cong 得到。

先把等价展开。本系列使用“准逆”定义：
A ≃ B := Σ f : A → B. isEquiv A B f
isEquiv A B f := Σ g : B → A.
  (Π x : A. Id A (g (f x)) x) ×
  (Π y : B. Id B (f (g y)) y)
所以要交四样东西：正向函数 f、反向函数 g、同伦 g ∘ f ~ id_A、同伦 f ∘ g ~ id_B。

本关 A × 1 ≃ A：
f : (A × 1) → A，f p := fst p。
g : A → (A × 1)，g a := (a, ★)。
第一条同伦（g ∘ f ~ id_{A×1}）：对 p : A × 1，要把 g (f p) = (fst p, ★) 变回 p。p 是任意配对，用 Σ 消去子 ind_sigma 把它拆成 p = (a, b)，消去子的动机是 λp0. Id (A × 1) (fst p0, ★) p0；此时目标变成
Id (A × 1) (a, ★) (a, b)。
b : 1 是任意的，★ 与 b 不定义相等；助手 unit_contr b : Id 1 ★ b 给出唯一的那条路径。再用 cong (λu. (a, u)) 把这条路径送到配对层面：
cong (λu. (a, u)) (unit_contr b) : Id (A × 1) (a, ★) (a, b)。
用 ind_sigma 把 a、b 重新打包，就得到对任意 p 的第一条同伦。
第二条同伦（f ∘ g ~ id_A）：对 a : A，f (g a) = fst (a, ★) 按投影的 β 规则定义地算成 a，所以填 refl。

为什么第一条不能直接 refl？因为 b 是抽象变量，★ 与 b 在语法上不同；只有 unit_contr 能提供它们相等的证据。为什么第二条可以 refl？因为 fst (a, ★) 会真的计算成 a，两端定义相等。

这个等价不是纯定义相等：第一条同伦需要归纳和一条辅助路径。它也展示了等价证明的标准套路：先猜两个方向，再分别检查两个复合；能计算成恒等的就填 refl，不能的就找相应的消去子。`,
    en: `In one line: f := fst : A × 1 → A and g := λa. (a, ★) : A → A × 1 are inverse; f ∘ g ~ id_A is refl, while g ∘ f ~ id_{A×1} follows from Σ elimination, unit_contr, and cong.

Unfold equivalence first. This series uses the quasi-inverse definition:
A ≃ B := Σ f : A → B. isEquiv A B f
isEquiv A B f := Σ g : B → A.
  (Π x : A. Id A (g (f x)) x) ×
  (Π y : B. Id B (f (g y)) y)
So we supply four things: a forward function f, an inverse g, a homotopy g ∘ f ~ id_A, and a homotopy f ∘ g ~ id_B.

For A × 1 ≃ A:
f : (A × 1) → A, f p := fst p.
g : A → (A × 1), g a := (a, ★).
First homotopy (g ∘ f ~ id_{A×1}): for p : A × 1, turn g (f p) = (fst p, ★) back into p. Since p is an arbitrary pair, eliminate it with the Σ eliminator ind_sigma, writing p = (a, b); the eliminator's motive is λp0. Id (A × 1) (fst p0, ★) p0, and the goal becomes
Id (A × 1) (a, ★) (a, b).
The element b : 1 is arbitrary, and ★ is not definitionally equal to b; the helper unit_contr b : Id 1 ★ b supplies the unique path. Then cong (λu. (a, u)) lifts that path to the pair level:
cong (λu. (a, u)) (unit_contr b) : Id (A × 1) (a, ★) (a, b).
Repackaging a and b with ind_sigma gives the first homotopy for arbitrary p.
Second homotopy (f ∘ g ~ id_A): for a : A, f (g a) = fst (a, ★) computes to a by the β rule for projections, so fill in refl.

Why can the first homotopy not be refl? Because b is an abstract variable and ★ and b are syntactically different; only unit_contr supplies evidence that they are equal. Why can the second be refl? Because fst (a, ★) really computes to a, so the two sides are definitionally equal.

This equivalence is not purely definitional: the first homotopy needs induction and an auxiliary path. It also displays the standard recipe for equivalence proofs: guess the two directions, then check the two composites; fill refl when they compute to the identity, and find the right eliminator when they do not.`
  },
  swap_equiv: {
    'zh-CN': `一句话：swap p := (snd p, fst p) 自己是自己的逆；两次 swap 复合由配对 η 定义地回到 p，所以两条同伦都填 refl。

目标 (A × B) ≃ (B × A)。按准逆定义，要交：
f : A × B → B × A，f p := (snd p, fst p)；
g : B × A → A × B，g q := (snd q, fst q)；
第一条同伦 g ∘ f ~ id_{A×B}；
第二条同伦 f ∘ g ~ id_{B×A}。

这里的 f 和 g 是同一个“交换”程序，只是类型不同。对 p : A × B：
g (f p) = (snd (snd p, fst p), fst (snd p, fst p)) = (fst p, snd p)。
配对 η 规则说 (fst p, snd p) 与 p 定义相等，所以
refl : Id (A × B) (g (f p)) p。
对 q : B × A 完全一样：
f (g q) = (fst q, snd q) ≡ q，
所以第二条同伦也是 refl。

为什么两条都要写？虽然 f 和 g 是同一个表达式，但第一条同伦的类型是 A × B 里的路径，第二条是 B × A 里的路径；等价结构把两个方向分别记录，不能只交一份。两条的证明恰好都是 refl，因为交换两次在配对 η 下就是原地不动。

这里没有用到函数 η，也没有 funext：两条同伦都是“配对与它的两个投影重新组装后定义相等”，属于配对 η 的直接应用。交换乘积是最干净的等价：不需要任何归纳，也不需要辅助引理。`,
    en: `In one line: swap p := (snd p, fst p) is its own inverse; composing two swaps returns to p definitionally by pair η, so both homotopies are refl.

The goal is (A × B) ≃ (B × A). By the quasi-inverse definition we supply:
f : A × B → B × A, f p := (snd p, fst p);
g : B × A → A × B, g q := (snd q, fst q);
the first homotopy g ∘ f ~ id_{A×B};
the second homotopy f ∘ g ~ id_{B×A}.

Here f and g are the same “swap” program, only at different types. For p : A × B:
g (f p) = (snd (snd p, fst p), fst (snd p, fst p)) = (fst p, snd p).
The pair η rule says (fst p, snd p) is definitionally equal to p, so
refl : Id (A × B) (g (f p)) p.
The same computation for q : B × A gives
f (g q) = (fst q, snd q) ≡ q,
so the second homotopy is refl too.

Why write both? Although f and g are the same expression, the first homotopy is a path in A × B and the second is a path in B × A; the equivalence structure records the two directions separately, and one copy is not enough. Both proofs happen to be refl because swapping twice is the identity under pair η.

Neither function η nor funext is used: both homotopies say “a pair is definitionally equal to its two projections reassembled”, a direct application of pair η. Swapping a product is the cleanest equivalence: no induction and no auxiliary lemma.`
  },
  curry_equiv: {
    'zh-CN': `一句话：f h := λa b. h (a, b) 与 g k := λp. k (fst p) (snd p) 互为逆；两个复合分别由配对 η 和函数 η 定义地回到原函数，所以两条同伦都是 refl。

目标 (A × B → C) ≃ (A → B → C)。这是“柯里化”：把一次吃一对参数的函数，改写成先吃 a、再吃 b 的函数。

按准逆定义交四样：
f : (A × B → C) → (A → B → C)，f h := λa. λb. h (a, b)；
g : (A → B → C) → (A × B → C)，g k := λp. k (fst p) (snd p)；
第一条同伦 g ∘ f ~ id_{(A×B→C)}；
第二条同伦 f ∘ g ~ id_{(A→B→C)}。

先看 g (f h)。对任意 p : A × B：
g (f h) p = (f h) (fst p) (snd p) = h (fst p, snd p)。
由配对 η，(fst p, snd p) ≡ p，所以 g (f h) = λp. h p；再由函数 η，λp. h p ≡ h。因此
refl : Id (A × B → C) (g (f h)) h。

再看 f (g k)。对任意 a : A、b : B：
f (g k) a b = (g k) (a, b) = k a b。
两次函数 η 把 λa. λb. k a b 收回成 k。因此
refl : Id (A → B → C) (f (g k)) k。

为什么可以全填 refl？因为这里的等式都是定义相等：β 负责“应用一个 λ 就替换参数”，配对 η 负责“配对等于它的两个投影重新组装”，函数 η 负责“λx. f x 等于 f”。引擎恰好提供函数和配对的 η，所以柯里化不需要任何归纳，也不需要 funext。

注意：funext 说的是“逐点相等推出函数相等”，本关没有用它。两个复合是直接计算成恒等函数的，所以同伦是 refl；如果引擎没有函数 η，这里就需要 funext，而本引擎没有 funext，所以这一点必须说清楚。`,
    en: `In one line: f h := λa b. h (a, b) and g k := λp. k (fst p) (snd p) are inverse; the two composites return to the original function definitionally by pair η and function η, so both homotopies are refl.

The goal is (A × B → C) ≃ (A → B → C). This is “currying”: rewrite a function that eats a pair into one that eats a and then b.

By the quasi-inverse definition we supply four things:
f : (A × B → C) → (A → B → C), f h := λa. λb. h (a, b);
g : (A → B → C) → (A × B → C), g k := λp. k (fst p) (snd p);
the first homotopy g ∘ f ~ id_{(A×B→C)};
the second homotopy f ∘ g ~ id_{(A→B→C)}.

First look at g (f h). For any p : A × B:
g (f h) p = (f h) (fst p) (snd p) = h (fst p, snd p).
By pair η, (fst p, snd p) ≡ p, so g (f h) = λp. h p; by function η, λp. h p ≡ h. Therefore
refl : Id (A × B → C) (g (f h)) h.

Now f (g k). For any a : A and b : B:
f (g k) a b = (g k) (a, b) = k a b.
Two applications of function η contract λa. λb. k a b back to k. Therefore
refl : Id (A → B → C) (f (g k)) k.

Why can everything be refl? Because all the equalities here are definitional: β substitutes an argument into a λ, pair η says a pair equals its two projections reassembled, and function η says λx. f x equals f. The engine provides exactly function and pair η, so currying needs no induction and no funext.

A caution: funext says “pointwise equality gives equality of functions”, and this lesson does not use it. The composites compute directly to the identity function, so the homotopies are refl; without function η one would need funext, and this engine has no funext, so the distinction matters.`
  },
  nat_code_prop: {
    'zh-CN': `一句话：code m k 是 eqb 的 Bool 结果经 if 选出的类型；对 m 做外层 natrec、对 k 做内层 natrec，四种情形分别落到 isProp_unit、isProp_empty 或归纳假设，于是每个 code m k 都是命题。

先看 code 是什么：
eqb : ℕ → ℕ → Bool 是可判定相等的判定程序；
code m k := (if eqb m k then 1 else 0 : Type)。
也就是说，code m k 在 m 与 k 相等时是单元类型 1，否则是空类型 0。注意它不是用 natrec 递归定义的“类型族”：natrec 的动机只能落在 U 0，不能做“返回 Type”的大消去。code 只是对 eqb 的 Bool 结果做一次 if，Bool 那层的小消去发生在 eqb 卡片内部。这正是本引擎能表达这个证明的关键。

目标 Π m k : ℕ. isProp (code m k)。证明是双重归纳：
外层对 m 做 natrec，动机
C := λm1. Π k1 : ℕ. isProp (code m1 k1)。
动机必须是一个 Π 类型，而不能只写某个固定的 k：内层归纳还要对任意 k 工作。
- 起点 m = 0：需要对所有 k 证 isProp (code 0 k)。内层对 k 做 natrec：
  · k = 0：eqb 0 0 计算为 true，code 0 0 计算为 1，用 isProp_unit；
  · k = suc j：eqb 0 (suc j) 计算为 false，code 0 (suc j) 计算为 0，用 isProp_empty。
- 接力 m = suc m1，归纳假设 ih1 : Π k. isProp (code m1 k)：需要对所有 k 证 isProp (code (suc m1) k)。内层对 k 做 natrec：
  · k = 0：eqb (suc m1) 0 计算为 false，code 计算为 0，用 isProp_empty；
  · k = suc j：eqb (suc m1) (suc j) 计算为 eqb m1 j，code (suc m1) (suc j) 计算为 code m1 j；目标变成 isProp (code m1 j)，正好由 ih1 j 提供。
最后把外层结果应用到给定的 k0。

为什么这能覆盖所有情况？在归纳证明的各个分支里，code 只会归约到三种形状：1、0、code m1 j；前两种分别由 isProp_unit、isProp_empty 解决，第三种交给归纳假设。没有第四种情况，也不需要 K。

这里的“可判定相等”只是提供 Bool，并没有把相等本身变成可判定的命题；真正把 Bool 反射成类型的是 code 的 if。isProp_unit 和 isProp_empty 也不是凭空假设的：前者由 unit_contr 拼出，后者由 absurd 从空类型消去。整个证明不依赖证明无关性，也不依赖 Prop 宇宙。`,
    en: `In one line: code m k is the type selected by if from the Bool result of eqb; induct on m with an outer natrec and on k with an inner natrec, and the four cases fall to isProp_unit, isProp_empty, or the induction hypothesis, so every code m k is a proposition.

First, what is code?
eqb : ℕ → ℕ → Bool is the decision procedure for equality;
code m k := (if eqb m k then 1 else 0 : Type).
Thus code m k is the unit type 1 when m and k are equal and the empty type 0 otherwise. It is not a “type family” defined recursively by natrec: natrec's motive can only land in U 0, so it cannot perform large elimination into Type. code simply applies if to the Bool result of eqb; the small Bool elimination happens inside the eqb card. This is exactly what makes the proof expressible in this engine.

The goal is Π m k : ℕ. isProp (code m k). The proof is a double induction:
an outer natrec on m with motive
C := λm1. Π k1 : ℕ. isProp (code m1 k1).
The motive must be a Π type rather than a fixed k, because the inner induction still has to work for an arbitrary k.
- Base m = 0: prove isProp (code 0 k) for every k. Inner natrec on k:
  · k = 0: eqb 0 0 computes to true, code 0 0 computes to 1, use isProp_unit;
  · k = suc j: eqb 0 (suc j) computes to false, code 0 (suc j) computes to 0, use isProp_empty.
- Step m = suc m1 with induction hypothesis ih1 : Π k. isProp (code m1 k): prove isProp (code (suc m1) k) for every k. Inner natrec on k:
  · k = 0: eqb (suc m1) 0 computes to false, code computes to 0, use isProp_empty;
  · k = suc j: eqb (suc m1) (suc j) computes to eqb m1 j and code (suc m1) (suc j) computes to code m1 j; the goal becomes isProp (code m1 j), supplied by ih1 j.
Finally apply the outer result to the given k0.

Why does this cover everything? In each branch of the induction, code reduces only to one of three shapes: 1, 0, or code m1 j. The first two are handled by isProp_unit and isProp_empty, and the third by the induction hypothesis. There is no fourth case and no need for K.

The “decidable equality” here only supplies a Bool; it does not turn equality itself into a decidable proposition. What reflects the Bool into a type is the if inside code. Nor are isProp_unit and isProp_empty assumed from nothing: the former is assembled from unit_contr, the latter eliminates from the empty type with absurd. The whole proof uses neither proof irrelevance nor a Prop universe.`
  },
  nat_set: {
    'zh-CN': `一句话：先 encode 把 m = k 送进 code m k，再用 code_prop 把两个编码粘起来，最后 decode 回来；p 与 q 都等于 decode (encode ·)，所以 p = q，ℕ 是集合。

目标 isSet ℕ := Π x y : ℕ. isProp (Id ℕ x y)，也就是对任意 x、y 和任意两条路径 p、q : Id ℕ x y，证明 p = q。

这一关的关键是“编码—解码”：
- code x y := (if eqb x y then 1 else 0 : Type)，来自“自然数相等的编码（A code for natural number equality）一课。
- encode x y : Id ℕ x y → code x y。对路径做 J：起点是 x，动机 λz r. code x z，起点证据是 code_refl x : code x x。直觉：code_refl x 给出 code x x 的一个居民，把它沿着路径搬到 code x y。
- decode x y : code x y → Id ℕ x y。对 x 做外层 natrec、对 y 做内层 natrec。外层动机是 λm1. Π k1. code m1 k1 → Id ℕ m1 k1；固定 m1 后，内层动机是 λk1. Π c1. code m1 k1 → Id ℕ m1 k1，再对 k1 归纳：
  · code 0 0 = 1，decode 返回 refl；
  · code 0 (suc j) = 0，code (suc m) 0 = 0，从空类型用 absurd 消去；
  · code (suc m) (suc j) = code m j，递归 decode 后再用 cong suc 套上后继。
- decode_encode x y p : Id (Id ℕ x y) (decode (encode p)) p。先对 p 做 J，动机是 λz r. Id (Id ℕ x z) (decode (encode r)) r；起点证据来自对角线上对 m 的 natrec，其动机是 λm1. Id (Id ℕ m1 m1) (decode m1 m1 (code_refl m1)) refl：m = 0 时是 refl，m = suc m1 时用 cong suc 和归纳假设。它说 decode 是 encode 的左逆（encode 是 decode 的截面）。
- code_prop x y : isProp (code x y)，由“自然数相等的编码（A code for natural number equality）”一课给出：code x y 里任意两个元素都相等。

现在固定 x、y、p、q。三步链：
1. p = decode (encode p)，由 sym (decode_encode p)；
2. decode (encode p) = decode (encode q)，由 cong (λc. decode c) 作用在 code_prop x y (encode p) (encode q) 上；
3. decode (encode q) = q，由 decode_encode q。
用 trans 把三步接起来：
trans (sym (decode_encode p))
  (trans (cong (λc. decode c) (code_prop ...)) (decode_encode q))
就得到 Id (Id ℕ x y) p q。于是 λx y p q. ... : isSet ℕ。

为什么这样就够了？code_prop 说编码类型至多有一个元素，所以 p 和 q 的编码相同；decode 是函数，作用在相等的编码上得到相等的路径；而 decode_encode 又把每条这样的路径认回原来的 p、q。三步合起来，任意两条路径相等。

必须强调：这不是 Hedberg 定理。Hedberg 会从可判定相等出发构造一个常值端映射，再借助“常值函数 + 路径”得到集合性；本引擎没有截断、没有 K、没有证明无关性，也没有 funext，所以这里直接使用 code 家族和 encode/decode 的截面—收缩对。所用的消去子只有 J、natrec 和 absurd，全部在检查器的能力范围内。把卡片展开后一共能看到三个 J：encode 一个，decode_encode 的外层一个、对角线后继步一个。这正是本关的核心：整个证明恰好用到三个 J。ℕ 的集合性因此是真正被证明的，而不是被假设的。`,
    en: `In one line: encode sends m = k into code m k, code_prop identifies the two codes, and decode brings them back; both p and q equal decode (encode ·), so p = q and ℕ is a set.

The goal is isSet ℕ := Π x y : ℕ. isProp (Id ℕ x y), that is, for any x, y and any two paths p, q : Id ℕ x y, prove p = q.

The key is the encode–decode pair:
- code x y := (if eqb x y then 1 else 0 : Type), from “A code for natural number equality”.
- encode x y : Id ℕ x y → code x y. Apply J to the path: base point x, motive λz r. code x z, base evidence code_refl x : code x x. Intuition: code_refl x supplies an inhabitant of code x x; carry it along the path into code x y.
- decode x y : code x y → Id ℕ x y. Outer natrec on x and inner natrec on y. The outer motive is λm1. Π k1. code m1 k1 → Id ℕ m1 k1; after m1 is fixed, the inner motive is λk1. Π c1. code m1 k1 → Id ℕ m1 k1, and the induction runs on k1:
  · code 0 0 = 1, so decode returns refl;
  · code 0 (suc j) = 0 and code (suc m) 0 = 0, so eliminate from the empty type with absurd;
  · code (suc m) (suc j) = code m j, so decode recursively and apply cong suc to add the successor.
- decode_encode x y p : Id (Id ℕ x y) (decode (encode p)) p. Apply J to p with motive λz r. Id (Id ℕ x z) (decode (encode r)) r; the base evidence comes from a natrec on the diagonal with motive λm1. Id (Id ℕ m1 m1) (decode m1 m1 (code_refl m1)) refl: refl at m = 0, and cong suc plus the induction hypothesis at m = suc m1. It says decode is a left inverse of encode (encode is a section of decode).
- code_prop x y : isProp (code x y), supplied by “A code for natural number equality”: any two elements of code x y are equal.

Now fix x, y, p, q. The three-step chain:
1. p = decode (encode p), by sym (decode_encode p);
2. decode (encode p) = decode (encode q), by cong (λc. decode c) applied to code_prop x y (encode p) (encode q);
3. decode (encode q) = q, by decode_encode q.
Join the three with trans:
trans (sym (decode_encode p))
  (trans (cong (λc. decode c) (code_prop …)) (decode_encode q))
This gives Id (Id ℕ x y) p q, so λx y p q. … : isSet ℕ.

Why is that enough? code_prop says the code type has at most one element, so p and q have the same code; decode is a function, so equal codes give equal paths; and decode_encode identifies each of those paths with the original p or q. Together, any two paths are equal.

A crucial warning: this is not Hedberg's theorem. Hedberg starts from decidable equality, builds a constant endomap, and uses “constant function plus path” to obtain sethood. This engine has no truncation, no K, no proof irrelevance, and no funext, so the proof instead uses the code family and the section–retraction pair encode/decode. The only eliminators used are J, natrec, and absurd, all within the checker's capabilities. Expanding the cards reveals exactly three Js: one in encode, one in the outer J of decode_encode, and one in its diagonal successor step. That is the core of this lesson: the proof uses exactly three Js. Sethood of ℕ is therefore genuinely proved, not assumed.`
  },
};
