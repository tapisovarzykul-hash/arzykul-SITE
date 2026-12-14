import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  ExternalLink,
  Feather,
  Globe,
  Landmark,
  MapPin,
  ScrollText,
} from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import PhotoGallery from '../components/places/PhotoGallery';
import BookCoverVisual from '../components/writers/BookCoverVisual';
import KyrgyzstanLeafletMap from '../components/map/KyrgyzstanLeafletMap';
import HeritageImage from '../components/common/HeritageImage';
import { OymokDivider } from '../components/KyrgyzOrnament';
import { useLanguage } from '../context/LanguageContext';
import {
  LiteraryFigureProfile,
  WriterGalleryItem,
  getWriterById,
} from '../data/writersData';
import { getLocalizedWriter } from '../data/translations/writersTranslations';
import {
  translateRegion,
  translateWriterCategory,
  translateWriterMediaCategory,
  translateWriterMonumentKind,
  translateWriterSourceCategory,
} from '../data/translations/taxonomyTranslations';
import { getPhotoCredit } from '../data/photoCredits';
import { HistoricalPlaceDetail } from '../data/placesData';

interface WriterDetailPageProps {
  writer: LiteraryFigureProfile;
  onGoHome: () => void;
  onGoCatalog: () => void;
  onSelectWriter: (writerId: string) => void;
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

export default function WriterDetailPage({
  writer: rawWriter,
  onGoHome,
  onGoCatalog,
  onSelectWriter,
  onSelectPlace,
  onOpenFullMap,
}: WriterDetailPageProps) {
  const { language, t } = useLanguage();
  const writer = useMemo(
    () => getLocalizedWriter(rawWriter, language),
    [rawWriter, language]
  );
  const [galleryCategory, setGalleryCategory] = useState<string>('Бардыгы');
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);
  const [mapFocusTarget, setMapFocusTarget] = useState<{
    lat: number;
    lng: number;
    slug?: string;
    signal: number;
  } | null>(null);

  const mapSectionRef = useRef<HTMLDivElement>(null);
  const portraitCredit = getPhotoCredit(writer.portrait);

  useEffect(() => {
    setGalleryCategory('Бардыгы');
    const firstWithCoords = writer.museumsAndMonuments.find(
      (m) => typeof m.lat === 'number' && typeof m.lng === 'number'
    );
    setSelectedSiteId(firstWithCoords?.id ?? null);
    setMapFocusTarget(null);
  }, [writer]);

  const galleryCategories = useMemo(() => {
    const cats = new Set<string>();
    writer.gallery.forEach((g) => cats.add(g.mediaCategory));
    return ['Бардыгы', ...Array.from(cats)];
  }, [writer.gallery]);

  const filteredGallery: WriterGalleryItem[] = useMemo(() => {
    if (galleryCategory === 'Бардыгы') return writer.gallery;
    return writer.gallery.filter((g) => g.mediaCategory === galleryCategory);
  }, [writer.gallery, galleryCategory]);

  const mappableSites: HistoricalPlaceDetail[] = useMemo(
    () =>
      writer.museumsAndMonuments
        .filter(
          (site): site is typeof site & { lat: number; lng: number } =>
            typeof site.lat === 'number' && typeof site.lng === 'number'
        )
        .map((site) => ({
          slug: site.id,
          name: site.name,
          region: site.region,
          location: site.location,
          period: site.establishedDate ?? writer.dates.displayRange,
          dimensionsOrElevation: writer.name,
          shortDescription: site.description,
          heroImage: site.image,
          background: [site.description],
          significance: [site.location],
          facts: [],
          gallery: [],
          coordinates: {
            lat: site.lat,
            lng: site.lng,
            latLabel: `${site.lat.toFixed(4)}° N`,
            lngLabel: `${site.lng.toFixed(4)}° E`,
            mapX: 0,
            mapY: 0,
            nearestCity: site.region,
            distanceNote: site.location,
          },
          tour360: {
            available: false,
            previewImage: site.image,
            title: site.name,
            statusNote: '',
          },
        })),
    [writer.museumsAndMonuments, writer.name, writer.dates.displayRange]
  );

  const relatedWriters = useMemo(
    () =>
      writer.relatedWriterIds
        .map((id) => getWriterById(id))
        .filter((w): w is LiteraryFigureProfile => Boolean(w))
        .map((w) => getLocalizedWriter(w, language)),
    [writer.relatedWriterIds, language]
  );

  const handleFocusOnMap = (siteId: string) => {
    const target = writer.museumsAndMonuments.find((m) => m.id === siteId);
    if (
      !target ||
      typeof target.lat !== 'number' ||
      typeof target.lng !== 'number'
    ) {
      return;
    }
    setSelectedSiteId(target.id);
    setMapFocusTarget({
      lat: target.lat,
      lng: target.lng,
      slug: target.id,
      signal: Date.now(),
    });
    mapSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const handleMapMarkerClick = (siteId: string) => {
    setSelectedSiteId(siteId);
    const el = document.getElementById(`writer-site-${siteId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const biographyDetails = useMemo(() => [
    { label: language === 'EN' ? 'Birthplace' : language === 'RU' ? 'Место рождения' : 'Туулган жери', value: writer.birthplace },
    { label: language === 'EN' ? 'Years of life' : language === 'RU' ? 'Годы жизни' : 'Өмүр жылдары', value: writer.dates.displayRange },
    { label: language === 'EN' ? 'Childhood' : language === 'RU' ? 'Детство' : 'Бала чагы', value: writer.biography.childhood },
    { label: language === 'EN' ? 'Education' : language === 'RU' ? 'Образование' : 'Билими', value: writer.biography.education },
    { label: language === 'EN' ? 'Family background' : language === 'RU' ? 'Семейное происхождение' : 'Үй-бүлөлүк теги', value: writer.biography.familyBackground },
    { label: language === 'EN' ? 'Creative journey' : language === 'RU' ? 'Творческий путь' : 'Чыгармачылык жолу', value: writer.biography.creativeJourney },
    {
      label: language === 'EN' ? 'Contribution to literature' : language === 'RU' ? 'Вклад в литературу' : 'Кыргыз адабиятына кошкон салымы',
      value: writer.biography.contribution,
    },
  ], [writer.birthplace, writer.dates.displayRange, writer.biography, language]);

  return (
    <article className="pb-14">
      {/* A. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#151416]">
        <div className="absolute inset-0 z-0">
          {writer.portrait ? (
            <img
              src={writer.portrait}
              alt={`${writer.name} — ${language === 'EN' ? 'background' : language === 'RU' ? 'фон' : 'фон'}`}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center opacity-25 blur-sm scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#211B1D] via-[#3D141B] to-[#151416]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#151416]/88 via-[#3D141B]/35 to-[#151416]/95" />
        </div>

        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 sm:pb-12">
          <Breadcrumbs
            items={[
              { label: t.common.home, onClick: onGoHome },
              { label: t.writers.catalogTitle, onClick: onGoCatalog },
              { label: writer.name },
            ]}
            backLabel={t.common.back}
            onBack={onGoCatalog}
            variant="overlay"
          />

          <div className="mt-6 sm:mt-10 flex flex-col md:flex-row md:items-end gap-5 sm:gap-9">
            {/* Large Framed Authentic Portrait */}
            <div className="shrink-0">
              <div className="w-32 sm:w-44 lg:w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-[#C5A15B]/35 bg-[#211B1D] shadow-2xl">
                <HeritageImage
                  src={writer.portrait}
                  alt={writer.name}
                  icon="book"
                  loading="eager"
                  fetchPriority="high"
                  className={`w-full h-full object-cover brightness-[1.04] contrast-[1.03] ${
                    writer.portraitClassName ?? 'object-[50%_18%]'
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

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#E8DDC8] mb-2.5 sm:mb-3">
                <span className="text-[#E0C58C] font-semibold">
                  {translateWriterCategory(writer.category, language)}
                </span>
                <span aria-hidden="true" className="text-[#C5A15B]/60">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  {writer.dates.displayRange}
                </span>
                <span aria-hidden="true" className="text-[#C5A15B]/60">
                  ·
                </span>
                <span>{writer.roleTitle}</span>
              </div>

              <h1 className="font-serif heading-detail-hero font-bold text-[#F6F1E7] leading-[1.08] tracking-tight drop-shadow-md text-balance">
                {writer.name}
              </h1>

              <p className="mt-3 sm:mt-4 text-lead text-[#E8DDC8]/90 max-w-3xl leading-relaxed">
                {writer.shortIntro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Literary Museum Strip */}
      <section className="border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#FFFDF9] dark:bg-[#211B1D]/80 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <Feather className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {language === 'EN' ? 'Category' : language === 'RU' ? 'Категория' : 'Категориясы'}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {translateWriterCategory(writer.category, language)}
                {writer.secondaryCategories && writer.secondaryCategories.length > 0
                  ? ` · ${translateWriterCategory(writer.secondaryCategories[0], language)}`
                  : ''}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {language === 'EN' ? 'Years of Life' : language === 'RU' ? 'Годы жизни' : 'Өмүр жылдары'}
              </div>
              <div className="font-mono font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5 tabular-nums">
                {writer.dates.displayRange}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {language === 'EN' ? 'Birthplace' : language === 'RU' ? 'Место рождения' : 'Туулган жери'}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                {writer.birthplace}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <BookOpen className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#645952] dark:text-[#A99F94]">
                {language === 'EN' ? 'Literary Heritage' : language === 'RU' ? 'Главное наследие' : 'Негизги мурасы'}
              </div>
              <div className="font-semibold text-[#241B19] dark:text-[#E8DDC8] mt-0.5 tabular-nums">
                {writer.works.length} {language === 'EN' ? 'works' : language === 'RU' ? 'произведений' : 'чыгарма'} ·{' '}
                {writer.museumsAndMonuments.length} {language === 'EN' ? 'museums/memorials' : language === 'RU' ? 'музеев/памятников' : 'музей/эстелик'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-12 sm:space-y-14">
        {/* B. BIOGRAPHY */}
        <section>
          <SectionHeading
            eyebrow={t.figures.biographyTab}
            title={t.writers.biographyTitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4 max-w-prose">
                {writer.biography.overview.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-[#645952] dark:text-[#E8DDC8]/85 leading-[1.78]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rounded-2xl royal-glass p-5 sm:p-6">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-4">
                  {language === 'EN' ? 'Significant Life Milestones' : language === 'RU' ? 'Важные события жизни' : 'Өмүрүндөгү маанилүү окуялар'}
                </h3>
                <ul className="space-y-3">
                  {writer.biography.lifeEvents.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#645952] dark:text-[#E8DDC8]/85 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#C5A15B] mt-0.5 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <dl className="lg:col-span-6 rounded-2xl royal-glass divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12">
              {biographyDetails.map((row) => (
                <div key={row.label} className="p-4 sm:px-6 sm:py-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#C5A15B]">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3. SPECIAL PROFILE — CHYNGYZ AITMATOV */}
        {writer.aitmatovSpecial && (
          <section className="rounded-2xl royal-glass p-4 sm:p-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#C5A15B]">
                  <Globe className="w-4 h-4" />
                  <span>{language === 'EN' ? 'Special Section · World Classic' : language === 'RU' ? 'Специальный раздел · Мировой классик' : 'Өзгөчө атайын бөлүм · Дүйнөлүк классик'}</span>
                </div>
                <h2 className="font-serif heading-section font-bold text-[#241B19] dark:text-[#E8DDC8]">
                  {language === 'EN' ? 'Childhood in Sheker & Impact on World Literature' : language === 'RU' ? 'Детство в Шекере и вклад в мировую литературу' : 'Шекердеги балалык жана дүйнөлүк адабиятка кошкон салымы'}
                </h2>
                <div className="space-y-3 text-sm sm:text-base text-[#645952] dark:text-[#E8DDC8]/85 leading-[1.78]">
                  {writer.aitmatovSpecial.shekerChildhood.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4 pt-2 lg:pt-8">
                <div className="space-y-3 text-sm sm:text-base text-[#645952] dark:text-[#E8DDC8]/85 leading-[1.78]">
                  {writer.aitmatovSpecial.worldLiteratureImpact.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/20 bg-[#EFE7D8]/60 dark:bg-[#151416]/60 p-4 text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                  {writer.aitmatovSpecial.globalTranslationsNote}
                </div>
              </div>
            </div>

            {/* Visual Life Timeline (1928–2008) */}
            <div className="pt-6 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
              <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-5">
                {language === 'EN' ? 'Chronological Life Timeline (1928–2008)' : language === 'RU' ? 'Хронологическая шкала жизни (1928–2008)' : 'Өмүр жолунун хронологиялык тилкеси (1928–2008)'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {writer.aitmatovSpecial.timeline.map((step) => (
                  <div
                    key={step.year}
                    className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/50 dark:bg-[#151416]/55 p-4"
                  >
                    <div className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums">
                      {step.year}
                    </div>
                    <h4 className="font-serif text-base font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Memorial Locations */}
            <div className="pt-6 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
              <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mb-4">
                {language === 'EN' ? 'Key Memorial Addresses' : language === 'RU' ? 'Главные мемориальные адреса' : 'Негизги мемориалдык даректер'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {writer.aitmatovSpecial.memorialHighlights.map((mem) => (
                  <div
                    key={mem.name}
                    className="rounded-xl border border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/50 dark:bg-[#151416]/55 p-4"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#C5A15B]">
                      {mem.location}
                    </div>
                    <h4 className="font-serif text-base font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1">
                      {mem.name}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                      {mem.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* C. CREATIVE WORKS */}
        <section>
          <SectionHeading
            eyebrow={t.writers.catalogEyebrow}
            title={t.writers.worksTitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {writer.works.map((work) => (
              <article
                key={work.id}
                className="group rounded-2xl royal-glass p-4 sm:p-5 hover:border-[#C5A15B]/60 transition-all flex flex-col min-[380px]:flex-row gap-4 sm:gap-5 items-start"
              >
                {/* Book Cover Presentation */}
                <div className="w-28 min-[380px]:w-24 sm:w-28 shrink-0">
                  <BookCoverVisual
                    title={work.title}
                    authorName={writer.name}
                    year={work.publicationYear}
                    genre={work.genre}
                    coverImage={work.coverImage}
                    tone={work.coverTone}
                  />
                </div>

                {/* Book Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#645952] dark:text-[#A99F94]">
                    <span className="font-semibold text-[#8D6B2B] dark:text-[#C5A15B]">
                      {work.genre}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {work.publicationYear}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#241B19] dark:text-[#E8DDC8] mt-1 leading-snug">
                    {work.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                    {work.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* D. MUSEUMS AND MONUMENTS */}
        <section>
          <SectionHeading
            eyebrow={language === 'EN' ? 'Memorial Places' : language === 'RU' ? 'Места памяти' : 'Эскерүү жайлары'}
            title={language === 'EN' ? 'Museums & Memorials' : language === 'RU' ? 'Музеи и памятники' : 'Музейлери жана эстеликтери'}
          />

          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {writer.museumsAndMonuments.map((site) => {
                const isSelected = selectedSiteId === site.id;
                const hasCoords =
                  typeof site.lat === 'number' && typeof site.lng === 'number';
                return (
                  <article
                    key={site.id}
                    id={`writer-site-${site.id}`}
                    className={`rounded-2xl overflow-hidden royal-glass transition-all flex flex-col ${
                      isSelected
                        ? 'border-[#C5A15B] ring-1 ring-[#C5A15B]/50'
                        : ''
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#151416] relative">
                      <HeritageImage
                        src={site.image}
                        alt={site.name}
                        icon="place"
                        placeholderClassName="pb-6"
                        className="w-full h-full object-cover object-center brightness-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/85 via-[#151416]/20 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E8DDC8]">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Landmark className="w-3.5 h-3.5 text-[#E0C58C]" />
                          {translateWriterMonumentKind(site.kind, language)} ·{' '}
                          {translateRegion(site.region, language)}
                        </span>
                        {site.establishedDate && (
                          <span className="text-[#E8DDC8]/85 tabular-nums">
                            {site.establishedDate}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
                          {site.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#645952] dark:text-[#A99F94]">
                          {site.location}
                        </p>
                        <p className="mt-3 text-sm text-[#645952] dark:text-[#E8DDC8]/85 leading-relaxed">
                          {site.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-wrap items-center justify-between gap-3">
                        {hasCoords ? (
                          <span className="font-mono text-xs text-[#645952] dark:text-[#A99F94] tabular-nums">
                            {site.lat!.toFixed(4)}° N, {site.lng!.toFixed(4)}° E
                          </span>
                        ) : (
                          <span className="text-xs text-[#645952] dark:text-[#A99F94]">
                            {translateRegion(site.region, language)}
                          </span>
                        )}

                        <div className="flex flex-wrap items-center gap-2">
                          {site.linkedPlaceSlug && (
                            <button
                              type="button"
                              onClick={() => onSelectPlace(site.linkedPlaceSlug!)}
                              className="royal-glass-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              <span>{language === 'EN' ? 'View Historical Place' : language === 'RU' ? 'Перейти к объекту' : 'Тарыхый жайга өтүү'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {hasCoords && (
                            <button
                              type="button"
                              onClick={() => handleFocusOnMap(site.id)}
                              className="royal-glass-btn-gold inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              <MapPin className="w-3.5 h-3.5" />
                              <span>{t.figures.viewOnMapBtn}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {mappableSites.length > 0 && (
              <div ref={mapSectionRef} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#241B19] dark:text-[#E8DDC8]">
                      {language === 'EN' ? 'Museum & Memorial Locations on Map' : language === 'RU' ? 'Музеи и памятники на карте' : 'Музейлер менен эстеликтердин картадагы орду'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] mt-0.5">
                      {language === 'EN'
                        ? 'Click markers on the map or click "View on Map" above to zoom into precise locations.'
                        : language === 'RU'
                        ? 'Нажмите на метку карты или используйте кнопку «Показать на карте» для приближения.'
                        : 'Картадагы белгини басыңыз же жогорудагы «Картадан көрүү» баскычы аркылуу так жайгашуусун жакындатып көрүңүз.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenFullMap}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8D6B2B] dark:text-[#C5A15B] hover:text-[#641D29] dark:hover:text-[#E0C58C] hover:underline cursor-pointer"
                  >
                    <Compass className="w-4 h-4" />
                    <span>{t.common.openMap}</span>
                  </button>
                </div>

                <KyrgyzstanLeafletMap
                  places={mappableSites}
                  onSelectPlace={handleMapMarkerClick}
                  onFocusPlace={(slug) => setSelectedSiteId(slug)}
                  focusTarget={mapFocusTarget}
                  heightClassName="h-[360px] sm:h-[420px]"
                  showRegionLegend={false}
                />
              </div>
            )}
          </div>
        </section>

        {/* E. PHOTO GALLERY */}
        {writer.gallery.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Visual Archive' : language === 'RU' ? 'Визуальный архив' : 'Визуалдык архив'}
              title={t.places.galleryTitle}
            />

            {galleryCategories.length > 2 && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {galleryCategories.map((cat) => {
                  const active = galleryCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGalleryCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        active ? 'royal-glass-btn-gold' : 'royal-glass-btn'
                      }`}
                    >
                      {cat === 'Бардыгы'
                        ? t.common.all
                        : translateWriterMediaCategory(cat, language)}
                    </button>
                  );
                })}
              </div>
            )}

            <PhotoGallery items={filteredGallery} placeName={writer.name} />
          </section>
        )}

        {/* F. ACHIEVEMENTS AND AWARDS */}
        {writer.awards.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Recognition & Honor' : language === 'RU' ? 'Государственное и всенародное признание' : 'Мамлекеттик жана элдик баа'}
              title={t.writers.awardsTitle}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {writer.awards.map((award) => (
                <div
                  key={award.title}
                  className="rounded-xl royal-glass p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8D6B2B] dark:text-[#C5A15B] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="w-4 h-4 shrink-0" />
                      <span>{language === 'EN' ? 'Award / Honor' : language === 'RU' ? 'Награда / Звание' : 'Сыйлык / Наам'}</span>
                    </span>
                    {award.year && (
                      <span className="font-mono tabular-nums">
                        {award.year}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] mt-2">
                    {award.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed">
                    {award.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* G. INTERESTING FACTS */}
        {writer.facts.length > 0 && (
          <section>
            <SectionHeading
              eyebrow={language === 'EN' ? 'Interesting Facts' : language === 'RU' ? 'Дополнительные сведения' : 'Кошумча маалымат'}
              title={t.figures.factsTab}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {writer.facts.map((fact, idx) => (
                <div
                  key={idx}
                  className="rounded-xl royal-glass p-5"
                >
                  <div className="font-serif text-2xl font-bold text-[#8D6B2B] dark:text-[#E0C58C] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.
                  </div>
                  <p className="mt-2 text-sm text-[#645952] dark:text-[#E8DDC8]/85 leading-relaxed">
                    {fact}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* H. HISTORICAL SOURCES */}
        <section>
          <SectionHeading
            eyebrow={language === 'EN' ? 'Bibliography & Archive' : language === 'RU' ? 'Библиография и архив' : 'Библиография жана архив'}
            title={t.writers.sourcesTitle}
          />

          <div className="rounded-xl royal-glass px-5 py-4 mb-4 flex items-start gap-3">
            <ScrollText className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#645952] dark:text-[#E8DDC8]/85 leading-relaxed">
              <strong className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
                {language === 'EN' ? 'Accuracy Note: ' : language === 'RU' ? 'Примечание о точности: ' : 'Тактык эскертүүсү: '}
              </strong>
              {writer.sourceReliabilityNote ??
                (writer.category === 'Манасчылар' ||
                writer.dates.eraGroup.startsWith('XIX к.')
                  ? (language === 'EN'
                      ? 'Dates of oral songs and epics are verified via subsequent archival recordings (1922–1947) and academic publications; oral traditions are distinguished from documentary facts.'
                      : language === 'RU'
                      ? 'Датировки произведений устной традиции уточнены по архивным записям (1922–1947 гг.) и академическим изданиям; фольклорные предания четко отделены от документальных фактов.'
                      : 'Оозеки салтта жаралган ырлар менен эпостордун даталары кийинки архивдик жаздырып алуу (1922–1947-жж.) жана академиялык басылыштар аркылуу такталган; элдик уламыштар документалдык фактылардан өзүнчө белгиленет.')
                  : (language === 'EN'
                      ? 'All biographical dates, publication years, and archival data are based on official documents of the National Academy of Sciences, state archives, and memorial museums.'
                      : language === 'RU'
                      ? 'Все биографические даты, годы публикации и архивные данные основаны на официальных документах Национальной академии наук, государственных архивов и мемориальных музеев.'
                      : 'Бардык өмүр баяндык даталар, чыгармалардын жарык көргөн жылдары жана архивдик маалыматтар Кыргыз Улуттук илимдер академиясынын, мамлекеттик архивдердин жана мемориалдык музейлердин расмий документтерине негизделген.'))}
            </p>
          </div>

          <div className="rounded-2xl royal-glass divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/12">
            {writer.sources.map((src, idx) => (
              <div key={`${src.title}-${idx}`} className="p-4 sm:px-6 sm:py-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#C5A15B]">
                  {translateWriterSourceCategory(src.category, language)}
                </div>
                <div className="font-serif text-base font-bold text-[#241B19] dark:text-[#E8DDC8] mt-0.5">
                  {src.title}
                </div>
                <p className="text-xs sm:text-sm text-[#645952] dark:text-[#A99F94] mt-1">
                  {src.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* I. RELATED PERSONALITIES */}
        {relatedWriters.length > 0 && (
          <section className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
            <SectionHeading
              eyebrow={language === 'EN' ? 'Contemporaries & Peers' : language === 'RU' ? 'Современники и соратники' : 'Замандаштар жана калемдештер'}
              title={t.figures.relatedFiguresTab}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedWriters.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectWriter(rel.id)}
                  className="group text-left rounded-2xl overflow-hidden royal-glass hover:border-[#C5A15B]/70 transition-all cursor-pointer flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#151416] relative">
                    <HeritageImage
                      src={rel.portrait}
                      alt={rel.name}
                      icon="book"
                      placeholderClassName="pb-6"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                        rel.portraitClassName ?? 'object-[50%_18%]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-[11px] font-medium text-[#E8DDC8]/90 truncate">
                      {translateWriterCategory(rel.category, language)} · {rel.dates.displayRange}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#241B19] dark:text-[#E8DDC8] group-hover:text-[#8D6B2B] dark:group-hover:text-[#E0C58C] transition-colors">
                        {rel.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#645952] dark:text-[#A99F94] line-clamp-2">
                        {rel.shortIntro}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8D6B2B] dark:text-[#C5A15B] pt-2">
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
