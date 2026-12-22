import { CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/lib/progressContext";
import type { ChecklistItem } from "@/types/appSafety";
import { cn } from "@/lib/utils";

interface InteractiveChecklistProps {
  listId: string;
  title: string;
  description?: string;
  items: ChecklistItem[];
}

export function InteractiveChecklist({
  listId,
  title,
  description,
  items,
}: InteractiveChecklistProps) {
  const { progress, toggleChecklistItem, resetChecklist } = useProgress();
  const checkedIds = progress.checklistStates[listId] ?? [];
  const completedCount = items.filter((i) => checkedIds.includes(i.id)).length;
  const percent = items.length ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div className="cs-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-ink">{title}</h3>
          {description && <p className="mt-1 text-sm text-ink-secondary">{description}</p>}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-sage tabular-nums">
            {completedCount} / {items.length} done
          </span>
          {completedCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => resetChecklist(listId)}
              aria-label={`Reset ${title}`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
        </div>
      </div>

      <Progress value={percent} ariaLabel={`${title} progress`} className="mb-4" />

      <ul className="space-y-2">
        {items.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggleChecklistItem(listId, item.id)}
                className={cn(
                  "w-full flex items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors",
                  isChecked
                    ? "bg-sage-soft/60 border-sage/30"
                    : "bg-canvas/50 border-line hover:bg-muted-well/60"
                )}
              >
                {isChecked ? (
                  <CheckCircle2 className="h-5 w-5 text-sage shrink-0 mt-0.5" />
                ) : (
                  <Circle className="h-5 w-5 text-ink-muted shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      isChecked ? "text-ink line-through decoration-sage/50" : "text-ink"
                    )}
                  >
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
