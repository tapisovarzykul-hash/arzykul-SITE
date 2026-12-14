import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  ExternalLink,
  Landmark,
  MapPin,
  ScrollText,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import PhotoGallery from '../components/places/PhotoGallery';
import KyrgyzstanLeafletMap from '../components/map/KyrgyzstanLeafletMap';
import HeritageImage from '../components/common/HeritageImage';
import { OymokDivider } from '../components/KyrgyzOrnament';
import { useLanguage } from '../context/LanguageContext';
import {
  HistoricalFigureProfile,
  getFigureById,
} from '../data/figuresData';
import { getLocalizedFigure } from '../data/translations/figuresTranslations';
import {
  translateFigureCategory,
  translateFigureSourceBasis,
  translateFigureSourceType,
  translateFigureTraditionTag,
  translateRegion,
} from '../data/translations/taxonomyTranslations';
import { getPhotoCredit } from '../data/photoCredits';
import { HistoricalPlaceDetail } from '../data/placesData';

interface HistoricalFigureDetailPageProps {
  figure: HistoricalFigureProfile;
  onGoHome: () => void;
  onGoCatalog: () => void;
  onSelectFigure: (figureId: string) => void;
  onSelectPlace: (slug: string) => void;
  onOpenFullMap: () => void;
}

function SectionHeading({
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

export default function HistoricalFigureDetailPage({
  figure: rawFigure,
  onGoHome,
  onGoCatalog,
  onSelectFigure,
  onSelectPlace,
  onOpenFullMap,
}: HistoricalFigureDetailPageProps) {
  const { language, t } = useLanguage();
  const figure = useMemo(
    () => getLocalizedFigure(rawFigure, language),
    [rawFigure, language]
  );
  const [selectedMonumentId, setSelectedMonumentId] = useState<string | null>(
    figure.monuments[0]?.id ?? null
  );
  const [mapFocusTarget, setMapFocusTarget] = useState<{
    lat: number;
    lng: number;
    slug?: string;
    signal: number;
  } | null>(null);

  const mapSectionRef = useRef<HTMLDivElement>(null);
  const portraitCredit = getPhotoCredit(figure.portrait);

  useEffect(() => {
    setSelectedMonumentId(figure.monuments[0]?.id ?? null);
    setMapFocusTarget(null);
  }, [figure]);

  const monumentMapPlaces: HistoricalPlaceDetail[] = useMemo(
    () =>
      figure.monuments.map((m) => ({
        slug: m.id,
        name: m.name,
        region: m.region,
        location: m.location,
        period: m.constructionDate ?? figure.period,
        dimensionsOrElevation: figure.name,
        shortDescription: m.historicalBackground,
        heroImage: m.image,
        background: [m.historicalBackground],
        significance: [m.culturalSignificance],
        facts: [],
        gallery: [],
        coordinates: {
          lat: m.lat,
          lng: m.lng,
          latLabel: `${m.lat.toFixed(4)}° N`,
          lngLabel: `${m.lng.toFixed(4)}° E`,
          mapX: 0,
          mapY: 0,
          nearestCity: m.region,
          distanceNote: m.location,
        },
        tour360: {
          available: false,
          previewImage: m.image,
          title: m.name,
          statusNote: '',
        },
      })),
    [figure.monuments, figure.name, figure.period]
  );

  const relatedFigures = useMemo(
    () =>
      figure.relatedFigureIds
        .map((id) => getFigureById(id))
        .filter((f): f is HistoricalFigureProfile => Boolean(f))
        .map((f) => getLocalizedFigure(f, language)),
    [figure.relatedFigureIds, language]
  );

  const handleFocusMonumentOnMap = (monumentId: string) => {
    const target = figure.monuments.find((m) => m.id === monumentId);
    if (!target) return;
    setSelectedMonumentId(target.id);
    setMapFocusTarget({
      lat: target.lat,
      lng: target.lng,
      slug: target.id,
      signal: Date.now(),
    });
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleMapMarkerAction = (monumentId: string) => {
    setSelectedMonumentId(monumentId);
    const el = document.getElementById(`monument-card-${monumentId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const biographyDetails = useMemo(
    () => [
      {
        label:
          language === 'EN'
            ? 'Birth place & era'
            : language === 'RU'
            ? 'Место и время рождения'
            : 'Туулган жери жана мезгили',
        value: figure.biography.birthInfo,
      },
      {
        label:
          language === 'EN'
            ? 'Family origins'
            : language === 'RU'
            ? 'Семейное происхождение'
            : 'Үй-бүлөлүк теги',
        value: figure.biography.familyBackground,
      },
      {
        label:
          language === 'EN'
            ? 'Childhood & education'
            : language === 'RU'
            ? 'Детство и образование'
            : 'Бала чагы жана билими',
        value: figure.biography.childhoodEducation,
      },
      {
        label:
          language === 'EN'
            ? 'Historical activities'
            : language === 'RU'
            ? 'Историческая деятельность'
            : 'Тарыхый ишмердүүлүгү',
        value: figure.biography.historicalActivities,
      },
      {
        label:
          language === 'EN'
            ? 'Key achievements'
            : language === 'RU'
            ? 'Главные достижения'
            : 'Негизги жетишкендиктери',
        value: figure.biography.achievementsSummary,
      },
      {
        label:
          language === 'EN'
            ? 'Contribution to history'
            : language === 'RU'
            ? 'Вклад в историю'
            : 'Тарыхка кошкон салымы',
        value: figure.biography.contributionToHistory,
      },
      {
        label:
          language === 'EN'
            ? 'Final years'
            : language === 'RU'
            ? 'Последние годы жизни'
            : 'Өмүрүнүн соңку жылдары',
        value: figure.biography.deathInfo,
      },
    ],
    [figure.biography, language]
  );

  return (
    <article className="pb-14">
      {/* A. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#151416]">
        {/* Background Atmospheric Image */}
        <div className="absolute inset-0 z-0">
          {figure.backgroundImage ? (
            <img
              src={figure.backgroundImage}
              alt={`${figure.name} — ${language === 'EN' ? 'historical background' : language === 'RU' ? 'исторический фон' : 'тарыхый фон'}`}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center opacity-45 brightness-[0.9] contrast-[1.06]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#211B1D] via-[#3D141B] to-[#151416]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#151416]/85 via-[#3D141B]/35 to-[#151416]/95" />
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 sm:pb-12">
          {/* Breadcrumbs + Back Button */}
          <Breadcrumbs
            items={[
              { label: t.common.home, onClick: onGoHome },
              { label: t.figures.catalogTitle, onClick: onGoCatalog },
              { label: figure.name },
            ]}
            backLabel={t.common.back}
            onBack={onGoCatalog}
            variant="overlay"
          />

          {/* Hero Portrait + Identity Grid */}
          <div className="mt-6 sm:mt-10 flex flex-col md:flex-row md:items-end gap-5 sm:gap-9">
            {/* Large Framed Portrait */}
            <div className="shrink-0">
              <div className="w-32 sm:w-44 lg:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-[#C5A15B]/35 bg-[#211B1D] shadow-2xl">
                <HeritageImage
                  src={figure.portrait}
                  alt={figure.name}
                  icon="person"
                  loading="eager"
                  fetchPriority="high"
                  className={`w-full h-full object-cover brightness-[1.05] contrast-[1.04] ${
                    figure.portraitClassName ?? 'object-[50%_18%]'
                  }`}
                />
              </div>
              {portraitCredit && (
                <a
                  href={portraitCredit.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#A99F94] hover:text-[#E8DDC8] transition-colors"
                >
                  <span>{t.common.source}: {portraitCredit.sourceName}</span>
                  <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Name, Category, Period & Short Intro */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#E8DDC8] mb-2.5 sm:mb-3">
                <span className="text-[#E0C58C] font-semibold">
                  {translateFigureCategory(figure.category, language)}
                </span>
                <span aria-hidden="true" className="text-[#C5A15B]/60">
                  ·
                </span>
                <span>{figure.period}</span>
                {figure.isEpicTradition && (
                  <>
                    <span aria-hidden="true" className="text-[#C5A15B]/60">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#E0C58C]">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.figures.epicTraditionBadge}
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-serif heading-detail-hero font-bold text-[#F6F1E7] leading-[1.08] tracking-tight drop-shadow-md text-balance">
                {figure.name}
              </h1>

              <p className="mt-3 sm:mt-4 text-lead text-[#E8DDC8]/90 max-w-3xl leading-relaxed">
                {figure.shortIntro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Museum Metadata Strip */}
      <section className="border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#FFFDF9] dark:bg-[#211B1D]/80 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <UserCheck className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {language === 'EN' ? 'Category' : language === 'RU' ? 'Категория' : 'Категориясы'}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {translateFigureCategory(figure.category, language)}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {language === 'EN' ? 'Historical Era' : language === 'RU' ? 'Историческая эпоха' : 'Тарыхый доору'}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {figure.period}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Landmark className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {t.figures.monumentsTab}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5 tabular-nums">
                {figure.monuments.length} {language === 'EN' ? 'monuments' : language === 'RU' ? 'памятников' : 'эстелик'} · {figure.museums.length} {language === 'EN' ? 'museums/sites' : language === 'RU' ? 'музеев/мест' : 'музей/жай'}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <ScrollText className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {language === 'EN' ? 'Historical Source Status' : language === 'RU' ? 'Статус источника' : 'Тарыхый булак статусу'}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {figure.isEpicTradition
                  ? (language === 'EN' ? 'Epic & Folklore Heritage' : language === 'RU' ? 'Эпико-фольклорное наследие' : 'Эпикалык-фольклордук мурас')
                  : (language === 'EN' ? 'Documented Historical Figure' : language === 'RU' ? 'Документальная историческая личность' : 'Документалдык тарыхый инсан')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-12 sm:space-y-14">
        {/* Tradition / Source Basis Note */}
        <div className="rounded-xl royal-glass px-5 py-4 flex items-start gap-3">
          <BookOpen className="w-4 h-4 text-[#8D6B2B] dark:text-[#E0C58C] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
            <strong className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
              {language === 'EN' ? 'Source Clarification: ' : language === 'RU' ? 'Уточнение источников: ' : 'Булактык тактоо: '}
            </strong>
            {figure.traditionNote}
          </p>
        </div>

        {/* B. BIOGRAPHY & HISTORY */}
        <section>
          <SectionHeading
            eyebrow={t.figures.biographyTab}
            title={language === 'EN' ? 'Biography & Historical Path' : language === 'RU' ? 'Биография и исторический путь' : 'Өмүр баяны жана тарыхый жолу'}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Editorial Narrative + Key Life Events */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4 max-w-prose">
                {figure.biography.overview.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-[1.78]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rounded-2xl royal-glass p-5 sm:p-6">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-4">
                  {language === 'EN' ? 'Key Life Milestones' : language === 'RU' ? 'Ключевые жизненные события' : 'Негизги өмүрлүк окуялар'}
                </h3>
                <ul className="space-y-3">
                  {figure.biography.lifeEvents.map((eventText, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#C5A15B] mt-0.5 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{eventText}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Structured Biographical Facts */}
            <div className="lg:col-span-6 rounded-2xl royal-glass divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12">
              {biographyDetails.map((row) => (
                <div key={row.label} className="p-4 sm:px-6 sm:py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C]">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SPECIAL SECTION FOR МАНАС БААТЫР */}
        {figure.manasSpecial && (
          <section className="rounded-2xl royal-glass p-4 sm:p-8 space-y-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>{language === 'EN' ? 'Special Section · Epic Trilogy' : language === 'RU' ? 'Специальный раздел · Эпическая трилогия' : 'Өзгөчө бөлүм · Эпикалык трилогия'}</span>
              </div>
              <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]">
                {language === 'EN' ? 'The Epic of Manas & Great Oral Tradition' : language === 'RU' ? 'Эпос «Манас» и великая устная традиция' : '«Манас» эпосу жана улуу оозеки салт'}
              </h2>
              <div className="mt-4 space-y-3 max-w-3xl">
                {figure.manasSpecial.epicOverview.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-[1.78]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* 3-Part Trilogy */}
            <div>
              <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-4">
                {language === 'EN' ? 'Three-Part Epic Trilogy' : language === 'RU' ? 'Трехчастная эпическая трилогия' : 'Үч бөлүктүү эпикалык трилогия'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {figure.manasSpecial.trilogySummary.map((part, idx) => (
                  <div
                    key={part.part}
                    className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/70 dark:bg-[#151416]/75 p-5"
                  >
                    <div className="text-xs font-semibold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums">
                      0{idx + 1} · {part.focus}
                    </div>
                    <h4 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1">
                      {part.part}
                    </h4>
                    <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      {part.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Epic Heroes */}
            <div>
              <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-4">
                {language === 'EN' ? 'Key Characters of the Epic' : language === 'RU' ? 'Главные герои эпоса' : 'Эпостун башкы каармандары'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {figure.manasSpecial.epicHeroes.map((hero) => (
                  <div
                    key={hero.name}
                    className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/70 dark:bg-[#151416]/75 p-4"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#C5A15B]">
                      {hero.role}
                    </div>
                    <h4 className="font-serif text-base font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1">
                      {hero.name}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      {hero.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Manaschi Tradition + Epic vs History Note */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
                  {language === 'EN' ? 'Art of Manaschi & UNESCO Heritage' : language === 'RU' ? 'Искусство сказителей манасчы и наследие ЮНЕСКО' : 'Манасчылык өнөрү жана ЮНЕСКО мурасы'}
                </h3>
                {figure.manasSpecial.manaschiTradition.map((text, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed"
                  >
                    {text}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#8D6B2B]/35 dark:border-[#C5A15B]/30 bg-[#EFE7D8]/75 dark:bg-[#151416]/80 p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C] mb-2">
                  {language === 'EN' ? 'Scholarly Context: Epic & History' : language === 'RU' ? 'Научное разграничение: эпос и история' : 'Илимий чектөө: Эпос жана тарых'}
                </div>
                <p className="text-xs sm:text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed">
                  {figure.manasSpecial.epicVsHistoryNote}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* C. ACHIEVEMENTS & TIMELINE */}
        <section>
          <SectionHeading
            eyebrow={language === 'EN' ? 'Achievements & Timeline' : language === 'RU' ? 'Труды и хронология' : 'Эмгектери жана хронология'}
            title={language === 'EN' ? 'Historical Achievements & Timeline' : language === 'RU' ? 'Исторические достижения и временная шкала' : 'Тарыхый жетишкендиктери жана убакыт сызыгы'}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Achievements */}
            <div className="lg:col-span-5 rounded-2xl royal-glass p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C] mb-4">
                <Award className="w-4 h-4" />
                <span>{language === 'EN' ? 'Key Achievements' : language === 'RU' ? 'Главные достижения' : 'Негизги жетишкендиктери'}</span>
              </div>
              <ul className="space-y-3.5">
                {figure.achievements.map((ach, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#241B19]/90 dark:text-[#E8DDC8]/90 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#C5A15B] mt-2 shrink-0"
                    />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Timeline */}
            <div className="lg:col-span-7 space-y-4">
              {figure.timeline.map((item, idx) => (
                <div
                  key={`${item.date}-${idx}`}
                  className="rounded-xl royal-glass p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5"
                >
                  <div className="sm:w-36 shrink-0">
                    <div className="font-mono text-xs sm:text-sm font-bold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums">
                      {item.date}
                    </div>
                    <div className="text-[11px] text-[#645952] dark:text-[#A99F94] mt-0.5">
                      {translateFigureSourceBasis(item.sourceBasis, language)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 sm:border-l sm:border-[#8D6B2B]/20 sm:dark:border-[#C5A15B]/15 sm:pl-5">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#241B19] dark:text-[#E8DDC8]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* D. FAMILY & ASSOCIATED PEOPLE */}
        {figure.relatedPeople.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Circle & Contemporaries' : language === 'RU' ? 'Окружение и современники' : 'Чөйрөсү жана жакындары'}
              title={t.figures.relativesTab}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {figure.relatedPeople.map((person) => (
                <div
                  key={`${person.name}-${person.relationship}`}
                  className="rounded-xl royal-glass p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#645952] dark:text-[#A99F94]">
                      <span className="font-semibold text-[#8D6B2B] dark:text-[#E0C58C]">
                        {person.relationship}
                      </span>
                      {person.traditionTag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{translateFigureTraditionTag(person.traditionTag, language)}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1.5">
                      {person.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      {person.note}
                    </p>
                  </div>

                  {person.linkedFigureId && (
                    <button
                      type="button"
                      onClick={() => onSelectFigure(person.linkedFigureId!)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#641D29] dark:text-[#E0C58C] hover:underline self-start cursor-pointer"
                    >
                      <span>{t.figures.openProfileBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* E. MONUMENTS & MEMORIALS + INTERACTIVE MAP CONNECTION */}
        <section>
          <SectionHeading
            eyebrow={language === 'EN' ? 'Historical Memorials' : language === 'RU' ? 'Историческая память' : 'Тарыхый эскерүү'}
            title={t.figures.monumentsTab}
          />

          {figure.monuments.length === 0 ? (
            <div className="rounded-2xl royal-glass p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8]">
                  {language === 'EN' ? 'Heritage in Folk Memory' : language === 'RU' ? 'Наследие в народной памяти' : 'Элдик эс-тутумда сакталган мурас'}
                </h3>
                <p className="mt-1.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                  {t.figures.noMonumentsNote}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenFullMap}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl royal-glass-btn-gold text-xs sm:text-sm font-semibold shrink-0 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>{t.common.openMap}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {figure.monuments.map((monument) => {
                  const isFocused = selectedMonumentId === monument.id;
                  return (
                    <article
                      key={monument.id}
                      id={`monument-card-${monument.id}`}
                      className={`rounded-2xl overflow-hidden royal-glass transition-all flex flex-col ${
                        isFocused
                          ? 'border-[#C5A15B] ring-1 ring-[#C5A15B]/45'
                          : ''
                      }`}
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#151416] relative">
                        <HeritageImage
                          src={monument.image}
                          alt={monument.name}
                          icon="place"
                          placeholderClassName="pb-6"
                          className="w-full h-full object-cover object-center brightness-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/85 via-[#151416]/20 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E8DDC8]">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-[#E0C58C]" />
                            {translateRegion(monument.region, language)}
                          </span>
                          {monument.constructionDate && (
                            <span className="text-[#E0C58C] tabular-nums">
                              {monument.constructionDate}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <div>
                            <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
                              {monument.name}
                            </h3>
                            <p className="mt-1 text-xs text-[#645952] dark:text-[#A99F94]">
                              {monument.location}
                            </p>
                          </div>

                          <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                            <strong className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
                              {language === 'EN' ? 'Historical Information: ' : language === 'RU' ? 'Исторические сведения: ' : 'Тарыхый маалыматы: '}
                            </strong>
                            {monument.historicalBackground}
                          </p>

                          <p className="text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                            <strong className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
                              {language === 'EN' ? 'Cultural Significance: ' : language === 'RU' ? 'Культурное значение: ' : 'Маданий мааниси: '}
                            </strong>
                            {monument.culturalSignificance}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-wrap items-center justify-between gap-3">
                          <span className="font-mono text-xs text-[#645952] dark:text-[#A99F94] tabular-nums">
                            {monument.lat.toFixed(4)}° N, {monument.lng.toFixed(4)}° E
                          </span>

                          <button
                            type="button"
                            onClick={() => handleFocusMonumentOnMap(monument.id)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl royal-glass-btn-gold text-xs sm:text-sm font-semibold cursor-pointer"
                          >
                            <MapPin className="w-4 h-4" />
                            <span>{t.figures.viewOnMapBtn}</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Embedded Interactive Kyrgyzstan Map Showing Figure Monuments */}
              <div ref={mapSectionRef} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
                      {language === 'EN' ? 'Monument Locations on Kyrgyzstan Map' : language === 'RU' ? 'Памятники на карте Кыргызстана' : 'Эстеликтердин Кыргызстан картасындагы орду'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] mt-0.5">
                      {language === 'EN'
                        ? 'Click "View on Map" on any monument above or select a marker to see exact location.'
                        : language === 'RU'
                        ? 'Нажмите «Показать на карте» на любом объекте выше или выберите метку на карте, чтобы увидеть точное расположение.'
                        : 'Жогорудагы эстеликтердин биринен «Картадан көрүү» баскычын басып же картадагы белгини тандап так жайгашуусун көрүңүз.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenFullMap}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#641D29] dark:text-[#E0C58C] hover:underline cursor-pointer"
                  >
                    <span>{language === 'EN' ? 'Open Full Map' : language === 'RU' ? 'Перейти к общей карте' : 'Жалпы карта бөлүмүнө өтүү'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <KyrgyzstanLeafletMap
                  places={monumentMapPlaces}
                  onSelectPlace={handleMapMarkerAction}
                  onFocusPlace={(slug) => setSelectedMonumentId(slug)}
                  focusTarget={mapFocusTarget}
                  heightClassName="h-[360px] sm:h-[420px]"
                  showRegionLegend={false}
                />
              </div>
            </div>
          )}
        </section>

        {/* F. MUSEUMS & HISTORICAL PLACES */}
        {figure.museums.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Museums & Complexes' : language === 'RU' ? 'Музеи и комплексы' : 'Музейлер жана комплекстер'}
              title={t.figures.museumsTab}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {figure.museums.map((museum) => (
                <article
                  key={museum.id}
                  className="rounded-2xl overflow-hidden royal-glass flex flex-col sm:flex-row"
                >
                  <div className="aspect-[16/10] sm:aspect-auto sm:w-48 sm:min-h-[190px] shrink-0 bg-[#151416] overflow-hidden">
                    <HeritageImage
                      src={museum.image}
                      alt={museum.name}
                      icon="place"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-xs font-medium text-[#8D6B2B] dark:text-[#C5A15B]">
                        {museum.addressOrRegion}
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1">
                        {museum.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                        {museum.description}
                      </p>
                    </div>

                    {museum.linkedPlaceSlug && (
                      <button
                        type="button"
                        onClick={() => onSelectPlace(museum.linkedPlaceSlug!)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl royal-glass-btn-gold text-xs sm:text-sm font-semibold self-start cursor-pointer"
                      >
                        <span>{language === 'EN' ? 'View Historical Place' : language === 'RU' ? 'Перейти к объекту' : 'Тарыхый жайга өтүү'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* G. PHOTO GALLERY */}
        {figure.gallery.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Visual Archive' : language === 'RU' ? 'Визуальный архив' : 'Визуалдык архив'}
              title={t.places.galleryTitle}
            />
            <PhotoGallery items={figure.gallery} placeName={figure.name} />
          </section>
        )}

        {/* H. INTERESTING FACTS */}
        {figure.facts.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Encyclopedic Notes' : language === 'RU' ? 'Энциклопедическая справка' : 'Энциклопедиялык кошумча'}
              title={t.figures.factsTab}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {figure.facts.map((fact, idx) => (
                <div
                  key={idx}
                  className="rounded-xl royal-glass p-5"
                >
                  <div className="font-serif text-2xl font-bold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </div>
                  <p className="mt-2 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                    {fact}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* I. SOURCES & REFERENCES */}
        {figure.sources.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Source Base' : language === 'RU' ? 'База источников' : 'Булактар базасы'}
              title={t.figures.sourcesTab}
            />

            <div className="rounded-2xl royal-glass divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12">
              {figure.sources.map((src, idx) => (
                <div
                  key={`${src.title}-${idx}`}
                  className="p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#C5A15B]">
                      {translateFigureSourceType(src.type, language)}
                    </div>
                    <div className="font-serif text-base font-bold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                      {src.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] mt-1">
                      {src.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* J. RELATED HISTORICAL FIGURES */}
        {relatedFigures.length > 0 && (
          <section className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
            <SectionHeading
              eyebrow={language === 'EN' ? 'Other Profiles' : language === 'RU' ? 'Другие профили' : 'Башка профилдер'}
              title={t.figures.relatedFiguresTab}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedFigures.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectFigure(rel.id)}
                  className="group text-left rounded-2xl overflow-hidden royal-glass hover:shadow-lg hover:border-[#C5A15B]/70 transition-all cursor-pointer flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#151416] relative">
                    <HeritageImage
                      src={rel.portrait}
                      alt={rel.name}
                      icon="person"
                      placeholderClassName="pb-6"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                        rel.portraitClassName ?? 'object-[50%_18%]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-medium text-[#E0C58C] truncate">
                      {translateFigureCategory(rel.category, language)}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] group-hover:text-[#641D29] dark:group-hover:text-[#E0C58C] transition-colors">
                        {rel.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#645952] dark:text-[#A99F94] line-clamp-2">
                        {rel.shortIntro}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#641D29] dark:text-[#E0C58C] pt-2">
                      <span>{t.common.learnMore}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        <OymokDivider />
      </div>
    </article>
  );
}
