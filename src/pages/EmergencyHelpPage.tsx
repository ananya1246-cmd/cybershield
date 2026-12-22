import { useState } from "react";
import { Check, Copy, ExternalLink, PhoneCall, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { InteractiveChecklist } from "@/components/shared/InteractiveChecklist";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  EVIDENCE_CHECKLIST,
  OFFICIAL_RESOURCES,
  RESPONSE_PROTOCOLS,
} from "@/data/emergencyData";

export function EmergencyHelpPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy1930 = async () => {
    try {
      await navigator.clipboard.writeText("1930");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Immediate Incident Support"
        title="Emergency Help Centre"
        description="Verified official reporting channels in India, rapid response steps for financial fraud and suspicious APKs, and an evidence preservation checklist."
      />

      {/* Primary 1930 Callout */}
      <section className="rounded-2xl border border-risk-high/25 bg-risk-high-bg/75 p-6 sm:p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="high">24x7 National Helpline · India</Badge>
            <span className="text-xs font-medium text-ink-secondary">
              Ministry of Home Affairs / I4C
            </span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">
              1930
            </span>
            <span className="text-sm font-semibold text-risk-high">Toll-free emergency desk</span>
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed">
            If money has been fraudulently debited through UPI, cards, net banking, or a digital
            arrest scam, call <strong>1930</strong> immediately so banks and law enforcement can
            act within the golden hour.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Button asChild variant="alert" size="lg">
            <a href="tel:1930">
              <PhoneCall className="h-4 w-4" />
              Call 1930
            </a>
          </Button>
          <Button variant="secondary" size="lg" onClick={handleCopy1930}>
            {copied ? <Check className="h-4 w-4 text-sage" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy 1930"}
          </Button>
        </div>
      </section>

      {/* Official External Resources */}
      <section aria-labelledby="official-heading">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal">
            Verified Channels
          </p>
          <h2 id="official-heading" className="mt-1 text-xl sm:text-2xl font-bold text-ink">
            Official portals &amp; advisories
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {OFFICIAL_RESOURCES.map((res) => (
            <div key={res.id} className="cs-card p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-ink">{res.name}</h3>
                  <Badge tone="teal" className="shrink-0 font-mono text-[10px]">
                    {res.shortTag}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                  {res.description}
                </p>
                <p className="mt-3 rounded-lg bg-canvas border border-line px-3 py-2 text-xs text-ink-secondary">
                  <strong className="text-ink">Best for:</strong> {res.bestFor}
                </p>
              </div>

              <div>
                <Button asChild variant="secondary" size="sm">
                  {res.url.startsWith("tel:") ? (
                    <a href={res.url}>
                      <PhoneCall className="h-3.5 w-3.5" />
                      {res.contactLabel}
                    </a>
                  ) : (
                    <a href={res.url} target="_blank" rel="noreferrer">
                      {res.contactLabel}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Response Protocols */}
      <section aria-labelledby="protocols-heading" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 text-risk-high" />
          <h2 id="protocols-heading" className="text-xl sm:text-2xl font-bold text-ink">
            Step-by-step response playbooks
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={RESPONSE_PROTOCOLS[0].id}
          className="space-y-3"
        >
          {RESPONSE_PROTOCOLS.map((protocol) => (
            <AccordionItem key={protocol.id} value={protocol.id}>
              <AccordionTrigger>
                <div className="flex flex-wrap items-center gap-2.5 text-left">
                  <span>{protocol.title}</span>
                  <Badge tone="medium">{protocol.urgency}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-3">
                <p className="text-sm text-ink-secondary">{protocol.summary}</p>
                <ol className="space-y-3">
                  {protocol.steps.map((step) => (
                    <li
                      key={step.stepNumber}
                      className="flex items-start gap-3 rounded-lg border border-line bg-canvas/70 p-3.5"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-xs font-bold text-white tabular-nums mt-0.5">
                        {step.stepNumber}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink">{step.title}</p>
                        <p className="mt-0.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {step.action}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Evidence Preservation Checklist */}
      <InteractiveChecklist
        listId="emergency-evidence"
        title="Evidence Preservation Checklist"
        description="Gather these items before submitting your report—your progress saves locally."
        items={EVIDENCE_CHECKLIST}
      />
    </div>
  );
}
