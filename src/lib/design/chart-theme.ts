import { BRAND_COLORS } from "./tokens";

export const CHART_THEME = {
  colors: {
    gross: BRAND_COLORS.sage,
    expenses: BRAND_COLORS.danger,
    netEarnings: BRAND_COLORS.forest,
    bestHighlight: BRAND_COLORS.harvest,
    grid: "#E2DAC8",
    axisText: BRAND_COLORS.inkMuted,
    tooltipBg: BRAND_COLORS.ivoryElevated,
    tooltipBorder: BRAND_COLORS.borderStrong,
  },
  axisStyle: {
    fontSize: 12,
    fill: BRAND_COLORS.inkMuted,
  },
  gridProps: {
    stroke: "#E2DAC8",
    strokeDasharray: "3 3",
    vertical: false,
  },
  barRadius: [4, 4, 0, 0] as [number, number, number, number],
} as const;
