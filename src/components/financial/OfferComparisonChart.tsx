"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CHART_THEME } from "@/lib/design/chart-theme";
import { formatINR } from "./MoneyDisplay";

export interface OfferChartDatum {
  buyerName: string;
  grossOfferValue: number;
  totalExpensesAndDeductions: number;
  netEarnings: number;
}

interface OfferComparisonChartProps {
  data: OfferChartDatum[];
  height?: number;
}

export function OfferComparisonChart({
  data,
  height = 280,
}: OfferComparisonChartProps) {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 12, right: 12, left: 4, bottom: 8 }}
          barGap={6}
        >
          <CartesianGrid {...CHART_THEME.gridProps} />
          <XAxis
            dataKey="buyerName"
            tick={CHART_THEME.axisStyle}
            axisLine={{ stroke: CHART_THEME.colors.grid }}
            tickLine={false}
          />
          <YAxis
            tick={CHART_THEME.axisStyle}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `₹${Math.round(v / 1000)}k`}
          />
          <Tooltip
            formatter={(value: number) => formatINR(value)}
            contentStyle={{
              backgroundColor: CHART_THEME.colors.tooltipBg,
              borderColor: CHART_THEME.colors.tooltipBorder,
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
          <Bar
            dataKey="grossOfferValue"
            name="Gross Value"
            fill={CHART_THEME.colors.gross}
            radius={CHART_THEME.barRadius}
            isAnimationActive={false}
          />
          <Bar
            dataKey="totalExpensesAndDeductions"
            name="Expenses & Deductions"
            fill={CHART_THEME.colors.expenses}
            radius={CHART_THEME.barRadius}
            isAnimationActive={false}
          />
          <Bar
            dataKey="netEarnings"
            name="Net Earnings"
            fill={CHART_THEME.colors.netEarnings}
            radius={CHART_THEME.barRadius}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
