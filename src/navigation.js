// src/navigation.js
function watchNavigation(callback) {
  let last = location.href;
  const observer = new MutationObserver(() => {
    if (location.href !== last) {
      last = location.href;
      callback(last);
    }
  });
  observer.observe(document, { subtree: true, childList: true });
}
