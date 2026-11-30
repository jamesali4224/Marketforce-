/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrandStandardsSection } from './components/BrandStandardsSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FinancialImpactSection } from './components/FinancialImpactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { Navbar } from './components/Navbar';
import { SolutionsSection } from './components/SolutionsSection';
import { VenueKey } from './data/marketForceData';

export default function App() {
  const [selectedVenues, setSelectedVenues] = useState<VenueKey[]>([
    'retail',
    'banks',
  ]);

  const scrollToRegister = (venueToInclude?: VenueKey) => {
    if (venueToInclude) {
      setSelectedVenues((prev) =>
        prev.includes(venueToInclude) ? prev : [...prev, venueToInclude]
      );
    }
    const target = document.getElementById('register');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleVenue = (venue: VenueKey) => {
    setSelectedVenues((prev) =>
      prev.includes(venue) ? prev.filter((item) => item !== venue) : [...prev, venue]
    );
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C2127]">
        <Navbar onRegisterClick={() => scrollToRegister()} />

        <main className="flex-1">
          <HeroSection onRegisterClick={(venue) => scrollToRegister(venue)} />

          <BrandStandardsSection onRegisterClick={() => scrollToRegister()} />

          <FinancialImpactSection
            selectedVenues={selectedVenues}
            onToggleVenue={handleToggleVenue}
            onJumpToRegister={() => scrollToRegister()}
          />

          <SolutionsSection onRegisterClick={() => scrollToRegister()} />

          <LeadCaptureSection
            selectedVenues={selectedVenues}
            onToggleVenue={handleToggleVenue}
          />
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}
