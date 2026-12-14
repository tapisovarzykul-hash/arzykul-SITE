import React, { useEffect, useState } from 'react';
import { ImageOff, Users, Landmark, Feather } from 'lucide-react';

export const MISSING_PHOTO_TEXT = 'Сүрөт азырынча жеткиликтүү эмес';

interface HeritageImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  placeholderClassName?: string;
  compact?: boolean;
  icon?: 'photo' | 'person' | 'place' | 'book';
  placeholderText?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export default function HeritageImage({
  src,
  alt,
  className = 'w-full h-full object-cover object-center',
  placeholderClassName = '',
  compact = false,
  icon = 'photo',
  placeholderText = MISSING_PHOTO_TEXT,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}: HeritageImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const cleanSrc = typeof src === 'string' ? src.trim() : '';
  const canRender = Boolean(cleanSrc) && !hasError;

  if (canRender) {
    return (
      <img
        src={cleanSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }

  const IconComponent =
    icon === 'person'
      ? Users
      : icon === 'place'
      ? Landmark
      : icon === 'book'
      ? Feather
      : ImageOff;

  if (compact) {
    return (
      <div
        title={placeholderText}
        aria-label={placeholderText}
        className={`w-full h-full bg-gradient-to-br from-[#3D141B] via-[#211B1D] to-[#151416] flex items-center justify-center text-[#E0C58C]/75 ${placeholderClassName}`}
      >
        <IconComponent className="w-4 h-4" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — ${placeholderText}`}
      className={`w-full h-full bg-gradient-to-br from-[#3D141B]/75 via-[#211B1D] to-[#151416] flex flex-col items-center justify-center gap-2 px-4 text-center select-none ${placeholderClassName}`}
    >
      <div className="w-10 h-10 rounded-xl bg-[#641D29]/45 border border-[#C5A15B]/35 flex items-center justify-center text-[#E0C58C]">
        <IconComponent className="w-5 h-5" aria-hidden="true" />
      </div>
      <span className="text-[11px] sm:text-xs font-medium text-[#E8DDC8]/80 leading-snug max-w-[200px]">
        {placeholderText}
      </span>
    </div>
  );
}
