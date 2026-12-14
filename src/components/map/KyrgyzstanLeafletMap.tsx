import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  GeoJSON,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  ZoomControl,
  useMap,
} from 'react-leaflet';
import type { Feature, Geometry } from 'geojson';
import { ArrowRight, Compass, MapPin, RotateCcw } from 'lucide-react';
import { HistoricalPlaceDetail } from '../../data/placesData';
import { getLocalizedPlace } from '../../data/translations/placesTranslations';
import {
  translateCityName,
  translateCitySubtitle,
  translateRegion,
} from '../../data/translations/taxonomyTranslations';
import { useLanguage } from '../../context/LanguageContext';
import {
  KYRGYZSTAN_ADM0,
  KYRGYZSTAN_ADM1,
  KYRGYZSTAN_BOUNDS,
  MAJOR_CITIES,
  ORDERED_REGIONS,
  REGION_META_BY_ISO,
  RegionMeta,
  RegionProperties,
} from '../../data/kyrgyzstanMapData';

interface KyrgyzstanLeafletMapProps {
  places: HistoricalPlaceDetail[];
  currentPlace?: HistoricalPlaceDetail;
  selectedRegion?: string;
  onSelectRegion?: (regionName: string) => void;
  onSelectPlace: (slug: string) => void;
  onFocusPlace?: (slug: string) => void;
  heightClassName?: string;
  showRegionLegend?: boolean;
  focusTarget?: {
    lat: number;
    lng: number;
    slug?: string;
    signal: number;
  } | null;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createPlaceMarkerIcon(name: string, isActive: boolean): L.DivIcon {
  const safeName = escapeHtml(name);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: isActive ? [34, 34] : [26, 26],
    iconAnchor: isActive ? [17, 34] : [13, 26],
    popupAnchor: [0, isActive ? -32 : -24],
    html: `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center;">
        ${
          isActive
            ? '<span style="position:absolute;top:-5px;left:50%;transform:translateX(-50%);width:44px;height:44px;border-radius:9999px;background:rgba(197,161,91,0.24);border:1.5px solid rgba(224,197,140,0.7);"></span>'
            : ''
        }
        <div style="
          position:relative;
          width:${isActive ? 32 : 24}px;
          height:${isActive ? 32 : 24}px;
          border-radius:9999px 9999px 9999px 2px;
          transform:rotate(-45deg);
          background:${isActive ? '#641D29' : '#211B1D'};
          border:2.5px solid #E0C58C;
          box-shadow:0 6px 14px rgba(0,0,0,0.45);
          display:flex;
          align-items:center;
          justify-content:center;
        ">
          <span style="
            width:${isActive ? 10 : 8}px;
            height:${isActive ? 10 : 8}px;
            border-radius:9999px;
            background:${isActive ? '#E8DDC8' : '#C5A15B'};
          "></span>
        </div>
        <span style="
          margin-top:4px;
          padding:2px 7px;
          border-radius:6px;
          background:${isActive ? '#641D29' : 'rgba(21,20,22,0.92)'};
          color:#E8DDC8;
          border:1px solid ${isActive ? '#E0C58C' : 'rgba(197,161,91,0.4)'};
          font-size:${isActive ? 11 : 10}px;
          font-weight:700;
          white-space:nowrap;
          box-shadow:0 2px 6px rgba(0,0,0,0.28);
        ">${safeName}</span>
      </div>
    `,
  });
}

function createCityIcon(name: string, isCapital: boolean): L.DivIcon {
  const safeName = escapeHtml(name);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -10],
    html: `
      <div style="position:relative;display:flex;align-items:center;gap:5px;white-space:nowrap;">
        <span style="
          width:${isCapital ? 13 : 11}px;
          height:${isCapital ? 13 : 11}px;
          border-radius:9999px;
          background:#E8DDC8;
          border:${isCapital ? '3.5px solid #641D29' : '3px solid #211B1D'};
          box-shadow:0 2px 6px rgba(0,0,0,0.35);
          flex-shrink:0;
        "></span>
        <span style="
          padding:1px 6px;
          border-radius:5px;
          background:rgba(21,20,22,0.9);
          color:#E0C58C;
          border:1px solid rgba(197,161,91,0.35);
          font-size:11px;
          font-weight:700;
          letter-spacing:0.01em;
          box-shadow:0 2px 6px rgba(0,0,0,0.25);
        ">${safeName}</span>
      </div>
    `,
  });
}

function createRegionLabelIcon(name: string): L.DivIcon {
  const safeName = escapeHtml(name);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [120, 20],
    iconAnchor: [60, 10],
    html: `
      <div style="
        text-align:center;
        font-size:11px;
        font-weight:700;
        color:#241B19;
        text-shadow:0 1px 3px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.95);
        letter-spacing:0.02em;
        pointer-events:none;
        white-space:nowrap;
      ">${safeName}</div>
    `,
  });
}

function MapViewportController({
  currentPlace,
  selectedRegionMeta,
  resetSignal,
  focusTarget,
}: {
  currentPlace?: HistoricalPlaceDetail;
  selectedRegionMeta?: RegionMeta | null;
  resetSignal: number;
  focusTarget?: {
    lat: number;
    lng: number;
    slug?: string;
    signal: number;
  } | null;
}) {
  const map = useMap();
  const initialRef = useRef(true);

  useEffect(() => {
    if (resetSignal > 0) {
      map.flyToBounds(KYRGYZSTAN_BOUNDS, { padding: [24, 24], duration: 0.7 });
    }
  }, [map, resetSignal]);

  useEffect(() => {
    if (selectedRegionMeta) {
      map.flyTo([selectedRegionMeta.centerLat, selectedRegionMeta.centerLng], 8, {
        duration: 0.7,
      });
    }
  }, [map, selectedRegionMeta]);

  useEffect(() => {
    if (focusTarget && focusTarget.signal > 0) {
      map.flyTo([focusTarget.lat, focusTarget.lng], 11, {
        duration: 0.8,
      });
    }
  }, [map, focusTarget]);

  useEffect(() => {
    if (currentPlace) {
      const { lat, lng } = currentPlace.coordinates;
      if (initialRef.current) {
        initialRef.current = false;
        map.setView([lat, lng], 8, { animate: false });
      } else {
        map.flyTo([lat, lng], 9, { duration: 0.7 });
      }
    } else if (initialRef.current) {
      initialRef.current = false;
      map.fitBounds(KYRGYZSTAN_BOUNDS, { padding: [22, 22] });
    }
  }, [map, currentPlace]);

  return null;
}

export default function KyrgyzstanLeafletMap({
  places,
  currentPlace,
  selectedRegion = 'Бардыгы',
  onSelectRegion,
  onSelectPlace,
  onFocusPlace,
  heightClassName = 'h-[400px] sm:h-[460px]',
  showRegionLegend = true,
  focusTarget = null,
}: KyrgyzstanLeafletMapProps) {
  const { language, t } = useLanguage();
  const mapCopy =
    language === 'RU'
      ? {
          title: 'Точная географическая карта Кыргызской Республики',
          allKyrgyzstan: 'Весь Кыргызстан',
          citySuffix: 'г.',
          noPhoto: 'Фотография пока недоступна',
          regionsLabel: '7 областей:',
        }
      : language === 'EN'
        ? {
            title: 'Geographical Map of the Kyrgyz Republic',
            allKyrgyzstan: 'All Kyrgyzstan',
            citySuffix: 'City',
            noPhoto: 'Image not yet available',
            regionsLabel: '7 Regions:',
          }
        : {
            title: 'Кыргыз Республикасынын так географиялык картасы',
            allKyrgyzstan: 'Бүткүл Кыргызстан',
            citySuffix: 'шаары',
            noPhoto: 'Сүрөт азырынча жеткиликтүү эмес',
            regionsLabel: '7 облус:',
          };

  const [resetSignal, setResetSignal] = useState(0);
  const [activeMarkerSlug, setActiveMarkerSlug] = useState<string | undefined>(
    currentPlace?.slug
  );

  useEffect(() => {
    if (currentPlace?.slug) {
      setActiveMarkerSlug(currentPlace.slug);
    }
  }, [currentPlace?.slug]);

  useEffect(() => {
    if (focusTarget?.slug) {
      setActiveMarkerSlug(focusTarget.slug);
    }
  }, [focusTarget]);

  const selectedRegionMeta = useMemo(
    () =>
      ORDERED_REGIONS.find((r) => r.kyrgyzName === selectedRegion) ?? null,
    [selectedRegion]
  );

  const regionStyle = (feature?: Feature<Geometry, RegionProperties>) => {
    const iso = feature?.properties?.shapeISO ?? '';
    const meta = REGION_META_BY_ISO[iso];
    const isSelected = meta && selectedRegion === meta.kyrgyzName;
    return {
      color: meta?.borderColor ?? '#475569',
      weight: isSelected ? 2.6 : 1.4,
      opacity: isSelected ? 0.95 : 0.75,
      fillColor: meta?.color ?? '#64748b',
      fillOpacity: isSelected ? 0.34 : 0.16,
    };
  };

  const handleEachRegion = (
    feature: Feature<Geometry, RegionProperties>,
    layer: L.Layer
  ) => {
    const iso = feature.properties?.shapeISO ?? '';
    const meta = REGION_META_BY_ISO[iso];
    const rawName = meta?.kyrgyzName ?? feature.properties?.shapeName ?? '';
    const label = meta ? translateRegion(meta.kyrgyzName, language) : rawName;

    layer.bindTooltip(label, {
      sticky: true,
      className: 'kg-region-tooltip',
      direction: 'top',
    });

    layer.on({
      mouseover: (e) => {
        const target = e.target as L.Path;
        target.setStyle({
          weight: 2.6,
          fillOpacity: 0.32,
        });
      },
      mouseout: (e) => {
        const target = e.target as L.Path;
        target.setStyle(regionStyle(feature));
      },
      click: () => {
        if (meta && onSelectRegion) {
          onSelectRegion(
            selectedRegion === meta.kyrgyzName ? 'Бардыгы' : meta.kyrgyzName
          );
        }
      },
    });
  };

  const localizedCurrentPlace = useMemo(
    () => (currentPlace ? getLocalizedPlace(currentPlace, language) : undefined),
    [currentPlace, language]
  );

  const validPlaces = useMemo(
    () =>
      places
        .filter(
          (p) =>
            typeof p.coordinates?.lat === 'number' &&
            typeof p.coordinates?.lng === 'number' &&
            !Number.isNaN(p.coordinates.lat) &&
            !Number.isNaN(p.coordinates.lng)
        )
        .map((p) => getLocalizedPlace(p, language)),
    [places, language]
  );

  return (
    <div className="rounded-2xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/30 bg-[#FFFDF9] dark:bg-[#211B1D] overflow-hidden shadow-xl flex flex-col">
      {/* Map Top Controls Bar */}
      <div className="px-4 py-3 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 flex flex-wrap items-center justify-between gap-3 bg-[#F6F1E7] dark:bg-[#151416]">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#241B19] dark:text-[#E8DDC8]">
          <Compass className="w-4 h-4 text-[#C5A15B] shrink-0" />
          <span>{mapCopy.title}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectRegion?.('Бардыгы');
            setResetSignal((n) => n + 1);
          }}
          className="royal-glass-btn inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#C5A15B]" />
          <span>{mapCopy.allKyrgyzstan}</span>
        </button>
      </div>

      {/* Interactive Leaflet Map Viewport */}
      <div className={`relative w-full ${heightClassName}`}>
        <MapContainer
          bounds={KYRGYZSTAN_BOUNDS}
          boundsOptions={{ padding: [22, 22] }}
          minZoom={5}
          maxZoom={15}
          scrollWheelZoom={true}
          zoomControl={false}
          className="w-full h-full z-10 kg-leaflet-container"
        >
          <ZoomControl position="bottomright" />

          {/* OpenStreetMap Base Layer */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* 7 Administrative Oblasts (Real GeoJSON ADM1) */}
          <GeoJSON
            key={`adm1-${selectedRegion}-${language}`}
            data={KYRGYZSTAN_ADM1}
            style={regionStyle}
            onEachFeature={handleEachRegion}
          />

          {/* Kyrgyzstan National Borders (Real GeoJSON ADM0) */}
          <GeoJSON
            data={KYRGYZSTAN_ADM0}
            interactive={false}
            style={() => ({
              color: '#641D29',
              weight: 2.8,
              opacity: 0.92,
              fillOpacity: 0,
            })}
          />

          {/* 7 Region Localized Labels */}
          {ORDERED_REGIONS.map((reg) => (
            <Marker
              key={`label-${reg.iso}-${language}`}
              position={[reg.centerLat, reg.centerLng]}
              icon={createRegionLabelIcon(translateRegion(reg.kyrgyzName, language))}
              interactive={false}
            />
          ))}

          {/* Major Cities: Bishkek & Osh */}
          {MAJOR_CITIES.map((city) => {
            const localizedCityName = translateCityName(city.id, city.name, language);
            const localizedCitySubtitle = translateCitySubtitle(city.id, city.subtitle, language);
            return (
              <Marker
                key={`${city.id}-${language}`}
                position={[city.lat, city.lng]}
                icon={createCityIcon(localizedCityName, city.id === 'bishkek')}
                zIndexOffset={250}
              >
                <Popup>
                  <div className="p-3 bg-[#211B1D] text-[#E8DDC8]">
                    <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#E0C58C]">
                      {localizedCitySubtitle}
                    </div>
                    <div className="font-serif text-base font-bold mt-0.5">
                      {language === 'RU'
                        ? `${mapCopy.citySuffix} ${localizedCityName}`
                        : language === 'EN'
                        ? `${localizedCityName} ${mapCopy.citySuffix}`
                        : `${localizedCityName} ${mapCopy.citySuffix}`}
                    </div>
                    <div className="mt-1 text-xs font-mono text-[#A99F94]">
                      {city.lat.toFixed(4)}° N, {city.lng.toFixed(4)}° E
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {/* Historical Monuments Markers from Firestore */}
          {validPlaces.map((place) => {
            const isActive = place.slug === activeMarkerSlug;
            return (
              <Marker
                key={`${place.slug}-${language}`}
                position={[place.coordinates.lat, place.coordinates.lng]}
                icon={createPlaceMarkerIcon(place.name, isActive)}
                zIndexOffset={isActive ? 600 : 400}
                eventHandlers={{
                  click: () => {
                    setActiveMarkerSlug(place.slug);
                    onFocusPlace?.(place.slug);
                  },
                }}
              >
                <Popup>
                  <div className="bg-[#211B1D] text-[#E8DDC8] overflow-hidden">
                    <div className="h-32 w-full bg-[#151416] relative overflow-hidden">
                      {place.heroImage ? (
                        <img
                          src={place.heroImage}
                          alt={place.name}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#3D141B] to-[#151416] flex items-center justify-center px-4 text-center pb-5">
                          <span className="text-[11px] font-medium text-[#E8DDC8]/85">
                            {mapCopy.noPhoto}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-3 right-3 flex items-center gap-1 text-[11px] font-semibold text-[#E0C58C]">
                        <MapPin className="w-3 h-3 text-[#C5A15B] shrink-0" />
                        <span className="truncate">
                          {translateRegion(place.region, language)}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5">
                      <h3 className="font-serif text-base font-bold text-[#E8DDC8] leading-snug">
                        {place.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#A99F94] leading-relaxed line-clamp-3">
                        {place.shortDescription}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectPlace(place.slug)}
                        className="mt-3 w-full royal-glass-btn-gold inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        <span>{t.common.learnMore}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          <MapViewportController
            currentPlace={localizedCurrentPlace}
            selectedRegionMeta={selectedRegionMeta}
            resetSignal={resetSignal}
            focusTarget={focusTarget}
          />
        </MapContainer>
      </div>

      {/* 7 Regions Color Legend & Filter Chips */}
      {showRegionLegend && (
        <div className="px-4 py-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/20 bg-[#F6F1E7]/85 dark:bg-[#151416]/90 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#645952] dark:text-[#C5A15B] mr-1">
            {mapCopy.regionsLabel}
          </span>
          {ORDERED_REGIONS.map((reg) => {
            const active = selectedRegion === reg.kyrgyzName;
            return (
              <button
                key={reg.iso}
                type="button"
                onClick={() =>
                  onSelectRegion?.(active ? 'Бардыгы' : reg.kyrgyzName)
                }
                className={`inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#641D29] border border-[#C5A15B]/60 text-[#E8DDC8] shadow-sm'
                    : 'bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 hover:border-[#C5A15B]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                  style={{ backgroundColor: reg.color }}
                />
                <span>{translateRegion(reg.kyrgyzName, language)}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
