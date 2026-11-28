import React from 'react';

export function MarketForceMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer segmented arc inspired by Market Force Information mark */}
      <path
        d="M8 34A24 24 0 0 1 18.5 13.8"
        stroke="#00768E"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <path
        d="M21 12.2A24 24 0 0 1 35 10.2"
        stroke="#008698"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <path
        d="M37.8 10.8A24 24 0 0 1 51.5 20.4"
        stroke="#E86A17"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      <path
        d="M52.8 22.8A24 24 0 0 1 56 34"
        stroke="#668E39"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      {/* Inner segmented arc */}
      <path
        d="M17 34A15 15 0 0 1 26.5 20"
        stroke="#00768E"
        strokeWidth="5.5"
        strokeLinecap="butt"
      />
      <path
        d="M29 19.2A15 15 0 0 1 42.5 23.2"
        stroke="#E86A17"
        strokeWidth="5.5"
        strokeLinecap="butt"
      />
      <path
        d="M44 25.4A15 15 0 0 1 47 34"
        stroke="#4A4A48"
        strokeWidth="5.5"
        strokeLinecap="butt"
      />
    </svg>
  );
}

export function NorthAmericaEuropeMap({
  activeRegion,
  onSelectRegion,
}: {
  activeRegion: 'na' | 'eu';
  onSelectRegion: (region: 'na' | 'eu') => void;
}) {
  const naActive = activeRegion === 'na';
  const euActive = activeRegion === 'eu';

  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 540 245"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Market Force Mystery Shopper coverage map across North America and Europe"
      >
        {/* Subtle latitude/longitude grid lines */}
        <line x1="20" y1="60" x2="520" y2="60" stroke="#E4E2DA" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="20" y1="125" x2="520" y2="125" stroke="#E4E2DA" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="20" y1="190" x2="520" y2="190" stroke="#E4E2DA" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="270" y1="16" x2="270" y2="230" stroke="#E4E2DA" strokeWidth="1" />

        {/* Non-focus background landmasses (South America, Africa, Asia silhouettes) */}
        <path
          d="M158 148L182 146L205 162L214 185L194 218L178 232L168 214L162 182L152 162Z"
          fill="#DFDDD4"
        />
        <path
          d="M292 118L326 116L348 134L358 152L346 188L325 212L308 194L302 158L286 142Z"
          fill="#DFDDD4"
        />
        <path
          d="M368 42L435 34L492 52L508 82L478 112L442 128L408 136L375 118L356 88Z"
          fill="#DFDDD4"
        />
        <path
          d="M454 168L495 164L508 188L486 206L458 196Z"
          fill="#DFDDD4"
        />

        {/* Interactive North America Silhouette */}
        <g
          onClick={() => onSelectRegion('na')}
          className="cursor-pointer transition-opacity duration-200"
          role="button"
          tabIndex={0}
          aria-label="Inspect North America shopper network"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectRegion('na');
            }
          }}
        >
          <path
            d="M34 52L68 38L118 32L174 30L208 42L192 64L214 78L192 94L174 112L158 130L148 146L134 140L116 126L86 114L62 96L42 74Z"
            fill={naActive ? '#E86A17' : '#00768E'}
            className="transition-colors duration-200 hover:opacity-90"
          />
          {/* Greenland */}
          <path
            d="M214 18L244 16L252 36L230 48L212 36Z"
            fill={naActive ? '#F29A5E' : '#8BAAB3'}
            className="transition-colors duration-200"
          />
          {/* Hub markers */}
          <circle cx="105" cy="84" r="4" fill="#FFFFFF" />
          <circle cx="152" cy="86" r="4" fill="#FFFFFF" />
          <circle cx="176" cy="78" r="3.5" fill="#FFFFFF" />
          <circle cx="118" cy="112" r="3.5" fill="#FFFFFF" />
        </g>

        {/* Interactive Europe Silhouette */}
        <g
          onClick={() => onSelectRegion('eu')}
          className="cursor-pointer transition-opacity duration-200"
          role="button"
          tabIndex={0}
          aria-label="Inspect Europe shopper network"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectRegion('eu');
            }
          }}
        >
          {/* UK & Ireland */}
          <path
            d="M276 62L286 58L291 74L280 80L274 72Z"
            fill={euActive ? '#E86A17' : '#00768E'}
            className="transition-colors duration-200"
          />
          {/* Continental Europe & Nordics */}
          <path
            d="M294 52L322 32L356 32L364 56L354 88L334 106L314 108L294 98L288 82Z"
            fill={euActive ? '#E86A17' : '#00768E'}
            className="transition-colors duration-200 hover:opacity-90"
          />
          <circle cx="283" cy="70" r="3.5" fill="#FFFFFF" />
          <circle cx="316" cy="76" r="4" fill="#FFFFFF" />
          <circle cx="338" cy="68" r="3.5" fill="#FFFFFF" />
        </g>
      </svg>

      {/* Clean unboxed legend / region switcher */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E2DA] pt-3 text-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onSelectRegion('na')}
            className={`font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              naActive ? 'text-[#E86A17]' : 'text-[#5A626A] hover:text-[#1C2127]'
            }`}
          >
            North America · 310,000+ Shoppers
          </button>
          <span className="text-[#C8C5BC]" aria-hidden="true">
            /
          </span>
          <button
            type="button"
            onClick={() => onSelectRegion('eu')}
            className={`font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              euActive ? 'text-[#E86A17]' : 'text-[#5A626A] hover:text-[#1C2127]'
            }`}
          >
            Europe · 90,000+ Shoppers
          </button>
        </div>
        <span className="font-mono text-[11px] text-[#5A626A] tabular-nums">
          {naActive ? 'US · Canada · Mexico' : 'UK · DACH · Benelux · Nordics'}
        </span>
      </div>
    </div>
  );
}

export function SolutionEmblem({ id }: { id: string }) {
  switch (id) {
    case 'advisory':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <circle cx="18" cy="11" r="4.5" stroke="#1C2127" strokeWidth="1.75" />
          <path
            d="M9 28.5C9 23.5 13 20 18 20C23 20 27 23.5 27 28.5"
            stroke="#1C2127"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M18 20V28.5" stroke="#E86A17" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'technology':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path d="M6 25A12 12 0 0 1 17 13" stroke="#00768E" strokeWidth="3.2" />
          <path d="M19 13A12 12 0 0 1 30 25" stroke="#E86A17" strokeWidth="3.2" />
          <path d="M11 25A7 7 0 0 1 25 25" stroke="#1C2127" strokeWidth="2.5" />
        </svg>
      );
    case 'channels':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <rect x="6" y="13" width="7" height="7" rx="1.5" stroke="#1C2127" strokeWidth="1.75" />
          <rect x="23" y="7" width="7" height="7" rx="1.5" stroke="#00768E" strokeWidth="1.75" />
          <rect x="23" y="22" width="7" height="7" rx="1.5" stroke="#E86A17" strokeWidth="1.75" />
          <path d="M13 16.5L23 10.5M13 16.5L23 25.5" stroke="#1C2127" strokeWidth="1.5" />
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <rect x="6" y="7" width="24" height="22" rx="2" stroke="#1C2127" strokeWidth="1.75" />
          <circle cx="13" cy="21" r="2.2" fill="#00768E" />
          <circle cx="19" cy="15" r="2.8" fill="#E86A17" />
          <circle cx="24" cy="22" r="1.8" fill="#1C2127" />
          <circle cx="12" cy="13" r="1.4" fill="#668E39" />
        </svg>
      );
    case 'research':
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <circle cx="18" cy="18" r="11" stroke="#1C2127" strokeWidth="1.75" />
          <circle cx="18" cy="18" r="7" stroke="#00768E" strokeWidth="1.75" />
          <circle cx="18" cy="18" r="3" fill="#E86A17" />
        </svg>
      );
  }
}
