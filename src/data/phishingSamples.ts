import type { PhishingSample } from "@/types/phishing";

export const PHISHING_SAMPLES: PhishingSample[] = [
  {
    id: "url-kyc-spoof",
    mode: "url",
    label: "Fake Bank KYC Link",
    category: "Impersonation",
    expectedTier: "critical",
    value: "http://sbi-kyc-update.secure-verify-portal.xyz/login?ref=urgent24",
    contextNote: "Uses plain HTTP, brand keyword, multiple hyphens, deep subdomain, and .xyz TLD.",
  },
  {
    id: "url-shortener",
    mode: "url",
    label: "Masked Short Link",
    category: "Obfuscation",
    expectedTier: "moderate",
    value: "https://bit.ly/claim-refund-now",
    contextNote: "Shortener masks where the link actually leads.",
  },
  {
    id: "url-official",
    mode: "url",
    label: "Official Gov Portal",
    category: "Reference Safe",
    expectedTier: "low",
    value: "https://cybercrime.gov.in/",
    contextNote: "Verified Indian government portal over HTTPS with .gov.in domain.",
  },
  {
    id: "msg-challan-apk",
    mode: "message",
    label: "Fake e-Challan APK SMS",
    category: "Malware Lure",
    expectedTier: "critical",
    value:
      "URGENT: Your vehicle traffic challan is overdue. Download mParivahan_update.apk immediately to avoid legal action and license suspended: http://challan-pay.click/app",
    contextNote: "Combines urgency, legal threat, .apk reference, and risky embedded URL.",
  },
  {
    id: "msg-electricity-kyc",
    mode: "message",
    label: "Electricity Disconnection Alert",
    category: "Utility Scam",
    expectedTier: "high",
    value:
      "Dear customer, your power will be disconnect tonight within 2 hours because last bill KYC update failed. Call officer now and share OTP after installing AnyDesk.",
    contextNote: "Urgent threat paired with remote-access tool and OTP request.",
  },
  {
    id: "msg-benign",
    mode: "message",
    label: "Normal College Reminder",
    category: "Reference Safe",
    expectedTier: "low",
    value:
      "Hi everyone, our seminar on cybersecurity awareness starts tomorrow at 10:30 AM in Auditorium B. Please bring your student ID card.",
    contextNote: "Ordinary informational note with no urgency, links, or credential prompts.",
  },
];
