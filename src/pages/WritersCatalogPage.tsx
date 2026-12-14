import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Calendar,
  Search,
  X,
} from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import { OymokDivider } from '../components/KyrgyzOrnament';
import HeritageImage from '../components/common/HeritageImage';
import { useLanguage } from '../context/LanguageContext';
import {
  HISTORICAL_WRITERS_DATA,
  LiteraryFigureProfile,
  WRITER_CATEGORIES,
  WRITER_ERA_GROUPS,
  WriterCategory,
  WriterEraGroup,
} from '../data/writersData';
import { getLocalizedWriter } from '../data/translations/writersTranslations';
import {
  getLocaleCode,
  translateWriterCategory,
  translateWriterEraGroup,
} from '../data/translations/taxonomyTranslations';

type SortOrder = 'default' | 'az' | 'za';

interface WritersCatalogPageProps {
  onGoHome: () => void;
  onSelectWriter: (writerId: string) => void;
}

function WriterCard({
  writer,
  onSelect,
}: {
  writer: LiteraryFigureProfile;
  onSelect: (writerId: string) => void;
}) {
  const { language, t } = useLanguage();

  return (
    <article className="group rounded-2xl overflow-hidden royal-glass hover:shadow-xl hover:-translate-y-1 hover:border-[#C5A15B]/70 transition-all duration-200 flex flex-col">
      {/* Portrait */}
      <button
        type="button"
        onClick={() => onSelect(writer.id)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#151416] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
      >
        <HeritageImage
          src={writer.portrait}
          alt={writer.name}
          icon="book"
          placeholderClassName="pb-6"
          className={`w-full h-full object-cover brightness-[1.04] contrast-[1.03] group-hover:scale-105 transition-transform duration-500 ${
            writer.portraitClassName ?? 'object-[50%_18%]'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/85 via-[#151416]/20 to-transparent" />

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#E8DDC8]">
          <span className="font-medium truncate drop-shadow-sm">
            {translateWriterCategory(writer.category, language)}
          </span>
          <span className="font-mono text-[11px] text-[#E0C58C] tabular-nums shrink-0">
            {writer.dates.displayRange}
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#8D6B2B] dark:text-[#C5A15B] truncate">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{writer.roleTitle}</span>
          </div>

          <h2 className="mt-2 font-serif text-xl sm:text-[22px] font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug line-clamp-2 overflow-wrap-anywhere">
            <button
              type="button"
              onClick={() => onSelect(writer.id)}
              className="text-left hover:text-[#641D29] dark:hover:text-[#E0C58C] transition-colors cursor-pointer"
            >
              {writer.name}
            </button>
          </h2>

          <p className="mt-2.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
            {writer.shortIntro}
          </p>

          {writer.works.length > 0 && (
            <div className="mt-3 pt-3 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex items-start gap-2 text-xs text-[#645952] dark:text-[#A99F94]">
              <BookOpen className="w-3.5 h-3.5 text-[#8D6B2B] dark:text-[#C5A15B] shrink-0 mt-0.5" />
              <span className="line-clamp-1">
                {writer.works
                  .slice(0, 2)
                  .map((w) => (language === 'EN' ? `"${w.title}"` : `«${w.title}»`))
                  .join(', ')}
              </span>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex items-center justify-between gap-3">
          <span className="text-xs text-[#645952] dark:text-[#A99F94] truncate tabular-nums">
            {writer.works.length} {language === 'EN' ? 'works' : language === 'RU' ? 'произведений' : 'чыгарма'}
            {writer.museumsAndMonuments.length > 0
              ? ` · ${writer.museumsAndMonuments.length} ${language === 'EN' ? 'museums' : language === 'RU' ? 'музеев' : 'музей'}`
              : ''}
          </span>

          <button
            type="button"
            onClick={() => onSelect(writer.id)}
            className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-xl royal-glass-btn-gold active:scale-[0.98] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.common.learnMore}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function WritersCatalogPage({
  onGoHome,
  onSelectWriter,
}: WritersCatalogPageProps) {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<
    WriterCategory | 'Бардыгы'
  >('Бардыгы');
  const [selectedEra, setSelectedEra] =
    useState<WriterEraGroup>('Бардык доорлор');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      Бардыгы: HISTORICAL_WRITERS_DATA.length,
    };
    WRITER_CATEGORIES.forEach((cat) => {
      counts[cat] = HISTORICAL_WRITERS_DATA.filter(
        (w) => w.category === cat || w.secondaryCategories?.includes(cat)
      ).length;
    });
    return counts;
  }, []);

  const localizedWriters = useMemo(
    () => HISTORICAL_WRITERS_DATA.map((w) => getLocalizedWriter(w, language)),
    [language]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredWriters = useMemo(() => {
    const list = localizedWriters.filter((writer) => {
      const catLabel = translateWriterCategory(writer.category, language);
      const matchesCategory =
        selectedCategory === 'Бардыгы' ||
        writer.category === selectedCategory ||
        Boolean(writer.secondaryCategories?.includes(selectedCategory));

      const matchesEra =
        selectedEra === 'Бардык доорлор' ||
        writer.dates.eraGroup === selectedEra;

      const matchesWork = writer.works.some(
        (work) =>
          work.title.toLowerCase().includes(normalizedQuery) ||
          work.genre.toLowerCase().includes(normalizedQuery) ||
          work.publicationYear.toLowerCase().includes(normalizedQuery)
      );

      const matchesQuery =
        !normalizedQuery ||
        writer.name.toLowerCase().includes(normalizedQuery) ||
        writer.roleTitle.toLowerCase().includes(normalizedQuery) ||
        writer.shortIntro.toLowerCase().includes(normalizedQuery) ||
        writer.birthplace.toLowerCase().includes(normalizedQuery) ||
        catLabel.toLowerCase().includes(normalizedQuery) ||
        matchesWork;

      return matchesCategory && matchesEra && matchesQuery;
    });

    const locale = getLocaleCode(language);
    if (sortOrder === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, locale));
    }
    if (sortOrder === 'za') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name, locale));
    }
    return list;
  }, [localizedWriters, language, selectedCategory, selectedEra, normalizedQuery, sortOrder]);

  const hasActiveFilters =
    selectedCategory !== 'Бардыгы' ||
    selectedEra !== 'Бардык доорлор' ||
    query.trim().length > 0 ||
    sortOrder !== 'default';

  const resetFilters = () => {
    setSelectedCategory('Бардыгы');
    setSelectedEra('Бардык доорлор');
    setQuery('');
    setSortOrder('default');
  };

  return (
    <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumbs + Back Button */}
      <Breadcrumbs
        items={[
          { label: t.common.home, onClick: onGoHome },
          { label: t.writers.catalogTitle },
        ]}
        backLabel={t.common.back}
        onBack={onGoHome}
      />

      {/* Editorial Literary Museum Header */}
      <div className="mt-7 pb-6 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
        <div className="flex items-center gap-2.5 mb-2">
          <span
            aria-hidden="true"
            className="w-[3px] h-6 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0"
          />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
            {t.writers.catalogEyebrow}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <h1 className="font-serif heading-page font-bold text-[#241B19] dark:text-[#E8DDC8] leading-[1.12] tracking-tight text-balance">
              {t.writers.catalogTitle}
            </h1>
            <p className="mt-2.5 text-lead text-[#645952] dark:text-[#A99F94] max-w-2xl leading-relaxed">
              {t.writers.catalogSubtitle}
            </p>
          </div>

          {/* Search by name or literary work */}
          <div className="relative w-full lg:w-96 shrink-0">
            <Search
              className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.writers.searchPlaceholder}
              aria-label={t.writers.searchPlaceholder}
              className="w-full h-10 pl-10 pr-9 rounded-xl text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] placeholder:text-[#645952]/70 dark:placeholder:text-[#A99F94]/70 border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.common.close}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 6 Literary Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {(['Бардыгы', ...WRITER_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'royal-glass-btn-gold'
                    : 'royal-glass text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]/60'
                }`}
              >
                <span>
                  {category === 'Бардыгы'
                    ? t.common.all
                    : translateWriterCategory(category, language)}
                </span>
                <span
                  className={`ml-1.5 text-[11px] tabular-nums ${
                    active
                      ? 'text-[#E0C58C]'
                      : 'text-[#645952] dark:text-[#A99F94]'
                  }`}
                >
                  ({categoryCounts[category] ?? 0})
                </span>
              </button>
            );
          })}
        </div>

        {/* Era filter + Alphabetical Sort + Counter */}
        <div className="mt-4 pt-4 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs font-medium text-[#645952] dark:text-[#A99F94] min-w-0">
              <span className="shrink-0">{t.writers.eraFilter}</span>
              <select
                value={selectedEra}
                onChange={(e) =>
                  setSelectedEra(e.target.value as WriterEraGroup)
                }
                aria-label={t.writers.eraFilter}
                className="w-full sm:w-auto min-w-0 h-9 px-3 rounded-xl text-xs sm:text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B] cursor-pointer"
              >
                {WRITER_ERA_GROUPS.map((era) => (
                  <option key={era} value={era}>
                    {translateWriterEraGroup(era, language)}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs font-medium text-[#645952] dark:text-[#A99F94] min-w-0">
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#8D6B2B] dark:text-[#C5A15B]" />
                <span>{t.writers.sortOrder}</span>
              </span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                aria-label={t.writers.sortOrder}
                className="w-full sm:w-auto min-w-0 h-9 px-3 rounded-xl text-xs sm:text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B] cursor-pointer"
              >
                <option value="default">{t.writers.sortDefault}</option>
                <option value="az">{t.writers.sortAZ}</option>
                <option value="za">{t.writers.sortZA}</option>
              </select>
            </label>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#645952] dark:text-[#A99F94]">
            <span className="tabular-nums">
              {t.writers.shownCount}:{' '}
              <strong className="text-[#241B19] dark:text-[#E8DDC8]">
                {filteredWriters.length}
              </strong>{' '}
              / {HISTORICAL_WRITERS_DATA.length} {t.writers.writersWord}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#641D29] dark:text-[#E0C58C] hover:underline cursor-pointer"
              >
                {t.common.clearFilters}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Literary Grid */}
      {filteredWriters.length === 0 ? (
        <div className="py-16 text-center rounded-2xl royal-glass mt-8">
          <p className="text-base font-medium text-[#241B19] dark:text-[#E8DDC8]">
            {language === 'EN'
              ? 'No writers or literary works found matching your filter.'
              : language === 'RU'
              ? 'По выбранным критериям писатели или произведения не найдены.'
              : 'Тандалган категория, доор же издөө боюнча жазуучу же чыгарма табылган жок.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-4 py-2 rounded-xl royal-glass-btn-gold text-xs font-semibold cursor-pointer"
          >
            {t.common.viewAll}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWriters.map((writer) => (
            <WriterCard
              key={writer.id}
              writer={writer}
              onSelect={onSelectWriter}
            />
          ))}
        </div>
      )}

      <OymokDivider className="mt-12" />
    </div>
  );
}
