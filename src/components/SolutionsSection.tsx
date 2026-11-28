import React from 'react';
import { Check, Plus } from 'lucide-react';
import { SOLUTIONS_LIST } from '../data/marketForceData';
import { SolutionEmblem } from './BrandMark';

interface SolutionsSectionProps {
  selectedSolutions: string[];
  onToggleSolution: (id: string) => void;
  onJumpToForm: () => void;
}

export function SolutionsSection({
  selectedSolutions,
  onToggleSolution,
  onJumpToForm,
}: SolutionsSectionProps) {
  return (
    <section id="solutions" className="py-16 lg:py-24 bg-white border-b border-[#E4E2DA]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C85008] mb-2">
              03. Integrated Solutions Suite
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C2127] text-balance">
              Protect your brand’s reputation. Delight customers. Make more money.
            </h2>
            <p className="mt-3 text-base text-[#4A525B] leading-relaxed">
              Combine mystery shopping with predictive analytics, financial metrics, and
              third-party vendor data. Select the capabilities you want included in your
              custom program assessment.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono text-xs text-[#5A626A] tabular-nums">
              {selectedSolutions.length} of {SOLUTIONS_LIST.length} selected
            </span>
            <button
              type="button"
              onClick={onJumpToForm}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1C2127] rounded-md hover:bg-[#33373A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Review Scope Below
            </button>
          </div>
        </div>

        {/* Asymmetric 3-column bento grid: Analytics & Insights spans 2 cols as marquee capability */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS_LIST.map((solution) => {
            const isSelected = selectedSolutions.includes(solution.id);
            const isWide = solution.id === 'analytics';

            return (
              <article
                key={solution.id}
                className={`rounded-xl border p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                } ${
                  isSelected
                    ? 'bg-[#FAF9F6] border-[#C85008]'
                    : 'bg-white border-[#E4E2DA] hover:border-[#BDB9AE]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <SolutionEmblem id={solution.id} />
                      <span className="font-mono text-xs font-semibold text-[#5A626A] tabular-nums">
                        {solution.number}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSolution(solution.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#C85008] text-white'
                          : 'bg-[#F3F2EE] text-[#1C2127] hover:bg-[#E7E5DD]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Included</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Include</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#1C2127]">
                    {solution.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#4A525B] leading-relaxed max-w-[62ch]">
                    {solution.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E4E2DA] flex items-center justify-between gap-2 text-xs text-[#5A626A]">
                  <span>Deliverable</span>
                  <span className="font-semibold text-[#1C2127]">
                    {solution.deliverable}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
