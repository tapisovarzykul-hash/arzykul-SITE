import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Coins,
  Flame,
  Hammer,
  Home,
  Info,
  Shield,
  Shirt,
  Sparkles,
  Utensils,
} from 'lucide-react';
import HeritageImage from '../common/HeritageImage';
import { getPhotoCredit } from '../../data/photoCredits';
import { DailyLifeAspect } from '../../data/timeMachineData';
import { Language, useLanguage } from '../../context/LanguageContext';
import { translateDailyLifeEvidenceType } from '../../data/translations/taxonomyTranslations';

interface TimeMachineDailyLifeProps {
  aspects: DailyLifeAspect[];
  eraTitle: string;
}

const ASPECT_ICONS: Record<
  DailyLifeAspect['id'],
  React.ComponentType<{ className?: string }>
> = {
  clothing: Shirt,
  housing: Home,
  food: Utensils,
  traditions: Sparkles,
  cultureReligion: Flame,
  economyCrafts: Coins,
  tools: Hammer,
  military: Shield,
};

const SHORT_LABELS_BY_LANG: Record<Language, Record<DailyLifeAspect['id'], string>> = {
  KG: {
    clothing: 'Кийим-кече',
    housing: 'Турак жай',
    food: 'Тамак-аш',
    traditions: 'Каада-салт',
    cultureReligion: 'Маданият / дин',
    economyCrafts: 'Чарба / соода',
    tools: 'Курал-жарактар',
    military: 'Аскердик түзүлүш',
  },
  RU: {
    clothing: 'Одежда',
    housing: 'Жилище',
    food: 'Кухня и пища',
    traditions: 'Обычаи',
    cultureReligion: 'Культура / вера',
    economyCrafts: 'Хозяйство / торговля',
    tools: 'Ремёсла и орудия',
    military: 'Военное дело',
  },
  EN: {
    clothing: 'Clothing',
    housing: 'Housing',
    food: 'Food & Diet',
    traditions: 'Traditions',
    cultureReligion: 'Culture / Faith',
    economyCrafts: 'Economy / Trade',
    tools: 'Tools & Crafts',
    military: 'Military',
  },
};

export default function TimeMachineDailyLife({
  aspects,
  eraTitle,
}: TimeMachineDailyLifeProps) {
  const { language, t } = useLanguage();
  const shortLabels = SHORT_LABELS_BY_LANG[language] ?? SHORT_LABELS_BY_LANG.KG;
  const prevLabel =
    language === 'RU' ? 'Предыдущий раздел' : language === 'EN' ? 'Previous Section' : 'Мурунку бөлүм';
  const nextLabel =
    language === 'RU' ? 'Следующий раздел' : language === 'EN' ? 'Next Section' : 'Кийинки бөлүм';

  const [activeId, setActiveId] = useState<DailyLifeAspect['id']>(
    aspects[0]?.id ?? 'clothing'
  );

  useEffect(() => {
    setActiveId(aspects[0]?.id ?? 'clothing');
  }, [aspects, eraTitle]);

  const activeIndex = useMemo(() => {
    const idx = aspects.findIndex((a) => a.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [aspects, activeId]);

  const activeAspect = aspects[activeIndex];
  if (!activeAspect) return null;

  const credit = getPhotoCredit(activeAspect.image);
  const ActiveIcon = ASPECT_ICONS[activeAspect.id] ?? Sparkles;
  const isReconstruction =
    activeAspect.evidenceType === 'Тарыхый-көркөм реконструкция';

  const handleStep = (delta: number) => {
    const nextIdx = (activeIndex + delta + aspects.length) % aspects.length;
    setActiveId(aspects[nextIdx].id);
  };

  return (
    <div className="royal-glass rounded-2xl overflow-hidden">
      {/* Horizontal Touch-Friendly Facet Selector */}
      <div
        role="tablist"
        aria-label={
          language === 'RU'
            ? `Повседневная жизнь в эпоху «${eraTitle}»`
            : language === 'EN'
              ? `Daily life during ${eraTitle}`
              : `${eraTitle} доорундагы элдин жашоосу`
        }
        className="flex items-center gap-1.5 overflow-x-auto chat-scroll px-4 sm:px-6 py-3.5 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 bg-[#EFE7D8]/75 dark:bg-[#151416]/75"
      >
        {aspects.map((aspect) => {
          const Icon = ASPECT_ICONS[aspect.id] ?? Sparkles;
          const isActive = aspect.id === activeAspect.id;
          return (
            <button
              key={aspect.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(aspect.id)}
              className={`min-h-[40px] shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] ${
                isActive
                  ? 'royal-glass-btn-gold'
                  : 'bg-[#FFFDF9]/90 dark:bg-[#211B1D]/85 border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 text-[#241B19] dark:text-[#E8DDC8] hover:border-[#C5A15B]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{shortLabels[aspect.id] ?? aspect.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Aspect Two-Column Stage */}
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual & Evidence Notice Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl overflow-hidden border border-[#8D6B2B]/25 dark:border-[#C5A15B]/22 bg-[#151416]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <HeritageImage
                src={activeAspect.image}
                alt={activeAspect.imageCaption}
                icon="place"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="px-4 py-3 bg-[#EFE7D8]/85 dark:bg-[#151416] border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
              <p className="text-xs font-medium text-[#241B19] dark:text-[#E8DDC8] leading-snug">
                {activeAspect.imageCaption}
              </p>
              {credit && (
                <p className="mt-1 text-[11px] text-[#645952] dark:text-[#A99F94]">
                  {t.common.source}: {credit.sourceName} · {credit.license}
                </p>
              )}
            </div>
          </div>

          {/* Transparent Evidence vs Reconstruction Marker */}
          <div
            className={`rounded-xl border p-4 text-xs leading-relaxed ${
              isReconstruction
                ? 'border-[#C5A15B]/55 dark:border-[#C5A15B]/35 bg-[#C5A15B]/12 dark:bg-[#C5A15B]/[0.08] text-[#241B19] dark:text-[#E8DDC8]'
                : 'border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 bg-[#EFE7D8]/70 dark:bg-[#151416]/70 text-[#241B19] dark:text-[#E8DDC8]'
            }`}
          >
            <div className="flex items-center gap-2 font-semibold uppercase tracking-wider text-[11px] text-[#8D6B2B] dark:text-[#E0C58C] mb-1.5">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>{translateDailyLifeEvidenceType(activeAspect.evidenceType, language)}</span>
            </div>
            <p className="text-[#645952] dark:text-[#A99F94]">{activeAspect.evidenceNote}</p>
          </div>
        </div>

        {/* Narrative & Details Column */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8D6B2B] dark:text-[#E0C58C] mb-2">
              <ActiveIcon className="w-4 h-4 shrink-0" />
              <span>
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(aspects.length).padStart(2, '0')} · {eraTitle}
              </span>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug">
              {activeAspect.title}
            </h3>

            <p className="mt-3 text-sm sm:text-[15.5px] font-medium text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
              {activeAspect.summary}
            </p>

            <ul className="mt-5 divide-y divide-[#8D6B2B]/15 dark:divide-[#C5A15B]/15">
              {activeAspect.details.map((detail, idx) => (
                <li
                  key={idx}
                  className="py-3 flex items-start gap-3 text-sm text-[#645952] dark:text-[#E8DDC8]/90 leading-relaxed"
                >
                  <span className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#E0C58C] mt-0.5 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Aspect Step Controls */}
          <div className="pt-4 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="royal-glass-btn min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{prevLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => handleStep(1)}
              className="royal-glass-btn-gold min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              <span>{nextLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
