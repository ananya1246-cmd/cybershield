export type ScamTacticId =
  | "fear-intimidation"
  | "urgency-panic"
  | "authority-impersonation"
  | "greed-rewards"
  | "financial-pressure"
  | "credential-theft"
  | "social-engineering";

export interface ScamDnaTechnique {
  id: ScamTacticId;
  order: number;
  name: string;
  shortLabel: string;
  tagline: string;
  tone: "high" | "medium" | "teal" | "sage";
  meaning: string;
  example: string;
  howScammersUseIt: string;
  warningSigns: string[];
  protectionTips: string[];
}

export interface DecodeCue {
  tacticId: ScamTacticId;
  phrase: string;
  explanation: string;
}

export interface DecodeScamCase {
  id: string;
  title: string;
  channel: string;
  senderPreview: string;
  message: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  cues: DecodeCue[];
  summaryNote: string;
}
