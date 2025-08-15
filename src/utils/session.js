// src/utils/session.js
const FLAG_SHOWN = 'youtube-intention-shown';
const KEY_INTENTION = 'youtube-intention';

function isPromptShown() {
  return sessionStorage.getItem(FLAG_SHOWN) === 'true';
}

function markPromptShown() {
  sessionStorage.setItem(FLAG_SHOWN, 'true');
}

function saveIntention(text) {
  sessionStorage.setItem(KEY_INTENTION, text);
}
