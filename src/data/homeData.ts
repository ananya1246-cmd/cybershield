export interface ThreatPillar {
  id: string;
  title: string;
  summary: string;
  exampleTag: string;
  to: string;
  cta: string;
  tone: "sage" | "teal" | "high";
}

export interface SafetyTip {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  updatedLabel: string;
  keyPoints: string[];
  actionStep: string;
}

export const THREAT_PILLARS: ThreatPillar[] = [
  {
    id: "phishing",
    title: "Phishing Links & Messages",
    summary:
      "Spoofed SMS, emails, and messaging links impersonating banks, couriers, or tax portals to harvest credentials and OTPs.",
    exampleTag: "SMS · Email · Lookalike URLs",
    to: "/phishing-scanner",
    cta: "Inspect in Scanner",
    tone: "teal",
  },
  {
    id: "digital-arrest",
    title: "Digital Arrest Extortion",
    summary:
      "Video-call coercion where callers pose as police or investigative officers and pressure victims to stay online and transfer funds.",
    exampleTag: "Fake Warrants · Video Calls",
    to: "/digital-arrest",
    cta: "Learn Scam Playbook",
    tone: "high",
  },
  {
    id: "malicious-apps",
    title: "Trojanized APK Files",
    summary:
      "Apps distributed outside official stores—disguised as e-challans or utility updates—that request SMS, overlay, and accessibility rights.",
    exampleTag: "Sideloaded APKs · Permissions",
    to: "/app-safety",
    cta: "Check Permission Risks",
    tone: "sage",
  },
];

export const FEATURE_HIGHLIGHTS = [
  {
    id: "scanner",
    title: "Rule-Based Phishing Scanner",
    description: "Examine URL structure and message language using transparent frontend heuristics.",
    to: "/phishing-scanner",
  },
  {
    id: "scam-dna",
    title: "Scam DNA & Decoder Lab",
    description: "Break down 7 psychological manipulation tactics and decode simulated scam messages.",
    to: "/scam-dna",
  },
  {
    id: "simulator",
    title: "Digital Arrest Simulation",
    description: "Practise responding safely to a branching fake-authority video call scenario.",
    to: "/digital-arrest",
  },
  {
    id: "permissions",
    title: "App Permission Literacy",
    description: "Inspect sample APK profiles and understand why SMS and accessibility grants are abused.",
    to: "/app-safety",
  },
  {
    id: "academy",
    title: "Cyber Awareness Academy",
    description: "Complete tiered quizzes and spot-the-phish challenges with saved progress and badges.",
    to: "/cyber-academy",
  },
  {
    id: "emergency",
    title: "Emergency Help Centre",
    description: "Access 1930 helpline guidance, official portals, response playbooks, and evidence lists.",
    to: "/emergency-help",
  },
];

export const ATTRIBUTED_STATS = [
  {
    label: "National Helpline",
    value: "1930",
    context: "Dedicated 24x7 toll-free number for rapid reporting of financial cyber fraud in India.",
    source: "I4C / Ministry of Home Affairs (MHA)",
  },
  {
    label: "Reporting Window",
    value: "Golden Hour",
    context: "Reporting unauthorized transfers immediately improves the chance of freezing stolen funds.",
    source: "National Cyber Crime Reporting Portal",
  },
  {
    label: "Human Factor",
    value: "~68%",
    context: "Of analyzed breaches involved a non-malicious human element such as social engineering or error.",
    source: "Verizon Data Breach Investigations Report (2024)",
  },
  {
    label: "Digital Arrest Law",
    value: "None",
    context: "No Indian law enforcement agency conducts video-call arrests or collects bail via UPI.",
    source: "Indian Cyber Crime Coordination Centre (I4C)",
  },
];

export const SAFETY_TIPS: SafetyTip[] = [
  {
    id: "tip-upi-pin",
    category: "Payments",
    title: "A UPI PIN is only required to send money",
    excerpt: "Never enter your UPI PIN to accept a refund, cashback, or marketplace payout.",
    updatedLabel: "Essential habit",
    keyPoints: [
      "Receiving funds into your bank account never requires scanning a QR code or entering a PIN.",
      "Pause whenever a buyer rushes you with a payment link on chat apps.",
      "Cross-check actual balance updates inside your official banking app.",
    ],
    actionStep: "If someone sends a QR code promising payment, decline the request and block the contact.",
  },
  {
    id: "tip-apk-chats",
    category: "Device Hygiene",
    title: "Ignore unsolicited APK files sent over chat",
    excerpt: "Fake traffic challans, wedding invites, and bank update APKs bypass official store checks.",
    updatedLabel: "Rising pattern",
    keyPoints: [
      "Government departments publish notices on official .gov.in portals, not as chat APK files.",
      "Keep 'Install unknown apps' disabled for messaging apps and mobile browsers.",
      "Review Accessibility Service grants monthly and remove anything unfamiliar.",
    ],
    actionStep: "Delete suspicious APK downloads without tapping them and verify notices on official portals.",
  },
  {
    id: "tip-video-extortion",
    category: "Impersonation",
    title: "Disconnect immediately from 'digital arrest' threats",
    excerpt: "Genuine police, customs, or courts never isolate citizens on video calls or demand secrecy.",
    updatedLabel: "High priority",
    keyPoints: [
      "Refuse instructions to keep your camera on or stay away from family members.",
      "Never transfer funds into a 'verification' or 'safe custody' account.",
      "Note the caller's number and screenshot the call log after hanging up.",
    ],
    actionStep: "Hang up, inform a trusted person, and verify directly with your local police station or 1930.",
  },
  {
    id: "tip-domain-check",
    category: "Phishing",
    title: "Read web addresses from right to left",
    excerpt: "The true owner of a site sits just before the first single slash and top-level domain.",
    updatedLabel: "Quick skill",
    keyPoints: [
      "In sbi-kyc.verify-account.xyz, the actual root domain is verify-account.xyz.",
      "Watch for swapped characters such as zero (0) instead of 'O' or 'rn' mimicking 'm'.",
      "Bookmark important banking and academic portals instead of searching ads.",
    ],
    actionStep: "Test unfamiliar links mentally or in the CyberShield educational scanner before opening.",
  },
];
