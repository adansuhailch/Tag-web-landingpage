import React, { useState } from 'react';
import { CurriculumSection } from './components/CurriculumSection';
import { ExploreSandboxSection } from './components/ExploreSandboxSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TechnologiesSection } from './components/TechnologiesSection';
import { WhyTagWebSection } from './components/WhyTagWebSection';
import type { TechId } from './data/tagWebData';

export const App: React.FC = () => {
  const [requestedTech, setRequestedTech] = useState<TechId | null>(null);

  const handleTryInSandbox = (techId: TechId) => {
    setRequestedTech(techId);
    const target = document.getElementById('sandbox');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[100] focus:bg-[#0A0A0A] focus:text-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <TechnologiesSection onTryInSandbox={handleTryInSandbox} />
        <WhyTagWebSection />
        <ExploreSandboxSection requestedTech={requestedTech} />
        <CurriculumSection />
      </main>

      <FinalCtaFooter />
    </div>
  );
};

export default App;
