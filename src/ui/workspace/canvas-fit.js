/* Canvas fit/center: keep the problem visible without fighting the user.
 *
 * Policy
 *  - Auto-fit runs on every level load.
 *  - On viewport resize it only re-fits while the user has not manually panned
 *    or zoomed the canvas; once they have, resize leaves their view alone.
 *  - The explicit Fit control always re-fits and re-enables auto-fit.
 *  - Toolbox changes never re-fit (they only re-anchor notes), so creating or
 *    editing blocks never yanks the viewport.
 */
export function createCanvasFit({ getWorkspace, getAnswer, getNotes, getLevel, isLoading }) {
  let lastFitScale = null;
  let lastFitScroll = null;
  let autoFit = true;

  const host = () => document.querySelector('#blocklyDiv');

  function markView() {
    const workspace = getWorkspace();
    if (!workspace) return;
    lastFitScale = workspace.scale;
    lastFitScroll = { x: workspace.scrollX, y: workspace.scrollY };
  }

  /** True once the viewport no longer matches the last fitted view. */
  function userMovedCanvas() {
    const workspace = getWorkspace();
    if (!workspace) return false;
    if (lastFitScale !== null && Math.abs(workspace.scale - lastFitScale) > 1e-3) return true;
    return !!lastFitScroll && (Math.abs(workspace.scrollX - lastFitScroll.x) > 4 ||
      Math.abs(workspace.scrollY - lastFitScroll.y) > 4);
  }

  function fitProblem(force) {
    const workspace = getWorkspace(), answerBlock = getAnswer();
    if (!workspace || !answerBlock) return;
    const rect = answerBlock.getSvgRoot().getBoundingClientRect();
    if (!rect.width) return;
    if (!force) {
      if (!autoFit || userMovedCanvas()) { autoFit = false; return; }
    }
    if (force) autoFit = true;
    const target = Math.max(0.35, Math.min(1, host().clientWidth / (rect.width / workspace.scale)));
    workspace.setScale(target);
    try { workspace.centerOnBlock(answerBlock.id); } catch (e) { /* ignore */ }
    Blockly.svgResize(workspace);
    if (!isLoading()) getNotes()?.focusTutorial();
    markView();
  }

  function centerOnAnswer() {
    const workspace = getWorkspace(), answerBlock = getAnswer(), notes = getNotes();
    if (!workspace || !answerBlock) return;
    if (getLevel()?.starterBlock) {
      for (const block of answerBlock.getDescendants(false).reverse()) block.render();
    }
    try { workspace.centerOnBlock(answerBlock.id); } catch (e) { /* ignore */ }
    if (notes) {
      notes.focusTutorial();
      const centered = answerBlock;
      requestAnimationFrame(() => {
        if (getAnswer() === centered && !isLoading()) notes.focusTutorial();
        markView();
      });
    }
    markView();
  }

  /** Debounced viewport resize: decide auto-fit before svgResize re-clamps scroll. */
  function onViewportResize() {
    if (autoFit && userMovedCanvas()) autoFit = false;
    try { Blockly.svgResize(getWorkspace()); } catch (e) { /* ignore */ }
    if (autoFit) fitProblem(true);
  }

  return { fitProblem, centerOnAnswer, onViewportResize };
}
