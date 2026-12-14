import React, { useMemo } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import {
  Language,
  POPULAR_PLACES,
  PopularPlaceItem,
  UI_COPY,
} from '../data/homepageData';
import { useFirebase } from '../context/FirebaseContext';
import { getLocalizedPlace } from '../data/translations/placesTranslations';
import { translateRegion } from '../data/translations/taxonomyTranslations';
import HeritageImage from './common/HeritageImage';
import { ShyrdakCorner } from './KyrgyzOrnament';

interface PopularPlacesProps {
  language: Language;
  onSelectPlace: (place: PopularPlaceItem) => void;
  onViewAll: () => void;
}

function PlaceCard({
  place,
  language,
  onSelect,
}: {
  place: PopularPlaceItem;
  language: Language;
  onSelect: (place: PopularPlaceItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(place)}
      className="group relative aspect-[16/10] sm:aspect-auto sm:h-[280px] w-full rounded-2xl overflow-hidden text-left border border-[#8D6B2B]/25 dark:border-[#C5A15B]/28 bg-[#211B1D] shadow-xl shadow-black/25 hover:-translate-y-1 hover:border-[#E0C58C]/65 transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
    >
      <HeritageImage
        src={place.image}
        alt={place.title[language]}
        icon="place"
        placeholderClassName="pb-14"
        className={`w-full h-full object-cover brightness-[1.03] contrast-[1.05] saturate-[1.03] group-hover:scale-105 transition-transform duration-300 ${
          place.imageClassName ?? 'object-center'
        }`}
      />

      <ShyrdakCorner className="pointer-events-none absolute top-0 left-0 w-8 h-8 opacity-45 group-hover:opacity-80 transition-opacity" />

      {/* Warm charcoal-burgundy bottom scrim keeping upper photo crisp and bottom ivory text legible */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/40 via-44% to-transparent" />

      {/* Bottom text & glass arrow button */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs text-[#E0C58C] font-medium mb-1 drop-shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-[#C5A15B] shrink-0" />
            <span className="truncate">{place.location[language]}</span>
          </div>
          <h3 className="font-serif text-[17px] sm:text-[18px] font-bold text-[#E8DDC8] leading-snug line-clamp-2 drop-shadow-sm">
            {place.title[language]}
          </h3>
          <p className="mt-0.5 text-[11.5px] text-[#A99F94] line-clamp-1">
            {place.description[language]}
          </p>
        </div>

        <span className="w-8 h-8 rounded-xl bg-[#151416]/65 backdrop-blur-md border border-[#C5A15B]/45 text-[#E0C58C] flex items-center justify-center shrink-0 group-hover:bg-[#641D29] group-hover:border-[#E0C58C] group-hover:translate-x-0.5 transition-all duration-200">
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </button>
  );
}

export default function PopularPlaces({
  language,
  onSelectPlace,
  onViewAll,
}: PopularPlacesProps) {
  const copy = UI_COPY[language];
  const { firestorePlaces } = useFirebase();

  const displayPlaces: PopularPlaceItem[] = useMemo(() => {
    if (firestorePlaces.length === 0) {
      return POPULAR_PLACES;
    }
    const featured = firestorePlaces.filter((p) => p.featured);
    const pool = (featured.length > 0 ? featured : firestorePlaces).slice(0, 3);
    return pool.map((p) => {
      const pRu = getLocalizedPlace(p, 'RU');
      const pEn = getLocalizedPlace(p, 'EN');
      return {
        id: p.slug,
        title: { KG: p.name, RU: pRu.name, EN: pEn.name },
        location: {
          KG: translateRegion(p.region, 'KG'),
          RU: translateRegion(p.region, 'RU'),
          EN: translateRegion(p.region, 'EN'),
        },
        era: p.period,
        description: {
          KG: p.shortDescription,
          RU: pRu.shortDescription,
          EN: pEn.shortDescription,
        },
        image: p.heroImage,
        imageClassName: p.heroImageClassName,
      };
    });
  }, [firestorePlaces]);

  return (
    <div id="popular-places" className="flex flex-col">
      {/* Header row */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0"
          />
          <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8] tracking-tight">
            {copy.popularTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="royal-glass-btn px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer"
        >
          <span>{copy.viewAll}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#C5A15B]" />
        </button>
      </div>

      {/* 3 Visual Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {displayPlaces.map((place) => (
          <PlaceCard
            key={place.id}
            place={place}
            language={language}
            onSelect={onSelectPlace}
          />
        ))}
      </div>
    </div>
  );
}
