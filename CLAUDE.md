# dcalc

## Overview

React Native + Expo programmer calculator with "Neon Terminal" glassmorphism design.
Supports DEC/HEX/OCT/BIN bases, arithmetic and bitwise operations, and persistent history.

## Commands

- `pnpm start` — start Expo dev server
- `pnpm typecheck` — run `tsc --noEmit` (use instead of `pnpm build`)
- `pnpm ios` / `pnpm android` / `pnpm web` — platform-specific start

## Architecture

- **Expo SDK 54** managed workflow with **expo-router** file-based navigation
- Entry point: `expo-router/entry` (no App.tsx)
- Single screen in `app/index.tsx` — calculator with inline animated history overlay
- Components in `components/` — all presentational except Calculator.tsx
- Hooks in `hooks/` — useCalculator (state machine), useHistory (AsyncStorage CRUD)
- Utils in `utils/` — baseConversion, bitwiseOps, formatter (pure functions)
- Constants in `constants/` — theme (neon terminal tokens + base accents), buttons (keypad layouts)
- Types in `types/calculator.ts` — all shared types

## Key Dependencies

- `expo-blur` — frosted glass effect on buttons and display
- `expo-linear-gradient` — gradient background
- `expo-haptics` — tactile feedback on button press
- `@expo-google-fonts/ibm-plex-mono` — monospace font (all weights 300-700)
- `@react-native-async-storage/async-storage` — history persistence

## Conventions

- Integer-only arithmetic (no floating point)
- All values stored as strings in current base, parsed to number for operations
- Button layout dynamically disables invalid digits per base (e.g., BIN hides 2-9)
- History capped at 100 entries, badge shows "9+" above 9
- Per-base accent colors: HEX=cyan, DEC=violet, OCT=amber, BIN=green
- History panel is an inline overlay expanding from button, not a separate route
