# Programmer Calculator

## Overview

React Native + Expo programmer calculator with glassmorphism design.
Supports DEC/HEX/OCT/BIN bases, arithmetic and bitwise operations, and persistent history.

## Commands

- `pnpm start` — start Expo dev server
- `pnpm typecheck` — run `tsc --noEmit` (use instead of `pnpm build`)
- `pnpm ios` / `pnpm android` / `pnpm web` — platform-specific start

## Architecture

- **Expo SDK 54** managed workflow with **expo-router** file-based navigation
- Entry point: `expo-router/entry` (no App.tsx)
- Screens in `app/` (index.tsx = calculator, history.tsx = history)
- Components in `components/` — all presentational except Calculator.tsx
- Hooks in `hooks/` — useCalculator (state machine), useHistory (AsyncStorage CRUD)
- Utils in `utils/` — baseConversion, bitwiseOps, formatter (pure functions)
- Constants in `constants/` — theme (glassmorphism tokens), buttons (keypad layouts)
- Types in `types/calculator.ts` — all shared types

## Key Dependencies

- `expo-blur` — frosted glass effect on buttons and display
- `expo-linear-gradient` — gradient background
- `expo-haptics` — tactile feedback on button press
- `@react-native-async-storage/async-storage` — history persistence

## Conventions

- Integer-only arithmetic (no floating point)
- All values stored as strings in current base, parsed to number for operations
- Button layout dynamically disables invalid digits per base (e.g., BIN hides 2-9)
- History capped at 100 entries
