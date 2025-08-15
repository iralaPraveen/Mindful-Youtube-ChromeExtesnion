// src/content.js
function shouldRun() {
  return window.location.hostname.endsWith('youtube.com');
}

function handleFirstLoad() {
  if (shouldRun() && !isPromptShown()) {
    showPrompt(
      () => { markPromptShown(); },
      () => {
        if (document.referrer && !document.referrer.includes('youtube.com')) {
          history.back();
        } else {
          location.href = 'about:blank';
        }
      }
    );
  }
}

installGlobalKeyHandlers();
handleFirstLoad();
watchNavigation(() => {
  // intentionally empty – prompt shows only once per session
});
