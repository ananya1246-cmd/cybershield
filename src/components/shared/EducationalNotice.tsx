import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface EducationalNoticeProps {
  title: string;
  children: React.ReactNode;
  tone?: "sage" | "teal" | "amber";
  className?: string;
}

const toneClasses = {
  sage: "bg-sage-soft/75 border-sage/25 text-ink",
  teal: "bg-teal-soft/80 border-teal/25 text-ink",
  amber: "bg-risk-medium-bg border-risk-medium/30 text-ink",
};

const iconClasses = {
  sage: "text-sage",
  teal: "text-teal",
  amber: "text-risk-medium",
};

export function EducationalNotice({
  title,
  children,
  tone = "teal",
  className,
}: EducationalNoticeProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed",
        toneClasses[tone],
        className
      )}
    >
      <Info className={cn("h-4 w-4 shrink-0 mt-0.5", iconClasses[tone])} />
      <div>
        <span className="font-semibold text-ink">{title}: </span>
        <span className="text-ink-secondary">{children}</span>
      </div>
    </div>
  );
}
