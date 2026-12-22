import { Link } from "react-router-dom";
import {
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  PhoneCall,
  ShieldAlert,
  UserX,
} from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { EducationalNotice } from "@/components/shared/EducationalNotice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScenarioSimulator } from "@/components/digital-arrest/ScenarioSimulator";
import {
  IMPERSONATION_PROFILES,
  MANIPULATION_TACTICS,
  SCAM_TIMELINE,
} from "@/data/digitalArrestData";

export function DigitalArrestPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Scam Education & Drill"
        title="Digital Arrest Awareness"
        description="Understand how fake video-call arrests manipulate victims, practise resisting coercion in a safe simulation, and know exactly how to verify and report."
        action={
          <Button asChild variant="outlineAlert">
            <Link to="/emergency-help">
              <PhoneCall className="h-4 w-4" />
              Reporting Steps (1930)
            </Link>
          </Button>
        }
      />

      <EducationalNotice title="Legal Fact" tone="amber">
        There is <strong>no concept of &ldquo;digital arrest&rdquo;</strong> under Indian law.
        Police, CBI, customs, and courts never isolate citizens on video calls or ask for money
        transfers to prove innocence.
      </EducationalNotice>

      {/* What it is + Core Warning Signs */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 cs-card p-6 space-y-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-risk-high-bg text-risk-high">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-ink">What is a digital arrest scam?</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            It is an organised impersonation fraud where scammers contact targets pretending to be
            courier staff, telecom officers, or law enforcement. They fabricate a serious accusation
            such as an intercepted parcel, laundered money, or misused identity documents, then
            move the victim onto a video call dressed in staged uniforms.
          </p>
          <p className="text-sm text-ink-secondary leading-relaxed">
            By forcing secrecy and continuous camera monitoring, scammers create intense fear so
            victims transfer savings into mule accounts disguised as &ldquo;official verification&rdquo;
            or &ldquo;safe custody&rdquo;.
          </p>
        </div>

        <div className="lg:col-span-5 cs-card p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-risk-high mb-3">
            Instant Warning Signs
          </p>
          <ul className="space-y-3">
            {[
              "Caller demands you keep your camera on and stay alone.",
              "Warns you not to inform family, friends, or a lawyer.",
              "Shows an arrest warrant, court stamp, or ID card over chat.",
              "Pressures you to transfer money for 'verification' or 'bail'.",
              "Refuses to let you hang up and call back an official landline.",
            ].map((sign) => (
              <li key={sign} className="flex items-start gap-2.5 text-sm text-ink-secondary leading-snug">
                <AlertTriangle className="h-4 w-4 text-risk-high shrink-0 mt-0.5" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section aria-labelledby="timeline-heading">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-sage">
            How Scammers Operate
          </p>
          <h2 id="timeline-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Typical 4-stage escalation timeline
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SCAM_TIMELINE.map((stage) => (
            <div key={stage.step} className="cs-card p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sage text-xs font-bold text-white tabular-nums">
                    {stage.step}
                  </span>
                  <Badge tone="neutral" className="text-[11px] font-mono">
                    {stage.duration}
                  </Badge>
                </div>
                <h3 className="text-[15px] font-bold text-ink">{stage.title}</h3>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {stage.description}
                </p>
              </div>
              <div className="rounded-lg bg-risk-high-bg/60 border border-risk-high/20 px-3 py-2 text-xs text-ink-secondary">
                <strong className="text-risk-high">Red flag: </strong>
                {stage.redFlag}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Simulator */}
      <section aria-labelledby="sim-heading">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal">
            Interactive Drill
          </p>
          <h2 id="sim-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Test your response safely
          </h2>
        </div>
        <ScenarioSimulator />
      </section>

      {/* Fake Authority Impersonation */}
      <section aria-labelledby="impersonation-heading">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-sage">
            Fact vs Claim
          </p>
          <h2 id="impersonation-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Common fake authority impersonations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {IMPERSONATION_PROFILES.map((item) => (
            <div key={item.id} className="cs-card p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted-well text-ink">
                  <UserX className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-ink">{item.agency}</h3>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-ink-secondary">
                  <strong className="text-risk-high">Scam claim:</strong> {item.claim}
                </p>
                <p className="text-ink-secondary">
                  <strong className="text-sage">Reality:</strong> {item.reality}
                </p>
                <p className="rounded-lg bg-canvas border border-line px-3 py-2 text-xs text-ink-secondary">
                  <strong className="text-teal">How to verify:</strong> {item.verifyMethod}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Psychological Manipulation */}
      <section aria-labelledby="psych-heading">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal">
            Behavioural Insights
          </p>
          <h2 id="psych-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Psychological pressure techniques
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MANIPULATION_TACTICS.map((tactic) => (
            <div key={tactic.id} className="cs-card p-5 space-y-3">
              <div className="flex items-center gap-2">
                <BrainCircuit className="h-4 w-4 text-teal" />
                <h3 className="text-base font-bold text-ink">{tactic.name}</h3>
              </div>
              <p className="rounded-lg bg-muted-well/70 border border-line px-3.5 py-2.5 text-xs italic text-ink-secondary">
                &ldquo;{tactic.phraseExample}&rdquo;
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">{tactic.howItWorks}</p>
              <p className="flex items-start gap-2 text-xs font-medium text-sage">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{tactic.counterMove}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Action CTA */}
      <section className="rounded-2xl border border-sage/25 bg-sage-soft/55 p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-1.5">
          <h2 className="text-xl font-bold text-ink">What to do if you are targeted</h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Hang up immediately, talk to someone you trust, block the caller, report suspicious
            numbers via Chakshu on Sanchar Saathi, and call <strong className="font-mono text-ink">1930</strong> right away if any money was transferred.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link to="/emergency-help">Open Help Centre</Link>
        </Button>
      </section>
    </div>
  );
}
