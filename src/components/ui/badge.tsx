import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight",
  {
    variants: {
      variant: {
        forest: "border-forest/20 bg-forest text-ivory-elevated",
        sage: "border-sage/50 bg-sage-soft text-sage-ink",
        harvest: "border-harvest/60 bg-harvest-soft text-harvest-ink",
        outline: "border-border-strong bg-ivory-elevated text-ink-muted",
        danger: "border-danger/30 bg-danger-soft text-danger",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
