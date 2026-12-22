import type { HeuristicSignal, RiskTier, ScanReport } from "@/types/phishing";

const SHORTENER_HOSTS = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "rb.gy",
  "is.gd",
  "cutt.ly",
  "shorturl.at",
  "ow.ly",
]);

const RISKY_TLDS = [".xyz", ".top", ".click", ".gq", ".tk", ".ml", ".zip", ".rest", ".buzz", ".shop"];

const BRAND_TOKENS = [
  "sbi",
  "hdfc",
  "icici",
  "axis",
  "paytm",
  "phonepe",
  "gpay",
  "upi",
  "npci",
  "uidai",
  "aadhaar",
  "incometax",
  "rbi",
  "kyc",
  "amazon",
  "flipkart",
  "netflix",
  "microsoft",
  "google",
  "apple",
  "indiapost",
  "epfo",
];

const URGENCY_TERMS = [
  "urgent",
  "immediately",
  "suspended",
  "blocked",
  "deactivated",
  "expire",
  "final notice",
  "within 24 hours",
  "within 2 hours",
  "last warning",
  "legal action",
  "arrest warrant",
  "disconnect",
];

const CREDENTIAL_TERMS = [
  "otp",
  "pin",
  "cvv",
  "password",
  "kyc update",
  "verify account",
  "bank details",
  "pan card",
  "aadhaar",
  "remote app",
  "anydesk",
  "teamviewer",
  "refund link",
];

const LURE_TERMS = [
  "won",
  "lottery",
  "cashback",
  "reward",
  "free gift",
  "bonus",
  "guaranteed return",
  "part-time job",
  "work from home",
  "pre-approved loan",
];

function computeTier(score: number): RiskTier {
  if (score >= 70) return "critical";
  if (score >= 45) return "high";
  if (score >= 22) return "moderate";
  return "low";
}

function buildRecommendations(tier: RiskTier, mode: "url" | "message"): string[] {
  if (tier === "low") {
    return [
      "Low heuristic risk does not guarantee safety; confirm the sender before sharing any data.",
      "For banking or government services, type the official address manually instead of clicking links.",
      mode === "url"
        ? "Check for exact spelling of the registered domain name."
        : "Keep two-factor authentication enabled on key accounts.",
    ];
  }
  const base = [
    "Do not click links, call numbers, or download attachments from this item.",
    "Never share OTPs, UPI PINs, CVVs, passwords, or remote-access codes.",
    "Verify directly through the organisation's official app or published helpline.",
  ];
  if (tier === "high" || tier === "critical") {
    base.push("If you already entered credentials or sent money, contact your bank and call 1930 immediately.");
    base.push("Take screenshots and preserve sender details for reporting at cybercrime.gov.in.");
  }
  return base;
}

function summarize(tier: RiskTier, signalCount: number): string {
  if (tier === "critical") {
    return `Multiple strong phishing patterns (${signalCount} indicators) were detected by our frontend rules.`;
  }
  if (tier === "high") {
    return `Elevated risk characteristics (${signalCount} indicators) suggest possible impersonation or credential harvesting.`;
  }
  if (tier === "moderate") {
    return `Some cautionary traits (${signalCount} indicators) appeared. Verify independently before interacting.`;
  }
  return "No strong heuristic warning patterns were matched in this input.";
}

export function analyzeUrl(rawInput: string): ScanReport {
  const trimmed = rawInput.trim();
  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const signals: HeuristicSignal[] = [];

  let parsed: URL | null = null;
  try {
    parsed = new URL(normalized);
  } catch {
    return {
      mode: "url",
      input: trimmed,
      score: 40,
      tier: "moderate",
      summary: "The input could not be parsed cleanly as a standard web URL.",
      signals: [
        {
          id: "malformed-url",
          label: "Malformed URL structure",
          severity: "warning",
          points: 40,
          explanation: "Malformed or heavily obfuscated addresses are sometimes used to confuse browser previews.",
        },
      ],
      recommendations: buildRecommendations("moderate", "url"),
      analyzedAt: new Date().toISOString(),
    };
  }

  const host = parsed.hostname.toLowerCase();
  const fullLower = `${host}${parsed.pathname}${parsed.search}`.toLowerCase();
  const isHttps = parsed.protocol === "https:";
  const hadExplicitHttp = /^http:\/\//i.test(trimmed);

  if (hadExplicitHttp || !isHttps) {
    signals.push({
      id: "no-https",
      label: "Unencrypted HTTP connection",
      severity: "warning",
      points: 22,
      explanation: "HTTP transmits data without transport encryption. Legitimate banks and portals use HTTPS.",
      matchedText: "http://",
    });
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    signals.push({
      id: "ip-host",
      label: "Raw IP address used as host",
      severity: "high",
      points: 35,
      explanation: "Public organizations rarely ask citizens to sign in through a numeric IP address.",
      matchedText: host,
    });
  }

  if (SHORTENER_HOSTS.has(host)) {
    signals.push({
      id: "shortener",
      label: "Link shortener hides final destination",
      severity: "warning",
      points: 24,
      explanation: "Shortened URLs conceal the actual domain name until clicked.",
      matchedText: host,
    });
  }

  const matchedTld = RISKY_TLDS.find((tld) => host.endsWith(tld));
  if (matchedTld) {
    signals.push({
      id: "risky-tld",
      label: `Uncommon high-abuse domain extension (${matchedTld})`,
      severity: "warning",
      points: 22,
      explanation: "Low-cost extensions like .xyz, .top, or .click are frequently registered for short-lived scam pages.",
      matchedText: matchedTld,
    });
  }

  if (parsed.username || trimmed.includes("@")) {
    signals.push({
      id: "at-symbol",
      label: "Embedded '@' authority trick",
      severity: "high",
      points: 32,
      explanation: "Characters before '@' are ignored as userinfo by browsers, letting attackers mask the real host.",
      matchedText: "@",
    });
  }

  const subdomainDepth = host.split(".").length - 2;
  if (subdomainDepth >= 2) {
    signals.push({
      id: "deep-subdomains",
      label: "Deep subdomain chain",
      severity: "warning",
      points: 18,
      explanation: "Extra subdomains are often used to push a trusted word to the left while hiding the true root domain.",
      matchedText: host,
    });
  }

  const hyphens = (host.match(/-/g) ?? []).length;
  if (hyphens >= 2) {
    signals.push({
      id: "many-hyphens",
      label: "Multiple hyphens in domain",
      severity: "warning",
      points: 16,
      explanation: "Lookalike phishing sites commonly concatenate keywords with hyphens (e.g., bank-kyc-update).",
      matchedText: host,
    });
  }

  const brandHits = BRAND_TOKENS.filter((b) => fullLower.includes(b));
  const looksOfficialGovOrBank =
    host.endsWith(".gov.in") || host.endsWith(".nic.in") || host.endsWith(".ac.in");
  if (brandHits.length > 0 && !looksOfficialGovOrBank && (matchedTld || hyphens >= 1 || subdomainDepth >= 1)) {
    signals.push({
      id: "brand-spoof",
      label: "Possible brand or institution keyword mismatch",
      severity: "high",
      points: 26,
      explanation: `Contains recognizable term(s) (${brandHits.slice(0, 3).join(", ")}) paired with suspicious domain traits.`,
      matchedText: brandHits.slice(0, 3).join(", "),
    });
  }

  if (trimmed.length > 85) {
    signals.push({
      id: "long-url",
      label: "Unusually long URL string",
      severity: "info",
      points: 10,
      explanation: "Very long links make it harder to inspect the genuine destination on mobile screens.",
      matchedText: `${trimmed.length} chars`,
    });
  }

  if (signals.length === 0) {
    signals.push({
      id: "https-clean",
      label: "Standard HTTPS domain format",
      severity: "info",
      points: 4,
      explanation: "No obvious structural phishing markers triggered. Always still verify the exact root domain.",
      matchedText: host,
    });
  }

  const rawScore = signals.reduce((sum, s) => sum + s.points, 0);
  const score = Math.min(98, Math.max(4, rawScore));
  const tier = computeTier(score);

  return {
    mode: "url",
    input: trimmed,
    score,
    tier,
    summary: summarize(tier, signals.filter((s) => s.severity !== "info").length),
    signals,
    recommendations: buildRecommendations(tier, "url"),
    analyzedAt: new Date().toISOString(),
    domain: host,
    isHttps,
  };
}

export function analyzeMessage(rawText: string): ScanReport {
  const text = rawText.trim();
  const lower = text.toLowerCase();
  const signals: HeuristicSignal[] = [];

  const urgencyHits = URGENCY_TERMS.filter((t) => lower.includes(t));
  if (urgencyHits.length > 0) {
    signals.push({
      id: "urgency",
      label: "Urgency or threat language",
      severity: "high",
      points: Math.min(34, 16 + urgencyHits.length * 8),
      explanation: "Scammers pressure victims to act rapidly before pausing to verify.",
      matchedText: urgencyHits.slice(0, 3).join(", "),
    });
  }

  const credHits = CREDENTIAL_TERMS.filter((t) => lower.includes(t));
  if (credHits.length > 0) {
    signals.push({
      id: "credentials",
      label: "Requests for sensitive credentials or KYC",
      severity: "high",
      points: Math.min(36, 18 + credHits.length * 8),
      explanation: "Legitimate banks and agencies never request OTPs, PINs, or remote-access tools by message.",
      matchedText: credHits.slice(0, 3).join(", "),
    });
  }

  const lureHits = LURE_TERMS.filter((t) => lower.includes(t));
  if (lureHits.length > 0) {
    signals.push({
      id: "lure",
      label: "Unrealistic reward or financial lure",
      severity: "warning",
      points: 20,
      explanation: "Unexpected prizes, easy income, or pre-approved refunds are classic social engineering hooks.",
      matchedText: lureHits.slice(0, 3).join(", "),
    });
  }

  const urlMatch = text.match(/https?:\/\/[^\s]+|www\.[^\s]+/i);
  if (urlMatch) {
    const embedded = urlMatch[0];
    signals.push({
      id: "embedded-link",
      label: "Contains embedded clickable link",
      severity: "warning",
      points: 16,
      explanation: "Inspect links manually before opening; attackers pair urgent messages with spoofed URLs.",
      matchedText: embedded.slice(0, 48),
    });
    const inner = analyzeUrl(embedded);
    if (inner.score >= 45) {
      signals.push({
        id: "risky-embedded-url",
        label: "Embedded URL triggers high-risk domain rules",
        severity: "high",
        points: 24,
        explanation: "The link inside this message exhibits multiple suspicious structural traits.",
        matchedText: inner.domain,
      });
    }
  }

  if (/\.apk\b/i.test(text)) {
    signals.push({
      id: "apk-reference",
      label: "Mentions sideloaded APK file",
      severity: "high",
      points: 30,
      explanation: "Attackers frequently distribute banking trojans as fake e-challan, courier, or bank APK files.",
      matchedText: ".apk",
    });
  }

  if (/\b(cbi|ed|narcotics|cyber cell|customs|arrest)\b/i.test(text)) {
    signals.push({
      id: "authority-pressure",
      label: "Law-enforcement impersonation cue",
      severity: "high",
      points: 28,
      explanation: "Real agencies never threaten digital arrest or demand money transfers over calls or messages.",
      matchedText: "Authority impersonation",
    });
  }

  if (signals.length === 0) {
    signals.push({
      id: "message-clean",
      label: "No high-risk keywords detected",
      severity: "info",
      points: 6,
      explanation: "This text did not match common urgency, credential, or lure rules. Still verify unexpected senders.",
    });
  }

  const rawScore = signals.reduce((sum, s) => sum + s.points, 0);
  const score = Math.min(98, Math.max(6, rawScore));
  const tier = computeTier(score);

  return {
    mode: "message",
    input: text,
    score,
    tier,
    summary: summarize(tier, signals.filter((s) => s.severity !== "info").length),
    signals,
    recommendations: buildRecommendations(tier, "message"),
    analyzedAt: new Date().toISOString(),
  };
}
