import React from 'react';
import { PDF_BRIEF_PATH } from '../data/marketForceData';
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
                Market Force Information®
              </p>
              <p className="text-xs text-[#5A626A]">
                Protect your brand’s reputation. Delight customers. Make more money.
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#4A525B]"
          >
            <a href="#channels" className="hover:text-[#1C2127] transition-colors">
              Mystery Shopping
            </a>
            <a href="#standards" className="hover:text-[#1C2127] transition-colors">
              Brand Standards
            </a>
            <a href="#impact" className="hover:text-[#1C2127] transition-colors">
              ROI Impact
            </a>
            <a href="#solutions" className="hover:text-[#1C2127] transition-colors">
              Solutions
            </a>
            <a
              href={PDF_BRIEF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C85008] hover:underline"
            >
              Solution Brief PDF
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
            <span>more-info@marketforce.com</span>
            <span aria-hidden="true">·</span>
            <span>www.marketforce.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
