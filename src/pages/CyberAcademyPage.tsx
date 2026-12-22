import { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  MailWarning,
  PhoneOff,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  XCircle,
} from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ACADEMY_QUESTIONS, ACHIEVEMENT_BADGES } from "@/data/academyData";
import { useProgress } from "@/lib/progressContext";
import type { AcademyCategory, DifficultyLevel } from "@/types/academy";

const CATEGORY_LABELS: Record<AcademyCategory | "all", string> = {
  all: "All Topics",
  phishing: "Phishing",
  "digital-arrest": "Digital Arrest",
  "app-safety": "App Safety",
  "account-hygiene": "Account Hygiene",
};

const LEVEL_LABELS: Record<DifficultyLevel | "all", string> = {
  all: "All Levels",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const KIND_LABELS = {
  mcq: "Multiple Choice",
  "phishing-spot": "Phishing Challenge",
  scenario: "Scenario Drill",
} as const;

const badgeIcons = {
  shield: ShieldCheck,
  mail: MailWarning,
  phone: PhoneOff,
  smartphone: Smartphone,
  award: Award,
  check: CheckCircle2,
} as const;

export function CyberAcademyPage() {
  const { progress, recordAnswer, resetAcademy } = useProgress();
  const [category, setCategory] = useState<AcademyCategory | "all">("all");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "all">("all");
  const [selectedByQ, setSelectedByQ] = useState<Record<string, string>>({});

  const filteredQuestions = useMemo(
    () =>
      ACADEMY_QUESTIONS.filter((q) => {
        const matchCat = category === "all" || q.category === category;
        const matchDiff = difficulty === "all" || q.difficulty === difficulty;
        return matchCat && matchDiff;
      }),
    [category, difficulty]
  );

  const totalQuestions = ACADEMY_QUESTIONS.length;
  const completedCount = progress.completedQuestionIds.length;
  const correctCount = progress.correctQuestionIds.length;
  const masteryPercent = Math.round((correctCount / totalQuestions) * 100);

  const unlockedBadgeIds = useMemo(() => {
    const unlocked = new Set<string>();
    const countCorrect = (cat: AcademyCategory) =>
      ACADEMY_QUESTIONS.filter(
        (q) => q.category === cat && progress.correctQuestionIds.includes(q.id)
      ).length;

    if (completedCount >= 1) unlocked.add("badge-first-step");
    if (countCorrect("phishing") >= 2) unlocked.add("badge-phish-spotter");
    if (countCorrect("digital-arrest") >= 2) unlocked.add("badge-scam-shield");
    if (countCorrect("app-safety") >= 2) unlocked.add("badge-app-guardian");
    if (progress.bestStreak >= 3) unlocked.add("badge-streak-3");
    if (progress.points >= 100) unlocked.add("badge-champion");
    return unlocked;
  }, [completedCount, progress.bestStreak, progress.correctQuestionIds, progress.points]);

  const handleSelectOption = (questionId: string, optionId: string, correctId: string, pts: number) => {
    if (selectedByQ[questionId]) return;
    setSelectedByQ((prev) => ({ ...prev, [questionId]: optionId }));
    recordAnswer(questionId, optionId === correctId, pts);
  };

  const handleRetryQuestion = (questionId: string) => {
    setSelectedByQ((prev) => {
      const copy = { ...prev };
      delete copy[questionId];
      return copy;
    });
  };

  const handleResetAll = () => {
    setSelectedByQ({});
    resetAcademy();
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Gamified Learning"
        title="Cyber Awareness Academy"
        description="Complete multiple-choice questions, spot-the-phish challenges, and digital arrest scenarios. Your score, mastery, and badges are saved in your browser."
        action={
          completedCount > 0 ? (
            <Button variant="secondary" size="sm" onClick={handleResetAll}>
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </Button>
          ) : undefined
        }
      />

      {/* Stats Summary */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="cs-card p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Total Score
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-sage tabular-nums">
            {progress.points} <span className="text-sm font-medium text-ink-muted">pts</span>
          </p>
        </div>
        <div className="cs-card p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Mastery
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-ink tabular-nums">
            {masteryPercent}%
          </p>
          <Progress value={masteryPercent} ariaLabel="Academy mastery" className="mt-2" />
        </div>
        <div className="cs-card p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Best Streak
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-teal tabular-nums">
            {progress.bestStreak}
          </p>
          <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
            Current streak: {progress.streak}
          </p>
        </div>
        <div className="cs-card p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Badges Unlocked
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-ink tabular-nums">
            {unlockedBadgeIds.size}
            <span className="text-sm font-medium text-ink-muted"> / {ACHIEVEMENT_BADGES.length}</span>
          </p>
        </div>
      </section>

      {/* Badges */}
      <section aria-labelledby="badges-heading" className="cs-card p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 id="badges-heading" className="text-base font-bold text-ink">
              Achievement Badges
            </h2>
            <p className="text-xs text-ink-secondary">
              Earned automatically as you answer challenges across categories.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const Icon = badgeIcons[badge.iconName];
            const unlocked = unlockedBadgeIds.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 flex items-start gap-3 transition-colors ${
                  unlocked
                    ? "border-sage/35 bg-sage-soft/55"
                    : "border-line bg-canvas/60 opacity-75"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    unlocked ? "bg-sage text-white" : "bg-muted-well text-ink-muted"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-ink">{badge.title}</p>
                    {unlocked && (
                      <Badge tone="low" className="text-[10px] py-0">Earned</Badge>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-ink-secondary leading-snug">
                    {badge.description}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-ink-muted uppercase tracking-wider">
                    {badge.criteriaLabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filters */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(CATEGORY_LABELS) as (AcademyCategory | "all")[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? "border-sage bg-sage text-white"
                    : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(LEVEL_LABELS) as (DifficultyLevel | "all")[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficulty(lvl)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  difficulty === lvl
                    ? "border-teal bg-teal-soft text-teal font-semibold"
                    : "border-line bg-surface text-ink-secondary hover:text-ink"
                }`}
              >
                {LEVEL_LABELS[lvl]}
              </button>
            ))}
          </div>
        </div>

        {/* Questions */}
        {filteredQuestions.length === 0 ? (
          <div className="cs-card p-10 text-center space-y-3">
            <p className="text-sm font-medium text-ink">No challenges match that filter pair.</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setCategory("all");
                setDifficulty("all");
              }}
            >
              Show all challenges
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const chosenId = selectedByQ[q.id];
              const answered = !!chosenId;
              const isCorrect = chosenId === q.correctOptionId;
              const previouslyMastered = progress.correctQuestionIds.includes(q.id);

              return (
                <article key={q.id} className="cs-card p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="teal">{CATEGORY_LABELS[q.category]}</Badge>
                      <Badge tone="neutral">{LEVEL_LABELS[q.difficulty]}</Badge>
                      <Badge tone="sage">{KIND_LABELS[q.kind]}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      {previouslyMastered && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-risk-low">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Mastered
                        </span>
                      )}
                      <span className="font-mono text-xs font-semibold text-ink-muted">
                        +{q.points} pts
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-ink">{q.title}</h3>
                    <p className="mt-1 text-sm text-ink-secondary leading-relaxed">{q.prompt}</p>
                  </div>

                  {q.artifactText && (
                    <div className="rounded-xl border border-line bg-muted-well/65 p-4">
                      {q.artifactMeta && (
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                          {q.artifactMeta}
                        </p>
                      )}
                      <p className="font-mono text-xs sm:text-sm text-ink break-words leading-relaxed">
                        {q.artifactText}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt) => {
                      const isThisChosen = chosenId === opt.id;
                      const isThisRight = opt.id === q.correctOptionId;

                      let cls =
                        "border-line bg-surface hover:border-sage/60 hover:bg-sage-soft/25 text-ink";
                      if (answered) {
                        if (isThisRight) {
                          cls = "border-risk-low bg-risk-low-bg/70 text-ink";
                        } else if (isThisChosen && !isThisRight) {
                          cls = "border-risk-high bg-risk-high-bg/70 text-ink";
                        } else {
                          cls = "border-line bg-canvas/50 text-ink-muted";
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelectOption(q.id, opt.id, q.correctOptionId, q.points)}
                          className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors flex items-center justify-between gap-3 disabled:cursor-default ${cls}`}
                        >
                          <span className="leading-snug">{opt.label}</span>
                          {answered && isThisRight && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-risk-low" />
                          )}
                          {answered && isThisChosen && !isThisRight && (
                            <XCircle className="h-4 w-4 shrink-0 text-risk-high" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      className={`rounded-xl border p-4 text-sm space-y-2 ${
                        isCorrect
                          ? "border-risk-low/30 bg-risk-low-bg/55"
                          : "border-risk-medium/30 bg-risk-medium-bg/55"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-ink">
                          {isCorrect ? "Correct — well spotted." : "Not quite — review the cue below."}
                        </p>
                        {!isCorrect && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleRetryQuestion(q.id)}
                          >
                            Try again
                          </Button>
                        )}
                      </div>
                      <p className="text-ink-secondary leading-relaxed">{q.explanation}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
