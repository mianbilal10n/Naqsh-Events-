interface NaqshLogoProps {
  /** 'dark' for light ivory backgrounds; 'light' for deep espresso backgrounds */
  tone?: 'dark' | 'light';
  /** 'header' keeps the lockup compact on a single horizontal band; 'full' shows full stacked wordmark + EVENTS + BY AHMAD */
  variant?: 'header' | 'full';
  className?: string;
}

export function NaqshLogo({
  tone = 'dark',
  variant = 'full',
  className = '',
}: NaqshLogoProps) {
  const goldPrimary = tone === 'light' ? '#D9BD83' : '#A77B36';
  const goldHighlight = '#C9A45C';
  const textPrimary = tone === 'light' ? 'text-[#FFFDF8]' : 'text-[#30251C]';
  const textAccent = tone === 'light' ? 'text-[#D9BD83]' : 'text-[#A77B36]';

  if (variant === 'header') {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
        <svg
          width="38"
          height="38"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="32" cy="32" r="30" stroke={goldHighlight} strokeWidth="1.5" />
          <circle
            cx="32"
            cy="32"
            r="25.5"
            stroke={goldPrimary}
            strokeWidth="0.9"
            strokeDasharray="2 2.5"
          />
          <path
            d="M32 7L34.2 12.2L32 14L29.8 12.2L32 7ZM32 57L34.2 51.8L32 50L29.8 51.8L32 57ZM7 32L12.2 29.8L14 32L12.2 34.2L7 32ZM57 32L51.8 29.8L50 32L51.8 34.2L57 32Z"
            fill={goldHighlight}
          />
          <path
            d="M22.5 43V21.5L41.5 42.5V21"
            stroke={goldPrimary}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="16" stroke={goldHighlight} strokeWidth="0.6" opacity="0.45" />
        </svg>
        <span className="inline-flex flex-col leading-none">
          <span
            className={`font-display text-xl sm:text-[22px] font-semibold tracking-[0.22em] ${textPrimary}`}
          >
            NAQSH
          </span>
          <span className={`font-sans-body text-[9px] font-medium tracking-[0.34em] mt-0.5 ${textAccent}`}>
            EVENTS
          </span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
      <svg
        width="68"
        height="68"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mb-3"
      >
        <circle cx="40" cy="40" r="37.5" stroke={goldHighlight} strokeWidth="1.4" />
        <circle
          cx="40"
          cy="40"
          r="32.5"
          stroke={goldPrimary}
          strokeWidth="0.9"
          strokeDasharray="2.2 2.8"
        />
        <circle cx="40" cy="40" r="27" stroke={goldHighlight} strokeWidth="0.6" opacity="0.6" />
        {/* Four ornamental Mughal-inspired cardinal florets */}
        <path
          d="M40 4.5L42.5 10.8L40 13.5L37.5 10.8L40 4.5ZM40 75.5L42.5 69.2L40 66.5L37.5 69.2L40 75.5ZM4.5 40L10.8 37.5L13.5 40L10.8 42.5L4.5 40ZM75.5 40L69.2 37.5L66.5 40L69.2 42.5L75.5 40Z"
          fill={goldHighlight}
        />
        {/* Intertwined N Monogram */}
        <path
          d="M28 53V27L52 53V27"
          stroke={goldPrimary}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 27H30M50 53H56M24 53H30M50 27H56"
          stroke={goldHighlight}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-display text-3xl sm:text-4xl font-semibold tracking-[0.26em] leading-none ${textPrimary}`}
      >
        NAQSH
      </span>
      <span
        className={`font-sans-body text-[11px] font-medium tracking-[0.46em] mt-2 ${textAccent}`}
      >
        EVENTS
      </span>
      <div className="flex items-center gap-2.5 mt-2">
        <span className="w-6 h-px bg-[#C9A45C]/60" aria-hidden="true" />
        <span className={`font-editorial italic text-xs tracking-[0.18em] ${textAccent}`}>
          BY AHMAD
        </span>
        <span className="w-6 h-px bg-[#C9A45C]/60" aria-hidden="true" />
      </div>
    </div>
  );
}
