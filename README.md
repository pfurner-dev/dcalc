<p align="center">
  <img src="assets/icon.png" width="128" height="128" alt="dcalc icon" style="border-radius: 28px;" />
</p>

<h1 align="center">dcalc</h1>

<p align="center">
  A programmer calculator built with React Native and Expo.<br/>
  HEX / DEC / OCT / BIN — arithmetic, bitwise, and a "Neon Terminal" UI.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo_SDK-54-000020?style=flat&logo=expo&logoColor=white" alt="Expo SDK 54" />
  <img src="https://img.shields.io/badge/React_Native-0.81-61DAFB?style=flat&logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript strict" />
</p>

---

## Features

**Base Modes** — switch between DEC, HEX, OCT, and BIN. The display shows your value in all four bases simultaneously. Keys dynamically enable/disable per base (BIN only shows 0/1, HEX adds A-F).

**Arithmetic** — `+` `-` `*` `/` `%` operating on integers (no floating point).

**Bitwise** — `AND` `OR` `XOR` `NOT` `<<` `>>` for low-level work.

**History** — every calculation is saved to AsyncStorage. Tap an entry to reload its result. Capped at 100 entries.

## Design

Each base mode has a signature neon accent that dominates the UI:

| Base | Color | Accent |
|------|-------|--------|
| HEX  | Cyan  | `#00E5FF` |
| DEC  | Violet | `#B388FF` |
| OCT  | Amber  | `#FFAB40` |
| BIN  | Green  | `#69F0AE` |

**Micro-interactions:**
- Pulse ring ripple expanding from each button on press
- Staggered diagonal wave entrance animation on load
- Neon glow on the active operation button
- Spring-animated sliding pill on the base selector
- Scale pulse on the display value with every change
- History panel morphs from the button's pill shape to fullscreen

**Typography:** IBM Plex Mono across all text (weights 300-700).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/)
- [Expo Go](https://expo.dev/go) on your phone, or Xcode/Android Studio for simulators

### Install

```bash
pnpm install
```

### Run

```bash
pnpm start
```

Then:
- Scan the QR code with Expo Go (iOS/Android)
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Press `w` for web browser

### Type Check

```bash
pnpm typecheck
```

## Project Structure

```
app/
  _layout.tsx         Root layout — gradient background, font loading
  index.tsx           Calculator screen with inline history overlay

components/
  Calculator.tsx      Composes display + base selector + keypad
  Display.tsx         Multi-base value display with neon glow
  BaseSelector.tsx    Animated pill tab selector (HEX/DEC/OCT/BIN)
  Keypad.tsx          Responsive button grid with staggered entrance
  CalcButton.tsx      Individual button with pulse ring + spring press
  HistoryList.tsx     Scrollable history entries

hooks/
  useCalculator.ts    Calculator state machine
  useHistory.ts       AsyncStorage CRUD for history

utils/
  baseConversion.ts   Parse/format between bases
  bitwiseOps.ts       AND, OR, XOR, NOT, shift
  formatter.ts        Number formatting with separators

constants/
  theme.ts            Colors, base accents, fonts, spacing, animation
  buttons.ts          Keypad layout definitions per base

types/
  calculator.ts       Shared TypeScript types
```

## Regenerate Icons

```bash
node scripts/generate-icons.mjs
```

Produces `icon.png`, `adaptive-icon.png`, `splash-icon.png`, and `favicon.png` in `assets/`.

## License

MIT
