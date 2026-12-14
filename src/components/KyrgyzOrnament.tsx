import React from 'react';

export function MountainLogo({ className = 'w-11 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle rising tunduk sun arc behind Tian Shan peaks */}
      <circle
        cx="36"
        cy="12"
        r="5.5"
        stroke="#C5A15B"
        strokeWidth="1.25"
        opacity="0.78"
      />
      <path
        d="M32.6 10.6C34.5 11.9 37.5 11.9 39.4 10.6M32.6 13.4C34.5 12.1 37.5 12.1 39.4 13.4"
        stroke="#E0C58C"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Mountain ridgeline */}
      <path
        d="M3 32L18 10L27 22L36 6L51 29L56 22L61 32"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 18.5L18 15.5L22.5 18.5"
        stroke="#C5A15B"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M30.5 16L36 12.5L41.8 16.8"
        stroke="#C5A15B"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M2 34H62"
        stroke="#C5A15B"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function HeroBadgeEmblem({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#641D29" stroke="#C5A15B" strokeWidth="1" />
      <circle cx="12" cy="12" r="6.2" stroke="#E0C58C" strokeWidth="1.25" />
      <path
        d="M7.8 9.2C10.4 11.2 13.6 11.2 16.2 9.2M7.8 14.8C10.4 12.8 13.6 12.8 16.2 14.8M9.2 7.8C11.2 10.4 11.2 13.6 9.2 16.2M14.8 7.8C12.8 10.4 12.8 13.6 14.8 16.2"
        stroke="#E0C58C"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TundukWatermark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="108" stroke="url(#tundukRoyalGold)" strokeWidth="2.4" opacity="0.55" />
      <circle cx="120" cy="120" r="96" stroke="url(#tundukRoyalGold)" strokeWidth="1.1" opacity="0.4" />
      <circle cx="120" cy="120" r="68" stroke="url(#tundukRoyalGold)" strokeWidth="1.9" opacity="0.58" />
      <path d="M74 84C102 108 138 108 166 84" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      <path d="M68 96C100 120 140 120 172 96" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      <path d="M68 144C100 120 140 120 172 144" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      <path d="M74 156C102 132 138 132 166 156" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      <path d="M84 74C108 102 108 138 84 166" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      <path d="M96 68C120 100 120 140 96 172" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      <path d="M144 68C120 100 120 140 144 172" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      <path d="M156 74C132 102 132 138 156 166" stroke="url(#tundukRoyalGold)" strokeWidth="2.1" opacity="0.7" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180;
        const x1 = 120 + Math.cos(angle) * 98;
        const y1 = 120 + Math.sin(angle) * 98;
        const x2 = 120 + Math.cos(angle) * 116;
        const y2 = 120 + Math.sin(angle) * 116;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#tundukRoyalGold)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.42"
          />
        );
      })}
      <defs>
        <linearGradient id="tundukRoyalGold" x1="20" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0C58C" />
          <stop offset="0.5" stopColor="#641D29" />
          <stop offset="1" stopColor="#C5A15B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ShyrdakCorner({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 34V12C4 7.58172 7.58172 4 12 4H34"
        stroke="#C5A15B"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M9 24V15C9 11.6863 11.6863 9 15 9H24"
        stroke="#E0C58C"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M14 14C16.5 14 18 11.5 18 9M14 14C14 16.5 11.5 18 9 18"
        stroke="#C5A15B"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="9.5" cy="9.5" r="1.4" fill="#E0C58C" opacity="0.75" />
    </svg>
  );
}

export function OymokDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full flex items-center gap-3 opacity-60 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C5A15B]/45 to-[#C5A15B]/25" />
      <svg width="68" height="16" viewBox="0 0 68 16" fill="none" className="text-[#C5A15B] shrink-0">
        <path
          d="M2 8H16C18.8 8 20.4 4 23.8 4C27.2 4 27.2 12 31.6 12C36 12 36 4 40.4 4C44.8 4 46.4 8 49.2 8H66"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle cx="34" cy="8" r="2" fill="#641D29" stroke="#E0C58C" strokeWidth="1" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C5A15B]/45 to-[#C5A15B]/25" />
    </div>
  );
}
