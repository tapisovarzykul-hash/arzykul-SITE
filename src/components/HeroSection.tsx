import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ArrowRight, X, Compass, History } from 'lucide-react';
import { HeroBadgeEmblem, TundukWatermark, ShyrdakCorner } from './KyrgyzOrnament';
import {
  IMAGES,
  Language,
  SEARCHABLE_RECORDS,
  SearchableItem,
  UI_COPY,
} from '../data/homepageData';
import { HISTORICAL_FIGURES_DATA } from '../data/figuresData';
import { HISTORICAL_WRITERS_DATA } from '../data/writersData';
import { getLocalizedPlace } from '../data/translations/placesTranslations';
import { getLocalizedFigure } from '../data/translations/figuresTranslations';
import { getLocalizedWriter } from '../data/translations/writersTranslations';
import {
  translateFigureCategory,
  translateHomepageEraTag,
  translateRegion,
  translateWriterCategory,
} from '../data/translations/taxonomyTranslations';
import { useFirebase } from '../context/FirebaseContext';
import HeritageImage from './common/HeritageImage';

interface HeroSectionProps {
  language: Language;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectSearchResult: (item: SearchableItem) => void;
  onExploreFeatures: () => void;
  onOpenTimeMachine: () => void;
  children?: React.ReactNode;
}

export default function HeroSection({
  language,
  searchQuery,
  onSearchChange,
  onSelectSearchResult,
  onExploreFeatures,
  onOpenTimeMachine,
  children,
}: HeroSectionProps) {
  const copy = UI_COPY[language];
  const { firestorePlaces, figures, writers } = useFirebase();
  const [searchFocused, setSearchFocused] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const searchablePool: SearchableItem[] = useMemo(() => {
    const dynamicItems: SearchableItem[] = [
      ...firestorePlaces.map((p) => {
        const pRu = getLocalizedPlace(p, 'RU');
        const pEn = getLocalizedPlace(p, 'EN');
        return {
          id: p.slug,
          placeSlug: p.slug,
          category: 'monuments' as const,
          title: { KG: p.name, RU: pRu.name, EN: pEn.name },
          locationOrRole: {
            KG: translateRegion(p.region, 'KG'),
            RU: translateRegion(p.region, 'RU'),
            EN: translateRegion(p.region, 'EN'),
          },
          summary: {
            KG: p.shortDescription,
            RU: pRu.shortDescription,
            EN: pEn.shortDescription,
          },
          era: p.period,
          image: p.heroImage,
        };
      }),
      ...HISTORICAL_WRITERS_DATA.map((w) => {
        const wRu = getLocalizedWriter(w, 'RU');
        const wEn = getLocalizedWriter(w, 'EN');
        return {
          id: `writer-${w.id}`,
          writerId: w.id,
          category: 'writers' as const,
          title: { KG: w.name, RU: wRu.name, EN: wEn.name },
          locationOrRole: {
            KG: `${translateWriterCategory(w.category, 'KG')} · ${w.works
              .slice(0, 2)
              .map((wk) => `«${wk.title}»`)
              .join(', ')}`,
            RU: `${translateWriterCategory(w.category, 'RU')} · ${wRu.works
              .slice(0, 2)
              .map((wk) => `«${wk.title}»`)
              .join(', ')}`,
            EN: `${translateWriterCategory(w.category, 'EN')} · ${wEn.works
              .slice(0, 2)
              .map((wk) => `"${wk.title}"`)
              .join(', ')}`,
          },
          summary: {
            KG: `${w.shortIntro} ${w.works.map((wk) => wk.title).join(', ')}`,
            RU: `${wRu.shortIntro} ${wRu.works.map((wk) => wk.title).join(', ')}`,
            EN: `${wEn.shortIntro} ${wEn.works.map((wk) => wk.title).join(', ')}`,
          },
          era: w.dates.displayRange,
          image: w.portrait,
        };
      }),
      ...HISTORICAL_FIGURES_DATA.filter(
        (fig) =>
          !HISTORICAL_WRITERS_DATA.some(
            (w) => w.id === fig.id || w.name.startsWith(fig.name)
          )
      ).map((fig) => {
        const figRu = getLocalizedFigure(fig, 'RU');
        const figEn = getLocalizedFigure(fig, 'EN');
        return {
          id: `figure-${fig.id}`,
          figureId: fig.id,
          category:
            fig.category === 'Жазуучулар жана ойчулдар'
              ? ('writers' as const)
              : ('heroes' as const),
          title: { KG: fig.name, RU: figRu.name, EN: figEn.name },
          locationOrRole: {
            KG: translateFigureCategory(fig.category, 'KG'),
            RU: translateFigureCategory(fig.category, 'RU'),
            EN: translateFigureCategory(fig.category, 'EN'),
          },
          summary: {
            KG: fig.shortIntro,
            RU: figRu.shortIntro,
            EN: figEn.shortIntro,
          },
          era: fig.period,
          image: fig.portrait,
        };
      }),
      ...figures.map((f) => ({
        id: f.slug,
        figureId: HISTORICAL_FIGURES_DATA.find((hf) => hf.id === f.slug)?.id,
        writerId: HISTORICAL_WRITERS_DATA.find((hw) => hw.id === f.slug)?.id,
        category: 'heroes' as const,
        title: { KG: f.name, RU: f.name, EN: f.name },
        locationOrRole: { KG: f.titleOrRole, RU: f.titleOrRole, EN: f.titleOrRole },
        summary: { KG: f.shortBio, RU: f.shortBio, EN: f.shortBio },
        era: f.era,
        image: f.image,
      })),
      ...writers.map((w) => ({
        id: w.slug,
        writerId: HISTORICAL_WRITERS_DATA.find((hw) => hw.id === w.slug)?.id,
        figureId: HISTORICAL_FIGURES_DATA.find((hf) => hf.id === w.slug)?.id,
        category: 'writers' as const,
        title: { KG: w.name, RU: w.name, EN: w.name },
        locationOrRole: { KG: w.role, RU: w.role, EN: w.role },
        summary: { KG: w.shortBio, RU: w.shortBio, EN: w.shortBio },
        era: w.era,
        image: w.image,
      })),
    ];

    const seenNames = new Set(dynamicItems.map((i) => i.title.KG.toLowerCase()));
    return [
      ...dynamicItems,
      ...SEARCHABLE_RECORDS.filter(
        (fallback) => !seenNames.has(fallback.title.KG.toLowerCase())
      ),
    ];
  }, [firestorePlaces, figures, writers]);

  const trimmed = searchQuery.trim().toLowerCase();
  const filteredResults = trimmed
    ? searchablePool.filter((item) => {
        const title = item.title[language].toLowerCase();
        const loc = item.locationOrRole[language].toLowerCase();
        const desc = item.summary[language].toLowerCase();
        return (
          title.includes(trimmed) ||
          loc.includes(trimmed) ||
          desc.includes(trimmed) ||
          item.title.KG.toLowerCase().includes(trimmed) ||
          item.title.RU.toLowerCase().includes(trimmed) ||
          item.title.EN.toLowerCase().includes(trimmed)
        );
      })
    : searchablePool.slice(0, 4);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(true);
    if (filteredResults.length === 1) {
      onSelectSearchResult(filteredResults[0]);
      setSearchFocused(false);
    }
  };

  return (
    <section
      aria-label={copy.heroBadge}
      className="relative w-full overflow-hidden bg-[#151416]"
    >
      {/* Hero Photography + Royal Scrims */}
      <div className="relative min-h-[600px] sm:min-h-[690px] lg:min-h-[760px] flex flex-col justify-between">
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#151416]">
          {IMAGES.royalHero && !heroImageError ? (
            <img
              src={IMAGES.royalHero}
              alt={
                language === 'RU'
                  ? 'Горы Ала-Тоо, кыргызская юрта и флаг Кыргызстана'
                  : language === 'EN'
                  ? 'Ala-Too mountains, Kyrgyz yurt, and the flag of Kyrgyzstan'
                  : 'Ала-Тоо тоолору, кыргыз боз үйү жана Кыргызстандын туусу'
              }
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onError={() => setHeroImageError(true)}
              className="w-full h-full object-cover object-center sm:object-[68%_45%] brightness-[0.98] contrast-[1.06] saturate-[1.04]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#151416] via-[#3D141B] to-[#211B1D]" />
          )}

          {/* Subtle golden Tunduk & Shyrdak ornaments */}
          <TundukWatermark className="pointer-events-none hidden md:block absolute -right-10 -top-6 w-[400px] h-[400px] lg:w-[490px] lg:h-[490px] opacity-20 mix-blend-screen" />
          <ShyrdakCorner className="pointer-events-none hidden sm:block absolute top-4 left-4 w-14 h-14 opacity-55" />

          {/* Atmospheric Royal Burgundy-Charcoal Scrims keeping mountains, yurt & flag crystal-clear */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#151416]/94 via-[#151416]/68 via-48% to-[#151416]/12" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/28 via-32% to-transparent" />
          <div className="absolute inset-0 bg-radial-[at_20%_25%] from-[#641D29]/22 via-transparent to-transparent" />
        </div>

        {/* Left Editorial Hero Column */}
        <div className="relative z-20 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-8">
          <div className="max-w-2xl">
            {/* Unboxed Architectural Eyebrow (no pill) */}
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#E0C58C] mb-4 sm:mb-5">
              <HeroBadgeEmblem className="w-4 h-4 shrink-0" />
              <span>{copy.heroBadge}</span>
              <span className="hidden sm:inline-block w-10 h-px bg-gradient-to-r from-[#C5A15B] to-transparent" />
            </div>

            {/* Large Editorial Serif Headline */}
            <h1 className="font-serif heading-hero font-bold leading-[1.06] tracking-tight text-balance">
              <span className="block text-[#E8DDC8] drop-shadow-md">
                {copy.heroTitleLine1}
              </span>
              <span className="block text-[#E0C58C] drop-shadow-md mt-1">
                {copy.heroTitleLine2}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-5 text-lead text-[#E8DDC8]/90 max-w-xl leading-relaxed drop-shadow-sm">
              {copy.heroSubtitle}
            </p>

            {/* Primary Golden Glass CTA + Secondary Burgundy Glass CTA */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreFeatures}
                className="royal-glass-btn-gold h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#E0C58C]" />
                <span>{copy.heroExploreCta}</span>
                <ArrowRight className="w-4 h-4 text-[#E0C58C]" />
              </button>

              <button
                type="button"
                onClick={onOpenTimeMachine}
                className="royal-glass-btn h-11 sm:h-12 px-5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 text-[#E8DDC8] cursor-pointer"
              >
                <History className="w-4 h-4 text-[#C5A15B]" />
                <span>{copy.heroTimeMachineCta}</span>
              </button>
            </div>

            {/* Frosted Glass Heritage Search Bar */}
            <div ref={searchBoxRef} className="relative mt-5 sm:mt-6 max-w-[560px]">
              <form
                onSubmit={handleSubmit}
                className="flex items-center h-12 sm:h-13 pl-3.5 sm:pl-4 pr-1.5 rounded-2xl bg-[#211B1D]/78 backdrop-blur-xl text-[#E8DDC8] shadow-2xl shadow-black/50 border border-[#C5A15B]/35 focus-within:border-[#E0C58C] focus-within:ring-2 focus-within:ring-[#C5A15B]/35 transition-all"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A15B] shrink-0 mr-2.5 sm:mr-3" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder={copy.searchPlaceholder}
                  aria-label={copy.searchPlaceholder}
                  className="w-full min-w-0 bg-transparent text-sm sm:text-[15px] text-[#E8DDC8] placeholder:text-[#A99F94] focus:outline-none pr-2"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label={
                      language === 'RU'
                        ? 'Очистить поиск'
                        : language === 'EN'
                        ? 'Clear search'
                        : 'Издөөнү тазалоо'
                    }
                    className="p-2 mr-1 rounded-lg text-[#A99F94] hover:text-[#E8DDC8] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label={
                    language === 'RU'
                      ? 'Искать'
                      : language === 'EN'
                      ? 'Search'
                      : 'Издөө'
                  }
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#641D29] to-[#3D141B] hover:from-[#7A2433] hover:to-[#641D29] border border-[#C5A15B]/45 active:scale-95 text-[#E0C58C] flex items-center justify-center shrink-0 shadow-md transition-all duration-150 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Interactive Dark Glass Search Results Dropdown */}
              {searchFocused && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#211B1D]/96 backdrop-blur-xl border border-[#C5A15B]/35 shadow-2xl overflow-hidden z-30">
                  <div className="px-4 py-2 text-[11px] font-mono uppercase tracking-wider text-[#C5A15B] border-b border-[#C5A15B]/15">
                    {copy.searchResultsLabel}
                  </div>
                  {filteredResults.length === 0 ? (
                    <div className="px-4 py-4 text-sm text-[#A99F94]">
                      {copy.searchNoResults}
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#C5A15B]/10 max-h-64 overflow-y-auto chat-scroll">
                      {filteredResults.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectSearchResult(item);
                              setSearchFocused(false);
                            }}
                            className="w-full px-4 py-2.5 flex items-center gap-3 text-left hover:bg-[#641D29]/30 transition-colors cursor-pointer"
                          >
                            <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-[#151416] border border-[#C5A15B]/20">
                              <HeritageImage
                                src={item.image}
                                alt={item.title[language]}
                                compact
                                icon={
                                  item.category === 'heroes'
                                    ? 'person'
                                    : item.category === 'writers'
                                    ? 'book'
                                    : 'place'
                                }
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-semibold text-[#E8DDC8] truncate">
                                {item.title[language]}
                              </div>
                              <div className="text-xs text-[#A99F94] truncate">
                                {item.locationOrRole[language]} ·{' '}
                                {translateHomepageEraTag(item.era, language)}
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#C5A15B] shrink-0" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Slot inside Hero Container: Six Ethno Royal Heritage Feature Cards */}
        <div
          id="features-grid"
          className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10 sm:pb-12"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C5A15B]">
                {copy.featuresEyebrow}
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#E8DDC8] mt-0.5">
                {copy.featuresTitle}
              </h2>
            </div>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
