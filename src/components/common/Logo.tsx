import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showText?: boolean;
  isDark?: boolean;
  variant?: 'full' | 'seal' | 'icon-only';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  isDark = false,
  variant = 'full'
}) => {
  const sizeMap = {
    xs: { seal: 'w-7 h-7', title: 'text-sm', sub: 'text-[8px]', gap: 'gap-2' },
    sm: { seal: 'w-9 h-9', title: 'text-base', sub: 'text-[9px]', gap: 'gap-2.5' },
    md: { seal: 'w-11 h-11', title: 'text-lg', sub: 'text-[10px]', gap: 'gap-3' },
    lg: { seal: 'w-16 h-16', title: 'text-xl', sub: 'text-xs', gap: 'gap-3.5' },
    xl: { seal: 'w-24 h-24', title: 'text-2xl', sub: 'text-sm', gap: 'gap-4' },
    '2xl': { seal: 'w-36 h-36', title: 'text-3xl', sub: 'text-base', gap: 'gap-5' }
  };

  const currentSize = sizeMap[size];

  // Complete SVG vector representation of the official Namma Nilam circular seal
  const renderOfficialSeal = () => (
    <svg 
      viewBox="0 0 1000 1000" 
      className="w-full h-full drop-shadow-sm select-none" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 1. Main Emerald Green Circular Base */}
      <circle cx="500" cy="500" r="500" fill="#23A849" />

      {/* 2. Bright Lime Sun in upper-left quadrant */}
      <circle cx="265" cy="340" r="140" fill="#D4EC1B" />

      {/* 3. Registered Trademark (R) in upper-right */}
      <g>
        <circle cx="710" cy="175" r="54" stroke="#FFFFFF" strokeWidth="11" fill="none" />
        <text 
          x="710" 
          y="196" 
          textAnchor="middle" 
          fill="#FFFFFF" 
          fontSize="64" 
          fontWeight="800" 
          fontFamily="'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif"
        >
          R
        </text>
      </g>

      {/* 4. Stylized Bold White "N" Monogram with House Roof Gable */}
      <path
        d="M 185 650
           L 185 425
           L 395 230
           C 405 220 418 227 418 238
           L 605 425
           L 605 290
           C 605 275 618 260 635 260
           L 785 260
           C 802 260 815 275 815 290
           L 815 470
           C 815 585 715 685 600 685
           C 485 685 395 595 395 500
           L 395 655
           C 395 672 382 680 365 680
           L 215 680
           C 198 680 185 668 185 650
           Z"
        fill="#FFFFFF"
      />

      {/* 5. "Namma Nilam" Title */}
      <text
        x="500"
        y="772"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="78"
        fontWeight="800"
        fontFamily="'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="-0.5"
      >
        Namma Nilam
      </text>

      {/* 6. "PROPERTIES - MADURAI" Subtitle */}
      <text
        x="500"
        y="820"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="700"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="6"
      >
        PROPERTIES - MADURAI
      </text>

      {/* 7. "7200129696" Hotline Number */}
      <text
        x="500"
        y="904"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="76"
        fontWeight="800"
        fontFamily="'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif"
        letterSpacing="2"
      >
        7200129696
      </text>
    </svg>
  );

  // If variant is 'seal' (e.g. badge, hero emblem, watermark), render the full circular badge
  if (variant === 'seal') {
    return (
      <div className={`${currentSize.seal} shrink-0 transition-transform duration-200 hover:scale-105 ${className}`}>
        {renderOfficialSeal()}
      </div>
    );
  }

  // If variant is 'icon-only', render just the circular seal icon
  if (variant === 'icon-only' || !showText) {
    return (
      <div className={`${currentSize.seal} shrink-0 transition-transform duration-200 hover:scale-105 ${className}`}>
        {renderOfficialSeal()}
      </div>
    );
  }

  // Default 'full' variant (Header navigation & standard displays)
  return (
    <div className={`inline-flex items-center ${currentSize.gap} select-none ${className}`}>
      {/* Official Circular Seal Icon */}
      <div className={`${currentSize.seal} relative flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 drop-shadow-sm`}>
        {renderOfficialSeal()}
      </div>

      {/* Brand Text Block */}
      {showText && (
        <div className="flex flex-col justify-center leading-tight">
          <div className="flex items-center gap-1.5">
            <span className={`font-black tracking-tight font-['Outfit',sans-serif] ${isDark ? 'text-white' : 'text-slate-900'} ${currentSize.title}`}>
              Namma Nilam
            </span>
            <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-extrabold px-1.5 py-0.5 rounded border border-amber-500/30">
              MADURAI
            </span>
          </div>
          <span className={`font-bold tracking-wider uppercase font-['Plus_Jakarta_Sans',sans-serif] ${isDark ? 'text-emerald-300' : 'text-emerald-700'} ${currentSize.sub}`}>
            PROPERTIES • 7200129696
          </span>
        </div>
      )}
    </div>
  );
};


