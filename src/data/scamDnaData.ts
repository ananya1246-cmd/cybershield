import type { DecodeScamCase, ScamDnaTechnique } from "@/types/scamDna";

export const SCAM_DNA_TECHNIQUES: ScamDnaTechnique[] = [
  {
    id: "fear-intimidation",
    order: 1,
    name: "Fear and Intimidation",
    shortLabel: "Fear & Intimidation",
    tagline: "Threatening severe personal, legal, or reputational harm to override calm judgement.",
    tone: "high",
    meaning:
      "Fear shuts down slow, logical thinking and pushes people into reactive obedience. Scammers deliberately introduce distressing consequences—such as arrest, account seizure, family harm, or public shame—so the target focuses on escaping the threat instead of verifying the story.",
    example:
      "\"A non-bailable warrant has been issued under your Aadhaar number. If you close this call, local officers will arrive at your home and notify your workplace today.\"",
    howScammersUseIt:
      "They combine harsh tone, legal vocabulary, and worst-case scenarios early in the interaction. Once anxiety spikes, victims become far less likely to notice spelling mistakes, spoofed numbers, or illogical demands.",
    warningSigns: [
      "Threats of immediate arrest, court action, or public embarrassment.",
      "Aggressive language designed to make you feel guilty or cornered.",
      "Claims that your family or employer will be contacted unless you comply.",
      "Punishment warnings simply for asking reasonable verification questions.",
    ],
    protectionTips: [
      "Treat extreme threats from unknown callers as a cue to pause, not rush.",
      "Disconnect the call or step away from the screen for five minutes to reset.",
      "Talk aloud to a trusted friend or family member before taking any action.",
      "Remember: genuine institutions communicate serious legal matters through formal written notices.",
    ],
  },
  {
    id: "urgency-panic",
    order: 2,
    name: "Urgency and Panic",
    shortLabel: "Urgency & Panic",
    tagline: "Compressing time with fake deadlines so you act before checking facts.",
    tone: "medium",
    meaning:
      "Urgency is the art of manufacturing an artificial countdown. By insisting something terrible will happen within minutes or hours, attackers deny you the time normally spent cross-checking a link, calling a bank branch, or consulting someone you trust.",
    example:
      "\"FINAL NOTICE: Your electricity connection and SIM service will be permanently disconnected at 9:30 PM tonight unless KYC verification is completed within 20 minutes.\"",
    howScammersUseIt:
      "Phrases like 'immediately', 'last chance', 'within 2 hours', or ticking timer bars appear in SMS blasts, emails, and voice calls. Scammers know that a target who stops to verify almost never falls for the lure.",
    warningSigns: [
      "Unrealistic deadlines such as 15 minutes, 2 hours, or 'before midnight today'.",
      "Heavy use of capital letters, repeated exclamation marks, or words like FINAL WARNING.",
      "Refusal to let you hang up, call back tomorrow, or check inside an official app.",
      "Countdown timers embedded on unfamiliar login or refund web pages.",
    ],
    protectionTips: [
      "Slow down intentionally whenever a message demands instant action.",
      "Open your official service provider app or website independently to check account status.",
      "Ignore links promising to 'stop disconnection' sent from personal mobile numbers.",
      "Remind yourself that legitimate billing issues always include formal grace periods.",
    ],
  },
  {
    id: "authority-impersonation",
    order: 3,
    name: "Authority Impersonation",
    shortLabel: "Authority Impersonation",
    tagline: "Borrowing the credibility of banks, police, regulators, or big brands to win quick trust.",
    tone: "high",
    meaning:
      "People are naturally conditioned to respect and cooperate with recognised institutions. Attackers exploit this reflex by posing as bank fraud desks, government agencies, police officers, courier supervisors, or corporate IT support.",
    example:
      "\"Calling from the Cyber Investigation Unit—note my officer badge ID on video call and the stamped notice bearing the department emblem sent to your chat.\"",
    howScammersUseIt:
      "They mimic official logos, sender names, scripted greetings, jargon, and even staged uniforms on video calls. With modern graphics tools and spoofed caller IDs, appearing official takes only minutes.",
    warningSigns: [
      "Official-sounding claims delivered via personal mobile numbers, chat apps, or free email domains.",
      "ID badges, stamped PDFs, or 'warrants' shared only as screenshots inside a messaging app.",
      "Web addresses that place a trusted brand name inside a subdomain or hyphenated lookalike.",
      "Insistence on bypassing standard branch visits or official customer care numbers.",
    ],
    protectionTips: [
      "Never trust caller ID displays, logos, or video backgrounds as proof of identity.",
      "Look up the organisation's official helpline or .gov.in portal independently and call back.",
      "Verify government notices using official channels rather than replying to the sender.",
      "Remember that law enforcement never conducts arrests or collects bail on video calls.",
    ],
  },
  {
    id: "greed-rewards",
    order: 4,
    name: "Greed and Fake Rewards",
    shortLabel: "Greed & Fake Rewards",
    tagline: "Offering windfalls, cashback, or effortless income to lower natural skepticism.",
    tone: "medium",
    meaning:
      "Instead of frightening victims, reward lures exploit excitement and curiosity. Unexpected prizes, guaranteed investment returns, pre-approved loans, or unusually high-paying remote tasks make people eager to claim the offer before questioning how it works.",
    example:
      "\"Congratulations! Your number was selected for ₹25,000 loyalty cashback. Complete a simple 3-task Telegram rating check to receive instant bank payout.\"",
    howScammersUseIt:
      "Early stages sometimes display small fake dashboard profits or pay a tiny initial reward to build confidence. Once hooked, the victim is asked to deposit larger 'processing', 'tax', or 'unlock' fees to withdraw bigger earnings.",
    warningSigns: [
      "Guaranteed high daily returns with zero risk or effortless part-time work.",
      "Prizes, lotteries, or refunds for contests and purchases you never entered.",
      "Requests to pay a 'processing fee', 'TDS', or 'upgrade deposit' to unlock winnings.",
      "Recruitment handled strictly through encrypted chat groups promising quick payouts.",
    ],
    protectionTips: [
      "Apply the baseline rule: if an offer seems unrealistically easy or generous, walk away.",
      "Never pay upfront money to claim a reward, job offer, lottery, or pre-approved loan.",
      "Verify investment platforms through official regulators before depositing funds.",
      "Block unsolicited prize notifications without tapping links or scanning QR codes.",
    ],
  },
  {
    id: "financial-pressure",
    order: 5,
    name: "Financial Pressure",
    shortLabel: "Financial Pressure",
    tagline: "Turning panic into rapid transfers, upfront fees, or 'safe custody' deposits.",
    tone: "high",
    meaning:
      "Financial pressure focuses directly on a person's savings, credit score, or immediate liquidity. Scammers demand small 'refundable' tests, bogus fines, verification deposits, or rapid UPI transfers under the claim that money will be protected or quickly returned.",
    example:
      "\"To prove your bank balance is not linked to laundering, move ₹1.5 lakh into the designated verification account. The full amount auto-refunds in two hours.\"",
    howScammersUseIt:
      "Sometimes scammers ask for a tiny initial transfer so the victim feels emotionally invested—the sunk-cost trap—making it harder to say no when larger demands follow. They also disguise outgoing UPI collect requests as incoming refunds.",
    warningSigns: [
      "Any request to move savings into a third-party 'safe', 'escrow', or 'verification' account.",
      "Being told to enter your UPI PIN or scan a QR code supposedly to receive money.",
      "Repeated small fee demands ('clearance', 'insurance', 'court deposit') that keep escalating.",
      "Instructions to break fixed deposits or take instant loans during a single call.",
    ],
    protectionTips: [
      "Know the golden UPI rule: your PIN is only ever required to debit money, never receive it.",
      "No bank, court, or police unit holds citizen savings inside private verification accounts.",
      "Ignore sunken costs—sending more money never unlocks funds trapped in a scam.",
      "If funds were already transferred, dial 1930 immediately and alert your bank.",
    ],
  },
  {
    id: "credential-theft",
    order: 6,
    name: "Credential Theft",
    shortLabel: "Credential Theft",
    tagline: "Tricking users into handing over OTPs, PINs, passwords, or remote device access.",
    tone: "teal",
    meaning:
      "Credential theft targets the secret keys that protect your accounts. Rather than breaking encryption, attackers convince you to type passwords into lookalike web pages, read out one-time passcodes, or install screen-sharing apps that reveal every tap.",
    example:
      "\"I have sent a 6-digit cancellation code to confirm your card block. Please read it aloud right now and open AnyDesk so our desk can finish stopping the debit.\"",
    howScammersUseIt:
      "Spoofed login screens mirror genuine banking portals, while voice callers invent benign excuses for OTPs ('refund confirmation', 'SIM upgrade', 'address verification'). Remote-access tools give attackers live control over banking sessions.",
    warningSigns: [
      "Any caller, SMS, or chat asking for an OTP, UPI PIN, CVV, or account password.",
      "Links leading to login forms on misspelled, hyphenated, or unencrypted HTTP domains.",
      "Requests to install remote-access tools (such as AnyDesk or TeamViewer) for routine support.",
      "Unexpected MFA approval prompts you did not personally trigger.",
    ],
    protectionTips: [
      "Never read aloud or forward OTPs, PINs, CVVs, or passwords—even to someone claiming to help.",
      "Read the root domain right-to-left before entering login details on any webpage.",
      "Use unique passwords per account plus authenticator-app MFA or passkeys.",
      "Uninstall remote-support apps immediately if an unknown caller asked you to install them.",
    ],
  },
  {
    id: "social-engineering",
    order: 7,
    name: "Social Engineering",
    shortLabel: "Social Engineering",
    tagline: "Building believable context, rapport, or isolation to steer human decisions.",
    tone: "sage",
    meaning:
      "Social engineering is the overarching playbook of human manipulation. Instead of attacking software bugs, scammers research clues from social media, data leaks, or casual replies to craft convincing stories, build emotional rapport, and isolate targets from sceptical voices.",
    example:
      "\"Hi! I saw you graduated from the same college last year and our HR team shortlisted your profile. By the way, keep this confidential until the manager confirms your slot.\"",
    howScammersUseIt:
      "By dropping a real name, partial account number, recent courier city, or shared interest, the attacker feels familiar and trustworthy. They may also enforce secrecy rules ('do not tell your spouse or colleagues') so nobody interrupts the illusion.",
    warningSigns: [
      "Unexpected strangers displaying small personal details to appear credible.",
      "Sudden emotional bonding, flattery, or overly helpful behaviour before asking for a favour.",
      "Instructions to keep conversations secret from family, managers, or IT desks.",
      "Requests to bend normal rules ('skip the portal, send it straight to this personal account').",
    ],
    protectionTips: [
      "Remember that knowing your name, city, or phone number does not prove legitimacy.",
      "Verify unexpected requests from friends, bosses, or recruiters via a separate trusted channel.",
      "Treat any secrecy requirement from an unsolicited contact as a decisive red flag.",
      "Limit sensitive personal details shared publicly on social profiles.",
    ],
  },
];

export const DECODE_SCAM_CASES: DecodeScamCase[] = [
  {
    id: "case-kyc-sms",
    title: "Bank KYC Suspension Text",
    channel: "SMS Alert",
    senderPreview: "VK-BNKSMS (unverified header)",
    difficulty: "beginner",
    message:
      "URGENT: Dear customer, your SBI bank account will be BLOCKED within 2 hours due to pending KYC update. Submit your PAN, password, and OTP immediately at http://sbi-kyc.verify-info.xyz/login to avoid permanent freeze.",
    cues: [
      {
        tacticId: "urgency-panic",
        phrase: "URGENT ... within 2 hours ... immediately",
        explanation: "Creates a tight countdown to stop you from opening your official banking app first.",
      },
      {
        tacticId: "fear-intimidation",
        phrase: "BLOCKED ... avoid permanent freeze",
        explanation: "Threatens loss of access to your own funds to trigger anxious compliance.",
      },
      {
        tacticId: "authority-impersonation",
        phrase: "Dear customer, your SBI bank account",
        explanation: "Uses a major bank's name while actually routing through an unrelated .xyz domain.",
      },
      {
        tacticId: "credential-theft",
        phrase: "Submit your PAN, password, and OTP",
        explanation: "Directly harvests sensitive secrets that real banks never request over SMS links.",
      },
    ],
    summaryNote:
      "Classic phishing SMS blending artificial panic, brand spoofing, and direct credential harvesting.",
  },
  {
    id: "case-digital-arrest",
    title: "Parcel Warrant Video Message",
    channel: "Messaging App",
    senderPreview: "+91 98XXX XXXXX (Unknown number)",
    difficulty: "intermediate",
    message:
      "This is Inspector Sharma, Crime Branch Cyber Cell. A parcel in your name was seized with banned items. Stay on this call and do NOT inform family members, or officers will arrest you tonight. Transfer ₹45,000 into the RBI verification account now for immediate clearance—fully refundable after checking.",
    cues: [
      {
        tacticId: "authority-impersonation",
        phrase: "Inspector Sharma, Crime Branch Cyber Cell ... RBI verification account",
        explanation: "Borrows the names of police and the central bank to appear indisputable.",
      },
      {
        tacticId: "fear-intimidation",
        phrase: "seized with banned items ... officers will arrest you tonight",
        explanation: "Uses criminal accusation and arrest threats to paralyse rational thinking.",
      },
      {
        tacticId: "financial-pressure",
        phrase: "Transfer ₹45,000 ... fully refundable after checking",
        explanation: "Disguises an outright extortion transfer as a temporary refundable verification deposit.",
      },
      {
        tacticId: "social-engineering",
        phrase: "do NOT inform family members",
        explanation: "Isolates you from friends or relatives who would immediately spot the scam.",
      },
    ],
    summaryNote:
      "Digital arrest scams stack isolation, impersonated authority, fear, and fake verification deposits.",
  },
  {
    id: "case-job-reward",
    title: "High-Pay Task & Bonus Offer",
    channel: "Chat Group DM",
    senderPreview: "HR Desk · Priya (unverified)",
    difficulty: "intermediate",
    message:
      "Hi! Our team loved your profile and shortlisted you for a work-from-home rating role paying ₹5,000/day with a ₹1,200 joining bonus right now! Only 3 slots left before 6 PM—pay a refundable ₹999 registration fee to unlock your VIP payout wallet.",
    cues: [
      {
        tacticId: "greed-rewards",
        phrase: "₹5,000/day with a ₹1,200 joining bonus",
        explanation: "Unrealistic earnings and instant bonuses hook excitement and lower caution.",
      },
      {
        tacticId: "urgency-panic",
        phrase: "Only 3 slots left before 6 PM",
        explanation: "False scarcity pressures you to agree before researching the company.",
      },
      {
        tacticId: "financial-pressure",
        phrase: "pay a refundable ₹999 registration fee",
        explanation: "Legitimate employers never ask candidates to pay fees to unlock salary payouts.",
      },
      {
        tacticId: "social-engineering",
        phrase: "Our team loved your profile and shortlisted you",
        explanation: "Flattery and vague personalisation build quick warmth and fake credibility.",
      },
    ],
    summaryNote:
      "Task-job scams combine flattery, unrealistic earnings, scarcity timers, and escalating upfront fees.",
  },
  {
    id: "case-refund-remote",
    title: "Friendly Refund Support Call",
    channel: "Voice / Chat Follow-up",
    senderPreview: "Support Agent (personal mobile)",
    difficulty: "advanced",
    message:
      "Hello Rohan, calling regarding the double charge on your order yesterday from the Mumbai warehouse. I've initiated your ₹2,400 cashback refund—just keep this between us since it's a priority override, install AnyDesk for 2 minutes, and enter your UPI PIN when the green box appears to receive it.",
    cues: [
      {
        tacticId: "social-engineering",
        phrase: "Hello Rohan ... Mumbai warehouse ... keep this between us",
        explanation: "Uses realistic personal details and a 'helpful insider' secrecy angle to gain trust.",
      },
      {
        tacticId: "greed-rewards",
        phrase: "initiated your ₹2,400 cashback refund",
        explanation: "Promises unexpected money back so the target stays cooperative.",
      },
      {
        tacticId: "credential-theft",
        phrase: "install AnyDesk for 2 minutes",
        explanation: "Attempts to take remote control of your phone to view passwords and incoming OTPs.",
      },
      {
        tacticId: "financial-pressure",
        phrase: "enter your UPI PIN ... to receive it",
        explanation: "Flips the purpose of a UPI PIN—entering it always authorises an outgoing debit.",
      },
    ],
    summaryNote:
      "Subtle social engineering pairs partial personal context with remote-access takeover and a fake refund PIN prompt.",
  },
];

// Pattern frequency computed transparently from CyberShield's sample decode cases.
export const TACTIC_SAMPLE_FREQUENCY = SCAM_DNA_TECHNIQUES.map((tech) => ({
  id: tech.id,
  label: tech.shortLabel,
  count: DECODE_SCAM_CASES.filter((c) => c.cues.some((cue) => cue.tacticId === tech.id)).length,
}));
