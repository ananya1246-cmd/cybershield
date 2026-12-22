export type RiskTier = "low" | "moderate" | "high" | "critical";

export interface HeuristicSignal {
  id: string;
  label: string;
  severity: "info" | "warning" | "high";
  points: number;
  explanation: string;
  matchedText?: string;
}

export interface ScanReport {
  mode: "url" | "message";
  input: string;
  score: number;
  tier: RiskTier;
  summary: string;
  signals: HeuristicSignal[];
  recommendations: string[];
  analyzedAt: string;
  domain?: string;
  isHttps?: boolean;
}

export interface PhishingSample {
  id: string;
  mode: "url" | "message";
  label: string;
  category: string;
  expectedTier: RiskTier;
  value: string;
  contextNote: string;
}
