# MLTT Block Workshop

Build Martin-Löf type theory terms with Blockly and get **bidirectional type checking** in real time. New to type theory? Start with **Journey**, step 1; later series assume the earlier ones. Each lesson has a short task, a guide, progressive hints, and an answer walkthrough.

## Run

```bash
npm install
npm start
# open http://localhost:8000
```

**First time here?** Work through the series in the recommended order: Journey → Function workshop → Numbers & induction → Logic workshop → Dependent types → Identity & equivalence. The numbered series selector and **Explore** links follow that path, and no series is hard-gated.

`npm install` installs runtime and development dependencies; Vite provides development and production builds. Requires Node.js 18.18+, 20.9+, or 22 and later. Use `npm run dev` for the same development
server, or `npm start -- --port 8080` to choose another port. Open the app through
HTTP during development; the source HTML uses module imports. Production builds also work directly via `file://`.

```bash
npm run build     # generate the standalone static site in dist/
npm run preview   # serve dist/ locally at http://localhost:8000
npm run package:zip # build an offline ZIP in release-files/
```

Blockly 11.2.2 and the lexical-variable plugin 11.0.3 are pinned npm dependencies.
Commit `package-lock.json`; use `npm ci` for reproducible installs. Blockly media
is served from the installed package in development and copied into `dist/media/`
at build time. The output loads its assets locally and needs no CDN. `node_modules/`
and `dist/` are generated and stay out of Git.

Starting with 0.0.3, download the ZIP from GitHub Releases, extract **all** files,
and double-click `index.html` in a recent Chrome or Edge. Playing, checking,
answer previews, notes, language switching and local session restoration work
without a server or internet connection. The built scripts use classic bundles
instead of browser module imports. Local `file://` links refer to files on your
computer; use the hosted version's Share button for links to send to others.

Use the header language selector to switch between English and Simplified Chinese.
The initial language follows the browser; later visits use your saved choice.
Switching preserves the current blocks (including scratch blocks, variable names,
bindings and positions), zoom and level without reloading.
Level text, block help, Blockly menus and checker errors are localized; mathematical
notation and variable names stay unchanged. All levels have Chinese text,
including the hidden level objects that are only reachable by direct URL.

## Construction workshop

The left block shelf stays open. Every given and answer-slot variable has its own
draggable reference, including type variables. Use the header block-library button
to switch between the level's suggested blocks and the complete library; the
level palette no longer limits what can be constructed.
In custom mode, drag a **Problem** card from the left library to the desired canvas position, just like other blocks. There are no duplicate add buttons or automatic recentering. Preset mode keeps **Locate problem** to find its existing frozen container.

The workshop panel displays the series guide line (step, series name, and
topic description, with a `⚠` prerequisite note when needed), the level introduction,
a **Show hint** button that reveals bilingual hints one at a time, an **+ Note** button, and
selected-expression type feedback. The hint button shows next/total progress
(`Show hint 1/3`; Chinese `看提示 1/3`), then changes to `All hints shown` / `全部提示已显示`
and disables after the last hint; revealed hints survive panel re-renders
such as **View answer** and custom refresh, and reset when the level or language changes;
custom mode hides the hint controls and series guide. Hovering a card shows its name, optional description,
and type in a tooltip. Symbols and local variables are dragged from the
left shelf; local references must remain inside their binder's scope.
The panel has no duplicate symbol browser or declaration-creation controls.
Older shared workspaces containing assumptions, definitions, or axioms remain
readable and checked; dependency feedback still identifies assumptions used.

Canvas notes are separate from checked expressions. Use **+ Note** or a block's
context menu to create a plain-text card. Cards can be moved, resized, collapsed,
and attached to a block so they follow it. Tutorial explanations are read-only
and keep their own position-restoration control. All exposed lessons include bilingual
explanations beside the answer, with larger text and cards for detailed guidance.
Notes are saved automatically per level in this browser and survive answer resets
and reloads (the panel help reads `Notes are saved automatically and survive answer resets.`
/ `注释会自动保存；重置答案不会删除注释。`). Delete each personal note using
its own × button. Notes do not affect type checking. If a referenced scratch block is removed, its note stays on the
canvas as a free card.

Run `node test/declarations.js` for declaration checks and
`node tools/browser/workshop-test.js` for workshop interactions (defaults to Edge;
set `PLAYWRIGHT_CHANNEL` to choose another installed browser).
Run `node tools/browser/notes-test.js` to check note editing, persistence,
attachment, dragging, resizing, and individual deletion.
Run `node tools/browser/tutorials-test.js` to verify exposed lesson tutorial coverage and placement.

## Custom mode and sharing

Choose **Custom** in the header to open an independent blank canvas with the full
block library. Drag a **Problem** card from the left library and place any expression,
judgment, or inference card in its single `TERM` submission slot. A judgment
has real term and type inputs; an inference has real premise, rule, and conclusion
inputs.
When several problems exist, select a problem or one of its children before
checking. Checks report whether the content is valid and any assumptions used.

The custom canvas is saved locally, including positions, declarations, bindings,
layout options, and notes. Switching back to levels restores the unfinished
level you left. Right-click a judgment card to choose **Automatic**,
**Inline**, or **Stacked** layout; automatic layout uses the available width.

The address updates automatically after canvas edits, including block positions,
fields, layout, locks, and personal notes. An untouched preset uses a short
`?level=L3` link. Once edited, its address keeps that level parameter and adds a
versioned, deflate-compressed `#workshop=v1.…` payload containing the current
canvas. Custom mode uses the compressed payload without a level parameter.
Copy the address at any time, or use **Share** to copy the latest state. Opening
the link restores answers, scratch blocks, and notes. Edits replace the current
address instead of adding browser history entries. Data stays in the URL; there is no upload service.
The recipient needs access to the same application URL. When clipboard copying
is unavailable, a dialog displays the link for manual copying. Unsupported,
damaged, or oversized payloads show an error and preserve the current canvas.

Inference cards now have a detachable `RULE` slot beside the line. **Π-elim**
applies a function to an argument. **Apply theorem** takes a theorem/function
expression with two arguments and uses the two premises as those arguments.
The rule and theorem are checked structurally, not inferred from display labels.

Run `node test/custom.js`, `node test/rules.js`, and
`node tools/browser/custom-test.js` for custom checks and share round trips.
Run `node tools/browser/url-sync-test.js` for automatic URL updates and direct-copy restoration.
Run `node test/entry.js` and `node tools/browser/containers-test.js` for single-entry
checking, nested judgments, and preset/custom container consistency.

Translations use the small `src/i18n/index.js` service and dictionaries under
`src/i18n/locales/`. The checker keeps its English
`message` for compatibility and provides `messageKey` / `messageParams` for display.

Command-line demo / regression:

```bash
npm run demo       # print every level and its reference solution
npm run lint       # at most 500 code lines per JavaScript file; ignores blank/comment-only lines
npm test           # core checker and scope regression
npm run test:all   # non-browser regression suite
npm run test:ui     # starts its own development server and browser regression
```

Run `npx playwright install chromium` once before the browser regression, or
set `PLAYWRIGHT_CHANNEL=chrome` (or `msedge`) to run the browser regression with
an installed browser instead of Playwright's bundled Chromium. Set
`MLTT_TEST_BUILD=1` to run the same browser checks against `dist/` after building.
The `test:ui` regression uses local ports 18743 (development) and 18744 (preview).

## Layout

```
index.html        HTML entry point
vite.config.mjs   development/build settings and Blockly media handling
src/
  main.js         npm imports and application initialization
  core/mltt.js    pure-JS MLTT checker, evaluation and printing
  levels/          level catalog (foundations, advanced, proofs, identity, journey) and reference solutions
  blockly/blocks.js  Blockly definitions and lexical binding
  ui/
    app.js        application shell and level navigation
    style.css     shared application styles
    navigation/   series ordering, step guide and level selectors
    cards/        card library, references, inspection and editing
    workspace/    hint panel, block shelf, scope feedback and workspace tools
    problems/     preset construction, custom mode and answer switching
    notes/        canvas notes and both sets of lesson explanations
    sharing/      compressed URLs and session sharing
  i18n/index.js   language selection and message formatting
  i18n/locales/   block, level and checker translations
tools/
  cli/demo.js     command-line level demonstration
  browser/        Playwright checks and screenshot utilities
test/             checker and scope regression tests
package.json      project metadata, commands and development dependencies
```

ESLint checks all JavaScript files, including tests and tools, using
`eslint.config.mjs`. Each file may contain at most 500 lines of code; blank lines
and comment-only lines are excluded. A line containing both code and a comment
still counts. Generated output in `dist/` and dependencies in `node_modules/` are
excluded. Split files by responsibility when they reach this limit.

## Implemented blocks

- Top level: checking container with a name and one submission input;
  preset levels prefill and lock parts of the content, custom content is editable.
- Types: `Pi` `Sigma` `Id` `Nat` `Bool` `0` (empty) `1` (unit) `Type 0/1`
- Terms: `lambda` `variable` `application` `pair` `0/suc` `true/false/star` `refl` `let` `annotation` `hole` `given`
- Eliminator functions: `ind_nat` `ind_unit` `ind_sigma` `J`, combined with ordinary applications and lambdas; partial application is supported. `if` and `absurd` retain their expression blocks.
- `ind_sigma A B p motive step` and `J A a motive base b proof` take explicit type arguments. `ind_sigma` exposes separate `A : Type` and `B(a) : Type` universe-level fields; `J` exposes `A : Type`.
- The product/Sigma lessons derive `fst`/`snd` with `ind_sigma`; the logic conjunction lessons also expose the primitive `fst`/`snd` blocks.
- Lemma: `add` (transparent definition, delta-reduction)

## Checking container

Both modes use `tt_problem`: a `NAME` field and one `TERM` submission input.
The shell has no separate requirement or given-context section. Its content can
be a plain expression, a `tt_judgment`, or a `tt_rule_app` inference tree. Other
canvas blocks are scratch work and do not count as submissions.

A judgment contains actual `TERM` and `TYPE` inputs. Checking verifies the term
has the stated type. A rule contains an ordered premise list (`F`, `A`, then `P2`, `P3`, ...), a `RULE`, and a `RESULT`;
checking verifies its premises and the conclusion, including that the conclusion
agrees with the selected rule after normalization. Empty inputs remain visible
puzzle sockets and report incomplete work; display text is never proof evidence.

Preset levels fill and lock parts of this same content. A term-construction task
locks the judgment's type and leaves its term empty. A type-inference task locks
the expression and leaves its type empty. Inference examples leave the rule and
conclusion term for the player to construct. Judgments and rules contain ordered `CONTEXT0`, `CONTEXT1`, ... slots for `tt_binding` declarations. Right-click to add or remove declarations; later declarations and the body can use earlier names. Local references retain stable lexical IDs through locale changes and sharing.
Preset goals and required constructions are represented by frozen cards, including the ordinary applications headed by `ind_unit` in L10. The checker reads the cards themselves in both modes; preset containers have no hidden variables or conditions. Dedicated eliminator cards and conversion menus are removed; the underlying primitive computation rules remain in the checker.

Custom problems allow any supported content. Right-click a block to freeze or
unfreeze it when authoring a puzzle; freezing survives saving and sharing.
A frozen block cannot be edited, detached, replaced, or deleted through its parent.
Freezing a block leaves its children independently editable, so authors can freeze
given content while keeping nested answer slots available. Plain expressions are inferred;
judgments supply an expected type for constructions such as lambdas and pairs.
When multiple problems exist, select the one to check. Older `tt_answer` and
requirement/submission workspaces migrate to the single-entry representation.

Every preset provides **View answer** below its description. It temporarily fills the main canvas with a complete checked answer. The button changes to **Back to work**, which restores the player’s exact blocks, notes, and view. Answer blocks use the existing inspection and editing tools. Answer-mode URLs also retain the original work, so reloading still lets the player return to it.

Problem guides open with a short goal and, for many lessons, a few numbered steps; deeper detail is in a collapsed “More detail” / “详细一点” section inside the guide card that can be expanded (for example reading Γ/⊢ in L0 or the J primer in L21, and the deep proof sections of the Identity & equivalence guides). Identity & equivalence guides open with `目标：` / `Goal:` rather than the full construction. Answer mode switches the same tutorial card to a solution walkthrough, explaining the construction and why each step is valid. Personal notes remain separate.

Run `node tools/browser/answers-test.js` to verify the exposed answer previews.

## Lexical binding module (LBM)

Blockly's built-in variables (workspace-global) are not used. Each binder writes its uid into `ttBinds` during `init`:

```js
ttBinds = { DOM: [], BODY: ['b<blockId>:x'] }
```

The variable block's dropdown walks up the ancestor chain, and **only binders whose path goes through that input slot** appear - so `x` is not visible in the `A` slot of `Pi (x : A) -> B`.

Six layers of defense:

1. Variable blocks have only an output, so they cannot stand alone as statements;
2. The dropdown filters by real scope;
3. After moves/creates/deletes, references are revalidated; stale variables get a warning icon and turn gray;
4. Elaboration produces de Bruijn indices, and a missing binder reports `E_SCOPE` (no silent rebinding);
5. Copying a whole subtree remaps references only to binders created in that same copy; moving a reference outside its scope remains an error;
6. New binders avoid outer variables with the same name by default (if `x` already exists outside, a new lambda is called `y`); manually renaming to a duplicate is rejected.

## Type checking

`check` / `infer` bidirectional + NbE:

- Values: `Pi/Sigma/Lam/Pair/Neutral...`; the context stores **values**, with no substitution;
- `conv` performs beta/iota/delta + eta (Pi, Sigma);
- `lambda`, `pair`, `refl`, `if`, and `absurd` are accepted only in check mode, matching MLTT;
- Hole `?` records the goal type and local context;
- No cumulativity; `Type 0 : Type 1`.

## Levels

The selector offers six series in recommended order, with step numbers in the option labels. The header selector moves between series, series remember their last lesson, previous/next stay within the current series, and workshop lessons offer **Return to journey**. The guidance is informational: any series can be opened at any time, with no hard gating. **Identity & equivalence** is the capstone intended after Dependent types.

| Step | Series | Lessons | Covers |
|---|---|---|---|
| 1 | Journey | 12 | variables, functions, β-computation, unit introduction and elimination/computation, empty elimination, products and dependent pairs, Sigma elimination, and equality introduction |
| 2 | Function workshop | 7 | scope, nested application, currying and partial application, type inference, composition, and η |
| 3 | Numbers & induction | 5 | natural numbers, recursion, δ-computation, the induction step, and the raw `ind_nat` eliminator (proving `Id ℕ (add n 0) n`) |
| 4 | Logic workshop | 14 | implication, conjunction, truth, falsehood, negation, triple negation, and the R0/R1 inference cards |
| 5 | Dependent types | 9 | dependent application (`L7`), type families, Π construction, polymorphic identity, raw `ind_sigma`, universes, types-as-terms, transport, and transitivity with J |
| 6 | Identity & equivalence | 13 | path symmetry, transitivity, and congruence; the there-and-back path lemma; proposition-to-contractible and contractible-to-proposition; advanced paths in contractible types; propositions are sets; product-swap, curry, and product-with-unit equivalences; then the advanced code family for natural number equality and the Nat-sethood final challenge, proved via `eqb`, `code`, and `encode`/`decode` |

The Journey is the spine along the recommended path **Journey** → **Function workshop** → **Numbers & induction** → **Logic workshop** → **Dependent types** → **Identity & equivalence**. The workshop panel's series guide line has the form `Step N / 6 · Name — topic` (`第 N 步 / 6 · 名称 — 主题` in Chinese), for example `Step 1 / 6 · Journey — judgments, functions, and equality`. When prerequisite series have not yet been visited, the line begins with `⚠` and adds one parenthetical after the series name, `(Recommended after: …)` / `（建议先完成：…）`; each prerequisite is listed once and the trailing topic stays description-only. Function workshop, Numbers & induction, and Logic workshop require Journey; Dependent types requires Journey, Numbers & induction, and Logic workshop; Identity & equivalence requires Dependent types. The **Explore** links in the workshop panel and win screen follow the same path: L1 and L3 point to Function workshop; L15 and `journey_eta_fun` to Numbers & induction; `journey_ind_nat` to Logic workshop; R1 to Dependent types; and L21 to Identity & equivalence.

The Identity & equivalence cards define `isContr A` as `Σ a : A. Π x : A. Id A a x`, `isProp A` as `Π x y : A. Id A x y`, and `isSet A` as `Π x y : A. isProp (Id A x y)`. The series defines an equivalence as a quasi-inverse: a function, an inverse, and two pointwise homotopies.

All 60 exposed lessons include bilingual progressive hints, separate bilingual problem guides, and solution walkthroughs. Their canvases use the same editable blocks as the custom canvas; the only exception is the preset equation card used by the computation lessons, which custom mode does not offer. Internal IDs remain stable for sharing. The catalog has 64 level objects: 60 exposed and four hidden. L10 and L18 are older lessons; `logic_double_neg` and `logic_and_curry` are hidden duplicate drafts. These four are not listed in any series but remain loadable by direct URL; the “Earlier levels” entry appears when one is open.

The table below lists the historical L0-L22 IDs for reference; R0 and R1 remain the stable inference-card IDs. The Identity & equivalence series instead uses these descriptive IDs in series order: `id_sym`, `id_trans`, `id_cong`, `id_sym_trans`, `prop_contr`, `contr_prop`, `contr_path`, `prop_set`, `swap_equiv`, `curry_equiv`, `prod_unit`, `nat_code_prop`, and `nat_set`. `contr_path` and `nat_code_prop` are labeled `(advanced)` / `（进阶）`, and `nat_set` is labeled `(final challenge)` / `（最终挑战）`. Several lessons ship partial scaffolds (`scaffoldPaths`) that pre-fill their outer structure while leaving key slots for the player to complete, including the advanced and final-challenge levels. Curated lessons also use descriptive IDs: `L12` (product introduction) and `journey_pair` (dependent pairs) are distinct lessons.

Historical IDs also appear in the later series: `L2`, `L4`, `L5`, and `L6` in Function workshop; `L7`, `L14`, `L16`, `L17`, `L19`, `L20`, and `L21` in Dependent types; and `L22`, `R0`, and `R1` in Logic workshop.

On small screens settings fold into a menu, and the workshop panel starts collapsed to preserve canvas space. Phones use a Blocks drawer; the shelf stays expanded on wider screens. Run `npm run test:journey:ui` for lesson, navigation, series-guide, hint, and responsive checks.

R0 (“Your first inference”) starts with an inference card inside the submission
entry. Fill its premise slots with `f` and `x`, choose `Π-elim` beside the line,
and construct `f x` in the conclusion judgment whose target type `B` is locked.
R1 uses explicit judgment cards as premises: fill the first with `f` and the
second with `x`; the rule and conclusion are filled in the same way. The shared context is constructed above the rule from public declaration cards. Every blank is a connectable input.

Premises and conclusions accept terms or nested judgments. Rules can be nested;
they elaborate to ordinary MLTT applications, so type, scope, and normalization
checks all use the same checker. The older duplicate inference block name remains
readable in saved workspaces; only the unified card appears in the library.

Right-click a premise list or condition list to add, remove, or reorder entries. Removed filled entries return to the canvas. Lists support zero or more entries (up to 64); Π-elim requires exactly two premises, while applying a theorem accepts as many arguments as its type permits.

Run `node test/contexts.js`, `node tools/browser/context-freeze-test.js`, and `node tools/browser/parity-test.js` for contexts, freezing, and every exposed preset/custom equivalence check.

| Historical ID | Goal | New blocks |
|---|---|---|
| 0 | `x : A |- x : A` | local variables (LBM) |
| 1 | `A -> A` | lambda |
| 2 | `x : A |- B -> A` | lambda, outer variables |
| 3 | `f : A->B, x : A |- B` | application |
| 4 | `f : A->B->C, x : A, y : B |- C` | two applications |
| 5 | `f : A->B->C, x : A |- B -> C` | currying, partial application |
| 6 | `f : A->B, x : A |- f x : ?` | type inference (answer is a type) |
| 7 | `f : (x:A) -> B x, a : A |- f a : ?` | Pi application inference |
| 8 | `|- star : 1` | unit introduction |
| 9 | `C : 1->Type, u : 1, c : C star |- C u` | unit elimination (`ind_unit`) |
| 10 | `C : 1->Type, c : C star |- C star` | unit computation (`ind_unit star C c = c`) |
| 11 | `A : Type, e : 0 |- A` | empty elimination (`absurd`) |
| 12 | `a : A, b : B |- A x B` | product introduction (`pair`) |
| 13 | `|- (Sigma x : A. B x) -> A` | Sigma elimination (`ind_sigma`, fst) |
| 14 | `|- (A x B) -> B` | Sigma elimination (`ind_sigma`, snd) |
| 15 | `|- refl : Id A a a` | identity introduction (`refl`) |
| 16 | `|- Type 0 : Type 1` | universe (`Type`) |
| 17 | `Pi A:Type. A -> A` (polymorphic identity) | Pi type (dependent codomain) |
| 18 | `Id Nat (add 2 2) 4` | delta-reduction |
| 19 | `B y` (transport) | J |
| 20 | `Pi A:Type. Id Type A A` | universes |
| 21 | `Id A x z` (transitivity) | two Js |
| 22 | `not not not P -> not P` (triple negation) | negation as `P -> 0` |

Levels provide direct checking and series navigation, with no star ratings. In the workshop panel, **Show hint** reveals one progressive hint at a time and shows next/total progress (for example, `Show hint 1/3`); after the final hint it reads `All hints shown` and is disabled. Custom mode hides the hint controls.

## Tests

`node test/test.js` checks every reference solution, including the identity and equivalence levels, plus error paths, block scope/elaboration, NbE, and printing cases. `npm run test:all` runs the non-browser regression suite: core, declarations, custom problems, rules, containers, single-entry checking, contexts, eliminators, journey data, and identity cards/levels. Run `node test/identity.js` directly for the identity card definitions and identity-series reference solutions. Use these commands rather than fixed item counts; the suite grows with the level catalog.

`npm run test:ui` verifies language switching, unfinished/completed workspace
preservation, variable binding and hover flydowns, progress persistence and
Blockly media requests. It starts and closes its own Vite server.

## Known limitations

- No cumulativity, implicit arguments, or metavariable solving;
- No function extensionality, K, UIP, or univalence; the identity and equivalence lessons work without them, and `isSet Nat` is proved through `eqb`, `code`, and `encode`/`decode`, not Hedberg;
- J takes an explicit motive term, but the rule fixes the motive's type to `Π y : A. Id A a y → Type 0`; the eliminator's universe level is not selectable, and the block exposes only `A`'s universe field;
- Copy/paste relies on name fallback, so extreme same-name cases may rebind;
- Custom workspaces persist locally; ordinary level reloads retain the selected level,
  while mode switches also preserve the unfinished level workspace;
- Custom card authoring does not currently offer the equation card used by the preset
  computation lessons;
- Complex blocks such as J may still require manual zooming on very small screens; the canvas auto-fits level content on load and resize (until the user pans or zooms), the block shelf becomes a drawer below 600px, and tutorial guides are clamped. This is responsive layout, not full mobile support.

## GitHub Pages

The `CI and versioned releases` workflow checks pushes, pull requests, and manual runs: dependency installation, ESLint, core tests, release archive tests, a production build, and browser regressions at the actual versioned subpath. The first release is **0.0.1**.

Successful runs on `main` publish the tested build as `v<package.json version>` on GitHub Releases, with `mltt-workshop-<version>.zip` and a checksum/commit manifest. Versions 0.0.1 and 0.0.2 retain their original tar.gz archives. They then assemble **every published release** into one Pages site:

- `/v/0.0.1/`, `/v/0.0.2/`, ... select independent, fixed builds, referencing their exact resources.
- The project root redirects to the newest stable release (or the newest prerelease when no stable version exists). Old unversioned query strings and hashes are discarded.
- `versions.json` lists the versions the site serves. Share links retain their `/v/<version>/` path, for both preset levels and compressed custom sessions.
- Drafts, notes, progress, and the selected mode use version-specific local storage. Development storage is separate; the language preference is shared.

New portable builds share identical scripts and styles by SHA-256 under `/shared/assets/`,
and identical Blockly media directories under `/shared/media/`. Blockly dependencies
are bundled separately from application code, so game changes can reuse the large
dependency bundle. Shared paths contain content hashes and are never replaced by
a different version's content. Release ZIPs remain complete and independent.
CI's tested-build artifacts expire after 7 days, and the Pages artifact after 1 day;
published Release archives remain available for rebuilding historical versions.

To publish an update, run `npm version patch --no-git-tag-version` (or set a desired SemVer version), commit both package manifests, and push to `main`. CI creates the tag from the exact tested commit. **Keeping the same version runs checks but reuses the previously published build; it does not replace that release.** A new version must be above all published versions. Prereleases such as `0.0.2-beta.1` are supported.

Publishing first creates a draft and uploads its archive before making it public. An interrupted draft can be repaired by rerunning its original workflow. Once published, version assets are never overwritten. If only Pages deployment failed, rerunning reuses the release archives and rebuilds the complete site. Missing or corrupted archives stop deployment rather than silently dropping a historical version.

`npm run test:release` checks release policy, interrupted drafts, checksums, and multi-version assembly. `npm run test:release:ui` builds two independent test versions, verifies the root redirect and versioned share reload, and checks that their saved drafts remain separate.

A repository administrator must enable **Settings → Pages → Build and deployment → Source: GitHub Actions** before the first deployment. Private repositories also need a GitHub plan that supports Pages. The workflow can be started again from Actions with **Run workflow** after enabling Pages. No repository visibility changes or personal access token secrets are required.

Vite uses a relative base (`./`), so generated assets and Blockly media work under the repository subpath as well as at a domain root.
