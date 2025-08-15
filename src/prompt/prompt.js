// src/prompt/prompt.js
let overlay = null;

function showPrompt(onContinue, onCancel) {
  if (overlay) return;
  document.body.style.overflow = 'hidden';

  overlay = cls(el('div'), 'youtube-intention-overlay');
  const content = cls(el('div'), 'intention-content');
  const title = el('h1', { textContent: '🤔 Wait! Why are you opening YouTube?' });
  const subtitle = el('p', { textContent: 'Take a moment to reflect on your intention before proceeding.' });

  const input = cls(el('textarea'), 'intention-input');
  input.placeholder = `What do you want to accomplish on YouTube today?\n\nExample:\n- Watch a specific tutorial\n- Listen to music while working\n- Research a topic for school/work`;
  input.maxLength = 200;

  const timer = cls(el('div'), 'intention-timer');
  timer.textContent = 'Please wait 10 seconds to continue…';

  const btnGo = cls(el('button', { textContent: 'Continue to YouTube', disabled: true }), 'intention-button', 'disabled');
  const btnBack = cls(el('button', { textContent: 'Go Back' }), 'intention-button', 'cancel');

  append(content, title, subtitle, input, timer, btnGo, btnBack);
  overlay.appendChild(content);
  document.body.appendChild(overlay);

  setTimeout(() => input.focus(), 100);

  let left = 10;
  const id = setInterval(() => {
    left--;
    if (left > 0) {
      timer.textContent = `Please wait ${left} seconds to continue…`;
    } else {
      clearInterval(id);
      timer.textContent = 'You can now continue to YouTube';
      timer.style.color = '#4CAF50';
      btnGo.disabled = false;
      btnGo.classList.remove('disabled');
    }
  }, 1000);

  btnGo.addEventListener('click', () => {
    const txt = input.value.trim();
    if (txt) saveIntention(txt);
    closeOverlay();
    onContinue();
  });

  btnBack.addEventListener('click', () => {
    closeOverlay();
    onCancel();
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !btnGo.disabled && !e.shiftKey) {
      e.preventDefault();
      btnGo.click();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      btnBack.click();
    }
  });
}

function closeOverlay() {
  if (!overlay) return;
  overlay.remove();
  overlay = null;
  document.body.style.overflow = '';
}
