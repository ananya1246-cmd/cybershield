import type { ChecklistItem } from "@/types/appSafety";
import type { OfficialResource, ResponseProtocol } from "@/types/emergency";

export const OFFICIAL_RESOURCES: OfficialResource[] = [
  {
    id: "res-1930",
    name: "National Cybercrime Helpline",
    shortTag: "24x7 Toll-Free · India",
    description:
      "Immediate reporting desk coordinated by I4C (Ministry of Home Affairs) to flag unauthorized financial transactions and request rapid holds.",
    url: "tel:1930",
    contactLabel: "Dial 1930",
    bestFor: "Online banking, UPI, card, or digital arrest financial fraud",
  },
  {
    id: "res-ncrp",
    name: "National Cyber Crime Reporting Portal",
    shortTag: "cybercrime.gov.in",
    description:
      "Official Government of India portal to lodge formal complaints for financial fraud, impersonation, online harassment, and cybercrime.",
    url: "https://cybercrime.gov.in/",
    contactLabel: "Visit Portal",
    bestFor: "Formal complaints and uploading screenshots/transaction evidence",
  },
  {
    id: "res-certin",
    name: "CERT-In (Computer Emergency Response Team)",
    shortTag: "cert-in.org.in",
    description:
      "National nodal agency issuing security advisories, vulnerability notes, and incident guidance for citizens and organisations.",
    url: "https://www.cert-in.org.in/",
    contactLabel: "View Advisories",
    bestFor: "Staying informed on active malware campaigns and OS updates",
  },
  {
    id: "res-sanchar",
    name: "Sanchar Saathi & Chakshu",
    shortTag: "sancharsaathi.gov.in",
    description:
      "Department of Telecommunications platform to check mobile connections in your name, block lost phones, and report suspected fraud calls/SMS.",
    url: "https://sancharsaathi.gov.in/",
    contactLabel: "Open Sanchar Saathi",
    bestFor: "Reporting scam calls/SMS before money is lost & auditing SIMs",
  },
];

export const RESPONSE_PROTOCOLS: ResponseProtocol[] = [
  {
    id: "financial-fraud",
    title: "Financial Fraud / Unauthorized UPI or Bank Transfer",
    urgency: "Act within the first 60 minutes",
    summary: "Quick reporting gives banks and cyber cell teams the strongest window to trace and freeze funds.",
    steps: [
      {
        stepNumber: 1,
        title: "Call 1930 immediately",
        action: "Provide transaction date, amount, bank/wallet name, UTR/reference number, and beneficiary account if visible.",
      },
      {
        stepNumber: 2,
        title: "Alert your bank & freeze channels",
        action: "Use your official banking app or card hotline to temporarily block compromised cards, UPI, or net banking.",
      },
      {
        stepNumber: 3,
        title: "Lodge a complaint on cybercrime.gov.in",
        action: "Submit the formal online complaint and save the acknowledgement number for follow-up with your bank branch.",
      },
      {
        stepNumber: 4,
        title: "Preserve digital proof",
        action: "Do not delete SMS alerts, emails, payment receipts, chat threads, or caller numbers.",
      },
    ],
  },
  {
    id: "suspicious-apk",
    title: "Suspicious APK Installed or Opened",
    urgency: "Contain device exposure immediately",
    summary: "Interrupt background data/SMS interception before attempting password resets from the same phone.",
    steps: [
      {
        stepNumber: 1,
        title: "Disconnect from mobile data & Wi-Fi",
        action: "Turn on Airplane Mode immediately so any active malware cannot forward incoming OTPs or receive remote commands.",
      },
      {
        stepNumber: 2,
        title: "Use a second clean device to protect accounts",
        action: "Call your bank from another phone, pause digital transfers if advised, and change email/banking passwords.",
      },
      {
        stepNumber: 3,
        title: "Revoke Accessibility & remove the app",
        action: "While offline, inspect Settings → Accessibility and Device Admin apps, revoke suspicious access, then uninstall the APK.",
      },
      {
        stepNumber: 4,
        title: "Consider factory reset if financial risk exists",
        action: "Back up only personal photos/documents offline (not app APKs) and reset the device if sensitive credentials were typed.",
      },
    ],
  },
];

export const EVIDENCE_CHECKLIST: ChecklistItem[] = [
  {
    id: "ev-utr",
    label: "Transaction reference / UTR numbers & exact timestamps",
    detail: "Note the amount, payment app, bank name, date, and sender/receiver IDs.",
  },
  {
    id: "ev-sms",
    label: "Screenshots of SMS, emails, and chat conversations",
    detail: "Keep sender headers, phone numbers, and full visible message text intact.",
  },
  {
    id: "ev-urls",
    label: "Full suspicious URLs or fake portal screenshots",
    detail: "Copy text safely into notes without re-opening or clicking the link.",
  },
  {
    id: "ev-calls",
    label: "Call log history & duration details",
    detail: "Capture incoming/outgoing numbers, video-call app names, and screen handles.",
  },
  {
    id: "ev-ack",
    label: "Bank ticket number & cybercrime.gov.in acknowledgement ID",
    detail: "Keep both reference numbers together for status updates and branch follow-up.",
  },
];
