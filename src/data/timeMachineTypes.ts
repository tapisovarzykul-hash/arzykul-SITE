export interface TimeEraEvent {
  id: string;
  dateLabel: string;
  isDateApproximate?: boolean;
  title: string;
  summary: string;
  details: string[];
  significance: string;
  consequences?: string;
  mapMarkerId?: string;
  image?: string;
  imageCaption?: string;
  location?: string;
  relatedFigures?: string[];
  sourceNote: string;
}

export type FigureVisualBasis =
  | 'Тарыхый архивдик сүрөт'
  | 'Кол жазма / китеп булагы'
  | 'Эстелик же тарыхый жай (символдук сүрөт)'
  | 'Археологиялык-тарыхый реконструкция';

export type FigureEvidenceStatus =
  | 'Тарыхый тастыкталган инсан'
  | 'Антикалык баян каарманы'
  | 'Археологиялык далил (жеке ысымы белгисиз)';

export interface TimeEraFigure {
  id: string;
  name: string;
  lifespanOrEra: string;
  birthDeathLabel?: string;
  leadershipPeriod?: string;
  role: string;
  evidenceStatus?: FigureEvidenceStatus;
  visualBasis: FigureVisualBasis;
  isDateUncertain?: boolean;
  mapMarkerId?: string;
  mapLocationLabel?: string;
  summary: string;
  biographyNote: string[];
  achievement: string;
  significance: string;
  relatedEvents?: string[];
  portrait: string;
  portraitClassName?: string;
  linkedFigureId?: string;
  linkedWriterId?: string;
  sourceNote: string;
}

export interface TimeEraLocation {
  id: string;
  name: string;
  modernName?: string;
  region: string;
  description: string;
  periodSignificance?: string;
  archaeologicalFindings?: string[];
  sourceNote?: string;
  image?: string;
  linkedPlaceSlug?: string;
  mapMarkerId?: string;
}

export interface ChronologyMilestone {
  id: string;
  dateLabel: string;
  isApproximate?: boolean;
  title: string;
  summary: string;
  sourceBasis: string;
  mapMarkerId?: string;
}

export interface EraFactualDistinctions {
  confirmedFacts: string[];
  scholarlyInterpretations: string[];
  archivalBoundaries: string[];
}

export type BoundaryStatus =
  | 'Тарыхый тастыкталган аймак'
  | 'Туруктуу конуш жана чарбалык аймак'
  | 'Болжолдуу маданий таралуу'
  | 'Саясий таасир чөйрөсү'
  | 'Талаштуу / өзгөрмөлүү аймак'
  | 'Болжолдуу чек ара'
  | 'Коңшу мамлекет / чөлкөм';

export type ZoneControlNature =
  | 'Туруктуу мамлекеттик бийлик'
  | 'Көчмөн конфедерация / уруулук көзөмөл'
  | 'Саясий таасир чөйрөсү'
  | 'Маданий-археологиялык таралуу (бирдиктүү мамлекет эмес)'
  | 'Автономиялуу же протектораттык абал'
  | 'Коңшу мамлекет / саясий чөлкөм';

export interface HistoricalMapZone {
  id: string;
  name: string;
  shortMapLabel?: string;
  label: string;
  role?: 'primary' | 'settlement' | 'cultural' | 'influence' | 'contested' | 'neighbor';
  boundaryStatus: BoundaryStatus;
  controlNature?: ZoneControlNature;
  controllingPolity?: string;
  color: string;
  description: string;
  modernLocation?: string;
  modernCountries?: string[];
  modernProvinces?: string[];
  historicalImportance?: string;
  sources?: string[];
  labelPosition?: [number, number];
  /** Array of [lat, lng] coordinates forming an approximate polygon */
  coordinates: [number, number][];
}

export interface HistoricalMapMarker {
  id: string;
  name: string;
  modernEquivalent?: string;
  category:
    | 'Ордо шаар / борбор'
    | 'Тарыхый конуш'
    | 'Археологиялык жай'
    | 'Чеп / коргон'
    | 'Маданий-руханий жай';
  periodNote: string;
  description: string;
  lat: number;
  lng: number;
  linkedPlaceSlug?: string;
}

export interface HistoricalMapRoute {
  id: string;
  name: string;
  category:
    | 'Миграция багыты'
    | 'Соода жолу'
    | 'Аскердик жортуул'
    | 'Маданий байланыш';
  evidenceLevel: 'Такталган багыт' | 'Болжолдуу багыт';
  periodNote: string;
  description: string;
  relatedPolity?: string;
  sourceNote?: string;
  color: string;
  waypoints: [number, number][];
}

export interface ThenAndNowComparison {
  id: string;
  historicalName: string;
  modernName: string;
  aspect: 'Аймак / мамлекет' | 'Шаар / конуш' | 'Тарыхый аталыш';
  changeSummary: string;
}

export interface ModernCountryCorrespondence {
  countryName: string;
  modernRegions: string[];
  relationshipType: string;
  explanation: string;
}

export interface CardinalGeographyNote {
  direction: 'Түндүк' | 'Түштүк' | 'Чыгыш' | 'Батыш';
  title: string;
  explanation: string;
}

export interface HistoricalMapConfig {
  center: [number, number];
  zoom: number;
  modernCenter?: [number, number];
  modernZoom?: number;
  mapPeriodHeading?: string;
  mapScaleHint?: string;
  mapScopeNote: string;
  borderAccuracyDisclaimer?: string;
  zones: HistoricalMapZone[];
  markers: HistoricalMapMarker[];
  routes?: HistoricalMapRoute[];
  thenAndNow: ThenAndNowComparison[];
  modernCountries?: ModernCountryCorrespondence[];
  cardinalDirections?: CardinalGeographyNote[];
}

export interface DailyLifeAspect {
  id:
    | 'clothing'
    | 'housing'
    | 'food'
    | 'traditions'
    | 'cultureReligion'
    | 'economyCrafts'
    | 'tools'
    | 'military';
  title: string;
  summary: string;
  details: string[];
  evidenceType:
    | 'Археологиялык-тарыхый далил'
    | 'Жазма булак жана этнография'
    | 'Архив жана музей'
    | 'Тарыхый-көркөм реконструкция';
  evidenceNote: string;
  image: string;
  imageCaption: string;
}

export interface EraGalleryItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  category:
    | 'Археологиялык табылгалар'
    | 'Эстеликтер жана сәулет'
    | 'Архивдик сүрөттөр'
    | 'Карталар жана кол жазмалар'
    | 'Салттуу тиричилик (реконструкция)';
  explanation: string;
  yearOrPeriod?: string;
  isArtisticReconstruction?: boolean;
  mapMarkerId?: string;
}

export interface TimeEraSource {
  title: string;
  type: 'Тарыхый булак' | 'Археологиялык изилдөө' | 'Архив жана музей' | 'Академиялык эмгек';
  note: string;
}

export interface HistoricalEra {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  exhibitionSubtitle?: string;
  periodLabel: string;
  startYearLabel?: string;
  endYearLabel?: string;
  chronologyNote: string;
  ethnicContinuityNote?: string;
  leadershipEvidenceNote?: string;
  chronologyMilestones?: ChronologyMilestone[];
  factualDistinctions?: EraFactualDistinctions;
  heroImage: string;
  heroImagePosition?: string;
  summary: string;
  overview: string[];
  politicalSituation: string;
  politiesAndTribes: string[];
  culturalTraditionsNote: string;
  territories: string[];
  territoryDescription: string;
  keyHighlights: string[];
  historicalMap: HistoricalMapConfig;
  events: TimeEraEvent[];
  figures: TimeEraFigure[];
  dailyLife: DailyLifeAspect[];
  locations: TimeEraLocation[];
  gallery: EraGalleryItem[];
  facts: string[];
  sources: TimeEraSource[];
}

