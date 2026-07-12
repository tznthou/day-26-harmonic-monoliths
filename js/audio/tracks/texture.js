/**
 * Texture Track
 * High-frequency ambient textures - crystalline sounds
 */

import { getRandomScaleNote } from '../harmony.js';
import { humanizeTime, humanizeVelocity } from '../transport.js';
import { getEffectsInput } from '../effects.js';

let synth, noise, noiseFilter, noiseGain;
let sparkleGain, sparkleFilter;
let loop;
let isActive = false;

/**
 * Initialize texture track
 */
export function initTexture() {
  // === Noise Layer (rain/shimmer) ===
  // [H07 Fix] Lowered from 8000 to 4000 Hz for more musical content
  noiseFilter = new Tone.Filter({
    frequency: 4000,
    type: 'highpass',
    rolloff: -12
  });

  noiseGain = new Tone.Gain(0).connect(getEffectsInput());
  noiseFilter.connect(noiseGain);

  noise = new Tone.Noise({
    type: 'pink',
    playbackRate: 0.5
  }).connect(noiseFilter);

  // === Sparkle Layer (crystalline pings) ===
  // [H07 Fix] Lowered from 4000 to 2000 Hz for richer harmonics
  sparkleFilter = new Tone.Filter({
    frequency: 2000,
    type: 'highpass',
    rolloff: -12
  });

  sparkleGain = new Tone.Gain(0).connect(getEffectsInput());
  sparkleFilter.connect(sparkleGain);

  // High, bell-like synth
  synth = new Tone.Synth({
    oscillator: {
      type: 'sine'
    },
    envelope: {
      attack: 0.005,
      decay: 0.3,
      sustain: 0,
      release: 1.5
    }
  }).connect(sparkleFilter);

  // Random sparkle triggers
  loop = new Tone.Loop((time) => {
    if (!isActive) return;

    // Random chance to trigger a sparkle
    if (Math.random() > 0.4) {
      const note = getRandomScaleNote(5 + Math.floor(Math.random() * 2));
      const humanizedTime = time + humanizeTime(0.03);
      const velocity = humanizeVelocity(0.3, 0.15);

      synth.triggerAttackRelease(note, '8n', humanizedTime, velocity);

      // Notify visual layer (rendered at audio time via Tone.Draw)
      document.dispatchEvent(new CustomEvent('monolith:note', {
        detail: { track: 'texture', velocity, time: humanizedTime }
      }));
    }
  }, '8n');
}

/**
 * Start texture track
 */
export function startTexture() {
  if (isActive) return;
  isActive = true;

  // Start noise
  noise.start();
  noiseGain.gain.rampTo(0.08, 3);

  // Start sparkles
  loop.start(0);
  sparkleGain.gain.rampTo(0.25, 2);
}

/**
 * Stop texture track
 */
export function stopTexture() {
  if (!isActive) return;
  isActive = false;

  // [C03 Fix] Stop the loop to prevent memory leak
  loop.stop();

  // Fade out noise
  noiseGain.gain.rampTo(0, 2);

  // [C03 Fix] Use Tone.Transport for scheduling noise stop
  Tone.Transport.scheduleOnce(() => {
    noise.stop();
  }, '+2');

  // Fade out sparkles
  sparkleGain.gain.rampTo(0, 1.5);
}

/**
 * Check if texture is active
 * @returns {boolean}
 */
export function isTextureActive() {
  return isActive;
}

/**
 * Set texture density
 * @param {number} density - 0-1 density level
 */
export function setTextureDensity(density) {
  // Adjust noise volume
  if (isActive) {
    noiseGain.gain.rampTo(density * 0.12, 0.5);
  }
}

/**
 * Set sparkle brightness
 * @param {number} freq - Filter frequency
 */
export function setSparkleBrightness(freq) {
  sparkleFilter.frequency.rampTo(freq, 0.5);
}
