"use client";

import { useEffect, useState } from "react";
import { formatINR } from "./MoneyDisplay";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  value: number;
  decimals?: number;
  className?: string;
}

/**
 * Lightweight Magic UI-inspired tabular counter for headline INR totals.
 * Respects prefers-reduced-motion and renders exact final deterministic value.
 */
export function NumberTicker({
  value,
  decimals = 0,
  className,
}: NumberTickerProps) {
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    const duration = 450;
    const start = performance.now();
    const from = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(from + (value - from) * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span className={cn("tabular-nums font-mono", className)}>
      {formatINR(displayValue, { decimals })}
    </span>
  );
}
