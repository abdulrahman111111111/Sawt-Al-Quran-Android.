import React from 'react';

interface CrystalMedallionProps {
  arabicName: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  dark?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-20 h-20', text: 'text-[11px] leading-[1.35]', pad: 'px-2.5' },
  md: { box: 'w-28 h-28', text: 'text-[13px] leading-[1.35]', pad: 'px-3' },
  lg: { box: 'w-36 h-36', text: 'text-[15px] leading-[1.38]', pad: 'px-4' },
  xl: { box: 'w-48 h-48 sm:w-56 sm:h-56', text: 'text-[18px] sm:text-[21px] leading-[1.42]', pad: 'px-6' },
};

/**
 * Signature Islamic Crystal Circular Medallion.
 * Renders the FULL Arabic name inside an 8-point geometric optical crystal lens.
 * Strictly zero photographs, portraits, silhouettes, or initials.
 */
export function CrystalMedallion({
  arabicName,
  size = 'md',
  active = false,
  dark = false,
  onClick,
  ariaLabel,
}: CrystalMedallionProps) {
  const dims = SIZE_MAP[size];
  const shellClass = dark ? 'crystal-medallion-dark' : 'crystal-medallion-shell';

  const content = (
    <div
      className={`${shellClass} ${dims.box} flex items-center justify-center shrink-0 select-none overflow-hidden transition-transform duration-200 ${
        active ? 'scale-[1.04] ring-2 ring-[#70e5f4]/60' : ''
      }`}
    >
      {/* Subtle 8-point Islamic geometric star engraving inside crystal lens */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`star-grad-${dark ? 'd' : 'l'}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#70E5F4" stopOpacity={dark ? '0.65' : '0.45'} />
            <stop offset="45%" stopColor="#A98BFA" stopOpacity={dark ? '0.55' : '0.35'} />
            <stop offset="80%" stopColor="#E78CD4" stopOpacity={dark ? '0.5' : '0.35'} />
            <stop offset="100%" stopColor="#FFC29C" stopOpacity={dark ? '0.6' : '0.4'} />
          </linearGradient>
        </defs>
        <g
          fill="none"
          stroke={`url(#star-grad-${dark ? 'd' : 'l'})`}
          strokeWidth={size === 'xl' ? '1.1' : '0.9'}
        >
          <rect x="26" y="26" width="68" height="68" rx="4" />
          <rect x="26" y="26" width="68" height="68" rx="4" transform="rotate(45 60 60)" />
          <circle cx="60" cy="60" r="46" strokeOpacity="0.45" />
          <circle cx="60" cy="60" r="53" strokeOpacity="0.28" strokeDasharray="3 4" />
        </g>
      </svg>

      {/* Top curved specular highlight */}
      <div
        aria-hidden="true"
        className={`absolute top-[7%] left-[18%] right-[18%] h-[22%] rounded-full pointer-events-none ${
          dark
            ? 'bg-gradient-to-b from-white/28 to-transparent'
            : 'bg-gradient-to-b from-white/90 to-transparent'
        }`}
      />

      {/* Full Arabic reciter name centered cleanly inside medallion */}
      <span
        dir="rtl"
        lang="ar"
        style={{ fontFamily: 'var(--font-arabic)' }}
        className={`relative z-10 text-center font-semibold tracking-normal ${dims.text} ${dims.pad} ${
          dark ? 'text-[#f5faff]' : 'text-[#1e242c]'
        }`}
      >
        {arabicName}
      </span>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel ?? arabicName}
        className="liquid-press rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#629bfa] cursor-pointer"
      >
        {content}
      </button>
    );
  }
  return content;
}

interface CrystalQuranEmblemProps {
  size?: number;
}

/**
 * Splash & Brand Crystal Quran Emblem — thick refractive glass octagram with stylized open Mushaf lines.
 */
export function CrystalQuranEmblem({ size = 164 }: CrystalQuranEmblemProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Ambient iridescent caustic shadow */}
      <div
        className="absolute inset-4 rounded-full blur-2xl opacity-75 animate-prism-drift"
        style={{
          background:
            'conic-gradient(from 40deg, rgba(112,229,244,0.55), rgba(98,155,250,0.48), rgba(169,139,250,0.52), rgba(231,140,212,0.46), rgba(255,194,156,0.45), rgba(112,229,244,0.55))',
        }}
      />
      {/* Rotating glass octagram frame */}
      <svg
        viewBox="0 0 200 200"
        className="relative z-10 w-full h-full drop-shadow-[0_22px_34px_rgba(98,155,250,0.22)]"
      >
        <defs>
          <linearGradient id="emblemRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="28%" stopColor="#70E5F4" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#629BFA" stopOpacity="0.88" />
            <stop offset="74%" stopColor="#A98BFA" stopOpacity="0.90" />
            <stop offset="90%" stopColor="#E78CD4" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFC29C" stopOpacity="0.94" />
          </linearGradient>
          <linearGradient id="emblemCore" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#F5FAFF" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#DCE3E7" stopOpacity="0.62" />
          </linearGradient>
        </defs>
        <rect
          x="36"
          y="36"
          width="128"
          height="128"
          rx="26"
          fill="url(#emblemCore)"
          stroke="url(#emblemRim)"
          strokeWidth="3.5"
        />
        <rect
          x="36"
          y="36"
          width="128"
          height="128"
          rx="26"
          transform="rotate(45 100 100)"
          fill="url(#emblemCore)"
          fillOpacity="0.58"
          stroke="url(#emblemRim)"
          strokeWidth="2.5"
        />
        {/* Open crystal Mushaf silhouette */}
        <g stroke="#252B32" strokeOpacity="0.82" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M100 76 C88 68, 70 68, 56 75 L56 122 C70 116, 88 116, 100 124" />
          <path d="M100 76 C112 68, 130 68, 144 75 L144 122 C130 116, 112 116, 100 124" />
          <line x1="100" y1="76" x2="100" y2="128" />
          <path d="M68 88 Q80 84 90 88" strokeOpacity="0.45" strokeWidth="2" />
          <path d="M68 100 Q80 96 90 100" strokeOpacity="0.45" strokeWidth="2" />
          <path d="M110 88 Q120 84 132 88" strokeOpacity="0.45" strokeWidth="2" />
          <path d="M110 100 Q120 96 132 100" strokeOpacity="0.45" strokeWidth="2" />
        </g>
        {/* Top caustic glint */}
        <ellipse cx="78" cy="48" rx="22" ry="7" fill="#FFFFFF" fillOpacity="0.72" />
      </svg>
    </div>
  );
}

interface ProgressRingProps {
  progress: number; // 0..100
  size?: number;
  strokeWidth?: number;
  dark?: boolean;
  label?: string;
}

export function CrystalProgressRing({
  progress,
  size = 44,
  strokeWidth = 3.5,
  dark = false,
  label,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, progress));
  const r = (size - strokeWidth * 2) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div
      style={{ width: size, height: size }}
      className="relative flex items-center justify-center shrink-0"
      aria-label={label ?? `${clamped}%`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={`ringGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#70E5F4" />
            <stop offset="50%" stopColor="#75E7CE" />
            <stop offset="100%" stopColor="#A98BFA" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.14)' : 'rgba(197,208,214,0.65)'}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#ringGrad-${size})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-300"
        />
      </svg>
      <span
        className={`absolute text-[10px] font-semibold tabular-nums ${
          dark ? 'text-[#f5faff]' : 'text-[#252b32]'
        }`}
      >
        {Math.round(clamped)}%
      </span>
    </div>
  );
}
