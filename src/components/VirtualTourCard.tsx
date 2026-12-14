import React from 'react';
import { Play, Glasses } from 'lucide-react';
import { IMAGES, Language, UI_COPY } from '../data/homepageData';
import HeritageImage from './common/HeritageImage';
import { ShyrdakCorner } from './KyrgyzOrnament';

interface VirtualTourCardProps {
  language: Language;
  onOpenTourPreview: () => void;
}

export default function VirtualTourCard({
  language,
  onOpenTourPreview,
}: VirtualTourCardProps) {
  const copy = UI_COPY[language];

  return (
    <div id="virtual-tour" className="flex flex-col">
      {/* Section Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <span
          aria-hidden="true"
          className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0"
        />
        <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8] tracking-tight">
          {copy.tourTitle}
        </h2>
      </div>

      {/* Visual 360 Tour Feature Card */}
      <button
        type="button"
        onClick={onOpenTourPreview}
        className="group relative aspect-[16/10] sm:aspect-auto sm:h-[280px] w-full rounded-2xl overflow-hidden text-left border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 bg-[#211B1D] shadow-xl shadow-black/25 hover:-translate-y-1 hover:border-[#E0C58C]/65 transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
      >
        <HeritageImage
          src={IMAGES.heroBurana}
          alt={copy.tourCaption}
          icon="place"
          className="w-full h-full object-cover object-center brightness-[1.03] contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
        />

        <ShyrdakCorner className="pointer-events-none absolute top-0 left-0 w-8 h-8 opacity-45" />

        {/* Balanced Royal Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/30 via-45% to-[#151416]/20" />

        {/* Subtle Top-Right 360 VR Marker */}
        <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-lg bg-[#151416]/72 border border-[#C5A15B]/40 backdrop-blur-md text-[11px] font-mono font-semibold tracking-wider text-[#E0C58C]">
          360° VR
        </div>

        {/* Centered Prominent Play Button + 360° Orbital Arrow */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pb-5">
          <div className="relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute w-22 h-22 rounded-full border border-[#E0C58C]/35 scale-95 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="w-16 h-16 rounded-full bg-[#3D141B]/70 border-2 border-[#E0C58C]/90 backdrop-blur-md flex items-center justify-center text-[#E8DDC8] shadow-2xl group-hover:scale-110 group-hover:bg-[#641D29] group-hover:border-[#E0C58C] transition-all duration-200">
              <Play className="w-7 h-7 fill-[#E0C58C] text-[#E0C58C] ml-0.5" />
            </div>
          </div>

          {/* 360° Curved Orbit Graphic */}
          <div className="mt-2.5 flex flex-col items-center">
            <span className="text-[15px] font-mono font-bold text-[#E0C58C] tracking-wide drop-shadow-md">
              360°
            </span>
            <svg
              width="76"
              height="18"
              viewBox="0 0 76 18"
              fill="none"
              className="text-[#E0C58C]/95 -mt-1 drop-shadow"
              aria-hidden="true"
            >
              <path
                d="M6 3C18 12 58 12 70 3"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <path
                d="M64.5 2L70.5 3L67.5 8"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Bottom Caption Strip */}
        <div className="absolute inset-x-0 bottom-0 p-4 flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-[#641D29]/85 border border-[#C5A15B]/45 text-[#E0C58C] flex items-center justify-center shrink-0 shadow-md">
            <Glasses className="w-4 h-4" />
          </span>
          <span className="text-[13px] sm:text-sm font-semibold text-[#E8DDC8] drop-shadow-sm truncate">
            {copy.tourCaption}
          </span>
        </div>
      </button>
    </div>
  );
}
