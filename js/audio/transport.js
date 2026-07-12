/**
 * Transport - Master Clock
 * Global tempo and timing control
 */

export const BPM = 90;

export function initTransport() {
  Tone.Transport.bpm.value = BPM;
  Tone.Transport.swing = 0.05; // Subtle swing for groove
  Tone.Transport.swingSubdivision = '16n';
}

/**
 * Start Transport (with state check)
 */
export function startTransport() {
  // [M06 Fix] 防止重複啟動
  if (Tone.Transport.state === 'started') {
    console.warn('Transport already started');
    return;
  }
  Tone.Transport.start();
}

/**
 * Stop Transport (with state check)
 */
export function stopTransport() {
  // [M06 Fix] 防止重複停止
  if (Tone.Transport.state === 'stopped') {
    return;
  }
  Tone.Transport.stop();
}

/**
 * Humanize timing - add subtle random offset
 * @param {number} maxOffset - Maximum offset in seconds (default ±20ms)
 * @returns {number} Random offset value
 */
export function humanizeTime(maxOffset = 0.020) {
  return (Math.random() - 0.5) * 2 * maxOffset;
}

/**
 * Humanize velocity - random velocity variation
 * @param {number} base - Base velocity (default 0.8)
 * @param {number} variance - Variance amount (default 0.15)
 * @returns {number} Randomized velocity between 0 and 1
 */
export function humanizeVelocity(base = 0.8, variance = 0.15) {
  const vel = base + (Math.random() - 0.5) * 2 * variance;
  return Math.max(0.3, Math.min(1.0, vel));
}

/**
 * Get current beat position
 * @returns {number} Current beat (0-indexed)
 */
export function getCurrentBeat() {
  const position = Tone.Transport.position;
  const [bars, beats] = position.split(':').map(Number);
  return bars * 4 + beats;
}

/**
 * Notify the visual layer that a note played.
 * The scene manager renders the pulse at audio time via Tone.Draw.
 * @param {string} track - Track name (bass, arpeggio, texture)
 * @param {number} velocity - Note velocity (0-1)
 * @param {number} time - Audio-context time the note plays
 */
export function emitNote(track, velocity, time) {
  document.dispatchEvent(new CustomEvent('monolith:note', {
    detail: { track, velocity, time }
  }));
}
