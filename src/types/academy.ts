export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export type AcademyCategory =
  | "phishing"
  | "digital-arrest"
  | "app-safety"
  | "account-hygiene";

export type ChallengeKind = "mcq" | "phishing-spot" | "scenario";

export interface AcademyQuestion {
  id: string;
  category: AcademyCategory;
  difficulty: DifficultyLevel;
  kind: ChallengeKind;
  title: string;
  prompt: string;
  artifactText?: string;
  artifactMeta?: string;
  options: {
    id: string;
    label: string;
  }[];
  correctOptionId: string;
  explanation: string;
  points: number;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  criteriaLabel: string;
  iconName: "shield" | "mail" | "phone" | "smartphone" | "award" | "check";
}

export interface AcademyProgress {
  completedQuestionIds: string[];
  correctQuestionIds: string[];
  points: number;
  streak: number;
  bestStreak: number;
  checklistStates: Record<string, string[]>;
  lastVisitedModule?: string;
}
