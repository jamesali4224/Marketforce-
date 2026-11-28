import React from 'react';
import { Check, Plus, Store } from 'lucide-react';
import {
  INSPECTION_CRITERIA,
  VENUE_OPTIONS,
  VenueKey,
} from '../data/marketForceData';

interface FinancialImpactSectionProps {
  selectedVenues: VenueKey[];
  onToggleVenue: (venue: VenueKey) => void;
  onJumpToRegister: () => void;
}

export function FinancialImpactSection({
  selectedVenues,
  onToggleVenue,
  onJumpToRegister,
}: FinancialImpactSectionProps) {
  return (
    <section
      id="checklist"
      className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E4E2DA]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Cols: 6 Common Things Secret Shoppers Look For */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#C85008] mb-2">
              02. What Secret Shoppers Evaluate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2127] text-balance">
              Testing the service skills and details that shape every customer visit.
            </h2>
            <p className="mt-3 text-base text-[#4A525B] leading-relaxed">
              Secret shoppers are often given assignments to simply test the service
              skills of employees. After the visit, you submit your objective opinions
              so the business can pinpoint areas of service that need improvement.
            </p>

            <div className="mt-8 divide-y divide-[#E4E2DA] border-t border-b border-[#E4E2DA]">
              {INSPECTION_CRITERIA.map((item) => (
                <article
                  key={item.id}
                  className="py-5 flex items-start gap-4 sm:gap-5"
                >
                  <span className="font-mono text-sm font-bold text-[#00768E] tabular-nums pt-0.5 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#1C2127] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A525B] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Interactive Common Venues Selector */}
          <aside className="lg:col-span-5 bg-white border border-[#E4E2DA] rounded-xl p-6 sm:p-7 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <Store className="w-5 h-5 text-[#C85008] shrink-0" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#1C2127]">
                  Common Mystery Shop Venues
                </h3>
              </div>
              <span className="font-mono text-xs text-[#5A626A] tabular-nums">
                {selectedVenues.length} selected
              </span>
            </div>

            <p className="text-sm text-[#4A525B] leading-relaxed mb-5">
              Virtually any context where there is a customer and business interaction is
              open to mystery shopping. Select the venues you would like to evaluate:
            </p>

            <div className="space-y-2.5">
              {VENUE_OPTIONS.map((venue) => {
                const isSelected = selectedVenues.includes(venue.id);
                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => onToggleVenue(venue.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors duration-150 flex items-start justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF9F6] border-[#C85008]'
                        : 'bg-white border-[#E4E2DA] hover:border-[#BDB9AE]'
                    }`}
                  >
                    <div>
                      <p className="font-display text-sm font-semibold text-[#1C2127]">
                        {venue.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5A626A] leading-snug">
                        {venue.sampleFocus}
                      </p>
                    </div>
                    <span
                      className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded shrink-0 ${
                        isSelected
                          ? 'bg-[#C85008] text-white'
                          : 'bg-[#F3F2EE] text-[#4A525B]'
                      }`}
                    >
                      {isSelected ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onJumpToRegister}
              className="mt-6 w-full py-3 px-4 text-sm font-semibold text-white bg-[#1C2127] rounded-md hover:bg-[#33373A] transition-colors cursor-pointer"
            >
              Continue With Selected Venues
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
