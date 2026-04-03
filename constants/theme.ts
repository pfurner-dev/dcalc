import { Base } from "../types/calculator";

export const COLORS = {
  background: {
    gradientStart: "#06060F",
    gradientMid: "#0E0B1E",
    gradientEnd: "#080818",
  },
  glass: {
    light: "rgba(255, 255, 255, 0.06)",
    medium: "rgba(255, 255, 255, 0.10)",
    heavy: "rgba(255, 255, 255, 0.16)",
    border: "rgba(255, 255, 255, 0.10)",
    borderActive: "rgba(255, 255, 255, 0.25)",
  },
  text: {
    primary: "#FFFFFF",
    secondary: "rgba(255, 255, 255, 0.55)",
    muted: "rgba(255, 255, 255, 0.28)",
  },
  button: {
    digit: "rgba(255, 255, 255, 0.05)",
    digitPressed: "rgba(255, 255, 255, 0.14)",
    operation: "rgba(255, 255, 255, 0.06)",
    operationPressed: "rgba(255, 255, 255, 0.16)",
    bitwise: "rgba(255, 255, 255, 0.05)",
    bitwisePressed: "rgba(255, 255, 255, 0.14)",
    utility: "rgba(255, 255, 255, 0.05)",
    utilityPressed: "rgba(255, 255, 255, 0.14)",
    equals: "rgba(255, 255, 255, 0.08)",
    equalsPressed: "rgba(255, 255, 255, 0.20)",
    disabled: "rgba(255, 255, 255, 0.02)",
  },
  buttonText: {
    digit: "rgba(255, 255, 255, 0.9)",
    operation: "#FFFFFF",
    bitwise: "#FFFFFF",
    utility: "#FFFFFF",
    equals: "#FFFFFF",
    disabled: "rgba(255, 255, 255, 0.15)",
  },
  history: {
    entryBg: "rgba(255, 255, 255, 0.04)",
    separator: "rgba(255, 255, 255, 0.06)",
  },
} as const;

/** Each base mode gets a distinct neon accent that dominates the UI */
export const BASE_ACCENT: Record<Base, string> = {
  HEX: "#00E5FF",
  DEC: "#B388FF",
  OCT: "#FFAB40",
  BIN: "#69F0AE",
};

export const BASE_ACCENT_DIM: Record<Base, string> = {
  HEX: "rgba(0, 229, 255, 0.12)",
  DEC: "rgba(179, 136, 255, 0.12)",
  OCT: "rgba(255, 171, 64, 0.12)",
  BIN: "rgba(105, 240, 174, 0.12)",
};

export const BASE_ACCENT_GLOW: Record<Base, string> = {
  HEX: "rgba(0, 229, 255, 0.35)",
  DEC: "rgba(179, 136, 255, 0.35)",
  OCT: "rgba(255, 171, 64, 0.35)",
  BIN: "rgba(105, 240, 174, 0.35)",
};

export const FONTS = {
  light: "IBMPlexMono_300Light",
  regular: "IBMPlexMono_400Regular",
  medium: "IBMPlexMono_500Medium",
  semiBold: "IBMPlexMono_600SemiBold",
  bold: "IBMPlexMono_700Bold",
} as const;

export const BLUR = {
  button: 25,
  display: 35,
  card: 30,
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
  xl: 20,
  full: 999,
} as const;

export const FONT_SIZE = {
  xs: 10,
  sm: 12,
  md: 15,
  lg: 18,
  xl: 26,
  xxl: 36,
  display: 44,
} as const;

export const ANIMATION = {
  entranceStagger: 35,
  entranceDuration: 350,
  pulseDuration: 400,
  springConfig: {
    tension: 300,
    friction: 20,
    useNativeDriver: true as const,
  },
  pressConfig: {
    tension: 400,
    friction: 15,
    useNativeDriver: true as const,
  },
} as const;
