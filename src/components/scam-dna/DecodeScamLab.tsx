import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  Microscope,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DECODE_SCAM_CASES, SCAM_DNA_TECHNIQUES } from "@/data/scamDnaData";
import type { ScamTacticId } from "@/types/scamDna";

export function DecodeScamLab() {
  const [caseIndex, setCaseIndex] = useState(0);
  const [selected, setSelected] = useState<ScamTacticId[]>([]);
  const [revealed, setRevealed] = useState(false);

  const currentCase = DECODE_SCAM_CASES[caseIndex];
  const actualIds = useMemo(
    () => new Set<ScamTacticId>(currentCase.cues.map((c) => c.tacticId)),
    [currentCase]
  );

  const toggleTactic = (id: ScamTacticId) => {
    if (revealed) return;
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const results = useMemo(() => {
    const selectedSet = new Set(selected);
    const hits = SCAM_DNA_TECHNIQUES.filter(
      (t) => selectedSet.has(t.id) && actualIds.has(t.id)
    ).map((t) => t.id);
    const missed = SCAM_DNA_TECHNIQUES.filter(
      (t) => !selectedSet.has(t.id) && actualIds.has(t.id)
    ).map((t) => t.id);
    const extra = SCAM_DNA_TECHNIQUES.filter(
      (t) => selectedSet.has(t.id) && !actualIds.has(t.id)
    ).map((t) => t.id);

    const accuracy = Math.max(
      0,
      Math.round(((hits.length - extra.length * 0.5) / actualIds.size) * 100)
    );

    return { hits, missed, extra, accuracy };
  }, [actualIds, selected]);

  const handleSelectCase = (idx: number) => {
    setCaseIndex(idx);
    setSelected([]);
    setRevealed(false);
  };

  const handleNext = () => {
    handleSelectCase((caseIndex + 1) % DECODE_SCAM_CASES.length);
  };

  const handleReset = () => {
    setSelected([]);
    setRevealed(false);
  };

  return (
    <div className="cs-card overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-col gap-4 border-b border-line bg-canvas px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal">
            <Microscope className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-teal">
              Interactive Exercise
            </p>
            <h3 className="text-base sm:text-lg font-bold text-ink">Decode This Scam</h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DECODE_SCAM_CASES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCase(idx)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                idx === caseIndex
                  ? "border-teal bg-teal text-white"
                  : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink"
              }`}
            >
              Case {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        {/* Simulated message */}
        <div className="rounded-xl border border-line bg-muted-well/60 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-ink">{currentCase.title}</span>
              <Badge tone="neutral">{currentCase.channel}</Badge>
              <Badge
                tone={
                  currentCase.difficulty === "beginner"
                    ? "low"
                    : currentCase.difficulty === "intermediate"
                    ? "medium"
                    : "high"
                }
              >
                {currentCase.difficulty}
              </Badge>
            </div>
            <span className="font-mono text-[11px] text-ink-muted">
              From: {currentCase.senderPreview}
            </span>
          </div>

          <blockquote className="rounded-lg border border-line bg-surface p-4 text-sm sm:text-[15px] text-ink leading-relaxed shadow-[0_1px_2px_rgba(27,36,32,0.03)]">
            &ldquo;{currentCase.message}&rdquo;
          </blockquote>

          <p className="text-xs text-ink-muted">
            Select all psychological manipulation techniques you recognise in this message, then
            check your analysis.
          </p>
        </div>

        {/* Tactic chips */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Identify the tactics used ({selected.length} selected)
            </p>
            {!revealed && selected.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-medium text-ink-muted hover:text-ink underline"
              >
                Clear selection
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SCAM_DNA_TECHNIQUES.map((tech) => {
              const isPicked = selected.includes(tech.id);
              const isActual = actualIds.has(tech.id);

              let cls =
                "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink";
              let statusIcon = null;

              if (!revealed && isPicked) {
                cls = "border-sage bg-sage-soft/75 text-sage font-semibold";
                statusIcon = <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" />;
              } else if (revealed) {
                if (isPicked && isActual) {
                  cls = "border-risk-low bg-risk-low-bg/75 text-ink font-semibold";
                  statusIcon = <CheckCircle2 className="h-4 w-4 shrink-0 text-risk-low" />;
                } else if (!isPicked && isActual) {
                  cls = "border-risk-medium bg-risk-medium-bg/75 text-ink font-semibold";
                  statusIcon = (
                    <Badge tone="medium" className="text-[10px] py-0 px-1.5 shrink-0">
                      Missed
                    </Badge>
                  );
                } else if (isPicked && !isActual) {
                  cls = "border-risk-high/50 bg-risk-high-bg/65 text-ink";
                  statusIcon = <XCircle className="h-4 w-4 shrink-0 text-risk-high" />;
                } else {
                  cls = "border-line bg-canvas/50 text-ink-muted opacity-70";
                }
              }

              return (
                <button
                  key={tech.id}
                  type="button"
                  disabled={revealed}
                  onClick={() => toggleTactic(tech.id)}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm transition-colors disabled:cursor-default ${cls}`}
                >
                  <span>{tech.shortLabel}</span>
                  {statusIcon}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          {!revealed ? (
            <Button
              onClick={() => setRevealed(true)}
              disabled={selected.length === 0}
              size="lg"
            >
              <Sparkles className="h-4 w-4" />
              Check My Analysis
            </Button>
          ) : (
            <>
              <Button onClick={handleNext}>
                Next Scam Case
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button variant="secondary" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" />
                Try This Case Again
              </Button>
            </>
          )}
        </div>

        {/* Feedback breakdown */}
        {revealed && (
          <div className="space-y-4 border-t border-line pt-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-ink">
                  You identified {results.hits.length} of {actualIds.size} tactics present
                  {results.extra.length > 0
                    ? ` (${results.extra.length} extra selected)`
                    : ""}
                </p>
                <p className="mt-0.5 text-xs text-ink-secondary leading-relaxed">
                  {currentCase.summaryNote}
                </p>
              </div>
              <div className="w-40 shrink-0">
                <div className="flex items-center justify-between text-xs font-medium mb-1">
                  <span className="text-ink-muted">Accuracy</span>
                  <span className="font-mono font-bold text-ink tabular-nums">
                    {results.accuracy}%
                  </span>
                </div>
                <Progress
                  value={results.accuracy}
                  indicatorClassName={
                    results.accuracy >= 75
                      ? "bg-risk-low"
                      : results.accuracy >= 45
                      ? "bg-risk-medium"
                      : "bg-risk-high"
                  }
                  ariaLabel="Decode accuracy"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Phrase-by-phrase DNA breakdown
              </p>
              {currentCase.cues.map((cue) => {
                const tech = SCAM_DNA_TECHNIQUES.find((t) => t.id === cue.tacticId);
                const caught = selected.includes(cue.tacticId);
                return (
                  <div
                    key={`${currentCase.id}-${cue.tacticId}`}
                    className={`rounded-xl border p-3.5 text-xs sm:text-sm space-y-1.5 ${
                      caught
                        ? "border-risk-low/30 bg-risk-low-bg/45"
                        : "border-risk-medium/30 bg-risk-medium-bg/45"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-ink">{tech?.name}</span>
                      <Badge tone={caught ? "low" : "medium"}>
                        {caught ? "Spotted" : "Missed"}
                      </Badge>
                    </div>
                    <p className="font-mono text-[11px] sm:text-xs text-ink">
                      Cue:{" "}
                      <span className="rounded bg-surface/90 border border-line px-1.5 py-0.5">
                        &ldquo;{cue.phrase}&rdquo;
                      </span>
                    </p>
                    <p className="text-ink-secondary leading-relaxed">{cue.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
