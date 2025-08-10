// Prevent immediate page load
document.addEventListener('DOMContentLoaded', function() {
  // Only run on main YouTube pages, not embedded videos
  if (window.location.hostname === 'www.youtube.com' || window.location.hostname === 'youtube.com') {
    showIntentionPrompt();
  }
});

// Also handle navigation within YouTube (SPA routing)
let currentUrl = location.href;
new MutationObserver(() => {
  if (location.href !== currentUrl) {
    currentUrl = location.href;
    if (window.location.hostname === 'www.youtube.com' || window.location.hostname === 'youtube.com') {
      // Small delay to let the page start loading
      setTimeout(showIntentionPrompt, 100);
    }
  }
}).observe(document, { subtree: true, childList: true });

function showIntentionPrompt() {
  // Check if overlay already exists
  if (document.getElementById('youtube-intention-overlay')) {
    return;
  }

  // Hide the page content
  document.body.style.overflow = 'hidden';
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'youtube-intention-overlay';
  overlay.className = 'youtube-intention-overlay';
  
  // Create content container
  const content = document.createElement('div');
  content.className = 'intention-content';
  
  // Create title
  const title = document.createElement('h1');
  title.textContent = '🤔 Wait! Why are you opening YouTube?';
  title.className = 'intention-title';
  
  // Create subtitle
  const subtitle = document.createElement('p');
  subtitle.textContent = 'Take a moment to reflect on your intention before proceeding.';
  subtitle.className = 'intention-subtitle';
  
  // Create input field
  const input = document.createElement('textarea');
  input.placeholder = 'What do you want to accomplish on YouTube today?\n\nExample:\n- Watch a specific tutorial\n- Listen to music while working\n- Research a topic for school/work';
  input.className = 'intention-input';
  input.maxLength = 200;
  
  // Create timer display
  const timer = document.createElement('div');
  timer.className = 'intention-timer';
  timer.textContent = 'Please wait 10 seconds to continue...';
  
  // Create continue button (initially disabled)
  const continueBtn = document.createElement('button');
  continueBtn.textContent = 'Continue to YouTube';
  continueBtn.className = 'intention-button disabled';
  continueBtn.disabled = true;
  
  // Create cancel button with improved functionality
  const cancelBtn = document.createElement('button');
  cancelBtn.textContent = 'Go Back';
  cancelBtn.className = 'intention-button cancel';
  
  // Assemble the content
  content.appendChild(title);
  content.appendChild(subtitle);
  content.appendChild(input);
  content.appendChild(timer);
  content.appendChild(continueBtn);
  content.appendChild(cancelBtn);
  overlay.appendChild(content);
  
  // Add to page
  document.body.appendChild(overlay);
  
  // Focus on input
  setTimeout(() => input.focus(), 100);
  
  // Start countdown
  let timeLeft = 10;
  const countdown = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      timer.textContent = `Please wait ${timeLeft} seconds to continue...`;
    } else {
      timer.textContent = 'You can now continue to YouTube';
      timer.style.color = '#4CAF50';
      continueBtn.disabled = false;
      continueBtn.classList.remove('disabled');
      clearInterval(countdown);
    }
  }, 1000);
  
  // Button event listeners
  continueBtn.addEventListener('click', function() {
    const intention = input.value.trim();
    if (intention) {
      // Store the intention in sessionStorage for potential future use
      sessionStorage.setItem('youtube-intention', intention);
    }
    removeOverlay();
  });
  
  // Updated cancel button functionality
  cancelBtn.addEventListener('click', function() {
    // Try multiple methods to navigate away from YouTube
    try {
      // Method 1: Go back in history if possible
      if (document.referrer && !document.referrer.includes('youtube.com')) {
        window.history.back();
      } 
      // Method 2: Close tab (works if tab was opened by script)
      else if (window.history.length <= 1) {
        window.close();
      }
      // Method 3: Redirect to a neutral page
      else {
        window.location.href = 'about:blank';
      }
    } catch (error) {
      // Fallback: Try to redirect to Google or show alert
      try {
        window.location.href = 'https://www.google.com';
      } catch (redirectError) {
        alert('Please close this tab manually or navigate to another website.');
        // As last resort, try to close
        window.close();
      }
    }
  });
  
  // Allow enter to continue after timer expires
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !continueBtn.disabled && !e.shiftKey) {
      e.preventDefault();
      continueBtn.click();
    }
    
    // Allow Escape key to trigger cancel button
    if (e.key === 'Escape') {
      e.preventDefault();
      cancelBtn.click();
    }
  });
  
  // Make sure click events work even when typing
  cancelBtn.addEventListener('mousedown', function(e) {
    e.preventDefault(); // Prevent focus loss from input
  });
  
  cancelBtn.addEventListener('mouseup', function(e) {
    e.preventDefault();
    // Trigger the click after a small delay to ensure it processes
    setTimeout(() => {
      cancelBtn.click();
    }, 10);
  });
}

function removeOverlay() {
  const overlay = document.getElementById('youtube-intention-overlay');
  if (overlay) {
    overlay.remove();
    document.body.style.overflow = '';
  }
}

// Allow escape key to trigger cancel, but prevent other bypassing
document.addEventListener('keydown', function(e) {
  const overlay = document.getElementById('youtube-intention-overlay');
  if (overlay) {
    if (e.key === 'Escape') {
      // Allow escape to trigger cancel
      const cancelBtn = document.querySelector('.intention-button.cancel');
      if (cancelBtn) {
        cancelBtn.click();
      }
    } else if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
      // Still prevent refresh attempts
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }
});
