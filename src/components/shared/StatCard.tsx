import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  context: string;
  source: string;
  className?: string;
}

export function StatCard({ label, value, context, source, className }: StatCardProps) {
  return (
    <div className={cn("cs-card p-5 flex flex-col justify-between gap-3", className)}>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{label}</p>
        <p className="mt-2 text-2xl sm:text-3xl font-bold text-ink tabular-nums tracking-tight">
          {value}
        </p>
        <p className="mt-1.5 text-sm text-ink-secondary leading-snug">{context}</p>
      </div>
      <p className="pt-2.5 border-t border-line text-[11px] text-ink-muted">
        Source: {source}
      </p>
    </div>
  );
}
