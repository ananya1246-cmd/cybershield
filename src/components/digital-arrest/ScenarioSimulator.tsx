import { useState } from "react";
import { AlertTriangle, CheckCircle2, PhoneOff, RotateCcw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SCENARIO_NODES } from "@/data/digitalArrestData";
import type { ScenarioChoice } from "@/types/digitalArrest";

interface HistoryEntry {
  nodeId: string;
  chosenLabel: string;
  feedback: string;
  delta: number;
}

export function ScenarioSimulator() {
  const [currentId, setCurrentId] = useState<string>("start");
  const [safetyScore, setSafetyScore] = useState<number>(60);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const node = SCENARIO_NODES[currentId];
  const isEnd = node.choices.length === 0;

  const handleChoice = (choice: ScenarioChoice) => {
    setSafetyScore((prev) => Math.max(0, Math.min(100, prev + choice.safetyDelta)));
    setHistory((prev) => [
      ...prev,
      {
        nodeId: node.id,
        chosenLabel: choice.label,
        feedback: choice.feedback,
        delta: choice.safetyDelta,
      },
    ]);
    if (choice.nextNodeId) setCurrentId(choice.nextNodeId);
  };

  const handleRestart = () => {
    setCurrentId("start");
    setSafetyScore(60);
    setHistory([]);
  };

  const scoreTone =
    safetyScore >= 75 ? "low" : safetyScore >= 45 ? "medium" : "high";

  return (
    <div className="cs-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-canvas px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-sage">
            Interactive Scam Simulation
          </p>
          <h3 className="text-base font-bold text-ink">
            Practise handling a fake enforcement call
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-36">
            <div className="flex items-center justify-between text-[11px] font-medium mb-1">
              <span className="text-ink-muted">Safety Score</span>
              <span className="font-mono font-semibold text-ink tabular-nums">{safetyScore}%</span>
            </div>
            <Progress
              value={safetyScore}
              indicatorClassName={
                scoreTone === "low"
                  ? "bg-risk-low"
                  : scoreTone === "medium"
                  ? "bg-risk-medium"
                  : "bg-risk-high"
              }
              ariaLabel="Simulation safety score"
            />
          </div>
          {history.length > 0 && (
            <Button variant="secondary" size="sm" onClick={handleRestart}>
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </Button>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {history.length > 0 && (
          <div className="space-y-2.5 border-b border-line pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Your decisions so far
            </p>
            {history.map((entry, idx) => (
              <div
                key={`${entry.nodeId}-${idx}`}
                className="rounded-lg border border-line bg-canvas/70 px-3.5 py-2.5 text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-ink">
                    Step {idx + 1}: {entry.chosenLabel}
                  </span>
                  <Badge tone={entry.delta >= 0 ? "low" : "high"} className="text-[10px] py-0">
                    {entry.delta >= 0 ? `+${entry.delta}` : entry.delta}
                  </Badge>
                </div>
                <p className="text-ink-secondary leading-relaxed">{entry.feedback}</p>
              </div>
            ))}
          </div>
        )}

        <div
          className={`rounded-xl border p-5 ${
            isEnd
              ? safetyScore >= 75
                ? "border-risk-low/30 bg-risk-low-bg/50"
                : safetyScore >= 45
                ? "border-risk-medium/30 bg-risk-medium-bg/50"
                : "border-risk-high/30 bg-risk-high-bg/50"
              : "border-line bg-muted-well/55"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              {isEnd ? (
                safetyScore >= 75 ? (
                  <ShieldCheck className="h-5 w-5 text-risk-low" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-risk-high" />
                )
              ) : (
                <PhoneOff className="h-4 w-4 text-risk-high" />
              )}
              <span className="text-sm font-bold text-ink">{node.speaker}</span>
              <Badge tone={isEnd ? (safetyScore >= 75 ? "low" : "high") : "neutral"}>
                {node.role}
              </Badge>
            </div>
            <span className="font-mono text-[11px] text-ink-muted">{node.timestamp}</span>
          </div>

          <p className="text-sm sm:text-[15px] text-ink leading-relaxed">
            &ldquo;{node.message}&rdquo;
          </p>

          {node.contextHint && (
            <p className="mt-3 rounded-lg bg-surface/90 border border-line px-3 py-2 text-xs text-ink-secondary">
              <strong className="text-teal">Awareness cue:</strong> {node.contextHint}
            </p>
          )}
        </div>

        {!isEnd ? (
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Choose your response
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {node.choices.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleChoice(choice)}
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-left text-sm font-medium text-ink hover:border-sage hover:bg-sage-soft/40 transition-colors flex items-center justify-between gap-3"
                >
                  <span>{choice.label}</span>
                  <CheckCircle2 className="h-4 w-4 text-ink-muted shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-ink-muted">
              Want to explore another path? Restart to compare how earlier decisions protect you.
            </p>
            <Button onClick={handleRestart}>
              <RotateCcw className="h-4 w-4" />
              Run Scenario Again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
