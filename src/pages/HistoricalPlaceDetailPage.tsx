import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Clock,
  Landmark,
  Award,
  ArrowRight,
  Compass,
  Glasses,
} from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import PhotoGallery from '../components/places/PhotoGallery';
import LocationMap from '../components/places/LocationMap';
import Tour360Section from '../components/places/Tour360Section';
import Tour360ViewerModal from '../components/tour360/Tour360ViewerModal';
import HeritageImage from '../components/common/HeritageImage';
import { OymokDivider } from '../components/KyrgyzOrnament';
import {
  HistoricalPlaceDetail,
} from '../data/placesData';
import { getLocalizedPlace } from '../data/translations/placesTranslations';
import { translateRegion } from '../data/translations/taxonomyTranslations';
import { useFirebase } from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';

interface HistoricalPlaceDetailPageProps {
  place: HistoricalPlaceDetail;
  onGoHome: () => void;
  onGoCatalog: () => void;
  onSelectPlace: (slug: string) => void;
}

export default function HistoricalPlaceDetailPage({
  place,
  onGoHome,
  onGoCatalog,
  onSelectPlace,
}: HistoricalPlaceDetailPageProps) {
  const { places } = useFirebase();
  const { language, t } = useLanguage();
  const [tourModalOpen, setTourModalOpen] = useState(false);

  useEffect(() => {
    setTourModalOpen(false);
  }, [place.slug]);

  const localizedPlace = getLocalizedPlace(place, language);
  const localizedRegion = translateRegion(localizedPlace.region, language);
  const otherPlaces = places
    .filter((item) => item.slug !== place.slug)
    .slice(0, 3)
    .map((item) => getLocalizedPlace(item, language));

  return (
    <article className="pb-14">
      {/* 1. Large Hero Photograph + Breadcrumbs + Place Title & Region */}
      <section className="relative min-h-[320px] sm:min-h-[450px] lg:min-h-[500px] w-full overflow-hidden flex flex-col justify-between bg-[#151416]">
        <div className="absolute inset-0 z-0">
          <HeritageImage
            src={place.heroImage}
            alt={place.name}
            icon="place"
            loading="eager"
            fetchPriority="high"
            placeholderClassName="pb-20"
            className={`w-full h-full object-cover brightness-[1.06] contrast-[1.05] ${
              place.heroImageClassName ?? 'object-center'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#151416]/75 via-[#3D141B]/25 to-[#151416]/95" />
        </div>

        {/* Top Breadcrumbs + Back Button */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
          <Breadcrumbs
            items={[
              { label: t.common.home, onClick: onGoHome },
              { label: t.places.catalogTitle, onClick: onGoCatalog },
              { label: place.name },
            ]}
            backLabel={t.common.back}
            onBack={onGoCatalog}
            variant="overlay"
          />
        </div>

        {/* Bottom Hero Identity + Prominent 360° CTA */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-7 sm:pb-11 pt-10 sm:pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#E8DDC8] mb-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#E0C58C]" />
                  {localizedRegion}
                </span>
                <span aria-hidden="true" className="text-[#C5A15B]/60">·</span>
                <span>{place.period}</span>
                {place.unescoInfo && (
                  <>
                    <span aria-hidden="true" className="text-[#C5A15B]/60">·</span>
                    <span className="text-[#E0C58C]">{t.places.unescoTag}</span>
                  </>
                )}
              </div>

              <h1 className="font-serif heading-detail-hero font-bold text-[#F6F1E7] leading-[1.08] tracking-tight drop-shadow-md text-balance">
                {place.name}
              </h1>

              <p className="mt-3 text-lead text-[#E8DDC8]/90 leading-relaxed max-w-2xl">
                {place.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setTourModalOpen(true)}
                className="royal-glass-btn-gold min-h-[46px] px-5 sm:px-6 py-3 rounded-xl text-sm sm:text-[15px] font-bold tracking-wide inline-flex items-center gap-2.5 shadow-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0C58C]"
              >
                <Glasses className="w-5 h-5 text-[#E0C58C]" />
                <span>{t.places.view360Btn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Museum Metadata Strip */}
      <section className="border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#FFFDF9] dark:bg-[#211B1D]/80 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {t.places.regionAddress}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {localizedRegion}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {t.places.periodEra}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {place.period}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Landmark className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {t.places.mainCharacteristics}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {place.dimensionsOrElevation}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Compass className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {t.places.coordinates}
              </div>
              <div className="font-mono font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5 tabular-nums">
                {place.coordinates.latLabel}, {place.coordinates.lngLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-12 sm:space-y-14">
        {/* 4, 5, 6, 7: Historical Background, Construction Period, Cultural Significance & Interesting Facts */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Editorial Reading Column */}
          <div className="lg:col-span-7 space-y-9">
            {/* Historical Background */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span aria-hidden="true" className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0" />
                <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]">
                  {t.places.backgroundTitle}
                </h2>
              </div>
              <div className="space-y-4 max-w-prose text-[15px] sm:text-base text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-[1.78]">
                {place.background.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Construction Date / Period & Cultural Significance */}
            <div className="pt-6 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 space-y-6">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-2.5">
                  {t.places.periodSignificanceTitle}
                </h3>
                <p className="max-w-prose text-[15px] sm:text-base text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                  {place.period}. {place.dimensionsOrElevation}.
                  {place.unescoInfo ? ` ${place.unescoInfo}.` : ''}
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-2.5 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0" />
                  <span>{t.places.culturalSignificanceTitle}</span>
                </h3>
                <div className="space-y-3.5 max-w-prose text-[15px] sm:text-base text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-[1.78]">
                  {place.significance.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interesting Historical Facts */}
          <aside className="lg:col-span-5 rounded-2xl royal-glass p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-5">
              <span aria-hidden="true" className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0" />
              <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]">
                {t.places.factsTitle}
              </h2>
            </div>

            <ol className="space-y-4 divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12">
              {place.facts.map((fact, idx) => (
                <li key={idx} className={idx > 0 ? 'pt-4' : ''}>
                  <div className="flex items-start gap-3.5">
                    <span className="font-serif text-base font-bold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}.
                    </span>
                    <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      {fact}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <OymokDivider />

        {/* 8. Photo Gallery */}
        <section aria-labelledby="gallery-heading">
          <div className="flex items-center gap-2.5 mb-5">
            <span aria-hidden="true" className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0" />
            <h2
              id="gallery-heading"
              className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]"
            >
              {t.places.galleryTitle}
            </h2>
          </div>
          <PhotoGallery items={place.gallery} placeName={place.name} />
        </section>

        {/* 9. Map showing the location */}
        <section aria-labelledby="map-heading">
          <div className="flex items-center gap-2.5 mb-5">
            <span aria-hidden="true" className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0" />
            <h2
              id="map-heading"
              className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]"
            >
              {t.places.mapLocationTitle}
            </h2>
          </div>
          <LocationMap currentPlace={place} onSelectPlace={onSelectPlace} />
        </section>

        {/* 10. 360-degree Virtual Tour Section */}
        <section aria-labelledby="tour360-heading">
          <div className="flex items-center gap-2.5 mb-5">
            <span aria-hidden="true" className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0" />
            <h2
              id="tour360-heading"
              className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]"
            >
              {t.places.virtualTourTitle}
            </h2>
          </div>
          <Tour360Section
            placeName={localizedPlace.name}
            subtitle={`${localizedRegion} · ${localizedPlace.period}`}
            tour360={localizedPlace.tour360}
            onOpenViewer={() => setTourModalOpen(true)}
          />
        </section>

        {/* Other Historical Places Strip */}
        <section className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0" />
              <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]">
                {t.places.otherPlacesTitle}
              </h2>
            </div>

            <button
              type="button"
              onClick={onGoCatalog}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#8D6B2B] dark:text-[#E0C58C] hover:text-[#641D29] dark:hover:text-[#F6F1E7] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t.places.allPlacesBtn}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherPlaces.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onSelectPlace(item.slug)}
                className="group relative aspect-[16/10] sm:aspect-auto sm:h-[190px] rounded-xl overflow-hidden text-left border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 bg-[#211B1D] shadow-md hover:-translate-y-1 hover:shadow-xl hover:border-[#C5A15B]/70 transition-all duration-200 cursor-pointer"
              >
                <HeritageImage
                  src={item.heroImage}
                  alt={item.name}
                  icon="place"
                  placeholderClassName="pb-10"
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                    item.heroImageClassName ?? 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/90 via-[#151416]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs text-[#E0C58C] truncate">
                      {translateRegion(item.region, language)}
                    </div>
                    <div className="font-serif text-base font-bold text-[#F6F1E7] truncate">
                      {item.name}
                    </div>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#151416]/70 border border-[#C5A15B]/45 text-[#E0C58C] flex items-center justify-center shrink-0 group-hover:bg-[#641D29] group-hover:border-[#E0C58C] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <Tour360ViewerModal
        open={tourModalOpen}
        placeName={localizedPlace.name}
        subtitle={`${localizedRegion} · ${localizedPlace.period}`}
        tour360={localizedPlace.tour360}
        language={language}
        onClose={() => setTourModalOpen(false)}
      />
    </article>
  );
}
