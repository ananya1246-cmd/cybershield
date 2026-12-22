import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-sage text-white hover:bg-sage-hover shadow-[0_1px_2px_rgba(27,36,32,0.08)]",
        secondary: "bg-surface text-ink border border-line hover:bg-muted-well hover:border-line-strong",
        teal: "bg-teal text-white hover:bg-teal-hover",
        soft: "bg-sage-soft text-sage hover:bg-subtle-well",
        ghost: "text-ink-secondary hover:bg-muted-well hover:text-ink",
        alert: "bg-risk-high text-white hover:bg-risk-critical",
        outlineAlert: "border border-risk-high/30 bg-risk-high-bg text-risk-high hover:bg-risk-critical-bg",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-sm font-semibold",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...rest }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonStyles({ variant, size }), className)} {...rest} />;
  }
);
Button.displayName = "Button";
