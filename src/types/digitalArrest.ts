export interface ScamStage {
  step: number;
  title: string;
  duration: string;
  description: string;
  redFlag: string;
}

export interface ImpersonationProfile {
  id: string;
  agency: string;
  claim: string;
  reality: string;
  verifyMethod: string;
}

export interface ManipulationTactic {
  id: string;
  name: string;
  phraseExample: string;
  howItWorks: string;
  counterMove: string;
}

export interface ScenarioChoice {
  id: string;
  label: string;
  nextNodeId: string | null;
  safetyDelta: number;
  feedback: string;
  outcomeType?: "safe" | "caution" | "risk";
}

export interface ScenarioNode {
  id: string;
  speaker: string;
  role: string;
  timestamp: string;
  message: string;
  contextHint?: string;
  choices: ScenarioChoice[];
}
