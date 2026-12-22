import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-line pb-5 mb-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-sage mb-1.5">
          {eyebrow}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-tight">
          {title}
        </h1>
        <p className="mt-2 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
          {description}
        </p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
