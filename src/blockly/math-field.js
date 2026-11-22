(function (global) {
  'use strict';
  const B = global.Blockly;
  if (!B) return;

  class FieldMath extends B.Field {
    constructor(tex, fallback) {
      super(fallback || tex);
      this.tex_ = tex;
      this.fallback_ = fallback || tex;
      this.EDITABLE = false;
      this.SERIALIZABLE = false;
    }

    showFallback() {
      this.fieldGroup_.replaceChildren();
      this.textElement_ = B.utils.dom.createSvgElement('text', { class: 'blocklyText', x: 0, y: 13 }, this.fieldGroup_);
      this.textElement_.textContent = this.fallback_;
      this.size_ = new B.utils.Size(Math.max(8, this.fallback_.length * 8), 18);
    }

    showImage() {
      let image = null;
      try { image = global.MLTTMath.texToImage(this.tex_); } catch (_) { return false; }
      if (!image) return false;
      this.fieldGroup_.replaceChildren();
      this.size_ = new B.utils.Size(image.width, image.height);
      this.image_ = B.utils.dom.createSvgElement('image', {
        href: image.src,
        width: image.width,
        height: image.height,
        x: 0,
        y: 0,
      }, this.fieldGroup_);
      this.image_.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', image.src);
      return true;
    }

    initView() {
      if (this.showImage()) return;
      this.showFallback();
      const ready = global.MLTTMath.whenReady?.();
      if (!ready) return;
      ready.then(() => {
        if (!this.fieldGroup_ || this.image_) return;
        if (this.showImage()) this.getSourceBlock()?.render();
      });
    }

    render_() {}

    getText_() { return this.fallback_; }
  }

  const NAME_TEX = /^[A-Za-z][A-Za-z0-9]*$/;

  function nameTex(name) {
    return '\\mathit{' + String(name).replace(/[\\{}$&#^_%~]/g, c => '\\' + c) + '}';
  }

  global.renderMathFieldText = function (field, text) {
    if (!field?.fieldGroup_ || !field.textElement_) return;
    field.textElement_.style.display = '';
    field.textElement_.style.removeProperty('fill');
    if (field.mathImage_) { field.mathImage_.remove(); field.mathImage_ = null; }
    if (!NAME_TEX.test(text || '')) return;
    let image = null;
    try { image = global.MLTTMath.texToImage(nameTex(text)); } catch (_) { return; }
    const box = field.textElement_.getBBox();
    if (!box.width || !box.height) return;
    const arrow = field.textElement_.querySelector('tspan');
    const textWidth = arrow ? Math.max(1, arrow.getBBox().x - box.x) : box.width;
    const scale = Math.min(1.2, textWidth / image.width, box.height / image.height);
    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));
    const element = B.utils.dom.createSvgElement('image', {
      href: image.src,
      x: box.x + (textWidth - width) / 2,
      y: box.y + (box.height - height) / 2,
      width,
      height,
      preserveAspectRatio: 'xMidYMid meet',
      'pointer-events': 'none',
    }, field.fieldGroup_);
    element.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', image.src);
    field.mathImage_ = element;
    field.textElement_.style.setProperty('fill', 'transparent', 'important');
  };

  class FieldMathDropdown extends B.FieldDropdown {
    render_() {
      super.render_();
      global.renderMathFieldText(this, this.getText_());
    }
  }

  global.BlocklyMathField = FieldMath;
  global.BlocklyMathDropdown = FieldMathDropdown;
  global.mathField = (tex, fallback) => new FieldMath(tex, fallback);
})(typeof window !== 'undefined' ? window : globalThis);
