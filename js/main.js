/**
 * The Harmonic Monoliths
 * Main entry point - initializes audio and visual systems
 */

// Audio modules
import { initTransport, startTransport } from './audio/transport.js';
import { initHarmony } from './audio/harmony.js';
import { initEffects } from './audio/effects.js';

// Track modules
import * as bass from './audio/tracks/bass.js';
import * as pad from './audio/tracks/pad.js';
import * as arpeggio from './audio/tracks/arpeggio.js';
import * as texture from './audio/tracks/texture.js';

// Visual modules
import { initScene, showScene } from './visual/scene.js';

/**
 * Show error message to user
 * @param {string} message - Error message
 */
function showErrorMessage(message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'fixed top-4 left-1/2 -translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-lg z-50 text-sm';
  errorDiv.textContent = message;
  document.body.appendChild(errorDiv);

  // Auto-remove after 5 seconds
  setTimeout(() => errorDiv.remove(), 5000);
}

/**
 * Initialize all systems
 * @returns {Promise<boolean>} true if initialization succeeded
 */
async function init() {
  console.log('🗿 The Harmonic Monoliths - Initializing...');

  // [H02 Fix] Handle Tone.start() failure
  try {
    await Tone.start();
    console.log('🔊 Audio context started');
  } catch (error) {
    console.error('❌ Audio context failed to start:', error);
    showErrorMessage('無法啟動音訊系統，請檢查瀏覽器權限或重新整理頁面。');
    return false;
  }

  // Initialize audio systems
  initTransport();
  initHarmony();

  // [C01 Fix] Await async effects initialization
  await initEffects();

  // Initialize tracks
  bass.initBass();
  pad.initPad();
  arpeggio.initArpeggio();
  texture.initTexture();

  console.log('🎹 Audio engine ready');

  // Initialize visual scene with track references
  initScene({
    bass,
    pad,
    arpeggio,
    texture
  });

  console.log('🎨 Visual scene ready');

  // Start the transport
  startTransport();

  // Show main scene
  showScene();

  console.log('✨ System ready - click the monoliths!');
  return true;
}

/**
 * Handle screen transition: single click on BEGIN
 * initializes audio (user gesture) with a loading state
 */
function handleScreens() {
  const startScreen = document.getElementById('start-screen');
  const startBtn = document.getElementById('start-btn');
  const startBtnLabel = document.getElementById('start-btn-label');

  startBtn.addEventListener('click', async () => {
    // Loading state covers reverb impulse generation
    startBtn.classList.add('loading');
    startBtnLabel.textContent = 'AWAKENING';

    const ok = await init();

    if (ok) {
      startScreen.classList.add('hidden');
    } else {
      // Restore button so the user can retry
      startBtn.classList.remove('loading');
      startBtnLabel.textContent = 'BEGIN';
    }
  });
}

// Wait for DOM
document.addEventListener('DOMContentLoaded', handleScreens);
