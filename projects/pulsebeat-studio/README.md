# PULSE BEAT — Web Audio Streaming & Podcast Studio

Live Demo: https://pulsebeat-studio.vercel.app

## Overview
A multi-page audio streaming web application built with the native **Web Audio API** and an **HTML5 Canvas** spectrum visualizer.

## Key Features
- **Persistent Playback Across Pages:** Navigate freely between Home, Discover (Rising Artists + New Release Radar), Library (Liked Songs + Custom Playlist Creator), Playlists, and Podcasts without interrupting audio playback.
- **Native Synth Engine:** Generates tempo-synced musical grooves using `AudioContext` oscillators and gain envelopes unlocked cleanly on first user gesture.
- **Queue & Controls:** Play/pause toggle on every card, progress scrubber, volume slider, and slide-over Up Next queue drawer.

## Roadmap / Next Steps
- Swap the procedural synth preview engine for HLS/AAC audio streams via `HTMLAudioElement` + `AnalyserNode`.
- Persist custom user playlists to IndexedDB.
