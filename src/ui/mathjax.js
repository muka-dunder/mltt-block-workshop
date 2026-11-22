const MATHJAX_CONFIG = {
  tex: {
    inlineMath: [['\\(', '\\)']],
    displayMath: [['\\[', '\\]']],
  },
  svg: { fontCache: 'none' },
  startup: { typeset: false },
};

let loading = null;
let renderId = 0;
let ready = false;
let resolveReady;
const readyPromise = new Promise(resolve => { resolveReady = resolve; });

function markReady(mathjax) {
  if (ready) return;
  ready = true;
  resolveReady(mathjax);
}

export function whenMathReady() { return readyPromise; }

export function loadMathJax() {
  if (window.MathJax?.tex2svgPromise) { markReady(window.MathJax); return Promise.resolve(window.MathJax); }
  if (loading) return loading;
  window.MathJax = MATHJAX_CONFIG;
  loading = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}mathjax/tex-svg.js`;
    script.async = true;
    script.onload = () => {
      const mathjax = window.MathJax;
      Promise.resolve(mathjax?.startup?.promise)
        .then(() => { markReady(mathjax); resolve(mathjax); }, error => { resolveReady(null); reject(error); });
    };
    script.onerror = () => {
      const error = new Error('MathJax failed to load');
      resolveReady(null);
      reject(error);
    };
    document.head.append(script);
  });
  return loading;
}

export async function renderMath(element, tex, fallback = '') {
  if (!element) return;
  element.textContent = fallback;
  if (!tex) return;
  const token = ++renderId;
  element.dataset.mathRender = String(token);
  try {
    const mathjax = await loadMathJax();
    if (element.dataset.mathRender !== String(token)) return;
    const node = await mathjax.tex2svgPromise(tex, { display: true });
    if (element.dataset.mathRender !== String(token)) return;
    element.replaceChildren(node);
  } catch (_) {
    element.textContent = fallback;
  }
}

export async function renderMathIn(element, html, fallback = '') {
  if (!element) return;
  element.textContent = fallback;
  if (!html) return;
  const token = ++renderId;
  element.dataset.mathRender = String(token);
  try {
    const mathjax = await loadMathJax();
    if (element.dataset.mathRender !== String(token)) return;
    element.innerHTML = html;
    await mathjax.typesetPromise([element]);
  } catch (_) {
    element.textContent = fallback;
  }
}

export function clearMath(element, text = '') {
  if (!element) return;
  ++renderId;
  delete element.dataset.mathRender;
  element.textContent = text;
}

let measureRoot = null;
const imageCache = new Map();

export function texToImage(tex, fontSize = 14) {
  const mathjax = window.MathJax;
  if (!mathjax?.tex2svg) throw new Error('MathJax is not ready');
  const key = tex + '|' + fontSize;
  const cached = imageCache.get(key);
  if (cached) return cached;
  const node = mathjax.tex2svg(tex, { display: false });
  const svg = node.tagName?.toLowerCase() === 'svg' ? node : node.querySelector('svg');
  if (!svg) throw new Error('MathJax did not return SVG');
  if (!measureRoot) {
    measureRoot = document.createElement('div');
    Object.assign(measureRoot.style, {
      position: 'absolute', left: '-10000px', top: '0', visibility: 'hidden', pointerEvents: 'none',
    });
    document.body.append(measureRoot);
  }
  measureRoot.style.fontSize = fontSize + 'px';
  measureRoot.replaceChildren(node);
  const rect = svg.getBoundingClientRect();
  let width = Math.max(1, Math.ceil(rect.width));
  let height = Math.max(1, Math.ceil(rect.height));
  let viewBox = null;
  try {
    const vb = svg.viewBox?.baseVal;
    const bbox = svg.getBBox();
    if (vb && bbox.width && bbox.height) {
      const pad = Math.max(16, Math.round(Math.max(vb.width, vb.height) * 0.015));
      const left = Math.min(vb.x, bbox.x) - pad;
      const top = Math.min(vb.y, bbox.y) - pad;
      const right = Math.max(vb.x + vb.width, bbox.x + bbox.width) + pad;
      const bottom = Math.max(vb.y + vb.height, bbox.y + bbox.height) + pad;
      const scalePx = rect.width / vb.width;
      width = Math.max(1, Math.ceil((right - left) * scalePx));
      height = Math.max(1, Math.ceil((bottom - top) * scalePx));
      viewBox = `${left} ${top} ${right - left} ${bottom - top}`;
    }
  } catch (_) { /* keep the original viewBox */ }
  measureRoot.replaceChildren();
  const clone = svg.cloneNode(true);
  clone.removeAttribute('style');
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', width);
  clone.setAttribute('height', height);
  if (viewBox) clone.setAttribute('viewBox', viewBox);
  clone.querySelectorAll('[fill="currentColor"]').forEach(element => element.setAttribute('fill', '#111111'));
  clone.querySelectorAll('[stroke="currentColor"]').forEach(element => element.setAttribute('stroke', '#111111'));
  const markup = new XMLSerializer().serializeToString(clone);
  const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup);
  const result = { src, width, height };
  imageCache.set(key, result);
  return result;
}
