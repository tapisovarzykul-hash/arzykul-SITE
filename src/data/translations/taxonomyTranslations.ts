import type { Language } from '../homepageData';
import type { FigureCategory, FigurePeriodGroup } from '../figuresData';
import type { WriterCategory, WriterEraGroup } from '../writersData';
import type {
  BoundaryStatus,
  CardinalGeographyNote,
  DailyLifeAspect,
  EraGalleryItem,
  FigureEvidenceStatus,
  FigureVisualBasis,
  HistoricalMapMarker,
  HistoricalMapRoute,
  ThenAndNowComparison,
  TimeEraSource,
  ZoneControlNature,
} from '../timeMachineTypes';

export function getLocaleCode(language: Language): string {
  if (language === 'RU') return 'ru';
  if (language === 'EN') return 'en';
  return 'ky';
}

export function getHtmlLang(language: Language): string {
  return getLocaleCode(language);
}

const REGION_MAP: Record<string, { RU: string; EN: string }> = {
  Бардыгы: { RU: 'Все', EN: 'All' },
  'Чүй облусу': { RU: 'Чуйская область', EN: 'Chuy Region' },
  'Нарын облусу': { RU: 'Нарынская область', EN: 'Naryn Region' },
  'Ош облусу': { RU: 'Ошская область', EN: 'Osh Region' },
  'Жалал-Абад облусу': { RU: 'Джалал-Абадская область', EN: 'Jalal-Abad Region' },
  'Талас облусу': { RU: 'Таласская область', EN: 'Talas Region' },
  'Ысык-Көл облусу': { RU: 'Иссык-Кульская область', EN: 'Issyk-Kul Region' },
  'Баткен облусу': { RU: 'Баткенская область', EN: 'Batken Region' },
};

export function translateRegion(region: string, language: Language): string {
  if (language === 'KG') return region;
  return REGION_MAP[region]?.[language] ?? region;
}

const CITY_MAP: Record<string, { name: Record<Language, string>; subtitle: Record<Language, string> }> = {
  bishkek: {
    name: { KG: 'Бишкек', RU: 'Бишкек', EN: 'Bishkek' },
    subtitle: { KG: 'Борбор шаар', RU: 'Столица', EN: 'Capital City' },
  },
  osh: {
    name: { KG: 'Ош', RU: 'Ош', EN: 'Osh' },
    subtitle: { KG: 'Түштүк борбор', RU: 'Южная столица', EN: 'Southern Capital' },
  },
};

export function translateCityName(cityId: string, fallback: string, language: Language): string {
  return CITY_MAP[cityId]?.name[language] ?? fallback;
}

export function translateCitySubtitle(cityId: string, fallback: string, language: Language): string {
  return CITY_MAP[cityId]?.subtitle[language] ?? fallback;
}

const HOMEPAGE_ERA_TAGS: Record<string, { RU: string; EN: string }> = {
  'X–XI кылым · Караханид доору': {
    RU: 'X–XI вв. · Эпоха Караханидов',
    EN: '10th–11th c. · Karakhanid Era',
  },
  'Б.з.ч. II–I миң жылдык': {
    RU: 'II–I тыс. до н.э.',
    EN: '2nd–1st Millennium BCE',
  },
  'Табигый-тарыхый корук': {
    RU: 'Природно-исторический заповедник',
    EN: 'Natural & Historical Reserve',
  },
  'XV кылым': {
    RU: 'XV век',
    EN: '15th Century',
  },
  'XI–XII кылымдар': {
    RU: 'XI–XII века',
    EN: '11th–12th Centuries',
  },
  'ЮНЕСКО (2009-ж.)': {
    RU: 'ЮНЕСКО (2009 г.)',
    EN: 'UNESCO (2009)',
  },
  'XI кылым': {
    RU: 'XI век',
    EN: '11th Century',
  },
  'XIV кылым (1334-ж.)': {
    RU: 'XIV век (1334 г.)',
    EN: '14th Century (1334)',
  },
  'Б.з.ч. III–I миң ж.': {
    RU: 'III–I тыс. до н.э.',
    EN: '3rd–1st Millennium BCE',
  },
  'Тарыхый жай': {
    RU: 'Исторический объект',
    EN: 'Historical Site',
  },
};

export function translateHomepageEraTag(era: string, language: Language): string {
  if (language === 'KG') return era;
  return HOMEPAGE_ERA_TAGS[era]?.[language] ?? era;
}

const FIGURE_CATEGORY_MAP: Record<FigureCategory, { RU: string; EN: string }> = {
  Баатырлар: { RU: 'Батыры', EN: 'Heroes' },
  'Хандар жана башкаруучулар': { RU: 'Ханы и правители', EN: 'Khans & Rulers' },
  'Мамлекеттик ишмерлер': { RU: 'Государственные деятели', EN: 'Statespeople' },
  'Аялзат тарыхындагы инсандар': { RU: 'Выдающиеся женщины истории', EN: 'Historic Women Leaders' },
  'Акындар жана манасчылар': { RU: 'Акыны и манасчи', EN: 'Akyn Poets & Manaschi' },
  'Жазуучулар жана ойчулдар': { RU: 'Писатели и мыслители', EN: 'Writers & Thinkers' },
  'Окумуштуулар жана маданият ишмерлери': {
    RU: 'Учёные и деятели культуры',
    EN: 'Scholars & Cultural Figures',
  },
};

export function translateFigureCategory(cat: string, language: Language): string {
  if (language === 'KG') return cat;
  return FIGURE_CATEGORY_MAP[cat as FigureCategory]?.[language] ?? cat;
}

const FIGURE_PERIOD_MAP: Record<FigurePeriodGroup, { RU: string; EN: string }> = {
  'Бардык доорлор': { RU: 'Все эпохи', EN: 'All Eras' },
  'Эпикалык салт': { RU: 'Эпическая традиция', EN: 'Epic Tradition' },
  'Байыркы жана орто кылымдар': { RU: 'Древность и Средневековье', EN: 'Antiquity & Middle Ages' },
  'XVII–XVIII кылымдар': { RU: 'XVII–XVIII века', EN: '17th–18th Centuries' },
  'XIX кылым': { RU: 'XIX век', EN: '19th Century' },
  'XX–XXI кылымдар': { RU: 'XX–XXI века', EN: '20th–21st Centuries' },
};

export function translateFigurePeriodGroup(group: string, language: Language): string {
  if (language === 'KG') return group;
  return FIGURE_PERIOD_MAP[group as FigurePeriodGroup]?.[language] ?? group;
}

const FIGURE_SOURCE_BASIS_MAP: Record<'Тарыхый булак' | 'Эпикалык салт', { RU: string; EN: string }> = {
  'Тарыхый булак': { RU: 'Исторический источник', EN: 'Historical Record' },
  'Эпикалык салт': { RU: 'Эпическая традиция', EN: 'Epic Tradition' },
};

export function translateFigureSourceBasis(basis: string, language: Language): string {
  if (language === 'KG') return basis;
  return FIGURE_SOURCE_BASIS_MAP[basis as 'Тарыхый булак' | 'Эпикалык салт']?.[language] ?? basis;
}

const FIGURE_TRADITION_TAG_MAP: Record<
  'Тарыхый маалымат' | 'Эпикалык салт боюнча',
  { RU: string; EN: string }
> = {
  'Тарыхый маалымат': { RU: 'Исторические сведения', EN: 'Historical Record' },
  'Эпикалык салт боюнча': { RU: 'По эпической традиции', EN: 'Per Epic Tradition' },
};

export function translateFigureTraditionTag(tag: string, language: Language): string {
  if (language === 'KG') return tag;
  return FIGURE_TRADITION_TAG_MAP[tag as 'Тарыхый маалымат' | 'Эпикалык салт боюнча']?.[language] ?? tag;
}

const FIGURE_SOURCE_TYPE_MAP: Record<
  'Тарыхый эмгек' | 'Архив жана музей' | 'Эпикалык-фольклордук булак',
  { RU: string; EN: string }
> = {
  'Тарыхый эмгек': { RU: 'Исторический труд', EN: 'Historical Scholarship' },
  'Архив жана музей': { RU: 'Архив и музей', EN: 'Archive & Museum' },
  'Эпикалык-фольклордук булак': { RU: 'Эпико-фольклорный источник', EN: 'Epic & Folklore Source' },
};

export function translateFigureSourceType(type: string, language: Language): string {
  if (language === 'KG') return type;
  return FIGURE_SOURCE_TYPE_MAP[type as keyof typeof FIGURE_SOURCE_TYPE_MAP]?.[language] ?? type;
}

const WRITER_CATEGORY_MAP: Record<WriterCategory, { RU: string; EN: string }> = {
  Жазуучулар: { RU: 'Писатели', EN: 'Writers' },
  Акындар: { RU: 'Поэты', EN: 'Poets' },
  Манасчылар: { RU: 'Манасчи', EN: 'Manaschi Storytellers' },
  Драматургдар: { RU: 'Драматурги', EN: 'Playwrights' },
  'Агартуучулар жана тилчилер': {
    RU: 'Просветители и языковеды',
    EN: 'Educators & Linguists',
  },
  'Адабият таануучулар': { RU: 'Литературоведы', EN: 'Literary Scholars' },
};

export function translateWriterCategory(cat: string, language: Language): string {
  if (language === 'KG') return cat;
  return WRITER_CATEGORY_MAP[cat as WriterCategory]?.[language] ?? cat;
}

const WRITER_ERA_MAP: Record<WriterEraGroup, { RU: string; EN: string }> = {
  'Бардык доорлор': { RU: 'Все эпохи', EN: 'All Eras' },
  'XIX к. — XX к. башы (Төкмөчүлүк жана агартуу доору)': {
    RU: 'XIX — нач. XX в. (Устная поэзия и просвещение)',
    EN: '19th – Early 20th c. (Oral Poetry & Enlightenment)',
  },
  '1920–1950-жж. (Кыргыз жазма адабиятынын түптөлүшү)': {
    RU: '1920–1950-е гг. (Становление письменной литературы)',
    EN: '1920s–1950s (Founding of Written Literature)',
  },
  '1950–1990-жж. (Классикалык өнүгүү доору)': {
    RU: '1950–1990-е гг. (Эпоха классического расцвета)',
    EN: '1950s–1990s (Classical Literary Era)',
  },
  'XX–XXI кк. чеги (Эгемендүүлүк доору)': {
    RU: 'Рубеж XX–XXI вв. (Эпоха независимости)',
    EN: 'Late 20th – 21st c. (Independence Era)',
  },
};

export function translateWriterEraGroup(era: string, language: Language): string {
  if (language === 'KG') return era;
  return WRITER_ERA_MAP[era as WriterEraGroup]?.[language] ?? era;
}

const WRITER_MEDIA_CAT_MAP: Record<string, { RU: string; EN: string }> = {
  Портрет: { RU: 'Портрет', EN: 'Portrait' },
  'Тарыхый сүрөт': { RU: 'Историческое фото', EN: 'Historical Photo' },
  'Китеп мукабасы': { RU: 'Обложка книги', EN: 'Book Cover' },
  'Кол жазма': { RU: 'Рукопись', EN: 'Manuscript' },
  Музей: { RU: 'Музей', EN: 'Museum' },
  Эстелик: { RU: 'Памятник', EN: 'Monument' },
  'Адабий иш-чара': { RU: 'Литературное событие', EN: 'Literary Event' },
};

export function translateWriterMediaCategory(cat: string, language: Language): string {
  if (language === 'KG') return cat;
  return WRITER_MEDIA_CAT_MAP[cat]?.[language] ?? cat;
}

const WRITER_MONUMENT_KIND_MAP: Record<string, { RU: string; EN: string }> = {
  Музей: { RU: 'Музей', EN: 'Museum' },
  Эстелик: { RU: 'Памятник', EN: 'Monument' },
  'Мемориалдык жай': { RU: 'Мемориальный комплекс', EN: 'Memorial Site' },
};

export function translateWriterMonumentKind(kind: string, language: Language): string {
  if (language === 'KG') return kind;
  return WRITER_MONUMENT_KIND_MAP[kind]?.[language] ?? kind;
}

const WRITER_SOURCE_CAT_MAP: Record<string, { RU: string; EN: string }> = {
  'Документалдык тарыхый булак': {
    RU: 'Документальный исторический источник',
    EN: 'Documentary Historical Source',
  },
  'Архив жана музей фонду': {
    RU: 'Архивный и музейный фонд',
    EN: 'Archival & Museum Collection',
  },
  'Эскерүүлөр жана оозеки салт': {
    RU: 'Воспоминания и устная традиция',
    EN: 'Memoirs & Oral Tradition',
  },
};

export function translateWriterSourceCategory(cat: string, language: Language): string {
  if (language === 'KG') return cat;
  return WRITER_SOURCE_CAT_MAP[cat]?.[language] ?? cat;
}

// --- Time Machine Taxonomies ---

const TM_VISUAL_BASIS_MAP: Record<FigureVisualBasis, { RU: string; EN: string }> = {
  'Тарыхый архивдик сүрөт': { RU: 'Историческое архивное фото', EN: 'Historical Archival Photo' },
  'Кол жазма / китеп булагы': { RU: 'Рукопись / книжный источник', EN: 'Manuscript / Textual Source' },
  'Эстелик же тарыхый жай (символдук сүрөт)': {
    RU: 'Памятник или историческое место (символич. образ)',
    EN: 'Monument or Historic Site (Symbolic Image)',
  },
  'Археологиялык-тарыхый реконструкция': {
    RU: 'Археолого-историческая реконструкция',
    EN: 'Archaeological-Historical Reconstruction',
  },
};

export function translateVisualBasis(basis: FigureVisualBasis | string, language: Language): string {
  if (language === 'KG') return basis;
  return TM_VISUAL_BASIS_MAP[basis as FigureVisualBasis]?.[language] ?? basis;
}

const TM_EVIDENCE_STATUS_MAP: Record<FigureEvidenceStatus, { RU: string; EN: string }> = {
  'Тарыхый тастыкталган инсан': {
    RU: 'Исторически подтверждённая личность',
    EN: 'Historically Verified Figure',
  },
  'Антикалык баян каарманы': {
    RU: 'Персонаж античных хроник',
    EN: 'Figure from Classical Chronicles',
  },
  'Археологиялык далил (жеке ысымы белгисиз)': {
    RU: 'Археологическое свидетельство (личное имя неизвестно)',
    EN: 'Archaeological Evidence (Personal Name Unknown)',
  },
};

export function translateEvidenceStatus(status: FigureEvidenceStatus | string, language: Language): string {
  if (language === 'KG') return status;
  return TM_EVIDENCE_STATUS_MAP[status as FigureEvidenceStatus]?.[language] ?? status;
}

const TM_BOUNDARY_STATUS_MAP: Record<BoundaryStatus, { RU: string; EN: string }> = {
  'Тарыхый тастыкталган аймак': {
    RU: 'Исторически подтверждённая территория',
    EN: 'Historically Verified Territory',
  },
  'Туруктуу конуш жана чарбалык аймак': {
    RU: 'Зона оседлых поселений и земледелия',
    EN: 'Settled & Agricultural Zone',
  },
  'Болжолдуу маданий таралуу': {
    RU: 'Предполагаемое культурное распространение',
    EN: 'Approximate Cultural Distribution',
  },
  'Саясий таасир чөйрөсү': {
    RU: 'Сфера политического влияния',
    EN: 'Sphere of Political Influence',
  },
  'Талаштуу / өзгөрмөлүү аймак': {
    RU: 'Спорная / изменчивая территория',
    EN: 'Contested / Shifting Frontier',
  },
  'Болжолдуу чек ара': {
    RU: 'Приблизительная граница',
    EN: 'Approximate Boundary',
  },
  'Коңшу мамлекет / чөлкөм': {
    RU: 'Соседнее государство / регион',
    EN: 'Neighboring State / Region',
  },
};

export function translateBoundaryStatus(status: BoundaryStatus | string, language: Language): string {
  if (language === 'KG') return status;
  return TM_BOUNDARY_STATUS_MAP[status as BoundaryStatus]?.[language] ?? status;
}

const TM_CONTROL_NATURE_MAP: Record<ZoneControlNature, { RU: string; EN: string }> = {
  'Туруктуу мамлекеттик бийлик': {
    RU: 'Устойчивая государственная власть',
    EN: 'Established State Authority',
  },
  'Көчмөн конфедерация / уруулук көзөмөл': {
    RU: 'Кочевая конфедерация / родоплеменной контроль',
    EN: 'Nomadic Confederation / Tribal Control',
  },
  'Саясий таасир чөйрөсү': {
    RU: 'Сфера политического влияния',
    EN: 'Sphere of Political Influence',
  },
  'Маданий-археологиялык таралуу (бирдиктүү мамлекет эмес)': {
    RU: 'Культурно-археологический ареал (не единое государство)',
    EN: 'Cultural-Archaeological Spread (Not a Unified State)',
  },
  'Автономиялуу же протектораттык абал': {
    RU: 'Автономный или протекторатный статус',
    EN: 'Autonomous or Protectorate Status',
  },
  'Коңшу мамлекет / саясий чөлкөм': {
    RU: 'Соседнее государство / политический регион',
    EN: 'Neighboring Polity / Political Region',
  },
};

export function translateControlNature(nature: ZoneControlNature | string, language: Language): string {
  if (language === 'KG') return nature;
  return TM_CONTROL_NATURE_MAP[nature as ZoneControlNature]?.[language] ?? nature;
}

const TM_MARKER_CATEGORY_MAP: Record<HistoricalMapMarker['category'], { RU: string; EN: string }> = {
  'Ордо шаар / борбор': { RU: 'Столица / ставка', EN: 'Capital / Royal Seat' },
  'Тарыхый конуш': { RU: 'Историческое поселение', EN: 'Historic Settlement' },
  'Археологиялык жай': { RU: 'Археологический памятник', EN: 'Archaeological Site' },
  'Чеп / коргон': { RU: 'Крепость / укрепление', EN: 'Fortress / Citadel' },
  'Маданий-руханий жай': { RU: 'Культурно-духовный центр', EN: 'Cultural & Sacred Site' },
};

export function translateMapMarkerCategory(cat: HistoricalMapMarker['category'] | string, language: Language): string {
  if (language === 'KG') return cat;
  return TM_MARKER_CATEGORY_MAP[cat as HistoricalMapMarker['category']]?.[language] ?? cat;
}

const TM_ROUTE_CATEGORY_MAP: Record<HistoricalMapRoute['category'], { RU: string; EN: string }> = {
  'Миграция багыты': { RU: 'Путь миграции', EN: 'Migration Route' },
  'Соода жолу': { RU: 'Торговый путь', EN: 'Trade Route' },
  'Аскердик жортуул': { RU: 'Военный поход', EN: 'Military Campaign' },
  'Маданий байланыш': { RU: 'Культурный контакт', EN: 'Cultural Exchange Route' },
};

export function translateRouteCategory(cat: HistoricalMapRoute['category'] | string, language: Language): string {
  if (language === 'KG') return cat;
  return TM_ROUTE_CATEGORY_MAP[cat as HistoricalMapRoute['category']]?.[language] ?? cat;
}

const TM_ROUTE_EVIDENCE_MAP: Record<HistoricalMapRoute['evidenceLevel'], { RU: string; EN: string }> = {
  'Такталган багыт': { RU: 'Подтверждённый маршрут', EN: 'Verified Route' },
  'Болжолдуу багыт': { RU: 'Предполагаемый маршрут', EN: 'Approximate Route' },
};

export function translateRouteEvidenceLevel(
  level: HistoricalMapRoute['evidenceLevel'] | string,
  language: Language
): string {
  if (language === 'KG') return level;
  return TM_ROUTE_EVIDENCE_MAP[level as HistoricalMapRoute['evidenceLevel']]?.[language] ?? level;
}

const TM_THEN_NOW_ASPECT_MAP: Record<ThenAndNowComparison['aspect'], { RU: string; EN: string }> = {
  'Аймак / мамлекет': { RU: 'Регион / государство', EN: 'Region / Polity' },
  'Шаар / конуш': { RU: 'Город / поселение', EN: 'City / Settlement' },
  'Тарыхый аталыш': { RU: 'Историческое название', EN: 'Historical Toponym' },
};

export function translateThenAndNowAspect(
  aspect: ThenAndNowComparison['aspect'] | string,
  language: Language
): string {
  if (language === 'KG') return aspect;
  return TM_THEN_NOW_ASPECT_MAP[aspect as ThenAndNowComparison['aspect']]?.[language] ?? aspect;
}

const TM_CARDINAL_MAP: Record<CardinalGeographyNote['direction'], { RU: string; EN: string }> = {
  Түндүк: { RU: 'Север', EN: 'North' },
  Түштүк: { RU: 'Юг', EN: 'South' },
  Чыгыш: { RU: 'Восток', EN: 'East' },
  Батыш: { RU: 'Запад', EN: 'West' },
};

export function translateCardinalDirection(
  dir: CardinalGeographyNote['direction'] | string,
  language: Language
): string {
  if (language === 'KG') return dir;
  return TM_CARDINAL_MAP[dir as CardinalGeographyNote['direction']]?.[language] ?? dir;
}

const TM_DAILY_EVIDENCE_MAP: Record<DailyLifeAspect['evidenceType'], { RU: string; EN: string }> = {
  'Археологиялык-тарыхый далил': {
    RU: 'Археолого-историческое свидетельство',
    EN: 'Archaeological & Historical Evidence',
  },
  'Жазма булак жана этнография': {
    RU: 'Письменные источники и этнография',
    EN: 'Written Records & Ethnography',
  },
  'Архив жана музей': {
    RU: 'Архивные и музейные фонды',
    EN: 'Archival & Museum Records',
  },
  'Тарыхый-көркөм реконструкция': {
    RU: 'Историко-художественная реконструкция',
    EN: 'Historical-Artistic Reconstruction',
  },
};

export function translateDailyLifeEvidenceType(
  ev: DailyLifeAspect['evidenceType'] | string,
  language: Language
): string {
  if (language === 'KG') return ev;
  return TM_DAILY_EVIDENCE_MAP[ev as DailyLifeAspect['evidenceType']]?.[language] ?? ev;
}

const TM_GALLERY_CAT_MAP: Record<EraGalleryItem['category'], { RU: string; EN: string }> = {
  'Археологиялык табылгалар': { RU: 'Археологические находки', EN: 'Archaeological Finds' },
  'Эстеликтер жана сәулет': { RU: 'Памятники и архитектура', EN: 'Monuments & Architecture' },
  'Архивдик сүрөттөр': { RU: 'Архивные фотографии', EN: 'Archival Photographs' },
  'Карталар жана кол жазмалар': { RU: 'Карты и рукописи', EN: 'Maps & Manuscripts' },
  'Салттуу тиричилик (реконструкция)': {
    RU: 'Традиционный быт (реконструкция)',
    EN: 'Traditional Life (Reconstruction)',
  },
};

export function translateEraGalleryCategory(cat: EraGalleryItem['category'] | string, language: Language): string {
  if (language === 'KG') return cat;
  return TM_GALLERY_CAT_MAP[cat as EraGalleryItem['category']]?.[language] ?? cat;
}

const TM_SOURCE_TYPE_MAP: Record<TimeEraSource['type'], { RU: string; EN: string }> = {
  'Тарыхый булак': { RU: 'Исторический источник', EN: 'Primary Historical Source' },
  'Археологиялык изилдөө': { RU: 'Археологическое исследование', EN: 'Archaeological Study' },
  'Архив жана музей': { RU: 'Архив и музей', EN: 'Archive & Museum' },
  'Академиялык эмгек': { RU: 'Академический труд', EN: 'Academic Scholarship' },
};

export function translateEraSourceType(type: TimeEraSource['type'] | string, language: Language): string {
  if (language === 'KG') return type;
  return TM_SOURCE_TYPE_MAP[type as TimeEraSource['type']]?.[language] ?? type;
}
