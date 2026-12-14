import React, { useMemo, useState } from 'react';
import { MapPin, ArrowRight, Search, Compass, X, Glasses } from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import { OymokDivider } from '../components/KyrgyzOrnament';
import HeritageImage from '../components/common/HeritageImage';
import Tour360ViewerModal from '../components/tour360/Tour360ViewerModal';
import {
  HistoricalPlaceDetail,
  PLACE_REGIONS,
} from '../data/placesData';
import { getLocalizedPlace } from '../data/translations/placesTranslations';
import { translateRegion } from '../data/translations/taxonomyTranslations';
import { useFirebase } from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';

interface HistoricalPlacesCatalogPageProps {
  onGoHome: () => void;
  onSelectPlace: (slug: string) => void;
}

function CatalogCard({
  place,
  regionLabel,
  onSelect,
  onOpen360,
  view360Label,
  moreInfoLabel,
}: {
  place: HistoricalPlaceDetail;
  regionLabel: string;
  onSelect: (slug: string) => void;
  onOpen360: (place: HistoricalPlaceDetail) => void;
  view360Label: string;
  moreInfoLabel: string;
}) {
  return (
    <article className="group rounded-2xl overflow-hidden royal-glass hover:shadow-xl hover:-translate-y-1 hover:border-[#C5A15B]/70 transition-all duration-200 flex flex-col">
      {/* Authentic Photograph */}
      <button
        type="button"
        onClick={() => onSelect(place.slug)}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#151416] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
      >
        <HeritageImage
          src={place.heroImage}
          alt={place.name}
          icon="place"
          placeholderClassName="pb-6"
          className={`w-full h-full object-cover brightness-[1.06] contrast-[1.04] group-hover:scale-105 transition-transform duration-500 ${
            place.heroImageClassName ?? 'object-center'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/80 via-[#151416]/15 to-transparent" />

        {/* Region label over bottom-left of image */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8DDC8] drop-shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-[#E0C58C] shrink-0" />
            <span className="truncate">{regionLabel}</span>
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#8D6B2B] dark:text-[#C5A15B] mb-1.5 truncate">
            {place.period}
          </div>

          <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug line-clamp-2 overflow-wrap-anywhere">
            <button
              type="button"
              onClick={() => onSelect(place.slug)}
              className="text-left hover:text-[#641D29] dark:hover:text-[#E0C58C] transition-colors cursor-pointer"
            >
              {place.name}
            </button>
          </h2>

          <p className="mt-2.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
            {place.shortDescription}
          </p>

          <div className="mt-3 text-xs text-[#645952] dark:text-[#A99F94] flex items-start gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#641D29] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <span className="line-clamp-2">{place.location}</span>
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => onOpen360(place)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl royal-glass-btn active:scale-[0.98] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Glasses className="w-4 h-4 text-[#8D6B2B] dark:text-[#E0C58C]" />
            <span>{view360Label}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelect(place.slug)}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl royal-glass-btn-gold active:scale-[0.98] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{moreInfoLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function HistoricalPlacesCatalogPage({
  onGoHome,
  onSelectPlace,
}: HistoricalPlacesCatalogPageProps) {
  const { places, dataLoading } = useFirebase();
  const { language, t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [active360Place, setActive360Place] = useState<HistoricalPlaceDetail | null>(null);

  const localizedPlaces = useMemo(
    () => places.map((p) => getLocalizedPlace(p, language)),
    [places, language]
  );

  const availableRegions = useMemo(() => {
    const base: string[] = PLACE_REGIONS.filter((r) => r !== 'Бардыгы');
    places.forEach((p) => {
      if (p.region && p.region !== 'Бардыгы' && !base.includes(p.region)) {
        base.push(p.region);
      }
    });
    return base;
  }, [places]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPlaces = localizedPlaces.filter((place) => {
    const localizedRegion = translateRegion(place.region, language);
    const matchesRegion = selectedRegion === 'ALL' || place.region === selectedRegion;
    const matchesSearch =
      !normalizedQuery ||
      place.name.toLowerCase().includes(normalizedQuery) ||
      place.region.toLowerCase().includes(normalizedQuery) ||
      localizedRegion.toLowerCase().includes(normalizedQuery) ||
      place.location.toLowerCase().includes(normalizedQuery) ||
      place.shortDescription.toLowerCase().includes(normalizedQuery);
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumbs + Back Button */}
      <Breadcrumbs
        items={[
          { label: t.common.home, onClick: onGoHome },
          { label: t.places.catalogTitle },
        ]}
        backLabel={t.common.back}
        onBack={onGoHome}
      />

      {/* Editorial Catalog Header */}
      <div className="mt-7 pb-6 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
        <div className="flex items-center gap-2.5 mb-2">
          <span
            aria-hidden="true"
            className="w-[3px] h-6 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0"
          />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
            {t.places.catalogEyebrow}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <h1 className="font-serif heading-page font-bold text-[#241B19] dark:text-[#E8DDC8] leading-[1.12] tracking-tight text-balance">
              {t.places.catalogTitle}
            </h1>
            <p className="mt-2.5 text-lead text-[#645952] dark:text-[#A99F94] max-w-2xl leading-relaxed">
              {t.places.catalogSubtitle}
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.places.searchPlaceholder}
              aria-label={t.places.catalogTitle}
              className="w-full h-10 pl-10 pr-9 rounded-xl text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] placeholder:text-[#645952]/70 dark:placeholder:text-[#A99F94]/70 border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.common.clearFilters}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedRegion('ALL')}
            className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
              selectedRegion === 'ALL'
                ? 'royal-glass-btn-gold'
                : 'royal-glass text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]/60'
            }`}
          >
            {t.common.all}
          </button>
          {availableRegions.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'royal-glass-btn-gold'
                    : 'royal-glass text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]/60'
                }`}
              >
                {translateRegion(region, language)}
              </button>
            );
          })}
          {dataLoading && (
            <span className="text-xs text-[#645952] dark:text-[#A99F94] ml-2">
              {t.common.loading}
            </span>
          )}
        </div>
      </div>

      {/* Catalog Grid */}
      {filteredPlaces.length === 0 ? (
        <div className="py-16 text-center rounded-2xl royal-glass mt-8">
          <p className="text-base font-medium text-[#241B19] dark:text-[#E8DDC8]">
            {t.common.noResults}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedRegion('ALL');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 rounded-xl royal-glass-btn-gold text-xs font-semibold cursor-pointer"
          >
            {t.places.allPlacesBtn}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaces.map((place) => (
            <CatalogCard
              key={place.slug}
              place={place}
              regionLabel={translateRegion(place.region, language)}
              onSelect={onSelectPlace}
              onOpen360={setActive360Place}
              view360Label={t.places.view360Btn}
              moreInfoLabel={t.places.moreInfoBtn}
            />
          ))}
        </div>
      )}

      <OymokDivider className="mt-12" />

      {active360Place && (() => {
        const localized360 = getLocalizedPlace(active360Place, language);
        return (
          <Tour360ViewerModal
            open={Boolean(active360Place)}
            placeName={localized360.name}
            subtitle={`${translateRegion(localized360.region, language)} · ${localized360.period}`}
            tour360={localized360.tour360}
            language={language}
            onClose={() => setActive360Place(null)}
          />
        );
      })()}
    </div>
  );
}

