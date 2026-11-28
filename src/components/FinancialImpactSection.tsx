import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PROGRESSION_STAGES, PROOF_OUTCOMES } from '../data/marketForceData';

export function FinancialImpactSection() {
  const [activeStageIndex, setActiveStageIndex] = useState(3); // Default to Financial Results
  const activeStage = PROGRESSION_STAGES[activeStageIndex];

  return (
    <section id="impact" className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E4E2DA]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#C85008] mb-2">
            02. Grow Your Bottom Line
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2127] text-balance">
            From location-level coaching to predictable financial results.
          </h2>
          <p className="mt-3 text-base text-[#4A525B] leading-relaxed">
            Mystery shopping is not a compliance checklist—it is a revenue engine. Select
            each stage of the Market Force progression model to see how operational
            discipline compounds into same-store sales growth.
          </p>
        </div>

        {/* Interactive Progression Diagram + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#E4E2DA] rounded-xl p-6 sm:p-8 lg:p-10">
          {/* Left 7 Cols: Interactive SVG Diagram adapted directly from PDF Page 2 */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-semibold text-[#5A626A]">
                Interactive Impact Chain · Select a stage
              </span>
              <span className="font-mono text-xs text-[#00768E] tabular-nums">
                Stage {activeStage.step} / 04
              </span>
            </div>

            {/* Interactive SVG Growth Curve + Bar Chart */}
            <div className="w-full overflow-hidden">
              <svg
                viewBox="0 0 640 310"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Market Force progression from Traffic to Operational Excellence, Return and Refer, and Financial Results"
              >
                {/* Background Financial Growth Bars (lower right, inspired by PDF Page 2) */}
                <g opacity="0.22">
                  <rect x="245" y="215" width="38" height="65" fill="#9DA3A8" />
                  <rect x="298" y="198" width="38" height="82" fill="#9DA3A8" />
                  <rect x="351" y="182" width="38" height="98" fill="#9DA3A8" />
                  <rect x="404" y="158" width="38" height="122" fill="#9DA3A8" />
                  <rect x="457" y="132" width="38" height="148" fill="#9DA3A8" />
                  <rect x="510" y="102" width="38" height="178" fill="#9DA3A8" />
                </g>

                {/* Axis lines */}
                <line x1="230" y1="280" x2="575" y2="280" stroke="#D2CFC7" strokeWidth="1.5" />
                <line x1="230" y1="130" x2="230" y2="280" stroke="#D2CFC7" strokeWidth="1.5" />

                {/* Trendline polyline */}
                <path
                  d="M250 250 L318 228 L370 236 L425 196 L480 185 L540 135"
                  stroke="#5A626A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.45"
                />

                {/* Progression Connecting Arc */}
                <path
                  d="M84 235C118 170 210 100 415 88"
                  stroke="#E4E2DA"
                  strokeWidth="3"
                  strokeDasharray="5 5"
                />

                {/* Stage 1: Traffic */}
                <g
                  onClick={() => setActiveStageIndex(0)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Stage 1: Traffic"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStageIndex(0);
                    }
                  }}
                >
                  <circle
                    cx="90"
                    cy="226"
                    r={activeStageIndex === 0 ? 44 : 40}
                    fill="#668E39"
                    stroke={activeStageIndex === 0 ? '#1C2127' : '#FFFFFF'}
                    strokeWidth={activeStageIndex === 0 ? 3 : 2}
                    className="transition-all duration-150"
                  />
                  <text
                    x="90"
                    y="230"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    TRAFFIC
                  </text>
                </g>

                {/* Stage 2: Operational Excellence */}
                <g
                  onClick={() => setActiveStageIndex(1)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Stage 2: Operational Excellence"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStageIndex(1);
                    }
                  }}
                >
                  <circle
                    cx="195"
                    cy="152"
                    r={activeStageIndex === 1 ? 52 : 48}
                    fill="#00768E"
                    stroke={activeStageIndex === 1 ? '#1C2127' : '#FFFFFF'}
                    strokeWidth={activeStageIndex === 1 ? 3 : 2}
                    className="transition-all duration-150"
                  />
                  <text
                    x="195"
                    y="148"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    OPERATIONAL
                  </text>
                  <text
                    x="195"
                    y="163"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    EXCELLENCE
                  </text>
                </g>

                {/* Stage 3: Return & Refer */}
                <g
                  onClick={() => setActiveStageIndex(2)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Stage 3: Return and Refer"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStageIndex(2);
                    }
                  }}
                >
                  <circle
                    cx="326"
                    cy="94"
                    r={activeStageIndex === 2 ? 52 : 48}
                    fill="#E86A17"
                    stroke={activeStageIndex === 2 ? '#1C2127' : '#FFFFFF'}
                    strokeWidth={activeStageIndex === 2 ? 3 : 2}
                    className="transition-all duration-150"
                  />
                  <text
                    x="326"
                    y="90"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    RETURN
                  </text>
                  <text
                    x="326"
                    y="106"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    AND REFER
                  </text>
                </g>

                {/* Stage 4: Financial Results Arrow */}
                <g
                  onClick={() => setActiveStageIndex(3)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Stage 4: Financial Results"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStageIndex(3);
                    }
                  }}
                >
                  <path
                    d="M396 64H495V42L566 90L495 138V116H396V64Z"
                    fill="#33373A"
                    stroke={activeStageIndex === 3 ? '#E86A17' : '#FFFFFF'}
                    strokeWidth={activeStageIndex === 3 ? 3 : 2}
                    className="transition-all duration-150"
                  />
                  <text
                    x="462"
                    y="86"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    FINANCIAL
                  </text>
                  <text
                    x="462"
                    y="103"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    RESULTS
                  </text>
                  <text
                    x="525"
                    y="99"
                    textAnchor="middle"
                    fill="#F28B44"
                    fontSize="26"
                    fontWeight="800"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    $
                  </text>
                </g>
              </svg>
            </div>

            {/* Stage Selector Buttons (keyboard & mobile accessible) */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PROGRESSION_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageIndex(idx)}
                    className={`px-3 py-2 text-left rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C2127] text-white border-[#1C2127]'
                        : 'bg-[#FAF9F6] text-[#4A525B] border-[#E4E2DA] hover:text-[#1C2127]'
                    }`}
                  >
                    <span className="font-mono opacity-75 mr-1.5 tabular-nums">
                      {stage.step}
                    </span>
                    <span className="truncate">{stage.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Cols: Active Stage Deep Dive */}
          <div className="lg:col-span-5 bg-[#F3F2EE] border border-[#E4E2DA] rounded-lg p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-xs font-semibold text-[#5A626A] tabular-nums">
                  Stage {activeStage.step}
                </span>
                <span className="text-xs font-semibold text-[#00768E]">
                  {activeStage.metricLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#1C2127]">
                {activeStage.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#4A525B] leading-relaxed">
                {activeStage.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#E4E2DA] pt-5">
                {activeStage.drivers.map((driver) => (
                  <li
                    key={driver}
                    className="flex items-start gap-2.5 text-sm text-[#1C2127] leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-[#C85008] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E4E2DA] flex items-center justify-between text-xs text-[#5A626A]">
              <span>Predictive Analytics &amp; Financial Modeling</span>
              <a
                href="#assess"
                className="inline-flex items-center gap-1 font-semibold text-[#C85008] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Model your ROI</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Claim-to-Proof Adjacency: Concrete Quantified Client Impact */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROOF_OUTCOMES.map((outcome) => (
            <article
              key={outcome.metric}
              className="bg-white border border-[#E4E2DA] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-display text-3xl font-bold text-[#1C2127] tabular-nums tracking-tight">
                  {outcome.metric}
                </p>
                <h3 className="mt-1.5 font-display text-base font-semibold text-[#1C2127]">
                  {outcome.timeframe}
                </h3>
                <p className="mt-1 text-xs text-[#00768E] font-medium">
                  {outcome.context}
                </p>
                <p className="mt-3 text-sm text-[#4A525B] leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Attributable Testimonial */}
        <div className="mt-8 bg-[#F3F2EE] border border-[#E4E2DA] rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <blockquote className="text-base sm:text-lg text-[#1C2127] font-medium leading-relaxed max-w-3xl">
            “Before unifying our store audits with Market Force, regional managers
            debated anecdotal feedback. Within two quarters of audited mystery shop
            coaching, franchise compliance climbed past 94% and same-store add-on sales
            measurably outpaced regional benchmarks.”
          </blockquote>
          <div className="shrink-0 text-sm">
            <p className="font-display font-bold text-[#1C2127]">
              Claire Henderson
            </p>
            <p className="text-[#5A626A]">
              VP of Store Operations, Northgate Retail Group
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
