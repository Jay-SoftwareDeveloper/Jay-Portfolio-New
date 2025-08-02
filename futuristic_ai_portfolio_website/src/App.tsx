import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ResumeSection } from "./components/ResumeSection";
import { ContactSection } from "./components/ContactSection";
import { EnhancedParticleBackground } from "./components/EnhancedParticleBackground";
import { MouseEffect } from "./components/MouseEffect";
import { InteractiveElements } from "./components/InteractiveElements";
import { Toaster } from "sonner";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const seedProjects = useMutation(api.portfolio.seedProjects);

  useEffect(() => {
    // Seed projects on app load
    seedProjects();

    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "resume", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [seedProjects]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 overflow-x-hidden">
      <EnhancedParticleBackground />
      <MouseEffect />
      <InteractiveElements />
      <Navigation activeSection={activeSection} />
      
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      
      <Toaster position="top-right" />
    </div>
  );
}
