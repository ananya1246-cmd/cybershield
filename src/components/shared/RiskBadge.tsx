import { Badge } from "@/components/ui/badge";
import type { RiskTier } from "@/types/phishing";

const meta: Record<RiskTier, { label: string; tone: "low" | "medium" | "high" | "critical" }> = {
  low: { label: "Low Risk", tone: "low" },
  moderate: { label: "Moderate Risk", tone: "medium" },
  high: { label: "High Risk", tone: "high" },
  critical: { label: "Critical Risk", tone: "critical" },
};

export function RiskBadge({ tier }: { tier: RiskTier }) {
  const { label, tone } = meta[tier];
  return (
    <Badge tone={tone} className="font-semibold">
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      {label}
    </Badge>
  );
}
