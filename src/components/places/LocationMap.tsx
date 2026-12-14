import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { HistoricalPlaceDetail } from '../../data/placesData';
import { getLocalizedPlace } from '../../data/translations/placesTranslations';
import { translateRegion } from '../../data/translations/taxonomyTranslations';
import { useFirebase } from '../../context/FirebaseContext';
import { useLanguage } from '../../context/LanguageContext';
import KyrgyzstanLeafletMap from '../map/KyrgyzstanLeafletMap';

interface LocationMapProps {
  currentPlace: HistoricalPlaceDetail;
  onSelectPlace: (slug: string) => void;
}

export default function LocationMap({
  currentPlace,
  onSelectPlace,
}: LocationMapProps) {
  const { places } = useFirebase();
  const { language, t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState<string>('Бардыгы');
  const localizedPlace = getLocalizedPlace(currentPlace, language);

  const geoTitle =
    language === 'RU'
      ? 'Географические данные'
      : language === 'EN'
        ? 'Geographic Details'
        : 'Географиялык маалымат';

  const nearestCityLabel =
    language === 'RU'
      ? 'Ближайший город'
      : language === 'EN'
        ? 'Nearest City/Settlement'
        : 'Жакын шаар / айыл';

  const directionLabel =
    language === 'RU'
      ? 'Маршрут и ориентир'
      : language === 'EN'
        ? 'Directions'
        : 'Багыт';

  const mapTip =
    language === 'RU'
      ? 'Нажмите на маркер любого объекта на карте, чтобы увидеть фото, краткую справку и перейти на его страницу.'
      : language === 'EN'
        ? 'Click any monument marker on the map to view its photo, summary, and open the full details page.'
        : 'Картадагы башка тарыхый жайлардын белгисин басып, сүрөтү, кыскача маалыматы жана «Толук маалымат» баскычы аркылуу алардын баракчасына өтө аласыз.';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Real Leaflet + GeoJSON + OpenStreetMap Kyrgyzstan Map */}
      <div className="lg:col-span-8">
        <KyrgyzstanLeafletMap
          places={places}
          currentPlace={localizedPlace}
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
          onSelectPlace={onSelectPlace}
          heightClassName="h-[300px] sm:h-[430px]"
          showRegionLegend={true}
        />
      </div>

      {/* Location Coordinates & Quick Details Card */}
      <div className="lg:col-span-4 rounded-2xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 bg-[#FFFDF9] dark:bg-[#211B1D] p-5 sm:p-6 shadow-xl flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C] mb-2">
            <MapPin className="w-4 h-4 text-[#C5A15B]" />
            <span>{geoTitle}</span>
          </div>

          <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
            {localizedPlace.name}
          </h3>
          <p className="mt-1.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
            {localizedPlace.location}
          </p>

          <dl className="mt-5 divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/15 text-sm">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="text-[#645952] dark:text-[#A99F94] text-xs">{t.common.region}</dt>
              <dd className="font-semibold text-[#241B19] dark:text-[#E8DDC8] text-right">
                {translateRegion(localizedPlace.region, language)}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="text-[#645952] dark:text-[#A99F94] text-xs">{t.places.coordinates}</dt>
              <dd className="font-mono text-xs font-semibold text-[#641D29] dark:text-[#E0C58C] tabular-nums">
                {localizedPlace.coordinates.latLabel}, {localizedPlace.coordinates.lngLabel}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="text-[#645952] dark:text-[#A99F94] text-xs">{nearestCityLabel}</dt>
              <dd className="font-medium text-[#241B19] dark:text-[#E8DDC8] text-right text-xs">
                {localizedPlace.coordinates.nearestCity}
              </dd>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-2">
              <dt className="text-[#645952] dark:text-[#A99F94] text-xs">{directionLabel}</dt>
              <dd className="font-medium text-[#645952] dark:text-[#A99F94] text-right text-xs">
                {localizedPlace.coordinates.distanceNote}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 text-xs text-[#645952] dark:text-[#A99F94] leading-relaxed">
          {mapTip}
        </div>
      </div>
    </div>
  );
}
