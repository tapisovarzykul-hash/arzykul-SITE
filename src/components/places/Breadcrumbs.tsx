import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  backLabel: string;
  onBack: () => void;
  variant?: 'default' | 'overlay';
}

export default function Breadcrumbs({
  items,
  backLabel,
  onBack,
  variant = 'default',
}: BreadcrumbsProps) {
  const isOverlay = variant === 'overlay';
  const { language } = useLanguage();
  const navAria =
    language === 'RU'
      ? 'Цепочка навигации'
      : language === 'EN'
        ? 'Breadcrumb'
        : 'Навигация чынжыры';

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
      <nav aria-label={navAria} className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm min-w-0">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={`${item.label}-${index}`}>
              {index > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isOverlay ? 'text-[#C5A15B]/75' : 'text-[#8D6B2B]/60 dark:text-[#A99F94]'
                  }`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.onClick ? (
                <span
                  className={`font-medium truncate max-w-[190px] sm:max-w-none ${
                    isOverlay
                      ? 'text-[#E0C58C] font-semibold'
                      : 'text-[#241B19] dark:text-[#E8DDC8] font-semibold'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className={`py-1 transition-colors whitespace-nowrap cursor-pointer ${
                    isOverlay
                      ? 'text-[#E8DDC8]/85 hover:text-[#E0C58C]'
                      : 'text-[#645952] dark:text-[#A99F94] hover:text-[#641D29] dark:hover:text-[#E0C58C]'
                  }`}
                >
                  {item.label}
                </button>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={onBack}
        className={`inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          isOverlay
            ? 'bg-[#151416]/65 hover:bg-[#641D29] text-[#E8DDC8] border border-[#C5A15B]/35 backdrop-blur-md'
            : 'royal-glass-btn shadow-sm'
        }`}
      >
        <ArrowLeft className="w-4 h-4 shrink-0 text-[#C5A15B]" />
        <span>{backLabel}</span>
      </button>
    </div>
  );
}
