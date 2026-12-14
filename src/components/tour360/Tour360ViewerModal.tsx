import React, { useEffect } from 'react';
import { Glasses, X } from 'lucide-react';
import { Language } from '../../data/homepageData';
import { isAuthentic360Ready, PlaceTour360 } from '../../data/placesData';
import Panorama360Viewer from './Panorama360Viewer';
import { ShyrdakCorner } from '../KyrgyzOrnament';

interface Tour360ViewerModalProps {
  open: boolean;
  placeName: string;
  subtitle?: string;
  tour360: PlaceTour360;
  language?: Language;
  onClose: () => void;
}

export default function Tour360ViewerModal({
  open,
  placeName,
  subtitle,
  tour360,
  language = 'KG',
  onClose,
}: Tour360ViewerModalProps) {
  const ready = isAuthentic360Ready(tour360);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const closeLabel =
    language === 'RU' ? 'Закрыть' : language === 'EN' ? 'Close' : 'Жабуу';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tour360.title || `${placeName} — 360°`}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[94dvh] overflow-y-auto chat-scroll rounded-2xl border border-[#C5A15B]/35 bg-[#151416] text-[#E8DDC8] shadow-2xl shadow-black/85"
        onClick={(e) => e.stopPropagation()}
      >
        <ShyrdakCorner className="pointer-events-none absolute top-0 left-0 w-9 h-9 opacity-45" />

        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#C5A15B]/20 flex items-center justify-between gap-3 bg-[#211B1D]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#641D29]/55 border border-[#C5A15B]/45 text-[#E0C58C] flex items-center justify-center shrink-0">
              <Glasses className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-serif text-base sm:text-xl font-bold text-[#F6F1E7] truncate">
                {tour360.title || `${placeName} — 360°`}
              </h2>
              <p className="text-[11px] sm:text-xs text-[#A99F94] truncate">
                {subtitle
                  ? subtitle
                  : ready
                    ? language === 'RU'
                      ? '360° интерактивный панорамный тур'
                      : language === 'EN'
                        ? '360° interactive panoramic tour'
                        : '360° интерактивдүү панорамалык саякат'
                    : language === 'RU'
                      ? 'Раздел 360° виртуального тура'
                      : language === 'EN'
                        ? '360° virtual tour section'
                        : '360° виртуалдык тур бөлүмү'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="w-10 h-10 rounded-xl bg-[#151416] border border-[#C5A15B]/35 hover:bg-[#641D29] text-[#E8DDC8] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Viewer Body */}
        <div className="p-3.5 sm:p-5">
          <Panorama360Viewer
            placeName={placeName}
            subtitle={subtitle}
            tour360={tour360}
            language={language}
            heightClassName="h-[52dvh] sm:h-[62dvh] min-h-[290px] max-h-[640px]"
          />
        </div>
      </div>
    </div>
  );
}
