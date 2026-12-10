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
    <svg  viewBox="0 0 1080 1080"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  className="w-full h-auto block">
<rect width="1080" height="1080" rx="540" fill="#2AA74D"/>
<path d="M422.644 343.058C393.767 314.181 354.601 297.958 313.763 297.958C272.924 297.958 233.759 314.181 204.881 343.058C176.004 371.935 159.781 411.101 159.781 451.94C159.781 492.778 176.004 531.944 204.881 560.821L313.763 451.94L422.644 343.058Z" fill="#D7F123"/>
<g filter="url(#filter0_dn_630_31)">
<path d="M215.756 555.407C204.338 566.614 200.667 580.511 200.309 591.366C200.05 599.242 201.306 607.092 201.283 614.972C201.071 686.831 200.602 813.751 200.168 827.688C199.708 842.427 213.39 848.031 220.289 848.99H249.608H404.084C409.586 848.99 415.195 850.064 420.493 848.583C423.236 847.816 425.647 846.449 427.729 844.762C436.318 837.801 437.02 825.507 437.02 814.451V813.87V761.477C437.212 732.882 437.48 672.122 437.02 657.843C437.005 657.358 436.995 656.888 436.99 656.434C436.884 645.703 446.681 650.447 449.511 660.798C450.455 664.253 450.587 666.522 451.525 669.979C459.882 700.816 483.26 738.371 487.61 747.084C516.076 795.446 553.531 816.35 572.156 828.503C576.433 831.294 580.655 834.177 585.246 836.415C632.326 859.366 690.606 856.423 719.226 851.3C730.59 849.266 741.817 845.668 752.678 841.755C808.741 821.553 855.372 769.075 859.561 764.356C890.374 731.193 905.36 663.793 909.001 634.238V551.331V399.335C907.621 379.529 892.329 376.497 884.856 377.456H871.058C819.702 376.881 712.275 376.075 693.419 377.456C674.563 378.838 671.765 394.537 672.723 402.213C673.023 439.345 673.417 507.189 673.132 539.937C673.03 551.635 665.833 566.656 658.351 557.664L637.08 535.21C596.838 495.1 506.581 404.747 467.489 364.215C437.038 329.69 420.56 349.414 404.855 368.211L404.827 368.245C361.805 411.331 275.436 498.012 239.215 534.977C231.95 542.391 223.163 548.136 215.756 555.407Z" fill="white"/>
</g>
<circle cx="789.516" cy="285.147" r="56.1465" stroke-width="8" stroke="white"/>
<path d="M796.907 310.013L786.435 291.517H781.947V310.013H772.427V262.549H790.243C793.915 262.549 797.043 263.207 799.627 264.521C802.211 265.791 804.138 267.536 805.407 269.757C806.722 271.933 807.379 274.381 807.379 277.101C807.379 280.229 806.472 283.063 804.659 285.601C802.846 288.095 800.148 289.817 796.567 290.769L807.923 310.013H796.907ZM781.947 284.377H789.903C792.487 284.377 794.414 283.765 795.683 282.541C796.952 281.272 797.587 279.527 797.587 277.305C797.587 275.129 796.952 273.452 795.683 272.273C794.414 271.049 792.487 270.437 789.903 270.437H781.947V284.377Z" fill="white"/>
<defs>
<filter id="filter0_dn_630_31" x="196.156" y="343.293" width="716.844" height="517.602" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_630_31"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feTurbulence type="fractalNoise" baseFrequency="2 2" stitchTiles="stitch" numOctaves="3" result="noise" seed="3386" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(255, 255, 255, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect2_noise_630_31">
<feMergeNode in="shape" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect2_noise_630_31" in2="effect1_dropShadow_630_31" result="effect2_noise_630_31"/>
</filter>
</defs>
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


