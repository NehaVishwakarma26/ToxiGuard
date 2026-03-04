import { useState } from "react";
import { Header } from "./components/Header";
import { LandingPage } from "./components/LandingPage";
import { Dashboard } from "./components/Dashboard";
import { ExtensionPopup } from "./components/ExtensionPopup";
import App2 from "../src/Digital Wellbeing Analytics Dashboard/src/app/App";
import { DigitalDashboard } from "./components/DigitalDashboard";

export default function App() {
  const [currentView, setCurrentView] = useState<
    "landing" | "dashboard" | "extension" | "wellbeing"
  >("wellbeing");
  const [isDark, setIsDark] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        {currentView !== "wellbeing" && (
          <Header
            onNavigate={setCurrentView}
            currentView={currentView}
            isDark={isDark}
            onToggleDark={toggleDarkMode}
          />
        )}
        {currentView === "landing" && <LandingPage />}
        {currentView === "dashboard" && <Dashboard />}
        {currentView === "extension" && <ExtensionPopup />}
        {currentView === "wellbeing" && <DigitalDashboard />}
      </div>
    </div>
  );
}
