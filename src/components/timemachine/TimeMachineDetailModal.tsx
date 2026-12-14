import React, { useEffect } from 'react';
import {
  X,
  ArrowRight,
  BookOpen,
  MapPin,
  Calendar,
  Compass,
  Landmark,
} from 'lucide-react';
import HeritageImage from '../common/HeritageImage';
import { getPhotoCredit } from '../../data/photoCredits';
import {
  TimeEraEvent,
  TimeEraFigure,
  TimeEraLocation,
} from '../../data/timeMachineData';
import { useLanguage } from '../../context/LanguageContext';
import {
  translateEvidenceStatus,
  translateVisualBasis,
} from '../../data/translations/taxonomyTranslations';

export type TimeMachineModalPayload =
  | { kind: 'event'; eraTitle: string; item: TimeEraEvent }
  | { kind: 'figure'; eraTitle: string; item: TimeEraFigure }
  | { kind: 'location'; eraTitle: string; item: TimeEraLocation };

interface TimeMachineDetailModalProps {
  payload: TimeMachineModalPayload | null;
  onClose: () => void;
  onOpenFigureProfile?: (figureId: string) => void;
  onOpenWriterProfile?: (writerId: string) => void;
  onOpenPlace?: (slug: string) => void;
  onFocusMapMarker?: (markerId: string) => void;
}

export default function TimeMachineDetailModal({
  payload,
  onClose,
  onOpenFigureProfile,
  onOpenWriterProfile,
  onOpenPlace,
  onFocusMapMarker,
}: TimeMachineDetailModalProps) {
  const { language, t } = useLanguage();
  const mCopy =
    language === 'RU'
      ? {
          modernLoc: 'Современное расположение:',
          approxPeriod: 'Примерный период',
          confirmedDate: 'Уточнённая дата',
          lifespan: 'Годы жизни:',
          rulePeriod: 'Правление/период:',
          visualBasis: 'Основа изображения:',
          uncertainNote: 'Даты приведены ориентировочно по историческим источникам',
          eraSignificance: 'Историческое значение в эпоху',
          archFindings: 'Археологические находки и свидетельства',
          histSignificance: 'Историческое значение',
          mainContribution: 'Главный вклад',
          consequences: 'Исторические последствия',
          placeInHistory: 'Место в истории',
          relatedEvents: 'Связанные события:',
          histFigures: 'Исторические личности:',
          sourceBasis: 'Источниковая база:',
          photoSource: 'Источник изображения:',
          fullFigurePage: 'Полная страница личности',
          literaryPage: 'Литературная страница',
          openSitePage: 'Открыть страницу объекта',
        }
      : language === 'EN'
        ? {
            modernLoc: 'Modern location:',
            approxPeriod: 'Approximate period',
            confirmedDate: 'Confirmed date',
            lifespan: 'Lifespan:',
            rulePeriod: 'Rule/period:',
            visualBasis: 'Image basis:',
            uncertainNote: 'Dates are approximate according to historical sources',
            eraSignificance: 'Historical Significance in Era',
            archFindings: 'Archaeological Findings & Evidence',
            histSignificance: 'Historical Significance',
            mainContribution: 'Key Contribution',
            consequences: 'Historical Consequences',
            placeInHistory: 'Place in History',
            relatedEvents: 'Related events:',
            histFigures: 'Historical figures:',
            sourceBasis: 'Source basis:',
            photoSource: 'Image source:',
            fullFigurePage: 'Full Figure Profile',
            literaryPage: 'Literary Profile',
            openSitePage: 'Open Monument Page',
          }
        : {
            modernLoc: 'Азыркы жайгашуусу:',
            approxPeriod: 'Болжолдуу мезгил',
            confirmedDate: 'Такталган дата',
            lifespan: 'Өмүр жылдары:',
            rulePeriod: 'Башкаруу/мезгил:',
            visualBasis: 'Сүрөт негизи:',
            uncertainNote: 'Жылдар тарыхый булактар боюнча болжолдуу көрсөтүлгөн',
            eraSignificance: 'Доордогу тарыхый мааниси',
            archFindings: 'Археологиялык табылгалар жана далилдер',
            histSignificance: 'Тарыхый мааниси',
            mainContribution: 'Негизги салымы',
            consequences: 'Тарыхый кесепети',
            placeInHistory: 'Тарыхтагы орду',
            relatedEvents: 'Байланыштуу окуялар:',
            histFigures: 'Тарыхый инсандар:',
            sourceBasis: 'Булак негизи:',
            photoSource: 'Сүрөт булагы:',
            fullFigurePage: 'Инсандын толук баракчасы',
            literaryPage: 'Адабий баракчасы',
            openSitePage: 'Объекттин баракчасын ачуу',
          };

  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [payload, onClose]);

  if (!payload) return null;

  const imageSrc =
    payload.kind === 'figure' ? payload.item.portrait : payload.item.image;
  const imageAlt =
    payload.kind === 'event' ? payload.item.title : payload.item.name;
  const headerMetaLabel =
    payload.kind === 'event'
      ? payload.item.dateLabel
      : payload.kind === 'figure'
      ? payload.item.lifespanOrEra
      : payload.item.region;
  const credit = getPhotoCredit(imageSrc);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={imageAlt}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#151416]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="royal-glass relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto chat-scroll rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Action */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          className="sticky top-3 float-right mr-3 mt-3 z-20 w-10 h-10 rounded-full bg-[#151416]/75 hover:bg-[#641D29] text-[#E8DDC8] border border-[#C5A15B]/45 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Visual Header Image */}
        {imageSrc && (
          <div className="relative h-56 sm:h-72 w-full bg-[#151416] overflow-hidden">
            <HeritageImage
              src={imageSrc}
              alt={imageAlt}
              loading="eager"
              icon={payload.kind === 'figure' ? 'person' : 'place'}
              className={`w-full h-full object-cover ${
                payload.kind === 'figure' && payload.item.portraitClassName
                  ? payload.item.portraitClassName
                  : payload.kind === 'figure'
                  ? 'object-[50%_20%]'
                  : 'object-center'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151416] via-[#151416]/35 to-transparent" />
            <div className="absolute bottom-4 left-5 right-14">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E0C58C] font-medium mb-1">
                <span>{payload.eraTitle}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{headerMetaLabel}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#E8DDC8] leading-snug text-balance">
                {imageAlt}
              </h3>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-5">
          {!imageSrc && (
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#641D29] dark:text-[#E0C58C] font-semibold mb-1.5">
                <span>{payload.eraTitle}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{headerMetaLabel}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#241B19] dark:text-[#E8DDC8] leading-snug">
                {imageAlt}
              </h3>
            </div>
          )}

          {/* Unboxed Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pb-4 border-b border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 text-xs text-[#645952] dark:text-[#A99F94]">
            {payload.kind === 'location' ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#641D29] dark:text-[#E0C58C]" />
                  <span className="font-medium text-[#241B19] dark:text-[#E8DDC8]">
                    {payload.item.region}
                  </span>
                </span>
                {payload.item.modernName && (
                  <>
                    <span
                      aria-hidden="true"
                      className="text-[#8D6B2B]/40 dark:text-[#C5A15B]/30"
                    >
                      ·
                    </span>
                    <span className="text-[#241B19] dark:text-[#E8DDC8]">
                      {mCopy.modernLoc} {payload.item.modernName}
                    </span>
                  </>
                )}
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#641D29] dark:text-[#E0C58C]" />
                  <span className="tabular-nums font-medium text-[#241B19] dark:text-[#E8DDC8]">
                    {payload.kind === 'event'
                      ? payload.item.dateLabel
                      : payload.item.lifespanOrEra}
                  </span>
                </span>

                {payload.kind === 'event' &&
                  payload.item.isDateApproximate !== undefined && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-[#8D6B2B]/40 dark:text-[#C5A15B]/30"
                      >
                        ·
                      </span>
                      <span className="font-medium text-[#8D6B2B] dark:text-[#E0C58C]">
                        {payload.item.isDateApproximate
                          ? mCopy.approxPeriod
                          : mCopy.confirmedDate}
                      </span>
                    </>
                  )}

                {payload.kind === 'figure' && payload.item.birthDeathLabel && (
                  <>
                    <span
                      aria-hidden="true"
                      className="text-[#8D6B2B]/40 dark:text-[#C5A15B]/30"
                    >
                      ·
                    </span>
                    <span className="text-[#241B19] dark:text-[#E8DDC8]">
                      {mCopy.lifespan} {payload.item.birthDeathLabel}
                    </span>
                  </>
                )}

                {payload.kind === 'figure' && payload.item.leadershipPeriod && (
                  <>
                    <span
                      aria-hidden="true"
                      className="text-[#8D6B2B]/40 dark:text-[#C5A15B]/30"
                    >
                      ·
                    </span>
                    <span className="text-[#241B19] dark:text-[#E8DDC8]">
                      {mCopy.rulePeriod} {payload.item.leadershipPeriod}
                    </span>
                  </>
                )}

                {payload.kind === 'event' && payload.item.location && (
                  <>
                    <span
                      aria-hidden="true"
                      className="text-[#8D6B2B]/40 dark:text-[#C5A15B]/30"
                    >
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#641D29] dark:text-[#E0C58C]" />
                      <span>{payload.item.location}</span>
                    </span>
                  </>
                )}

                {payload.kind === 'figure' && (
                  <>
                    <span
                      aria-hidden="true"
                      className="text-[#8D6B2B]/40 dark:text-[#C5A15B]/30"
                    >
                      ·
                    </span>
                    <span className="font-medium text-[#241B19] dark:text-[#E8DDC8]">
                      {payload.item.role}
                    </span>
                  </>
                )}
              </>
            )}
          </div>

          {payload.kind === 'figure' && (
            <div className="text-xs text-[#645952] dark:text-[#A99F94] flex flex-wrap items-center gap-x-2 gap-y-1">
              {payload.item.evidenceStatus && (
                <>
                  <span className="font-semibold text-[#641D29] dark:text-[#E0C58C]">
                    {translateEvidenceStatus(payload.item.evidenceStatus, language)}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="font-semibold text-[#8D6B2B] dark:text-[#E0C58C]">
                {mCopy.visualBasis}
              </span>
              <span>{translateVisualBasis(payload.item.visualBasis, language)}</span>
              {payload.item.isDateUncertain && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8D6B2B] dark:text-[#E0C58C] font-medium">
                    {mCopy.uncertainNote}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Primary Narrative */}
          {payload.kind === 'location' ? (
            <div className="space-y-3 text-sm sm:text-[15px] text-[#645952] dark:text-[#E8DDC8]/90 leading-relaxed">
              <p className="font-medium text-[#241B19] dark:text-[#E8DDC8]">
                {payload.item.description}
              </p>
            </div>
          ) : (
            <div className="space-y-3 text-sm sm:text-[15px] text-[#645952] dark:text-[#E8DDC8]/90 leading-relaxed">
              <p className="font-medium text-[#241B19] dark:text-[#E8DDC8]">
                {payload.item.summary}
              </p>
              {(payload.kind === 'event'
                ? payload.item.details
                : payload.item.biographyNote
              ).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}

          {/* Historical Significance / Key Achievement / Archaeological Findings */}
          {(payload.kind !== 'location' ||
            payload.item.periodSignificance ||
            (payload.item.archaeologicalFindings &&
              payload.item.archaeologicalFindings.length > 0)) && (
            <div className="rounded-xl border border-[#8D6B2B]/25 dark:border-[#C5A15B]/20 bg-[#EFE7D8]/70 dark:bg-[#151416]/70 p-4 space-y-2.5">
              {payload.kind === 'location' ? (
                <>
                  {payload.item.periodSignificance && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C] mb-1">
                        {mCopy.eraSignificance}
                      </p>
                      <p className="text-sm text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
                        {payload.item.periodSignificance}
                      </p>
                    </div>
                  )}
                  {payload.item.archaeologicalFindings &&
                    payload.item.archaeologicalFindings.length > 0 && (
                      <div
                        className={
                          payload.item.periodSignificance
                            ? 'pt-2 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15'
                            : ''
                        }
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#641D29] dark:text-[#E0C58C] mb-1.5">
                          {mCopy.archFindings}
                        </p>
                        <ul className="space-y-1.5 text-sm text-[#241B19] dark:text-[#E8DDC8]">
                          {payload.item.archaeologicalFindings.map(
                            (finding, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="font-mono text-xs font-bold text-[#8D6B2B] dark:text-[#C5A15B] mt-0.5 tabular-nums">
                                  {String(idx + 1).padStart(2, '0')}.
                                </span>
                                <span className="leading-relaxed">
                                  {finding}
                                </span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                </>
              ) : (
                <>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8D6B2B] dark:text-[#E0C58C] mb-1">
                      {payload.kind === 'event'
                        ? mCopy.histSignificance
                        : mCopy.mainContribution}
                    </p>
                    <p className="text-sm text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
                      {payload.kind === 'event'
                        ? payload.item.significance
                        : payload.item.achievement}
                    </p>
                  </div>

                  {payload.kind === 'event' && payload.item.consequences && (
                    <div className="pt-2 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#641D29] dark:text-[#E0C58C] mb-1">
                        {mCopy.consequences}
                      </p>
                      <p className="text-sm text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
                        {payload.item.consequences}
                      </p>
                    </div>
                  )}

                  {payload.kind === 'figure' && payload.item.significance && (
                    <div className="pt-2 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#641D29] dark:text-[#E0C58C] mb-1">
                        {mCopy.placeInHistory}
                      </p>
                      <p className="text-sm text-[#241B19] dark:text-[#E8DDC8] leading-relaxed">
                        {payload.item.significance}
                      </p>
                    </div>
                  )}

                  {payload.kind === 'figure' &&
                    payload.item.relatedEvents &&
                    payload.item.relatedEvents.length > 0 && (
                      <div className="pt-2 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 text-xs text-[#645952] dark:text-[#A99F94]">
                        <span className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
                          {mCopy.relatedEvents}{' '}
                        </span>
                        <span>{payload.item.relatedEvents.join(' · ')}</span>
                      </div>
                    )}

                  {payload.kind === 'event' &&
                    payload.item.relatedFigures &&
                    payload.item.relatedFigures.length > 0 && (
                      <div className="pt-2 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/15 text-xs text-[#645952] dark:text-[#A99F94]">
                        <span className="font-semibold text-[#241B19] dark:text-[#E8DDC8]">
                          {mCopy.histFigures}{' '}
                        </span>
                        <span>{payload.item.relatedFigures.join(' · ')}</span>
                      </div>
                    )}
                </>
              )}
            </div>
          )}

          {/* Scholarly Source & Archival Credit */}
          {(payload.kind !== 'location' ||
            payload.item.sourceNote ||
            credit) && (
            <div className="pt-2 border-t border-[#8D6B2B]/20 dark:border-[#C5A15B]/18 space-y-1.5 text-xs text-[#645952] dark:text-[#A99F94]">
              {(payload.kind !== 'location' || payload.item.sourceNote) && (
                <div className="flex items-start gap-2">
                  <BookOpen className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#641D29] dark:text-[#E0C58C]" />
                  <span>
                    <strong className="text-[#241B19] dark:text-[#E8DDC8]">
                      {mCopy.sourceBasis}
                    </strong>{' '}
                    {payload.item.sourceNote}
                  </span>
                </div>
              )}
              {credit && (
                <p className="pl-5 text-[11px] text-[#645952] dark:text-[#A99F94]">
                  {mCopy.photoSource} {credit.sourceName} · {credit.author} (
                  {credit.license})
                </p>
              )}
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {payload.kind === 'figure' &&
                payload.item.linkedFigureId &&
                onOpenFigureProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      const id = payload.item.linkedFigureId!;
                      onClose();
                      onOpenFigureProfile(id);
                    }}
                    className="royal-glass-btn-gold min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  >
                    <span>{mCopy.fullFigurePage}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

              {payload.kind === 'figure' &&
                payload.item.linkedWriterId &&
                onOpenWriterProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      const id = payload.item.linkedWriterId!;
                      onClose();
                      onOpenWriterProfile(id);
                    }}
                    className="royal-glass-btn min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  >
                    <span>{mCopy.literaryPage}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

              {payload.kind === 'location' &&
                payload.item.linkedPlaceSlug &&
                onOpenPlace && (
                  <button
                    type="button"
                    onClick={() => {
                      const slug = payload.item.linkedPlaceSlug!;
                      onClose();
                      onOpenPlace(slug);
                    }}
                    className="royal-glass-btn min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  >
                    <Landmark className="w-4 h-4" />
                    <span>{mCopy.openSitePage}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

              {payload.item.mapMarkerId && onFocusMapMarker && (
                <button
                  type="button"
                  onClick={() => {
                    const id = payload.item.mapMarkerId!;
                    onClose();
                    onFocusMapMarker(id);
                  }}
                  className="royal-glass-btn-gold min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                >
                  <Compass className="w-4 h-4" />
                  <span>
                    {payload.kind === 'figure' && payload.item.mapLocationLabel
                      ? `${t.common.openMap}: ${payload.item.mapLocationLabel}`
                      : t.common.openMap}
                  </span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="royal-glass-btn min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
