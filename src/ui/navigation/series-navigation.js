import { versionedStorageKey } from '../version.js';

const NNG4_URL = 'https://adam.math.hhu.de/g/leanprover-community/nng4';
const SERIES_TOTAL = 6;

// Prerequisite series per series (empty = no prerequisite).
const SERIES_PREREQS = {
  functions: ['journey'],
  numbers: ['journey'],
  logic: ['journey'],
  dependent: ['journey', 'numbers', 'logic'],
  identity: ['dependent'],
};

const SERIES = {
  journey: { step: 1, name: ['主线旅程', 'Journey'], desc: ['从这里开始 · 类型、函数、积木与相等的第一课', 'Start here · types, functions, blocks, and equality'] },
  functions: { step: 2, name: ['函数工坊', 'Function workshop'], desc: ['建议先完成主线旅程 · 作用域、应用、柯里化与 η', 'After Journey · scope, application, currying, η'] },
  numbers: { step: 3, name: ['数字与归纳', 'Numbers & induction'], desc: ['建议先完成主线旅程 · 自然数、递归与归纳', 'After Journey · Nat, recursion, induction'] },
  logic: { step: 4, name: ['逻辑工坊', 'Logic workshop'], desc: ['建议先完成主线旅程 · 蕴含、合取、真/假与否定', 'After Journey · implication, conjunction, truth/falsehood, negation'] },
  dependent: { step: 5, name: ['依赖类型', 'Dependent types'], desc: ['建议先完成主线旅程、数字与逻辑 · 依赖类型与恒等消去', 'After Journey, Numbers & Logic · dependent types and J elimination'] },
  identity: { step: 6, name: ['同一性与等价', 'Identity & equivalence'], desc: ['进阶终点 · 建议先完成依赖类型 · 路径、可缩、命题、集合与等价', 'Capstone · after Dependent types · paths, contractibility, propositions, sets, equivalences'] },
};

const SERIES_ORDER = Object.keys(SERIES);

/** Selection uses stable global indices; each series remembers its own last level. */
export function createSeriesNavigation({ getLevels, getIndex, loadLevel }) {
  const seriesSelect = document.querySelector('#seriesSelect');
  const levelSelect = document.querySelector('#levelSelect');
  const nav = document.querySelector('.nav');
  const storageKey = versionedStorageKey('series.progress');
  const words = (zh, en) => window.I18N.locale === 'zh-CN' ? zh : en;
  let custom = false, remembered = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) remembered = saved;
  } catch (_) { /* Storage may be unavailable. */ }
  const seriesOf = level => SERIES[level?.series] ? level.series : 'legacy';
  const members = series => getLevels().map((level, index) => ({ level, index }))
    .filter(item => seriesOf(item.level) === series)
    .sort((a, b) => (a.level.seriesOrder ?? a.index) - (b.level.seriesOrder ?? b.index));
  function currentMembers() { return members(seriesOf(getLevels()[getIndex()])); }
  function remember() {
    const level = getLevels()[getIndex()];
    if (!level) return;
    remembered[seriesOf(level)] = level.id;
    try { localStorage.setItem(storageKey, JSON.stringify(remembered)); } catch (_) { /* Navigation works without persistence. */ }
  }
  function option(value, label, disabled = false) {
    const item = document.createElement('option');
    item.value = value; item.textContent = label; item.disabled = disabled;
    return item;
  }
  function nextIndex() {
    const list = currentMembers(), position = list.findIndex(item => item.index === getIndex());
    return list[position + 1]?.index ?? null;
  }
  function move(delta) {
    if (custom) return false;
    const list = currentMembers(), position = list.findIndex(item => item.index === getIndex());
    const target = list[position + delta];
    if (!target) return false;
    loadLevel(target.index); return true;
  }
  function refresh() {
    const levels = getLevels(), current = levels[getIndex()], series = seriesOf(current);
    seriesSelect.replaceChildren(...SERIES_ORDER.map(key => {
      const meta = SERIES[key];
      return option(key, `${meta.step} · ${words(...meta.name)}`);
    }));
    if (series === 'legacy') seriesSelect.append(option('legacy', words('原有关卡', 'Earlier levels'), true));
    seriesSelect.append(option('coming-soon', words('更多内容制作中', 'More coming soon'), true));
    seriesSelect.append(option('nng4', words('自然数游戏 ↗', 'Natural Number Game ↗')));
    seriesSelect.value = series;
    seriesSelect.setAttribute('aria-label', words('选择系列', 'Select series'));
    seriesSelect.title = seriesSelect.selectedOptions[0]?.textContent || '';
    const list = members(series);
    levelSelect.replaceChildren(...list.map(({ level, index }, position) =>
      option(String(index), `${position + 1} / ${list.length} · ${level.title}`)));
    levelSelect.value = String(getIndex());
    levelSelect.setAttribute('aria-label', words('选择关卡', 'Select level'));
    levelSelect.title = levelSelect.selectedOptions[0]?.textContent || '';
    const position = list.findIndex(item => item.index === getIndex());
    document.querySelector('#prevBtn').disabled = custom || position <= 0;
    document.querySelector('#nextBtn2').disabled = custom || position < 0 || position === list.length - 1;
    seriesSelect.disabled = custom; levelSelect.disabled = custom;
    nav.classList.toggle('is-custom', custom);
    const free = document.querySelector('#freeCanvasLabel');
    free.hidden = !custom; free.textContent = words('自由画布', 'Free canvas');
    document.querySelector('#settingsSummary').textContent = words('设置', 'Settings');
    if (!custom) remember();
  }
  function setCustom(active) { custom = !!active; refresh(); }
  function init() {
    seriesSelect.addEventListener('change', () => {
      if (seriesSelect.value === 'nng4') {
        // External practice site: open it in a new tab, then snap the selector
        // back to the current level's series so no level changes.
        window.open(NNG4_URL, '_blank', 'noopener');
        seriesSelect.value = seriesOf(getLevels()[getIndex()]);
        return;
      }
      if (!SERIES[seriesSelect.value] || custom) return;
      const list = members(seriesSelect.value);
      const target = list.find(item => item.level.id === remembered[seriesSelect.value]) || list[0];
      if (target) loadLevel(target.index);
      else refresh();
    });
    levelSelect.addEventListener('change', () => {
      const index = Number(levelSelect.value);
      if (!custom && Number.isInteger(index) && getLevels()[index]) loadLevel(index);
    });
    const smallScreen = matchMedia('(max-width: 900px)');
    const updatePanels = () => {
      document.querySelector('.header-settings').open = false;
      document.querySelector('.workshop-details').open = !smallScreen.matches;
    };
    smallScreen.addEventListener('change', updatePanels); updatePanels(); refresh();
  }
  function seriesGuideText(series) {
    const meta = SERIES[series];
    if (!meta) return '';
    const zh = window.I18N.locale === 'zh-CN';
    const header = zh ? `第 ${meta.step} 步 / ${SERIES_TOTAL} · ${meta.name[0]}` : `Step ${meta.step} / ${SERIES_TOTAL} · ${meta.name[1]}`;
    const text = `${header} — ${meta.desc[zh ? 0 : 1]}`;
    const prereqs = SERIES_PREREQS[series] || [];
    const unvisited = prereqs.filter(p => !remembered[p]);
    if (unvisited.length) {
      const list = unvisited.map(p => SERIES[p].name[zh ? 0 : 1]).join('、');
      const warn = zh ? `⚠ 建议先完成：${list} ` : `⚠ Recommended after: ${list} `;
      return warn + text;
    }
    return text;
  }
  return { init, refresh, move, nextIndex, setCustom, seriesGuideText };
}
