# The Harmonic Monoliths

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![Tone.js](https://img.shields.io/badge/Tone.js-14.8.49-F734A3.svg)](https://tonejs.github.io/)
[![CSS 3D](https://img.shields.io/badge/CSS-3D%20Transforms-1572B6.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/perspective)
[![Accessibility](https://img.shields.io/badge/A11y-ARIA%20Ready-green.svg)](https://www.w3.org/WAI/ARIA/)

[← Back to Muripo HQ](https://tznthou.github.io/muripo-hq/) | [🔊 Live Demo](https://tznthou.github.io/day-26-harmonic-monoliths/) | [中文](README.md)

A generative music installation that lets you conduct a high-quality ambient concert through simple interactions. Four crystal monoliths rise from the ground, each controlling a musical dimension. As the sunset glow falls upon them, what you hear is not just notes—it's an ever-evolving soundscape.

![The Harmonic Monoliths](assets/preview.png)

> **"You are not just playing notes; you are conducting an evolution of sound."**

---

## Core Concept

This is not a "player"—it's an **automatic composition system**.

Users adjust "emotional parameters," while the system translates these into musically coherent notes. When you click to raise the "Melody Monolith," you don't just hear a note getting louder—you hear the **melody becoming more ornate and soaring**—yet it still perfectly harmonizes with the underlying bass and rhythm.

---

## The Four Monoliths

| Monolith | Color | Musical Dimension | Controls |
|----------|-------|-------------------|----------|
| **Sub-Bass** | Deep Purple `#4A1A6B` | Bass Foundation | Bass depth and filter cutoff |
| **Chord Pad** | Amber `#D4820E` | Harmonic Bed | Chord thickness and brightness |
| **Arpeggio** | Teal `#0E8E9E` | Melodic Lines | Arpeggio complexity and rhythm |
| **Texture** | Golden `#E6B84D` | Ambient Sounds | High-frequency texture density |

---

## Musical Architecture

### Harmony Engine

```
Scale: D Minor (D, E, F, G, A, Bb, C)
Chord Progression: i → VI → III → VII (Dm → Bb → F → C)
Tempo: 90 BPM, notes quantized to 1/8 or 1/16
```

### Audio Signal Flow

```
┌──────────────────────────────────────────────────────────┐
│                    Transport (90 BPM)                    │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Sub-Bass │  │ Chord Pad│  │ Arpeggio │  │ Texture  │ │
│  │  FM Synth│  │ PolySynth│  │ MonoSynth│  │  Noise   │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │
│       │             │             │              │       │
│       └─────────────┴──────┬──────┴──────────────┘       │
│                            ▼                             │
│  ┌──────────────────────────────────────────────────┐   │
│  │                  Effects Chain                    │   │
│  │  Compressor → Reverb → Ping-pong Delay → Limiter │   │
│  └──────────────────────────────────────────────────┘   │
│                            ▼                             │
│                     🔊 Master Out                        │
└──────────────────────────────────────────────────────────┘
```

### Eliminating the "MIDI Cheapness"

| Technique | Implementation | Effect |
|-----------|---------------|--------|
| **Timing Humanization** | ±15-25ms random offset per note | Removes mechanical grid feel |
| **Velocity Variation** | 0.65-1.0 random velocity | Natural dynamic contour |
| **Soft Envelope** | Attack 50-150ms | Softens note onset |
| **Filter LFO** | 0.1-0.3 Hz slow modulation | Breathing tonal quality |
| **Spatial Effects** | Reverb + Delay | Depth and space |

---

## Visual Design

### Scene Atmosphere

Monoliths under the sunset glow—an orange-pink-purple gradient sky with four crystal columns rising from the horizon.

### CSS 3D Crystal Columns

Each monolith is an irregular polyhedron composed of multiple faces, implemented with CSS 3D Transforms:

```css
.monolith {
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.monolith.active {
  transform: translateY(-120px) rotateY(15deg);
}
```

### Music-Driven Visuals

The visuals aren't decoration—they follow the music's heartbeat. Every animation is scheduled through `Tone.Draw` against the audio clock, so the flash you see is the note you hear:

| Musical Event | Visual Response |
|---------------|-----------------|
| Note triggered | Its monolith pulses in brightness (WAAPI; bass 500ms / arpeggio 150ms / texture 350ms) |
| Chord change | Four sky gradient layers crossfade (a distinct tint for Dm/Bb/F/C), while the Pad monolith swells with a slow glow |
| Beat cycle | Float and glow animations run at 2 bars / 1 bar, locked to 90 BPM |

### Interaction

- **Entry flow**: A single entry page with an AWAKENING loading state while the reverb impulse response generates
- **Click/Touch a monolith**: Rises from / descends into the ground (the scene hint fades once the first monolith awakens)
- **Keyboard**: Tab to navigate (`:focus-visible` rings), Enter/Space to toggle
- **Master mute**: One button silences everything (`aria-pressed` synced, icon swaps)
- **Raised state**: Track activates, volume fades in
- **Lowered state**: Track mutes, volume fades out

---

## Tech Stack

| Technology | Purpose | Notes |
|------------|---------|-------|
| [Tone.js](https://tonejs.github.io/) | Audio synthesis & scheduling | FM/Poly/Mono Synth + Effects |
| CSS 3D Transforms | Monolith visuals | Crystal columns + rise/fall animation |
| [Tailwind CSS](https://tailwindcss.com/) | UI styling | Minimal, professional interface |
| Vanilla JS | No framework | Lightweight, direct |

---

## Code Quality & Fixes

This project underwent a comprehensive code review. The following issues were identified and fixed:

### 🔴 Critical Fixes

| ID | Issue | Solution |
|----|-------|----------|
| C01 | Reverb async init not awaited | `await reverb.generate()` ensures impulse response is ready |
| C02 | CDN resource security | Added CSP meta tag to restrict script sources |
| C03 | Loop/Sequence not properly stopped | Call `loop.stop()` in stop functions to prevent memory leaks |

### 🟠 High Priority Fixes

| ID | Issue | Solution |
|----|-------|----------|
| H01 | Tone.js version mismatch | Unified to version 14.8.49 |
| H02 | Tone.start() error handling | try-catch wrapper with user-friendly error message |
| H03 | Chorus LFO not started | Added `chorus.start()` |
| H04 | setTimeout for audio scheduling | Replaced with `Tone.now()` + Transport for precise timing |
| H05 | Missing CSP protection | Added Content-Security-Policy meta tag |
| H06 | Chord progression timing issue | Added `startTime` parameter to start from bar 0 |
| H07 | Filter frequency too high | Lowered highpass frequency for richer musical content |

### 🟡 Medium Priority Fixes

| ID | Issue | Solution |
|----|-------|----------|
| M01 | Safari 3D rendering issues | `-webkit-transform-style`, `will-change`, `backface-visibility` |
| M03 | Missing accessibility support | ARIA attributes + keyboard navigation (Tab/Enter/Space) |
| M06 | Transport duplicate start risk | Added `Tone.Transport.state` check |
| M07 | Firefox backdrop-filter | `@supports not` fallback with increased opacity |

---

## Project Structure

```
day-26-harmonic-monoliths/
├── index.html
├── css/
│   └── style.css              # Tailwind + CSS 3D monoliths
├── js/
│   ├── main.js                # Entry point & initialization
│   ├── audio/
│   │   ├── transport.js       # Master clock (90 BPM)
│   │   ├── harmony.js         # Harmony engine (D Minor)
│   │   ├── effects.js         # Effects chain
│   │   └── tracks/
│   │       ├── bass.js        # Sub-Bass track
│   │       ├── pad.js         # Chord Pad track
│   │       ├── arpeggio.js    # Arpeggio track
│   │       └── texture.js     # Texture track
│   └── visual/
│       ├── scene.js           # Scene management
│       └── monolith.js        # Monolith 3D control
├── assets/
│   └── preview.png            # Preview image
├── LICENSE
├── README.md
└── README_EN.md
```

---

## Local Development

> Don't feel like setting anything up? Just open **[tznthou.github.io/day-26-harmonic-monoliths](https://tznthou.github.io/day-26-harmonic-monoliths/)** and listen.

```bash
# Clone the project
git clone https://github.com/tznthou/day-26-harmonic-monoliths.git
cd day-26-harmonic-monoliths

# Start development server (pure static site, no install needed)
npx serve -p 3000

# Open browser
open http://localhost:3000
```

---

## Reflections

### Why "Monoliths"?

Monoliths are among humanity's oldest symbols. From Stonehenge to Easter Island, these silent stones carry the weight of time.

In this project, the monoliths aren't just visual elements—they are **embodiments of music**. Each rising monolith is like awakening a dormant dimension of sound. They don't speak, but they resonate.

### On "Cheapness"

The cheapness of MIDI comes from perfection. When every note lands precisely on the grid, when every velocity is identical, music loses its life.

Real performers have micro-imperfections—these aren't mistakes, they're soul. This project's humanization system re-injects those "perfect imperfections" into the digital realm.

### The Choice of Sunset

Why sunset glow?

Because ambient music is best experienced as the day ends. When sunlight fades and the world quiets down, that's the perfect moment to immerse yourself in sound.

This visual design is a tribute to that moment.

### From Ripples to Harmony

Music has been the frontier I've wanted to conquer throughout this thirty-day project journey.

In [Day-09 Voice Ripple](https://github.com/tznthou/day-09-voice-ripple), I used the human voice as a breakthrough—microphone captures sound waves, ripples appear on screen. But in the end, it was merely crescendos and decrescendos of a single tone. We saw the ripples of sound, saw the shapes of sound, but we didn't hear **music**.

It wasn't melody, wasn't harmony, wasn't the interweaving of rhythm. It was visualized sound, but it had no musicality.

That felt like a missed opportunity.

So this time, I wanted not to "see sound," but to "create music." The four monoliths aren't just volume switches—each represents a musical dimension: the pulse of bass, the bed of chords, the leap of melody, the breath of ambience. When they rise together, what you hear is a complete soundscape, true **music**.

This is the journey from ripples to harmony. I'm still walking.

---

## License

This work is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

This means:
- ✅ Free to share and adapt
- ✅ Must give attribution
- ❌ No commercial use
- 🔄 Derivatives must use same license

---

## Related Projects

- [Day-17 Aura Moods](https://github.com/tznthou/day-17-aura-moods) - Emotional aura color generator
- [Day-25 Data Tapestry](https://github.com/tznthou/day-25-data-tapestry) - Data visualization tapestry
- [Tone.js](https://tonejs.github.io/) - Web Audio framework

---

> **"Each rising monolith is an awakening of a sonic dimension."**
