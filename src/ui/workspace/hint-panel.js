/* Hint panel: reveal one level hint at a time, without HTML injection.
 *
 * Revealed progress is keyed by `level.id` + locale so it survives plain
 * re-renders (answer preview / custom refresh) but resets on level or
 * language change.
 */
import { versionedStorageKey } from '../version.js';

const HINT_STORAGE_KEY = versionedStorageKey('hints');
export function createHintPanel({ getLevel }) {
  const btn = document.querySelector('#hintBtn');
  const list = document.querySelector('#hintList');
  if (!btn || !list) {
    return { init() {}, render() {}, destroy() {} };
  }
  let hints = [];
  let shown = 0;
  let currentKey = '';
  const t = (key, params = {}) => window.I18N.t(key, params);
  function readShown() {
    try {
      const saved = JSON.parse(localStorage.getItem(HINT_STORAGE_KEY) || '{}');
      if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        const v = Number(saved[currentKey] || 0);
        return Number.isFinite(v) ? v : 0;
      }
    } catch (_) { /* ignore */ }
    return 0;
  }
  function saveShown() {
    try {
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem(HINT_STORAGE_KEY) || '{}'); } catch (_) { saved = {}; }
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
      saved[currentKey] = shown;
      localStorage.setItem(HINT_STORAGE_KEY, JSON.stringify(saved));
    } catch (_) { /* Storage may be unavailable. */ }
  }
  // Recompute hints/locale for the current level, restoring revealed progress
  // only when the key (level + locale) is unchanged. Called once at setup and
  // on every panel re-render; plain re-renders preserve `shown`.
  function sync() {
    const lv = getLevel();
    const key = (lv && lv.id ? String(lv.id) : '') + ':' + String(window.I18N.locale);
    const nextHints = (lv && lv.hints) || [];
    if (key !== currentKey) {
      currentKey = key;
      hints = nextHints;
      shown = readShown();
      if (shown > hints.length) shown = hints.length;
    } else {
      hints = nextHints;
    }
    refresh();
  }
  function paintButton() {
    const done = shown >= hints.length;
    const label = done ? t('hintsDone') : t('hint') + ' ' + (shown + 1) + '/' + hints.length;
    btn.disabled = done;
    btn.textContent = label;
    btn.setAttribute('aria-label', label);
  }
  function refresh() {
    const lv = getLevel();
    const custom = lv && lv.custom;
    const empty = !hints.length;
    btn.hidden = custom || empty;
    list.hidden = custom || empty;
    list.textContent = '';
    for (let i = 0; i < shown; i++) {
      const item = document.createElement('li');
      item.textContent = hints[i];
      list.appendChild(item);
    }
    if (!custom && !empty) paintButton();
  }
  function reveal() {
    if (!hints.length || shown >= hints.length) return;
    const item = document.createElement('li');
    item.textContent = hints[shown];
    list.appendChild(item);
    shown++;
    saveShown();
    paintButton();
  }
  btn.addEventListener('click', reveal);
  return { init: sync, render: sync, destroy() { btn.removeEventListener('click', reveal); } };
}
