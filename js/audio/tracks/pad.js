/**
 * Chord Pad Track
 * Warm, evolving pad with unison detune
 */

import { getPadNotes, onChordChange, getCurrentChord } from '../harmony.js';
import { humanizeVelocity } from '../transport.js';
import { getEffectsInput } from '../effects.js';

let synth, filter, lfo, gain, chorus;
let currentNotes = [];
let isActive = false;

/**
 * Initialize pad track
 */
export function initPad() {
  // Filter for warmth control
  filter = new Tone.Filter({
    frequency: 1200,
    type: 'lowpass',
    rolloff: -12
  });

  // Slow LFO for filter movement
  lfo = new Tone.LFO({
    frequency: 0.08,
    min: 800,
    max: 2000
  }).connect(filter.frequency);

  // Track gain
  gain = new Tone.Gain(0).connect(getEffectsInput());
  filter.connect(gain);

  // PolySynth with detune for richness
  synth = new Tone.PolySynth(Tone.Synth, {
    oscillator: {
      type: 'triangle'
    },
    envelope: {
      attack: 1.5,
      decay: 0.5,
      sustain: 0.8,
      release: 3
    }
  }).connect(filter);

  // Add chorus effect for unison-like thickness
  chorus = new Tone.Chorus({
    frequency: 0.5,
    delayTime: 3.5,
    depth: 0.7,
    wet: 0.5
  }).connect(filter);

  // [H03 Fix] Start chorus LFO
  chorus.start();

  synth.disconnect();
  synth.connect(chorus);

  // Listen for chord changes
  onChordChange((newChord, time) => {
    if (isActive) {
      transitionToChord(newChord, time);
    }
  });
}

/**
 * Smoothly transition to new chord
 * @param {Object} chord - New chord object
 * @param {number} time - Audio context time from scheduler
 */
function transitionToChord(chord, time) {
  // Release current notes
  if (currentNotes.length > 0) {
    synth.releaseAll(time);
  }

  // Use passed scheduling time + offset for accurate timing
  const chordTime = time + 0.1;
  playCurrentChord(chordTime);
}

/**
 * Play current chord
 * @param {number} [time] - Optional scheduling time (defaults to Tone.now())
 */
function playCurrentChord(time) {
  currentNotes = getPadNotes(3);
  const velocity = humanizeVelocity(0.5, 0.1);

  // Use provided time or current audio time
  const baseTime = time ?? Tone.now();

  currentNotes.forEach((note, i) => {
    // Slight timing offset for each note
    const delay = i * 0.05;
    if (isActive) {
      synth.triggerAttack(note, baseTime + delay, velocity);
    }
  });
}

/**
 * Start pad track
 */
export function startPad() {
  if (isActive) return;
  isActive = true;

  lfo.start();

  // Fade in
  gain.gain.rampTo(0.4, 3);

  // Play initial chord
  playCurrentChord();
}

/**
 * Stop pad track
 */
export function stopPad() {
  if (!isActive) return;
  isActive = false;

  // Fade out and release
  gain.gain.rampTo(0, 2);

  // Use audio clock for release scheduling
  Tone.Transport.scheduleOnce(() => {
    synth.releaseAll();
    currentNotes = [];
  }, '+0.5');
}

/**
 * Check if pad is active
 * @returns {boolean}
 */
export function isPadActive() {
  return isActive;
}

/**
 * Set pad brightness (filter cutoff)
 * @param {number} freq - Frequency in Hz
 */
export function setPadBrightness(freq) {
  filter.frequency.rampTo(freq, 1);
}
