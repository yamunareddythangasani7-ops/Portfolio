import React, { useState } from 'react';
import { ButterflyCursorTrail } from './components/garden/ButterflyCursorTrail';
import { CursorGlow } from './components/garden/CursorGlow';
import { ScrollProgress } from './components/garden/ScrollProgress';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ContactModal } from './components/modals/ContactModal';
import { ResumeModal } from './components/modals/ResumeModal';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { Hero } from './components/sections/Hero';
import { JourneySection } from './components/sections/JourneySection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#090512] text-[#F6F2FF]">
      <ScrollProgress />
      <CursorGlow />
      <ButterflyCursorTrail />
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onOpenContact={() => setContactOpen(true)}
        />
        <AboutSection onOpenResume={() => setResumeOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <ContactSection
          onOpenContact={() => setContactOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
