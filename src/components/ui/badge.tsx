import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeStyles = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-tight border",
  {
    variants: {
      tone: {
        neutral: "bg-muted-well text-ink-secondary border-line",
        sage: "bg-sage-soft text-sage border-sage/20",
        teal: "bg-teal-soft text-teal border-teal/20",
        low: "bg-risk-low-bg text-risk-low border-risk-low/20",
        medium: "bg-risk-medium-bg text-risk-medium border-risk-medium/20",
        high: "bg-risk-high-bg text-risk-high border-risk-high/20",
        critical: "bg-risk-critical-bg text-risk-critical border-risk-critical/25",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeStyles> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeStyles({ tone }), className)} {...props} />;
}
