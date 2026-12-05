/**
 * FasalFaisla Design System Tokens
 *
 * Brand Identity:
 * - Forest (#173C2C): Primary authority, headers, primary actions, trust anchors
 * - Ivory (#F5F0E5): Warm editorial canvas, paper-like readability
 * - Harvest (#D5A93D): Earned value, best offer highlights, subtle accents
 * - Sage (#9DAE92): Supporting agricultural context, secondary surfaces, muted accents
 * - Dark Text (#202820): High-contrast ink on Ivory
 */

export const BRAND_COLORS = {
  forest: "#173C2C",
  forestHover: "#112E22",
  forestMuted: "#265340",
  ivory: "#F5F0E5",
  ivoryElevated: "#FBF8F1",
  ivorySubtle: "#ECE4D3",
  harvest: "#D5A93D",
  harvestSoft: "#F3E6C3",
  harvestInk: "#6E5211",
  sage: "#9DAE92",
  sageSoft: "#E6ECE1",
  sageInk: "#364632",
  ink: "#202820",
  inkMuted: "#4E594E",
  inkSubtle: "#6E786E",
  border: "#DDD4C1",
  borderStrong: "#C8BCA4",
  danger: "#9E2A2B",
  dangerSoft: "#F9EBEB",
} as const;

export const SPACING_SCALE = {
  xs: "0.25rem",   // 4px
  sm: "0.5rem",    // 8px
  md: "1rem",      // 16px
  lg: "1.5rem",    // 24px
  xl: "2rem",      // 32px
  "2xl": "3rem",   // 48px
  "3xl": "4.5rem", // 72px
} as const;

export const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
} as const;

export const ELEVATION = {
  none: "none",
  card: "0 1px 2px rgba(23, 60, 44, 0.05), 0 1px 1px rgba(32, 40, 32, 0.04)",
  elevated: "0 8px 24px -6px rgba(23, 60, 44, 0.10), 0 2px 6px -1px rgba(32, 40, 32, 0.05)",
} as const;
