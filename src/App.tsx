import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { KairoChatbot } from './components/KairoChatbot';
import { UniversalCharIntro } from './components/UniversalCharIntro';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { EducationSection } from './sections/EducationSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { LeadershipSection } from './sections/LeadershipSection';
import { OptionalVerifiedSections } from './sections/OptionalVerifiedSections';
import { ContactSection } from './sections/ContactSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F0E8] text-[#59432F]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#075C4B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <LeadershipSection />
          <OptionalVerifiedSections />
          <ContactSection />
        </main>
        <Footer />
        <KairoChatbot />
        <UniversalCharIntro />
      </div>
    </MotionConfig>
  );
}
