import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ProgressProvider } from "@/lib/progressContext";
import { AppShell } from "@/components/layout/AppShell";
import { HomePage } from "@/pages/HomePage";
import { PhishingScannerPage } from "@/pages/PhishingScannerPage";
import { ScamDnaPage } from "@/pages/ScamDnaPage";
import { DigitalArrestPage } from "@/pages/DigitalArrestPage";
import { AppSafetyPage } from "@/pages/AppSafetyPage";
import { CyberAcademyPage } from "@/pages/CyberAcademyPage";
import { EmergencyHelpPage } from "@/pages/EmergencyHelpPage";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/phishing-scanner" element={<PhishingScannerPage />} />
              <Route path="/scam-dna" element={<ScamDnaPage />} />
              <Route path="/digital-arrest" element={<DigitalArrestPage />} />
              <Route path="/app-safety" element={<AppSafetyPage />} />
              <Route path="/cyber-academy" element={<CyberAcademyPage />} />
              <Route path="/emergency-help" element={<EmergencyHelpPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppShell>
        </BrowserRouter>
      </ProgressProvider>
    </MotionConfig>
  );
}

export default App;
