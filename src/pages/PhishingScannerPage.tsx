import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Link2,
  MessageSquareWarning,
  RotateCcw,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { EducationalNotice } from "@/components/shared/EducationalNotice";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { RiskGauge } from "@/components/shared/RiskGauge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { PHISHING_SAMPLES } from "@/data/phishingSamples";
import { analyzeMessage, analyzeUrl } from "@/lib/phishingEngine";
import type { ScanReport } from "@/types/phishing";

const severityMeta = {
  high: {
    icon: AlertTriangle,
    box: "border-risk-high/25 bg-risk-high-bg/50",
    iconColor: "text-risk-high",
    label: "High indicator",
  },
  warning: {
    icon: AlertTriangle,
    box: "border-risk-medium/25 bg-risk-medium-bg/50",
    iconColor: "text-risk-medium",
    label: "Caution",
  },
  info: {
    icon: Info,
    box: "border-teal/20 bg-teal-soft/50",
    iconColor: "text-teal",
    label: "Check note",
  },
} as const;

export function PhishingScannerPage() {
  const [mode, setMode] = useState<"url" | "message">("url");
  const [urlInput, setUrlInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [report, setReport] = useState<ScanReport | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const urlSamples = PHISHING_SAMPLES.filter((s) => s.mode === "url");
  const msgSamples = PHISHING_SAMPLES.filter((s) => s.mode === "message");

  const runScan = (targetMode: "url" | "message", rawValue: string) => {
    const cleaned = rawValue.trim();
    if (!cleaned) {
      setError(
        targetMode === "url"
          ? "Please enter a web address or choose a sample URL below."
          : "Please paste a message or select a sample SMS/email below."
      );
      return;
    }
    if (targetMode === "url" && cleaned.length < 4) {
      setError("Enter a more complete URL (for example: https://example.com).");
      return;
    }
    if (targetMode === "message" && cleaned.length < 10) {
      setError("Paste at least a short sentence so the heuristic rules can inspect it.");
      return;
    }

    setError(null);
    setScanning(true);
    setReport(null);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const next = targetMode === "url" ? analyzeUrl(cleaned) : analyzeMessage(cleaned);
      setReport(next);
      setScanning(false);
    }, 850);
  };

  const handleTabChange = (value: string) => {
    const next = value === "message" ? "message" : "url";
    setMode(next);
    setError(null);
    setReport(null);
    setScanning(false);
  };

  const handleSample = (sampleMode: "url" | "message", value: string) => {
    setMode(sampleMode);
    if (sampleMode === "url") setUrlInput(value);
    else setMessageInput(value);
    runScan(sampleMode, value);
  };

  const handleReset = () => {
    setError(null);
    setReport(null);
    setScanning(false);
    if (mode === "url") setUrlInput("");
    else setMessageInput("");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Interactive Analysis Tool"
        title="Phishing Scanner"
        description="Inspect suspicious URLs, SMS alerts, or email excerpts using transparent, client-side educational heuristics to see which warning signs appear."
      />

      <EducationalNotice title="Educational Simulation Only" tone="teal">
        This tool runs simple rule-based checks directly in your browser. It is not connected
        to threat-intelligence feeds, antivirus engines, or live websites, and cannot certify
        any link or message as genuinely safe.
      </EducationalNotice>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Input panel */}
        <section className="lg:col-span-7 cs-card p-5 sm:p-6">
          <Tabs value={mode} onValueChange={handleTabChange}>
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="url" className="flex-1 sm:flex-initial">
                <Link2 className="h-4 w-4" />
                URL Analysis
              </TabsTrigger>
              <TabsTrigger value="message" className="flex-1 sm:flex-initial">
                <MessageSquareWarning className="h-4 w-4" />
                Message Analysis
              </TabsTrigger>
            </TabsList>

            <TabsContent value="url" className="space-y-4">
              <div>
                <label htmlFor="phish-url-input" className="block text-sm font-medium text-ink mb-1.5">
                  Paste a URL to inspect
                </label>
                <Input
                  id="phish-url-input"
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g. http://bank-kyc-update.example.xyz/login"
                  className="font-mono text-xs sm:text-sm"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") runScan("url", urlInput);
                  }}
                />
                {error && <p className="mt-1.5 text-xs font-medium text-risk-high">{error}</p>}
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Button onClick={() => runScan("url", urlInput)} disabled={scanning}>
                  <ScanLine className="h-4 w-4" />
                  {scanning ? "Analyzing rules..." : "Analyze URL"}
                </Button>
                <Button variant="secondary" onClick={handleReset} disabled={scanning}>
                  <RotateCcw className="h-4 w-4" />
                  Clear
                </Button>
              </div>

              <div className="pt-4 border-t border-line">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                  Try sample URLs
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {urlSamples.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handleSample("url", sample.value)}
                      className="rounded-lg border border-line bg-canvas p-3 text-left hover:border-teal/40 hover:bg-teal-soft/30 transition-colors"
                    >
                      <p className="text-xs font-semibold text-ink">{sample.label}</p>
                      <p className="mt-1 text-[11px] text-ink-muted">{sample.category}</p>
                    </button>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="message" className="space-y-4">
              <div>
                <label htmlFor="phish-msg-input" className="block text-sm font-medium text-ink mb-1.5">
                  Paste an SMS, email, or chat message
                </label>
                <Textarea
                  id="phish-msg-input"
                  value={messageInput}
                  onChange={(e) => {
                    setMessageInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Paste suspicious text here to check for urgency, credential requests, lures, or links..."
                />
                {error && <p className="mt-1.5 text-xs font-medium text-risk-high">{error}</p>}
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Button onClick={() => runScan("message", messageInput)} disabled={scanning}>
                  <ScanLine className="h-4 w-4" />
                  {scanning ? "Analyzing rules..." : "Analyze Message"}
                </Button>
                <Button variant="secondary" onClick={handleReset} disabled={scanning}>
                  <RotateCcw className="h-4 w-4" />
                  Clear
                </Button>
              </div>

              <div className="pt-4 border-t border-line">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                  Try sample messages
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {msgSamples.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handleSample("message", sample.value)}
                      className="rounded-lg border border-line bg-canvas p-3 text-left hover:border-teal/40 hover:bg-teal-soft/30 transition-colors"
                    >
                      <p className="text-xs font-semibold text-ink">{sample.label}</p>
                      <p className="mt-1 text-[11px] text-ink-muted">{sample.category}</p>
                    </button>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* How rules work */}
          <div className="mt-6 rounded-xl border border-line bg-canvas/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">
              Transparent Frontend Checks
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "HTTPS / HTTP protocol",
                "IP address hosts",
                "Domain extension (.xyz/.click)",
                "Subdomain depth & hyphens",
                "Link shorteners",
                "'@' URL masking",
                "Urgency & threat terms",
                "OTP / KYC / remote-app prompts",
                ".apk mentions",
              ].map((rule) => (
                <Badge key={rule} tone="neutral" className="text-[11px] font-normal">
                  {rule}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Results panel */}
        <section className="lg:col-span-5 cs-card p-5 sm:p-6">
          <AnimatePresence mode="wait">
            {scanning && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center space-y-4"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-soft text-teal">
                  <ScanLine className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">Evaluating heuristic signals</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Checking structure, keywords, and common impersonation cues...
                  </p>
                </div>
                <div className="mx-auto h-1.5 w-48 overflow-hidden rounded-full bg-muted-well">
                  <div className="h-full w-1/3 rounded-full bg-teal animate-scan-sweep" />
                </div>
              </motion.div>
            )}

            {!scanning && !report && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center space-y-3"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage-soft text-sage">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h2 className="text-base font-semibold text-ink">Ready for inspection</h2>
                <p className="mx-auto max-w-xs text-sm text-ink-secondary leading-relaxed">
                  Paste a URL or message on the left—or tap any sample case—to see an instant
                  educational breakdown.
                </p>
              </motion.div>
            )}

            {!scanning && report && (
              <motion.div
                key={report.analyzedAt}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Analysis Result
                  </span>
                  <RiskBadge tier={report.tier} />
                </div>

                <RiskGauge score={report.score} tier={report.tier} />

                <p className="text-center text-sm text-ink-secondary leading-relaxed">
                  {report.summary}
                </p>

                {report.domain && (
                  <div className="rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-xs leading-relaxed">
                    <span className="text-ink-muted">Parsed host: </span>
                    <span className="font-mono font-medium text-ink [overflow-wrap:anywhere]">{report.domain}</span>
                    <span className="ml-1.5 text-ink-muted">
                      ({report.isHttps ? "HTTPS" : "HTTP"})
                    </span>
                  </div>
                )}

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Warning Indicators ({report.signals.length})
                  </p>
                  {report.signals.map((signal) => {
                    const meta = severityMeta[signal.severity];
                    const Icon = meta.icon;
                    return (
                      <div
                        key={signal.id}
                        className={`rounded-lg border p-3 ${meta.box}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2">
                            <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${meta.iconColor}`} />
                            <p className="text-sm font-semibold text-ink">{signal.label}</p>
                          </div>
                          <span className="font-mono text-[11px] font-medium text-ink-muted shrink-0">
                            +{signal.points}
                          </span>
                        </div>
                        <p className="mt-1 pl-6 text-xs text-ink-secondary leading-relaxed">
                          {signal.explanation}
                        </p>
                        {signal.matchedText && (
                          <p className="mt-1.5 pl-6 font-mono text-[11px] text-ink [overflow-wrap:anywhere]">
                            Matched:{" "}
                            <span className="inline-block max-w-full rounded bg-surface/80 px-1.5 py-0.5 border border-line align-top">
                              {signal.matchedText}
                            </span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-line pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                    Recommended Actions
                  </p>
                  <ul className="space-y-2">
                    {report.recommendations.map((rec) => (
                      <li key={rec} className="flex items-start gap-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-sage shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
