import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BookCoverTone } from '../../data/writersData';

interface BookCoverVisualProps {
  title: string;
  authorName: string;
  year: string;
  genre: string;
  coverImage?: string;
  tone: BookCoverTone;
}

const TONE_STYLES: Record<
  BookCoverTone,
  {
    bg: string;
    border: string;
    accent: string;
    text: string;
    subtext: string;
  }
> = {
  burgundy: {
    bg: 'from-[#4d141d] via-[#6b1a27] to-[#340c13]',
    border: 'border-[#c48d59]/45',
    accent: 'text-[#f3cfa0]',
    text: 'text-[#fbf6ed]',
    subtext: 'text-[#e5c9ba]',
  },
  lapis: {
    bg: 'from-[#132240] via-[#1b315a] to-[#0c162b]',
    border: 'border-[#93b4e8]/35',
    accent: 'text-[#c9dcfb]',
    text: 'text-[#f5f7fb]',
    subtext: 'text-[#b7c7e2]',
  },
  forest: {
    bg: 'from-[#152d24] via-[#1d3e32] to-[#0d1d17]',
    border: 'border-[#a4c79d]/35',
    accent: 'text-[#cde5c4]',
    text: 'text-[#f6faf5]',
    subtext: 'text-[#b6cab4]',
  },
  ochre: {
    bg: 'from-[#4e3418] via-[#694622] to-[#33210e]',
    border: 'border-[#e4ba7a]/45',
    accent: 'text-[#f6d9a6]',
    text: 'text-[#fdf8ef]',
    subtext: 'text-[#dec6a4]',
  },
  slate: {
    bg: 'from-[#211B1D] via-[#2C2326] to-[#151416]',
    border: 'border-[#C5A15B]/30',
    accent: 'text-[#E0C58C]',
    text: 'text-[#E8DDC8]',
    subtext: 'text-[#A99F94]',
  },
  parchment: {
    bg: 'from-[#ece4d3] via-[#f5efe2] to-[#dfd4be]',
    border: 'border-[#8D6B2B]/40',
    accent: 'text-[#641D29]',
    text: 'text-[#241B19]',
    subtext: 'text-[#645952]',
  },
};

export default function BookCoverVisual({
  title,
  authorName,
  year,
  genre,
  coverImage,
  tone,
}: BookCoverVisualProps) {
  const [imgError, setImgError] = useState(false);
  const style = TONE_STYLES[tone];

  if (coverImage && !imgError) {
    return (
      <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden border border-[#8D6B2B]/25 dark:border-[#C5A15B]/25 bg-[#151416] shadow-md group-hover:shadow-lg transition-shadow">
        <img
          src={coverImage}
          alt={`${authorName} — ${title}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center brightness-[1.03] group-hover:scale-[1.03] transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/20 to-[#151416]/30" />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/45 to-transparent"
        />
        <div className="absolute inset-x-3 bottom-3 text-[#E8DDC8]">
          <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#E0C58C] truncate">
            {year}
          </div>
          <div className="font-serif text-base font-bold leading-snug mt-0.5 line-clamp-2 drop-shadow-sm">
            {title}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gradient-to-br ${style.bg} p-4 flex flex-col justify-between shadow-md border border-black/15 dark:border-white/10 select-none`}
    >
      {/* Book spine shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-black/10 to-transparent"
      />

      {/* Inner framed cover border */}
      <div
        className={`relative h-full w-full rounded-lg border ${style.border} p-3.5 flex flex-col justify-between`}
      >
        <div>
          <div className={`text-[10px] font-semibold uppercase tracking-widest truncate ${style.accent}`}>
            {authorName}
          </div>
          <div className="mt-2 h-px w-8 bg-current opacity-30" />
        </div>

        <div className="my-auto py-2">
          <h4 className={`font-serif text-lg sm:text-xl font-bold leading-tight text-balance ${style.text}`}>
            {title}
          </h4>
          <div className={`mt-2 text-[11px] leading-snug ${style.subtext}`}>
            {genre}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-current/15">
          <span className={`font-mono text-[11px] font-semibold tabular-nums ${style.accent}`}>
            {year}
          </span>
          <BookOpen className={`w-3.5 h-3.5 opacity-70 ${style.accent}`} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
