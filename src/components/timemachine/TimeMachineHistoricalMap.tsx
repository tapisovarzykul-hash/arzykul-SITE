import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  GeoJSON,
  MapContainer,
  Marker,
  Polygon,
  Popup,
  TileLayer,
  Tooltip,
  ZoomControl,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import {
  Columns2,
  Compass,
  Crown,
  Eye,
  EyeOff,
  Globe2,
  History,
  Info,
  Landmark,
  Layers,
  Link2,
  Link2Off,
  MapPin,
  Maximize2,
  Navigation,
  RotateCcw,
  Route,
  ShieldAlert,
  Tag,
} from 'lucide-react';
import {
  KYRGYZSTAN_ADM0,
  KYRGYZSTAN_ADM1,
} from '../../data/kyrgyzstanMapData';
import {
  HistoricalEra,
  HistoricalMapMarker,
  HistoricalMapRoute,
  HistoricalMapZone,
  getIndependentEraMap,
} from '../../data/timeMachineData';
import { useLanguage, type Language } from '../../context/LanguageContext';
import { getLocalizedEraMap } from '../../data/translations/timeMachineTranslations';
import {
  translateBoundaryStatus,
  translateCardinalDirection,
  translateControlNature,
  translateMapMarkerCategory,
  translateRouteCategory,
  translateRouteEvidenceLevel,
  translateThenAndNowAspect,
} from '../../data/translations/taxonomyTranslations';

interface TimeMachineHistoricalMapProps {
  era: HistoricalEra;
  onSelectPlace?: (slug: string) => void;
  focusMarkerId?: string;
  focusRequestSeq?: number;
}

type MapDisplayMode = 'historical' | 'dual';

interface ModernCentralAsiaCity {
  id: string;
  name: Record<Language, string>;
  country: Record<Language, string>;
  isKyrgyzstan: boolean;
  lat: number;
  lng: number;
}

interface ScreenBox {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

interface MarkerClusterGroup {
  id: string;
  lat: number;
  lng: number;
  items: HistoricalMapMarker[];
}

const CENTRAL_ASIA_MODERN_CITIES: ModernCentralAsiaCity[] = [
  { id: 'ca-bishkek', name: { KG: 'Бишкек', RU: 'Бишкек', EN: 'Bishkek' }, country: { KG: 'Кыргызстан', RU: 'Кыргызстан', EN: 'Kyrgyzstan' }, isKyrgyzstan: true, lat: 42.8746, lng: 74.5698 },
  { id: 'ca-osh', name: { KG: 'Ош', RU: 'Ош', EN: 'Osh' }, country: { KG: 'Кыргызстан', RU: 'Кыргызстан', EN: 'Kyrgyzstan' }, isKyrgyzstan: true, lat: 40.514, lng: 72.8161 },
  { id: 'ca-almaty', name: { KG: 'Алматы', RU: 'Алматы', EN: 'Almaty' }, country: { KG: 'Казакстан', RU: 'Казахстан', EN: 'Kazakhstan' }, isKyrgyzstan: false, lat: 43.222, lng: 76.8512 },
  { id: 'ca-taraz', name: { KG: 'Тараз', RU: 'Тараз', EN: 'Taraz' }, country: { KG: 'Казакстан', RU: 'Казахстан', EN: 'Kazakhstan' }, isKyrgyzstan: false, lat: 42.9, lng: 71.3667 },
  { id: 'ca-tashkent', name: { KG: 'Ташкент', RU: 'Ташкент', EN: 'Tashkent' }, country: { KG: 'Өзбекстан', RU: 'Узбекистан', EN: 'Uzbekistan' }, isKyrgyzstan: false, lat: 41.2995, lng: 69.2401 },
  { id: 'ca-samarkand', name: { KG: 'Самарканд', RU: 'Самарканд', EN: 'Samarkand' }, country: { KG: 'Өзбекстан', RU: 'Узбекистан', EN: 'Uzbekistan' }, isKyrgyzstan: false, lat: 39.6542, lng: 66.9597 },
  { id: 'ca-dushanbe', name: { KG: 'Душанбе', RU: 'Душанбе', EN: 'Dushanbe' }, country: { KG: 'Тажикстан', RU: 'Таджикистан', EN: 'Tajikistan' }, isKyrgyzstan: false, lat: 38.5598, lng: 68.787 },
  { id: 'ca-khorog', name: { KG: 'Хорог', RU: 'Хорог', EN: 'Khorog' }, country: { KG: 'Тажикстан', RU: 'Таджикистан', EN: 'Tajikistan' }, isKyrgyzstan: false, lat: 37.49, lng: 71.55 },
  { id: 'ca-kashgar', name: { KG: 'Кашкар', RU: 'Кашгар', EN: 'Kashgar' }, country: { KG: 'Кытай (СУАР)', RU: 'Китай (СУАР)', EN: 'China (XUAR)' }, isKyrgyzstan: false, lat: 39.4677, lng: 75.9898 },
];

const MODERN_COUNTRY_LABELS: { name: Record<Language, string>; lat: number; lng: number }[] = [
  { name: { KG: 'КЫРГЫЗСТАН', RU: 'КЫРГЫЗСТАН', EN: 'KYRGYZSTAN' }, lat: 41.45, lng: 74.75 },
  { name: { KG: 'КАЗАКСТАН', RU: 'КАЗАХСТАН', EN: 'KAZAKHSTAN' }, lat: 45.2, lng: 73.8 },
  { name: { KG: 'ӨЗБЕКСТАН', RU: 'УЗБЕКИСТАН', EN: 'UZBEKISTAN' }, lat: 40.9, lng: 66.8 },
  { name: { KG: 'ТАЖИКСТАН', RU: 'ТАДЖИКИСТАН', EN: 'TAJIKISTAN' }, lat: 38.4, lng: 71.4 },
  { name: { KG: 'КЫТАЙ (СУАР)', RU: 'КИТАЙ (СУАР)', EN: 'CHINA (XUAR)' }, lat: 40.6, lng: 81.2 },
  { name: { KG: 'ООГАНСТАН', RU: 'АФГАНИСТАН', EN: 'AFGHANISTAN' }, lat: 36.4, lng: 68.8 },
];

const MAP_UI_COPY: Record<
  Language,
  {
    modernLocationSuffix: string;
    modernPlacePrefix: string;
    openMonumentPopup: string;
    evidenceLabel: string;
    northAria: string;
    northTitle: string;
    clusterSitesSuffix: string;
    clickToZoom: string;
    modernMapPositionSuffix: string;
    defaultDisclaimer: string;
    mapViewTablistAria: string;
    historicalMapTab: string;
    dualMapTab: string;
    syncMoveBtn: string;
    selectedModernPlaceBtn: string;
    modernKgBorderBtn: string;
    resetBtn: string;
    borderAccuracyLabel: string;
    historicalMapPrefix: string;
    clickZoneOrMarkerHint: string;
    modernCaMapTitle: string;
    modernBordersLabel: string;
    modernGeoPrefix: string;
    mapLayersLabel: string;
    layerZones: string;
    layerNeighbors: string;
    layerRoutes: string;
    layerMarkers: string;
    layerLabels: string;
    historicalRegionsLabel: string;
    historicalRoutesLabel: string;
    citiesAndSitesLabel: string;
    legendConfirmed: string;
    legendSettlement: string;
    legendCultural: string;
    legendContested: string;
    legendNeighbor: string;
    legendRoute: string;
    selectedRegionEyebrow: string;
    controlNaturePrefix: string;
    selectedSitePrefix: string;
    openMonumentPageBtn: string;
    selectedRoutePrefix: string;
    sourcePrefix: string;
    dtPolity: string;
    dtApproxLocation: string;
    dtModernCountries: string;
    defaultCountry: string;
    dtModernProvinces: string;
    dtSources: string;
    geoDescriptionTitle: string;
    historicalImportanceTitle: string;
    geoVsModernEyebrow: string;
    geoVsModernTitle: string;
    geoVsModernSub: string;
    modernCountriesHeading: string;
    modernRegionsPrefix: string;
    cardinalDirectionsTitle: string;
    thenNowEyebrow: string;
    thenNowTitle: string;
    backToHistMapBtn: string;
    compareDualBtn: string;
  }
> = {
  KG: {
    modernLocationSuffix: '(азыркы орду)',
    modernPlacePrefix: 'Азыркы орду:',
    openMonumentPopup: 'Эстеликти ачуу →',
    evidenceLabel: 'Далилдүүлүк:',
    northAria: 'Түндүк багыты',
    northTitle: 'Түндүк (Т / N)',
    clusterSitesSuffix: 'тарыхый жай',
    clickToZoom: 'Жакындатуу үчүн басыңыз',
    modernMapPositionSuffix: '(азыркы картадагы орду)',
    defaultDisclaimer: 'Тарыхый чек аралар академиялык булактарга негизделип болжолдуу берилген.',
    mapViewTablistAria: 'Карта көрүнүшү',
    historicalMapTab: 'Тарыхый карта',
    dualMapTab: 'Ошондо жана азыр (Эки карта)',
    syncMoveBtn: 'Бирге жылдыруу',
    selectedModernPlaceBtn: 'Тандалган аймактын азыркы орду',
    modernKgBorderBtn: 'Азыркы Кыргызстан чеги (кошумча)',
    resetBtn: 'Кайра коюу',
    borderAccuracyLabel: 'Чек ара тактыгы:',
    historicalMapPrefix: 'Тарыхый карта:',
    clickZoneOrMarkerHint: 'Аймак же белгини басыңыз',
    modernCaMapTitle: 'Азыркы Борбордук Азиянын саясий картасы',
    modernBordersLabel: 'Азыркы чек аралар',
    modernGeoPrefix: 'Азыркы географияда:',
    mapLayersLabel: 'Карта катмарлары:',
    layerZones: 'Аймактар / көзөмөл',
    layerNeighbors: 'Коңшу чөлкөмдөр',
    layerRoutes: 'Жолдор',
    layerMarkers: 'Эстеликтер',
    layerLabels: 'Карта жазуулары',
    historicalRegionsLabel: 'Тарыхый аймактар',
    historicalRoutesLabel: 'Тарыхый багыттар',
    citiesAndSitesLabel: 'Шаарлар жана археологиялык жайлар',
    legendConfirmed: 'Тастыкталган аймак',
    legendSettlement: 'Туруктуу конуш / чарба',
    legendCultural: 'Маданий таралуу (саясий чек эмес)',
    legendContested: 'Талаштуу / болжолдуу чек',
    legendNeighbor: 'Коңшу мамлекет',
    legendRoute: 'Миграция / соода багыты',
    selectedRegionEyebrow: 'Тандалган тарыхый чөлкөм боюнча маалымат',
    controlNaturePrefix: 'Башкаруу / таралуу мүнөзү:',
    selectedSitePrefix: 'Тандалган жай:',
    openMonumentPageBtn: 'Эстелик барагын ачуу',
    selectedRoutePrefix: 'Тандалган багыт:',
    sourcePrefix: 'Булак:',
    dtPolity: 'Көзөмөлдөгөн мамлекет / күч',
    dtApproxLocation: 'Азыркы картадагы болжолдуу орду',
    dtModernCountries: 'Азыркы кайсы өлкөлөргө туура келет',
    defaultCountry: 'Кыргызстан',
    dtModernProvinces: 'Азыркы облустар / чөлкөмдөр',
    dtSources: 'Тарыхый булактар',
    geoDescriptionTitle: 'Географиялык мүнөздөмө',
    historicalImportanceTitle: 'Тарыхый мааниси',
    geoVsModernEyebrow: 'Тарыхый аймак жана азыркы география',
    geoVsModernTitle: 'Доордун аймактары азыркы мамлекеттердин чек арасында',
    geoVsModernSub:
      'Тарыхый булактар тастыктаган азыркы өлкөлөр жана төрт тарап (Түндүк, Түштүк, Чыгыш, Батыш) боюнча географиялык түшүндүрмө.',
    modernCountriesHeading: 'Тарыхый далилдер боюнча тиешелүү азыркы мамлекеттер',
    modernRegionsPrefix: 'Азыркы чөлкөмдөр:',
    cardinalDirectionsTitle: 'Төрт тарап боюнча тарыхый-географиялык багыттар',
    thenNowEyebrow: 'Ошондо жана азыр · Топонимикалык шайкештик',
    thenNowTitle: 'Тарыхый аталыштар менен азыркы географиянын дал келүүсү',
    backToHistMapBtn: 'Тарыхый картага кайтуу',
    compareDualBtn: 'Эки картаны катар салыштыруу',
  },
  RU: {
    modernLocationSuffix: '(современное место)',
    modernPlacePrefix: 'Сейчас:',
    openMonumentPopup: 'Открыть памятник →',
    evidenceLabel: 'Достоверность:',
    northAria: 'Направление на север',
    northTitle: 'Север (С / N)',
    clusterSitesSuffix: 'исторических мест',
    clickToZoom: 'Нажмите, чтобы приблизить',
    modernMapPositionSuffix: '(на современной карте)',
    defaultDisclaimer: 'Исторические границы приведены приблизительно на основе научных источников.',
    mapViewTablistAria: 'Режим карты',
    historicalMapTab: 'Историческая карта',
    dualMapTab: 'Тогда и сейчас (Две карты)',
    syncMoveBtn: 'Синхронно двигать',
    selectedModernPlaceBtn: 'Наложить на современную карту',
    modernKgBorderBtn: 'Современные границы КР',
    resetBtn: 'Сбросить вид',
    borderAccuracyLabel: 'Точность границ:',
    historicalMapPrefix: 'Историческая карта:',
    clickZoneOrMarkerHint: 'Нажмите на область или маркер',
    modernCaMapTitle: 'Современная политическая карта Центральной Азии',
    modernBordersLabel: 'Современные границы',
    modernGeoPrefix: 'В современной географии:',
    mapLayersLabel: 'Слои карты:',
    layerZones: 'Зоны / контроль',
    layerNeighbors: 'Соседние регионы',
    layerRoutes: 'Маршруты',
    layerMarkers: 'Памятники',
    layerLabels: 'Подписи на карте',
    historicalRegionsLabel: 'Исторические регионы',
    historicalRoutesLabel: 'Исторические маршруты',
    citiesAndSitesLabel: 'Города и археологические памятники',
    legendConfirmed: 'Подтверждённая территория',
    legendSettlement: 'Оседлое поселение / хозяйство',
    legendCultural: 'Культурный ареал (не полит. граница)',
    legendContested: 'Спорная / примерная граница',
    legendNeighbor: 'Соседнее государство',
    legendRoute: 'Миграция / торговый путь',
    selectedRegionEyebrow: 'Справка по выбранному историческому региону',
    controlNaturePrefix: 'Характер контроля / распространения:',
    selectedSitePrefix: 'Выбранный объект:',
    openMonumentPageBtn: 'Открыть страницу памятника',
    selectedRoutePrefix: 'Выбранный маршрут:',
    sourcePrefix: 'Источник:',
    dtPolity: 'Контролирующее государство / сила',
    dtApproxLocation: 'Приблизительное положение на карте',
    dtModernCountries: 'Соответствующие современные страны',
    defaultCountry: 'Кыргызстан',
    dtModernProvinces: 'Современные области / регионы',
    dtSources: 'Исторические источники',
    geoDescriptionTitle: 'Географическая характеристика',
    historicalImportanceTitle: 'Историческое значение',
    geoVsModernEyebrow: 'Исторический регион и современная география',
    geoVsModernTitle: 'Территории эпохи в современных государственных границах',
    geoVsModernSub:
      'Современные государства по данным источников и географический обзор по четырём сторонам света (Север, Юг, Восток, Запад).',
    modernCountriesHeading: 'Соответствующие современные государства по историческим данным',
    modernRegionsPrefix: 'Современные регионы:',
    cardinalDirectionsTitle: 'Историко-географические направления по сторонам света',
    thenNowEyebrow: 'Тогда и сейчас · Топонимическое соответствие',
    thenNowTitle: 'Соответствие исторических названий современной географии',
    backToHistMapBtn: 'Вернуться к исторической карте',
    compareDualBtn: 'Сравнить две карты рядом',
  },
  EN: {
    modernLocationSuffix: '(modern location)',
    modernPlacePrefix: 'Modern location:',
    openMonumentPopup: 'Open Monument →',
    evidenceLabel: 'Evidence level:',
    northAria: 'North direction',
    northTitle: 'North (N)',
    clusterSitesSuffix: 'historical sites',
    clickToZoom: 'Click to zoom in',
    modernMapPositionSuffix: '(on modern map)',
    defaultDisclaimer: 'Historical borders are presented as scholarly approximations based on historical sources.',
    mapViewTablistAria: 'Map view mode',
    historicalMapTab: 'Historical Map',
    dualMapTab: 'Then & Now (Dual View)',
    syncMoveBtn: 'Sync Pan & Zoom',
    selectedModernPlaceBtn: 'Show Selected Zone Today',
    modernKgBorderBtn: 'Modern Kyrgyzstan Outline',
    resetBtn: 'Reset View',
    borderAccuracyLabel: 'Border precision:',
    historicalMapPrefix: 'Historical Map:',
    clickZoneOrMarkerHint: 'Select any zone or marker',
    modernCaMapTitle: 'Modern Political Map of Central Asia',
    modernBordersLabel: 'Modern borders',
    modernGeoPrefix: 'In modern geography:',
    mapLayersLabel: 'Map layers:',
    layerZones: 'Zones / Control',
    layerNeighbors: 'Neighboring Regions',
    layerRoutes: 'Routes',
    layerMarkers: 'Monuments',
    layerLabels: 'Map Labels',
    historicalRegionsLabel: 'Historical Regions',
    historicalRoutesLabel: 'Historical Routes',
    citiesAndSitesLabel: 'Cities & Archaeological Sites',
    legendConfirmed: 'Confirmed territory',
    legendSettlement: 'Permanent settlement / agriculture',
    legendCultural: 'Cultural sphere (not a political border)',
    legendContested: 'Contested / approximate border',
    legendNeighbor: 'Neighboring state',
    legendRoute: 'Migration / trade route',
    selectedRegionEyebrow: 'Selected Historical Region Dossier',
    controlNaturePrefix: 'Nature of control / influence:',
    selectedSitePrefix: 'Selected site:',
    openMonumentPageBtn: 'Open Monument Page',
    selectedRoutePrefix: 'Selected route:',
    sourcePrefix: 'Source:',
    dtPolity: 'Controlling Polity / Force',
    dtApproxLocation: 'Approximate Modern Location',
    dtModernCountries: 'Corresponding Modern Countries',
    defaultCountry: 'Kyrgyzstan',
    dtModernProvinces: 'Modern Provinces / Regions',
    dtSources: 'Historical Sources',
    geoDescriptionTitle: 'Geographical Description',
    historicalImportanceTitle: 'Historical Significance',
    geoVsModernEyebrow: 'Historical Territory vs Modern Geography',
    geoVsModernTitle: 'Territories of the Era Across Modern Borders',
    geoVsModernSub:
      'Corresponding modern states documented in historical sources alongside geographical context across the four cardinal directions.',
    modernCountriesHeading: 'Relevant Modern Countries Based on Historical Evidence',
    modernRegionsPrefix: 'Modern regions:',
    cardinalDirectionsTitle: 'Geographical Context by Cardinal Direction',
    thenNowEyebrow: 'Then and Now · Toponymic Mapping',
    thenNowTitle: 'Correspondence Between Historical Names and Modern Geography',
    backToHistMapBtn: 'Back to Historical Map',
    compareDualBtn: 'Compare Dual Maps Side by Side',
  },
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function boxesCollide(a: ScreenBox, b: ScreenBox, pad = 4): boolean {
  return !(
    a.maxX + pad < b.minX ||
    a.minX - pad > b.maxX ||
    a.maxY + pad < b.minY ||
    a.minY - pad > b.maxY
  );
}

function collidesWithAny(box: ScreenBox, occupied: ScreenBox[]): boolean {
  for (let i = 0; i < occupied.length; i += 1) {
    if (boxesCollide(box, occupied[i])) {
      return true;
    }
  }
  return false;
}

function shortenMarkerLabel(name: string, maxLen = 22): string {
  const withoutParens = name.replace(/\s*\([^)]*\)/g, '').trim();
  const base = withoutParens.length > 0 ? withoutParens : name;
  if (base.length <= maxLen) return base;
  return `${base.slice(0, maxLen - 1).trimEnd()}…`;
}

function getZoneStrokeOptions(
  zone: HistoricalMapZone,
  isSelected: boolean
): L.PathOptions {
  const role = zone.role;
  const status = zone.boundaryStatus;

  const isPrimary =
    role === 'primary' || status === 'Тарыхый тастыкталган аймак';
  const isSettlement =
    role === 'settlement' || status === 'Туруктуу конуш жана чарбалык аймак';
  const isCultural =
    role === 'cultural' || status === 'Болжолдуу маданий таралуу';
  const isInfluence =
    role === 'influence' || status === 'Саясий таасир чөйрөсү';
  const isContested =
    role === 'contested' ||
    status === 'Талаштуу / өзгөрмөлүү аймак' ||
    status === 'Болжолдуу чек ара';
  const isNeighbor =
    role === 'neighbor' || status === 'Коңшу мамлекет / чөлкөм';

  let dashArray: string | undefined;
  let weight = 2.2;
  let fillOpacity = 0.14;
  let opacity = 0.9;

  if (isPrimary) {
    dashArray = undefined;
    weight = isSelected ? 3.4 : 2.4;
    fillOpacity = isSelected ? 0.28 : 0.16;
  } else if (isSettlement) {
    dashArray = undefined;
    weight = isSelected ? 3.1 : 2.1;
    fillOpacity = isSelected ? 0.26 : 0.15;
  } else if (isCultural) {
    dashArray = '8 5';
    weight = isSelected ? 3.0 : 2.0;
    fillOpacity = isSelected ? 0.22 : 0.1;
  } else if (isInfluence) {
    dashArray = '12 5 3 5';
    weight = isSelected ? 3.0 : 2.0;
    fillOpacity = isSelected ? 0.22 : 0.11;
  } else if (isContested) {
    dashArray = '4 5';
    weight = isSelected ? 3.0 : 2.1;
    fillOpacity = isSelected ? 0.22 : 0.12;
  } else if (isNeighbor) {
    dashArray = '2 5';
    weight = isSelected ? 2.6 : 1.6;
    fillOpacity = isSelected ? 0.16 : 0.06;
    opacity = isSelected ? 0.9 : 0.68;
  }

  return {
    color: isSelected ? '#E0C58C' : zone.color,
    weight,
    opacity,
    dashArray,
    fillColor: zone.color,
    fillOpacity,
  };
}

function getRouteStrokeOptions(
  route: HistoricalMapRoute,
  isSelected: boolean
): L.PathOptions {
  const isTentative = route.evidenceLevel === 'Болжолдуу багыт';
  let dashArray: string | undefined;
  if (route.category === 'Миграция багыты') {
    dashArray = '10 6';
  } else if (route.category === 'Аскердик жортуул') {
    dashArray = '4 5';
  } else if (isTentative) {
    dashArray = '8 5';
  }

  return {
    color: isSelected ? '#E0C58C' : route.color,
    weight: isSelected ? 4.2 : 2.9,
    opacity: isSelected ? 0.98 : 0.85,
    dashArray,
  };
}

function createRouteMidpointIcon(
  route: HistoricalMapRoute,
  isSelected: boolean
): L.DivIcon {
  const safeName = escapeHtml(route.name);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    html: `
      <div title="${safeName}" style="
        width:22px;
        height:22px;
        border-radius:6px;
        background:${isSelected ? '#641D29' : 'rgba(21,20,22,0.9)'};
        border:1.5px solid ${isSelected ? '#E0C58C' : route.color};
        color:${isSelected ? '#E0C58C' : '#F6F1E7'};
        display:flex;
        align-items:center;
        justify-content:center;
        font-size:11px;
        font-weight:700;
        box-shadow:0 3px 10px rgba(0,0,0,0.4);
      ">⇢</div>
    `,
  });
}

function getCategoryGlyphSvg(category: HistoricalMapMarker['category'], active: boolean): {
  bg: string;
  stroke: string;
  glyph: string;
} {
  const stroke = active ? '#E0C58C' : '#F6F1E7';
  switch (category) {
    case 'Ордо шаар / борбор':
      return {
        bg: active ? '#641D29' : '#C5A15B',
        stroke: active ? '#E0C58C' : '#241B19',
        glyph:
          '<polygon points="12,4 14.4,9.2 20,9.8 15.8,13.6 17,19.2 12,16.2 7,19.2 8.2,13.6 4,9.8 9.6,9.2" fill="currentColor"/>',
      };
    case 'Археологиялык жай':
      return {
        bg: active ? '#641D29' : '#B47D32',
        stroke,
        glyph:
          '<polygon points="12,5 19,17 5,17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13.5" r="1.8" fill="currentColor"/>',
      };
    case 'Маданий-руханий жай':
      return {
        bg: active ? '#641D29' : '#1F7A6E',
        stroke,
        glyph:
          '<path d="M7 18V12a5 5 0 0 1 10 0v6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/>',
      };
    case 'Чеп / коргон':
      return {
        bg: active ? '#641D29' : '#8C2D3B',
        stroke,
        glyph:
          '<rect x="7" y="7" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
      };
    default:
      return {
        bg: active ? '#641D29' : '#8D6B2B',
        stroke,
        glyph: '<circle cx="12" cy="12" r="4" fill="currentColor"/>',
      };
  }
}

/**
 * Geometric icon-only museum marker (zero permanent text pill baked into the pin,
 * preventing marker/label collisions across close archaeological sites).
 */
function createCategoryMarkerIcon(
  marker: HistoricalMapMarker,
  isActive: boolean
): L.DivIcon {
  const safeName = escapeHtml(marker.name);
  const { bg, stroke, glyph } = getCategoryGlyphSvg(marker.category, isActive);
  const size = isActive ? 32 : 26;
  const ringBorder = isActive ? '#E0C58C' : '#E8DDC8';

  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
    html: `
      <div title="${safeName}" style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;">
        ${
          isActive
            ? `<span style="position:absolute;inset:-6px;border-radius:9999px;background:rgba(197,161,91,0.28);border:1.5px solid #E0C58C;"></span>`
            : ''
        }
        <div style="
          position:relative;
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:${bg};
          border:2px solid ${ringBorder};
          color:${stroke};
          box-shadow:0 4px 12px rgba(0,0,0,0.45);
          display:flex;
          align-items:center;
          justify-content:center;
        ">
          <svg viewBox="0 0 24 24" width="${isActive ? 17 : 14}" height="${isActive ? 17 : 14}" aria-hidden="true">
            ${glyph}
          </svg>
        </div>
      </div>
    `,
  });
}

function createClusterIcon(count: number, summaryNames: string): L.DivIcon {
  const safeTitle = escapeHtml(summaryNames);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    html: `
      <div title="${safeTitle}" style="
        width:34px;
        height:34px;
        border-radius:9999px;
        background:linear-gradient(135deg,#641D29,#3D141B);
        border:2px solid #E0C58C;
        color:#FFF9EE;
        display:flex;
        align-items:center;
        justify-content:center;
        font-size:12px;
        font-weight:800;
        box-shadow:0 0 0 4px rgba(197,161,91,0.22), 0 6px 14px rgba(0,0,0,0.45);
      ">${count}</div>
    `,
  });
}

function createMarkerFloatingLabelIcon(
  label: string,
  isActive: boolean
): L.DivIcon {
  const safeText = escapeHtml(label);
  const estWidth = Math.min(188, Math.max(76, Math.round(label.length * 6.8 + 18)));
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [estWidth, 22],
    iconAnchor: [Math.round(estWidth / 2), -16],
    html: `
      <div style="
        display:inline-flex;
        align-items:center;
        justify-content:center;
        width:${estWidth}px;
        pointer-events:none;
      ">
        <span style="
          padding:2px 7px;
          border-radius:6px;
          background:${isActive ? '#641D29' : 'rgba(21,20,22,0.88)'};
          color:${isActive ? '#FFF9EE' : '#E0C58C'};
          border:1px solid ${isActive ? '#E0C58C' : 'rgba(197,161,91,0.45)'};
          font-size:${isActive ? 11 : 10}px;
          font-weight:700;
          line-height:1.2;
          white-space:nowrap;
          box-shadow:0 2px 6px rgba(0,0,0,0.32);
        ">${safeText}</span>
      </div>
    `,
  });
}

function createRegionalLabelIcon(
  text: string,
  isNeighbor: boolean,
  isSelected: boolean
): L.DivIcon {
  const safeText = escapeHtml(text);
  const width = Math.min(200, Math.max(96, Math.round(text.length * 6.6 + 18)));
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [width, 24],
    iconAnchor: [Math.round(width / 2), 12],
    html: `
      <div style="
        text-align:center;
        font-family:'Playfair Display',Georgia,serif;
        font-size:${isNeighbor ? 10 : 11}px;
        font-weight:700;
        font-style:${isNeighbor ? 'italic' : 'normal'};
        letter-spacing:0.02em;
        color:${isSelected ? '#641D29' : isNeighbor ? '#3f3632' : '#241B19'};
        text-shadow:0 1px 4px rgba(255,255,255,0.98), 0 0 6px rgba(255,255,255,0.96);
        pointer-events:none;
        white-space:nowrap;
      ">${safeText}</div>
    `,
  });
}

function createCountryLabelIcon(name: string): L.DivIcon {
  const safeName = escapeHtml(name);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [140, 20],
    iconAnchor: [70, 10],
    html: `
      <div style="
        text-align:center;
        font-size:10px;
        font-weight:800;
        letter-spacing:0.12em;
        color:#241B19;
        text-shadow:0 1px 3px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.95);
        pointer-events:none;
        white-space:nowrap;
      ">${safeName}</div>
    `,
  });
}

function createModernCityIcon(
  name: string,
  isKyrgyzstan: boolean
): L.DivIcon {
  const safeName = escapeHtml(name);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
    html: `
      <div style="position:relative;display:flex;align-items:center;gap:4px;white-space:nowrap;">
        <span style="
          width:${isKyrgyzstan ? 11 : 9}px;
          height:${isKyrgyzstan ? 11 : 9}px;
          border-radius:9999px;
          background:#F6F1E7;
          border:${isKyrgyzstan ? '3px solid #641D29' : '2.5px solid #3f3632'};
          box-shadow:0 2px 5px rgba(0,0,0,0.3);
          flex-shrink:0;
        "></span>
        <span style="
          padding:1px 5px;
          border-radius:4px;
          background:rgba(255,253,249,0.94);
          color:#241B19;
          border:1px solid rgba(100,29,41,0.22);
          font-size:10px;
          font-weight:700;
        ">${safeName}</span>
      </div>
    `,
  });
}

function createSyncedFocusIcon(label: string, modernSuffix: string): L.DivIcon {
  const safeLabel = escapeHtml(label);
  const safeSuffix = escapeHtml(modernSuffix);
  return L.divIcon({
    className: 'kg-leaflet-div-icon',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    html: `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center;">
        <div style="
          width:24px;
          height:24px;
          border-radius:9999px;
          background:rgba(100,29,41,0.25);
          border:2.5px solid #641D29;
          display:flex;
          align-items:center;
          justify-content:center;
          box-shadow:0 0 0 3px rgba(197,161,91,0.75);
        ">
          <span style="width:8px;height:8px;border-radius:9999px;background:#641D29;"></span>
        </div>
        <span style="
          margin-top:4px;
          padding:2px 7px;
          border-radius:5px;
          background:#641D29;
          color:#E8DDC8;
          border:1px solid #E0C58C;
          font-size:10px;
          font-weight:700;
          white-space:nowrap;
          box-shadow:0 2px 6px rgba(0,0,0,0.25);
        ">${safeLabel} ${safeSuffix}</span>
      </div>
    `,
  });
}

function buildMarkerPopupHtml(
  marker: HistoricalMapMarker,
  hasPlaceHandler: boolean,
  modernPrefix: string,
  openBtnText: string,
  language: Language
): string {
  const safeCategory = escapeHtml(translateMapMarkerCategory(marker.category, language));
  const safePeriod = escapeHtml(marker.periodNote);
  const safeName = escapeHtml(marker.name);
  const safeDesc = escapeHtml(marker.description);
  const modernHtml = marker.modernEquivalent
    ? `<p style="margin:4px 0 0;font-size:11px;font-weight:500;color:#A99F94;">${escapeHtml(
        modernPrefix
      )} ${escapeHtml(marker.modernEquivalent)}</p>`
    : '';
  const buttonHtml =
    marker.linkedPlaceSlug && hasPlaceHandler
      ? `<button type="button" data-place-slug="${escapeHtml(
          marker.linkedPlaceSlug
        )}" style="
          margin-top:10px;
          width:100%;
          min-height:36px;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          gap:6px;
          padding:6px 12px;
          border-radius:8px;
          background:#641D29;
          border:1px solid rgba(197,161,91,0.55);
          color:#E8DDC8;
          font-size:12px;
          font-weight:600;
          cursor:pointer;
        ">${escapeHtml(openBtnText)}</button>`
      : '';

  return `
    <div style="padding:12px 13px;background:#211B1D;color:#E8DDC8;max-width:255px;">
      <div style="font-size:11px;font-weight:600;color:#E0C58C;">
        ${safeCategory} · ${safePeriod}
      </div>
      <h4 style="margin:3px 0 0;font-family:'Playfair Display',Georgia,serif;font-size:15px;font-weight:700;line-height:1.3;color:#E8DDC8;">
        ${safeName}
      </h4>
      ${modernHtml}
      <p style="margin:7px 0 0;font-size:12px;line-height:1.5;color:rgba(232,221,200,0.92);">
        ${safeDesc}
      </p>
      ${buttonHtml}
    </div>
  `;
}

function buildRoutePopupHtml(
  route: HistoricalMapRoute,
  evidenceLabel: string,
  language: Language
): string {
  return `
    <div style="padding:12px 13px;background:#211B1D;color:#E8DDC8;max-width:255px;">
      <div style="font-size:11px;font-weight:600;color:#E0C58C;">
        ${escapeHtml(translateRouteCategory(route.category, language))} · ${escapeHtml(route.periodNote)}
      </div>
      <h4 style="margin:3px 0 0;font-family:'Playfair Display',Georgia,serif;font-size:14px;font-weight:700;line-height:1.3;color:#E8DDC8;">
        ${escapeHtml(route.name)}
      </h4>
      <p style="margin:4px 0 0;font-size:11px;color:#A99F94;">
        ${escapeHtml(evidenceLabel)} ${escapeHtml(translateRouteEvidenceLevel(route.evidenceLevel, language))}
      </p>
      <p style="margin:7px 0 0;font-size:12px;line-height:1.5;color:rgba(232,221,200,0.92);">
        ${escapeHtml(route.description)}
      </p>
    </div>
  `;
}

function clusterMarkersForZoom(
  map: L.Map,
  markers: HistoricalMapMarker[],
  zoom: number,
  pinnedMarkerId?: string
): {
  clusters: MarkerClusterGroup[];
  standalone: HistoricalMapMarker[];
} {
  const standalone: HistoricalMapMarker[] = [];
  const candidates: HistoricalMapMarker[] = [];

  for (const m of markers) {
    if (pinnedMarkerId && m.id === pinnedMarkerId) {
      standalone.push(m);
    } else {
      candidates.push(m);
    }
  }

  if (zoom >= 9 || candidates.length <= 1) {
    return {
      clusters: [],
      standalone: [...standalone, ...candidates],
    };
  }

  const thresholdPx = zoom <= 5 ? 52 : zoom <= 6 ? 44 : zoom === 7 ? 38 : 30;

  interface Bucket {
    items: HistoricalMapMarker[];
    pxSumX: number;
    pxSumY: number;
  }

  const buckets: Bucket[] = [];

  for (const marker of candidates) {
    const pt = map.project([marker.lat, marker.lng], zoom);
    let matched: Bucket | null = null;

    for (const bucket of buckets) {
      const cx = bucket.pxSumX / bucket.items.length;
      const cy = bucket.pxSumY / bucket.items.length;
      const dist = Math.hypot(pt.x - cx, pt.y - cy);
      if (dist <= thresholdPx) {
        matched = bucket;
        break;
      }
    }

    if (matched) {
      matched.items.push(marker);
      matched.pxSumX += pt.x;
      matched.pxSumY += pt.y;
    } else {
      buckets.push({
        items: [marker],
        pxSumX: pt.x,
        pxSumY: pt.y,
      });
    }
  }

  const clusters: MarkerClusterGroup[] = [];

  for (const bucket of buckets) {
    if (bucket.items.length === 1) {
      standalone.push(bucket.items[0]);
    } else {
      const avgLat =
        bucket.items.reduce((sum, item) => sum + item.lat, 0) /
        bucket.items.length;
      const avgLng =
        bucket.items.reduce((sum, item) => sum + item.lng, 0) /
        bucket.items.length;
      clusters.push({
        id: `cluster-${bucket.items.map((i) => i.id).join('_')}`,
        lat: avgLat,
        lng: avgLng,
        items: bucket.items,
      });
    }
  }

  return { clusters, standalone };
}

function teardownLayerGroup(group: L.LayerGroup | null) {
  if (!group) return;
  group.eachLayer((layer) => {
    const anyLayer = layer as L.Layer & {
      unbindTooltip?: () => L.Layer;
      unbindPopup?: () => L.Layer;
    };
    if (typeof anyLayer.unbindTooltip === 'function') {
      anyLayer.unbindTooltip();
    }
    if (typeof anyLayer.unbindPopup === 'function') {
      anyLayer.unbindPopup();
    }
    layer.off();
  });
  group.clearLayers();
}

function MapScaleBar({ metric = true }: { metric?: boolean }) {
  const map = useMap();
  useEffect(() => {
    const scale = L.control.scale({
      imperial: false,
      metric,
      position: 'bottomleft',
      maxWidth: 110,
    });
    scale.addTo(map);
    return () => {
      scale.remove();
    };
  }, [map, metric]);
  return null;
}

/**
 * Icon-only North compass arrow badge. Map titles, dates, and legends
 * stay strictly outside the map visualization area.
 */
function MapNorthCompassBadge({ ariaLabel, title }: { ariaLabel: string; title: string }) {
  return (
    <div
      aria-label={ariaLabel}
      title={title}
      className="pointer-events-none absolute top-3 left-3 z-[400] w-9 h-9 rounded-xl bg-[#151416]/88 backdrop-blur-sm border border-[#C5A15B]/45 flex flex-col items-center justify-center text-[#E0C58C] shadow-md"
    >
      <span className="font-mono text-[9px] font-bold leading-none">N</span>
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-[#E0C58C]"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="12,3 15.5,13 12,10.8 8.5,13" fill="currentColor" />
        <polygon
          points="12,21 15.5,13 12,15 8.5,13"
          fill="currentColor"
          fillOpacity="0.3"
        />
      </svg>
    </div>
  );
}

interface EraIsolatedLeafletLayersProps {
  eraId: string;
  language: Language;
  visibleZones: HistoricalMapZone[];
  eraRoutes: HistoricalMapRoute[];
  eraMarkers: HistoricalMapMarker[];
  showRoutesLayer: boolean;
  showMarkersLayer: boolean;
  showLabelsLayer: boolean;
  showModernBorderReference: boolean;
  selectionPriority: 'zone' | 'marker' | 'route';
  activeZoneId?: string;
  activeMarkerId?: string;
  activeRouteId?: string;
  focusSignal: number;
  onSelectZone: (zone: HistoricalMapZone) => void;
  onSelectMarker: (marker: HistoricalMapMarker) => void;
  onSelectRoute: (route: HistoricalMapRoute) => void;
  onSelectPlace?: (slug: string) => void;
}

function EraIsolatedLeafletLayers({
  eraId,
  language,
  visibleZones,
  eraRoutes,
  eraMarkers,
  showRoutesLayer,
  showMarkersLayer,
  showLabelsLayer,
  showModernBorderReference,
  selectionPriority,
  activeZoneId,
  activeMarkerId,
  activeRouteId,
  focusSignal,
  onSelectZone,
  onSelectMarker,
  onSelectRoute,
  onSelectPlace,
}: EraIsolatedLeafletLayersProps) {
  const ui = MAP_UI_COPY[language];
  const map = useMap();
  const [zoom, setZoom] = useState<number>(() => map.getZoom());

  const zonesGroupRef = useRef<L.LayerGroup | null>(null);
  const modernRefGroupRef = useRef<L.LayerGroup | null>(null);
  const routesGroupRef = useRef<L.LayerGroup | null>(null);
  const labelsGroupRef = useRef<L.LayerGroup | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const markerInstancesRef = useRef<Map<string, L.Marker>>(new Map());
  const popupTimerRef = useRef<number | null>(null);

  const callbacksRef = useRef({
    onSelectZone,
    onSelectMarker,
    onSelectRoute,
    onSelectPlace,
  });
  callbacksRef.current = {
    onSelectZone,
    onSelectMarker,
    onSelectRoute,
    onSelectPlace,
  };

  useMapEvents({
    zoomend: () => {
      setZoom(map.getZoom());
    },
  });

  // Create and attach ordered Leaflet LayerGroups once per map instance
  useEffect(() => {
    const zonesGroup = L.layerGroup().addTo(map);
    const modernRefGroup = L.layerGroup().addTo(map);
    const routesGroup = L.layerGroup().addTo(map);
    const labelsGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    zonesGroupRef.current = zonesGroup;
    modernRefGroupRef.current = modernRefGroup;
    routesGroupRef.current = routesGroup;
    labelsGroupRef.current = labelsGroup;
    markersGroupRef.current = markersGroup;

    return () => {
      if (popupTimerRef.current !== null) {
        window.clearTimeout(popupTimerRef.current);
        popupTimerRef.current = null;
      }
      teardownLayerGroup(zonesGroup);
      teardownLayerGroup(modernRefGroup);
      teardownLayerGroup(routesGroup);
      teardownLayerGroup(labelsGroup);
      teardownLayerGroup(markersGroup);
      zonesGroup.remove();
      modernRefGroup.remove();
      routesGroup.remove();
      labelsGroup.remove();
      markersGroup.remove();
      markerInstancesRef.current.clear();
    };
  }, [map]);

  // Mandatory explicit era teardown whenever eraId changes
  useEffect(() => {
    map.closePopup();
    if (popupTimerRef.current !== null) {
      window.clearTimeout(popupTimerRef.current);
      popupTimerRef.current = null;
    }
    teardownLayerGroup(zonesGroupRef.current);
    teardownLayerGroup(modernRefGroupRef.current);
    teardownLayerGroup(routesGroupRef.current);
    teardownLayerGroup(labelsGroupRef.current);
    teardownLayerGroup(markersGroupRef.current);
    markerInstancesRef.current.clear();
    setZoom(map.getZoom());
  }, [map, eraId]);

  // Render ONLY the selected period's zones, routes, clusters, markers & non-overlapping labels
  useEffect(() => {
    const zonesGroup = zonesGroupRef.current;
    const modernRefGroup = modernRefGroupRef.current;
    const routesGroup = routesGroupRef.current;
    const labelsGroup = labelsGroupRef.current;
    const markersGroup = markersGroupRef.current;
    if (
      !zonesGroup ||
      !modernRefGroup ||
      !routesGroup ||
      !labelsGroup ||
      !markersGroup
    ) {
      return;
    }

    teardownLayerGroup(zonesGroup);
    teardownLayerGroup(modernRefGroup);
    teardownLayerGroup(routesGroup);
    teardownLayerGroup(labelsGroup);
    teardownLayerGroup(markersGroup);
    markerInstancesRef.current.clear();

    // 1. Historical polygons for THIS era only (neighbors behind primary/settlement polygons)
    const orderedZones = [...visibleZones].sort((a, b) => {
      const aNeighbor =
        a.role === 'neighbor' || a.boundaryStatus === 'Коңшу мамлекет / чөлкөм'
          ? 0
          : 1;
      const bNeighbor =
        b.role === 'neighbor' || b.boundaryStatus === 'Коңшу мамлекет / чөлкөм'
          ? 0
          : 1;
      return aNeighbor - bNeighbor;
    });

    for (const zone of orderedZones) {
      const isSelected =
        selectionPriority === 'zone' && activeZoneId === zone.id;
      const polygon = L.polygon(zone.coordinates, getZoneStrokeOptions(zone, isSelected));
      const controlHtml = zone.controlNature
        ? `<div style="font-size:11px;color:#E0C58C;margin-top:2px;">${escapeHtml(
            translateControlNature(zone.controlNature, language)
          )}</div>`
        : '';
      polygon.bindTooltip(
        `<div style="max-width:230px;">
          <div style="font-weight:700;color:#FFF9EE;">${escapeHtml(zone.name)}</div>
          <div style="font-size:11px;color:#A99F94;margin-top:2px;">${escapeHtml(
            translateBoundaryStatus(zone.boundaryStatus, language)
          )}</div>
          ${controlHtml}
        </div>`,
        {
          className: 'kg-region-tooltip',
          sticky: true,
          direction: 'top',
        }
      );
      polygon.on('click', () => {
        callbacksRef.current.onSelectZone(zone);
      });
      polygon.addTo(zonesGroup);
    }

    // 2. Separate optional modern Kyrgyzstan outline reference layer
    if (showModernBorderReference) {
      const modernGeo = L.geoJSON(KYRGYZSTAN_ADM0 as GeoJSON.GeoJsonObject, {
        interactive: false,
        style: () => ({
          color: '#C5A15B',
          weight: 2,
          opacity: 0.85,
          dashArray: '7 5',
          fillOpacity: 0,
        }),
      });
      modernGeo.addTo(modernRefGroup);
    }

    // 3. Historical routes for THIS era only
    if (showRoutesLayer) {
      for (const route of eraRoutes) {
        const isSelected =
          selectionPriority === 'route' && activeRouteId === route.id;
        const polyline = L.polyline(
          route.waypoints,
          getRouteStrokeOptions(route, isSelected)
        );
        polyline.bindTooltip(
          `<div style="max-width:240px;">
            <div style="font-weight:700;color:#FFF9EE;">${escapeHtml(route.name)}</div>
            <div style="font-size:11px;color:#E0C58C;margin-top:2px;">${escapeHtml(
              translateRouteCategory(route.category, language)
            )} · ${escapeHtml(translateRouteEvidenceLevel(route.evidenceLevel, language))}</div>
          </div>`,
          {
            className: 'kg-region-tooltip',
            sticky: true,
            direction: 'top',
          }
        );
        polyline.on('click', () => {
          callbacksRef.current.onSelectRoute(route);
        });
        polyline.addTo(routesGroup);

        const midpoint =
          route.waypoints[Math.floor(route.waypoints.length / 2)];
        if (midpoint) {
          const midMarker = L.marker(midpoint, {
            icon: createRouteMidpointIcon(route, isSelected),
            zIndexOffset: isSelected ? 520 : 320,
          });
          midMarker.bindPopup(buildRoutePopupHtml(route, ui.evidenceLabel, language), {
            maxWidth: 270,
          });
          midMarker.on('click', () => {
            callbacksRef.current.onSelectRoute(route);
          });
          midMarker.addTo(routesGroup);
        }
      }
    }

    // 4. Spatial marker clustering + individual geometric markers for THIS era only
    const occupiedLabelBoxes: ScreenBox[] = [];

    if (showMarkersLayer) {
      const pinnedId =
        selectionPriority === 'marker' ? activeMarkerId : undefined;
      const { clusters, standalone } = clusterMarkersForZoom(
        map,
        eraMarkers,
        zoom,
        pinnedId
      );

      // Reserve pin footprints first so labels never sit on top of pins or clusters
      for (const cluster of clusters) {
        const pt = map.project([cluster.lat, cluster.lng], zoom);
        occupiedLabelBoxes.push({
          minX: pt.x - 19,
          maxX: pt.x + 19,
          minY: pt.y - 19,
          maxY: pt.y + 19,
        });

        const summaryNames = cluster.items.map((i) => i.name).join(' · ');
        const clusterMarker = L.marker([cluster.lat, cluster.lng], {
          icon: createClusterIcon(cluster.items.length, summaryNames),
          zIndexOffset: 480,
        });

        clusterMarker.bindTooltip(
          `<div style="max-width:230px;">
            <div style="font-weight:700;color:#E0C58C;">${cluster.items.length} ${escapeHtml(ui.clusterSitesSuffix)}</div>
            <div style="font-size:11px;color:#E8DDC8;margin-top:2px;">${escapeHtml(
              cluster.items.map((i) => shortenMarkerLabel(i.name, 20)).join(', ')
            )}</div>
            <div style="font-size:10px;color:#A99F94;margin-top:3px;">${escapeHtml(ui.clickToZoom)}</div>
          </div>`,
          {
            className: 'kg-region-tooltip',
            direction: 'top',
          }
        );

        clusterMarker.on('click', () => {
          const bounds = L.latLngBounds(
            cluster.items.map((item) => [item.lat, item.lng] as [number, number])
          );
          const spanLat = Math.abs(bounds.getNorth() - bounds.getSouth());
          const spanLng = Math.abs(bounds.getEast() - bounds.getWest());
          if ((spanLat > 0.02 || spanLng > 0.02) && zoom < 10) {
            map.flyToBounds(bounds.pad(0.45), {
              maxZoom: Math.min(zoom + 2, 10),
              duration: 0.55,
            });
          } else {
            callbacksRef.current.onSelectMarker(cluster.items[0]);
          }
        });

        clusterMarker.addTo(markersGroup);
      }

      for (const marker of standalone) {
        const isActive =
          selectionPriority === 'marker' && activeMarkerId === marker.id;
        const pt = map.project([marker.lat, marker.lng], zoom);
        const halfPin = isActive ? 18 : 15;
        occupiedLabelBoxes.push({
          minX: pt.x - halfPin,
          maxX: pt.x + halfPin,
          minY: pt.y - halfPin,
          maxY: pt.y + halfPin,
        });

        const leafletMarker = L.marker([marker.lat, marker.lng], {
          icon: createCategoryMarkerIcon(marker, isActive),
          zIndexOffset: isActive ? 650 : 420,
        });

        leafletMarker.bindTooltip(
          `<div>
            <div style="font-weight:700;color:#FFF9EE;">${escapeHtml(marker.name)}</div>
            <div style="font-size:11px;color:#E0C58C;">${escapeHtml(translateMapMarkerCategory(marker.category, language))}</div>
          </div>`,
          {
            className: 'kg-region-tooltip',
            direction: 'top',
            offset: [0, -14],
          }
        );

        const hasPlaceAction = Boolean(
          marker.linkedPlaceSlug && callbacksRef.current.onSelectPlace
        );
        leafletMarker.bindPopup(
          buildMarkerPopupHtml(
            marker,
            hasPlaceAction,
            ui.modernPlacePrefix,
            ui.openMonumentPopup,
            language
          ),
          {
            maxWidth: 270,
          }
        );

        let activeBtnCleanup: (() => void) | null = null;
        leafletMarker.on('popupopen', (evt) => {
          const popupEl = evt.popup.getElement();
          const btn = popupEl?.querySelector<HTMLButtonElement>(
            'button[data-place-slug]'
          );
          if (btn) {
            const onClickPlace = () => {
              const slug = btn.getAttribute('data-place-slug');
              if (slug) {
                callbacksRef.current.onSelectPlace?.(slug);
              }
            };
            btn.addEventListener('click', onClickPlace);
            activeBtnCleanup = () => {
              btn.removeEventListener('click', onClickPlace);
            };
          }
        });
        leafletMarker.on('popupclose', () => {
          if (activeBtnCleanup) {
            activeBtnCleanup();
            activeBtnCleanup = null;
          }
        });

        leafletMarker.on('click', () => {
          callbacksRef.current.onSelectMarker(marker);
        });

        leafletMarker.addTo(markersGroup);
        markerInstancesRef.current.set(marker.id, leafletMarker);
      }

      // 5. Collision-free labels: active marker first, then regional zones, then standalone markers at zoom >= 7
      if (showLabelsLayer) {
        const activeStandalone =
          selectionPriority === 'marker' && activeMarkerId
            ? standalone.find((m) => m.id === activeMarkerId)
            : undefined;

        if (activeStandalone) {
          const shortText = shortenMarkerLabel(activeStandalone.name, 26);
          const pt = map.project(
            [activeStandalone.lat, activeStandalone.lng],
            zoom
          );
          const width = Math.min(
            188,
            Math.max(76, Math.round(shortText.length * 6.8 + 18))
          );
          const box: ScreenBox = {
            minX: pt.x - width / 2,
            maxX: pt.x + width / 2,
            minY: pt.y + 16,
            maxY: pt.y + 38,
          };
          occupiedLabelBoxes.push(box);
          L.marker([activeStandalone.lat, activeStandalone.lng], {
            icon: createMarkerFloatingLabelIcon(shortText, true),
            interactive: false,
            zIndexOffset: 640,
          }).addTo(labelsGroup);
        }

        if (zoom >= 5) {
          const labelZones = [...visibleZones]
            .filter((z) => Boolean(z.labelPosition))
            .sort((a, b) => {
              const aSel =
                selectionPriority === 'zone' && activeZoneId === a.id ? 2 : 0;
              const bSel =
                selectionPriority === 'zone' && activeZoneId === b.id ? 2 : 0;
              if (aSel !== bSel) return bSel - aSel;
              const aCore = a.role === 'neighbor' ? 0 : 1;
              const bCore = b.role === 'neighbor' ? 0 : 1;
              return bCore - aCore;
            });

          for (const zone of labelZones) {
            if (!zone.labelPosition) continue;
            const text = zone.shortMapLabel ?? zone.label;
            const width = Math.min(
              200,
              Math.max(96, Math.round(text.length * 6.6 + 18))
            );
            const pt = map.project(zone.labelPosition, zoom);
            const box: ScreenBox = {
              minX: pt.x - width / 2,
              maxX: pt.x + width / 2,
              minY: pt.y - 12,
              maxY: pt.y + 12,
            };

            if (!collidesWithAny(box, occupiedLabelBoxes)) {
              occupiedLabelBoxes.push(box);
              const isSelected =
                selectionPriority === 'zone' && activeZoneId === zone.id;
              const isNeighbor =
                zone.role === 'neighbor' ||
                zone.boundaryStatus === 'Коңшу мамлекет / чөлкөм';
              L.marker(zone.labelPosition, {
                icon: createRegionalLabelIcon(text, isNeighbor, isSelected),
                interactive: false,
                zIndexOffset: 150,
              }).addTo(labelsGroup);
            }
          }
        }

        if (zoom >= 7) {
          const orderedStandalone = [...standalone]
            .filter((m) => m.id !== activeStandalone?.id)
            .sort((a, b) => {
              const aCap = a.category === 'Ордо шаар / борбор' ? 1 : 0;
              const bCap = b.category === 'Ордо шаар / борбор' ? 1 : 0;
              return bCap - aCap;
            });

          for (const marker of orderedStandalone) {
            const shortText = shortenMarkerLabel(marker.name, 20);
            const width = Math.min(
              188,
              Math.max(76, Math.round(shortText.length * 6.8 + 18))
            );
            const pt = map.project([marker.lat, marker.lng], zoom);
            const box: ScreenBox = {
              minX: pt.x - width / 2,
              maxX: pt.x + width / 2,
              minY: pt.y + 16,
              maxY: pt.y + 38,
            };

            if (!collidesWithAny(box, occupiedLabelBoxes)) {
              occupiedLabelBoxes.push(box);
              L.marker([marker.lat, marker.lng], {
                icon: createMarkerFloatingLabelIcon(shortText, false),
                interactive: false,
                zIndexOffset: 360,
              }).addTo(labelsGroup);
            }
          }
        }
      }
    } else if (showLabelsLayer && zoom >= 5) {
      // Markers hidden: show clean non-colliding regional zone labels
      for (const zone of visibleZones) {
        if (!zone.labelPosition) continue;
        const text = zone.shortMapLabel ?? zone.label;
        const width = Math.min(
          200,
          Math.max(96, Math.round(text.length * 6.6 + 18))
        );
        const pt = map.project(zone.labelPosition, zoom);
        const box: ScreenBox = {
          minX: pt.x - width / 2,
          maxX: pt.x + width / 2,
          minY: pt.y - 12,
          maxY: pt.y + 12,
        };
        if (!collidesWithAny(box, occupiedLabelBoxes)) {
          occupiedLabelBoxes.push(box);
          const isSelected =
            selectionPriority === 'zone' && activeZoneId === zone.id;
          const isNeighbor =
            zone.role === 'neighbor' ||
            zone.boundaryStatus === 'Коңшу мамлекет / чөлкөм';
          L.marker(zone.labelPosition, {
            icon: createRegionalLabelIcon(text, isNeighbor, isSelected),
            interactive: false,
            zIndexOffset: 150,
          }).addTo(labelsGroup);
        }
      }
    }
  }, [
    map,
    eraId,
    language,
    ui,
    zoom,
    visibleZones,
    eraRoutes,
    eraMarkers,
    showRoutesLayer,
    showMarkersLayer,
    showLabelsLayer,
    showModernBorderReference,
    selectionPriority,
    activeZoneId,
    activeMarkerId,
    activeRouteId,
  ]);

  // Open popup when an external event/location link jumps to a marker
  useEffect(() => {
    if (
      focusSignal > 0 &&
      selectionPriority === 'marker' &&
      activeMarkerId
    ) {
      if (popupTimerRef.current !== null) {
        window.clearTimeout(popupTimerRef.current);
      }
      popupTimerRef.current = window.setTimeout(() => {
        const targetMarker = markerInstancesRef.current.get(activeMarkerId);
        if (targetMarker && !targetMarker.isPopupOpen()) {
          targetMarker.openPopup();
        }
      }, 360);
    }
  }, [focusSignal, selectionPriority, activeMarkerId]);

  return null;
}

function DualMapViewportController({
  eraId,
  center,
  zoom,
  resetSignal,
  focusBounds,
  focusPoint,
  syncMoveEnabled,
  externalView,
  onUserMoveEnd,
}: {
  eraId: string;
  center: [number, number];
  zoom: number;
  resetSignal: number;
  focusBounds?: L.LatLngBoundsExpression | null;
  focusPoint?: { lat: number; lng: number; signal: number } | null;
  syncMoveEnabled: boolean;
  externalView?: {
    lat: number;
    lng: number;
    zoom: number;
    sourceId: string;
    seq: number;
  } | null;
  onUserMoveEnd?: (lat: number, lng: number, zoom: number) => void;
}) {
  const map = useMap();
  const prevEraRef = useRef<string>(eraId);
  const isProgrammaticMove = useRef<boolean>(false);

  useMapEvents({
    moveend: () => {
      if (isProgrammaticMove.current) {
        isProgrammaticMove.current = false;
        return;
      }
      if (syncMoveEnabled && onUserMoveEnd) {
        const c = map.getCenter();
        onUserMoveEnd(c.lat, c.lng, map.getZoom());
      }
    },
  });

  useEffect(() => {
    if (prevEraRef.current !== eraId) {
      prevEraRef.current = eraId;
      isProgrammaticMove.current = true;
      map.setView(center, zoom, { animate: true });
    }
  }, [map, eraId, center, zoom]);

  useEffect(() => {
    if (resetSignal > 0) {
      isProgrammaticMove.current = true;
      map.flyTo(center, zoom, { duration: 0.6 });
    }
  }, [map, resetSignal, center, zoom]);

  useEffect(() => {
    if (focusBounds) {
      isProgrammaticMove.current = true;
      map.flyToBounds(focusBounds, {
        padding: [34, 34],
        maxZoom: 8,
        duration: 0.65,
      });
    }
  }, [map, focusBounds]);

  useEffect(() => {
    if (focusPoint && focusPoint.signal > 0) {
      isProgrammaticMove.current = true;
      const targetZoom = Math.min(Math.max(map.getZoom(), zoom + 1, 7), 9);
      map.flyTo([focusPoint.lat, focusPoint.lng], targetZoom, {
        duration: 0.65,
      });
    }
  }, [map, focusPoint, zoom]);

  useEffect(() => {
    if (syncMoveEnabled && externalView) {
      const c = map.getCenter();
      const sameCenter =
        Math.abs(c.lat - externalView.lat) < 0.005 &&
        Math.abs(c.lng - externalView.lng) < 0.005;
      const sameZoom = map.getZoom() === externalView.zoom;
      if (!sameCenter || !sameZoom) {
        isProgrammaticMove.current = true;
        map.setView([externalView.lat, externalView.lng], externalView.zoom, {
          animate: false,
        });
      }
    }
  }, [map, syncMoveEnabled, externalView]);

  return null;
}

export default function TimeMachineHistoricalMap({
  era,
  onSelectPlace,
  focusMarkerId,
  focusRequestSeq,
}: TimeMachineHistoricalMapProps) {
  const { language } = useLanguage();
  const ui = MAP_UI_COPY[language];

  // Single source of truth: fetch isolated era-specific geographical dataset directly by era.id
  const historicalMap = useMemo(
    () => getLocalizedEraMap(getIndependentEraMap(era.id), era.id, language),
    [era.id, language]
  );

  // Defensive deduplication so duplicate polygon/marker/route IDs can never render
  const eraZones = useMemo(() => {
    const seen = new Set<string>();
    return historicalMap.zones.filter((zone) => {
      if (seen.has(zone.id)) return false;
      seen.add(zone.id);
      return true;
    });
  }, [historicalMap.zones]);

  const eraMarkers = useMemo(() => {
    const seen = new Set<string>();
    return historicalMap.markers.filter((marker) => {
      if (seen.has(marker.id)) return false;
      seen.add(marker.id);
      return true;
    });
  }, [historicalMap.markers]);

  const eraRoutes = useMemo(() => {
    const seen = new Set<string>();
    return (historicalMap.routes ?? []).filter((route) => {
      if (seen.has(route.id) || route.waypoints.length < 2) return false;
      seen.add(route.id);
      return true;
    });
  }, [historicalMap.routes]);

  const [displayMode, setDisplayMode] = useState<MapDisplayMode>('historical');
  const [showModernBorderReference, setShowModernBorderReference] =
    useState<boolean>(false);
  const [showModernProjection, setShowModernProjection] =
    useState<boolean>(false);
  const [syncPanZoom, setSyncPanZoom] = useState<boolean>(true);
  const [showZonesLayer, setShowZonesLayer] = useState<boolean>(true);
  const [showNeighborsLayer, setShowNeighborsLayer] = useState<boolean>(true);
  const [showRoutesLayer, setShowRoutesLayer] = useState<boolean>(true);
  const [showMarkersLayer, setShowMarkersLayer] = useState<boolean>(true);
  const [showLabelsLayer, setShowLabelsLayer] = useState<boolean>(true);

  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    eraZones[0]?.id ?? ''
  );
  const [selectedMarkerId, setSelectedMarkerId] = useState<string>(
    eraMarkers[0]?.id ?? ''
  );
  const [selectedRouteId, setSelectedRouteId] = useState<string>(
    eraRoutes[0]?.id ?? ''
  );
  const [selectionPriority, setSelectionPriority] = useState<
    'zone' | 'marker' | 'route'
  >('zone');
  const [focusSignal, setFocusSignal] = useState<number>(0);
  const [zoneFocusSeq, setZoneFocusSeq] = useState<number>(0);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [syncViewState, setSyncViewState] = useState<{
    lat: number;
    lng: number;
    zoom: number;
    sourceId: string;
    seq: number;
  } | null>(null);

  useEffect(() => {
    setSelectedZoneId(eraZones[0]?.id ?? '');
    setSelectedMarkerId(eraMarkers[0]?.id ?? '');
    setSelectedRouteId(eraRoutes[0]?.id ?? '');
    setSelectionPriority('zone');
    setFocusSignal(0);
    setZoneFocusSeq(0);
    setResetSignal(0);
    setSyncViewState(null);
  }, [era.id, eraZones, eraMarkers, eraRoutes]);

  // Allow external event / settlement cards to focus a specific marker on the map
  useEffect(() => {
    if (!focusMarkerId || !focusRequestSeq) return;
    const target = eraMarkers.find((m) => m.id === focusMarkerId);
    if (target) {
      setShowMarkersLayer(true);
      setSelectedMarkerId(target.id);
      setSelectionPriority('marker');
      setZoneFocusSeq(0);
      setFocusSignal((n) => n + 1);
    }
  }, [focusMarkerId, focusRequestSeq, eraMarkers]);

  const activeZone: HistoricalMapZone | undefined = useMemo(
    () => eraZones.find((z) => z.id === selectedZoneId) ?? eraZones[0],
    [eraZones, selectedZoneId]
  );

  const activeMarker: HistoricalMapMarker | undefined = useMemo(
    () => eraMarkers.find((m) => m.id === selectedMarkerId) ?? eraMarkers[0],
    [eraMarkers, selectedMarkerId]
  );

  const activeRoute: HistoricalMapRoute | undefined = useMemo(
    () => eraRoutes.find((r) => r.id === selectedRouteId) ?? eraRoutes[0],
    [eraRoutes, selectedRouteId]
  );

  const visibleZones = useMemo(() => {
    if (!showZonesLayer) return [];
    return eraZones.filter((z) => {
      const isNeighbor =
        z.role === 'neighbor' ||
        z.boundaryStatus === 'Коңшу мамлекет / чөлкөм';
      return showNeighborsLayer || !isNeighbor;
    });
  }, [eraZones, showZonesLayer, showNeighborsLayer]);

  const activeZoneBounds = useMemo<L.LatLngBoundsExpression | null>(() => {
    if (zoneFocusSeq === 0) return null;
    if (
      selectionPriority === 'route' &&
      activeRoute &&
      activeRoute.waypoints.length >= 2
    ) {
      return activeRoute.waypoints;
    }
    if (!activeZone || activeZone.coordinates.length < 3) {
      return null;
    }
    return activeZone.coordinates;
  }, [activeZone, activeRoute, selectionPriority, zoneFocusSeq]);

  const focusPointPayload = useMemo(() => {
    if (!activeMarker || focusSignal === 0) return null;
    return {
      lat: activeMarker.lat,
      lng: activeMarker.lng,
      signal: focusSignal,
    };
  }, [activeMarker, focusSignal]);

  const handleSelectZone = (zone: HistoricalMapZone) => {
    setShowZonesLayer(true);
    setSelectedZoneId(zone.id);
    setSelectionPriority('zone');
    setFocusSignal(0);
    setZoneFocusSeq((n) => n + 1);
  };

  const handleSelectMarker = (marker: HistoricalMapMarker) => {
    setShowMarkersLayer(true);
    setSelectedMarkerId(marker.id);
    setSelectionPriority('marker');
    setZoneFocusSeq(0);
    setFocusSignal((n) => n + 1);
  };

  const handleSelectRoute = (route: HistoricalMapRoute) => {
    setShowRoutesLayer(true);
    setSelectedRouteId(route.id);
    setSelectionPriority('route');
    setFocusSignal(0);
    setZoneFocusSeq((n) => n + 1);
  };

  const isDual = displayMode === 'dual';
  const periodHeading = historicalMap.mapPeriodHeading ?? era.periodLabel;
  const accuracyDisclaimer =
    historicalMap.borderAccuracyDisclaimer ?? ui.defaultDisclaimer;

  return (
    <div className="space-y-6">
      {/* ================================================================= */}
      {/* 1. CARTOGRAPHIC COMMAND BAR & DUAL / SINGLE MAP STAGE              */}
      {/* ================================================================= */}
      <div className="royal-glass rounded-2xl overflow-hidden">
        {/* Top Controls Toolbar (Title & Period Dates Strictly Outside Map Canvas) */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/75 dark:bg-[#151416]/75 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>{era.title}</span>
              {historicalMap.mapScaleHint && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-normal text-[#645952] dark:text-[#A99F94] normal-case tracking-normal">
                    {historicalMap.mapScaleHint}
                  </span>
                </>
              )}
            </div>
            <p className="mt-0.5 font-serif text-sm sm:text-base font-bold text-[#241B19] dark:text-[#E8DDC8]">
              {periodHeading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label={ui.mapViewTablistAria}
              className="inline-flex p-1 rounded-xl bg-[#EFE7D8] dark:bg-[#151416] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/20"
            >
              <button
                type="button"
                role="tab"
                aria-selected={displayMode === 'historical'}
                onClick={() => setDisplayMode('historical')}
                className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  displayMode === 'historical'
                    ? 'royal-glass-btn-gold'
                    : 'text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8]'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{ui.historicalMapTab}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={displayMode === 'dual'}
                onClick={() => setDisplayMode('dual')}
                className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  displayMode === 'dual'
                    ? 'royal-glass-btn-gold'
                    : 'text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>{ui.dualMapTab}</span>
              </button>
            </div>

            {isDual ? (
              <>
                <button
                  type="button"
                  onClick={() => setSyncPanZoom((s) => !s)}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    syncPanZoom
                      ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                      : 'royal-glass-btn'
                  }`}
                >
                  {syncPanZoom ? (
                    <Link2 className="w-3.5 h-3.5" />
                  ) : (
                    <Link2Off className="w-3.5 h-3.5" />
                  )}
                  <span>{ui.syncMoveBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowModernProjection((p) => !p)}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    showModernProjection
                      ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                      : 'royal-glass-btn'
                  }`}
                >
                  {showModernProjection ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                  <span>{ui.selectedModernPlaceBtn}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setShowModernBorderReference((p) => !p)}
                className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  showModernBorderReference
                    ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                    : 'royal-glass-btn'
                }`}
              >
                {showModernBorderReference ? (
                  <Eye className="w-3.5 h-3.5" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
                <span>{ui.modernKgBorderBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setZoneFocusSeq(0);
                setFocusSignal(0);
                setResetSignal((n) => n + 1);
              }}
              className="royal-glass-btn min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#641D29] dark:text-[#E0C58C]" />
              <span>{ui.resetBtn}</span>
            </button>
          </div>
        </div>

        {/* Historical Accuracy & Cultural vs Political Control Notice */}
        <div className="px-4 sm:px-5 py-3 bg-[#C5A15B]/10 dark:bg-[#211B1D] border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 space-y-1 text-xs text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#8D6B2B] dark:text-[#E0C58C] shrink-0 mt-0.5" />
            <span>{historicalMap.mapScopeNote}</span>
          </div>
          <div className="flex items-start gap-2.5 text-[11px] text-[#645952] dark:text-[#A99F94]">
            <ShieldAlert className="w-3.5 h-3.5 text-[#641D29] dark:text-[#E0C58C] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#241B19] dark:text-[#E8DDC8]">
                {ui.borderAccuracyLabel}
              </strong>{' '}
              {accuracyDisclaimer}
            </span>
          </div>
        </div>

        {/* Dual Side-by-Side or Single Map Grid */}
        <div
          className={`grid ${
            isDual
              ? 'grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#8D6B2B]/25 dark:divide-[#C5A15B]/20'
              : 'grid-cols-1'
          }`}
        >
          {/* LEFT MAP: ERA HISTORICAL TERRITORIAL MAP */}
          <div className="flex flex-col">
            <div className="px-4 py-2 bg-gradient-to-r from-[#3D141B] via-[#211B1D] to-[#151416] text-[#E8DDC8] flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold inline-flex items-center gap-1.5 text-[#E0C58C]">
                <Crown className="w-3.5 h-3.5 shrink-0" />
                <span>{ui.historicalMapPrefix} {era.shortTitle}</span>
              </span>
              <span className="font-mono text-[11px] text-[#A99F94] truncate">
                {era.periodLabel} · {ui.clickZoneOrMarkerHint}
              </span>
            </div>

            <div className="relative h-[380px] sm:h-[440px] lg:h-[480px] bg-[#211B1D]">
              <MapNorthCompassBadge ariaLabel={ui.northAria} title={ui.northTitle} />

              <MapContainer
                key={`${era.id}-hist-${displayMode}`}
                center={historicalMap.center}
                zoom={historicalMap.zoom}
                minZoom={3}
                maxZoom={14}
                scrollWheelZoom={false}
                zoomControl={false}
                className="w-full h-full z-10 kg-leaflet-container"
              >
                <ZoomControl position="bottomright" />
                <MapScaleBar />

                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Isolated Imperative Per-Era Layers with Strict Teardown */}
                <EraIsolatedLeafletLayers
                  eraId={era.id}
                  language={language}
                  visibleZones={visibleZones}
                  eraRoutes={eraRoutes}
                  eraMarkers={eraMarkers}
                  showRoutesLayer={showRoutesLayer}
                  showMarkersLayer={showMarkersLayer}
                  showLabelsLayer={showLabelsLayer}
                  showModernBorderReference={
                    !isDual && showModernBorderReference
                  }
                  selectionPriority={selectionPriority}
                  activeZoneId={activeZone?.id}
                  activeMarkerId={activeMarker?.id}
                  activeRouteId={activeRoute?.id}
                  focusSignal={focusSignal}
                  onSelectZone={handleSelectZone}
                  onSelectMarker={handleSelectMarker}
                  onSelectRoute={handleSelectRoute}
                  onSelectPlace={onSelectPlace}
                />

                <DualMapViewportController
                  eraId={era.id}
                  center={historicalMap.center}
                  zoom={historicalMap.zoom}
                  resetSignal={resetSignal}
                  focusBounds={activeZoneBounds}
                  focusPoint={focusPointPayload}
                  syncMoveEnabled={isDual && syncPanZoom}
                  externalView={
                    syncViewState?.sourceId === 'modern' ? syncViewState : null
                  }
                  onUserMoveEnd={(lat, lng, z) =>
                    setSyncViewState((prev) => ({
                      lat,
                      lng,
                      zoom: z,
                      sourceId: 'historical',
                      seq: (prev?.seq ?? 0) + 1,
                    }))
                  }
                />
              </MapContainer>
            </div>
          </div>

          {/* RIGHT MAP: SEPARATE MODERN POLITICAL MAP OF CENTRAL ASIA ("THEN AND NOW") */}
          {isDual && (
            <div className="flex flex-col">
              <div className="px-4 py-2 bg-[#151416] text-[#E8DDC8] flex items-center justify-between gap-2 text-xs border-t lg:border-t-0 border-[#C5A15B]/15">
                <span className="font-semibold inline-flex items-center gap-1.5 text-[#E8DDC8]">
                  <Globe2 className="w-3.5 h-3.5 text-[#E0C58C] shrink-0" />
                  <span>{ui.modernCaMapTitle}</span>
                </span>
                <span className="text-[11px] text-[#E0C58C] truncate">
                  {showModernProjection
                    ? selectionPriority === 'marker' && activeMarker
                      ? activeMarker.name
                      : activeZone?.shortMapLabel ?? ui.modernBordersLabel
                    : ui.modernBordersLabel}
                </span>
              </div>

              <div className="relative h-[380px] sm:h-[440px] lg:h-[480px] bg-[#211B1D]">
                <MapNorthCompassBadge ariaLabel={ui.northAria} title={ui.northTitle} />

                <MapContainer
                  key={`${era.id}-mod-${displayMode}`}
                  center={historicalMap.modernCenter ?? historicalMap.center}
                  zoom={historicalMap.modernZoom ?? historicalMap.zoom}
                  minZoom={3}
                  maxZoom={14}
                  scrollWheelZoom={false}
                  zoomControl={false}
                  className="w-full h-full z-10 kg-leaflet-container"
                >
                  <ZoomControl position="bottomright" />
                  <MapScaleBar />

                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  <GeoJSON
                    key={`modern-adm1-${era.id}`}
                    data={KYRGYZSTAN_ADM1}
                    interactive={false}
                    style={() => ({
                      color: '#645952',
                      weight: 1.2,
                      opacity: 0.72,
                      dashArray: '3 4',
                      fillColor: '#641D29',
                      fillOpacity: 0.08,
                    })}
                  />

                  <GeoJSON
                    key={`modern-adm0-${era.id}`}
                    data={KYRGYZSTAN_ADM0}
                    interactive={false}
                    style={() => ({
                      color: '#641D29',
                      weight: 2.8,
                      opacity: 0.95,
                      fillColor: '#641D29',
                      fillOpacity: 0.05,
                    })}
                  />

                  {showModernProjection &&
                    activeZone &&
                    selectionPriority === 'zone' && (
                      <Polygon
                        key={`sync-proj-${era.id}-${activeZone.id}-${language}`}
                        positions={activeZone.coordinates}
                        interactive={false}
                        pathOptions={{
                          color: '#C5A15B',
                          weight: 3,
                          opacity: 0.95,
                          dashArray: '8 5',
                          fillColor: '#E0C58C',
                          fillOpacity: 0.18,
                        }}
                      >
                        <Tooltip sticky direction="top" className="kg-region-tooltip">
                          <span className="text-xs font-bold text-[#FFF9EE]">
                            {activeZone.name} {ui.modernMapPositionSuffix}
                          </span>
                        </Tooltip>
                      </Polygon>
                    )}

                  {showModernProjection &&
                    activeMarker &&
                    selectionPriority === 'marker' && (
                      <Marker
                        key={`sync-marker-${era.id}-${activeMarker.id}-${language}`}
                        position={[activeMarker.lat, activeMarker.lng]}
                        icon={createSyncedFocusIcon(activeMarker.name, ui.modernLocationSuffix)}
                        zIndexOffset={700}
                      >
                        <Popup>
                          <div className="p-2.5 bg-[#211B1D] text-[#E8DDC8] text-xs max-w-[220px]">
                            <p className="font-bold text-sm">
                              {activeMarker.name}
                            </p>
                            {activeMarker.modernEquivalent && (
                              <p className="mt-1 text-[#A99F94]">
                                {ui.modernGeoPrefix}{' '}
                                {activeMarker.modernEquivalent}
                              </p>
                            )}
                          </div>
                        </Popup>
                      </Marker>
                    )}

                  {MODERN_COUNTRY_LABELS.map((c) => (
                    <Marker
                      key={`${c.name.EN}-${language}`}
                      position={[c.lat, c.lng]}
                      icon={createCountryLabelIcon(c.name[language])}
                      interactive={false}
                      zIndexOffset={100}
                    />
                  ))}

                  {CENTRAL_ASIA_MODERN_CITIES.map((city) => (
                    <Marker
                      key={`${city.id}-${language}`}
                      position={[city.lat, city.lng]}
                      icon={createModernCityIcon(
                        city.name[language],
                        city.isKyrgyzstan
                      )}
                      zIndexOffset={220}
                    >
                      <Popup>
                        <div className="p-2 text-xs bg-[#211B1D] text-[#E8DDC8]">
                          <span className="font-bold">{city.name[language]}</span>
                          <span className="block text-[#A99F94]">
                            {city.country[language]}
                          </span>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  <DualMapViewportController
                    eraId={era.id}
                    center={historicalMap.modernCenter ?? historicalMap.center}
                    zoom={historicalMap.modernZoom ?? historicalMap.zoom}
                    resetSignal={resetSignal}
                    focusBounds={activeZoneBounds}
                    focusPoint={focusPointPayload}
                    syncMoveEnabled={isDual && syncPanZoom}
                    externalView={
                      syncViewState?.sourceId === 'historical'
                        ? syncViewState
                        : null
                    }
                    onUserMoveEnd={(lat, lng, z) =>
                      setSyncViewState((prev) => ({
                        lat,
                        lng,
                        zoom: z,
                        sourceId: 'modern',
                        seq: (prev?.seq ?? 0) + 1,
                      }))
                    }
                  />
                </MapContainer>
              </div>
            </div>
          )}
        </div>

        {/* Outer Layer Controls, Region/Marker Selectors & Semantic Legend */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/75 dark:bg-[#151416]/75 space-y-3 text-xs">
          {/* Layer Visibility Controls */}
          <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[#8D6B2B]/15 dark:border-[#C5A15B]/15">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-[#645952] dark:text-[#A99F94] mr-1">
              {ui.mapLayersLabel}
            </span>
            <button
              type="button"
              onClick={() => setShowZonesLayer((s) => !s)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                showZonesLayer
                  ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                  : 'bg-[#FFFDF9]/70 dark:bg-[#211B1D]/70 border-[#8D6B2B]/20 text-[#645952] dark:text-[#A99F94]'
              }`}
            >
              {ui.layerZones}
            </button>
            <button
              type="button"
              onClick={() => setShowNeighborsLayer((s) => !s)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                showNeighborsLayer
                  ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                  : 'bg-[#FFFDF9]/70 dark:bg-[#211B1D]/70 border-[#8D6B2B]/20 text-[#645952] dark:text-[#A99F94]'
              }`}
            >
              {ui.layerNeighbors}
            </button>
            {eraRoutes.length > 0 && (
              <button
                type="button"
                onClick={() => setShowRoutesLayer((s) => !s)}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                  showRoutesLayer
                    ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                    : 'bg-[#FFFDF9]/70 dark:bg-[#211B1D]/70 border-[#8D6B2B]/20 text-[#645952] dark:text-[#A99F94]'
                }`}
              >
                {ui.layerRoutes} ({eraRoutes.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowMarkersLayer((s) => !s)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                showMarkersLayer
                  ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                  : 'bg-[#FFFDF9]/70 dark:bg-[#211B1D]/70 border-[#8D6B2B]/20 text-[#645952] dark:text-[#A99F94]'
              }`}
            >
              {ui.layerMarkers} ({eraMarkers.length})
            </button>
            <button
              type="button"
              onClick={() => setShowLabelsLayer((s) => !s)}
              className={`min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                showLabelsLayer
                  ? 'border-[#C5A15B]/70 bg-[#C5A15B]/15 text-[#8D6B2B] dark:text-[#E0C58C]'
                  : 'bg-[#FFFDF9]/70 dark:bg-[#211B1D]/70 border-[#8D6B2B]/20 text-[#645952] dark:text-[#A99F94]'
              }`}
            >
              <Tag className="w-3 h-3" />
              <span>{ui.layerLabels}</span>
            </button>
          </div>

          {/* Regions Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-[#645952] dark:text-[#A99F94] mr-1">
              {ui.historicalRegionsLabel} ({eraZones.length}):
            </span>
            {eraZones.map((zone) => {
              const isSelected =
                selectionPriority === 'zone' && activeZone?.id === zone.id;
              const isSolid =
                zone.role === 'primary' ||
                zone.role === 'settlement' ||
                zone.boundaryStatus === 'Тарыхый тастыкталган аймак' ||
                zone.boundaryStatus === 'Туруктуу конуш жана чарбалык аймак';
              const isNeighbor =
                zone.role === 'neighbor' ||
                zone.boundaryStatus === 'Коңшу мамлекет / чөлкөм';
              return (
                <button
                  key={`${era.id}-legend-${zone.id}`}
                  type="button"
                  onClick={() => handleSelectZone(zone)}
                  className={`min-h-[36px] inline-flex items-center gap-2 px-3 py-1 rounded-xl border text-xs transition-all cursor-pointer ${
                    isSelected
                      ? 'royal-glass-btn-gold font-semibold'
                      : 'bg-[#FFFDF9]/90 dark:bg-[#211B1D]/85 border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-4 h-2.5 rounded-sm shrink-0"
                    style={{
                      backgroundColor: zone.color,
                      opacity: isNeighbor ? 0.5 : 0.78,
                      border: `1.5px ${isSolid ? 'solid' : 'dashed'} ${
                        isSelected ? '#E0C58C' : zone.color
                      }`,
                    }}
                  />
                  <span>{zone.shortMapLabel ?? zone.name}</span>
                </button>
              );
            })}
          </div>

          {eraRoutes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15">
              <span className="font-semibold uppercase tracking-wider text-[11px] text-[#645952] dark:text-[#A99F94] mr-1">
                {ui.historicalRoutesLabel} ({eraRoutes.length}):
              </span>
              {eraRoutes.map((route) => {
                const isSelected =
                  selectionPriority === 'route' && activeRoute?.id === route.id;
                return (
                  <button
                    key={`${era.id}-rbtn-${route.id}`}
                    type="button"
                    onClick={() => handleSelectRoute(route)}
                    className={`min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? 'royal-glass-btn-gold font-semibold'
                        : 'bg-[#FFFDF9]/90 dark:bg-[#211B1D]/85 border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]'
                    }`}
                  >
                    <Route
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: isSelected ? '#E0C58C' : route.color }}
                    />
                    <span>{route.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Sites Selector & Semantic Line/Marker Legend */}
          <div className="space-y-2.5 pt-2 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold uppercase tracking-wider text-[11px] text-[#645952] dark:text-[#A99F94] mr-1">
                {ui.citiesAndSitesLabel} ({eraMarkers.length}):
              </span>
              {eraMarkers.map((marker) => {
                const isActive =
                  selectionPriority === 'marker' &&
                  activeMarker?.id === marker.id;
                return (
                  <button
                    key={`${era.id}-mbtn-${marker.id}`}
                    type="button"
                    onClick={() => handleSelectMarker(marker)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#C5A15B] border-[#E0C58C] text-[#151416] font-semibold'
                        : 'bg-[#FFFDF9]/90 dark:bg-[#211B1D]/85 border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]'
                    }`}
                  >
                    {marker.name}
                  </button>
                );
              })}
            </div>

            {/* Consistent Cartographic Legend Outside Map Canvas */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 border-t border-[#8D6B2B]/10 dark:border-[#C5A15B]/10 text-[11px] text-[#645952] dark:text-[#A99F94]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 border-t-2 border-solid border-[#C5A15B]" />
                <span>{ui.legendConfirmed}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 border-t-2 border-solid border-[#1F7A6E]" />
                <span>{ui.legendSettlement}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 border-t-2 border-dashed border-[#D97706]" />
                <span>{ui.legendCultural}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 border-t-2 border-dashed border-[#B92B3A]" />
                <span>{ui.legendContested}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 border-t-2 border-dotted border-[#64748B]" />
                <span>{ui.legendNeighbor}</span>
              </span>
              {eraRoutes.length > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 border-t-2 border-dashed border-[#E0C58C]" />
                  <span>{ui.legendRoute}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 2. CLICKABLE REGIONAL / ROUTE / MARKER EXPLANATION PANEL          */}
      {/* ================================================================= */}
      {activeZone && (
        <div className="royal-glass rounded-2xl p-5 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-5 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8D6B2B] dark:text-[#E0C58C]">
                <Layers className="w-4 h-4 shrink-0" />
                <span className="uppercase tracking-wider">
                  {ui.selectedRegionEyebrow}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#241B19] dark:text-[#E8DDC8]">
                  {translateBoundaryStatus(activeZone.boundaryStatus, language)}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug">
                {activeZone.name}
              </h3>

              {activeZone.controlNature && (
                <p className="text-xs font-medium text-[#641D29] dark:text-[#E0C58C]">
                  {ui.controlNaturePrefix} {translateControlNature(activeZone.controlNature, language)}
                </p>
              )}
            </div>

            {activeMarker && selectionPriority === 'marker' && (
              <div className="lg:max-w-sm rounded-xl border border-[#C5A15B]/50 bg-[#C5A15B]/12 px-4 py-3 text-xs space-y-1.5">
                <div className="font-semibold text-[#8D6B2B] dark:text-[#E0C58C] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{ui.selectedSitePrefix} {activeMarker.name}</span>
                </div>
                {activeMarker.modernEquivalent && (
                  <p className="text-[#241B19] dark:text-[#E8DDC8]">
                    {ui.modernPlacePrefix} {activeMarker.modernEquivalent}
                  </p>
                )}
                <p className="text-[#645952] dark:text-[#A99F94] leading-relaxed">
                  {activeMarker.description}
                </p>
                {activeMarker.linkedPlaceSlug && onSelectPlace && (
                  <button
                    type="button"
                    onClick={() => onSelectPlace(activeMarker.linkedPlaceSlug!)}
                    className="royal-glass-btn-gold mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    <span>{ui.openMonumentPageBtn}</span>
                  </button>
                )}
              </div>
            )}

            {activeRoute && selectionPriority === 'route' && (
              <div className="lg:max-w-md rounded-xl border border-[#C5A15B]/50 bg-[#C5A15B]/12 px-4 py-3 text-xs space-y-1.5">
                <div className="font-semibold text-[#8D6B2B] dark:text-[#E0C58C] flex items-center gap-1.5">
                  <Route className="w-3.5 h-3.5 shrink-0" />
                  <span>{ui.selectedRoutePrefix} {activeRoute.name}</span>
                </div>
                <p className="text-[#241B19] dark:text-[#E8DDC8] font-medium">
                  {translateRouteCategory(activeRoute.category, language)} ·{' '}
                  {translateRouteEvidenceLevel(activeRoute.evidenceLevel, language)} (
                  {activeRoute.periodNote})
                </p>
                <p className="text-[#645952] dark:text-[#A99F94] leading-relaxed">
                  {activeRoute.description}
                </p>
                {activeRoute.sourceNote && (
                  <p className="text-[11px] text-[#8D6B2B] dark:text-[#E0C58C]">
                    {ui.sourcePrefix} {activeRoute.sourceNote}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <dl className="lg:col-span-7 divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/15 text-sm">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                  {ui.dtPolity}
                </dt>
                <dd className="sm:col-span-2 font-medium text-[#241B19] dark:text-[#E8DDC8]">
                  {activeZone.controllingPolity ?? era.shortTitle}
                </dd>
              </div>

              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                  {ui.dtApproxLocation}
                </dt>
                <dd className="sm:col-span-2 text-[#241B19] dark:text-[#E8DDC8]">
                  {activeZone.modernLocation ?? era.territoryDescription}
                </dd>
              </div>

              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                  {ui.dtModernCountries}
                </dt>
                <dd className="sm:col-span-2 font-semibold text-[#641D29] dark:text-[#E0C58C]">
                  {activeZone.modernCountries &&
                  activeZone.modernCountries.length > 0
                    ? activeZone.modernCountries.join(' · ')
                    : ui.defaultCountry}
                </dd>
              </div>

              {activeZone.modernProvinces &&
                activeZone.modernProvinces.length > 0 && (
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                      {ui.dtModernProvinces}
                    </dt>
                    <dd className="sm:col-span-2 text-[#241B19] dark:text-[#E8DDC8]">
                      {activeZone.modernProvinces.join(' · ')}
                    </dd>
                  </div>
                )}

              {activeZone.sources && activeZone.sources.length > 0 && (
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                    {ui.dtSources}
                  </dt>
                  <dd className="sm:col-span-2 text-xs text-[#645952] dark:text-[#A99F94] space-y-1">
                    {activeZone.sources.map((src, i) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <span className="text-[#641D29] dark:text-[#E0C58C] font-bold">
                          •
                        </span>
                        <span>{src}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              )}
            </dl>

            <div className="lg:col-span-5 rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/70 dark:bg-[#151416]/70 p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C] mb-1.5">
                  {ui.geoDescriptionTitle}
                </p>
                <p className="text-sm text-[#645952] dark:text-[#E8DDC8]/90 leading-relaxed">
                  {activeZone.description}
                </p>
              </div>

              {activeZone.historicalImportance && (
                <div className="pt-3 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/18">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#641D29] dark:text-[#E0C58C] mb-1.5">
                    {ui.historicalImportanceTitle}
                  </p>
                  <p className="text-sm text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
                    {activeZone.historicalImportance}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 3. HISTORICAL TERRITORY VS MODERN GEOGRAPHY                       */}
      {/* ================================================================= */}
      {(historicalMap.modernCountries || historicalMap.cardinalDirections) && (
        <div className="royal-glass rounded-2xl p-5 sm:p-7 space-y-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
              {ui.geoVsModernEyebrow}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
              {ui.geoVsModernTitle}
            </h3>
            <p className="mt-1.5 text-sm text-[#645952] dark:text-[#A99F94]">
              {ui.geoVsModernSub}
            </p>
          </div>

          {historicalMap.modernCountries &&
            historicalMap.modernCountries.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94] mb-3">
                  {ui.modernCountriesHeading} (
                  {historicalMap.modernCountries.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {historicalMap.modernCountries.map((country) => (
                    <div
                      key={country.countryName}
                      className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/70 dark:bg-[#151416]/70 p-4 flex flex-col justify-between gap-2.5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h5 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8]">
                            {country.countryName}
                          </h5>
                        </div>
                        <p className="text-[11px] font-semibold text-[#641D29] dark:text-[#E0C58C] mt-0.5">
                          {country.relationshipType}
                        </p>
                        <p className="mt-2 text-xs text-[#645952] dark:text-[#E8DDC8]/90 leading-relaxed">
                          {country.explanation}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 text-[11px] text-[#645952] dark:text-[#A99F94]">
                        <span className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
                          {ui.modernRegionsPrefix}{' '}
                        </span>
                        <span>{country.modernRegions.join(', ')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {historicalMap.cardinalDirections &&
            historicalMap.cardinalDirections.length > 0 && (
              <div className="pt-5 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/18">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94] mb-3 flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-[#8D6B2B] dark:text-[#E0C58C]" />
                  <span>{ui.cardinalDirectionsTitle}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {historicalMap.cardinalDirections.map((dir) => (
                    <div
                      key={dir.direction}
                      className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#FFFDF9]/90 dark:bg-[#151416]/85 p-4 space-y-1.5"
                    >
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#641D29] dark:text-[#E0C58C]">
                        {translateCardinalDirection(dir.direction, language)}
                      </span>
                      <h5 className="font-serif text-sm font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug">
                        {dir.title}
                      </h5>
                      <p className="text-xs text-[#645952] dark:text-[#A99F94] leading-relaxed">
                        {dir.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      )}

      {/* ================================================================= */}
      {/* 4. "THEN AND NOW" («ОШОНДО ЖАНА АЗЫР») HISTORICAL NAME MAPPING    */}
      {/* ================================================================= */}
      <div className="royal-glass rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
              {ui.thenNowEyebrow}
            </p>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
              {ui.thenNowTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setDisplayMode(isDual ? 'historical' : 'dual')}
            className="royal-glass-btn min-h-[38px] self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>
              {isDual
                ? ui.backToHistMapBtn
                : ui.compareDualBtn}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {historicalMap.thenAndNow.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/70 dark:bg-[#151416]/70 p-4 flex flex-col justify-between gap-2.5"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C]">
                  {translateThenAndNowAspect(item.aspect, language)}
                </p>
                <div className="mt-1.5 text-sm font-serif font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug">
                  <span>{item.historicalName}</span>
                  <span
                    aria-hidden="true"
                    className="mx-2 text-[#641D29] dark:text-[#E0C58C]"
                  >
                    →
                  </span>
                  <span className="text-[#641D29] dark:text-[#E0C58C]">
                    {item.modernName}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#645952] dark:text-[#A99F94] leading-relaxed">
                {item.changeSummary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
