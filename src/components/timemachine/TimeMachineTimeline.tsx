import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HistoricalEra } from '../../data/timeMachineData';
import { useLanguage } from '../../context/LanguageContext';

interface TimeMachineTimelineProps {
  eras: HistoricalEra[];
  activeEraId: string;
  onSelectEra: (eraId: string) => void;
  compact?: boolean;
}

export default function TimeMachineTimeline({
  eras,
  activeEraId,
  onSelectEra,
  compact = false,
}: TimeMachineTimelineProps) {
  const { language, t } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIndex = Math.max(
    0,
    eras.findIndex((era) => era.id === activeEraId)
  );
  const progressPct =
    eras.length > 1 ? (activeIndex / (eras.length - 1)) * 100 : 100;

  useEffect(() => {
    const activeBtn = nodeRefs.current[activeEraId];
    if (!activeBtn) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    activeBtn.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [activeEraId]);

  const handleScrollStrip = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offset = direction === 'next' ? 320 : -320;
    container.scrollBy({
      left: offset,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight' && index < eras.length - 1) {
      e.preventDefault();
      const next = eras[index + 1];
      onSelectEra(next.id);
      nodeRefs.current[next.id]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      const prev = eras[index - 1];
      onSelectEra(prev.id);
      nodeRefs.current[prev.id]?.focus();
    }
  };

  return (
    <section
      aria-label={t.timemachine.timelineHeading}
      className={`royal-glass rounded-2xl ${
        compact ? 'p-3 sm:p-4' : 'p-4 sm:p-6'
      }`}
    >
      {/* Top Timeline Meta & Scroll Controls */}
      <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
        <div className="min-w-0 flex items-center gap-2.5 text-xs text-[#645952] dark:text-[#A99F94]">
          <span className="font-mono font-semibold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(eras.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate font-medium text-[#241B19] dark:text-[#E8DDC8]">
            {eras[activeIndex]?.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => handleScrollStrip('prev')}
            aria-label={language === 'RU' ? 'Прокрутить влево' : language === 'EN' ? 'Scroll timeline left' : 'Убакыт сызыгын солго жылдыруу'}
            className="royal-glass-btn w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleScrollStrip('next')}
            aria-label={language === 'RU' ? 'Прокрутить вправо' : language === 'EN' ? 'Scroll timeline right' : 'Убакыт сызыгын оңго жылдыруу'}
            className="royal-glass-btn w-9 h-9 rounded-lg flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Golden Scroll Rail */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          role="tablist"
          aria-label={t.timemachine.allErasTitle}
          className="relative flex items-start gap-2 sm:gap-3 overflow-x-auto snap-x snap-mandatory chat-scroll pb-3 pt-1 px-1"
        >
          {eras.map((era, index) => {
            const isActive = era.id === activeEraId;
            return (
              <button
                key={era.id}
                ref={(el) => {
                  nodeRefs.current[era.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectEra(era.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`group relative snap-center shrink-0 min-h-[74px] flex flex-col items-start justify-between text-left rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] ${
                  compact
                    ? 'w-[164px] sm:w-[186px] p-2.5'
                    : 'w-[178px] sm:w-[205px] p-3'
                } ${
                  isActive
                    ? 'bg-gradient-to-br from-[#641D29] via-[#3D141B] to-[#211B1D] border-[#C5A15B] text-[#E8DDC8] shadow-md shadow-[#641D29]/30'
                    : 'bg-[#FFFDF9]/85 dark:bg-[#151416]/80 border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]/70 hover:bg-[#FFFDF9] dark:hover:bg-[#211B1D]'
                }`}
              >
                {/* Top Golden Index & Node Marker */}
                <div className="w-full flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isActive
                        ? 'text-[#E0C58C]'
                        : 'text-[#8D6B2B] dark:text-[#C5A15B]'
                    }`}
                  >
                    {String(era.order).padStart(2, '0')}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 rounded-full transition-transform duration-200 ${
                      isActive
                        ? 'bg-[#E0C58C] ring-4 ring-[#C5A15B]/30 scale-110'
                        : 'bg-[#8D6B2B]/30 dark:bg-[#C5A15B]/25 group-hover:bg-[#C5A15B]'
                    }`}
                  />
                </div>

                {/* Era Short Title */}
                <span
                  className={`font-serif text-[13.5px] sm:text-sm font-bold leading-snug line-clamp-2 ${
                    isActive ? 'text-[#E8DDC8]' : 'text-[#241B19] dark:text-[#E8DDC8]'
                  }`}
                >
                  {era.shortTitle}
                </span>

                {/* Bottom Subtle Golden Hairline */}
                <span
                  aria-hidden="true"
                  className={`mt-2 block h-[2px] w-full transition-opacity ${
                    isActive
                      ? 'bg-gradient-to-r from-[#E0C58C] via-[#641D29] to-[#E0C58C] opacity-100'
                      : 'bg-[#8D6B2B]/20 dark:bg-[#C5A15B]/15 opacity-60 group-hover:opacity-100'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Continuous Golden Museum Progress Track */}
        <div
          aria-hidden="true"
          className="mt-1.5 h-[3px] w-full bg-[#EFE7D8] dark:bg-[#211B1D] overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-[#641D29] via-[#C5A15B] to-[#E0C58C] transition-all duration-300"
            style={{ width: `${Math.max(8, progressPct)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
