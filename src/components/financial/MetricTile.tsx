import * as React from "react";
import { cn } from "@/lib/utils";

interface MetricTileProps {
  label: string;
  value: React.ReactNode;
  subtext?: string;
  highlight?: boolean;
  badge?: React.ReactNode;
  className?: string;
}

export function MetricTile({
  label,
  value,
  subtext,
  highlight = false,
  badge,
  className,
}: MetricTileProps) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4 sm:p-5 ff-card-shadow",
        highlight
          ? "border-harvest bg-harvest-soft/45"
          : "border-border-warm bg-ivory-elevated",
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
          {label}
        </span>
        {badge}
      </div>
      <div className="mt-2">{value}</div>
      {subtext ? (
        <p className="mt-1.5 text-xs text-ink-muted leading-snug">{subtext}</p>
      ) : null}
    </div>
  );
}
