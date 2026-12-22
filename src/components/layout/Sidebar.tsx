import { NavLink } from "react-router-dom";
import {
  Award,
  Dna,
  Home,
  PhoneCall,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useProgress } from "@/lib/progressContext";

export const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/phishing-scanner", label: "Phishing Scanner", icon: Radar },
  { to: "/scam-dna", label: "Scam DNA", icon: Dna },
  { to: "/digital-arrest", label: "Digital Arrest", icon: ShieldAlert },
  { to: "/app-safety", label: "App Safety", icon: Smartphone },
  { to: "/cyber-academy", label: "Cyber Academy", icon: Award },
  { to: "/emergency-help", label: "Emergency Help", icon: PhoneCall },
] as const;

interface SidebarContentProps {
  onNavigate?: () => void;
  showCloseButton?: boolean;
  onClose?: () => void;
}

function SidebarContent({ onNavigate, showCloseButton, onClose }: SidebarContentProps) {
  const { progress } = useProgress();
  const completed = progress.completedQuestionIds.length;

  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex h-16 items-center justify-between px-5 border-b border-line">
        <NavLink to="/" onClick={onNavigate} className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sage text-white shadow-[0_1px_2px_rgba(27,36,32,0.12)]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-ink">
              CyberShield
            </span>
            <span className="block text-[11px] font-medium text-ink-muted">
              Awareness Platform
            </span>
          </div>
        </NavLink>
        {showCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-muted-well hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary navigation">
        <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
          Modules
        </p>
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sage-soft text-sage font-semibold"
                        : "text-ink-secondary hover:bg-muted-well hover:text-ink"
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-3 border-t border-line space-y-2.5">
        <NavLink
          to="/cyber-academy"
          onClick={onNavigate}
          className="block rounded-xl border border-line bg-canvas p-3 hover:border-line-strong transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-medium text-ink-secondary">
            <span>Academy Score</span>
            <span className="font-mono font-semibold text-sage tabular-nums">
              {progress.points} pts
            </span>
          </div>
          <p className="mt-1 text-[11px] text-ink-muted tabular-nums">
            {completed} challenge{completed === 1 ? "" : "s"} attempted
          </p>
        </NavLink>

        <div className="rounded-xl border border-risk-high/20 bg-risk-high-bg/70 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-risk-high">
            Cyber Fraud Helpline
          </p>
          <div className="mt-1 flex items-center justify-between">
            <a
              href="tel:1930"
              className="font-mono text-lg font-bold text-ink hover:text-risk-high transition-colors"
            >
              1930
            </a>
            <NavLink
              to="/emergency-help"
              onClick={onNavigate}
              className="text-xs font-semibold text-risk-high hover:underline"
            >
              Get help
            </NavLink>
          </div>
          <p className="mt-0.5 text-[11px] text-ink-secondary">
            24x7 National Helpline (India)
          </p>
        </div>
      </div>
    </div>
  );
}

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col border-r border-line bg-surface">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-ink/35 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 w-72 max-w-[85vw] border-r border-line bg-surface shadow-[0_20px_50px_rgba(27,36,32,0.18)]">
            <SidebarContent
              onNavigate={onCloseMobile}
              showCloseButton
              onClose={onCloseMobile}
            />
          </aside>
        </div>
      )}
    </>
  );
}
