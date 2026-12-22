import { Link } from "react-router-dom";
import { ExternalLink, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-14 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sage text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="text-sm font-bold text-ink tracking-tight">CyberShield</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
              An educational frontend awareness platform designed to help citizens recognise
              phishing attempts, digital arrest scams, and risky app permissions.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
              Platform
            </p>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li><Link to="/" className="hover:text-sage transition-colors">Home Dashboard</Link></li>
              <li><Link to="/phishing-scanner" className="hover:text-sage transition-colors">Phishing Scanner</Link></li>
              <li><Link to="/scam-dna" className="hover:text-sage transition-colors">Scam DNA</Link></li>
              <li><Link to="/digital-arrest" className="hover:text-sage transition-colors">Digital Arrest Guide</Link></li>
              <li><Link to="/app-safety" className="hover:text-sage transition-colors">App Safety Checker</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
              Learn &amp; Act
            </p>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li><Link to="/cyber-academy" className="hover:text-sage transition-colors">Cyber Academy</Link></li>
              <li><Link to="/emergency-help" className="hover:text-sage transition-colors">Emergency Help Centre</Link></li>
              <li><a href="tel:1930" className="hover:text-risk-high transition-colors font-mono text-xs">Dial 1930 (India)</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
              Official Resources
            </p>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-teal transition-colors"
                >
                  cybercrime.gov.in
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.cert-in.org.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-teal transition-colors"
                >
                  CERT-In
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://sancharsaathi.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-teal transition-colors"
                >
                  Sanchar Saathi
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Educational project demonstration. All analysis uses transparent frontend rules and
            sample datasets stored locally in your browser.
          </p>
          <p className="shrink-0">&copy; {new Date().getFullYear()} CyberShield Awareness</p>
        </div>
      </div>
    </footer>
  );
}
