import React from 'react';
import { MarketForceMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#FAF9F6] border-t border-[#E4E2DA] py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E4E2DA]">
          <div className="flex items-center gap-3">
            <MarketForceMark className="w-8 h-5 shrink-0" />
            <div>
              <p className="font-display text-base font-bold text-[#1C2127]">
                Market Force Information® &amp; BARE Evaluator Network
              </p>
              <p className="text-xs text-[#5A626A]">
                400,000+ certified mystery shoppers across North America.
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#4A525B]"
          >
            <a href="#how-it-works" className="hover:text-[#1C2127] transition-colors">
              How It Works
            </a>
            <a href="#checklist" className="hover:text-[#1C2127] transition-colors">
              What You Check
            </a>
            <a href="#benefits" className="hover:text-[#1C2127] transition-colors">
              BARE Benefits
            </a>
            <a href="#register" className="hover:text-[#1C2127] transition-colors">
              Register Today
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#5A626A]">
          <p>
            © Market Force Information, Inc. All other trademarks are the property of
            their respective holders.
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <span>877.329.9621</span>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:info@marketforcenetwork.com"
              className="hover:text-[#1C2127] transition-colors"
            >
              info@marketforcenetwork.com
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://marketforcenetwork.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C2127] transition-colors"
            >
              www.marketforcenetwork.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
