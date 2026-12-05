import { cn } from "@/lib/utils";
import { MoneyDisplay } from "./MoneyDisplay";

interface DeductionRowProps {
  label: string;
  detail?: string;
  amount: number;
  isTotal?: boolean;
  isPositive?: boolean;
}

export function DeductionRow({
  label,
  detail,
  amount,
  isTotal = false,
  isPositive = false,
}: DeductionRowProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 py-2.5 text-sm",
        isTotal
          ? "border-t border-border-strong pt-3 font-semibold text-ink"
          : "border-b border-border-warm/70 last:border-b-0"
      )}
    >
      <div className="min-w-0">
        <p className={cn("truncate", isTotal ? "text-ink" : "text-ink-muted")}>
          {label}
        </p>
        {detail ? (
          <p className="text-xs text-ink-subtle truncate">{detail}</p>
        ) : null}
      </div>
      <MoneyDisplay
        amount={amount}
        decimals={2}
        showSign={!isPositive && amount !== 0 ? false : false}
        size={isTotal ? "md" : "sm"}
        tone={isPositive ? "forest" : amount < 0 ? "danger" : "default"}
      />
    </div>
  );
}
