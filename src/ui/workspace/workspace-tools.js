/* Workspace presentation, block serialization, and lexical-reference feedback. */
// ---------- Theme ----------
export function makeTheme() {
  const base = (Blockly.Themes && Blockly.Themes.Classic) || undefined;
  return Blockly.Theme.defineTheme('mlttLight', {
    base,
    componentStyles: {
      workspaceBackgroundColour: '#eceff4',
      toolboxBackgroundColour: '#e5e9f0',
      toolboxForegroundColour: '#2e3440',
      flyoutBackgroundColour: '#e5e9f0',
      flyoutForegroundColour: '#2e3440',
      flyoutOpacity: 1,
      scrollbarColour: '#81a1c1',
      scrollbarOpacity: 0.6,
      insertionMarkerColour: '#5e81ac',
      insertionMarkerOpacity: 0.35,
      cursorColour: '#5e81ac',
    },
    fontStyle: { family: 'ui-sans-serif, system-ui, -apple-system, "PingFang SC", "Noto Sans SC", sans-serif', size: 14 },
  });
}

// ---------- Blocks -> JSON ----------
export function toJson(b) {
  if (b.type === 'tt_card') return { type: 'tt_symbol', id: b.id, fields: { REF: b.getFieldValue('CARD') }, inputs: {} };
  const j = { type: b.type, id: b.id, fields: {}, inputs: {} };
  if (b.ttEntryVersion === 2) j.entryVersion = 2;
  if (['tt_rule_app', 'tt_rule_judgments'].includes(b.type)) j.premiseCount = b.ttPremiseCount ?? b.ttItemCount ?? 2;
  if (b.ttContexts) j.contextCount = b.ttContexts.count;
  if (b.ttBinds) { j.binds = b.ttBinds; j.names = {}; }
  for (const inp of b.inputList) {
    for (const f of inp.fieldRow) if (f.name) j.fields[f.name] = f.getValue();
    if (inp.connection) {
      const t = inp.connection.targetBlock();
      if (t) j.inputs[inp.name] = toJson(t);
    }
  }
  if (b.ttBinds && b.ttNameFields) {
    for (const uids of Object.values(b.ttBinds)) {
      for (const uid of uids) {
        const fname = b.ttNameFields[uid];
        j.names[uid] = fname ? (b.getFieldValue(fname) || 'x') : 'x';
      }
    }
  }
  return j;
}
export function createVariableTools({ getWorkspace, getBusy, setBusy }) {
  const t = window.I18N.t;
  function remapCreatedBindings(ids = []) {
    const created = new Set(ids);
    for (const id of ids) {
      const block = getWorkspace().getBlockById(id);
      if (block?.type !== 'tt_var') continue;
      const reference = window.LBM.decodeRef(block.getFieldValue('REF'));
      const bindings = window.LBM.bindersInScope(block);
      if (!reference.uid || bindings.some(binding => binding.uid === reference.uid)) continue;
      // Copy/paste regenerates block IDs. Only references and binders created in
      // this same subtree may be rebound; ordinary scope escapes remain errors.
      const binding = bindings.find(binding => binding.name === reference.name && created.has(binding.block.id));
      if (binding) block.setFieldValue(window.LBM.encodeRef(binding.uid, binding.name), 'REF');
    }
  }
  // ---------- Local variable validation ----------
  /** Binders avoid outer names by default; rename automatically on conflict. */
  function refreshBinderNames() {
    for (const b of getWorkspace().getAllBlocks(false)) {
      if (!b.ttBinds || !b.ttNameFields || b.ttContextDisplay || window.BlockFreeze.isFrozen(b)) continue;
      const outer = window.LBM.bindersInScope(b);
      if (!outer.length) continue;
      const used = new Set(outer.map((o) => o.name));
      for (const uids of Object.values(b.ttBinds)) {
        for (const uid of uids) {
          const fname = b.ttNameFields[uid];
          if (!fname || !b.getField(fname)) continue;
          const cur = b.getFieldValue(fname);
          if (!used.has(cur)) { used.add(cur); continue; }
          const fresh = window.LBM.nextBinderName(cur, used);
          used.add(fresh);
          b.setFieldValue(fresh, fname);
        }
      }
    }
  }

  function refreshVars() {
    if (!getWorkspace() || getBusy()) return;
    setBusy(true);
    try {
      refreshBinderNames();
      for (const b of getWorkspace().getBlocksByType('tt_var', false)) {
        const f = b.getField('REF');
        if (!f) continue;
        let ref = window.LBM.decodeRef(f.getValue());
        const list = window.LBM.bindersInScope(b);
        // Empty reference: bind by saved name when possible, otherwise to the nearest binder.
        if (!ref.uid && list.length) {
          const target = (ref.name && list.find((x) => x.name === ref.name)) || list[0];
          f.setValue(window.LBM.encodeRef(target.uid, target.name));
          ref = { uid: target.uid, name: target.name };
        }
        const found = list.find((x) => x.uid === ref.uid) ||
          (ref.name ? list.find((x) => x.name === ref.name) : null);
        if (found) {
          b.setWarningText(null);
          b.setColour(window.BlockPalette.variables);
          b.setTooltip(t('variable', { name: found.name, binder: found.block.type || 'binder' }));
        } else if (ref.uid || ref.name) {
          b.setWarningText(t('scope', { name: ref.name || '?' }));
          b.setColour(window.BlockPalette.invalid);
        }
        try { f.forceRerender(); } catch (e) { /* older API */ }
      }
    } finally {
      setBusy(false);
    }
  }

  function highlightBinderFor(id) {
    if (!id || !getWorkspace()) return;
    const b = getWorkspace().getBlockById(id);
    if (!b || b.type !== 'tt_var') return;
    const ref = window.LBM.decodeRef(b.getFieldValue('REF'));
    const found = window.LBM.findBinder(b, ref.uid);
    if (found && found.block) {
      try { getWorkspace().highlightBlock(found.block.id); } catch (e) {}
      setTimeout(() => { try { getWorkspace().highlightBlock(null); } catch (e) {} }, 1200);
    }
  }
  return { refreshVars, highlightBinderFor, remapCreatedBindings };
}
