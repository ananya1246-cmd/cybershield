import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  PhoneCall,
  Radar,
  ShieldAlert,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/shared/StatCard";
import { HeroIllustration } from "@/components/home/HeroIllustration";
import { TipModal } from "@/components/home/TipModal";
import {
  ATTRIBUTED_STATS,
  FEATURE_HIGHLIGHTS,
  SAFETY_TIPS,
  THREAT_PILLARS,
  type SafetyTip,
} from "@/data/homeData";

const pillarIcons = {
  phishing: Radar,
  "digital-arrest": ShieldAlert,
  "malicious-apps": Smartphone,
} as const;

const pillarIconTone = {
  teal: "bg-teal-soft text-teal",
  high: "bg-risk-high-bg text-risk-high",
  sage: "bg-sage-soft text-sage",
} as const;

export function HomePage() {
  const [activeTip, setActiveTip] = useState<SafetyTip | null>(null);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 pt-2">
        <div className="lg:col-span-7 space-y-5">
          <Badge tone="sage">Public Cybersecurity Awareness Platform</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-ink leading-[1.12] tracking-tight">
            Recognise digital threats before they reach your accounts.
          </h1>
          <p className="max-w-xl text-[15px] sm:text-base text-ink-secondary leading-relaxed">
            CyberShield helps students, families, and everyday users spot phishing links,
            resist digital arrest intimidation, understand risky APK permissions, and act
            quickly during cyber emergencies.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg">
              <Link to="/phishing-scanner">
                <Radar className="h-4 w-4" />
                Open Phishing Scanner
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/cyber-academy">
                <Award className="h-4 w-4" />
                Start Cyber Academy
              </Link>
            </Button>
          </div>
          <p className="text-xs text-ink-muted">
            100% browser-based educational platform · No sign-up required · Progress saved locally.
          </p>
        </div>

        <div className="lg:col-span-5">
          <HeroIllustration />
        </div>
      </section>

      {/* Three Main Threat Categories */}
      <section aria-labelledby="threats-heading">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-sage">
              Core Threat Landscape
            </p>
            <h2 id="threats-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
              Three threats every citizen should recognise
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {THREAT_PILLARS.map((pillar) => {
            const Icon = pillarIcons[pillar.id as keyof typeof pillarIcons] ?? Radar;
            return (
              <div
                key={pillar.id}
                className="cs-card-interactive p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${pillarIconTone[pillar.tone]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    {pillar.exampleTag}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <Link
                  to={pillar.to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage hover:text-sage-hover transition-colors"
                >
                  {pillar.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Educational Statistics with Attribution */}
      <section aria-labelledby="stats-heading">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal">
            Verified Context
          </p>
          <h2 id="stats-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Key figures &amp; public guidance
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ATTRIBUTED_STATS.map((stat) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              context={stat.context}
              source={stat.source}
            />
          ))}
        </div>
      </section>

      {/* Feature Overview */}
      <section aria-labelledby="features-heading" className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-sage">
              Interactive Modules
            </p>
            <h2 id="features-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
              Hands-on learning built for real situations
            </h2>
          </div>
          <Link
            to="/app-safety"
            className="text-sm font-semibold text-teal hover:underline inline-flex items-center gap-1"
          >
            Explore all tools
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_HIGHLIGHTS.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group rounded-xl border border-line bg-canvas/70 p-5 hover:border-sage/40 hover:bg-sage-soft/30 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[15px] font-semibold text-ink group-hover:text-sage transition-colors">
                  {item.title}
                </h3>
                <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-sage group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
              </div>
              <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Cyber Safety Tips */}
      <section aria-labelledby="tips-heading">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-sage">
            Practical Habits
          </p>
          <h2 id="tips-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Recent cyber safety tips
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SAFETY_TIPS.map((tip) => (
            <button
              key={tip.id}
              type="button"
              onClick={() => setActiveTip(tip)}
              className="cs-card-interactive p-5 text-left flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <Badge tone="neutral">{tip.category}</Badge>
                  <span className="text-[11px] font-medium text-ink-muted">{tip.updatedLabel}</span>
                </div>
                <h3 className="text-base font-semibold text-ink leading-snug">{tip.title}</h3>
                <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                  {tip.excerpt}
                </p>
              </div>
              <span className="text-xs font-semibold text-teal inline-flex items-center gap-1">
                Read key points
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Emergency Helpline Banner */}
      <section className="rounded-2xl border border-risk-high/25 bg-risk-high-bg/65 p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-risk-high">
            Emergency Financial Fraud Response
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Suspect an unauthorized transaction? Act immediately.
          </h2>
          <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
            Dial the 24x7 National Cybercrime Helpline at{" "}
            <strong className="font-mono text-ink">1930</strong> in India and preserve all
            SMS alerts, URLs, and UTR numbers before lodging a report on{" "}
            <span className="font-medium text-ink">cybercrime.gov.in</span>.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Button asChild variant="alert" size="lg">
            <a href="tel:1930">
              <PhoneCall className="h-4 w-4" />
              Dial 1930
            </a>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link to="/emergency-help">Response Guide</Link>
          </Button>
        </div>
      </section>

      <TipModal tip={activeTip} onClose={() => setActiveTip(null)} />
    </div>
  );
}
