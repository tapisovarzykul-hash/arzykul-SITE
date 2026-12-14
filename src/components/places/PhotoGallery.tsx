import React, { useState, useEffect } from 'react';
import { Expand, X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PlaceGalleryItem } from '../../data/placesData';
import { getPhotoCredit } from '../../data/photoCredits';
import HeritageImage from '../common/HeritageImage';
import { useLanguage } from '../../context/LanguageContext';

interface PhotoGalleryProps {
  items: PlaceGalleryItem[];
  placeName: string;
}

export default function PhotoGallery({ items, placeName }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { language, t } = useLanguage();

  const photoWord =
    language === 'RU' ? 'Фото' : language === 'EN' ? 'Photo' : 'Сүрөт';
  const prevPhotoLabel =
    language === 'RU'
      ? 'Предыдущее фото'
      : language === 'EN'
      ? 'Previous photo'
      : 'Мурунку сүрөт';
  const nextPhotoLabel =
    language === 'RU'
      ? 'Следующее фото'
      : language === 'EN'
      ? 'Next photo'
      : 'Кийинки сүрөт';
  const sourceWord = t.common.source || 'Булак';

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length]);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, idx) => {
          const credit = getPhotoCredit(item.image);
          return (
            <figure key={item.id} className="group">
              <button
                type="button"
                onClick={() => item.image && setActiveIndex(idx)}
                className={`relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 bg-[#211B1D] shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] ${
                  item.image ? 'hover:shadow-xl hover:border-[#E0C58C]/60 cursor-pointer' : 'cursor-default'
                }`}
              >
                <HeritageImage
                  src={item.image}
                  alt={`${placeName} — ${item.caption}`}
                  className={`w-full h-full object-cover brightness-[1.03] group-hover:scale-105 transition-transform duration-300 ${
                    item.imageClassName ?? 'object-center'
                  }`}
                />
                {item.image && (
                  <>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-200" />
                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-xl bg-[#151416]/75 backdrop-blur-md border border-[#C5A15B]/40 text-[#E0C58C] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#641D29] transition-all duration-200">
                      <Expand className="w-4 h-4" />
                    </span>
                  </>
                )}
              </button>
              <figcaption className="mt-2.5 text-xs text-[#645952] dark:text-[#A99F94] leading-relaxed">
                <div>
                  <span className="font-semibold text-[#641D29] dark:text-[#E0C58C] mr-1.5 tabular-nums">
                    {photoWord} {idx + 1}.
                  </span>
                  {item.caption}
                </div>
                {credit && (
                  <div className="mt-1 text-[11px] text-[#645952] dark:text-[#A99F94]/85 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span>{sourceWord}:</span>
                    <a
                      href={credit.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#241B19] dark:text-[#E8DDC8] hover:text-[#641D29] dark:hover:text-[#E0C58C] underline decoration-dotted"
                    >
                      <span>{credit.sourceName}</span>
                      <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true">·</span>
                    <span className="truncate max-w-[220px]">{credit.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{credit.license}</span>
                  </div>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && items[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[activeIndex].caption}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={t.common.close}
            className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-[#211B1D] border border-[#C5A15B]/35 hover:bg-[#641D29] text-[#E8DDC8] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl w-full flex items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === null ? 0 : (prev - 1 + items.length) % items.length
                )
              }
              aria-label={prevPhotoLabel}
              className="hidden sm:flex w-10 h-10 rounded-xl bg-[#211B1D] border border-[#C5A15B]/35 hover:bg-[#641D29] text-[#E8DDC8] items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full rounded-2xl overflow-hidden border border-[#C5A15B]/30 bg-[#151416] shadow-2xl">
              <div className="w-full max-h-[64dvh] sm:max-h-[75dvh] min-h-[220px] sm:min-h-[260px] flex items-center justify-center bg-black overflow-hidden">
                <HeritageImage
                  src={items[activeIndex].image}
                  alt={items[activeIndex].caption}
                  loading="eager"
                  className="w-full max-h-[64dvh] sm:max-h-[75dvh] object-contain bg-black"
                />
              </div>
              <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-[#C5A15B]/20 text-[#E8DDC8]">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-[#E8DDC8]">
                    {items[activeIndex].caption}
                  </p>
                  {(() => {
                    const activeCredit = getPhotoCredit(items[activeIndex].image);
                    if (!activeCredit) return null;
                    return (
                      <p className="mt-1 text-[11px] text-[#A99F94] flex flex-wrap items-center gap-x-1.5">
                        <a
                          href={activeCredit.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-[#E0C58C] inline-flex items-center gap-1"
                        >
                          <span>{activeCredit.sourceName}</span>
                          <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                        </a>
                        <span>·</span>
                        <span>{activeCredit.author}</span>
                        <span>·</span>
                        <span>{activeCredit.license}</span>
                      </p>
                    );
                  })()}
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                  {items.length > 1 && (
                    <div className="flex sm:hidden items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) =>
                            prev === null ? 0 : (prev - 1 + items.length) % items.length
                          )
                        }
                        aria-label={prevPhotoLabel}
                        className="w-9 h-9 rounded-xl bg-[#211B1D] border border-[#C5A15B]/30 active:bg-[#641D29] text-[#E8DDC8] flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) =>
                            prev === null ? 0 : (prev + 1) % items.length
                          )
                        }
                        aria-label={nextPhotoLabel}
                        className="w-9 h-9 rounded-xl bg-[#211B1D] border border-[#C5A15B]/30 active:bg-[#641D29] text-[#E8DDC8] flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  <span className="text-xs font-mono text-[#E0C58C] tabular-nums shrink-0">
                    {activeIndex + 1} / {items.length}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % items.length
                )
              }
              aria-label={nextPhotoLabel}
              className="hidden sm:flex w-10 h-10 rounded-xl bg-[#211B1D] border border-[#C5A15B]/35 hover:bg-[#641D29] text-[#E8DDC8] items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
