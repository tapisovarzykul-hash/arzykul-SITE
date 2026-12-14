import React, { useState } from 'react';
import {
  Landmark,
  Users,
  BookOpen,
  MapPin,
  ArrowRight,
  History,
  Glasses,
  Trophy,
} from 'lucide-react';
import {
  CATEGORY_CARDS,
  CategoryCardItem,
  FeatureCardId,
  Language,
} from '../data/homepageData';
import { ShyrdakCorner } from './KyrgyzOrnament';

interface CategoryCardsProps {
  language: Language;
  onSelectCategory: (id: FeatureCardId) => void;
}

const CARD_ICONS: Record<FeatureCardId, React.ComponentType<{ className?: string }>> = {
  home: Landmark,
  timemachine: History,
  map: MapPin,
  heroes: Users,
  monuments: Landmark,
  writers: BookOpen,
  gallery360: Glasses,
  challenge: Trophy,
};

function CategoryCard({
  card,
  language,
  onSelect,
}: {
  card: CategoryCardItem;
  language: Language;
  onSelect: (id: FeatureCardId) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const Icon = CARD_ICONS[card.id];

  return (
    <button
      type="button"
      onClick={() => onSelect(card.id)}
      className="group relative min-h-[168px] sm:min-h-[184px] h-full w-full rounded-2xl overflow-hidden text-left border border-[#C5A15B]/28 bg-[#211B1D]/78 backdrop-blur-md shadow-xl shadow-black/40 hover:-translate-y-1 hover:border-[#E0C58C]/65 hover:shadow-[#641D29]/30 transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
    >
      {/* Subtle Kyrgyz Shyrdak corner accent */}
      <ShyrdakCorner className="pointer-events-none absolute top-0 left-0 w-9 h-9 opacity-45 group-hover:opacity-80 transition-opacity z-10" />

      {/* Right-side blended heritage photography */}
      <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[64%] overflow-hidden pointer-events-none">
        {card.image && !imgError ? (
          <img
            src={card.image}
            alt={card.title[language]}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover opacity-85 brightness-[0.98] contrast-[1.06] group-hover:opacity-100 group-hover:scale-105 transition-all duration-400 ${
              card.imageClassName ?? 'object-center'
            }`}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#3D141B] to-[#151416]" />
        )}
        {/* Smooth Ethno Royal fade from translucent dark burgundy-charcoal left into vivid photo right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#211B1D] from-12% via-[#211B1D]/82 via-44% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151416]/70 via-transparent to-transparent" />
      </div>

      {/* Left Content + Bottom-right Glass CTA Arrow */}
      <div className="relative z-10 h-full p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex items-start gap-3 sm:gap-3.5 pr-2">
          <div className="w-10 h-10 rounded-xl bg-[#3D141B]/70 border border-[#C5A15B]/45 flex items-center justify-center text-[#E0C58C] shrink-0 group-hover:bg-[#641D29] group-hover:border-[#E0C58C] transition-colors duration-200 shadow-sm">
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C5A15B] truncate">
              {card.eyebrow[language]}
            </div>
            <h3 className="mt-0.5 font-serif text-[17px] sm:text-[18.5px] font-bold leading-snug text-[#E8DDC8] drop-shadow-sm">
              {card.title[language]}
            </h3>
            <p className="mt-1 text-[12px] sm:text-[12.5px] text-[#A99F94] group-hover:text-[#E8DDC8]/90 leading-snug line-clamp-2 max-w-[235px] transition-colors">
              {card.description[language]}
            </p>
          </div>
        </div>

        {/* Bottom row: Glass action prompt */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-[11px] font-medium text-[#E0C58C]/90 group-hover:text-[#E0C58C] transition-colors">
            {card.cta[language]}
          </span>
          <span className="w-8 h-8 rounded-xl bg-[#151416]/65 backdrop-blur-sm border border-[#C5A15B]/40 text-[#E0C58C] flex items-center justify-center group-hover:bg-[#641D29] group-hover:border-[#E0C58C] group-hover:translate-x-0.5 transition-all duration-200">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
}

export default function CategoryCards({ language, onSelectCategory }: CategoryCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
      {CATEGORY_CARDS.map((card) => (
        <CategoryCard
          key={card.id}
          card={card}
          language={language}
          onSelect={onSelectCategory}
        />
      ))}
    </div>
  );
}
