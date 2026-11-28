import React, { useState } from 'react';
import { ArrowRight, FileText, Check } from 'lucide-react';
import {
  ChannelKey,
  EVALUATION_CHANNELS,
  HERO_KPI_STRIP,
  PDF_BRIEF_PATH,
} from '../data/marketForceData';
import { NorthAmericaEuropeMap } from './BrandMark';

interface HeroSectionProps {
  onScheduleCall: (preferredChannel?: ChannelKey) => void;
}

export function HeroSection({ onScheduleCall }: HeroSectionProps) {
  const [activeRegion, setActiveRegion] = useState<'na' | 'eu'>('na');
  const [activeChannelId, setActiveChannelId] = useState<ChannelKey>('onsite');

  const activeChannel =
    EVALUATION_CHANNELS.find((c) => c.id === activeChannelId) ?? EVALUATION_CHANNELS[0];

  return (
    <section id="top" className="border-b border-[#E4E2DA] bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* 2-Column Hero Split with items-stretch balance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition & Primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A626A] mb-4">
                Solution Point of View
                <span className="mx-2 text-[#C8C5BC]" aria-hidden="true">
                  ·
                </span>
                Retail, Restaurant, Grocery, Banking &amp; Hospitality
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#1C2127] text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                Measure how every location delivers on your brand promise.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#4A525B] leading-relaxed max-w-[60ch]">
                You have set the compliance standards that win customer trust and drive
                revenue, but you cannot stand inside every location at once. Market
                Force deploys over 400,000 independent evaluators across North America
                and Europe to give you an unbiased, 100% audited view of every
                customer interaction.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4E2DA]">
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onScheduleCall(activeChannelId)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2127]"
                >
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={PDF_BRIEF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-1 text-sm font-semibold text-[#1C2127] hover:text-[#C85008] underline underline-offset-4 decoration-[#C8C5BC] hover:decoration-[#C85008] transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4 text-[#00768E]" aria-hidden="true" />
                  <span>View Solution Brief PDF</span>
                </a>
              </div>

              <p className="mt-3 text-xs text-[#5A626A]">
                Direct advisory line: 877.329.9621
                <span className="mx-2 text-[#C8C5BC]" aria-hidden="true">
                  ·
                </span>
                Custom program scoping in 1 business day
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Coverage & Channel Evaluation Workbench */}
          <div
            id="channels"
            className="lg:col-span-6 bg-[#F3F2EE] border border-[#E4E2DA] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-display text-base font-semibold text-[#1C2127]">
                  Global Shopper Network &amp; Channel Scope
                </h2>
                <span className="font-mono text-xs font-medium text-[#00768E] tabular-nums whitespace-nowrap shrink-0">
                  100,000+ Audits / Mo
                </span>
              </div>

              <NorthAmericaEuropeMap
                activeRegion={activeRegion}
                onSelectRegion={setActiveRegion}
              />
            </div>

            {/* Interactive 4-Channel Switcher */}
            <div className="mt-6 pt-5 border-t border-[#E4E2DA]">
              <div
                role="tablist"
                aria-label="Evaluation channels"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-[#E7E5DD] rounded-lg"
              >
                {EVALUATION_CHANNELS.map((channel) => {
                  const selected = channel.id === activeChannelId;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveChannelId(channel.id)}
                      className={`px-2.5 py-2 text-xs font-semibold rounded-md transition-all duration-150 whitespace-nowrap truncate cursor-pointer ${
                        selected
                          ? 'bg-white text-[#1C2127] shadow-xs'
                          : 'text-[#4A525B] hover:text-[#1C2127]'
                      }`}
                    >
                      {channel.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-sm font-semibold text-[#1C2127]">
                    {activeChannel.headline}
                  </h3>
                  <span className="font-mono text-[11px] text-[#C85008] font-medium whitespace-nowrap shrink-0">
                    {activeChannel.turnaround}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#4A525B] leading-relaxed">
                  {activeChannel.description}
                </p>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeChannel.sampleChecks.map((check) => (
                    <li
                      key={check}
                      className="flex items-start gap-1.5 text-xs text-[#1C2127] leading-snug"
                    >
                      <Check
                        className="w-3.5 h-3.5 text-[#00768E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Proof Strip directly beneath the Hero Split */}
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
