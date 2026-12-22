import type { RiskTier } from "./phishing";

export interface PermissionItem {
  id: string;
  name: string;
  displayLabel: string;
  riskLevel: "low" | "moderate" | "high";
  category: "Identity" | "Messaging" | "Overlay & Control" | "Storage & Media" | "Network & Location";
  explanation: string;
  legitimateUse: string;
  abusePattern: string;
}

export interface SampleApkReport {
  id: string;
  fileName: string;
  appName: string;
  packageName: string;
  version: string;
  sizeLabel: string;
  sourceChannel: string;
  signatureStatus: "Verified Play Store Profile" | "Self-Signed / Unverified" | "Mismatch Warning";
  sha256Preview: string;
  riskScore: number;
  riskTier: RiskTier;
  summary: string;
  indicators: string[];
  permissions: PermissionItem[];
  recommendedAction: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}
