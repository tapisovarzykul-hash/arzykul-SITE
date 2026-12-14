import React, { useMemo, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import KyrgyzstanLeafletMap from '../components/map/KyrgyzstanLeafletMap';
import HeritageImage from '../components/common/HeritageImage';
import { OymokDivider } from '../components/KyrgyzOrnament';
import { useFirebase } from '../context/FirebaseContext';
import { useLanguage } from '../context/LanguageContext';
import { HistoricalPlaceDetail } from '../data/placesData';
import { getLocalizedPlace } from '../data/translations/placesTranslations';
import { translateRegion } from '../data/translations/taxonomyTranslations';

interface InteractiveMapPageProps {
  onGoHome: () => void;
  onSelectPlace: (slug: string) => void;
}

export default function InteractiveMapPage({
  onGoHome,
  onSelectPlace,
}: InteractiveMapPageProps) {
  const { places, dataLoading } = useFirebase();
  const { language, t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string>('Бардыгы');
  const [focusedSlug, setFocusedSlug] = useState<string | undefined>(undefined);

  const mapPageCopy =
    language === 'RU'
      ? {
          breadcrumb: 'Интерактивная карта',
          sidebarTitle: 'Исторические объекты',
          shownSuffix: 'объектов показано',
          emptyRegion: 'В этой области исторические объекты пока не зарегистрированы.',
          showAllRegions: 'Показать все области',
        }
      : language === 'EN'
        ? {
            breadcrumb: 'Interactive Map',
            sidebarTitle: 'Historical Sites',
            shownSuffix: 'historical sites shown',
            emptyRegion: 'No historical sites are currently registered in this region.',
            showAllRegions: 'Show all regions',
          }
        : {
            breadcrumb: 'Интерактивдүү карта',
            sidebarTitle: 'Тарыхый объекттер',
            shownSuffix: 'тарыхый жай көрсөтүлүүдө',
            emptyRegion: 'Бул облуста азырынча тарыхый объект каттала элек.',
            showAllRegions: 'Бардык облустарды көрүү',
          };

  const localizedPlaces = useMemo(
    () => places.map((p) => getLocalizedPlace(p, language)),
    [places, language]
  );

  const visiblePlaces = useMemo(() => {
    if (selectedRegion === 'Бардыгы') return localizedPlaces;
    return localizedPlaces.filter((p) => p.region === selectedRegion);
  }, [localizedPlaces, selectedRegion]);

  const focusedPlace: HistoricalPlaceDetail | undefined = useMemo(() => {
    if (focusedSlug) {
      return localizedPlaces.find((p) => p.slug === focusedSlug);
    }
    return undefined;
  }, [localizedPlaces, focusedSlug]);

  return (
    <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <Breadcrumbs
        items={[
          { label: t.common.home, onClick: onGoHome },
          { label: mapPageCopy.breadcrumb },
        ]}
        backLabel={t.common.back}
        onBack={onGoHome}
      />

      {/* Header */}
      <div className="mt-7 pb-6 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
        <div className="flex items-center gap-2.5 mb-2">
          <span aria-hidden="true" className="w-[3px] h-6 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
            {t.map.eyebrow}
          </span>
        </div>

        <h1 className="font-serif heading-page font-bold text-[#241B19] dark:text-[#E8DDC8] leading-[1.12] tracking-tight text-balance">
          {t.map.title}
        </h1>
        <p className="mt-2.5 text-lead text-[#645952] dark:text-[#A99F94] max-w-3xl leading-relaxed">
          {t.map.subtitle}
        </p>
      </div>

      {/* Main Map + Right Historical Sites List */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <KyrgyzstanLeafletMap
            places={places}
            currentPlace={focusedPlace}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
            onSelectPlace={onSelectPlace}
            onFocusPlace={setFocusedSlug}
            heightClassName="h-[330px] sm:h-[500px] lg:h-[560px]"
            showRegionLegend={true}
          />
        </div>

        {/* Sidebar Historical Locations */}
        <aside className="lg:col-span-4 rounded-2xl royal-glass p-4 sm:p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#8D6B2B]/15 dark:border-[#C5A15B]/12">
            <div>
              <h2 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8]">
                {selectedRegion === 'Бардыгы'
                  ? mapPageCopy.sidebarTitle
                  : translateRegion(selectedRegion, language)}
              </h2>
              <p className="text-xs text-[#645952] dark:text-[#A99F94]">
                {visiblePlaces.length} {mapPageCopy.shownSuffix}
              </p>
            </div>
            {selectedRegion !== 'Бардыгы' && (
              <button
                type="button"
                onClick={() => {
                  setSelectedRegion('Бардыгы');
                  setFocusedSlug(undefined);
                }}
                className="text-xs font-semibold text-[#641D29] dark:text-[#E0C58C] hover:underline cursor-pointer"
              >
                {t.common.all}
              </button>
            )}
          </div>

          {dataLoading && places.length === 0 ? (
            <p className="text-sm text-[#645952] dark:text-[#A99F94] py-6 text-center">
              {t.common.loading}
            </p>
          ) : visiblePlaces.length === 0 ? (
            <div className="py-6 text-center space-y-2">
              <p className="text-sm text-[#645952] dark:text-[#A99F94]">
                {mapPageCopy.emptyRegion}
              </p>
              <button
                type="button"
                onClick={() => setSelectedRegion('Бардыгы')}
                className="px-3.5 py-1.5 rounded-xl royal-glass-btn-gold text-xs font-semibold cursor-pointer"
              >
                {mapPageCopy.showAllRegions}
              </button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[420px] lg:max-h-[500px] overflow-y-auto pr-1 chat-scroll">
              {visiblePlaces.map((place) => {
                const isFocused = focusedSlug === place.slug;
                return (
                  <div
                    key={place.slug}
                    onClick={() => setFocusedSlug(place.slug)}
                    className={`rounded-xl border p-3 transition-all cursor-pointer flex gap-3 items-start ${
                      isFocused
                        ? 'border-[#C5A15B] bg-[#641D29]/10 dark:bg-[#641D29]/30'
                        : 'border-[#8D6B2B]/20 dark:border-[#C5A15B]/16 bg-[#FFFDF9]/50 dark:bg-[#151416]/50 hover:border-[#C5A15B]/55'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#151416] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20">
                      <HeritageImage
                        src={place.heroImage}
                        alt={place.name}
                        compact
                        icon="place"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-[#8D6B2B] dark:text-[#C5A15B]">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">
                          {translateRegion(place.region, language)}
                        </span>
                      </div>
                      <h3 className="font-serif text-sm font-bold text-[#241B19] dark:text-[#E8DDC8] truncate mt-0.5">
                        {place.name}
                      </h3>
                      <p className="text-xs text-[#645952] dark:text-[#A99F94] line-clamp-2 mt-0.5">
                        {place.shortDescription}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPlace(place.slug);
                        }}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#641D29] dark:text-[#E0C58C] hover:underline cursor-pointer"
                      >
                        <span>{t.common.learnMore}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>

      <OymokDivider className="mt-12" />
    </div>
  );
}
