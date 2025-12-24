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
}
