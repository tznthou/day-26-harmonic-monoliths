/**
 * Effects Chain
 * Master effects: Compressor → Reverb → Delay → Limiter
 */

const DEFAULT_MASTER_LEVEL = 0.8;

let compressor, reverb, delay, limiter;
let masterGain;
let isMuted = false;

/**
 * Initialize effects chain
 * @returns {Promise<Object>} Effects chain nodes
 */
export async function initEffects() {
  // Master gain for overall volume control
  masterGain = new Tone.Gain(DEFAULT_MASTER_LEVEL).toDestination();

  // Limiter - prevents clipping
  limiter = new Tone.Limiter(-1).connect(masterGain);

  // Ping-pong Delay - stereo movement
  delay = new Tone.PingPongDelay({
    delayTime: '8n.',   // Dotted eighth note
    feedback: 0.25,
    wet: 0.15
  }).connect(limiter);

  // Reverb - lush spatial depth (requires async generation)
  reverb = new Tone.Reverb({
    decay: 4,
    preDelay: 0.1,
    wet: 0.35
  });

  // [C01 Fix] Wait for reverb impulse response to generate
  await reverb.generate();
  reverb.connect(delay);

  // Compressor - glue and dynamics control
  compressor = new Tone.Compressor({
    threshold: -20,
    ratio: 4,
    attack: 0.02,
    release: 0.25
  }).connect(reverb);

  return {
    input: compressor,  // Connect tracks here
    compressor,
    reverb,
    delay,
    limiter,
    masterGain
  };
}

/**
 * Get the effects input node (for connecting tracks)
 * @returns {Tone.Compressor} Input node
 */
export function getEffectsInput() {
  return compressor;
}

/**
 * Set master volume
 * @param {number} level - Volume level (0-1)
 * @param {number} rampTime - Ramp time in seconds
 */
export function setMasterVolume(level, rampTime = 0.1) {
  masterGain.gain.rampTo(level, rampTime);
}

/**
 * Toggle master mute
 * @returns {boolean} New muted state
 */
export function toggleMute() {
  isMuted = !isMuted;
  masterGain.gain.rampTo(isMuted ? 0 : DEFAULT_MASTER_LEVEL, 0.3);
  return isMuted;
}

/**
 * Set reverb wet amount
 * @param {number} wet - Wet amount (0-1)
 */
export function setReverbWet(wet) {
  reverb.wet.rampTo(wet, 0.5);
}

/**
 * Set delay wet amount
 * @param {number} wet - Wet amount (0-1)
 */
export function setDelayWet(wet) {
  delay.wet.rampTo(wet, 0.5);
}
