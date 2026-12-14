import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Crown,
  Flame,
  History,
  Image as ImageIcon,
  Info,
  Landmark,
  MapPin,
  Scale,
  ScrollText,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import HeritageImage from '../components/common/HeritageImage';
import { OymokDivider, TundukWatermark } from '../components/KyrgyzOrnament';
import TimeMachineTimeline from '../components/timemachine/TimeMachineTimeline';
import TimeMachineHistoricalMap from '../components/timemachine/TimeMachineHistoricalMap';
import TimeMachineDailyLife from '../components/timemachine/TimeMachineDailyLife';
import TimeMachineGallery from '../components/timemachine/TimeMachineGallery';
import TimeMachineDetailModal, {
  TimeMachineModalPayload,
} from '../components/timemachine/TimeMachineDetailModal';
import {
  HISTORICAL_ERAS,
  HistoricalEra,
} from '../data/timeMachineData';
import { getLocalizedEra } from '../data/translations/timeMachineTranslations';
import {
  translateEraSourceType,
  translateEvidenceStatus,
  translateVisualBasis,
} from '../data/translations/taxonomyTranslations';

import { useLanguage, type Language } from '../context/LanguageContext';

interface TimeMachinePageProps {
  selectedEraId?: string;
  onGoHome: () => void;
  onSelectEra: (eraId: string) => void;
  onBackToTimeline: () => void;
  onSelectPlace: (slug: string) => void;
  onSelectFigure: (figureId: string) => void;
  onSelectWriter: (writerId: string) => void;
}

const TM_PAGE_COPY: Record<
  Language,
  {
    subsections: {
      overview: string;
      map: string;
      figures: string;
      dailyLife: string;
      events: string;
      gallery: string;
      sources: string;
    };
    eraWord: string;
    eraNavAria: string;
    viewModeAria: string;
    fullPageMode: string;
    tabsMode: string;
    overviewEyebrow: string;
    overviewTitle: string;
    eraStart: string;
    eraEnd: string;
    politicalTitle: string;
    politiesTitle: string;
    culturalTitle: string;
    ethnicTitle: string;
    territoriesTitle: string;
    highlightsTitle: string;
    milestonesEyebrow: string;
    milestonesTitle: string;
    stageWord: string;
    approxLabel: string;
    confirmedLabel: string;
    mapShortBtn: string;
    factualEyebrow: string;
    factualTitle: string;
    confirmedFactsTitle: string;
    interpretationsTitle: string;
    archivalBoundariesTitle: string;
    mapEyebrow: string;
    mapTitle: string;
    locationsHeading: string;
    locationsSub: string;
    modernPrefix: string;
    findingsSuffix: string;
    viewOnMapBtn: string;
    objectBtn: string;
    moreBtn: string;
    figuresEyebrow: string;
    figuresTitle: string;
    figuresSub: string;
    evidenceLimitPrefix: string;
    lifespanPrefix: string;
    photoPrefix: string;
    bioInfoFallback: string;
    openBtn: string;
    dailyLifeEyebrow: string;
    dailyLifeTitle: string;
    dailyLifeSub: string;
    eventsEyebrow: string;
    eventsTitle: string;
    eventsSub: string;
    consequencesPrefix: string;
    participantsPrefix: string;
    galleryEyebrow: string;
    galleryTitle: string;
    galleryEmpty: string;
    factsEyebrow: string;
    factsTitle: string;
    sourcesEyebrow: string;
    sourcesTitle: string;
    accuracyBoxTitle: string;
    accuracyBoxBody: string;
    eraSwitchNavAria: string;
    firstEraFallback: string;
    lastEraFallback: string;
    hubEyebrow: string;
    hubTitle: string;
    hubSubtitle: string;
    passportLabel: string;
    eventWord: string;
    figureWord: string;
    mapPointWord: string;
    photoWord: string;
    keyDirectionsTitle: string;
    exploreFullEraBtn: string;
    catalogEyebrow: string;
    catalogTitle: string;
    openEraPageBtn: string;
  }
> = {
  KG: {
    subsections: {
      overview: 'Баяндама',
      map: 'Карта жана жайлар',
      figures: 'Башкаруучулар',
      dailyLife: 'Элдин жашоосу',
      events: 'Негизги окуялар',
      gallery: 'Галерея',
      sources: 'Булактар',
    },
    eraWord: 'Доор',
    eraNavAria: 'Доордун бөлүмдөрү',
    viewModeAria: 'Көрсөтүү режими',
    fullPageMode: 'Бүт барак',
    tabsMode: 'Бөлүмдөр',
    overviewEyebrow: '01 · Тарыхый баяндама',
    overviewTitle: 'Доордун жалпы мүнөздөмөсү',
    eraStart: 'Доордун башталышы',
    eraEnd: 'Доордун аякташы',
    politicalTitle: 'Саясий абал жана мамлекеттүүлүк',
    politiesTitle: 'Аймактагы негизги мамлекеттер, каганаттар жана уруу бирикмелери',
    culturalTitle: 'Маданий салттар жана руханий мурас',
    ethnicTitle: 'Этностук улантуулук жана тарыхый тактык',
    territoriesTitle: 'Тарыхый аймактар',
    highlightsTitle: 'Негизги өзгөчөлүктөр',
    milestonesEyebrow: 'Доордун хронологиялык тилкеси',
    milestonesTitle: 'Негизги хронологиялык этаптар',
    stageWord: 'этап',
    approxLabel: 'Болжолдуу',
    confirmedLabel: 'Такталган',
    mapShortBtn: 'Карта',
    factualEyebrow: 'Илимий тактык жана методология',
    factualTitle: 'Такталган фактылар, илимий жоромолдор жана булактардын чеги',
    confirmedFactsTitle: 'Тастыкталган фактылар',
    interpretationsTitle: 'Илимий жоромолдор',
    archivalBoundariesTitle: 'Булак чеги жана этностук тактык',
    mapEyebrow: '02 · Интерактивдүү тарыхый география',
    mapTitle: 'Тарыхый карта, географиялык жайлар жана «Ошондо жана азыр»',
    locationsHeading: 'Тарыхый жайлар, конуштар жана археологиялык эстеликтер',
    locationsSub:
      'Толук сүрөттөмөнү, археологиялык табылгаларды ачуу үчүн карточканы басыңыз же түз картадагы чекитке өтүңүз.',
    modernPrefix: 'Азыркы:',
    findingsSuffix: 'негизги табылга жана далил',
    viewOnMapBtn: 'Картадан көрүү',
    objectBtn: 'Объект',
    moreBtn: 'Толугураак',
    figuresEyebrow: '03 · Башкаруучулар, баатырлар жана ойчулдар',
    figuresTitle: 'Башкаруучулар жана тарыхый инсандар',
    figuresSub:
      'Инсандын толук өмүр баянын, башкаруу мезгилин, тарыхтагы ордун жана сүрөт булагынын мүнөздөмөсүн көрүү үчүн карточканы басыңыз.',
    evidenceLimitPrefix: 'Бийлик жана инсандар боюнча булактардын чеги:',
    lifespanPrefix: 'Өмүр жылдары:',
    photoPrefix: 'Сүрөт:',
    bioInfoFallback: 'Өмүр баян маалыматы',
    openBtn: 'Ачуу',
    dailyLifeEyebrow: '04 · Турмуш-тиричилик жана маданият',
    dailyLifeTitle: 'Бул доордогу элдин жашоосу',
    dailyLifeSub:
      'Кийим-кечеден тартып турак жай, тамак-аш, чарба, каада-салт жана аскердик түзүлүшкө чейинки 8 багытты изилдеңиз. Археологиялык далилдер менен көркөм реконструкциялар айырмаланып көрсөтүлгөн.',
    eventsEyebrow: '05 · Хронология жана бурулуштар',
    eventsTitle: 'Маанилүү тарыхый окуялар',
    eventsSub:
      'Окуянын деталдарын, тарыхый кесепетин, байланыштуу инсандарды жана булак негизин ачуу үчүн каалаган карточканы басыңыз же түз картадан көрүңүз.',
    consequencesPrefix: 'Кесепети:',
    participantsPrefix: 'Катышкан инсандар:',
    galleryEyebrow: '06 · Музей фонду',
    galleryTitle: 'Тарыхый галерея: табылгалар, эстеликтер жана архив',
    galleryEmpty: 'Бул доор боюнча галерея материалдары жакында толукталат.',
    factsEyebrow: 'Кызыктуу тарыхый фактылар',
    factsTitle: 'Доордун өзгөчө барактары',
    sourcesEyebrow: '07 · Тарыхый булактар',
    sourcesTitle: 'Изилдөөлөр, летопистер жана архивдер',
    accuracyBoxTitle: 'Тарыхый тактык жана методологиялык эскертүү',
    accuracyBoxBody:
      'Бул бөлүмдө документтелген тарыхый-археологиялык фактылар, академиялык жоромолдор жана элдик жашоо-тиричилик боюнча көркөм реконструкциялар ачык ажыратылып берилген. Байыркы жана орто кылымдардагы даталар, уруу чек аралары тарыхый булактардын негизинде болжолдуу көрсөтүлдү.',
    eraSwitchNavAria: 'Доорлор аралык өтүү',
    firstEraFallback: 'Алгачкы доор',
    lastEraFallback: 'Соңку доор',
    hubEyebrow: 'Убакыт машинасы · Санарип тарых музейи',
    hubTitle: 'Кыргызстандын тарыхый доорлоруна саякат',
    hubSubtitle:
      'Байыркы таш доорундагы Саймалуу-Таш петроглифтеринен тартып Сак, Усунь, Түрк каганаттары, Караханиддер доору жана 1991-жылдагы Эгемендүүлүккө чейинки 11 тарыхый баскычты интерактивдүү карта, турмуш-тиричилик музейи жана хронология аркылуу изилдеңиз.',
    passportLabel: 'Доор паспорту',
    eventWord: 'окуя',
    figureWord: 'инсан',
    mapPointWord: 'карта жайы',
    photoWord: 'сүрөт',
    keyDirectionsTitle: 'Бул доордогу негизги багыттар',
    exploreFullEraBtn: 'Доорду толук изилдөө',
    catalogEyebrow: 'Толук хронологиялык каталог',
    catalogTitle: 'Бардык 11 тарыхый доор',
    openEraPageBtn: 'Доор барагын ачуу',
  },
  RU: {
    subsections: {
      overview: 'Обзор',
      map: 'Карта и локации',
      figures: 'Правители',
      dailyLife: 'Быт и культура',
      events: 'Ключевые события',
      gallery: 'Галерея',
      sources: 'Источники',
    },
    eraWord: 'Эпоха',
    eraNavAria: 'Разделы эпохи',
    viewModeAria: 'Режим отображения',
    fullPageMode: 'Вся страница',
    tabsMode: 'По разделам',
    overviewEyebrow: '01 · Исторический обзор',
    overviewTitle: 'Общая характеристика эпохи',
    eraStart: 'Начало эпохи',
    eraEnd: 'Завершение эпохи',
    politicalTitle: 'Политическая обстановка и государственность',
    politiesTitle: 'Основные государства, каганаты и племенные союзы региона',
    culturalTitle: 'Культурные традиции и духовное наследие',
    ethnicTitle: 'Этническая преемственность и историческая точность',
    territoriesTitle: 'Исторические территории',
    highlightsTitle: 'Ключевые особенности',
    milestonesEyebrow: 'Хронологическая лента эпохи',
    milestonesTitle: 'Основные хронологические этапы',
    stageWord: 'этап.',
    approxLabel: 'Приблизительно',
    confirmedLabel: 'Подтверждено',
    mapShortBtn: 'Карта',
    factualEyebrow: 'Научная достоверность и методология',
    factualTitle: 'Подтверждённые факты, научные интерпретации и границы источников',
    confirmedFactsTitle: 'Подтверждённые факты',
    interpretationsTitle: 'Научные интерпретации',
    archivalBoundariesTitle: 'Пределы источников и этническая точность',
    mapEyebrow: '02 · Интерактивная историческая география',
    mapTitle: 'Историческая карта, локации и режим «Тогда и сейчас»',
    locationsHeading: 'Исторические места, поселения и археологические памятники',
    locationsSub:
      'Нажмите на карточку, чтобы открыть полное описание и археологические находки, либо перейдите к точке на карте.',
    modernPrefix: 'Сейчас:',
    findingsSuffix: 'основных находок и свидетельств',
    viewOnMapBtn: 'Показать на карте',
    objectBtn: 'Памятник',
    moreBtn: 'Подробнее',
    figuresEyebrow: '03 · Правители, батыры и мыслители',
    figuresTitle: 'Правители и исторические личности',
    figuresSub:
      'Нажмите на карточку, чтобы открыть подробную биографию, период правления, историческую роль и характер визуального источника.',
    evidenceLimitPrefix: 'Пределы источников о власти и личностях:',
    lifespanPrefix: 'Годы жизни:',
    photoPrefix: 'Изображение:',
    bioInfoFallback: 'Биографическая справка',
    openBtn: 'Открыть',
    dailyLifeEyebrow: '04 · Повседневная жизнь и культура',
    dailyLifeTitle: 'Быт и уклад жизни народа в эту эпоху',
    dailyLifeSub:
      'Изучите 8 аспектов жизни: от одежды и жилища до кухни, хозяйства, обычаев и военного дела. Археологические данные чётко отделены от художественных реконструкций.',
    eventsEyebrow: '05 · Хронология и поворотные моменты',
    eventsTitle: 'Важнейшие исторические события',
    eventsSub:
      'Нажмите на любую карточку, чтобы узнать подробности события, последствия, участников и источники, или отметьте точку на карте.',
    consequencesPrefix: 'Последствия:',
    participantsPrefix: 'Участники:',
    galleryEyebrow: '06 · Музейный фонд',
    galleryTitle: 'Историческая галерея: находки, памятники и архив',
    galleryEmpty: 'Материалы галереи для этой эпохи скоро будут дополнены.',
    factsEyebrow: 'Интересные исторические факты',
    factsTitle: 'Примечательные страницы эпохи',
    sourcesEyebrow: '07 · Исторические источники',
    sourcesTitle: 'Исследования, летописи и архивы',
    accuracyBoxTitle: 'Историческая точность и методологическое примечание',
    accuracyBoxBody:
      'В данном разделе документальные историко-археологические факты, академические гипотезы и художественные реконструкции быта чётко разграничены. Даты и границы древних и средневековых периодов приведены с учётом данных исторических источников.',
    eraSwitchNavAria: 'Переход между эпохами',
    firstEraFallback: 'Первая эпоха',
    lastEraFallback: 'Последняя эпоха',
    hubEyebrow: 'Машина времени · Цифровой исторический музей',
    hubTitle: 'Путешествие по историческим эпохам Кыргызстана',
    hubSubtitle:
      'Изучите 11 исторических эпох — от наскальных петроглифов Саймалуу-Таша, саков и усуней до тюркских каганатов, эпохи Караханидов и обретения независимости в 1991 году — через интерактивные карты, быт и хронологию.',
    passportLabel: 'Паспорт эпохи',
    eventWord: 'событ.',
    figureWord: 'личн.',
    mapPointWord: 'локал.',
    photoWord: 'фото',
    keyDirectionsTitle: 'Ключевые направления этой эпохи',
    exploreFullEraBtn: 'Исследовать эпоху полностью',
    catalogEyebrow: 'Полный хронологический каталог',
    catalogTitle: 'Все 11 исторических эпох',
    openEraPageBtn: 'Открыть страницу эпохи',
  },
  EN: {
    subsections: {
      overview: 'Overview',
      map: 'Map & Sites',
      figures: 'Rulers & Leaders',
      dailyLife: 'Daily Life',
      events: 'Key Events',
      gallery: 'Gallery',
      sources: 'Sources',
    },
    eraWord: 'Era',
    eraNavAria: 'Era sections',
    viewModeAria: 'Display mode',
    fullPageMode: 'Full Page',
    tabsMode: 'By Section',
    overviewEyebrow: '01 · Historical Overview',
    overviewTitle: 'General Characteristics of the Era',
    eraStart: 'Beginning of Era',
    eraEnd: 'End of Era',
    politicalTitle: 'Political Landscape and Statehood',
    politiesTitle: 'Major States, Khaganates, and Tribal Confederations',
    culturalTitle: 'Cultural Traditions and Spiritual Heritage',
    ethnicTitle: 'Ethnic Continuity and Historical Precision',
    territoriesTitle: 'Historical Territories',
    highlightsTitle: 'Key Highlights',
    milestonesEyebrow: 'Chronological Timeline of the Era',
    milestonesTitle: 'Key Chronological Milestones',
    stageWord: 'milestones',
    approxLabel: 'Approximate',
    confirmedLabel: 'Confirmed',
    mapShortBtn: 'Map',
    factualEyebrow: 'Scholarly Rigor & Methodology',
    factualTitle: 'Verified Facts, Scholarly Interpretations & Source Boundaries',
    confirmedFactsTitle: 'Verified Facts',
    interpretationsTitle: 'Scholarly Interpretations',
    archivalBoundariesTitle: 'Source Limits & Ethnic Precision',
    mapEyebrow: '02 · Interactive Historical Geography',
    mapTitle: 'Historical Map, Sites & “Then and Now” Comparison',
    locationsHeading: 'Historical Sites, Settlements & Archaeological Monuments',
    locationsSub:
      'Click any card to view full descriptions and archaeological findings, or jump directly to its location on the map.',
    modernPrefix: 'Modern:',
    findingsSuffix: 'key findings & artifacts',
    viewOnMapBtn: 'View on Map',
    objectBtn: 'Monument',
    moreBtn: 'Details',
    figuresEyebrow: '03 · Rulers, Heroes & Thinkers',
    figuresTitle: 'Rulers and Historical Figures',
    figuresSub:
      'Select any card to explore full biographies, reign periods, historical impact, and visual source provenance.',
    evidenceLimitPrefix: 'Source boundaries regarding governance and figures:',
    lifespanPrefix: 'Lifespan:',
    photoPrefix: 'Visual source:',
    bioInfoFallback: 'Biographical Profile',
    openBtn: 'Open',
    dailyLifeEyebrow: '04 · Daily Life & Material Culture',
    dailyLifeTitle: 'Life and Customs of the People in This Era',
    dailyLifeSub:
      'Explore 8 aspects of everyday life from attire and dwellings to cuisine, economy, traditions, and military organization. Archaeological evidence is distinguished from artistic reconstructions.',
    eventsEyebrow: '05 · Chronology & Turning Points',
    eventsTitle: 'Major Historical Events',
    eventsSub:
      'Click any event card to examine historical details, consequences, key participants, and source citations, or locate it on the map.',
    consequencesPrefix: 'Impact:',
    participantsPrefix: 'Key figures:',
    galleryEyebrow: '06 · Museum Collection',
    galleryTitle: 'Historical Gallery: Artifacts, Monuments & Archives',
    galleryEmpty: 'Gallery materials for this era will be added soon.',
    factsEyebrow: 'Remarkable Historical Facts',
    factsTitle: 'Distinctive Highlights of the Era',
    sourcesEyebrow: '07 · Historical Sources',
    sourcesTitle: 'Research, Chronicles & Archives',
    accuracyBoxTitle: 'Historical Accuracy & Methodological Note',
    accuracyBoxBody:
      'This section clearly separates documented historical-archaeological facts, scholarly interpretations, and artistic reconstructions of daily life. Ancient and medieval dates and tribal boundaries are presented as scholarly approximations.',
    eraSwitchNavAria: 'Navigate between eras',
    firstEraFallback: 'First Era',
    lastEraFallback: 'Latest Era',
    hubEyebrow: 'Time Machine · Digital History Museum',
    hubTitle: 'Journey Through the Historical Eras of Kyrgyzstan',
    hubSubtitle:
      'Explore 11 historical eras—from ancient Saimaluu-Tash petroglyphs, Saka, and Wusun confederations to Turkic Khaganates, the Karakhanids, and Independence in 1991—through interactive maps, daily life exhibits, and chronology.',
    passportLabel: 'Era Dossier',
    eventWord: 'events',
    figureWord: 'figures',
    mapPointWord: 'map sites',
    photoWord: 'images',
    keyDirectionsTitle: 'Key Themes of This Era',
    exploreFullEraBtn: 'Explore Full Era',
    catalogEyebrow: 'Complete Chronological Catalog',
    catalogTitle: 'All 11 Historical Eras',
    openEraPageBtn: 'Open Era Page',
  },
};

const ERA_SUBSECTION_KEYS = [
  { id: 'section-overview', num: '01', key: 'overview', icon: ScrollText },
  { id: 'section-map', num: '02', key: 'map', icon: Compass },
  { id: 'section-figures', num: '03', key: 'figures', icon: Crown },
  { id: 'section-daily-life', num: '04', key: 'dailyLife', icon: Flame },
  { id: 'section-events', num: '05', key: 'events', icon: Calendar },
  { id: 'section-gallery', num: '06', key: 'gallery', icon: ImageIcon },
  { id: 'section-sources', num: '07', key: 'sources', icon: BookOpen },
] as const;

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2.5 mb-1.5">
        <span
          aria-hidden="true"
          className="w-[3px] h-5 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0"
        />
        <span className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8] tracking-tight text-balance">
        {title}
      </h2>
    </div>
  );
}

export default function TimeMachinePage({
  selectedEraId,
  onGoHome,
  onSelectEra,
  onBackToTimeline,
  onSelectPlace,
  onSelectFigure,
  onSelectWriter,
}: TimeMachinePageProps) {
  const { language, t } = useLanguage();
  const ui = TM_PAGE_COPY[language];

  const [previewEraId, setPreviewEraId] = useState<string>(
    HISTORICAL_ERAS[0].id
  );
  const [modalPayload, setModalPayload] =
    useState<TimeMachineModalPayload | null>(null);
  const [activeSectionId, setActiveSectionId] =
    useState<string>('section-overview');
  const [sectionViewMode, setSectionViewMode] =
    useState<'scroll' | 'tabs'>('scroll');
  const [focusMarkerId, setFocusMarkerId] = useState<string | undefined>(
    undefined
  );
  const [focusRequestSeq, setFocusRequestSeq] = useState<number>(0);

  const parallaxImgRef = useRef<HTMLDivElement>(null);

  const localizedEras: HistoricalEra[] = useMemo(
    () => HISTORICAL_ERAS.map((era) => getLocalizedEra(era, language)),
    [language]
  );

  const activeEra: HistoricalEra | undefined = useMemo(() => {
    if (!selectedEraId) return undefined;
    return localizedEras.find((era) => era.id === selectedEraId) ?? localizedEras[0];
  }, [localizedEras, selectedEraId]);

  const previewEra: HistoricalEra = useMemo(() => {
    return localizedEras.find((era) => era.id === previewEraId) ?? localizedEras[0];
  }, [localizedEras, previewEraId]);

  const { previousEra, nextEra } = useMemo(() => {
    if (!activeEra) return { previousEra: undefined, nextEra: undefined };
    const idx = localizedEras.findIndex((era) => era.id === activeEra.id);
    return {
      previousEra: idx > 0 ? localizedEras[idx - 1] : undefined,
      nextEra: idx >= 0 && idx < localizedEras.length - 1 ? localizedEras[idx + 1] : undefined,
    };
  }, [localizedEras, activeEra]);

  const previewAdjacent = useMemo(() => {
    const idx = localizedEras.findIndex((era) => era.id === previewEra.id);
    return {
      previousEra: idx > 0 ? localizedEras[idx - 1] : undefined,
      nextEra: idx >= 0 && idx < localizedEras.length - 1 ? localizedEras[idx + 1] : undefined,
    };
  }, [localizedEras, previewEra.id]);

  const localizedModalPayload: TimeMachineModalPayload | null = useMemo(() => {
    if (!modalPayload || !activeEra) return modalPayload;
    if (modalPayload.kind === 'event') {
      const item =
        activeEra.events.find((e) => e.id === modalPayload.item.id) ?? modalPayload.item;
      return { kind: 'event', eraTitle: activeEra.title, item };
    }
    if (modalPayload.kind === 'figure') {
      const item =
        activeEra.figures.find((f) => f.id === modalPayload.item.id) ?? modalPayload.item;
      return { kind: 'figure', eraTitle: activeEra.title, item };
    }
    const item =
      activeEra.locations.find((l) => l.id === modalPayload.item.id) ?? modalPayload.item;
    return { kind: 'location', eraTitle: activeEra.title, item };
  }, [modalPayload, activeEra]);

  useEffect(() => {
    if (selectedEraId) {
      setPreviewEraId(selectedEraId);
    }
    setModalPayload(null);
    setActiveSectionId('section-overview');
    setFocusMarkerId(undefined);
  }, [selectedEraId]);

  // IntersectionObserver scroll-spy when exploring the full exhibition page
  useEffect(() => {
    if (!activeEra || sectionViewMode !== 'scroll') return;
    const ids = ERA_SUBSECTION_KEYS.map((s) => s.id);
    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });
        if (visibleMap.size > 0) {
          let bestId = '';
          let bestRatio = -1;
          for (const id of ids) {
            const ratio = visibleMap.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) setActiveSectionId(bestId);
        }
      },
      { rootMargin: '-120px 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeEra?.id, sectionViewMode]);

  // Subtle GPU-only parallax on the museum hero backdrop (disabled under prefers-reduced-motion)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!parallaxImgRef.current) return;
        const y = Math.min(window.scrollY, 520);
        const translateY = Math.round(y * 0.14);
        parallaxImgRef.current.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.06)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeEra?.id]);

  const scrollToSubsection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    if (sectionViewMode === 'scroll') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo({ top: 320, behavior: 'smooth' });
    }
  };

  const handleFocusMapMarker = (markerId: string) => {
    setActiveSectionId('section-map');
    setFocusMarkerId(markerId);
    setFocusRequestSeq((prev) => prev + 1);
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById('section-map');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  };

  // =========================================================================
  // VIEW A: ERA DETAIL EXHIBITION PAGE (7 INTERACTIVE SUBSECTIONS)
  // =========================================================================
  if (activeEra) {
    const showSection = (id: string) =>
      sectionViewMode === 'scroll' || activeSectionId === id;

    return (
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
        {/* Top Breadcrumbs + Back to Timeline + Adjacent Era Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-5">
          <Breadcrumbs
            items={[
              { label: t.common.home, onClick: onGoHome },
              { label: t.nav.timemachine, onClick: onBackToTimeline },
              { label: activeEra.title },
            ]}
            backLabel={t.timemachine.backToTimeline}
            onBack={onBackToTimeline}
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!previousEra}
              onClick={() => previousEra && onSelectEra(previousEra.id)}
              className={`min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                previousEra
                  ? 'royal-glass-btn cursor-pointer'
                  : 'border border-[#8D6B2B]/15 dark:border-[#C5A15B]/10 bg-[#EFE7D8]/50 dark:bg-[#211B1D]/40 text-[#645952]/50 dark:text-[#A99F94]/40 cursor-not-allowed'
              }`}
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>{t.timemachine.prevEra}</span>
            </button>

            <button
              type="button"
              disabled={!nextEra}
              onClick={() => nextEra && onSelectEra(nextEra.id)}
              className={`min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                nextEra
                  ? 'royal-glass-btn-gold cursor-pointer'
                  : 'border border-[#8D6B2B]/15 dark:border-[#C5A15B]/10 bg-[#EFE7D8]/50 dark:bg-[#211B1D]/40 text-[#645952]/50 dark:text-[#A99F94]/40 cursor-not-allowed'
              }`}
            >
              <span>{t.timemachine.nextEra}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>

        {/* Compact Horizontal Timeline Rail for Quick Era Jumping */}
        <div className="mb-6">
          <TimeMachineTimeline
            eras={localizedEras}
            activeEraId={activeEra.id}
            onSelectEra={onSelectEra}
            compact={true}
          />
        </div>

        {/* Museum Exhibition Hero with Subtle Parallax & Kyrgyz Tunduk Ornament */}
        <section className="relative rounded-2xl overflow-hidden border border-[#8D6B2B]/30 dark:border-[#C5A15B]/25 bg-[#151416] shadow-2xl min-h-[340px] sm:min-h-[430px] flex items-end">
          <div
            ref={parallaxImgRef}
            className="absolute inset-0 will-change-transform"
            style={{ transform: 'translate3d(0, 0, 0) scale(1.06)' }}
          >
            <HeritageImage
              src={activeEra.heroImage}
              alt={activeEra.title}
              loading="eager"
              fetchPriority="high"
              icon="place"
              className={`w-full h-full object-cover opacity-75 ${
                activeEra.heroImagePosition ?? 'object-center'
              }`}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/65 to-[#3D141B]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#151416]/85 via-transparent to-transparent" />

          {/* Traditional Tunduk Ornament Watermark */}
          <TundukWatermark className="hidden sm:block absolute -top-10 -right-10 w-64 h-64 opacity-25 pointer-events-none" />

          <div className="relative z-10 w-full p-5 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#E0C58C] mb-2.5">
              <span className="font-mono font-bold tabular-nums">
                {ui.eraWord} {String(activeEra.order).padStart(2, '0')} /{' '}
                {String(HISTORICAL_ERAS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-[#C5A15B]/50">
                ·
              </span>
              <span className="text-[#E8DDC8]">{activeEra.periodLabel}</span>
            </div>

            <h1 className="font-serif heading-detail-hero font-bold text-[#F6F1E7] leading-[1.12] tracking-tight text-balance max-w-4xl">
              {activeEra.title}
            </h1>

            {activeEra.exhibitionSubtitle && (
              <p className="mt-2 text-sm sm:text-base font-medium text-[#E0C58C] max-w-3xl leading-snug">
                {activeEra.exhibitionSubtitle}
              </p>
            )}

            <p className="mt-3 text-lead text-[#E8DDC8]/90 max-w-3xl leading-relaxed">
              {activeEra.summary}
            </p>

            {/* Transparent Scholarly Chronology Note */}
            <div className="mt-5 inline-flex items-start gap-2.5 max-w-2xl rounded-xl border border-[#C5A15B]/35 bg-[#151416]/65 backdrop-blur-md px-3.5 py-2.5 text-xs text-[#E8DDC8] leading-relaxed">
              <Info className="w-4 h-4 text-[#E0C58C] shrink-0 mt-0.5" />
              <span>{activeEra.chronologyNote}</span>
            </div>
          </div>
        </section>

        {/* Smooth Sticky 7-Subsection Jump Bar + Display Mode Switcher */}
        <nav
          aria-label={ui.eraNavAria}
          className="sticky top-16 z-30 mt-6 rounded-2xl royal-glass px-3 py-2 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-2"
        >
          <div className="flex items-center gap-1 overflow-x-auto chat-scroll">
            {ERA_SUBSECTION_KEYS.map((sub) => {
              const Icon = sub.icon;
              const isActive = activeSectionId === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => scrollToSubsection(sub.id)}
                  className={`min-h-[36px] shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'royal-glass-btn-gold'
                      : 'text-[#241B19] dark:text-[#E8DDC8] hover:bg-[#641D29]/10 dark:hover:bg-[#C5A15B]/12'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive
                        ? 'text-[#E0C58C]'
                        : 'text-[#8D6B2B] dark:text-[#C5A15B]'
                    }`}
                  />
                  <span className="font-mono text-[11px] opacity-80">
                    {sub.num}.
                  </span>
                  <span>{ui.subsections[sub.key]}</span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={ui.viewModeAria}
            className="shrink-0 flex items-center gap-1 self-end xl:self-auto pl-2 xl:border-l border-[#8D6B2B]/20 dark:border-[#C5A15B]/15"
          >
            <button
              type="button"
              aria-pressed={sectionViewMode === 'scroll'}
              onClick={() => setSectionViewMode('scroll')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                sectionViewMode === 'scroll'
                  ? 'royal-glass-btn-gold'
                  : 'text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8]'
              }`}
            >
              {ui.fullPageMode}
            </button>
            <button
              type="button"
              aria-pressed={sectionViewMode === 'tabs'}
              onClick={() => setSectionViewMode('tabs')}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                sectionViewMode === 'tabs'
                  ? 'royal-glass-btn-gold'
                  : 'text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8]'
              }`}
            >
              {ui.tabsMode}
            </button>
          </div>
        </nav>

        {/* ================================================================ */}
        {/* SUBSECTION 1: OVERVIEW, POLITICAL SITUATION, STATES & CULTURES   */}
        {/* ================================================================ */}
        {showSection('section-overview') && (
        <section
          id="section-overview"
          className="scroll-mt-32 mt-10 space-y-7"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Editorial Overview & Political Situation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl royal-glass p-5 sm:p-8">
              <SectionHeader
                eyebrow={ui.overviewEyebrow}
                title={ui.overviewTitle}
              />
              {(activeEra.startYearLabel || activeEra.endYearLabel) && (
                <div className="mb-5 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/70 dark:bg-[#151416]/70 p-3.5 text-xs">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#8D6B2B] dark:text-[#E0C58C] shrink-0 mt-0.5" />
                    <div>
                      <span className="block uppercase tracking-wider text-[10px] font-semibold text-[#645952] dark:text-[#A99F94]">
                        {ui.eraStart}
                      </span>
                      <span className="font-semibold text-[#241B19] dark:text-[#E8DDC8] tabular-nums">
                        {activeEra.startYearLabel ?? activeEra.periodLabel}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:border-l border-[#8D6B2B]/15 dark:border-[#C5A15B]/15 sm:pl-3">
                    <Calendar className="w-4 h-4 text-[#641D29] dark:text-[#E0C58C] shrink-0 mt-0.5" />
                    <div>
                      <span className="block uppercase tracking-wider text-[10px] font-semibold text-[#645952] dark:text-[#A99F94]">
                        {ui.eraEnd}
                      </span>
                      <span className="font-semibold text-[#241B19] dark:text-[#E8DDC8] tabular-nums">
                        {activeEra.endYearLabel ?? activeEra.periodLabel}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              <div className="max-w-prose space-y-4 text-sm sm:text-[15.5px] text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                {activeEra.overview.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'first-letter:text-4xl sm:first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#641D29] dark:first-letter:text-[#E0C58C] first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:mt-1'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Political Situation & Polities / Tribes */}
            <div className="rounded-2xl royal-glass p-5 sm:p-7 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#641D29] dark:text-[#E0C58C] mb-2">
                  <Scale className="w-4 h-4" />
                  <span>{ui.politicalTitle}</span>
                </div>
                <p className="text-sm sm:text-[15px] text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                  {activeEra.politicalSituation}
                </p>
              </div>

              <div className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#C5A15B] mb-3">
                  {ui.politiesTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeEra.politiesAndTribes.map((polity, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/70 dark:bg-[#151416]/70 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#241B19] dark:text-[#E8DDC8] flex items-start gap-2"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#8D6B2B] dark:text-[#C5A15B] mt-0.5 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{polity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#C5A15B] mb-1.5">
                  {ui.culturalTitle}
                </h3>
                <p className="text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                  {activeEra.culturalTraditionsNote}
                </p>
              </div>

              {activeEra.ethnicContinuityNote && (
                <div className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#641D29] dark:text-[#E0C58C] mb-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>{ui.ethnicTitle}</span>
                  </div>
                  <p className="text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                    {activeEra.ethnicContinuityNote}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Historical Territories & Key Highlights */}
          <aside className="lg:col-span-5 rounded-2xl royal-glass p-5 sm:p-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C] mb-2">
                <Compass className="w-4 h-4" />
                <span>{ui.territoriesTitle}</span>
              </div>
              <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed mb-3.5">
                {activeEra.territoryDescription}
              </p>
              <ul className="divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12 text-sm">
                {activeEra.territories.map((territory, idx) => (
                  <li
                    key={idx}
                    className="py-2.5 flex items-start gap-2.5 text-[#241B19] dark:text-[#E8DDC8] font-medium"
                  >
                    <MapPin className="w-4 h-4 text-[#641D29] dark:text-[#C5A15B] shrink-0 mt-0.5" />
                    <span>{territory}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#641D29] dark:text-[#E0C58C] mb-3">
                <Sparkles className="w-4 h-4" />
                <span>{ui.highlightsTitle}</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90">
                {activeEra.keyHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#C5A15B] mt-0.5 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          </div>

          {/* Chronology Milestones Strip (when authored for an era) */}
          {activeEra.chronologyMilestones &&
            activeEra.chronologyMilestones.length > 0 && (
              <div className="rounded-2xl royal-glass p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C] mb-1">
                      <Clock className="w-4 h-4" />
                      <span>{ui.milestonesEyebrow}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
                      {ui.milestonesTitle}
                    </h3>
                  </div>
                  <span className="text-xs text-[#645952] dark:text-[#A99F94] tabular-nums">
                    {activeEra.chronologyMilestones.length} {ui.stageWord}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeEra.chronologyMilestones.map((milestone, idx) => (
                    <div
                      key={milestone.id}
                      className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/65 dark:bg-[#151416]/70 p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs mb-1.5">
                          <span className="font-mono font-bold text-[#641D29] dark:text-[#E0C58C] tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true" className="text-[#8D6B2B]/40">
                            ·
                          </span>
                          <span className="font-mono font-semibold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums">
                            {milestone.dateLabel}
                          </span>
                          {milestone.isApproximate !== undefined && (
                            <>
                              <span aria-hidden="true" className="text-[#8D6B2B]/40">
                                ·
                              </span>
                              <span className="text-[11px] text-[#645952] dark:text-[#A99F94]">
                                {milestone.isApproximate
                                  ? ui.approxLabel
                                  : ui.confirmedLabel}
                              </span>
                            </>
                          )}
                        </div>
                        <h4 className="font-serif text-base font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug">
                          {milestone.title}
                        </h4>
                        <p className="mt-1.5 text-xs sm:text-[13px] text-[#645952] dark:text-[#A99F94] leading-relaxed">
                          {milestone.summary}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#645952] dark:text-[#A99F94] line-clamp-1">
                          {milestone.sourceBasis}
                        </span>
                        {milestone.mapMarkerId && (
                          <button
                            type="button"
                            onClick={() =>
                              handleFocusMapMarker(milestone.mapMarkerId!)
                            }
                            className="shrink-0 min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg royal-glass-btn text-[11px] font-semibold cursor-pointer"
                          >
                            <Compass className="w-3 h-3 text-[#8D6B2B] dark:text-[#E0C58C]" />
                            <span>{ui.mapShortBtn}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Confirmed Facts vs Scholarly Interpretations vs Archival Boundaries */}
          {activeEra.factualDistinctions && (
            <div className="rounded-2xl royal-glass p-5 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#641D29] dark:text-[#E0C58C] mb-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>{ui.factualEyebrow}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-5">
                {ui.factualTitle}
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 bg-[#EFE7D8]/65 dark:bg-[#151416]/70 p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C]">
                    {ui.confirmedFactsTitle}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                    {activeEra.factualDistinctions.confirmedFacts.map(
                      (fact, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#8D6B2B] dark:text-[#E0C58C] mt-0.5 tabular-nums">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{fact}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 bg-[#EFE7D8]/65 dark:bg-[#151416]/70 p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#641D29] dark:text-[#E0C58C]">
                    {ui.interpretationsTitle}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                    {activeEra.factualDistinctions.scholarlyInterpretations.map(
                      (interp, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#641D29] dark:text-[#E0C58C] mt-0.5 tabular-nums">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{interp}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 bg-[#EFE7D8]/65 dark:bg-[#151416]/70 p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                    {ui.archivalBoundariesTitle}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                    {activeEra.factualDistinctions.archivalBoundaries.map(
                      (bound, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#645952] dark:text-[#A99F94] mt-0.5 tabular-nums">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{bound}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>
        )}

        {sectionViewMode === 'scroll' && <OymokDivider className="my-10" />}

        {/* ================================================================ */}
        {/* SUBSECTION 2: DEDICATED HISTORICAL MAP, LOCATIONS & THEN/NOW     */}
        {/* ================================================================ */}
        {showSection('section-map') && (
        <section id="section-map" className="scroll-mt-32 mt-10 space-y-8">
          <div>
            <SectionHeader
              eyebrow={ui.mapEyebrow}
              title={ui.mapTitle}
            />
            <TimeMachineHistoricalMap
              key={activeEra.id}
              era={activeEra}
              onSelectPlace={onSelectPlace}
              focusMarkerId={focusMarkerId}
              focusRequestSeq={focusRequestSeq}
            />
          </div>

          {activeEra.locations.length > 0 && (
            <div>
              <div className="mb-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
                  {ui.locationsHeading}
                </h3>
                <p className="mt-1 text-sm text-[#645952] dark:text-[#A99F94]">
                  {ui.locationsSub}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeEra.locations.map((loc) => (
                  <article
                    key={loc.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setModalPayload({
                        kind: 'location',
                        eraTitle: activeEra.title,
                        item: loc,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setModalPayload({
                          kind: 'location',
                          eraTitle: activeEra.title,
                          item: loc,
                        });
                      }
                    }}
                    className="group rounded-2xl overflow-hidden royal-glass hover:-translate-y-0.5 hover:border-[#C5A15B]/70 transition-all duration-200 flex flex-col sm:flex-row items-stretch text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  >
                    {loc.image && (
                      <div className="aspect-[16/10] sm:aspect-auto sm:w-48 shrink-0 bg-[#151416] overflow-hidden">
                        <HeritageImage
                          src={loc.image}
                          alt={loc.name}
                          icon="place"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#8D6B2B] dark:text-[#E0C58C] font-medium mb-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span>{loc.region}</span>
                          {loc.modernName && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#645952] dark:text-[#A99F94] font-normal">
                                {ui.modernPrefix} {loc.modernName}
                              </span>
                            </>
                          )}
                        </div>
                        <h4 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug group-hover:text-[#641D29] dark:group-hover:text-[#E0C58C] transition-colors">
                          {loc.name}
                        </h4>
                        <p className="mt-1.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
                          {loc.description}
                        </p>
                        {loc.archaeologicalFindings &&
                          loc.archaeologicalFindings.length > 0 && (
                            <p className="mt-2 text-xs text-[#8D6B2B] dark:text-[#E0C58C] font-medium">
                              {loc.archaeologicalFindings.length} {ui.findingsSuffix}
                            </p>
                          )}
                      </div>

                      <div className="pt-2.5 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {loc.mapMarkerId && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleFocusMapMarker(loc.mapMarkerId!);
                              }}
                              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl royal-glass-btn-gold text-xs font-semibold cursor-pointer"
                            >
                              <Compass className="w-3.5 h-3.5" />
                              <span>{ui.viewOnMapBtn}</span>
                            </button>
                          )}
                          {loc.linkedPlaceSlug && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectPlace(loc.linkedPlaceSlug!);
                              }}
                              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl royal-glass-btn text-xs font-semibold cursor-pointer"
                            >
                              <Landmark className="w-3.5 h-3.5" />
                              <span>{ui.objectBtn}</span>
                            </button>
                          )}
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#641D29] dark:text-[#E0C58C]">
                          <span>{ui.moreBtn}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
        )}

        {sectionViewMode === 'scroll' && <OymokDivider className="my-10" />}

        {/* ================================================================ */}
        {/* SUBSECTION 3: RULERS AND HISTORICAL FIGURES                      */}
        {/* ================================================================ */}
        {showSection('section-figures') && (
        <section id="section-figures" className="scroll-mt-32 mt-10">
          <SectionHeader
            eyebrow={ui.figuresEyebrow}
            title={ui.figuresTitle}
          />
          <p className="text-sm text-[#645952] dark:text-[#A99F94] -mt-3 mb-5">
            {ui.figuresSub}
          </p>

          {activeEra.leadershipEvidenceNote && (
            <div className="mb-6 rounded-2xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 bg-[#EFE7D8]/75 dark:bg-[#211B1D] px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
              <Info className="w-4 h-4 text-[#8D6B2B] dark:text-[#E0C58C] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#641D29] dark:text-[#E0C58C]">
                  {ui.evidenceLimitPrefix}{' '}
                </span>
                <span>{activeEra.leadershipEvidenceNote}</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeEra.figures.map((figure) => (
              <article
                key={figure.id}
                role="button"
                tabIndex={0}
                onClick={() =>
                  setModalPayload({
                    kind: 'figure',
                    eraTitle: activeEra.title,
                    item: figure,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModalPayload({
                      kind: 'figure',
                      eraTitle: activeEra.title,
                      item: figure,
                    });
                  }
                }}
                className="group flex flex-col rounded-2xl overflow-hidden text-left royal-glass hover:-translate-y-1 hover:shadow-xl hover:border-[#C5A15B]/70 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
              >
                <div className="p-5 flex items-start gap-4">
                  <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 bg-[#151416] shrink-0">
                    <HeritageImage
                      src={figure.portrait}
                      alt={figure.name}
                      icon="person"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                        figure.portraitClassName ?? 'object-[50%_20%]'
                      }`}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono font-semibold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums mb-1">
                      <span>{figure.lifespanOrEra}</span>
                      {figure.isDateUncertain && (
                        <span className="font-sans text-[11px] font-normal text-[#8D6B2B] dark:text-[#C5A15B]">
                          · {ui.approxLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug line-clamp-2 overflow-wrap-anywhere group-hover:text-[#641D29] dark:group-hover:text-[#E0C58C] transition-colors">
                      {figure.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#645952] dark:text-[#A99F94] line-clamp-2">
                      {figure.role}
                    </p>
                    {figure.birthDeathLabel && (
                      <p className="mt-1 text-[11px] text-[#645952]/85 dark:text-[#A99F94]/80 line-clamp-1">
                        {ui.lifespanPrefix} {figure.birthDeathLabel}
                      </p>
                    )}
                    {figure.leadershipPeriod && (
                      <p className="mt-0.5 text-[11px] text-[#645952]/85 dark:text-[#A99F94]/80 line-clamp-1">
                        {figure.leadershipPeriod}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
                      {figure.summary}
                    </p>
                    <p className="text-[11px] text-[#645952]/85 dark:text-[#A99F94]/75">
                      {figure.evidenceStatus
                        ? `${translateEvidenceStatus(figure.evidenceStatus, language)} · `
                        : ''}
                      {ui.photoPrefix} {translateVisualBasis(figure.visualBasis, language)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#641D29] dark:text-[#E0C58C]">
                    {figure.mapMarkerId ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFocusMapMarker(figure.mapMarkerId!);
                        }}
                        className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg royal-glass-btn text-[11px] font-semibold cursor-pointer"
                      >
                        <Compass className="w-3 h-3 text-[#8D6B2B] dark:text-[#E0C58C]" />
                        <span>
                          {figure.mapLocationLabel ?? ui.viewOnMapBtn}
                        </span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[#645952] dark:text-[#A99F94] font-normal">
                        <Users className="w-3.5 h-3.5" />
                        <span>{ui.bioInfoFallback}</span>
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1">
                      <span>{ui.openBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        )}

        {sectionViewMode === 'scroll' && <OymokDivider className="my-10" />}

        {/* ================================================================ */}
        {/* SUBSECTION 4: DAILY LIFE IN THIS ERA (8 INTERACTIVE FACETS)      */}
        {/* ================================================================ */}
        {showSection('section-daily-life') && (
        <section id="section-daily-life" className="scroll-mt-32 mt-10">
          <SectionHeader
            eyebrow={ui.dailyLifeEyebrow}
            title={ui.dailyLifeTitle}
          />
          <p className="text-sm text-[#645952] dark:text-[#A99F94] -mt-3 mb-6">
            {ui.dailyLifeSub}
          </p>
          <TimeMachineDailyLife
            aspects={activeEra.dailyLife}
            eraTitle={activeEra.title}
          />
        </section>
        )}

        {sectionViewMode === 'scroll' && <OymokDivider className="my-10" />}

        {/* ================================================================ */}
        {/* SUBSECTION 5: MAJOR HISTORICAL EVENTS & LOCATIONS                */}
        {/* ================================================================ */}
        {showSection('section-events') && (
        <section id="section-events" className="scroll-mt-32 mt-10 space-y-10">
          <div>
            <SectionHeader
              eyebrow={ui.eventsEyebrow}
              title={ui.eventsTitle}
            />
            <p className="text-sm text-[#645952] dark:text-[#A99F94] -mt-3 mb-6">
              {ui.eventsSub}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeEra.events.map((event) => (
                <article
                  key={event.id}
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setModalPayload({
                      kind: 'event',
                      eraTitle: activeEra.title,
                      item: event,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setModalPayload({
                        kind: 'event',
                        eraTitle: activeEra.title,
                        item: event,
                      });
                    }
                  }}
                  className="group flex flex-col rounded-2xl overflow-hidden text-left royal-glass hover:-translate-y-1 hover:shadow-xl hover:border-[#C5A15B]/70 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                >
                  {event.image && (
                    <div className="relative aspect-[16/10] w-full bg-[#151416] overflow-hidden">
                      <HeritageImage
                        src={event.image}
                        alt={event.title}
                        icon="place"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/85 via-[#151416]/20 to-transparent" />
                      <span className="absolute bottom-3 left-4 right-4 text-xs font-mono font-semibold text-[#E0C58C] tabular-nums drop-shadow">
                        {event.dateLabel}
                        {event.isDateApproximate !== undefined && (
                          <span className="font-sans font-normal text-[#E8DDC8]/85">
                            {' '}
                            · {event.isDateApproximate ? ui.approxLabel : ui.confirmedLabel}
                          </span>
                        )}
                      </span>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      {!event.image && (
                        <p className="text-xs font-mono font-semibold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums mb-1.5">
                          {event.dateLabel}
                          {event.isDateApproximate !== undefined && (
                            <span className="font-sans font-normal text-[#645952] dark:text-[#A99F94]">
                              {' '}
                              · {event.isDateApproximate ? ui.approxLabel : ui.confirmedLabel}
                            </span>
                          )}
                        </p>
                      )}
                      <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug line-clamp-2 overflow-wrap-anywhere group-hover:text-[#641D29] dark:group-hover:text-[#E0C58C] transition-colors">
                        {event.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
                        {event.summary}
                      </p>
                      {event.consequences && (
                        <p className="mt-2 text-xs text-[#241B19]/85 dark:text-[#E8DDC8]/80 line-clamp-2 leading-relaxed">
                          <span className="font-semibold text-[#8D6B2B] dark:text-[#E0C58C]">
                            {ui.consequencesPrefix}{' '}
                          </span>
                          {event.consequences}
                        </p>
                      )}
                      {event.relatedFigures &&
                        event.relatedFigures.length > 0 && (
                          <p className="mt-2 text-[11px] text-[#645952]/85 dark:text-[#A99F94]/75 line-clamp-1">
                            {ui.participantsPrefix} {event.relatedFigures.join(', ')}
                          </p>
                        )}
                    </div>

                    <div className="pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#641D29] dark:text-[#E0C58C]">
                      <span className="truncate text-[#645952] dark:text-[#A99F94] font-normal max-w-[145px]">
                        {event.location ?? activeEra.shortTitle}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {event.mapMarkerId && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleFocusMapMarker(event.mapMarkerId!);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg royal-glass-btn text-[11px] font-semibold cursor-pointer"
                          >
                            <Compass className="w-3 h-3 text-[#8D6B2B] dark:text-[#E0C58C]" />
                            <span>{ui.viewOnMapBtn}</span>
                          </button>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <span>{ui.moreBtn}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        )}

        {sectionViewMode === 'scroll' && <OymokDivider className="my-10" />}

        {/* ================================================================ */}
        {/* SUBSECTION 6: FILTERABLE HISTORICAL GALLERY                      */}
        {/* ================================================================ */}
        {showSection('section-gallery') && (
          <section id="section-gallery" className="scroll-mt-32 mt-10">
            <SectionHeader
              eyebrow={ui.galleryEyebrow}
              title={ui.galleryTitle}
            />
            {activeEra.gallery.length > 0 ? (
              <TimeMachineGallery
                items={activeEra.gallery}
                eraTitle={activeEra.title}
                onFocusMapMarker={handleFocusMapMarker}
              />
            ) : (
              <p className="text-sm text-[#645952] dark:text-[#A99F94]">
                {ui.galleryEmpty}
              </p>
            )}
          </section>
        )}

        {sectionViewMode === 'scroll' && <OymokDivider className="my-10" />}

        {/* ================================================================ */}
        {/* SUBSECTION 7: HISTORICAL SOURCES, FACTS & SCIENTIFIC ACCURACY    */}
        {/* ================================================================ */}
        {showSection('section-sources') && (
        <section
          id="section-sources"
          className="scroll-mt-32 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-6 rounded-2xl royal-glass p-5 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C] mb-2">
              <ScrollText className="w-4 h-4" />
              <span>{ui.factsEyebrow}</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-4">
              {ui.factsTitle}
            </h2>
            <ul className="divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12">
              {activeEra.facts.map((fact, idx) => (
                <li
                  key={idx}
                  className="py-3.5 flex items-start gap-3 text-sm sm:text-[15px] text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed"
                >
                  <span className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#C5A15B] mt-1 shrink-0 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl royal-glass p-5 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#641D29] dark:text-[#E0C58C] mb-2">
                <BookOpen className="w-4 h-4" />
                <span>{ui.sourcesEyebrow}</span>
              </div>
              <h2 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-4">
                {ui.sourcesTitle}
              </h2>
              <dl className="divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12 text-sm">
                {activeEra.sources.map((src, idx) => (
                  <div key={idx} className="py-3">
                    <dt className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
                      {src.title}
                    </dt>
                    <dd className="mt-1 text-xs text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      <span className="text-[#8D6B2B] dark:text-[#E0C58C] font-medium">
                        {translateEraSourceType(src.type, language)}
                      </span>{' '}
                      · {src.note}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Scientific Accuracy & Reconstruction Transparency Box */}
            <div className="rounded-2xl border border-[#8D6B2B]/35 dark:border-[#C5A15B]/30 bg-[#EFE7D8]/75 dark:bg-[#211B1D] p-5 text-xs sm:text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed space-y-2">
              <div className="flex items-center gap-2 font-semibold text-[#8D6B2B] dark:text-[#E0C58C]">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{ui.accuracyBoxTitle}</span>
              </div>
              <p>
                {ui.accuracyBoxBody}
              </p>
            </div>
          </div>
        </section>
        )}

        <OymokDivider className="my-10" />

        {/* Bottom Era-to-Era Navigation Bar */}
        <nav
          aria-label={ui.eraSwitchNavAria}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
        >
          <button
            type="button"
            disabled={!previousEra}
            onClick={() => previousEra && onSelectEra(previousEra.id)}
            className={`min-h-[68px] p-4 rounded-2xl text-left flex items-center gap-3 transition-all ${
              previousEra
                ? 'royal-glass hover:border-[#C5A15B]/70 cursor-pointer'
                : 'border border-[#8D6B2B]/15 dark:border-[#C5A15B]/10 bg-[#EFE7D8]/40 dark:bg-[#211B1D]/40 opacity-55 cursor-not-allowed'
            }`}
          >
            <ArrowLeft className="w-5 h-5 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0" />
            <div className="min-w-0">
              <span className="block text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {t.timemachine.prevEra}
              </span>
              <span className="block font-serif text-sm sm:text-base font-bold text-[#241B19] dark:text-[#E8DDC8] truncate">
                {previousEra ? previousEra.title : ui.firstEraFallback}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onBackToTimeline}
            className="min-h-[68px] p-4 rounded-2xl royal-glass-btn-gold flex items-center justify-center gap-2.5 font-semibold text-sm cursor-pointer"
          >
            <History className="w-4 h-4 text-[#E0C58C]" />
            <span>{t.timemachine.backToTimeline}</span>
          </button>

          <button
            type="button"
            disabled={!nextEra}
            onClick={() => nextEra && onSelectEra(nextEra.id)}
            className={`min-h-[68px] p-4 rounded-2xl text-right flex items-center justify-end gap-3 transition-all ${
              nextEra
                ? 'royal-glass hover:border-[#C5A15B]/70 cursor-pointer'
                : 'border border-[#8D6B2B]/15 dark:border-[#C5A15B]/10 bg-[#EFE7D8]/40 dark:bg-[#211B1D]/40 opacity-55 cursor-not-allowed'
            }`}
          >
            <div className="min-w-0">
              <span className="block text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {t.timemachine.nextEra}
              </span>
              <span className="block font-serif text-sm sm:text-base font-bold text-[#241B19] dark:text-[#E8DDC8] truncate">
                {nextEra ? nextEra.title : ui.lastEraFallback}
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0" />
          </button>
        </nav>

        <TimeMachineDetailModal
          payload={localizedModalPayload}
          onClose={() => setModalPayload(null)}
          onOpenFigureProfile={onSelectFigure}
          onOpenWriterProfile={onSelectWriter}
          onOpenPlace={onSelectPlace}
          onFocusMapMarker={handleFocusMapMarker}
        />
      </div>
    );
  }

  // =========================================================================
  // VIEW B: TIME MACHINE TIMELINE HUB PAGE (PRESERVED + ENRICHED PREVIEW)
  // =========================================================================
  return (
    <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
      <Breadcrumbs
        items={[
          { label: t.common.home, onClick: onGoHome },
          { label: t.nav.timemachine },
        ]}
        backLabel={t.common.back}
        onBack={onGoHome}
      />

      {/* Digital Museum Exhibition Header */}
      <header className="relative mt-6 pb-7 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 overflow-hidden">
        <TundukWatermark className="hidden md:block absolute -top-12 right-0 w-56 h-56 opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2.5 mb-2">
            <span
              aria-hidden="true"
              className="w-[3px] h-6 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
              {ui.hubEyebrow}
            </span>
          </div>

          <h1 className="font-serif heading-page font-bold text-[#241B19] dark:text-[#E8DDC8] leading-[1.12] tracking-tight text-balance">
            {ui.hubTitle}
          </h1>

          <p className="mt-3 text-lead text-[#645952] dark:text-[#A99F94] leading-relaxed">
            {ui.hubSubtitle}
          </p>
        </div>
      </header>

      {/* Horizontal Interactive Golden Timeline */}
      <div className="mt-7">
        <TimeMachineTimeline
          eras={localizedEras}
          activeEraId={previewEra.id}
          onSelectEra={setPreviewEraId}
        />
      </div>

      {/* Interactive Era Spotlight Stage */}
      <section
        aria-live="polite"
        className="mt-6 rounded-2xl overflow-hidden royal-glass grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        {/* Left Visual Frame with Subtle Parallax Container */}
        <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] bg-[#151416] overflow-hidden">
          <div
            ref={parallaxImgRef}
            className="absolute inset-0 will-change-transform"
            style={{ transform: 'translate3d(0, 0, 0) scale(1.06)' }}
          >
            <HeritageImage
              src={previewEra.heroImage}
              alt={previewEra.title}
              loading="eager"
              fetchPriority="high"
              icon="place"
              className={`w-full h-full object-cover opacity-85 ${
                previewEra.heroImagePosition ?? 'object-center'
              }`}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/95 via-[#151416]/45 to-[#3D141B]/20" />
          <TundukWatermark className="hidden sm:block absolute -top-8 -right-8 w-44 h-44 opacity-25 pointer-events-none" />

          <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold text-[#E0C58C] tabular-nums mb-1.5">
              <span>
                {String(previewEra.order).padStart(2, '0')} /{' '}
                {String(HISTORICAL_ERAS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-[#C5A15B]/50">
                ·
              </span>
              <span className="font-sans text-[#E8DDC8]">
                {previewEra.periodLabel}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F6F1E7] leading-tight text-balance">
              {previewEra.title}
            </h2>

            {previewEra.exhibitionSubtitle && (
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#E0C58C] leading-snug max-w-2xl">
                {previewEra.exhibitionSubtitle}
              </p>
            )}

            <p className="mt-2.5 text-sm sm:text-[15px] text-[#E8DDC8]/90 leading-relaxed max-w-2xl">
              {previewEra.summary}
            </p>
          </div>
        </div>

        {/* Right Curatorial Dossier & Quick Actions */}
        <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 text-xs text-[#645952] dark:text-[#A99F94]">
              <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C]">
                <Calendar className="w-3.5 h-3.5" />
                <span>{ui.passportLabel}</span>
              </span>
              <span className="tabular-nums">
                {previewEra.events.length} {ui.eventWord} · {previewEra.figures.length}{' '}
                {ui.figureWord} · {previewEra.historicalMap.markers.length} {ui.mapPointWord}
              </span>
            </div>

            <p className="text-xs text-[#645952] dark:text-[#A99F94] leading-relaxed">
              {previewEra.chronologyNote}
            </p>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#645952] dark:text-[#A99F94] mb-2">
                {ui.keyDirectionsTitle}
              </h3>
              <ul className="space-y-2 text-sm text-[#241B19] dark:text-[#E8DDC8]">
                {previewEra.keyHighlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#C5A15B] mt-0.5 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-snug">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Spotlight Controls */}
          <div className="space-y-2.5 pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12">
            <button
              type="button"
              onClick={() => onSelectEra(previewEra.id)}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl royal-glass-btn-gold text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
            >
              <span>{ui.exploreFullEraBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!previewAdjacent.previousEra}
                onClick={() =>
                  previewAdjacent.previousEra &&
                  setPreviewEraId(previewAdjacent.previousEra.id)
                }
                className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  previewAdjacent.previousEra
                    ? 'royal-glass-btn cursor-pointer'
                    : 'border border-[#8D6B2B]/12 dark:border-[#C5A15B]/10 text-[#645952]/50 dark:text-[#A99F94]/40 cursor-not-allowed'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t.timemachine.prevEra}</span>
              </button>

              <button
                type="button"
                disabled={!previewAdjacent.nextEra}
                onClick={() =>
                  previewAdjacent.nextEra &&
                  setPreviewEraId(previewAdjacent.nextEra.id)
                }
                className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  previewAdjacent.nextEra
                    ? 'royal-glass-btn cursor-pointer'
                    : 'border border-[#8D6B2B]/12 dark:border-[#C5A15B]/10 text-[#645952]/50 dark:text-[#A99F94]/40 cursor-not-allowed'
                }`}
              >
                <span>{t.timemachine.nextEra}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <OymokDivider className="my-10" />

      {/* Full Vertical / Responsive Museum Catalog of All 11 Eras */}
      <section>
        <SectionHeader
          eyebrow={ui.catalogEyebrow}
          title={ui.catalogTitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {localizedEras.map((era) => {
            const isHighlighted = era.id === previewEra.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => onSelectEra(era.id)}
                className={`group flex flex-col rounded-2xl overflow-hidden text-left royal-glass hover:-translate-y-1 hover:shadow-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] ${
                  isHighlighted
                    ? 'border-[#C5A15B] ring-1 ring-[#C5A15B]/40'
                    : 'hover:border-[#C5A15B]/70'
                }`}
              >
                <div className="relative aspect-[16/10] w-full bg-[#151416] overflow-hidden">
                  <HeritageImage
                    src={era.heroImage}
                    alt={era.title}
                    icon="place"
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                      era.heroImagePosition ?? 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/90 via-[#151416]/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#E0C58C] tabular-nums">
                      {ui.eraWord} {String(era.order).padStart(2, '0')}
                    </span>
                    <span className="text-[#E8DDC8] truncate">
                      {era.events.length} {ui.eventWord} · {era.figures.length} {ui.figureWord} ·{' '}
                      {era.gallery.length} {ui.photoWord}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#8D6B2B] dark:text-[#E0C58C] mb-1 line-clamp-1">
                      {era.periodLabel}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug line-clamp-2 overflow-wrap-anywhere group-hover:text-[#641D29] dark:group-hover:text-[#E0C58C] transition-colors">
                      {era.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
                      {era.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex items-center justify-between text-xs font-semibold text-[#641D29] dark:text-[#E0C58C]">
                    <span>{ui.openEraPageBtn}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
