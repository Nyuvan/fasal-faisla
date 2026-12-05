import { cn } from "@/lib/utils";

export function formatINR(
  amount: number,
  options?: { decimals?: number; showSign?: boolean }
): string {
  const decimals = options?.decimals ?? 0;
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Math.abs(amount));

  if (amount < 0) return `-${formatted}`;
  if (options?.showSign && amount > 0) return `+${formatted}`;
  return formatted;
}

interface MoneyDisplayProps {
  amount: number;
  decimals?: number;
  showSign?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: "default" | "forest" | "harvest" | "danger";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "text-sm font-medium",
  md: "text-base font-semibold",
  lg: "text-xl font-semibold",
  xl: "text-2xl sm:text-3xl font-bold tracking-tight",
} as const;

const TONE_CLASSES = {
  default: "text-ink",
  forest: "text-forest",
  harvest: "text-harvest-ink",
  danger: "text-danger",
} as const;

export function MoneyDisplay({
  amount,
  decimals = 0,
  showSign = false,
  size = "md",
  tone = "default",
  className,
}: MoneyDisplayProps) {
  return (
    <span
      className={cn(
        "tabular-nums font-mono",
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        className
      )}
    >
      {formatINR(amount, { decimals, showSign })}
    </span>
  );
}
