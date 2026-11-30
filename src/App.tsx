import { useRef, useState } from 'react';
import { BiographySection } from './components/BiographySection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProfilesContactSection } from './components/ProfilesContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const contactNameRef = useRef<HTMLInputElement | null>(null);

  const handleContactClick = () => {
    const section = document.getElementById('profiles');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        contactNameRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900">
      <Navbar onContactClick={handleContactClick} />

      <main>
        <Hero />
        <BiographySection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <ProfilesContactSection nameInputRef={contactNameRef} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
