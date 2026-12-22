import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Banknote,
  Brain,
  CheckCircle2,
  Clock,
  Gift,
  KeyRound,
  PhoneCall,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/shared/PageHeader";
import { EducationalNotice } from "@/components/shared/EducationalNotice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DecodeScamLab } from "@/components/scam-dna/DecodeScamLab";
import { SCAM_DNA_TECHNIQUES, TACTIC_SAMPLE_FREQUENCY } from "@/data/scamDnaData";
import type { ScamTacticId } from "@/types/scamDna";

const tacticIcons: Record<ScamTacticId, typeof Brain> = {
  "fear-intimidation": AlertTriangle,
  "urgency-panic": Clock,
  "authority-impersonation": UserCheck,
  "greed-rewards": Gift,
  "financial-pressure": Banknote,
  "credential-theft": KeyRound,
  "social-engineering": Users,
};

const iconToneClasses = {
  high: "bg-risk-high-bg text-risk-high",
  medium: "bg-risk-medium-bg text-risk-medium",
  teal: "bg-teal-soft text-teal",
  sage: "bg-sage-soft text-sage",
} as const;

const barColors = ["#a83b3b", "#a86419", "#2b6d72", "#3b6956"];

export function ScamDnaPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Psychology of Online Fraud"
        title="Scam DNA"
        description="Almost every cyber scam mixes a small set of predictable psychological triggers. Learn the seven core manipulation techniques and practise decoding them in realistic messages."
        action={
          <Button asChild size="lg">
            <a href="#decode-scam-lab">Jump to Decode Exercise</a>
          </Button>
        }
      />

      <EducationalNotice title="Why Scam DNA Matters" tone="sage">
        Tools and filters miss new wording every day, but human persuasion patterns stay remarkably
        consistent. Recognising the emotional trigger gives you a reliable pause before clicking,
        sharing codes, or sending money.
      </EducationalNotice>

      {/* Quick Jump Strip + Sample Frequency Overview */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 cs-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Brain className="h-4 w-4 text-sage" />
            <h2 className="text-base font-bold text-ink">The 7 Manipulation Pillars</h2>
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
            Jump straight to any technique below to study its definition, realistic example,
            attacker playbook, warning signs, and defence steps.
          </p>
          <div className="flex flex-wrap gap-2">
            {SCAM_DNA_TECHNIQUES.map((tech) => (
              <a
                key={tech.id}
                href={`#${tech.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-sage hover:bg-sage-soft/50 hover:text-sage transition-colors"
              >
                <span className="font-mono text-[10px] text-ink-muted">0{tech.order}</span>
                <span>{tech.shortLabel}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 cs-card p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-ink">
              Tactics inside CyberShield sample cases
            </h2>
            <Badge tone="neutral" className="text-[11px]">Educational sample count</Badge>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={TACTIC_SAMPLE_FREQUENCY}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#dbe1dc" horizontal={false} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  domain={[0, 4]}
                  tick={{ fontSize: 11, fill: "#6b7872" }}
                  axisLine={{ stroke: "#dbe1dc" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={136}
                  tick={{ fontSize: 11, fill: "#4a5851" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#edf1ee" }}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #dbe1dc",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" name="Sample cases" radius={[0, 6, 6, 0]} maxBarSize={20}>
                  {TACTIC_SAMPLE_FREQUENCY.map((entry, idx) => (
                    <Cell key={entry.id} fill={barColors[idx % barColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-ink-muted">
            Count reflects how often each tactic appears across the 4 simulated messages in the
            &ldquo;Decode This Scam&rdquo; lab below.
          </p>
        </div>
      </section>

      {/* Interactive Decode This Scam Lab */}
      <section id="decode-scam-lab" className="scroll-mt-20 space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal">
            Hands-On Practice
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Spot multiple tricks in a single message
          </h2>
        </div>
        <DecodeScamLab />
      </section>

      {/* Full Breakdown of All 7 Techniques */}
      <section aria-labelledby="techniques-heading" className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-sage">
            Complete Breakdown
          </p>
          <h2 id="techniques-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Seven psychological manipulation techniques
          </h2>
        </div>

        <div className="space-y-5">
          {SCAM_DNA_TECHNIQUES.map((tech) => {
            const Icon = tacticIcons[tech.id];
            return (
              <article
                key={tech.id}
                id={tech.id}
                className="scroll-mt-20 cs-card p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconToneClasses[tech.tone]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-ink-muted">
                          0{tech.order}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-ink">{tech.name}</h3>
                      </div>
                      <p className="mt-1 text-sm text-ink-secondary">{tech.tagline}</p>
                    </div>
                  </div>
                </div>

                {/* Meaning + How Scammers Use It */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                      What it means
                    </p>
                    <p className="text-sm text-ink-secondary leading-relaxed">{tech.meaning}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      How scammers use it
                    </p>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {tech.howScammersUseIt}
                    </p>
                  </div>
                </div>

                {/* Realistic Example */}
                <div className="rounded-xl border border-line bg-muted-well/65 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                    Realistic example (simulated)
                  </p>
                  <p className="text-sm italic text-ink leading-relaxed">{tech.example}</p>
                </div>

                {/* Warning Signs + How to Protect Yourself */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-risk-high/20 bg-risk-high-bg/45 p-4 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-risk-high">
                      Warning signs
                    </p>
                    <ul className="space-y-2">
                      {tech.warningSigns.map((sign) => (
                        <li
                          key={sign}
                          className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                        >
                          <AlertTriangle className="h-4 w-4 text-risk-high shrink-0 mt-0.5" />
                          <span>{sign}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-sage/25 bg-sage-soft/50 p-4 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sage">
                      How to protect yourself
                    </p>
                    <ul className="space-y-2">
                      {tech.protectionTips.map((tip) => (
                        <li
                          key={tip}
                          className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                        >
                          <CheckCircle2 className="h-4 w-4 text-sage shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Separate path for victims / Emergency Help */}
      <section className="rounded-2xl border border-risk-high/25 bg-risk-high-bg/65 p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-risk-high">
            <ShieldCheck className="h-4 w-4" />
            Already Experienced Fraud?
          </div>
          <h2 className="text-xl font-bold text-ink">
            Use the dedicated Emergency Help Centre
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Scam DNA focuses on prevention and recognition. If money has already been lost or a
            suspicious APK was installed, go straight to the Emergency Help Centre for{" "}
            <strong className="font-mono text-ink">1930</strong> reporting steps and evidence
            checklists.
          </p>
        </div>

        <Button asChild variant="alert" size="lg" className="shrink-0">
          <Link to="/emergency-help">
            <PhoneCall className="h-4 w-4" />
            Emergency Help Centre
          </Link>
        </Button>
      </section>
    </div>
  );
}
