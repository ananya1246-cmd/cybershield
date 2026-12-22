import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  className?: string;
  indicatorClassName?: string;
  ariaLabel?: string;
}

export function Progress({ value, className, indicatorClassName, ariaLabel }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <ProgressPrimitive.Root
      value={clamped}
      aria-label={ariaLabel}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-muted-well", className)}
    >
      <ProgressPrimitive.Indicator
        className={cn("h-full rounded-full bg-sage transition-transform duration-300 ease-out", indicatorClassName)}
        style={{ transform: `translateX(-${100 - clamped}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}
