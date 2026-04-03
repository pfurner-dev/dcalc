# dcalc Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Renamed project to "dcalc" across all configs (package.json, app.json, scheme)
- Custom app icon: neon violet "d" with glow effect, grid dots, and base labels (HEX/DEC/OCT/BIN)
- Icon generation script (`scripts/generate-icons.mjs`) producing icon, adaptive-icon, splash-icon, and favicon
- Expo + React Native project scaffold with TypeScript strict mode
- Programmer calculator with DEC, HEX, OCT, BIN base modes
- Arithmetic operations: +, -, *, /, % (integer-only)
- Bitwise operations: AND, OR, XOR, NOT, <<, >>
- Multi-base display showing current value in all bases simultaneously
- Glassmorphism UI with expo-blur and expo-linear-gradient
- Animated button press feedback with haptics
- Base selector pill tabs with glow effect on active base
- Calculation history persisted with AsyncStorage
- History screen with tap-to-reload and clear functionality
- Expo Router file-based navigation

- History panel morphs from the History button's pill shape to fullscreen (dual animated values: native-driven transforms + JS-driven borderRadius)

### Changed

- Complete visual overhaul: "Neon Terminal" aesthetic with per-base accent colors (HEX=cyan, DEC=violet, OCT=amber, BIN=green)
- IBM Plex Mono font across all UI for cohesive programmer aesthetic
- Buttons: pulse ring ripple on press, staggered diagonal wave entrance animation, neon glow on active operations
- Display: neon text glow in base accent color, subtle scale pulse on value change, accent wash gradient
- Base selector: animated sliding pill indicator with spring physics, neon shadow glow
- History: color-coded entries with base accent left border and glowing result text
- Darker, moodier gradient background (#06060F)
- All text uses custom IBM Plex Mono weights (300-700)

### Fixed

- Calculator layout overflow — buttons now size from available height, display uses compact spacing
