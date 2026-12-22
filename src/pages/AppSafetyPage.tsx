import { useRef, useState, type DragEvent } from "react";
import {
  AlertTriangle,
  FileArchive,
  ShieldCheck,
  Smartphone,
  UploadCloud,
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
import { RiskBadge } from "@/components/shared/RiskBadge";
import { RiskGauge } from "@/components/shared/RiskGauge";
import { InteractiveChecklist } from "@/components/shared/InteractiveChecklist";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { APP_SAFETY_CHECKLIST, SAMPLE_APK_REPORTS } from "@/data/appSafetyData";
import type { SampleApkReport } from "@/types/appSafety";

export function AppSafetyPage() {
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_APK_REPORTS[0].id);
  const [dragging, setDragging] = useState(false);
  const [droppedFile, setDroppedFile] = useState<{ name: string; sizeLabel: string } | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const report: SampleApkReport =
    SAMPLE_APK_REPORTS.find((r) => r.id === selectedId) ?? SAMPLE_APK_REPORTS[0];

  const chartData = [
    {
      level: "High Risk",
      count: report.permissions.filter((p) => p.riskLevel === "high").length,
      fill: "#a83b3b",
    },
    {
      level: "Moderate",
      count: report.permissions.filter((p) => p.riskLevel === "moderate").length,
      fill: "#a86419",
    },
    {
      level: "Low / Standard",
      count: report.permissions.filter((p) => p.riskLevel === "low").length,
      fill: "#2e7454",
    },
  ];

  const inspectFileMeta = (file: File | undefined) => {
    if (!file) return;
    const kb = file.size / 1024;
    const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(kb))} KB`;
    // Intentionally never reads, executes, or pretends to scan APK binary contents.
    setDroppedFile({ name: file.name, sizeLabel });
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    inspectFileMeta(e.dataTransfer.files?.[0]);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Permission Literacy Lab"
        title="Malicious Application Awareness"
        description="Explore why sideloaded APK files are risky, inspect labelled sample permission reports, and learn how to spot over-reaching Android apps."
      />

      <EducationalNotice title="Transparent Limitation" tone="amber">
        CyberShield runs entirely in your browser and <strong>does not scan, decompile, or execute real APK files</strong>.
        Dropping a file below only reads its filename and size locally—use the clearly labelled sample profiles to explore educational risk breakdowns.
      </EducationalNotice>

      {/* Drag & drop UI + Sample APK selector */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
              dragging
                ? "border-teal bg-teal-soft/45"
                : "border-line-strong bg-surface hover:border-sage/60"
            }`}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage-soft text-sage">
              <UploadCloud className="h-6 w-6" />
            </div>
            <h2 className="mt-3 text-sm font-bold text-ink">APK Drop Zone (UI Demonstration)</h2>
            <p className="mt-1.5 text-xs text-ink-secondary leading-relaxed">
              Drag an <span className="font-mono">.apk</span> filename here to see local metadata
              handling without uploading or claiming binary malware detection.
            </p>
            <input
              ref={inputRef}
              type="file"
              accept=".apk"
              className="hidden"
              onChange={(e) => inspectFileMeta(e.target.files?.[0])}
            />
            <Button
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => inputRef.current?.click()}
            >
              Choose local file
            </Button>

            {droppedFile && (
              <div className="mt-4 rounded-lg border border-teal/30 bg-teal-soft/60 p-3 text-left text-xs space-y-1">
                <p className="font-semibold text-ink break-all">
                  Selected: <span className="font-mono">{droppedFile.name}</span> ({droppedFile.sizeLabel})
                </p>
                <p className="text-ink-secondary leading-relaxed">
                  Not scanned or classified. This frontend cannot inspect APK contents—do not
                  install unverified files. Choose a sample profile below to study real permission risks.
                </p>
              </div>
            )}
          </div>

          <div className="cs-card p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Select Sample Educational Profile
            </p>
            <div className="space-y-2">
              {SAMPLE_APK_REPORTS.map((sample) => {
                const active = sample.id === selectedId;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => setSelectedId(sample.id)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? "border-sage bg-sage-soft/50"
                        : "border-line bg-canvas/60 hover:border-line-strong hover:bg-muted-well/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileArchive className="h-4 w-4 shrink-0 text-ink-secondary" />
                        <span className="truncate font-mono text-xs font-semibold text-ink">
                          {sample.fileName}
                        </span>
                      </div>
                      <RiskBadge tier={sample.riskTier} />
                    </div>
                    <p className="mt-1 pl-6 text-xs text-ink-secondary">{sample.appName}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sample Report Detail */}
        <div className="lg:col-span-7 space-y-5">
          <div className="cs-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div>
                <Badge tone="neutral" className="mb-2">Sample Educational Report</Badge>
                <h2 className="text-xl font-bold text-ink">{report.appName}</h2>
                <p className="mt-0.5 font-mono text-xs text-ink-muted">{report.packageName}</p>
              </div>
              <RiskBadge tier={report.riskTier} />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 items-center">
              <div className="sm:col-span-5">
                <RiskGauge
                  score={report.riskScore}
                  tier={report.riskTier}
                  label="Sample Risk Index"
                />
              </div>

              <div className="sm:col-span-7 space-y-3">
                <p className="text-sm text-ink-secondary leading-relaxed">{report.summary}</p>
                <dl className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-canvas border border-line p-2.5">
                    <dt className="text-ink-muted">Version</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-ink">{report.version}</dd>
                  </div>
                  <div className="rounded-lg bg-canvas border border-line p-2.5">
                    <dt className="text-ink-muted">Size</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-ink">{report.sizeLabel}</dd>
                  </div>
                  <div className="col-span-2 rounded-lg bg-canvas border border-line p-2.5">
                    <dt className="text-ink-muted">Signature Status (sample)</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{report.signatureStatus}</dd>
                  </div>
                  <div className="col-span-2 rounded-lg bg-canvas border border-line p-2.5">
                    <dt className="text-ink-muted">Illustrative Hash Preview</dt>
                    <dd className="mt-0.5 font-mono text-ink-secondary">{report.sha256Preview}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="rounded-xl border border-line bg-canvas/70 p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Key Risk Indicators
              </p>
              <ul className="space-y-1.5">
                {report.indicators.map((ind) => (
                  <li key={ind} className="flex items-start gap-2 text-sm text-ink-secondary leading-relaxed">
                    {report.riskTier === "low" ? (
                      <ShieldCheck className="h-4 w-4 text-sage shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-risk-high shrink-0 mt-0.5" />
                    )}
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Chart */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
                Permission Risk Distribution
              </p>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dbe1dc" vertical={false} />
                    <XAxis
                      dataKey="level"
                      tick={{ fontSize: 12, fill: "#4a5851" }}
                      axisLine={{ stroke: "#dbe1dc" }}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 12, fill: "#6b7872" }}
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
                    <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={56}>
                      {chartData.map((entry) => (
                        <Cell key={entry.level} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-sage/25 bg-sage-soft/55 p-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage mb-1">
                Recommended Action
              </p>
              <p className="text-ink leading-relaxed">{report.recommendedAction}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Permission Explanations Accordion */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Smartphone className="h-5 w-5 text-teal" />
          <h2 className="text-xl font-bold text-ink">
            Permission Breakdown ({report.permissions.length})
          </h2>
        </div>

        <Accordion type="single" collapsible defaultValue={report.permissions[0]?.id} className="space-y-2.5">
          {report.permissions.map((perm) => (
            <AccordionItem key={perm.id} value={perm.id}>
              <AccordionTrigger>
                <div className="flex flex-wrap items-center gap-2.5 text-left">
                  <span className="font-semibold text-ink">{perm.displayLabel}</span>
                  <Badge
                    tone={
                      perm.riskLevel === "high"
                        ? "high"
                        : perm.riskLevel === "moderate"
                        ? "medium"
                        : "low"
                    }
                  >
                    {perm.riskLevel} risk
                  </Badge>
                  <span className="font-mono text-[11px] font-normal text-ink-muted">
                    {perm.name}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-2.5 pt-3">
                <p className="text-sm text-ink-secondary">{perm.explanation}</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-lg bg-sage-soft/50 border border-sage/20 p-3">
                    <p className="font-semibold text-sage mb-1">Legitimate use</p>
                    <p className="text-ink-secondary leading-relaxed">{perm.legitimateUse}</p>
                  </div>
                  <div className="rounded-lg bg-risk-high-bg/50 border border-risk-high/20 p-3">
                    <p className="font-semibold text-risk-high mb-1">Common abuse pattern</p>
                    <p className="text-ink-secondary leading-relaxed">{perm.abusePattern}</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Persisted Safety Checklist */}
      <InteractiveChecklist
        listId="app-safety-hygiene"
        title="Android App Safety Checklist"
        description="Track your device hygiene steps—saved automatically in your browser."
        items={APP_SAFETY_CHECKLIST}
      />
    </div>
  );
}
