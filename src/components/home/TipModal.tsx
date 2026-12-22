import { CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import type { SafetyTip } from "@/data/homeData";

interface TipModalProps {
  tip: SafetyTip | null;
  onClose: () => void;
}

export function TipModal({ tip, onClose }: TipModalProps) {
  return (
    <Dialog open={!!tip} onOpenChange={(open) => !open && onClose()}>
      {tip && (
        <DialogContent title={tip.title} description={tip.excerpt}>
          <div className="mb-4 flex items-center gap-2">
            <Badge tone="sage">{tip.category}</Badge>
            <span className="text-xs text-ink-muted">{tip.updatedLabel}</span>
          </div>

          <ul className="space-y-2.5">
            {tip.keyPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed">
                <CheckCircle2 className="h-4 w-4 text-sage shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-lg border border-teal/25 bg-teal-soft/70 p-3.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-1">
              Recommended action
            </p>
            <p className="text-ink">{tip.actionStep}</p>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
