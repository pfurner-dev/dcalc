# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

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

### Fixed

- Calculator layout overflow — buttons now size from available height, display uses compact spacing
