import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Clock,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import Breadcrumbs from '../components/places/Breadcrumbs';
import { OymokDivider } from '../components/KyrgyzOrnament';
import HeritageImage from '../components/common/HeritageImage';
import {
  FIGURE_CATEGORIES,
  FIGURE_PERIOD_GROUPS,
  FigureCategory,
  FigurePeriodGroup,
  HISTORICAL_FIGURES_DATA,
  HistoricalFigureProfile,
} from '../data/figuresData';
import { getLocalizedFigure } from '../data/translations/figuresTranslations';
import {
  getLocaleCode,
  translateFigureCategory,
  translateFigurePeriodGroup,
} from '../data/translations/taxonomyTranslations';

import { useLanguage } from '../context/LanguageContext';

type SortOrder = 'default' | 'az' | 'za';

interface HistoricalFiguresCatalogPageProps {
  initialCategory?: FigureCategory | 'Бардыгы';
  onGoHome: () => void;
  onSelectFigure: (figureId: string) => void;
}

function FigureCard({
  figure,
  categoryLabel,
  onSelect,
  detailsLabel,
  epicLabel,
  monumentWord,
}: {
  figure: HistoricalFigureProfile;
  categoryLabel: string;
  onSelect: (figureId: string) => void;
  detailsLabel: string;
  epicLabel: string;
  monumentWord: (count: number) => string;
}) {
  return (
    <article className="group rounded-2xl overflow-hidden royal-glass hover:shadow-xl hover:-translate-y-1 hover:border-[#C5A15B]/70 transition-all duration-200 flex flex-col">
      {/* Authentic Portrait */}
      <button
        type="button"
        onClick={() => onSelect(figure.id)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#151416] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
      >
        <HeritageImage
          src={figure.portrait}
          alt={figure.name}
          icon="person"
          placeholderClassName="pb-6"
          className={`w-full h-full object-cover brightness-[1.04] contrast-[1.03] group-hover:scale-105 transition-transform duration-500 ${
            figure.portraitClassName ?? 'object-[50%_18%]'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/85 via-[#151416]/20 to-transparent" />

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#E8DDC8]">
          <span className="font-medium truncate drop-shadow-sm">
            {categoryLabel}
          </span>
          {figure.isEpicTradition && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E0C58C] shrink-0">
              <Sparkles className="w-3 h-3" />
              {epicLabel}
            </span>
          )}
        </div>
      </button>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#8D6B2B] dark:text-[#C5A15B]">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{figure.period}</span>
          </div>

          <h2 className="mt-2 font-serif text-xl sm:text-[22px] font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug line-clamp-2 overflow-wrap-anywhere">
            <button
              type="button"
              onClick={() => onSelect(figure.id)}
              className="text-left hover:text-[#641D29] dark:hover:text-[#E0C58C] transition-colors cursor-pointer"
            >
              {figure.name}
            </button>
          </h2>

          <p className="mt-2.5 text-sm text-[#645952] dark:text-[#A99F94] leading-relaxed line-clamp-3">
            {figure.shortIntro}
          </p>
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex items-center justify-between gap-3">
          <span className="text-xs text-[#645952] dark:text-[#A99F94] truncate tabular-nums">
            {figure.monuments.length > 0
              ? `${figure.monuments.length} ${monumentWord(figure.monuments.length)}`
              : figure.period}
          </span>

          <button
            type="button"
            onClick={() => onSelect(figure.id)}
            className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-xl royal-glass-btn-gold active:scale-[0.98] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{detailsLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function HistoricalFiguresCatalogPage({
  initialCategory = 'Бардыгы',
  onGoHome,
  onSelectFigure,
}: HistoricalFiguresCatalogPageProps) {
  const { language, t } = useLanguage();
  const monumentWord = (count: number) =>
    language === 'RU'
      ? count === 1
        ? 'объект'
        : 'объекта'
      : language === 'EN'
        ? count === 1
          ? 'site'
          : 'sites'
        : 'объект';
  const [selectedCategory, setSelectedCategory] = useState<
    FigureCategory | 'Бардыгы'
  >(initialCategory);
  const [selectedPeriod, setSelectedPeriod] =
    useState<FigurePeriodGroup>('Бардык доорлор');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      Бардыгы: HISTORICAL_FIGURES_DATA.length,
    };
    FIGURE_CATEGORIES.forEach((cat) => {
      counts[cat] = HISTORICAL_FIGURES_DATA.filter(
        (f) => f.category === cat
      ).length;
    });
    return counts;
  }, []);

  const localizedFigures = useMemo(
    () => HISTORICAL_FIGURES_DATA.map((f) => getLocalizedFigure(f, language)),
    [language]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredFigures = useMemo(() => {
    const list = localizedFigures.filter((figure) => {
      const catLabel = translateFigureCategory(figure.category, language);
      const matchesCategory =
        selectedCategory === 'Бардыгы' || figure.category === selectedCategory;
      const matchesPeriod =
        selectedPeriod === 'Бардык доорлор' ||
        figure.periodGroup === selectedPeriod;
      const matchesQuery =
        !normalizedQuery ||
        figure.name.toLowerCase().includes(normalizedQuery) ||
        figure.shortIntro.toLowerCase().includes(normalizedQuery) ||
        figure.category.toLowerCase().includes(normalizedQuery) ||
        catLabel.toLowerCase().includes(normalizedQuery) ||
        figure.period.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesPeriod && matchesQuery;
    });

    const locale = getLocaleCode(language);
    if (sortOrder === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, locale));
    }
    if (sortOrder === 'za') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name, locale));
    }
    return list;
  }, [localizedFigures, language, selectedCategory, selectedPeriod, normalizedQuery, sortOrder]);

  const hasActiveFilters =
    selectedCategory !== 'Бардыгы' ||
    selectedPeriod !== 'Бардык доорлор' ||
    query.trim().length > 0 ||
    sortOrder !== 'default';

  const resetFilters = () => {
    setSelectedCategory('Бардыгы');
    setSelectedPeriod('Бардык доорлор');
    setQuery('');
    setSortOrder('default');
  };

  return (
    <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumbs + Back Button */}
      <Breadcrumbs
        items={[
          { label: t.common.home, onClick: onGoHome },
          { label: t.figures.catalogTitle },
        ]}
        backLabel={t.common.back}
        onBack={onGoHome}
      />

      {/* Editorial Encyclopedia Header */}
      <div className="mt-7 pb-6 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
        <div className="flex items-center gap-2.5 mb-2">
          <span
            aria-hidden="true"
            className="w-[3px] h-6 bg-gradient-to-b from-[#E0C58C] via-[#C5A15B] to-[#641D29] shrink-0"
          />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C]">
            {t.figures.catalogEyebrow}
          </span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <h1 className="font-serif heading-page font-bold text-[#241B19] dark:text-[#E8DDC8] leading-[1.12] tracking-tight text-balance">
              {t.figures.catalogTitle}
            </h1>
            <p className="mt-2.5 text-lead text-[#645952] dark:text-[#A99F94] max-w-2xl leading-relaxed">
              {t.figures.catalogSubtitle}
            </p>
          </div>

          {/* Search input by full name */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#8D6B2B] dark:text-[#C5A15B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.figures.searchPlaceholder}
              aria-label={t.figures.catalogTitle}
              className="w-full h-10 pl-10 pr-9 rounded-xl text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] placeholder:text-[#645952]/70 dark:placeholder:text-[#A99F94]/70 border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.common.clearFilters}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#645952] dark:text-[#A99F94] hover:text-[#241B19] dark:hover:text-[#E8DDC8] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {(['Бардыгы', ...FIGURE_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            const categoryLabel =
              category === 'Бардыгы'
                ? t.figures.allCategories
                : translateFigureCategory(category, language);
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
                <span>{categoryLabel}</span>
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

        {/* Period filter + Alphabetical Sort + Counter */}
        <div className="mt-4 pt-4 border-t border-[#8D6B2B]/15 dark:border-[#C5A15B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <label className="flex flex-col xs:flex-row sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs font-medium text-[#645952] dark:text-[#A99F94] min-w-0">
              <span className="shrink-0">{t.figures.filterPeriod}</span>
              <select
                value={selectedPeriod}
                onChange={(e) =>
                  setSelectedPeriod(e.target.value as FigurePeriodGroup)
                }
                aria-label={t.figures.filterPeriod}
                className="w-full sm:w-auto min-w-0 h-9 px-3 rounded-xl text-xs sm:text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B] cursor-pointer"
              >
                {FIGURE_PERIOD_GROUPS.map((periodGroup) => (
                  <option key={periodGroup} value={periodGroup}>
                    {periodGroup === 'Бардык доорлор'
                      ? t.figures.allCategories
                      : translateFigurePeriodGroup(periodGroup, language)}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col xs:flex-row sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs font-medium text-[#645952] dark:text-[#A99F94] min-w-0">
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#8D6B2B] dark:text-[#C5A15B]" />
                <span>{t.figures.sortOrder}</span>
              </span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                aria-label={t.figures.sortOrder}
                className="w-full sm:w-auto min-w-0 h-9 px-3 rounded-xl text-xs sm:text-sm bg-[#FFFDF9] dark:bg-[#211B1D] text-[#241B19] dark:text-[#E8DDC8] border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 focus:outline-none focus:ring-2 focus:ring-[#C5A15B] cursor-pointer"
              >
                <option value="default">{t.figures.sortDefault}</option>
                <option value="az">{t.figures.sortAZ}</option>
                <option value="za">{t.figures.sortZA}</option>
              </select>
            </label>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#645952] dark:text-[#A99F94]">
            <span className="tabular-nums">
              {t.figures.shownCount}:{' '}
              <strong className="text-[#241B19] dark:text-[#E8DDC8]">
                {filteredFigures.length}
              </strong>{' '}
              / {HISTORICAL_FIGURES_DATA.length} {t.figures.figuresWord}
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

      {/* Figures Grid */}
      {filteredFigures.length === 0 ? (
        <div className="py-16 text-center rounded-2xl royal-glass mt-8">
          <p className="text-base font-medium text-[#241B19] dark:text-[#E8DDC8]">
            {t.common.noResults}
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
          {filteredFigures.map((figure) => (
            <FigureCard
              key={figure.id}
              figure={figure}
              categoryLabel={translateFigureCategory(figure.category, language)}
              onSelect={onSelectFigure}
              detailsLabel={t.common.details}
              epicLabel={t.figures.epicTraditionBadge}
              monumentWord={monumentWord}
            />
          ))}
        </div>
      )}

      <OymokDivider className="mt-12" />
    </div>
  );
}
