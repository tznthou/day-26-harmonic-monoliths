/**
 * Sub-Bass Track
 * Deep, rumbling bass foundation with FM synthesis
 */

import { getBassNote, onChordChange } from '../harmony.js';
import { humanizeTime, humanizeVelocity } from '../transport.js';
import { getEffectsInput } from '../effects.js';

let synth, filter, lfo, gain;
let loop;
let isActive = false;

/**
 * Initialize bass track
 */
export function initBass() {
  // Low-pass filter with LFO modulation
  filter = new Tone.Filter({
    frequency: 200,
    type: 'lowpass',
    rolloff: -24
  });

  // LFO for filter cutoff - breathing effect
  lfo = new Tone.LFO({
    frequency: 0.15,
    min: 150,
    max: 400
  }).connect(filter.frequency);

  // Track gain with fade capability
  gain = new Tone.Gain(0).connect(getEffectsInput());
  filter.connect(gain);

  // FM Synth for rich sub-bass
  synth = new Tone.FMSynth({
    harmonicity: 0.5,
    modulationIndex: 2,
    oscillator: {
      type: 'sine'
    },
    envelope: {
      attack: 0.1,
      decay: 0.3,
      sustain: 0.8,
      release: 1.5
    },
    modulation: {
      type: 'sine'
    },
    modulationEnvelope: {
      attack: 0.2,
      decay: 0.3,
      sustain: 0.5,
      release: 1
    }
  }).connect(filter);

  // Schedule bass pattern
  loop = new Tone.Loop((time) => {
    if (!isActive) return;

    const note = getBassNote(1);
    const humanizedTime = time + humanizeTime(0.015);
    const velocity = humanizeVelocity(0.85, 0.1);

    synth.triggerAttackRelease(note, '2n', humanizedTime, velocity);

    // Notify visual layer (rendered at audio time via Tone.Draw)
    document.dispatchEvent(new CustomEvent('monolith:note', {
      detail: { track: 'bass', velocity, time: humanizedTime }
    }));
  }, '2n'); // Half note pattern

  // Listen for chord changes
  onChordChange(() => {
    // Bass will automatically use new chord's bass note
  });
}

/**
 * Start bass track
 */
export function startBass() {
  if (isActive) return;
  isActive = true;

  lfo.start();
  loop.start(0);

  // Fade in
  gain.gain.rampTo(0.7, 2);
}

/**
 * Stop bass track
 */
export function stopBass() {
  if (!isActive) return;
  isActive = false;

  // [C03 Fix] Stop the loop to prevent memory leak
  loop.stop();

  // Fade out
  gain.gain.rampTo(0, 1.5);
}

/**
 * Check if bass is active
 * @returns {boolean}
 */
export function isBassActive() {
  return isActive;
}

/**
 * Set bass filter cutoff
 * @param {number} freq - Frequency in Hz
 */
export function setBassFilter(freq) {
  filter.frequency.rampTo(freq, 0.5);
}
