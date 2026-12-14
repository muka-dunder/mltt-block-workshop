'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

// The four computation lessons intentionally keep a one-sentence guide. Every
// other concise lesson still has to read like a complete instruction, while
// detailed lessons retain the historical 100-character floor.
const COMPUTATION_CONCISE = new Set(['journey_beta', 'journey_iota_unit', 'journey_delta', 'journey_eta_fun']);
const PLACEHOLDER = /TODO|TBD|FIXME|coming soon|lorem ipsum|待补|暂无|占位/i;

(async () => {
  const { createServer } = await import('vite');
  const notesDir = path.resolve(__dirname, '../../src/ui/notes');
  const load = name => import(pathToFileURL(path.join(notesDir, name)).href);
  const [{ TUTORIALS }, { ANSWER_TUTORIALS }, { JOURNEY_GUIDES }, { JOURNEY_ANSWERS }, { IDENTITY_GUIDES }, { IDENTITY_ANSWERS }, { CONCISE_GUIDES, CONCISE_ANSWERS }] =
    await Promise.all([load('tutorials.js'), load('answer-tutorials.js'), load('journey-guides.js'), load('journey-answers.js'),
      load('identity-guides.js'), load('identity-answers.js'), load('concise-guides.js')]);
  const guides = { ...TUTORIALS, ...JOURNEY_GUIDES, ...IDENTITY_GUIDES, ...CONCISE_GUIDES };
  const answers = { ...ANSWER_TUTORIALS, ...JOURNEY_ANSWERS, ...IDENTITY_ANSWERS, ...CONCISE_ANSWERS };
  // CONCISE_GUIDES also holds the beginner-first logic lessons; they are
  // one-sentence instructions, so they share the concise floor rather than the
  // detailed 100-character floor.
  const concise = new Set(Object.keys(CONCISE_GUIDES));
  // CJK characters carry more prose per character than Latin ones, so concise
  // notes use a 28-character Chinese floor and a 36-character English floor.
  const conciseFloor = locale => locale === 'zh-CN' ? 28 : 36;
  const guideFloor = (id, locale) => !concise.has(id) ? 100
    : COMPUTATION_CONCISE.has(id) ? 40 : conciseFloor(locale);
  const answerFloor = (id, locale) => !concise.has(id) ? 100 : conciseFloor(locale);
  function prose(text, floor, label, locale, id) {
    assert.equal(typeof text, 'string', label + ' must be a string');
    assert(text.length >= floor, label + ' needs at least ' + floor + ' characters, got ' + text.length);
    assert(!PLACEHOLDER.test(text), label + ' is a placeholder: ' + JSON.stringify(text));
    if (locale === 'en' && concise.has(id)) {
      assert(text.trim().split(/\s+/).length >= 8, label + ' needs a complete English sentence, got ' + text);
    }
  }

  // HMR is irrelevant here and a concurrent source edit must not reload the
  // page halfway through the sweep.
  const server = await createServer({ root: path.resolve(__dirname, '../..'), server: { host: '127.0.0.1', port: 0, hmr: false } });
  let browser;
  try {
    await server.listen();
    browser = await chromium.launch(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {});
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(`http://127.0.0.1:${server.httpServer.address().port}`);
    await page.waitForFunction(() => window.__mltt?.notes);

    // Derive the exposed series and levels from the rendered navigation, then
    // cross-check against the catalog the page itself loaded (not a snapshot
    // from a possibly concurrent source edit).
    const options = await page.locator('#seriesSelect option:not([disabled])').evaluateAll(items => items.map(item => item.value));
    const catalog = await page.evaluate(() => window.LEVELS.levels.map(level => ({ id: level.id, series: level.series })));
    const series = [], course = [];
    for (const name of options) {
      await page.selectOption('#seriesSelect', name);
      // A series with no levels is refused by the navigation and snaps back;
      // only series that actually expose levels belong in the sweep.
      if (await page.locator('#seriesSelect').inputValue() !== name) continue;
      const values = await page.locator('#levelSelect option').evaluateAll(items => items.map(item => item.value));
      if (!values.length) continue;
      series.push(name);
      for (const value of values) {
        const level = catalog[Number(value)];
        assert(level, 'Rendered level index ' + value + ' is missing from the catalog');
        course.push({ series: name, value, level });
      }
    }
    const expected = catalog.filter(level => series.includes(level.series));
    assert.deepEqual([...new Set(course.map(item => item.series))], series, 'Every exposed series is swept');
    assert.deepEqual(course.map(item => item.series + ':' + item.value).sort(),
      expected.map(level => level.series + ':' + catalog.indexOf(level)).sort(),
      'Every exposed level is swept exactly once');

    // Content contract: all exposed lessons must ship a guide and an answer
    // explanation in both locales, not just the currently rendered one.
    for (const { level } of course) {
      for (const locale of ['zh-CN', 'en']) {
        const guide = guides[level.id]?.[locale];
        const answer = answers[level.id]?.[locale];
        assert.equal(typeof guide, 'string', 'Missing ' + locale + ' guide for exposed level ' + level.id);
        assert.equal(typeof answer, 'string', 'Missing ' + locale + ' answer for exposed level ' + level.id);
        prose(guide, guideFloor(level.id, locale), level.id + ' ' + locale + ' guide', locale, level.id);
        prose(answer, answerFloor(level.id, locale), level.id + ' ' + locale + ' answer', locale, level.id);
      }
    }

    async function setLocale(locale) {
      await page.evaluate(value => {
        const select = document.querySelector('#languageSelect');
        select.value = value; select.dispatchEvent(new Event('change', { bubbles: true }));
      }, locale);
      await page.waitForFunction(value => window.I18N.locale === value, locale);
    }
    async function selectLevel({ series: name, value, level }) {
      await page.selectOption('#seriesSelect', name);
      await page.selectOption('#levelSelect', value);
      await page.waitForFunction(id => {
        const card = document.querySelector('.note-card[data-kind="tutorial"]');
        const line = card?.querySelector('.note-prose');
        return card?.dataset.noteId === 'tutorial-' + id && !!line && line.textContent.length > 0;
      }, level.id);
    }
    async function guideText() {
      return page.locator('.note-card[data-kind="tutorial"] .note-prose').textContent();
    }
    // Placement and content are independent: the text sweep covers every
    // exposed level, while the layout pass uses one representative viewport
    // because running the full placement set at every responsive width would
    // be excessive.
    async function assertPlacement(item, width) {
      const note = page.locator('.note-card[data-kind="tutorial"]');
      await page.waitForFunction(() => {
        const card = document.querySelector('.note-card[data-kind="tutorial"]').getBoundingClientRect();
        const answer = __mltt.workspace.getBlocksByType('tt_problem')[0].getSvgRoot().getBoundingClientRect();
        const host = document.querySelector('#blocklyDiv').getBoundingClientRect();
        const beside = card.left >= answer.right + 15;
        const below = card.top >= answer.bottom + 15 && Math.abs(card.left - answer.left) < 2;
        return (beside || below) && card.right <= host.right + 2 && card.left >= host.left - 2 &&
          card.top >= host.top - 1 && card.bottom <= host.bottom + 1;
      });
      const geometry = await note.evaluate(card => {
        const rect = card.getBoundingClientRect();
        const answer = __mltt.workspace.getBlocksByType('tt_problem')[0].getSvgRoot().getBoundingClientRect();
        const host = document.querySelector('#blocklyDiv').getBoundingClientRect();
        return { card: { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right },
          answer: { top: answer.top, bottom: answer.bottom, left: answer.left, right: answer.right }, host: { top: host.top, bottom: host.bottom } };
      });
      assert(geometry.card.bottom <= geometry.host.bottom + 1, 'Guide bottom must stay inside the canvas at ' + width + 'px for level ' + item.level.id + ': ' + JSON.stringify(geometry));
      // Auto-fit runs on level load, so capture the fitted scale and require
      // the guide layout and locale switches to leave it undisturbed.
      const fittedScale = await page.evaluate(() => __mltt.workspace.scale);
      assert(fittedScale > 0.34 && fittedScale <= 1.0001, 'Auto-fit keeps a usable zoom: ' + fittedScale);
      await page.waitForFunction(() => {
        const w = __mltt.workspace, host = document.querySelector('#blocklyDiv');
        const expected = Math.round(Math.min(520, Math.max(220, (host.clientWidth - w.getFlyout().getWidth() - 32) * 0.55)));
        return document.querySelector('.note-card[data-kind="tutorial"]').offsetWidth === expected;
      });
      const box = await note.boundingBox();
      assert(box.height >= 219 && box.height <= 321, 'Guide height is clamped to 220-320px: ' + box.height);
      assert(await note.evaluate(card => {
        const rect = card.getBoundingClientRect();
        const answer = __mltt.workspace.getBlocksByType('tt_problem')[0].getSvgRoot().getBoundingClientRect();
        const host = document.querySelector('#blocklyDiv').getBoundingClientRect();
        const coversAnswer = !(rect.right <= answer.left || rect.left >= answer.right || rect.bottom <= answer.top || rect.top >= answer.bottom);
        return !coversAnswer && rect.bottom <= host.bottom + 1 && rect.top >= host.top - 1;
      }), 'Guide sits beside or below the answer and stays inside the canvas');
      return fittedScale;
    }

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.evaluate(() => __mltt.workspace.setScale(1));
    // Let the debounced resize auto-fit settle before measuring layout, so a
    // pending viewport resize cannot race the per-level placement check.
    await page.waitForTimeout(300);
    for (const item of course) {
      await selectLevel(item);
      await setLocale('zh-CN');
      const zh = await guideText();
      prose(zh, guideFloor(item.level.id, 'zh-CN'), item.level.id + ' rendered zh-CN guide', 'zh-CN', item.level.id);
      assert.equal(zh, guides[item.level.id]['zh-CN'], 'Rendered zh-CN guide must be the exposed lesson guide');
      const fittedScale = await assertPlacement(item, 1280);
      await setLocale('en');
      const en = await guideText();
      prose(en, guideFloor(item.level.id, 'en'), item.level.id + ' rendered en guide', 'en', item.level.id);
      assert.equal(en, guides[item.level.id].en, 'Rendered en guide must be the exposed lesson guide');
      assert.notEqual(en, zh, 'Guide for ' + item.level.id + ' must be bilingual, not one locale reused');
      assert(Math.abs(await page.evaluate(() => __mltt.workspace.scale) - fittedScale) < 1e-3, 'Guide layout and locale changes must not reset the zoom');
    }

    // Regression sample at the narrow viewport: R1 used to be measured while
    // its guide was still being re-anchored, which made a transient 320px card
    // look like a permanent overflow. assertPlacement now waits for the bottom
    // edge to settle before asserting it.
    await page.setViewportSize({ width: 988, height: 900 });
    await page.evaluate(() => __mltt.workspace.setScale(1));
    await page.waitForTimeout(300);
    const r1 = course.find(item => item.level.id === 'R1');
    assert(r1, 'R1 must be exposed in the logic series');
    await selectLevel(r1);
    await setLocale('zh-CN');
    await assertPlacement(r1, 988);

    await page.setViewportSize({ width: 1920, height: 1300 });
    const last = course[course.length - 1];
    await selectLevel(last);
    await page.evaluate(() => {
      const note = __mltt.notes.notes.find(note => note.tutorial);
      note.width = 220;
      __mltt.notes.refresh();
    });
    await page.waitForFunction(() => document.querySelector('.note-card[data-kind="tutorial"]').offsetWidth === 520);
    const handle = await page.locator('.note-card[data-kind="tutorial"] .note-resize-handle').boundingBox();
    await page.mouse.move(handle.x + 8, handle.y + 8); await page.mouse.down();
    await page.mouse.move(handle.x - 72, handle.y - 12); await page.mouse.up();
    const manualWidth = await page.locator('.note-card[data-kind="tutorial"]').evaluate(card => card.offsetWidth);
    assert.equal(manualWidth, 440);
    await page.evaluate(() => __mltt.notes.focusTutorial());
    assert.equal(await page.locator('.note-card[data-kind="tutorial"]').evaluate(card => card.offsetWidth), manualWidth);
    await selectLevel(last);
    await setLocale('zh-CN');
    await page.screenshot({ path: path.join(require('node:os').tmpdir(), 'mltt-tutorials.png') });
    assert.deepEqual(errors, []);
    console.log('PASS: ' + course.length + ' exposed of ' + catalog.length + ' catalog levels, bilingual guides/answers, shared adaptive sizing, width recovery, manual sizing, placement and stable auto-fit zoom');
  } finally { if (browser) await browser.close(); await server.close(); }
})().then(() => process.exit(0), e => { console.error(e); process.exit(1); });
