import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MarketForceMark } from './BrandMark';

interface NavbarProps {
  onRegisterClick: () => void;
}

export function Navbar({ onRegisterClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E4E2DA]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#1C2127] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C85008]"
        >
          <MarketForceMark className="w-8 h-5 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight">
            Market Force Information
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A525B]"
        >
          <a
            href="#how-it-works"
            className="hover:text-[#1C2127] hover:underline underline-offset-4 decoration-[#C85008] transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#checklist"
            className="hover:text-[#1C2127] hover:underline underline-offset-4 decoration-[#C85008] transition-colors whitespace-nowrap shrink-0"
          >
            What You Check
          </a>
          <a
            href="#benefits"
            className="hover:text-[#1C2127] hover:underline underline-offset-4 decoration-[#C85008] transition-colors whitespace-nowrap shrink-0"
          >
            BARE Benefits
          </a>
          <a
            href="#register"
            className="hover:text-[#1C2127] hover:underline underline-offset-4 decoration-[#C85008] transition-colors whitespace-nowrap shrink-0"
          >
            Opportunities
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2127]"
          >
            Register Today
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E4E2DA] text-[#1C2127] hover:bg-[#F1EFE9] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E2DA] bg-[#FAF9F6] px-6 py-4 space-y-3">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <a
              href="#how-it-works"
              onClick={handleNavClick}
              className="py-2 text-base font-medium text-[#1C2127] hover:text-[#C85008]"
            >
              How It Works
            </a>
            <a
              href="#checklist"
              onClick={handleNavClick}
              className="py-2 text-base font-medium text-[#1C2127] hover:text-[#C85008]"
            >
              What You Check
            </a>
            <a
              href="#benefits"
              onClick={handleNavClick}
              className="py-2 text-base font-medium text-[#1C2127] hover:text-[#C85008]"
            >
              BARE Benefits
            </a>
            <a
              href="#register"
              onClick={handleNavClick}
              className="py-2 text-base font-medium text-[#1C2127] hover:text-[#C85008]"
            >
              Opportunities
            </a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRegisterClick();
            }}
            className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#C85008] rounded-md hover:bg-[#AE4406] transition-colors cursor-pointer"
          >
            Register Today
          </button>
        </div>
      )}
    </header>
  );
}
