export const COLORS = {
  background: {
    gradientStart: "#0a0a1a",
    gradientMid: "#1a1035",
    gradientEnd: "#0d1b2a",
  },
  glass: {
    light: "rgba(255, 255, 255, 0.08)",
    medium: "rgba(255, 255, 255, 0.12)",
    heavy: "rgba(255, 255, 255, 0.18)",
    border: "rgba(255, 255, 255, 0.15)",
    borderActive: "rgba(255, 255, 255, 0.3)",
  },
  text: {
    primary: "#FFFFFF",
    secondary: "rgba(255, 255, 255, 0.6)",
    muted: "rgba(255, 255, 255, 0.35)",
  },
  accent: {
    primary: "#7C5CFC",
    primaryGlow: "rgba(124, 92, 252, 0.4)",
    secondary: "#00D4AA",
    secondaryGlow: "rgba(0, 212, 170, 0.3)",
    orange: "#FF6B35",
    orangeGlow: "rgba(255, 107, 53, 0.3)",
  },
  button: {
    digit: "rgba(255, 255, 255, 0.07)",
    digitPressed: "rgba(255, 255, 255, 0.15)",
    operation: "rgba(124, 92, 252, 0.2)",
    operationPressed: "rgba(124, 92, 252, 0.4)",
    bitwise: "rgba(0, 212, 170, 0.15)",
    bitwisePressed: "rgba(0, 212, 170, 0.3)",
    utility: "rgba(255, 107, 53, 0.15)",
    utilityPressed: "rgba(255, 107, 53, 0.3)",
    equals: "rgba(124, 92, 252, 0.5)",
    equalsPressed: "rgba(124, 92, 252, 0.7)",
    disabled: "rgba(255, 255, 255, 0.03)",
  },
  buttonText: {
    digit: "#FFFFFF",
    operation: "#B89EFF",
    bitwise: "#00D4AA",
    utility: "#FF6B35",
    equals: "#FFFFFF",
    disabled: "rgba(255, 255, 255, 0.2)",
  },
  base: {
    active: "rgba(124, 92, 252, 0.35)",
    activeBorder: "#7C5CFC",
    inactive: "rgba(255, 255, 255, 0.05)",
  },
  history: {
    entryBg: "rgba(255, 255, 255, 0.05)",
    separator: "rgba(255, 255, 255, 0.08)",
  },
} as const;

export const BLUR = {
  button: 20,
  display: 30,
  card: 25,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const FONT_SIZE = {
  xs: 11,
  sm: 13,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 40,
  display: 48,
} as const;
