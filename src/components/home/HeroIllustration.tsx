export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] select-none" aria-hidden="true">
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-[0_12px_36px_rgba(27,36,32,0.06)]">
        <div className="flex items-center justify-between border-b border-line pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sage" />
            <span className="text-xs font-semibold text-ink">Safety Posture Overview</span>
          </div>
          <span className="rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-sage">
            EDUCATIONAL
          </span>
        </div>

        <svg
          viewBox="0 0 320 190"
          className="w-full h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="8" y="8" width="304" height="174" rx="12" fill="#F6F7F5" stroke="#DBE1DC" />

          <circle cx="160" cy="95" r="72" stroke="#DBE1DC" strokeDasharray="4 4" />
          <circle cx="160" cy="95" r="52" stroke="#C3CEC6" />

          <path
            d="M160 44L199 59.5V93.5C199 119.5 182.2 140.4 160 148.5C137.8 140.4 121 119.5 121 93.5V59.5L160 44Z"
            fill="#E6EFEA"
            stroke="#3B6956"
            strokeWidth="2.5"
          />
          <path
            d="M160 56L187 67V92.5C187 112 175.4 127.8 160 134.8C144.6 127.8 133 112 133 92.5V67L160 56Z"
            fill="#3B6956"
          />
          <path
            d="M148 94.5L156.5 103L173 84.5"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <rect x="26" y="34" width="72" height="32" rx="8" fill="#FFFFFF" stroke="#DBE1DC" />
          <circle cx="40" cy="50" r="6" fill="#E3EFF0" />
          <circle cx="40" cy="50" r="2.5" fill="#2B6D72" />
          <rect x="52" y="45" width="34" height="4" rx="2" fill="#1B2420" />
          <rect x="52" y="53" width="22" height="3" rx="1.5" fill="#9AA6A0" />

          <rect x="222" y="122" width="72" height="32" rx="8" fill="#FFFFFF" stroke="#DBE1DC" />
          <circle cx="236" cy="138" r="6" fill="#E6EFEA" />
          <circle cx="236" cy="138" r="2.5" fill="#3B6956" />
          <rect x="248" y="133" width="34" height="4" rx="2" fill="#1B2420" />
          <rect x="248" y="141" width="26" height="3" rx="1.5" fill="#9AA6A0" />

          <path d="M98 50H121" stroke="#2B6D72" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M199 138H222" stroke="#3B6956" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-canvas border border-line px-2.5 py-2 text-center">
            <p className="text-[10px] font-medium text-ink-muted">URL Check</p>
            <p className="mt-0.5 text-xs font-semibold text-teal">Heuristics</p>
          </div>
          <div className="rounded-lg bg-canvas border border-line px-2.5 py-2 text-center">
            <p className="text-[10px] font-medium text-ink-muted">Scam Drill</p>
            <p className="mt-0.5 text-xs font-semibold text-ink">Interactive</p>
          </div>
          <div className="rounded-lg bg-canvas border border-line px-2.5 py-2 text-center">
            <p className="text-[10px] font-medium text-ink-muted">Helpline</p>
            <p className="mt-0.5 font-mono text-xs font-bold text-risk-high">1930</p>
          </div>
        </div>
      </div>
    </div>
  );
}
