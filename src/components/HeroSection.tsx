import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  HERO_KPI_STRIP,
  VENUE_OPTIONS,
  VenueKey,
} from '../data/marketForceData';
import { NorthAmericaEuropeMap } from './BrandMark';

interface HeroSectionProps {
  onRegisterClick: (venue?: VenueKey) => void;
}

const FEATURED_HERO_VENUES = VENUE_OPTIONS.slice(0, 4);

export function HeroSection({ onRegisterClick }: HeroSectionProps) {
  const [activeRegion, setActiveRegion] = useState<'na' | 'eu'>('na');
  const [activeVenueId, setActiveVenueId] = useState<VenueKey>('retail');

  const activeVenue =
    FEATURED_HERO_VENUES.find((v) => v.id === activeVenueId) ?? FEATURED_HERO_VENUES[0];

  return (
    <section id="top" className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Evaluator Recruitment Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A626A] mb-4">
                Market Force &amp; BARE Evaluator Network
                <span className="mx-2 text-[#C8C5BC]" aria-hidden="true">
                  ·
                </span>
                400,000+ Members Across North America
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#1C2127] text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Earn extra income evaluating everyday customer experiences.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#4A525B] leading-relaxed max-w-[60ch]">
                We recruit certified Market Force mystery shoppers from our network of
                400,000 members across North America. Visit retail stores, restaurants,
                movie theaters, banks, and more as a regular customer, share detailed
                observations, and enjoy flexible hours with fair pay.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4E2DA]">
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onRegisterClick(activeVenueId)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2127]"
                >
                  <span>Register Today for Opportunities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-3 text-xs text-[#5A626A]">
                Transparent scheduling
                <span className="mx-2 text-[#C8C5BC]" aria-hidden="true">
                  ·
                </span>
                Full control over dates, deadlines, payments &amp; workload
              </p>
            </div>
          </div>

          {/* Right Column: Network Map & Venue Assignment Preview */}
          <div className="lg:col-span-6 bg-[#F3F2EE] border border-[#E4E2DA] rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-display text-base font-semibold text-[#1C2127]">
                  North America Shopper Network &amp; Assignment Venues
                </h2>
                <span className="font-mono text-xs font-medium text-[#00768E] tabular-nums whitespace-nowrap shrink-0">
                  400,000+ Members
                </span>
              </div>

              <NorthAmericaEuropeMap
                activeRegion={activeRegion}
                onSelectRegion={setActiveRegion}
              />
            </div>

            {/* Interactive Venue Preview Tabs */}
            <div className="mt-6 pt-5 border-t border-[#E4E2DA]">
              <div
                role="tablist"
                aria-label="Popular mystery shopping venues"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-[#E7E5DD] rounded-lg"
              >
                {FEATURED_HERO_VENUES.map((venue) => {
                  const selected = venue.id === activeVenueId;
                  return (
                    <button
                      key={venue.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveVenueId(venue.id)}
                      className={`px-2.5 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap truncate cursor-pointer ${
                        selected
                          ? 'bg-white text-[#1C2127] shadow-xs'
                          : 'text-[#4A525B] hover:text-[#1C2127]'
                      }`}
                    >
                      {venue.label.replace(' & Fast Food Chains', '')}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-sm font-semibold text-[#1C2127]">
                    {activeVenue.label}
                  </h3>
                  <span className="font-mono text-[11px] text-[#C85008] font-medium whitespace-nowrap shrink-0">
                    {activeVenue.typicalDuration}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#4A525B] leading-relaxed">
                  {activeVenue.sampleFocus}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#1C2127]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#00768E]" aria-hidden="true" />
                    Undercover regular customer visit
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#00768E]" aria-hidden="true" />
                    Detailed online report submission
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Proof Strip */}
        <div className="mt-10 pt-8 border-t border-[#E4E2DA] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_KPI_STRIP.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-bold text-[#1C2127] tabular-nums tracking-tight">
                {item.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-[#1C2127]">
                {item.label}
              </span>
              <span className="mt-0.5 text-xs text-[#5A626A] leading-relaxed">
                {item.context}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
