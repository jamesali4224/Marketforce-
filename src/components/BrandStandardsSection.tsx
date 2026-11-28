import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import {
  BRAND_STANDARDS,
  INDUSTRY_FILTERS,
  IndustryKey,
} from '../data/marketForceData';

interface BrandStandardsSectionProps {
  selectedIndustry: IndustryKey;
  onSelectIndustry: (industry: IndustryKey) => void;
  onStartScope: () => void;
}

export function BrandStandardsSection({
  selectedIndustry,
  onSelectIndustry,
  onStartScope,
}: BrandStandardsSectionProps) {
  const filteredStandards =
    selectedIndustry === 'all'
      ? BRAND_STANDARDS
      : BRAND_STANDARDS.filter((item) => item.industries.includes(selectedIndustry));

  return (
    <section id="standards" className="py-16 lg:py-24 bg-white border-b border-[#E4E2DA]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Industry Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E4E2DA]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C85008] mb-2">
              01. Measure &amp; Monitor Your Brand Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2127] text-balance">
              Every customer touchpoint audited against your exact compliance rules.
            </h2>
            <p className="mt-3 text-base text-[#4A525B] leading-relaxed">
              Managers, front-line employees, and franchisees must stay aligned on your
              brand promise. Filter our 13 core evaluation dimensions by sector to preview
              what our custom-designed questionnaires measure.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter brand standards by industry"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F2EE] border border-[#E4E2DA] rounded-lg self-start lg:self-auto"
          >
            {INDUSTRY_FILTERS.map((filter) => {
              const active = selectedIndustry === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => onSelectIndustry(filter.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1C2127] text-white'
                      : 'text-[#4A525B] hover:text-[#1C2127]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Col Layout: 8-col Standards Matrix + 4-col Data Integrity Anchor */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 13 Brand Standards Grid */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-[#5A626A] tabular-nums">
                Showing {filteredStandards.length} of {BRAND_STANDARDS.length} evaluation criteria
              </span>
              {selectedIndustry !== 'all' && (
                <button
                  type="button"
                  onClick={() => onSelectIndustry('all')}
                  className="text-xs font-semibold text-[#C85008] hover:underline cursor-pointer"
                >
                  Show all criteria
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 divide-y md:divide-y-0 divide-[#E4E2DA]">
              {filteredStandards.map((item, idx) => (
                <article
                  key={item.id}
                  className="pt-4 md:pt-0 md:pb-5 md:border-b border-[#E4E2DA] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5A626A] mb-1.5">
                      <span className="font-mono font-semibold text-[#00768E] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.pillar}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#1C2127] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4A525B] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Column: Data Integrity You Can Trust */}
          <aside className="lg:col-span-4 bg-[#182026] text-white rounded-xl p-7 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#00768E]/25 border border-[#00768E]/50 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#5BC4D9]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight">
                Data Integrity You Can Trust
              </h3>
            </div>

            <p className="text-sm text-[#CFD5DC] leading-relaxed">
              Operational coaching fails if regional managers doubt the accuracy of
              field reports. Every Market Force evaluation passes a two-stage
              verification firewall before reaching your dashboard.
            </p>

            <div className="mt-6 pt-6 border-t border-white/10 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-4 h-4 text-[#F28B44] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-display text-sm font-semibold text-white">
                    Rigorous Shopper Qualification
                  </h4>
                  <p className="mt-1 text-xs text-[#B6BEC7] leading-relaxed">
                    All Market Force mystery shoppers complete background checks,
                    attention-to-detail assessments, and industry association
                    conflict screening.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-4 h-4 text-[#F28B44] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="font-display text-sm font-semibold text-white">
                    100% Assignment Audit Guarantee
                  </h4>
                  <p className="mt-1 text-xs text-[#B6BEC7] leading-relaxed">
                    We audit 100 percent of our mystery shopping assignment results—verifying
                    receipts, timestamps, and narrative consistency before publication.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-white/10">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-xs text-[#B6BEC7]">Audit Coverage</span>
                <span className="font-mono text-xl font-semibold text-white tabular-nums">
                  100.0%
                </span>
              </div>
              <button
                type="button"
                onClick={onStartScope}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] transition-colors cursor-pointer whitespace-nowrap"
              >
                Scope Questionnaire For Your Brand
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
