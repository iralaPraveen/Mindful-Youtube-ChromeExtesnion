// src/handleCancel.js
function handleCancel() {
  // Remove the overlay first
  closeOverlay();

  // Show a friendly message overlay
  const instructionOverlay = document.createElement('div');
  instructionOverlay.innerHTML = `
    <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0,0,0,0.8); display: flex; align-items: center;
                justify-content: center; z-index: 999999; color: white;
                font-family: sans-serif; text-align: center;">
      <div style="background: #333; padding: 30px; border-radius: 10px; max-width: 400px;">
        <h2>🎯 Stay Focused!</h2>
        <p>You've chosen to step away from YouTube. Here are your options:</p>
        <div style="margin: 20px 0;">
          <button onclick="window.close()" style="margin: 5px; padding: 10px 20px;
                  background: #ff4757; color: white; border: none; border-radius: 5px;
                  cursor: pointer;">Close Tab</button>
          <button onclick="history.back()" style="margin: 5px; padding: 10px 20px;
                  background: #5352ed; color: white; border: none; border-radius: 5px;
                  cursor: pointer;">Go Back</button>
          <button onclick="window.location.href='https://www.google.com'"
                  style="margin: 5px; padding: 10px 20px; background: #2ed573;
                  color: white; border: none; border-radius: 5px; cursor: pointer;">
                  Go to Google</button>
        </div>
        <small>Or navigate to any other website using the address bar</small>
      </div>
    </div>
  `;
  document.body.appendChild(instructionOverlay);
}
