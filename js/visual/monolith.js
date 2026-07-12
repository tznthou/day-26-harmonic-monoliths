/**
 * Monolith Controller
 * Handles individual monolith state and interactions
 */

export class Monolith {
  /**
   * @param {HTMLElement} element - Monolith wrapper element
   * @param {string} trackName - Track identifier (bass, pad, arpeggio, texture)
   * @param {Object} trackModule - Track audio module
   */
  constructor(element, trackName, trackModule) {
    this.element = element;
    this.trackName = trackName;
    this.track = trackModule;
    this.isActive = false;

    this.monolithEl = element.querySelector('.monolith');

    this.bindEvents();
  }

  /**
   * Bind click, touch, and keyboard events
   */
  bindEvents() {
    this.element.addEventListener('click', () => this.toggle());

    // Touch support
    this.element.addEventListener('touchend', (e) => {
      e.preventDefault();
      this.toggle();
    });

    // [M03 Fix] 鍵盤支援 (Enter / Space)
    this.element.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.toggle();
      }
    });
  }

  /**
   * Toggle monolith state
   */
  toggle() {
    if (this.isActive) {
      this.deactivate();
    } else {
      this.activate();
    }
  }

  /**
   * Activate monolith - rise and start audio
   */
  activate() {
    this.isActive = true;
    this.element.classList.add('active');

    // [M03 Fix] 更新 ARIA 狀態
    this.element.setAttribute('aria-pressed', 'true');

    // Start corresponding track
    if (this.track.start) {
      this.track.start();
    }

    // First awakening dismisses the scene hint
    document.dispatchEvent(new CustomEvent('monolith:awakened', {
      detail: { track: this.trackName }
    }));
  }

  /**
   * Deactivate monolith - descend and stop audio
   */
  deactivate() {
    this.isActive = false;
    this.element.classList.remove('active');

    // [M03 Fix] 更新 ARIA 狀態
    this.element.setAttribute('aria-pressed', 'false');

    // Stop corresponding track
    if (this.track.stop) {
      this.track.stop();
    }
  }

  /**
   * Get active state
   * @returns {boolean}
   */
  getState() {
    return this.isActive;
  }

  /**
   * Flash the crystal in sync with a note.
   * Uses Web Animations API on `filter` only - it composes cleanly
   * with the CSS float/glow animations (which own transform/opacity).
   * @param {number} velocity - Note velocity (0-1), scales brightness
   * @param {number} duration - Flash duration in ms
   */
  pulse(velocity = 0.8, duration = 300) {
    if (!this.monolithEl) return;

    this.monolithEl.animate(
      [
        { filter: 'brightness(1)' },
        { filter: `brightness(${1 + velocity * 0.9})`, offset: 0.15 },
        { filter: 'brightness(1)' }
      ],
      { duration, easing: 'ease-out' }
    );
  }
}
