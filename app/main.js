// app/main.js

document.addEventListener('DOMContentLoaded', () => {
  const statusEl = document.getElementById('status');

  function logStatus(msg) {
    console.log('[TizenVidious]', msg);
    if (statusEl) statusEl.textContent = msg;
  }

  logStatus('TizenVidious loaded successfully.');

  // Remote & Media Key Listener
  window.addEventListener('keydown', (event) => {
    switch (event.key || event.keyCode) {
      case 'MediaPlayPause':
      case 10252:
        logStatus('Media Key Pressed: Play/Pause');
        break;
      case 'MediaPlay':
      case 415:
        logStatus('Media Key Pressed: Play');
        break;
      case 'MediaPause':
      case 19:
        logStatus('Media Key Pressed: Pause');
        break;
      case 'ArrowLeft':
      case 37:
        logStatus('Navigation: Left');
        break;
      case 'ArrowRight':
      case 39:
        logStatus('Navigation: Right');
        break;
      case 'ArrowUp':
      case 38:
        logStatus('Navigation: Up');
        break;
      case 'ArrowDown':
      case 40:
        logStatus('Navigation: Down');
        break;
      case 'Enter':
      case 13:
        logStatus('Navigation: Select');
        break;
      case 10009: // Tizen Return/Back Key
        logStatus('Back Button Pressed');
        break;
      default:
        logStatus(`Key Pressed: ${event.key} (Code: ${event.keyCode})`);
        break;
    }
  });
});