/* =========================================================================
   2. CODEX CONCEPT LABELS (plain English until better art is ready)
   ========================================================================= */
function renderConceptSVG(w) {
  return `<div class="flex items-center justify-center text-center text-sm font-bold leading-tight text-[#1b1714] break-words">${escapeHTML(w.meaning || '')}</div>`;
}
