// Worked explanations for the HoTT identity-type lessons, split out of journey-answers.js to stay within the file line budget.
export const IDENTITY_ANSWERS = {
  id_sym: {
    'zh-CN': `一句话：答案是 J A x (λw q. Id A w x) refl y p；起点在 x，动机把终点 w 放回左端，终点 y 就得到 y = x。

1. 目标 Id A y x；手头只有 p : Id A x y，所以对 p 做 J。
2. 起点 a := x：这是 p 的左端，也是 J 唯一能提供 refl 的地方。
3. 动机 C := λw q. Id A w x：在终点 w 处要证 w = x。注意 w 在左端，x 固定。
4. 起点证据 refl：C x refl = Id A x x，refl 直接通过。
5. 终点 b := y、路径 p：C y p = Id A y x，正好是目标。
6. 完整项：J A x (λw q. Id A w x) refl y p。
7. 为什么不能直接 refl：y 与 x 是不同变量，不定义相等；J 把 x 处的平凡证明沿 p 搬到 y，才把方向反过来。
8. 检查一下动机：若写成 λw q. Id A x w，终点给的是 x = y，方向反了；若动机忽略 w，终点不会替换端点。动机里的 w 是让结果类型随终点变化的关键。`,
    en: `In one line: the answer is J A x (λw q. Id A w x) refl y p; the base point is x, the motive puts the endpoint w back on the left, and the endpoint y yields y = x.

1. The goal is Id A y x; the only path available is p : Id A x y, so eliminate p with J.
2. Base point a := x: the left endpoint of p, and the only place where J can use refl.
3. Motive C := λw q. Id A w x: at endpoint w, prove w = x. Notice that w is on the left and x is fixed.
4. Base evidence refl: C x refl = Id A x x, which refl proves immediately.
5. Endpoint b := y and path p: C y p = Id A y x, exactly the goal.
6. Full term: J A x (λw q. Id A w x) refl y p.
7. Why not refl directly: y and x are distinct variables and are not definitionally equal; J carries the trivial proof at x along p to y, reversing the direction.
8. Check the motive: with λw q. Id A x w the endpoint gives x = y, the wrong direction; with a motive that ignores w the endpoint is never replaced. The w inside the motive is what makes the result type depend on the endpoint.`
  },
  id_trans: {
    'zh-CN': `一句话：答案是 J A y (λw r. Id A x w) p z q；起点在 y，起点证据是 p，终点 z 就得到 x = z。

如果你已经做过“传递性（BOSS: transitivity）”那一关，这里就是把同一个证明作为路径代数的第二步再走一遍：对 q 做 J，动机 λw r. Id A x w，起点证据 p；这次重点看动机和起点证据如何配合。

1. 目标 Id A x z；两条路径 p : x = y、q : y = z 共享中点 y。
2. 选择消去 q：它的起点是 y，而 p 的终点正是 y，p 可以直接当起点证据。
3. 起点 a := y。
4. 动机 C := λw r. Id A x w：走到任意终点 w，仍证 x = w；r 用不到，允许忽略。
5. 起点证据 d := p：C y refl = Id A x y，正好是 p。
6. 终点 b := z、路径 q：C z q = Id A x z。
7. 完整项：J A y (λw r. Id A x w) p z q。
8. 关键点：起点证据不一定是 refl。本关起点处两端是 x、y，不定义相等，所以必须交 p；这正是 J 比 refl 强的地方。
9. 为什么消去 q 而不是 p：消去 p 时起点 x 处需要的正是目标 x = z 本身，没有独立的起点证据；q 的起点 y 处则有 p 可用。
10. 这与“传递性（BOSS: transitivity）”卡片内部的构造一致；这里把它拆成原始 J，看清动机和起点证据如何配合。`,
    en: `In one line: the answer is J A y (λw r. Id A x w) p z q; the base point is y, the base evidence is p, and the endpoint z yields x = z.

If you have already done the “BOSS: transitivity” level, this walks the same proof once more as the second step of the path algebra: eliminate q with J, motive λw r. Id A x w, base evidence p; this time focus on how the motive and base evidence cooperate.

1. The goal is Id A x z; the paths p : x = y and q : y = z share the midpoint y.
2. Choose to eliminate q: it starts at y, and p ends at y, so p can serve directly as the base evidence.
3. Base point a := y.
4. Motive C := λw r. Id A x w: at any endpoint w, still prove x = w; r is not needed and may be ignored.
5. Base evidence d := p: C y refl = Id A x y, exactly p.
6. Endpoint b := z and path q: C z q = Id A x z.
7. Full term: J A y (λw r. Id A x w) p z q.
8. The key point: base evidence need not be refl. At this base point the two sides are x and y, which are not definitionally equal, so p must be supplied. That is exactly where J is stronger than refl.
9. Why eliminate q rather than p: eliminating p would ask at the base point x for the goal x = z itself, so there is no independent base evidence; q has p ready at its base point y.
10. This matches the construction inside the “BOSS: transitivity” card; here it is unpacked into raw J so the motive and base evidence are visible.`
  },
  id_cong: {
    'zh-CN': `一句话：答案是 J A x (λw q. Id B (f x) (f w)) refl y p；起点在 x，终点 y 把 f y 放进右端。

1. 目标 Id B (f x) (f y)；有 f : A → B 和 p : x = y。
2. 对 p 做 J，起点 a := x。
3. 动机 C := λw q. Id B (f x) (f w)：在终点 w 处证 f x = f w。这里把 f 作用在 w 上，而不是固定写 f y。
4. 起点证据 refl：C x refl = Id B (f x) (f x)，两端字面相同。
5. 终点 b := y、路径 p：C y p = Id B (f x) (f y)。
6. 完整项：J A x (λw q. Id B (f x) (f w)) refl y p。
7. 为什么动机不能写成常量 Id B (f x) (f y)：那样起点处就要求 f x = f y，而这不是定义相等的，refl 给不出来，J 无法启动。
8. 这就是 cong；在“乘积与单元（A × 1 is A）”一课里，它把 unit_contr b 送成 (a,★) = (a,b)；在“自然数是集合（Nat is a set）”一课里，它把编码的相等送成路径的相等。`,
    en: `In one line: the answer is J A x (λw q. Id B (f x) (f w)) refl y p; the base point is x, and the endpoint y puts f y on the right.

1. The goal is Id B (f x) (f y); we have f : A → B and p : x = y.
2. Eliminate p with J, base point a := x.
3. Motive C := λw q. Id B (f x) (f w): at endpoint w, prove f x = f w. The motive applies f to w instead of fixing f y.
4. Base evidence refl: C x refl = Id B (f x) (f x), whose sides are literally the same.
5. Endpoint b := y and path p: C y p = Id B (f x) (f y).
6. Full term: J A x (λw q. Id B (f x) (f w)) refl y p.
7. Why the motive cannot be the constant Id B (f x) (f y): then the base point would demand f x = f y, which is not definitional, so refl could not start J.
8. This is cong; in “A × 1 is A” it turns unit_contr b into (a,★) = (a,b), and in “Nat is a set” it turns equality of codes into equality of paths.`
  },
  id_sym_trans: {
    'zh-CN': `一句话：答案是 J A a (λw q. Id (Id A w w) (trans (sym q) q) refl) refl x u；起点在 a，那里整条环计算成 refl。

1. 目标 Id (Id A x x) (trans (sym u) u) refl；这是两条路径之间的等式。
2. 对 u : a = x 做 J，起点 a := a。
3. 动机 C := λw q. Id (Id A w w) (trans (sym q) q) refl。注意外层 Id 的类型从 Id A a a 变成 Id A w w，动机的结果类型本身随 w 变化。
4. 起点证据 refl：w = a、q = refl 时，sym refl ≡ refl，trans refl refl ≡ refl，所以 C a refl 就是 Id (Id A a a) refl refl，refl 通过。
5. 终点 b := x、路径 u：C x u 就是目标。
6. 完整项：J A a (λw q. Id (Id A w w) (trans (sym q) q) refl) refl x u。
7. 为什么不能直接 refl：对抽象 u，trans (sym u) u 不会定义地化成 refl；只有消去到起点，计算才会发生。
8. 这条引理是“一去一回”的减法律；“可缩类型的相等（Paths in a contractible type）”用它把中心路径在 x = x 处形成的环压成 refl。`,
    en: `In one line: the answer is J A a (λw q. Id (Id A w w) (trans (sym q) q) refl) refl x u; the base point is a, where the whole loop computes to refl.

1. The goal is Id (Id A x x) (trans (sym u) u) refl, an equation between two paths.
2. Eliminate u : a = x with J, base point a := a.
3. Motive C := λw q. Id (Id A w w) (trans (sym q) q) refl. Note that the outer Id's type changes from Id A a a to Id A w w; the result type of the motive itself depends on w.
4. Base evidence refl: with w = a and q = refl, sym refl ≡ refl and trans refl refl ≡ refl, so C a refl is Id (Id A a a) refl refl, which refl proves.
5. Endpoint b := x and path u: C x u is the goal.
6. Full term: J A a (λw q. Id (Id A w w) (trans (sym q) q) refl) refl x u.
7. Why not refl directly: for an abstract u, trans (sym u) u does not definitionally reduce to refl; the computation happens only after eliminating to the base point.
8. This lemma is the there-and-back cancellation law; “Paths in a contractible type” uses it to flatten the loop formed by the center path at x = x.`
  },
  contr_prop: {
    'zh-CN': `一句话：答案是 λx y. J A a (λw q. Id A w y) (s y) x (s x)，其中 a := fst c、s := snd c；一个 J 就把中心的路径搬到 x。

1. 目标 isProp A = Π x y. Id A x y；c : isContr A = Σ a. Π x. a = x。
2. 拆开 c：a := fst c 是中心，s := snd c 是收缩，s z : Id A a z。
3. 用 λx y 固定两个点。
4. 对 s x : Id A a x 做 J，起点 a := a。
5. 动机 C := λw q. Id A w y：在终点 w 处证 w = y。
6. 起点证据 d := s y：C a refl = Id A a y，正好是 s y。
7. 终点 b := x、路径 s x：C x (s x) = Id A x y。
8. 完整项：λx y. J A a (λw q. Id A w y) (s y) x (s x)。
9. 为什么动机是 w = y：J 用终点 x 替换 w；写成常量 a = y 终点仍是 a = y，写成 a = w 终点给出 a = x，都到不了 x = y。
10. 这正是本关的核心：整个证明只有一个 J。y 固定作右端，s y 提供起点证据，J 只负责把左端的 a 换成 x。`,
    en: `In one line: the answer is λx y. J A a (λw q. Id A w y) (s y) x (s x), where a := fst c and s := snd c; a single J carries the center's path to x.

1. The goal is isProp A = Π x y. Id A x y; c : isContr A = Σ a. Π x. a = x.
2. Unpack c: a := fst c is the center, s := snd c is the contraction, and s z : Id A a z.
3. Use λx y to fix the two points.
4. Eliminate s x : Id A a x with J, base point a := a.
5. Motive C := λw q. Id A w y: at endpoint w, prove w = y.
6. Base evidence d := s y: C a refl = Id A a y, exactly s y.
7. Endpoint b := x and path s x: C x (s x) = Id A x y.
8. Full term: λx y. J A a (λw q. Id A w y) (s y) x (s x).
9. Why the motive is w = y: J replaces w by the endpoint x. The constant a = y leaves a = y at the endpoint, while a = w gives a = x; neither reaches x = y.
10. That is the core of this lesson: the whole proof has a single J. y is fixed as the right endpoint, s y supplies the base evidence, and J only replaces the left side a by x.`
  },
  prop_contr: {
    'zh-CN': `一句话：答案是 pair a (λx. H a x)；中心就是给定的 a，收缩是命题假设 H 给出的 a = x。

1. 目标 isContr A = Σ c : A. Π x : A. Id A c x。
2. 中心取 c := a（上下文里的那个点）。
3. 收缩的类型是 Π x : A. Id A a x；对任意 x，H a x : Id A a x 正好符合。
4. 用配对把两部分装起来：pair a (λx. H a x)。
5. 完整项：pair a (λx. H a x)。
6. 为什么不需要 J：H 已经直接给出任意两点相等；把 a 选作中心后，H a x 就是到每个 x 的路径。没有新的路径需要消去。
7. 注意方向：这是“命题 + 一个点 → 可缩”，不是“命题 → 可缩”。空命题 0 是命题但没有中心，不可缩；所以不要把它说成无条件等价。`,
    en: `In one line: the answer is pair a (λx. H a x); the center is the given a, and the contraction is the path a = x supplied by the proposition hypothesis H.

1. The goal is isContr A = Σ c : A. Π x : A. Id A c x.
2. Take the center c := a, the point from the context.
3. The contraction has type Π x : A. Id A a x; for any x, H a x : Id A a x fits exactly.
4. Package the two components with a pair: pair a (λx. H a x).
5. Full term: pair a (λx. H a x).
6. Why no J is needed: H already gives equality between any two points; after choosing a as the center, H a x is the path to each x. No new path has to be eliminated.
7. Mind the direction: this is “proposition + a point → contractible”, not “proposition → contractible”. The empty proposition 0 is a proposition but has no center and is not contractible, so this is not an unconditional equivalence.`
  },
  contr_path: {
    'zh-CN': `一句话：答案是 λx y. pair (trans (sym (s x)) (s y)) (λq. J A x (λz r. Id (Id A x z) (trans (sym (s x)) (s z)) r) (sym_trans (s x)) y q)；中心是绕道中心的路径，收缩把每条 q 搬到中心。

1. 目标 Π x y. isContr (Id A x y)；c = (a, s)，s z : a = z。
2. 固定 x、y。中心路径取
   center x y := trans (sym (s x)) (s y) : Id A x y。
   它先反向走到中心 a，再从 a 走到 y。
3. 收缩要对 q : Id A x y 证 Id (Id A x y) (center x y) q。
4. 对 q 做 J，起点 a := x。
5. 动机 C := λz r. Id (Id A x z) (trans (sym (s x)) (s z)) r。center 必须在 z 处重新计算，不能写死 center x y。
6. 起点证据 d := sym_trans (s x)。在 z = x 处，center x x = trans (sym (s x)) (s x)，sym_trans (s x) 正好证明它等于 refl。
7. 终点 b := y、路径 q：C y q 就是 center x y = q。
8. 完整项：λx y. pair (center x y) (λq. J A x (λz r. Id (Id A x z) (center x z) r) (sym_trans (s x)) y q)。
9. 为什么需要 sym_trans：中心在 x = x 处是一个往返环，对抽象的 s x 不会定义地化简成 refl；sym_trans 把它压平，J 才有起点证据。
10. 没有用 K/UIP：只用了 c 的收缩和路径归纳；这正说明可缩类型的路径空间可缩。`,
    en: `In one line: the answer is λx y. pair (trans (sym (s x)) (s y)) (λq. J A x (λz r. Id (Id A x z) (trans (sym (s x)) (s z)) r) (sym_trans (s x)) y q); the center is the path through the center, and the contraction sends every q to it.

1. The goal is Π x y. isContr (Id A x y); c = (a, s) with s z : a = z.
2. Fix x and y. Take the center path
   center x y := trans (sym (s x)) (s y) : Id A x y.
   It first goes backwards to the center a and then from a to y.
3. The contraction must prove Id (Id A x y) (center x y) q for q : Id A x y.
4. Eliminate q with J, base point a := x.
5. Motive C := λz r. Id (Id A x z) (trans (sym (s x)) (s z)) r. The center must be recomputed at z; do not hard-code center x y.
6. Base evidence d := sym_trans (s x). At z = x, center x x = trans (sym (s x)) (s x), and sym_trans (s x) proves that this equals refl.
7. Endpoint b := y and path q: C y q is center x y = q.
8. Full term: λx y. pair (center x y) (λq. J A x (λz r. Id (Id A x z) (center x z) r) (sym_trans (s x)) y q).
9. Why sym_trans is needed: at x = x the center is a round trip, and for an abstract s x it does not definitionally reduce to refl; sym_trans flattens it, giving J its base evidence.
10. Neither K nor UIP is used: only the contraction from c and path induction, which shows that path spaces of a contractible type are contractible.`
  },
  prop_set: {
    'zh-CN': `一句话：答案是 λx y. isProp_of_isContr (Id A x y) (isContr_path A (isContr_of_isProp A H x) x y)；三步卡片链把“x = y 是命题”证出来。

1. 目标 isSet A = Π x y. isProp (Id A x y)。
2. 用 λx y 固定两点。
3. 第一步：isContr_of_isProp A H x : isContr A。中心是 x，收缩是 H x。
4. 第二步：isContr_path A (上一步) x y : isContr (Id A x y)。
5. 第三步：isProp_of_isContr (Id A x y) (上一步) : isProp (Id A x y)。
6. 完整项：λx y. isProp_of_isContr (Id A x y) (isContr_path A (isContr_of_isProp A H x) x y)。
7. 为什么能说明“命题是集合”：命题里任意两点相等，所以 A 以 x 为中心可缩；可缩类型的路径空间可缩；可缩类型是命题。于是任意两点间的路径类型是命题，即任意两条路径相等。
8. 方向不要反：命题 → 集合成立；集合 → 命题不成立（ℕ 是集合但有不同的点）。
9. 这一关的证明项里没有显式的 J，但卡片内部有两个：isContr_path 一个、isProp_of_isContr 一个——这正是本关的核心。isContr_of_isProp 只是配对。`,
    en: `In one line: the answer is λx y. isProp_of_isContr (Id A x y) (isContr_path A (isContr_of_isProp A H x) x y); the three-card chain proves that x = y is a proposition.

1. The goal is isSet A = Π x y. isProp (Id A x y).
2. Use λx y to fix the two points.
3. Step one: isContr_of_isProp A H x : isContr A. Its center is x and its contraction is H x.
4. Step two: isContr_path A (the previous step) x y : isContr (Id A x y).
5. Step three: isProp_of_isContr (Id A x y) (the previous step) : isProp (Id A x y).
6. Full term: λx y. isProp_of_isContr (Id A x y) (isContr_path A (isContr_of_isProp A H x) x y).
7. Why this shows “propositions are sets”: in a proposition any two points are equal, so A is contractible with center x; path spaces of a contractible type are contractible; and a contractible type is a proposition. Hence the path type between any two points is a proposition, so any two paths are equal.
8. Do not reverse the direction: proposition → set holds; set → proposition fails (ℕ is a set but has distinct points).
9. The proof term has no explicit J, but two Js are hidden in the cards: one in isContr_path and one in isProp_of_isContr—that is the core of this lesson. isContr_of_isProp is only a pair.`
  },
  prod_unit: {
    'zh-CN': `一句话：答案是 pair fst (pair (λa. (a,★)) (pair h1 h2))，其中 h2 := λa. refl，h1 用 ind_sigma、unit_contr 和 cong 构造。

1. 目标 (A × 1) ≃ A。按准逆定义，要交 f、g、g∘f ~ id、f∘g ~ id 四部分。
2. 正向 f := λp. fst p。
3. 反向 g := λa. (a, ★)。
4. 较简单的同伦（f∘g ~ id_A）：λa. refl。因为 f (g a) = fst (a,★) ≡ a，定义相等。
5. 需要工作的同伦（g∘f ~ id_{A×1}）：对 p 用 ind_sigma 拆成 (a,b)，目标变成 (a,★) = (a,b)；unit_contr b : ★ = b，再用 cong (λu. (a,u)) 得到 (a,★) = (a,b)。
6. 把 h1 写成 λp. ind_sigma p (λp0. Id (A×1) (fst p0,★) p0) (λa b. cong (λu. (a,u)) (unit_contr b))；h2 := λa. refl。
7. 完整项：pair (λp. fst p) (pair (λa. (a,★)) (pair h1 h2))，其中 h1、h2 如上。
8. 为什么 h2 可以 refl：fst (a,★) 会计算成 a；为什么 h1 不能 refl：b 是抽象变量，★ 与 b 不定义相等，必须用 unit_contr。
9. 这个等价不是纯定义相等；也说明等价证明的套路：先给两个方向，再分别检查复合。`,
    en: `In one line: the answer is pair fst (pair (λa. (a,★)) (pair h1 h2)), where h2 := λa. refl and h1 is built with ind_sigma, unit_contr, and cong.

1. The goal is (A × 1) ≃ A. By the quasi-inverse definition, supply f, g, g∘f ~ id, and f∘g ~ id.
2. Forward f := λp. fst p.
3. Inverse g := λa. (a, ★).
4. Simpler homotopy (f∘g ~ id_A): λa. refl, because f (g a) = fst (a,★) ≡ a definitionally.
5. The homotopy that needs work (g∘f ~ id_{A×1}): eliminate p with ind_sigma as (a,b); the goal becomes (a,★) = (a,b). Then unit_contr b : ★ = b, and cong (λu. (a,u)) yields (a,★) = (a,b).
6. Write h1 as λp. ind_sigma p (λp0. Id (A×1) (fst p0,★) p0) (λa b. cong (λu. (a,u)) (unit_contr b)); h2 := λa. refl.
7. Full term: pair (λp. fst p) (pair (λa. (a,★)) (pair h1 h2)), with h1 and h2 as above.
8. Why h2 can be refl: fst (a,★) computes to a. Why h1 cannot: b is an abstract variable, and ★ and b are not definitionally equal, so unit_contr is required.
9. This equivalence is not purely definitional; it also shows the recipe: give the two directions, then check both composites.`
  },
  swap_equiv: {
    'zh-CN': `一句话：答案是 pair swap (pair swap (pair (λp. refl) (λq. refl)))，其中 swap p := (snd p, fst p)；两次交换由配对 η 定义地回到原配对。

1. 目标 (A × B) ≃ (B × A)。
2. 正向 f := λp. (snd p, fst p)。
3. 反向 g := 同一个 swap，类型为 B × A → A × B。
4. 第一条同伦 g∘f ~ id_{A×B}：λp. refl。因为 g (f p) = (fst p, snd p) ≡ p（配对 η）。
5. 第二条同伦 f∘g ~ id_{B×A}：λq. refl。同理，f (g q) = (fst q, snd q) ≡ q。
6. 完整项：pair swap (pair swap (pair (λp. refl) (λq. refl)))。
7. 为什么两条都要写：虽然 f 与 g 是同一个表达式，但两条同伦的类型不同（一条在 A × B，一条在 B × A）；等价结构分别记录两个方向。
8. 为什么都是 refl：交换两次再把投影重新配对，就是原来的配对；这是配对 η 的直接应用，不需要函数 η、funext 或归纳。`,
    en: `In one line: the answer is pair swap (pair swap (pair (λp. refl) (λq. refl))), where swap p := (snd p, fst p); two swaps return to the original pair definitionally by pair η.

1. The goal is (A × B) ≃ (B × A).
2. Forward f := λp. (snd p, fst p).
3. Inverse g := the same swap, typed B × A → A × B.
4. First homotopy g∘f ~ id_{A×B}: λp. refl, because g (f p) = (fst p, snd p) ≡ p by pair η.
5. Second homotopy f∘g ~ id_{B×A}: λq. refl; similarly f (g q) = (fst q, snd q) ≡ q.
6. Full term: pair swap (pair swap (pair (λp. refl) (λq. refl))).
7. Why write both: although f and g are the same expression, the two homotopies have different types (one in A × B and one in B × A); the equivalence structure records both directions.
8. Why both are refl: swapping twice and reassembling the projections is the original pair, a direct use of pair η; no function η, funext, or induction is needed.`
  },
  curry_equiv: {
    'zh-CN': `一句话：答案是 pair f (pair g (pair (λh. refl) (λk. refl)))，其中 f h := λa b. h (a,b)、g k := λp. k (fst p) (snd p)；两个复合都由配对 η 与函数 η 定义地回到原函数。

1. 目标 (A × B → C) ≃ (A → B → C)。
2. 正向 f := λh. λa. λb. h (a, b)。
3. 反向 g := λk. λp. k (fst p) (snd p)。
4. 第一条同伦 g∘f ~ id：λh. refl。因为 g (f h) = λp. h (fst p, snd p)，由配对 η 变成 λp. h p，再由函数 η 变成 h。
5. 第二条同伦 f∘g ~ id：λk. refl。因为 f (g k) = λa b. k a b，两次函数 η 收回成 k。
6. 完整项：pair (λh. λa. λb. h (a,b)) (pair (λk. λp. k (fst p) (snd p)) (pair (λh. refl) (λk. refl)))。
7. 为什么全填 refl：β 负责应用 λ，配对 η 负责 (fst p, snd p) ≡ p，函数 η 负责 λx. f x ≡ f；这些全是定义相等。
8. 没有用 funext：本关不是“逐点相等推出函数相等”，而是两个复合直接计算成恒等函数；引擎提供函数 η，所以同伦是 refl。`,
    en: `In one line: the answer is pair f (pair g (pair (λh. refl) (λk. refl))), where f h := λa b. h (a,b) and g k := λp. k (fst p) (snd p); both composites return to the original function by pair η and function η.

1. The goal is (A × B → C) ≃ (A → B → C).
2. Forward f := λh. λa. λb. h (a, b).
3. Inverse g := λk. λp. k (fst p) (snd p).
4. First homotopy g∘f ~ id: λh. refl, because g (f h) = λp. h (fst p, snd p), which becomes λp. h p by pair η and then h by function η.
5. Second homotopy f∘g ~ id: λk. refl, because f (g k) = λa b. k a b, which two applications of function η contract to k.
6. Full term: pair (λh. λa. λb. h (a,b)) (pair (λk. λp. k (fst p) (snd p)) (pair (λh. refl) (λk. refl))).
7. Why everything is refl: β handles applying a λ, pair η handles (fst p, snd p) ≡ p, and function η handles λx. f x ≡ f; all are definitional equalities.
8. No funext is used: this is not “pointwise equality implies function equality”; the two composites compute directly to the identity function, and the engine provides function η, so the homotopies are refl.`
  },
  nat_code_prop: {
    'zh-CN': `一句话：答案是 λm0 k0. natrec m0 (λm1. Π k1. isProp (code m1 k1)) (内层对 k 的 natrec) (λm1 ih1. λk1. 内层 natrec) k0；四种情形分别用 isProp_unit、isProp_empty 和 ih1。

1. 目标 Π m k. isProp (code m k)。
2. 外层对 m0 做 natrec，动机 C := λm1. Π k1. isProp (code m1 k1)。动机是 Π 类型，内层归纳才能对任意 k 工作。
3. 起点 m = 0：对 k 做内层 natrec：
   · k = 0：code 0 0 计算为 1，用 isProp_unit；
   · k = suc j：code 0 (suc j) 计算为 0，用 isProp_empty。
4. 接力 m = suc m1，ih1 : Π k. isProp (code m1 k)：对 k 做内层 natrec：
   · k = 0：code (suc m1) 0 计算为 0，用 isProp_empty；
   · k = suc j：code (suc m1) (suc j) 计算为 code m1 j，用 ih1 j。
5. 把外层结果应用到 k0，完整项就是 λm0 k0. ... k0。
6. 为什么 code 不用递归定义：natrec 的动机只能落在 U 0，不能返回 Type；code 用 eqb 的 Bool 结果做 if，小消去留在 eqb 卡片内部。
7. 为什么没有遗漏：在每个归纳分支里，code 只会归约到 1、0 或 code m1 j；前两种由 isProp_unit/isProp_empty 解决，第三种由归纳假设解决。
8. 这里没有 K、没有证明无关性、没有 Prop 宇宙；isProp_unit 由 unit_contr 拼出，isProp_empty 由 absurd 消去。`,
    en: `In one line: the answer is λm0 k0. natrec m0 (λm1. Π k1. isProp (code m1 k1)) (the inner natrec on k) (λm1 ih1. λk1. the inner natrec) k0; the four cases use isProp_unit, isProp_empty, and ih1.

1. The goal is Π m k. isProp (code m k).
2. Outer natrec on m0 with motive C := λm1. Π k1. isProp (code m1 k1). The motive is a Π type so the inner induction still works for arbitrary k.
3. Base m = 0: inner natrec on k:
   · k = 0: code 0 0 computes to 1, use isProp_unit;
   · k = suc j: code 0 (suc j) computes to 0, use isProp_empty.
4. Step m = suc m1 with ih1 : Π k. isProp (code m1 k): inner natrec on k:
   · k = 0: code (suc m1) 0 computes to 0, use isProp_empty;
   · k = suc j: code (suc m1) (suc j) computes to code m1 j, use ih1 j.
5. Apply the outer result to k0; the full term is λm0 k0. … k0.
6. Why code is not defined recursively: natrec's motive can only land in U 0, not return Type; code applies if to the Bool result of eqb, and the small elimination stays inside the eqb card.
7. Why nothing is missed: in each induction branch, code reduces only to 1, 0, or code m1 j; the first two are handled by isProp_unit/isProp_empty, and the third by the induction hypothesis.
8. There is no K, no proof irrelevance, and no Prop universe here; isProp_unit is assembled from unit_contr, and isProp_empty eliminates with absurd.`
  },
  nat_set: {
    'zh-CN': `一句话：答案是 λx y p q. trans (sym (decode_encode p)) (trans (cong (λc. decode x y c) (code_prop x y (encode p) (encode q))) (decode_encode q))；三步链把 p 和 q 都接到 decode (encode ·) 上。

1. 目标 isSet ℕ = Π x y. isProp (Id ℕ x y)，即对 p、q : Id ℕ x y 证 p = q。
2. 先看 p = decode (encode p)：decode_encode p : decode (encode p) = p，取 sym 得到 p = decode (encode p)。decode_encode 的证明是对 p 做 J（动机 λz r. Id (Id ℕ x z) (decode x z (encode x z r)) r），起点证据在对角线上对 m 做 natrec（动机 λm1. Id (Id ℕ m1 m1) (decode m1 m1 (code_refl m1)) refl）：0 处是 refl，后继用 cong suc。
3. 再看两个编码：encode p、encode q : code x y。code_prop x y 给出它们相等；用 cong (λc. decode x y c) 把编码的相等送成路径的相等：
   decode (encode p) = decode (encode q)。
4. 最后 decode (encode q) = q：这正是 decode_encode q。
5. 用 trans 串起来：
   trans (sym (decode_encode p))
     (trans (cong (λc. decode x y c) (code_prop x y (encode p) (encode q)))
            (decode_encode q))
   得到 p = q。
6. 完整项：λx y p q. 上述链条。
7. 为什么这能证明集合性：code_prop 说编码类型至多一个元素，所以 p、q 的编码相同；decode 是函数，保持相等；decode_encode 又把 decode(encode p) 认回 p、decode(encode q) 认回 q。于是任意两条路径相等。
8. 这不是 Hedberg：没有用可判定相等去造常值端映射，也没有截断、K、证明无关性或 funext；用的是 code 家族和 encode/decode 的截面—收缩对。
9. 所用消去子只有 J、natrec 和 absurd，全部在检查器能力范围内。这正是本关的核心：展开后正好是三个 J：encode 一个，decode_encode 外层一个、对角线后继步一个。ℕ 的集合性是被证明的，不是被假设的。`,
    en: `In one line: the answer is λx y p q. trans (sym (decode_encode p)) (trans (cong (λc. decode x y c) (code_prop x y (encode p) (encode q))) (decode_encode q)); the three-step chain links both p and q to decode (encode ·).

1. The goal is isSet ℕ = Π x y. isProp (Id ℕ x y), i.e. prove p = q for p, q : Id ℕ x y.
2. First, p = decode (encode p): decode_encode p : decode (encode p) = p, so sym gives p = decode (encode p). The proof of decode_encode is J on p with motive λz r. Id (Id ℕ x z) (decode x z (encode x z r)) r, whose base evidence is a natrec on the diagonal with motive λm1. Id (Id ℕ m1 m1) (decode m1 m1 (code_refl m1)) refl: refl at 0, and cong suc at the successor step.
3. Next, the two codes: encode p, encode q : code x y. code_prop x y says they are equal; cong (λc. decode x y c) turns equality of codes into equality of paths:
   decode (encode p) = decode (encode q).
4. Finally, decode (encode q) = q: this is decode_encode q.
5. Join them with trans:
   trans (sym (decode_encode p))
     (trans (cong (λc. decode x y c) (code_prop x y (encode p) (encode q)))
            (decode_encode q))
   yielding p = q.
6. Full term: λx y p q. the chain above.
7. Why this proves sethood: code_prop says the code type has at most one element, so p and q have the same code; decode is a function and preserves equality; decode_encode identifies decode(encode p) with p and decode(encode q) with q. Hence any two paths are equal.
8. This is not Hedberg: it does not use decidable equality to build a constant endomap, and it uses no truncation, K, proof irrelevance, or funext; it uses the code family and the section–retraction pair encode/decode.
9. The only eliminators used are J, natrec, and absurd, all within the checker's capabilities. That is the core of this lesson: expanded, the proof contains exactly three Js—one in encode, one in the outer J of decode_encode, and one in its diagonal successor step. Sethood of ℕ is proved, not assumed.`
  },
};
