import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import AutomationLab from './components/AutomationLab';
import ContactSection from './components/ContactSection';
import Hero from './components/Hero';
import MarqueeDivider from './components/MarqueeDivider';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import SnapshotModal from './components/SnapshotModal';
import TimelineSection from './components/TimelineSection';
import { ThemeProvider } from './context/ThemeContext';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [snapshotProject, setSnapshotProject] = useState<ProjectItem | null>(null);

  const handleNavigateContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="min-h-screen flex flex-col bg-canvas text-text theme-surface-transition">
          <Navbar onNavigateContact={handleNavigateContact} />

          <main className="flex-1">
            <Hero />
            <MarqueeDivider />
            <AboutSection />
            <ProjectsSection
              onSelectProject={setSelectedProject}
              onOpenSnapshots={setSnapshotProject}
            />
            <TimelineSection />
            <SkillsSection />
            <AutomationLab />
          </main>

          <ContactSection />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />

          <SnapshotModal
            project={snapshotProject}
            onClose={() => setSnapshotProject(null)}
          />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
