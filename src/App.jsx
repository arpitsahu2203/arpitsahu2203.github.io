import { MotionConfig } from "motion/react";
import { BlueprintCursor } from "./components/BlueprintCursor";
import { Navbar } from "./components/Navbar";
import { BlueprintHero } from "./components/BlueprintHero";
import { ProjectInspectorSection } from "./components/ProjectInspectorSection";
import { SkillsSection } from "./components/SkillsSection";
import { TrackRecordSection } from "./components/TrackRecordSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { useTheme } from "./hooks/useTheme";

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="blueprint-ambient-bg min-h-screen text-[var(--text-primary)]">
        <BlueprintCursor />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <BlueprintHero />
          <ProjectInspectorSection />
          <SkillsSection />
          <TrackRecordSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
