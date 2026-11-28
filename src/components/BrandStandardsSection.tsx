import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/marketForceData';

interface BrandStandardsSectionProps {
  onRegisterClick: () => void;
}

export function BrandStandardsSection({ onRegisterClick }: BrandStandardsSectionProps) {
  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-24 bg-white border-b border-[#E4E2DA]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E4E2DA]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C85008] mb-2">
              01. How Mystery Shopping Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2127] text-balance">
              Four clear steps from certification to measurable customer impact.
            </h2>
            <p className="mt-3 text-base text-[#4A525B] leading-relaxed">
              Mystery shopping helps businesses gain valuable insights into their
              operations while giving independent evaluators a structured, rewarding way
              to help brands elevate their services.
            </p>
          </div>

          <button
            type="button"
            onClick={onRegisterClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1C2127] bg-[#F3F2EE] border border-[#E4E2DA] rounded-md hover:border-[#C85008] hover:text-[#C85008] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>Apply as an Evaluator</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4-Step Editorial Process Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <article
              key={step.step}
              className="bg-[#FAF9F6] border border-[#E4E2DA] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-sm font-bold text-[#C85008] tabular-nums">
                    Step {step.step}
                  </span>
                  <span className="text-xs font-medium text-[#00768E]">
                    {step.highlight}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#1C2127]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-[#4A525B] leading-relaxed">
                  {step.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E4E2DA] flex items-center gap-2 text-xs font-semibold text-[#1C2127]">
                <CheckCircle2 className="w-4 h-4 text-[#00768E] shrink-0" aria-hidden="true" />
                <span>Verified Market Force workflow</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
