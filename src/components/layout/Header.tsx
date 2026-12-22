import { Link, useLocation } from "react-router-dom";
import { Award, Menu, PhoneCall } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/Sidebar";
import { useProgress } from "@/lib/progressContext";
import { Button } from "@/components/ui/button";

export function Header({ onOpenMobile }: { onOpenMobile: () => void }) {
  const { pathname } = useLocation();
  const { progress } = useProgress();
  const current = NAV_ITEMS.find((item) =>
    item.to === "/" ? pathname === "/" : pathname.startsWith(item.to)
  );

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-line bg-surface/92 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink-secondary hover:bg-muted-well hover:text-ink lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">
            {current?.label ?? "CyberShield"}
          </p>
          <p className="hidden sm:block text-[11px] text-ink-muted">
            Public cybersecurity literacy &amp; scam resilience
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          to="/cyber-academy"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-line-strong hover:text-ink transition-colors"
        >
          <Award className="h-3.5 w-3.5 text-sage" />
          <span className="tabular-nums font-semibold text-ink">{progress.points}</span>
          <span>pts</span>
        </Link>

        <Button asChild variant="outlineAlert" size="sm">
          <Link to="/emergency-help">
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Helpline 1930</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
