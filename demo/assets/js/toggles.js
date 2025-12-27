/* ======================================================
   NOVA COMMAND BRIDGE — TOGGLES
   Bays + Comm (Stable)
====================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- SELECTORS ---------- */
  const baysBtn  = document.getElementById('bays-toggle');
  const baysPane = document.getElementById('bays-panel');

  const commBtn  = document.getElementById('comm-toggle');
  const commPane = document.getElementById('comm-panel');

  /* ---------- BAYS TOGGLE ---------- */
  if (baysBtn && baysPane) {
    baysBtn.addEventListener('click', () => {
      baysPane.classList.toggle('open');
    });
  } else {
    console.warn('[Toggles] Bays elements missing');
  }

  /* ---------- COMM TOGGLE ---------- */
  if (commBtn && commPane) {
    commBtn.addEventListener('click', () => {
      commPane.classList.toggle('open');
    });
  } else {
    console.warn('[Toggles] Comm elements missing');
  }

});
