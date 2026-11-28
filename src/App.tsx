/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrandStandardsSection } from './components/BrandStandardsSection';
import { FinancialImpactSection } from './components/FinancialImpactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { Navbar } from './components/Navbar';
import { SolutionsSection } from './components/SolutionsSection';
import { ChannelKey, IndustryKey } from './data/marketForceData';

export default function App() {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryKey>('all');
  const [preferredChannel, setPreferredChannel] = useState<ChannelKey>('onsite');
  const [selectedSolutions, setSelectedSolutions] = useState<string[]>([
    'channels',
    'analytics',
  ]);

  const scrollToAssessment = (channelOverride?: ChannelKey) => {
    if (channelOverride) {
      setPreferredChannel(channelOverride);
    }
    const target = document.getElementById('assess');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSolution = (id: string) => {
    setSelectedSolutions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C2127]">
      <Navbar onRequestAssessment={() => scrollToAssessment()} />

      <main className="flex-1">
        <HeroSection onScheduleCall={(channel) => scrollToAssessment(channel)} />

        <BrandStandardsSection
          selectedIndustry={selectedIndustry}
          onSelectIndustry={setSelectedIndustry}
          onStartScope={() => scrollToAssessment()}
        />

        <FinancialImpactSection />

        <SolutionsSection
          selectedSolutions={selectedSolutions}
          onToggleSolution={handleToggleSolution}
          onJumpToForm={() => scrollToAssessment()}
        />

        <LeadCaptureSection
          selectedSolutions={selectedSolutions}
          onToggleSolution={handleToggleSolution}
          preferredChannel={preferredChannel}
          onChangePreferredChannel={setPreferredChannel}
        />
      </main>

      <Footer />
    </div>
  );
}
