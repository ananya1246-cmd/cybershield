import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type { RiskTier } from "@/types/phishing";

const colorMap: Record<RiskTier, string> = {
  low: "#2e7454",
  moderate: "#a86419",
  high: "#a83b3b",
  critical: "#842424",
};

interface RiskGaugeProps {
  score: number;
  tier: RiskTier;
  label?: string;
}

export function RiskGauge({ score, tier, label = "Heuristic Risk Score" }: RiskGaugeProps) {
  const safeScore = Math.max(0, Math.min(100, score));
  const data = [
    { name: "score", value: safeScore },
    { name: "remaining", value: 100 - safeScore },
  ];

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative h-44 w-full max-w-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="78%"
              startAngle={180}
              endAngle={0}
              innerRadius={64}
              outerRadius={84}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              isAnimationActive={true}
              animationBegin={0}
              animationDuration={400}
            >
              <Cell fill={colorMap[tier]} />
              <Cell fill="#e5ebe6" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center">
          <span className="text-4xl font-bold text-ink tabular-nums tracking-tight leading-none">
            {safeScore}
          </span>
          <span className="mt-1 text-xs font-medium text-ink-muted">out of 100</span>
        </div>
      </div>
      <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">{label}</p>
    </div>
  );
}
