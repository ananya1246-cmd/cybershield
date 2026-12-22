import type {
  ImpersonationProfile,
  ManipulationTactic,
  ScamStage,
  ScenarioNode,
} from "@/types/digitalArrest";

export const SCAM_TIMELINE: ScamStage[] = [
  {
    step: 1,
    title: "Unexpected Hook Call",
    duration: "0–5 mins",
    description:
      "An automated IVR or caller claims an unpaid parcel, illegal item, SIM misuse, or linked bank account has triggered an urgent investigation.",
    redFlag: "Unsolicited threat naming a courier, telecom provider, or police desk.",
  },
  {
    step: 2,
    title: "Transfer to 'Senior Officer'",
    duration: "5–15 mins",
    description:
      "The call is escalated to someone wearing a staged uniform on video call against a fake agency backdrop and letterhead.",
    redFlag: "Official FIRs and summons are never delivered exclusively over chat video calls.",
  },
  {
    step: 3,
    title: "Isolation & 'Digital Custody'",
    duration: "Hours to days",
    description:
      "The victim is ordered not to hang up, not to speak to relatives or lawyers, and to keep the camera on for 'live surveillance'.",
    redFlag: "Secrecy orders and continuous video monitoring are core coercion tactics.",
  },
  {
    step: 4,
    title: "Asset Verification Demand",
    duration: "Climax",
    description:
      "Victims are told to move savings into a supposed 'RBI/court verification account' with promises of a full refund after clearance.",
    redFlag: "No court or police unit holds citizen funds inside private or mule accounts.",
  },
];

export const IMPERSONATION_PROFILES: ImpersonationProfile[] = [
  {
    id: "police-cbi",
    agency: "Police / CBI / Crime Branch",
    claim: "Shows forged warrant or arrest notice naming you in money laundering.",
    reality: "Law enforcement issues written notices through official channels, never video calls demanding instant payment.",
    verifyMethod: "Visit the nearest police station directly or call your state helpline / 1930.",
  },
  {
    id: "customs-courier",
    agency: "Customs / Courier Desk",
    claim: "Says a parcel booked under your ID contains banned substances or forged passports.",
    reality: "Customs notices are sent formally; couriers never transfer calls directly to police officers.",
    verifyMethod: "Independently check tracking numbers only on the courier's official website.",
  },
  {
    id: "telecom-dot",
    agency: "Telecom Regulator / DoT",
    claim: "Warns all your mobile numbers will be blocked in 2 hours for illegal activity.",
    reality: "Telecom departments do not use personal mobile numbers or threaten immediate arrest.",
    verifyMethod: "Verify your active SIM registrations safely on Sanchar Saathi (sancharsaathi.gov.in).",
  },
  {
    id: "court-rbi",
    agency: "Courts / RBI Verification",
    claim: "Conducts fake 'online hearing' and asks you to park funds for forensic clearing.",
    reality: "Courts never ask citizens to prove innocence by wiring money to external accounts.",
    verifyMethod: "Cross-check official court case records on ecourts.gov.in or consult an independent lawyer.",
  },
];

export const MANIPULATION_TACTICS: ManipulationTactic[] = [
  {
    id: "fear-shame",
    name: "Fear & Social Shame",
    phraseExample: "Your reputation and family will be dragged into the media if you do not cooperate now.",
    howItWorks: "Triggers panic that crowds out analytical thinking and makes victims hide the call.",
    counterMove: "Pause the conversation mentally and involve a trusted family member immediately.",
  },
  {
    id: "false-authority",
    name: "Staged Authority Symbols",
    phraseExample: "Look at my badge number and the stamped notice on screen right now.",
    howItWorks: "Uniforms, official logos, and legal jargon exploit natural respect for institutions.",
    counterMove: "Remember digital badges and PDFs on video calls are trivial to forge.",
  },
  {
    id: "time-compression",
    name: "Artificial Time Pressure",
    phraseExample: "The magistrate signs the arrest order in 30 minutes unless clearance is complete.",
    howItWorks: "Prevents you from calling a friend, bank branch, or lawyer to double-check.",
    counterMove: "Any demand that refuses a pause to verify is a major scam indicator.",
  },
  {
    id: "secrecy-clause",
    name: "Non-Disclosure Trap",
    phraseExample: "Under Section X secrecy rules, informing your spouse makes you an accomplice.",
    howItWorks: "Isolates the target so nobody can break the psychological loop.",
    counterMove: "Real agencies respect your right to family support and legal counsel.",
  },
];

export const SCENARIO_NODES: Record<string, ScenarioNode> = {
  start: {
    id: "start",
    speaker: "Unknown Caller",
    role: "Claims to be Parcel Security Desk",
    timestamp: "11:42 AM",
    message:
      "Your Aadhaar-linked parcel to another country was intercepted containing restricted items. Stay on the line—I am connecting you to the cyber investigation officer on video right now.",
    contextHint: "Notice the unexpected claim, urgency, and instant escalation to a 'police officer'.",
    choices: [
      {
        id: "c1-hangup",
        label: "Hang up immediately and verify independently",
        nextNodeId: "end-safe-early",
        safetyDelta: 40,
        feedback: "Strong instinct. Ending unsolicited threat calls early stops escalation before coercion begins.",
        outcomeType: "safe",
      },
      {
        id: "c1-question",
        label: "Stay on audio and ask for written notice details",
        nextNodeId: "stage-video",
        safetyDelta: 10,
        feedback: "Asking for documentation is sensible, though staying connected gives scammers room to escalate.",
      },
      {
        id: "c1-panicked",
        label: "Agree to join the video call to prove innocence",
        nextNodeId: "stage-video",
        safetyDelta: -15,
        feedback: "Joining a caller-controlled video call lets scammers use staged uniforms and intimidation tactics.",
      },
    ],
  },
  "stage-video": {
    id: "stage-video",
    speaker: "Caller in Uniform",
    role: "Posing as Senior Officer",
    timestamp: "11:47 AM",
    message:
      "You are now under digital arrest until cleared. Do NOT tell your family or disconnect this call. Share your Aadhaar number and bank statement so we can verify your funds are legitimate.",
    contextHint: "'Digital arrest' has no legal basis in India. Secrecy demands are a major red flag.",
    choices: [
      {
        id: "c2-disconnect",
        label: "End the call, tell a family member, and dial 1930 if unsure",
        nextNodeId: "end-safe-mid",
        safetyDelta: 35,
        feedback: "Correct move. Breaking isolation and reporting removes the scammer's leverage.",
        outcomeType: "safe",
      },
      {
        id: "c2-share-id",
        label: "Read out basic ID details to speed up verification",
        nextNodeId: "stage-money",
        safetyDelta: -20,
        feedback: "Sharing identity documents reinforces intimidation and can expose you to future impersonation.",
      },
    ],
  },
  "stage-money": {
    id: "stage-money",
    speaker: "Caller in Uniform",
    role: "Posing as Senior Officer",
    timestamp: "12:04 PM",
    message:
      "We see suspicious entries linked to your account. Transfer your balance to our 'Court Safe-Custody Account' now; it will be refunded within 2 hours after clearance.",
    contextHint: "Legitimate authorities never collect savings into 'verification' accounts.",
    choices: [
      {
        id: "c3-refuse",
        label: "Refuse transfer, exit the call, lock bank limits & report on 1930",
        nextNodeId: "end-caution",
        safetyDelta: 25,
        feedback: "You stopped before losing money. Report the number and screenshot any shared PDFs or chat logs.",
        outcomeType: "caution",
      },
      {
        id: "c3-pay",
        label: "Transfer part of the money hoping they close the case",
        nextNodeId: "end-risk",
        safetyDelta: -35,
        feedback: "Paying never ends extortion—scammers typically fabricate additional fees or bail demands.",
        outcomeType: "risk",
      },
    ],
  },
  "end-safe-early": {
    id: "end-safe-early",
    speaker: "Simulation Summary",
    role: "Best Outcome",
    timestamp: "Completed",
    message:
      "You ended the call before isolation or financial pressure started. Remember to report suspicious numbers on Chakshu (Sanchar Saathi) or dial 1930 if any fraud occurred.",
    choices: [],
  },
  "end-safe-mid": {
    id: "end-safe-mid",
    speaker: "Simulation Summary",
    role: "Safe Recovery",
    timestamp: "Completed",
    message:
      "You recognised the fake 'digital arrest' claim and secrecy trap, hung up, and involved someone you trust. No personal documents or money were lost.",
    choices: [],
  },
  "end-caution": {
    id: "end-caution",
    speaker: "Simulation Summary",
    role: "Money Protected — Caution Needed",
    timestamp: "Completed",
    message:
      "You avoided sending funds, which is critical. Since some details were shared, enable extra account alerts, save screenshots, and file an informational report if needed.",
    choices: [],
  },
  "end-risk": {
    id: "end-risk",
    speaker: "Simulation Summary",
    role: "High-Risk Outcome (Learning Moment)",
    timestamp: "Completed",
    message:
      "In real life, act inside the golden hour: immediately call 1930, alert your bank to freeze transactions, preserve UPI/UTR references and call logs, and submit a report on cybercrime.gov.in.",
    choices: [],
  },
};
