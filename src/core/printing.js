/* Formatting for core terms and semantic values. */
'use strict';

// Eliminator notation has a single owner so block labels and printed terms cannot drift.
const ELIMINATOR_TEXT = {
  ind_nat: 'ind_{ℕ}', ind_unit: 'ind_{1}', ind_sigma: 'ind_{Σ}', J: 'ind_{=}',
};
const ELIMINATOR_TEX = {
  ind_nat: '\\mathsf{ind}_{\\mathbb{N}}', ind_unit: '\\mathsf{ind}_{1}',
  ind_sigma: '\\mathsf{ind}_{\\Sigma}', J: '\\mathsf{ind}_{=}',
};

// Check precisely whether de Bruijn index target is used (shift +1 through an inner binder).
// Motives and steps are themselves lambdas, so they are visited at the current target and
// their own binders are counted exactly once by the 'lam' case.
function usesFree(tm, target) {
  if (!tm || typeof tm !== 'object') return false;
  switch (tm.t) {
    case 'var': return tm.i === target;
    case 'pi': case 'sigma': return usesFree(tm.dom, target) || usesFree(tm.cod, target + 1);
    case 'lam': return (tm.ty ? usesFree(tm.ty, target) : false) || usesFree(tm.body, target + 1);
    case 'app': return usesFree(tm.f, target) || usesFree(tm.a, target);
    case 'pair': return usesFree(tm.a, target) || usesFree(tm.b, target);
    case 'fst': case 'snd': return usesFree(tm.p, target);
    case 'suc': return usesFree(tm.n, target);
    case 'id': return usesFree(tm.ty, target) || usesFree(tm.l, target) || usesFree(tm.r, target);
    case 'natrec': return usesFree(tm.n, target) || usesFree(tm.mot, target) ||
      usesFree(tm.z, target) || usesFree(tm.s, target);
    case 'unitrec': return usesFree(tm.u, target) || usesFree(tm.mot, target) || usesFree(tm.base, target);
    case 'sigind': return usesFree(tm.p, target) || usesFree(tm.mot, target) || usesFree(tm.step, target);
    case 'if': return usesFree(tm.b, target) || usesFree(tm.x, target) || usesFree(tm.y, target);
    case 'absurd': return usesFree(tm.e, target);
    case 'J': return usesFree(tm.a, target) || usesFree(tm.mot, target) ||
      usesFree(tm.d, target) || usesFree(tm.b, target) || usesFree(tm.p, target);
    case 'annot': return usesFree(tm.term, target) || usesFree(tm.ty, target);
    default: return false;
  }
}
function usesVar0(tm) { return usesFree(tm, 0); }

(function (global, factory) {
  factory.usesFree = usesFree;
  factory.usesVar0 = usesVar0;
  factory.ELIMINATOR_TEXT = ELIMINATOR_TEXT;
  factory.ELIMINATOR_TEX = ELIMINATOR_TEX;
  if (typeof module === 'object' && module.exports) module.exports = factory;
  global.MLTTCreatePrinting = factory;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (runtime) {
  const { quote } = runtime;

  // ---------------- Pretty printing ----------------
  const PREC = { atom: 0, app: 1, arrow: 2, lam: 3 };

  function names(ctx) { return ctx.map((c) => c.name); }

  function precOf(tm) {
    switch (tm.t) {
      case 'app': case 'lam': return 1;
      case 'pi': case 'sigma': return 2;
      // Prefix constructors print like applications, so they need parentheses
      // when they are used as an argument (minimum precedence 2). Numeric suc
      // literals remain atomic, and top-level printing is unchanged.
      case 'suc': return natLit(tm) === null ? 1 : 0;
      case 'fst': case 'snd': case 'absurd':
      case 'natrec': case 'unitrec': case 'sigind': case 'if': case 'J':
      case 'id': return 1;
      case 'U': return tm.l === 0 ? 0 : 1;
      default: return 0;
    }
  }
  function show(ctx, tm, min) {
    const s = showRaw(ctx, tm);
    return (min && precOf(tm) > 0 && precOf(tm) < min) ? '(' + s + ')' : s;
  }

  function showRaw(ctx, tm) {
    switch (tm.t) {
      case 'var': {
        const k = ctx.length - 1 - tm.i;
        return (k >= 0 && ctx[k] && ctx[k].name) ? ctx[k].name : ('x' + tm.i);
      }
      case 'ref': return tm.name;
      case 'const': return tm.name;
      case 'symbol': return ELIMINATOR_TEXT[tm.name] || tm.name;
      case 'U': return tm.l === 0 ? 'Type' : 'Type ' + tm.l;
      case 'nat': return 'ℕ';
      case 'bool': return 'Bool';
      case 'empty': return '𝟘';
      case 'unit': return '𝟙';
      case 'zero': return '0';
      case 'suc': {
        const lit = natLit(tm);
        if (lit !== null) return String(lit);
        return 'suc ' + show(ctx, tm.n, 2);
      }
      case 'true': return 'true';
      case 'false': return 'false';
      case 'star': return '★';
      case 'refl': return 'refl';
      case 'pi': {
        if (tm.cod.t === 'empty') {
          const d = tm.dom;
          const needParen = (d.t === 'pi' && d.cod.t !== 'empty') || d.t === 'app' || d.t === 'lam';
          return '¬' + (needParen ? '(' + show(ctx, d) + ')' : show(ctx, d));
        }
        if (!usesVar0(tm.cod)) {
          const d = tm.dom;
          const isNeg = d.t === 'pi' && d.cod.t === 'empty';
          // Arrow is sugar, but cod still lives under the inner binder, so add a name layer when printing.
          return show(ctx, d, isNeg ? 2 : 3) + ' → ' +
            show(ctx.concat([{ name: tm.name || '_' }]), tm.cod, 2);
        }
        const nm = tm.name || 'x';
        return 'Π ' + nm + ' : ' + show(ctx, tm.dom, 3) + '. ' + show(ctx.concat([{ name: nm }]), tm.cod);
      }
      case 'sigma': {
        if (!usesVar0(tm.cod)) {
          return show(ctx, tm.dom, 3) + ' × ' +
            show(ctx.concat([{ name: tm.name || '_' }]), tm.cod, 2);
        }
        const nm = tm.name || 'x';
        return 'Σ ' + nm + ' : ' + show(ctx, tm.dom, 3) + '. ' + show(ctx.concat([{ name: nm }]), tm.cod);
      }
      case 'lam': {
        const nm = tm.name || 'x';
        const ann = tm.ty ? ' : ' + show(ctx, tm.ty) : '';
        return 'λ' + nm + ann + '. ' + show(ctx.concat([{ name: nm }]), tm.body);
      }
      case 'app': return show(ctx, tm.f, 1) + ' ' + show(ctx, tm.a, 2);
      case 'pair': return '⟨' + show(ctx, tm.a) + ', ' + show(ctx, tm.b) + '⟩';
      case 'fst': return 'fst ' + show(ctx, tm.p, 2);
      case 'snd': return 'snd ' + show(ctx, tm.p, 2);
      case 'id': return 'Id ' + show(ctx, tm.ty, 3) + ' ' + show(ctx, tm.l, 2) + ' ' + show(ctx, tm.r, 2);
      case 'natrec': {
        const nm = tm.mot.name || 'm';
        return 'ind_{ℕ} ' + show(ctx, tm.n, 2) + ' [' + nm + '. ' + show(ctx.concat([{ name: nm }]), tm.mot.body) + '] ' +
          show(ctx, tm.z, 2) + ' [' + show(ctx, tm.s) + ']';
      }
      case 'if': return 'ind_{Bool} ' + show(ctx, tm.b) + ' then ' + show(ctx, tm.x) + ' else ' + show(ctx, tm.y);
      case 'absurd': return 'ind_{0} ' + show(ctx, tm.e, 2);
      case 'unitrec': return 'ind_{1} ' + show(ctx, tm.u, 2) + ' ' + show(ctx, tm.mot, 2) + ' ' + show(ctx, tm.base, 2);
      case 'sigind': return 'ind_{Σ} ' + show(ctx, tm.p, 2) + ' ' + show(ctx, tm.mot, 2) + ' ' + show(ctx, tm.step, 2);
      case 'J': return 'ind_{=}(' + show(ctx, tm.a) + '; ' + show(ctx, tm.mot) + '; ' + show(ctx, tm.d) + '; ' +
        show(ctx, tm.b) + '; ' + show(ctx, tm.p) + ')';
      case 'annot': return '(' + show(ctx, tm.term) + ' : ' + show(ctx, tm.ty) + ')';
      case 'hole': return '?';
      default: return '<?>';
    }
  }

  const TEX_SPECIAL = /[\\{}$&#^_%~]/g;
  const texEscape = (s) => String(s).replace(TEX_SPECIAL, (c) => '\\' + c);
  const texName = (s) => '\\mathit{' + texEscape(s) + '}';
  const texParen = (s) => '\\left(' + s + '\\right)';

  function showTex(ctx, tm, min) {
    const s = showTexRaw(ctx, tm);
    return (min && precOf(tm) > 0 && precOf(tm) < min) ? texParen(s) : s;
  }

  function showTexRaw(ctx, tm) {
    const show = (t, m) => showTex(ctx, t, m);
    const showIn = (names, t, m) => showTex(ctx.concat(names), t, m);
    switch (tm.t) {
      case 'var': {
        const k = ctx.length - 1 - tm.i;
        return texName((k >= 0 && ctx[k] && ctx[k].name) ? ctx[k].name : ('x' + tm.i));
      }
      case 'ref': case 'const': return texName(tm.name);
      case 'symbol': return ELIMINATOR_TEX[tm.name] || texName(tm.name);
      case 'U': return tm.l === 0 ? '\\mathsf{Type}' : '\\mathsf{Type}_{' + tm.l + '}';
      case 'nat': return '\\mathbb{N}';
      case 'bool': return '\\mathsf{Bool}';
      case 'empty': return '\\mathbb{0}';
      case 'unit': return '\\mathbb{1}';
      case 'zero': return '0';
      case 'suc': {
        const lit = natLit(tm);
        if (lit !== null) return String(lit);
        return '\\mathsf{suc}\\,' + show(tm.n, 2);
      }
      case 'true': return '\\mathsf{true}';
      case 'false': return '\\mathsf{false}';
      case 'star': return '\\star';
      case 'refl': return '\\mathsf{refl}';
      case 'pi': {
        if (tm.cod.t === 'empty') {
          const d = tm.dom;
          const needParen = (d.t === 'pi' && d.cod.t !== 'empty') || d.t === 'app' || d.t === 'lam';
          return '\\neg ' + (needParen ? texParen(show(d)) : show(d));
        }
        if (!usesVar0(tm.cod)) {
          const d = tm.dom;
          const isNeg = d.t === 'pi' && d.cod.t === 'empty';
          return show(d, isNeg ? 2 : 3) + ' \\to ' +
            showIn([{ name: tm.name || '_' }], tm.cod, 2);
        }
        const nm = tm.name || 'x';
        return '\\Pi\\, ' + texName(nm) + ' : ' + show(tm.dom, 3) + '.\\; ' +
          showIn([{ name: nm }], tm.cod);
      }
      case 'sigma': {
        if (!usesVar0(tm.cod)) {
          return show(tm.dom, 3) + ' \\times ' +
            showIn([{ name: tm.name || '_' }], tm.cod, 2);
        }
        const nm = tm.name || 'x';
        return '\\Sigma\\, ' + texName(nm) + ' : ' + show(tm.dom, 3) + '.\\; ' +
          showIn([{ name: nm }], tm.cod);
      }
      case 'lam': {
        const nm = tm.name || 'x';
        const ann = tm.ty ? ' : ' + show(tm.ty) : '';
        return '\\lambda ' + texName(nm) + ann + '.\\; ' +
          showIn([{ name: nm }], tm.body);
      }
      case 'app': return show(tm.f, 1) + '\\, ' + show(tm.a, 2);
      case 'pair': return '\\langle ' + show(tm.a) + ', ' + show(tm.b) + ' \\rangle';
      case 'fst': return '\\mathsf{fst}\\, ' + show(tm.p, 2);
      case 'snd': return '\\mathsf{snd}\\, ' + show(tm.p, 2);
      case 'id': return '\\mathsf{Id}_{' + show(tm.ty, 3) + '}(' + show(tm.l, 2) + ', ' + show(tm.r, 2) + ')';
      case 'natrec': {
        const nm = tm.mot.name || 'm';
        return '\\mathsf{ind}_{\\mathbb{N}}\\, ' + show(tm.n, 2) + '\\, [\\,' + texName(nm) + '.\\; ' +
          showIn([{ name: nm }], tm.mot.body) + '\\,],\\; ' + show(tm.z, 2) + '\\, [\\,' + show(tm.s) + '\\,]';
      }
      case 'if': return '\\mathsf{ind}_{\\mathsf{Bool}}\\, ' + show(tm.b) + '\\; \\mathsf{then}\\; ' + show(tm.x) + '\\; \\mathsf{else}\\; ' + show(tm.y);
      case 'absurd': return '\\mathsf{ind}_{0}\\, ' + show(tm.e, 2);
      case 'unitrec': return '\\mathsf{ind}_{1}\\, ' + show(tm.u, 2) + '\\, ' + show(tm.mot, 2) + '\\, ' + show(tm.base, 2);
      case 'sigind': return '\\mathsf{ind}_{\\Sigma}\\, ' + show(tm.p, 2) + '\\, ' + show(tm.mot, 2) + '\\, ' + show(tm.step, 2);
      case 'J': return '\\mathsf{ind}_{=}(' + show(tm.a) + '; ' + show(tm.mot) + '; ' + show(tm.d) + '; ' +
        show(tm.b) + '; ' + show(tm.p) + ')';
      case 'annot': return '(' + show(tm.term) + ' : ' + show(tm.ty) + ')';
      case 'hole': return '\\mathord{?}';
      default: return '\\langle ? \\rangle';
    }
  }

  function showValTex(ctx, v) { return showTex(ctx, quote(ctx.length, v)); }

  function natLit(tm) {
    let n = 0, t = tm;
    while (t && t.t === 'suc') { n++; t = t.n; }
    return t && t.t === 'zero' ? n : null;
  }

  function showVal(ctx, v) { return show(ctx, quote(ctx.length, v)); }


  return {
    show, showVal, showTex, showValTex,
    usesFree, usesVar0,
    ELIMINATOR_TEXT, ELIMINATOR_TEX,
  };
});
