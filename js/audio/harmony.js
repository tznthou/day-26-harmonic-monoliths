/**
 * Harmony Engine
 * D Minor scale and chord progression management
 */

// D Minor scale notes
export const SCALE = {
  D: ['D', 'E', 'F', 'G', 'A', 'Bb', 'C'],
  notes: ['D', 'E', 'F', 'G', 'A', 'Bb', 'C']
};

// Chord definitions in D Minor
export const CHORDS = {
  i:   { name: 'Dm',  notes: ['D', 'F', 'A'],    bass: 'D' },
  VI:  { name: 'Bb',  notes: ['Bb', 'D', 'F'],   bass: 'Bb' },
  III: { name: 'F',   notes: ['F', 'A', 'C'],    bass: 'F' },
  VII: { name: 'C',   notes: ['C', 'E', 'G'],    bass: 'C' }
};

// Chord progression: i → VI → III → VII
export const PROGRESSION = ['i', 'VI', 'III', 'VII'];

// State
let currentChordIndex = 0;
let barsOnCurrentChord = 0;
const BARS_PER_CHORD = 4; // Change chord every 4 bars

// Callbacks
const chordChangeCallbacks = [];

/**
 * Get current chord
 * @returns {Object} Current chord object
 */
export function getCurrentChord() {
  const chordKey = PROGRESSION[currentChordIndex];
  return CHORDS[chordKey];
}

/**
 * Get current chord name for display
 * @returns {string} Chord name (e.g., "Dm", "Bb")
 */
export function getCurrentChordName() {
  return getCurrentChord().name;
}

/**
 * Advance to next chord (called internally)
 * @param {number} time - Audio context time from scheduler
 */
function advanceChord(time) {
  currentChordIndex = (currentChordIndex + 1) % PROGRESSION.length;
  const newChord = getCurrentChord();

  // Notify listeners with scheduling time
  chordChangeCallbacks.forEach(cb => cb(newChord, time));
}

/**
 * Register chord change callback
 * @param {Function} callback - Called with new chord object
 */
export function onChordChange(callback) {
  chordChangeCallbacks.push(callback);
}

/**
 * Initialize harmony engine - schedule chord changes
 */
export function initHarmony() {
  // [H06 Fix] Reset state to ensure consistent initialization
  barsOnCurrentChord = 0;
  currentChordIndex = 0;

  // Schedule chord progression on every bar
  // [H06 Fix] Add startTime parameter (0) to ensure counting starts from bar 0
  Tone.Transport.scheduleRepeat((time) => {
    barsOnCurrentChord++;

    if (barsOnCurrentChord >= BARS_PER_CHORD) {
      barsOnCurrentChord = 0;
      advanceChord(time);
    }
  }, '1m', 0); // Every measure, starting from position 0
}

/**
 * Get notes for arpeggio based on current chord
 * @param {number} octave - Base octave
 * @returns {string[]} Array of note names with octave
 */
export function getArpeggioNotes(octave = 4) {
  const chord = getCurrentChord();
  const extended = [
    ...chord.notes.map(n => n + octave),
    ...chord.notes.map(n => n + (octave + 1))
  ];
  return extended;
}

/**
 * Get bass note for current chord
 * @param {number} octave - Octave (default 1 for sub-bass)
 * @returns {string} Bass note with octave
 */
export function getBassNote(octave = 1) {
  const chord = getCurrentChord();
  return chord.bass + octave;
}

/**
 * Get pad chord notes
 * @param {number} octave - Base octave
 * @returns {string[]} Chord notes with octave
 */
export function getPadNotes(octave = 3) {
  const chord = getCurrentChord();
  return chord.notes.map(n => n + octave);
}

/**
 * Get random scale note for texture
 * @param {number} octave - Octave
 * @returns {string} Random scale note
 */
export function getRandomScaleNote(octave = 5) {
  const note = SCALE.notes[Math.floor(Math.random() * SCALE.notes.length)];
  return note + octave;
}
