import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Compass, Expand, X } from 'lucide-react';
import HeritageImage from '../common/HeritageImage';
import { getPhotoCredit } from '../../data/photoCredits';
import { EraGalleryItem } from '../../data/timeMachineData';
import { useLanguage } from '../../context/LanguageContext';
import { translateEraGalleryCategory } from '../../data/translations/taxonomyTranslations';

interface TimeMachineGalleryProps {
  items: EraGalleryItem[];
  eraTitle: string;
  onFocusMapMarker?: (markerId: string) => void;
}

export default function TimeMachineGallery({
  items,
  eraTitle,
  onFocusMapMarker,
}: TimeMachineGalleryProps) {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('Бардыгы');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gCopy =
    language === 'RU'
      ? {
          reconstruction: 'Художественная реконструкция',
          fieldPhoto: 'Полевое / архивное фото',
          prevPhoto: 'Предыдущее фото',
          nextPhoto: 'Следующее фото',
          prevShort: 'Назад',
          nextShort: 'Вперёд',
          photoSource: 'Источник фото',
        }
      : language === 'EN'
        ? {
            reconstruction: 'Artistic reconstruction',
            fieldPhoto: 'Field / archival photograph',
            prevPhoto: 'Previous photo',
            nextPhoto: 'Next photo',
            prevShort: 'Previous',
            nextShort: 'Next',
            photoSource: 'Photo source',
          }
        : {
            reconstruction: 'Көркөм реконструкция',
            fieldPhoto: 'Талаа / архив сүрөтү',
            prevPhoto: 'Мурунку сүрөт',
            nextPhoto: 'Кийинки сүрөт',
            prevShort: 'Мурунку',
            nextShort: 'Кийинки',
            photoSource: 'Сүрөт булагы',
          };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ['Бардыгы', ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Бардыгы') return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  useEffect(() => {
    setSelectedCategory('Бардыгы');
    setLightboxIndex(null);
  }, [eraTitle, items]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  if (items.length === 0) return null;

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;
  const activeCredit = activeItem ? getPhotoCredit(activeItem.image) : null;

  return (
    <div className="space-y-5">
      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIndex(null);
              }}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                isActive ? 'royal-glass-btn-gold' : 'royal-glass-btn'
              }`}
            >
              {cat === 'Бардыгы' ? t.common.all : translateEraGalleryCategory(cat, language)}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item, idx) => (
          <article
            key={item.id}
            role="button"
            tabIndex={0}
            onClick={() => setLightboxIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxIndex(idx);
              }
            }}
            className="group flex flex-col rounded-2xl overflow-hidden text-left royal-glass hover:-translate-y-1 hover:border-[#C5A15B]/70 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
          >
            <div className="relative aspect-[4/3] w-full bg-[#151416] overflow-hidden">
              <HeritageImage
                src={item.image}
                alt={item.title}
                icon="place"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/90 via-[#151416]/20 to-transparent" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#151416]/65 backdrop-blur-sm border border-[#C5A15B]/35 text-[#E0C58C] flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </div>
              {item.yearOrPeriod && (
                <span className="absolute bottom-3 left-4 right-4 text-xs font-mono font-semibold text-[#E0C58C] tabular-nums drop-shadow">
                  {item.yearOrPeriod}
                </span>
              )}
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C] mb-1">
                  <span>{translateEraGalleryCategory(item.category, language)}</span>
                  {item.isArtisticReconstruction !== undefined && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-[#8D6B2B]/40 dark:text-[#C5A15B]/40"
                      >
                        ·
                      </span>
                      <span className="normal-case tracking-normal font-medium text-[#641D29] dark:text-[#E0C58C]">
                        {item.isArtisticReconstruction
                          ? gCopy.reconstruction
                          : gCopy.fieldPhoto}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug group-hover:text-[#641D29] dark:group-hover:text-[#E0C58C] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-snug">
                  {item.caption}
                </p>
                <p className="mt-2 text-xs text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
                  {item.explanation}
                </p>
              </div>

              {item.mapMarkerId && onFocusMapMarker && (
                <div className="pt-2.5 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onFocusMapMarker(item.mapMarkerId!);
                    }}
                    className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg royal-glass-btn text-[11px] font-semibold cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#8D6B2B] dark:text-[#E0C58C]" />
                    <span>{t.common.openMap}</span>
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#151416]/92 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.common.close}
            className="royal-glass-btn absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label={gCopy.prevPhoto}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length
                  );
                }}
                className="royal-glass-btn hidden sm:flex absolute left-4 z-20 w-11 h-11 rounded-full items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                aria-label={gCopy.nextPhoto}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                }}
                className="royal-glass-btn hidden sm:flex absolute right-4 z-20 w-11 h-11 rounded-full items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#211B1D] border border-[#C5A15B]/35 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#151416] flex items-center justify-center max-h-[55vh]">
              <HeritageImage
                src={activeItem.image}
                alt={activeItem.title}
                loading="eager"
                icon="place"
                className="max-h-[55vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 space-y-3 text-[#E8DDC8]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E0C58C] font-semibold">
                <span>{translateEraGalleryCategory(activeItem.category, language)}</span>
                {activeItem.isArtisticReconstruction !== undefined && (
                  <>
                    <span aria-hidden="true" className="text-[#A99F94]/50">
                      ·
                    </span>
                    <span className="font-medium text-[#E0C58C]">
                      {activeItem.isArtisticReconstruction
                        ? gCopy.reconstruction
                        : gCopy.fieldPhoto}
                    </span>
                  </>
                )}
                {activeItem.yearOrPeriod && (
                  <>
                    <span aria-hidden="true" className="text-[#A99F94]/50">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {activeItem.yearOrPeriod}
                    </span>
                  </>
                )}
                <span aria-hidden="true" className="text-[#A99F94]/50">
                  ·
                </span>
                <span className="text-[#A99F94] tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-[#E8DDC8]">
                {activeItem.title}
              </h3>

              <p className="text-sm font-medium text-[#E8DDC8]/95">
                {activeItem.caption}
              </p>

              <p className="text-sm text-[#A99F94] leading-relaxed">
                {activeItem.explanation}
              </p>

              {(activeCredit || (activeItem.mapMarkerId && onFocusMapMarker)) && (
                <div className="pt-3 border-t border-[#C5A15B]/20 flex flex-wrap items-center justify-between gap-3">
                  {activeCredit ? (
                    <p className="text-xs text-[#A99F94]">
                      {gCopy.photoSource}: {activeCredit.sourceName} ·{' '}
                      {activeCredit.author} ({activeCredit.license})
                    </p>
                  ) : (
                    <span />
                  )}

                  {activeItem.mapMarkerId && onFocusMapMarker && (
                    <button
                      type="button"
                      onClick={() => {
                        const markerId = activeItem.mapMarkerId!;
                        setLightboxIndex(null);
                        onFocusMapMarker(markerId);
                      }}
                      className="royal-glass-btn-gold min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      <Compass className="w-4 h-4" />
                      <span>{t.common.openMap}</span>
                    </button>
                  )}
                </div>
              )}

              {filteredItems.length > 1 && (
                <div className="flex sm:hidden items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="royal-glass-btn min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    {gCopy.prevShort}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="royal-glass-btn-gold min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    {gCopy.nextShort}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
