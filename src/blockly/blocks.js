/* Blockly block definitions; scope.js supplies binding and field helpers. */
(function (global) {
  'use strict';
  const B = global.Blockly;
  if (!B) return;
  const P = global.BlockPalette;
  const M = global.mathField;
  const t = global.I18N.t;
  if (!global.BlockBinding) throw new Error('Load scope.js before blocks.js');
  if (!global.MLTTCreatePrinting) throw new Error('Load core/printing.js before blocks.js');
  const { declareBinder, nameField } = global.BlockBinding;
  const { FieldBinderRef, FieldLocalVar } = global;
  // Labels come from the printing layer so block notation and printed terms cannot drift.
  const { ELIMINATOR_TEX, ELIMINATOR_TEXT } = global.MLTTCreatePrinting;
  for (const [type, name] of Object.entries(global.MLTT.eliminatorBlockNames)) {
    B.Blocks[type] = {
      init() {
        this.ttEliminator = name;
        const tex = ELIMINATOR_TEX[name] || name;
        const label = ELIMINATOR_TEXT[name] || name;
        const input = this.appendDummyInput().appendField(M(tex, label));
        if (['ind_sigma', 'J'].includes(name)) input.appendField('A : Type').appendField(new B.FieldNumber(0, 0, Infinity, 1), 'A_LEVEL');
        if (name === 'ind_sigma') input.appendField('B(a) : Type').appendField(new B.FieldNumber(0, 0, Infinity, 1), 'B_LEVEL');
        this.setOutput(true, null); this.setColour('#d7ccc8');
        this.setTooltip(() => global.MLTT.showVal([], global.MLTT.infer([], global.MLTT.eliminatorTerm(name, undefined,
          [Number(this.getFieldValue('A_LEVEL') || 0), Number(this.getFieldValue('B_LEVEL') || 0)]))));
      },
    };
  }

  // ================= Blocks =================

  // Variable
  const workshopText = (zh, en) => global.I18N.locale === 'zh-CN' ? zh : en;
  class FieldSymbolRef extends global.BlocklyMathDropdown {
    constructor() {
      super(() => {
        const symbols = global.GAME_SYMBOLS || [];
        return symbols.length ? symbols.map(s => [s.name, s.id]) : [['∅', '']];
      });
    }
    doClassValidation_(value) { return typeof value === 'string' ? value : null; }
    getText_() {
      const id = this.getValue();
      const found = (global.GAME_SYMBOLS || []).find(s => s.id === id);
      return found ? found.name : (id ? '⚠ ' + workshopText('已删除', 'removed') : '∅');
    }
  }
  B.Blocks['tt_symbol'] = {
    init() {
      this.appendDummyInput().appendField(new FieldSymbolRef(), 'REF');
      this.setOutput(true, null);
      this.setColour(P.variables);
      this.setTooltip(workshopText('引用自定义声明；重命名后仍引用同一声明。', 'Reference a declaration by its stable identity.'));
    }
  };
  B.Blocks['tt_declare'] = {
    init() {
      this.appendDummyInput()
        .appendField(new B.FieldDropdown([
          [workshopText('公理', 'Axiom'), 'axiom'],
          [workshopText('定理', 'Theorem'), 'definition'],
        ], function(value) {
          const block = this.getSourceBlock();
          if (block) block.updateDeclarationShape(value);
          return value;
        }), 'KIND')
        .appendField(new B.FieldTextInput('mySymbol'), 'NAME');
      this.appendValueInput('TYPE').appendField(M(':', ':'));
      this.appendValueInput('VALUE').appendField(M(':=', ':='));
      this.setColour(P.variables);
      this.updateDeclarationShape('axiom');
      this.setTooltip(workshopText('公理填写类型；定理还需要提供符合类型的构造。使用的公理会显示在检查结果中。', 'An axiom supplies a type; a theorem also supplies a checked construction. Axiom dependencies are tracked.'));
    },
    updateDeclarationShape(kind) {
      const input = this.getInput('VALUE');
      if (input) input.setVisible(kind === 'definition');
    },
  };

  B.Blocks['tt_var'] = {
    init() {
      this.appendDummyInput().appendField(new FieldBinderRef(''), 'REF');
      this.setOutput(true, null);
      this.setColour(P.variables);
      this.setTooltip(() => t('block.varTooltip'));
      this.ttIsVar = true;
    }
  };

  // lambda (no type slot: the checker supplies the expected type; use tt_annot for annotations)
  B.Blocks['tt_lam'] = {
    init() {
      declareBinder(this, { BODY: 'x' }, P.functions);
      this.appendDummyInput()
        .appendField(M('\\lambda', 'λ'))
        .appendField(nameField('x'), 'XNAME')
        .appendField('.');
      this.appendValueInput('BODY');
      this.setInputsInline(true);
      this.setOutput(true, null);
      this.setTooltip(() => t('block.lamTooltip'));
    }
  };

  // Pi
  B.Blocks['tt_pi'] = {
    init() {
      declareBinder(this, { BODY: 'x' }, P.functions);
      this.appendValueInput('DOM')
        .appendField(M('\\Pi\\,(', 'Π ('))
        .appendField(nameField('x'), 'XNAME')
        .appendField(M(':', ':'));
      this.appendDummyInput('PARAM_END').appendField(')');
      this.appendEndRowInput('TYPE_BREAK').setVisible(false);
      this.appendValueInput('BODY').appendField(M('\\to', '→'));
      this.setInputsInline(true);
      this.setOutput(true, null);
      this.setTooltip(() => t('block.piTooltip'));
    },
    refreshTypeLayout() {
      const width = this.inputList.filter(input => input.name !== 'TYPE_BREAK').reduce((sum, input) => sum + input.fieldRow.reduce((n, field) =>
        n + field.getSize().width + 8, 0) + (input.connection?.targetBlock()?.getHeightWidth().width || 24), 28);
      const viewWidth = this.workspace.getMetrics()?.viewWidth || 800;
      const inline = width <= Math.min(480, Math.max(260, viewWidth * 0.7));
      if (!this.inputsInline) this.setInputsInline(true);
      const lineBreak = this.getInput('TYPE_BREAK');
      if (lineBreak.isVisible() === inline) {
        lineBreak.setVisible(!inline);
        if (this.rendered) this.render();
      }
    }
  };

  // Non-dependent function type A -> B
  B.Blocks['tt_arrow'] = {
    init() {
      this.appendValueInput('DOM');
      this.appendDummyInput().appendField(M('\\to', '→'));
      this.appendValueInput('COD');
      this.setInputsInline(true);
      this.setOutput(true, null);
      this.setColour(P.functions);
      this.setTooltip(() => t('block.arrowTooltip'));
    }
  };

  // Sigma
  B.Blocks['tt_sigma'] = {
    init() {
      declareBinder(this, { BODY: 'x' }, P.sigma);
      this.appendValueInput('DOM')
        .appendField(M('\\Sigma\\,(', 'Σ ('))
        .appendField(nameField('x'), 'XNAME')
        .appendField(M(':', ':'));
      this.appendDummyInput('PARAM_END').appendField(')');
      this.appendEndRowInput('TYPE_BREAK').setVisible(false);
      this.appendValueInput('BODY').appendField(M('\\times', '×'));
      this.setInputsInline(true);
      this.setOutput(true, null);
      this.setTooltip(() => t('block.sigmaTooltip'));
    },
    refreshTypeLayout() { B.Blocks.tt_pi.refreshTypeLayout.call(this); },
  };

  // Keep each label and its value in one row, without external-input cutouts.
  function inlineRows(block) {
    const inputs = [...block.inputList];
    inputs.forEach((input, i) => {
      if (!input.connection || i === inputs.length - 1) return;
      const name = 'ROW_END_' + input.name;
      const lineBreak = block.appendEndRowInput(name);
      block.moveNumberedInputBefore(block.inputList.indexOf(lineBreak), block.inputList.indexOf(inputs[i + 1]));
    });
    block.setInputsInline(true);
  }

  // let
  B.Blocks['tt_let'] = {
    init() {
      declareBinder(this, { BODY: 'x' }, P.functions);
      this.appendDummyInput()
        .appendField(M('\\mathsf{let}', 'let'))
        .appendField(nameField('x'), 'XNAME')
        .appendField('=');
      this.appendValueInput('VALUE');
      this.appendDummyInput().appendField(M('\\mathsf{in}', 'in'));
      this.appendValueInput('BODY');
      inlineRows(this);
      this.setOutput(true, null);
      this.setTooltip(() => t('block.letTooltip'));
    }
  };

  // Given (level context)
  B.Blocks['tt_given'] = {
    init() {
      const givens = (typeof window !== 'undefined' && window.GAME_GIVENS) || [];
      const opts = givens.length
        ? givens.map((g, i) => [g.name || g.label.split(':')[0].trim(), String(i)])
        : [['∅', '0']];
      const f = new global.BlocklyMathDropdown(opts);
      this.appendDummyInput().appendField(f, 'IDX');
      this.setOutput(true, null);
      this.setColour(P.variables);
      this.setTooltip(() => givens[Number(this.getFieldValue('IDX'))]?.label || t('block.givenTooltip'));
    }
  };

  // problems.js installs the unified tt_problem and legacy tt_answer definitions.

  // Simple blocks (JSON)
  const simpleBlocks = [
    {
      type: 'tt_app', message0: '%1 %2',
      args0: [{ type: 'input_value', name: 'F' }, { type: 'input_value', name: 'A' }],
      inputsInline: true, output: null, category: 'functions',
      tooltipKey: 'appTooltip'
    },
    {
      type: 'tt_pair', output: null, category: 'sigma', tooltipKey: 'pairTooltip',
      parts: [
        { tex: '\\langle', label: '⟨' },
        { input: 'A' },
        { tex: ',', label: ',' },
        { input: 'B' },
        { tex: '\\rangle', label: '⟩' }
      ]
    },
    {
      type: 'tt_fst', output: null, category: 'sigma',
      parts: [{ tex: '\\mathsf{fst}', label: 'fst' }, { input: 'P' }]
    },
    {
      type: 'tt_snd', output: null, category: 'sigma',
      parts: [{ tex: '\\mathsf{snd}', label: 'snd' }, { input: 'P' }]
    },
    {
      type: 'tt_id', output: null, category: 'identity', tooltipKey: 'idTooltip',
      parts: [
        { tex: '\\mathsf{Id}', label: 'Id' },
        { input: 'TY' },
        { tex: '(', label: '(' },
        { input: 'L' },
        { tex: ',', label: ',' },
        { input: 'R' },
        { tex: ')', label: ')' }
      ]
    },
    {
      type: 'tt_annot', output: null, category: 'types', tooltipKey: 'annotTooltip',
      parts: [
        { tex: '(', label: '(' },
        { input: 'TERM' },
        { tex: ':', label: ':' },
        { input: 'TYPE' },
        { tex: ')', label: ')' }
      ]
    },
    {
      type: 'tt_refl', output: null, category: 'identity', tooltipKey: 'reflTooltip',
      parts: [{ tex: '\\mathsf{refl}', label: 'refl' }]
    },
    {
      type: 'tt_zero', output: null, category: 'nat',
      parts: [{ tex: '0', label: '0' }]
    },
    {
      type: 'tt_suc', output: null, category: 'nat',
      parts: [{ tex: '\\mathsf{suc}', label: 'suc' }, { input: 'N' }]
    },
    {
      type: 'tt_nat', output: null, category: 'nat',
      parts: [{ tex: '\\mathbb{N}', label: 'ℕ' }]
    },
    {
      type: 'tt_bool', output: null, category: 'bool',
      parts: [{ tex: '\\mathsf{Bool}', label: 'Bool' }]
    },
    {
      type: 'tt_true', output: null, category: 'bool',
      parts: [{ tex: '\\mathsf{true}', label: 'true' }]
    },
    {
      type: 'tt_false', output: null, category: 'bool',
      parts: [{ tex: '\\mathsf{false}', label: 'false' }]
    },
    {
      type: 'tt_empty', output: null, category: 'empty',
      parts: [{ tex: '\\mathbb{0}', label: '𝟘' }]
    },
    {
      type: 'tt_unit', output: null, category: 'unit',
      parts: [{ tex: '\\mathbb{1}', label: '𝟙' }]
    },
    {
      type: 'tt_star', output: null, category: 'unit',
      parts: [{ tex: '\\star', label: '★' }]
    },
    {
      type: 'tt_absurd', output: null, category: 'empty',
      parts: [{ tex: '\\mathsf{ind}_{0}', label: 'ind_{0}' }, { input: 'E' }]
    },
    {
      type: 'tt_if', output: null, category: 'bool',
      parts: [
        { tex: '\\mathsf{ind}_{\\mathsf{Bool}}', label: 'ind_{Bool}' },
        { input: 'B' },
        { textKey: 'ifThen' }, { input: 'X' },
        { textKey: 'ifElse' }, { input: 'Y' }
      ]
    },
    {
      type: 'tt_hole', output: null, category: 'types', tooltipKey: 'holeTooltip',
      parts: [{ tex: '?', label: '?' }]
    },
    {
      type: 'tt_U', output: null, category: 'types',
      parts: [
        { tex: '\\mathsf{Type}', label: 'Type' },
        { field: () => new global.BlocklyMathDropdown([['0', '0'], ['1', '1']]), name: 'LEVEL' }
      ]
    }
  ];
  for (const definition of simpleBlocks) {
    const { tooltipKey, messageKey, category, parts, ...json } = definition;
    B.Blocks[json.type] = {
      init() {
        if (parts) {
          let row = null;
          for (const part of parts) {
            if (part.input) {
              row = null;
              const input = this.appendValueInput(part.input);
              if (part.check) input.setCheck(part.check);
            } else {
              if (!row) row = this.appendDummyInput();
              if (part.field) row.appendField(part.field(), part.name);
              else if (part.tex) row.appendField(M(part.tex, part.label || part.tex));
              else if (part.textKey) row.appendField(t('block.' + part.textKey));
              else if (part.text) row.appendField(part.text);
            }
          }
          this.setInputsInline(true);
          this.setOutput(true, json.output ?? null);
          this.setColour(P[category]);
        } else {
          const base = messageKey ? { ...json, message0: t('block.' + messageKey) } : json;
          this.jsonInit({ ...base, colour: P[category] });
        }
        if (tooltipKey) this.setTooltip(() => t('block.' + tooltipKey));
      }
    };
  }

})(typeof window !== 'undefined' ? window : globalThis);
