// src/keyHandlers.js
function installGlobalKeyHandlers() {
  document.addEventListener('keydown', e => {
    const overlayPresent = !!document.getElementById('youtube-intention-overlay');
    if (!overlayPresent) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeOverlay();
    }
    if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
      e.preventDefault();
      e.stopPropagation();
    }
  });
}
