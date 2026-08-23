/**
 * Yash Ramdas Design System (YRDS)
 * Strict Single-Accent Monochromatic Enterprise Tokens
 */

export const tokens = {
  colors: {
    // Single Primary Accent
    primary: {
      DEFAULT: "#2563EB",
      hover: "#1D4ED8",
      light: "#3B82F6",
      muted: "rgba(37, 99, 235, 0.15)",
    },
    // Monochrome Surfaces
    light: {
      background: "#FFFFFF",
      surface: "#FFFFFF",
      surfaceSubtle: "#F4F4F5",
      border: "#E4E4E7",
      borderSubtle: "#F4F4F5",
      textPrimary: "#000000",
      textSecondary: "#71717A",
      textMuted: "#A1A1AA",
    },
    dark: {
      background: "#000000",
      surface: "#000000",
      surfaceSubtle: "#18181B",
      surfaceHover: "#202024",
      border: "#27272A",
      borderSubtle: "#1F1F23",
      textPrimary: "#FFFFFF",
      textSecondary: "#A1A1AA",
      textMuted: "#71717A",
    },
  },
  typography: {
    fonts: {
      sans: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, sans-serif",
      handwriting: "Caveat, cursive",
      mono: "Plus Jakarta Sans, monospace",
    },
    weights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      black: 900,
    },
  },
  radii: {
    sm: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    "2xl": "20px",
    "3xl": "24px",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    glow: "0 0 20px rgba(37, 99, 235, 0.35)",
  },
} as const;
