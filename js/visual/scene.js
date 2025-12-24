/**
 * Scene Manager
 * Handles overall visual scene and UI updates
 */

import { Monolith } from './monolith.js';
import { getCurrentChordName, onChordChange } from '../audio/harmony.js';

let monoliths = [];
let chordDisplay, bpmDisplay;

/**
 * Initialize scene
 * @param {Object} tracks - Track modules { bass, pad, arpeggio, texture }
 */
export function initScene(tracks) {
  // Get display elements
  chordDisplay = document.getElementById('chord-display');
  bpmDisplay = document.getElementById('bpm-display');

  // Initialize monoliths
  const wrappers = document.querySelectorAll('.monolith-wrapper');

  wrappers.forEach((wrapper) => {
    const trackName = wrapper.dataset.track;
    const trackModule = getTrackModule(trackName, tracks);

    if (trackModule) {
      const monolith = new Monolith(wrapper, trackName, trackModule);
      monoliths.push(monolith);
    }
  });

  // Update chord display on change
  onChordChange((chord) => {
    updateChordDisplay(chord.name);
  });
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
