/**
 * Scene Manager
 * Handles overall visual scene and UI updates.
 * All music-driven visuals are wired here: note pulses,
 * chord-driven sky crossfade, hint dismissal, mute control.
 */

import { Monolith } from './monolith.js';
import { onChordChange } from '../audio/harmony.js';
import { toggleMute } from '../audio/effects.js';

// Per-track flash duration (ms) - slower tracks pulse longer
const PULSE_DURATION = {
  bass: 500,
  arpeggio: 150,
  texture: 350
};

let monoliths = [];
const monolithByTrack = {};
let chordDisplay;

/**
 * Initialize scene
 * @param {Object} tracks - Track modules { bass, pad, arpeggio, texture }
 */
export function initScene(tracks) {
  chordDisplay = document.getElementById('chord-display');

  // Initialize monoliths
  const wrappers = document.querySelectorAll('.monolith-wrapper');

  wrappers.forEach((wrapper) => {
    const trackName = wrapper.dataset.track;
    const trackModule = getTrackModule(trackName, tracks);

    if (trackModule) {
      const monolith = new Monolith(wrapper, trackName, trackModule);
      monoliths.push(monolith);
      monolithByTrack[trackName] = monolith;
    }
  });

  bindNotePulses();
  bindChordVisuals();
  bindHint();
  bindMuteButton();
}

/**
 * Get track module by name
 * @param {string} name - Track name
 * @param {Object} tracks - Track modules
 * @returns {Object} Track module with start/stop methods
 */
function getTrackModule(name, tracks) {
  switch (name) {
    case 'bass':
      return {
        start: tracks.bass.startBass,
        stop: tracks.bass.stopBass
      };
    case 'pad':
      return {
        start: tracks.pad.startPad,
        stop: tracks.pad.stopPad
      };
    case 'arpeggio':
      return {
        start: tracks.arpeggio.startArpeggio,
        stop: tracks.arpeggio.stopArpeggio
      };
    case 'texture':
      return {
        start: tracks.texture.startTexture,
        stop: tracks.texture.stopTexture
      };
    default:
      return null;
  }
}

/**
 * Notes emitted by audio tracks flash their monolith,
 * aligned to audio time via Tone.Draw.
 */
function bindNotePulses() {
  document.addEventListener('monolith:note', (e) => {
    const { track, velocity, time } = e.detail;
    const monolith = monolithByTrack[track];
    if (!monolith || !monolith.getState()) return;

    Tone.Draw.schedule(() => {
      monolith.pulse(velocity, PULSE_DURATION[track] || 300);
    }, time);
  });
}

/**
 * Chord changes drive the sky crossfade, chord display,
 * and a slow swell on the pad monolith.
 */
function bindChordVisuals() {
  onChordChange((chord, time) => {
    Tone.Draw.schedule(() => {
      updateChordDisplay(chord.name);
      updateSky(chord.name);

      const pad = monolithByTrack.pad;
      if (pad && pad.getState()) {
        pad.pulse(0.5, 1500);
      }
    }, time);
  });
}

/**
 * Crossfade sky layers to match the current chord
 * @param {string} chordName - Chord name (Dm, Bb, F, C)
 */
function updateSky(chordName) {
  document.querySelectorAll('.sky-layer').forEach((layer) => {
    layer.classList.toggle('active', layer.dataset.chord === chordName);
  });
}

/**
 * Update chord display
 * @param {string} chordName - Chord name to display
 */
function updateChordDisplay(chordName) {
  if (chordDisplay) {
    // Fade transition
    chordDisplay.style.opacity = '0';
    setTimeout(() => {
      chordDisplay.textContent = chordName;
      chordDisplay.style.opacity = '1';
    }, 150);
  }
}

/**
 * The scene hint fades out on the first monolith awakening.
 */
function bindHint() {
  const hint = document.getElementById('scene-hint');
  if (!hint) return;

  document.addEventListener('monolith:awakened', () => {
    hint.classList.add('dismissed');
  }, { once: true });
}

/**
 * Mute button toggles master volume and swaps its icon.
 */
function bindMuteButton() {
  const btn = document.getElementById('mute-btn');
  const iconOn = document.getElementById('icon-sound-on');
  const iconOff = document.getElementById('icon-sound-off');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const muted = toggleMute();
    btn.setAttribute('aria-pressed', String(muted));
    btn.setAttribute('aria-label', muted ? '取消靜音' : '靜音');
    iconOn.classList.toggle('hidden', muted);
    iconOff.classList.toggle('hidden', !muted);
  });
}

/**
 * Show main scene (after start screen)
 */
export function showScene() {
  const scene = document.getElementById('scene');
  if (scene) {
    scene.style.opacity = '1';
  }
}

/**
 * Get all monolith instances
 * @returns {Monolith[]}
 */
export function getMonoliths() {
  return monoliths;
}

/**
 * Get active monolith count
 * @returns {number}
 */
export function getActiveCount() {
  return monoliths.filter(m => m.getState()).length;
}
