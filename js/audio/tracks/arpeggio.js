/**
 * Arpeggio Track
 * Melodic arpeggiated patterns with humanization
 */

import { getArpeggioNotes } from '../harmony.js';
import { humanizeTime, humanizeVelocity } from '../transport.js';
import { getEffectsInput } from '../effects.js';

let synth, filter, gain;
let sequence;
let isActive = false;
let noteIndex = 0;

// Arpeggio patterns (rhythm variations)
const PATTERNS = [
  [0, 2, 4, 2],           // Basic up-down
  [0, 1, 2, 3, 4, 3, 2, 1], // Full sweep
  [0, 2, 1, 3, 2, 4],     // Interlaced
  [0, 4, 2, 4, 1, 4, 3, 4], // Pedal tone
];

let currentPattern = PATTERNS[0];

/**
 * Initialize arpeggio track
 */
export function initArpeggio() {
  // Bright filter for clarity
  filter = new Tone.Filter({
    frequency: 3000,
    type: 'lowpass',
    rolloff: -12
  });

  // Track gain
  gain = new Tone.Gain(0).connect(getEffectsInput());
  filter.connect(gain);

  // Mono synth for clean melodic lines
  synth = new Tone.MonoSynth({
    oscillator: {
      type: 'sawtooth'
    },
    filter: {
      Q: 2,
      type: 'lowpass',
      rolloff: -24
    },
    envelope: {
      attack: 0.01,
      decay: 0.2,
      sustain: 0.3,
      release: 0.8
    },
    filterEnvelope: {
      attack: 0.01,
      decay: 0.4,
      sustain: 0.2,
      release: 0.5,
      baseFrequency: 400,
      octaves: 3
    }
  }).connect(filter);

  // Scheduled loop for arpeggios
  sequence = new Tone.Loop((time) => {
    if (!isActive) return;

    const notes = getArpeggioNotes(4);
    const patternIndex = currentPattern[noteIndex % currentPattern.length];
    const note = notes[patternIndex % notes.length];

    const humanizedTime = time + humanizeTime(0.025);
    const velocity = humanizeVelocity(0.7, 0.2);

    synth.triggerAttackRelease(note, '16n', humanizedTime, velocity);

    // Notify visual layer (rendered at audio time via Tone.Draw)
    document.dispatchEvent(new CustomEvent('monolith:note', {
      detail: { track: 'arpeggio', velocity, time: humanizedTime }
    }));

    noteIndex++;

    // Occasionally change pattern for variation
    if (noteIndex % 32 === 0 && Math.random() > 0.5) {
      currentPattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    }
  }, '16n'); // 16th notes
}

/**
 * Start arpeggio track
 */
export function startArpeggio() {
  if (isActive) return;
  isActive = true;
  noteIndex = 0;

  sequence.start(0);

  // Fade in
  gain.gain.rampTo(0.35, 1.5);
}

/**
 * Stop arpeggio track
 */
export function stopArpeggio() {
  if (!isActive) return;
  isActive = false;

  // [C03 Fix] Stop the sequence to prevent memory leak
  sequence.stop();

  // Fade out
  gain.gain.rampTo(0, 1);
}

/**
 * Check if arpeggio is active
 * @returns {boolean}
 */
export function isArpeggioActive() {
  return isActive;
}

/**
 * Set arpeggio complexity (pattern selection)
 * @param {number} level - 0-3 complexity level
 */
export function setArpeggioComplexity(level) {
  const idx = Math.min(level, PATTERNS.length - 1);
  currentPattern = PATTERNS[idx];
}

/**
 * Set arpeggio brightness
 * @param {number} freq - Filter frequency
 */
export function setArpeggioBrightness(freq) {
  filter.frequency.rampTo(freq, 0.5);
}
