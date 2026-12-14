import React, { useState } from 'react';
import { Play, Glasses, Info } from 'lucide-react';
import {
  isAuthentic360Ready,
  PlaceTour360,
  TOUR_360_UPCOMING_MESSAGE,
} from '../../data/placesData';
import HeritageImage from '../common/HeritageImage';
import Tour360ViewerModal from '../tour360/Tour360ViewerModal';
import { useLanguage } from '../../context/LanguageContext';

interface Tour360SectionProps {
  placeName: string;
  subtitle?: string;
  tour360: PlaceTour360;
  onOpenViewer?: () => void;
}

export default function Tour360Section({
  placeName,
  subtitle,
  tour360,
  onOpenViewer,
}: Tour360SectionProps) {
  const [internalModalOpen, setInternalModalOpen] = useState(false);
  const { language, t } = useLanguage();
  const ready = isAuthentic360Ready(tour360);

  const handleOpen = () => {
    if (onOpenViewer) {
      onOpenViewer();
    } else {
      setInternalModalOpen(true);
    }
  };

  const statusAvailableText =
    language === 'RU'
      ? 'Интерактивная 360° панорама доступна'
      : language === 'EN'
        ? 'Interactive 360° panorama available'
        : '360° интерактивдүү панорама жеткиликтүү';

  const upcomingText =
    TOUR_360_UPCOMING_MESSAGE[language] || TOUR_360_UPCOMING_MESSAGE.KG;

  const hintText = ready
    ? language === 'RU'
      ? 'Нажмите «360° ОБЗОР», чтобы исследовать интерактивную панораму.'
      : language === 'EN'
        ? 'Click "360° VIEW" to explore the interactive panoramic scene.'
        : '360° интерактивдүү панораманы ачуу үчүн «360° КӨРҮҮ» баскычын басыңыз.'
    : upcomingText;

  return (
    <div>
      {/* Large Panoramic Preview Card */}
      <div className="relative rounded-2xl overflow-hidden border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 bg-[#151416] shadow-xl">
        <button
          type="button"
          onClick={handleOpen}
          className="group relative w-full h-[250px] sm:h-[360px] lg:h-[400px] text-left block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
        >
          <HeritageImage
            src={tour360.previewImage}
            alt={`${placeName} — 360°`}
            icon="place"
            placeholderClassName="opacity-35"
            className={`w-full h-full object-cover brightness-[1.03] contrast-[1.05] group-hover:scale-[1.03] transition-transform duration-700 ${
              tour360.previewImageClassName ?? 'object-center'
            }`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/40 to-[#151416]/25" />

          {/* Top-left Status & Top-right Degree Markers */}
          <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#151416]/75 border border-[#C5A15B]/35 backdrop-blur-md text-[11px] sm:text-xs font-medium text-[#E8DDC8] max-w-full">
              <Glasses className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E0C58C] shrink-0" />
              <span className="truncate">
                {ready ? statusAvailableText : upcomingText}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-3 px-3 py-1 rounded-xl bg-[#151416]/65 border border-[#C5A15B]/25 backdrop-blur-sm text-[11px] font-mono text-[#E0C58C]/85 tabular-nums">
              <span>0°</span>
              <span>90°</span>
              <span>180°</span>
              <span>270°</span>
              <span>360°</span>
            </div>
          </div>

          {/* Centered Prominent Play Button + 360° Orbit Graphic */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pb-12 sm:pb-4">
            <div className="relative flex items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#E0C58C]/35 scale-95 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-[#3D141B]/75 border-2 border-[#E0C58C]/90 backdrop-blur-md flex items-center justify-center text-[#E8DDC8] shadow-2xl group-hover:scale-110 group-hover:bg-[#641D29] group-hover:border-[#E0C58C] transition-all duration-200">
                <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-[#E0C58C] text-[#E0C58C] ml-0.5 sm:ml-1" />
              </div>
            </div>

            <div className="mt-2 sm:mt-3 flex flex-col items-center">
              <span className="text-sm sm:text-base font-mono font-bold text-[#E0C58C] tracking-wider drop-shadow-md">
                360°
              </span>
              <svg
                width="84"
                height="18"
                viewBox="0 0 84 18"
                fill="none"
                className="text-[#E0C58C]/90 -mt-1 drop-shadow"
                aria-hidden="true"
              >
                <path
                  d="M6 3C20 12 64 12 78 3"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  d="M72 2L78.5 3L75.5 8"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Bottom Caption Bar */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#E8DDC8] drop-shadow-sm">
                {tour360.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#A99F94] max-w-2xl">
                {hintText}
              </p>
            </div>

            <span className="royal-glass-btn-gold inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-md whitespace-nowrap shrink-0 self-start sm:self-auto">
              <Glasses className="w-4 h-4 text-[#E0C58C]" />
              <span>{t.places.view360Btn}</span>
            </span>
          </div>
        </button>

        {/* Honest Status Banner when no real equirectangular 360° panorama exists yet */}
        {!ready && (
          <div className="px-4 sm:px-6 py-3.5 bg-[#F6F1E7] dark:bg-[#211B1D] border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-[13px] text-[#645952] dark:text-[#A99F94] leading-relaxed">
              {tour360.statusNote}
            </p>
          </div>
        )}
      </div>

      {/* Standalone Modal fallback when parent does not manage modal state */}
      {!onOpenViewer && (
        <Tour360ViewerModal
          open={internalModalOpen}
          placeName={placeName}
          subtitle={subtitle}
          tour360={tour360}
          language={language}
          onClose={() => setInternalModalOpen(false)}
        />
      )}
    </div>
  );
}
