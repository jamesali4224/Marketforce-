import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EVALUATOR_BENEFITS } from '../data/marketForceData';

interface SolutionsSectionProps {
  onRegisterClick: () => void;
}

export function SolutionsSection({ onRegisterClick }: SolutionsSectionProps) {
  return (
    <section
      id="benefits"
      className="py-16 lg:py-24 bg-white border-b border-[#E4E2DA]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C85008] mb-2">
              03. Benefits of Being a Marketforce Evaluator
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2127] text-balance">
              Fair compensation, full schedule autonomy, and rewarding work.
            </h2>
            <p className="mt-3 text-base text-[#4A525B] leading-relaxed">
              Work on your own terms with transparent scheduling, secure financial
              controls, and an established industry reputation across leading brands.
            </p>
          </div>

          <button
            type="button"
            onClick={onRegisterClick}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>Register Interest Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 6 Marketforce Evaluator Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVALUATOR_BENEFITS.map((benefit) => (
            <article
              key={benefit.id}
              className="bg-[#FAF9F6] border border-[#E4E2DA] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 text-xs">
                  <span className="font-mono font-bold text-[#00768E] tabular-nums">
                    {benefit.number}
                  </span>
                  <span className="font-medium text-[#5A626A]">
                    {benefit.badgeLabel}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#1C2127]">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#4A525B] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
