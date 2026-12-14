import React, { useState, useEffect } from 'react';
import {
  X,
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import { Language } from '../data/homepageData';
import { HISTORY_CHALLENGE_QUESTIONS } from '../data/historyChallengeData';
import { ShyrdakCorner, OymokDivider } from './KyrgyzOrnament';

interface HistoryChallengeModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onNavigateHash: (hash: string) => void;
}

const CHALLENGE_UI: Record<
  Language,
  {
    title: string;
    subtitle: string;
    questionLabel: string;
    scoreLabel: string;
    next: string;
    finish: string;
    restart: string;
    close: string;
    resultTitle: string;
    resultHigh: string;
    resultMid: string;
    resultLow: string;
  }
> = {
  KG: {
    title: 'Тарыхый сыноо',
    subtitle: 'Кыргызстандын тарыхый доорлору жана мурасы боюнча билимиңизди текшериңиз',
    questionLabel: 'Суроо',
    scoreLabel: 'Упай',
    next: 'Кийинки суроо',
    finish: 'Жыйынтыкты көрүү',
    restart: 'Кайра баштоо',
    close: 'Жабуу',
    resultTitle: 'Тарыхый сыноонун жыйынтыгы',
    resultHigh: 'Мыкты жыйынтык! Сиз Кыргызстандын тарыхын терең билесиз.',
    resultMid: 'Жакшы натыйжа! Убакыт машинасы бөлүмүнөн дагы көп маалымат алыңыз.',
    resultLow: 'Башталышы жакшы! Музей бөлүмдөрүн изилдеп, билимиңизди кеңейтиңиз.',
  },
  RU: {
    title: 'Исторический вызов',
    subtitle: 'Проверьте свои знания о великих эпохах, батырах и памятниках Кыргызстана',
    questionLabel: 'Вопрос',
    scoreLabel: 'Счёт',
    next: 'Следующий вопрос',
    finish: 'Показать результат',
    restart: 'Пройти заново',
    close: 'Закрыть',
    resultTitle: 'Итоги исторического вызова',
    resultHigh: 'Превосходно! Вы блестяще знаете историю и наследие Кыргызстана.',
    resultMid: 'Хороший результат! Откройте Машину времени для новых открытий.',
    resultLow: 'Отличное начало! Изучите экспозиции музея и попробуйте снова.',
  },
  EN: {
    title: 'History Challenge',
    subtitle: 'Test your knowledge of Kyrgyz eras, heroes, writers, and iconic landmarks',
    questionLabel: 'Question',
    scoreLabel: 'Score',
    next: 'Next Question',
    finish: 'View Final Score',
    restart: 'Play Again',
    close: 'Close',
    resultTitle: 'History Challenge Results',
    resultHigh: 'Outstanding! You possess deep knowledge of Kyrgyz history and heritage.',
    resultMid: 'Solid score! Explore the Time Machine to uncover even more details.',
    resultLow: 'Great start! Browse the museum halls and try the challenge again.',
  },
};

export default function HistoryChallengeModal({
  open,
  language,
  onClose,
  onNavigateHash,
}: HistoryChallengeModalProps) {
  const ui = CHALLENGE_UI[language];
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const total = HISTORY_CHALLENGE_QUESTIONS.length;
  const current = HISTORY_CHALLENGE_QUESTIONS[index];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === current.correctIndex;

  const handleSelectOption = (optIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optIndex);
    if (optIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      setCompleted(true);
    } else {
      setIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  const progressPct = Math.round((((completed ? total : index + (isAnswered ? 1 : 0)) / total) * 100));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ui.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto chat-scroll rounded-2xl border border-[#C5A15B]/35 bg-[#151416] text-[#E8DDC8] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        <ShyrdakCorner className="pointer-events-none absolute top-0 left-0 w-10 h-10 opacity-45" />

        {/* Header */}
        <div className="px-5 py-4 border-b border-[#C5A15B]/20 bg-[#211B1D]/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#641D29]/60 border border-[#C5A15B]/45 flex items-center justify-center text-[#E0C58C] shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#E8DDC8] truncate">
                {ui.title}
              </h2>
              <p className="text-xs text-[#A99F94] truncate">{ui.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={ui.close}
            className="w-9 h-9 rounded-xl bg-[#211B1D] border border-[#C5A15B]/30 hover:bg-[#641D29] text-[#E8DDC8] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-5 pt-4">
          <div className="flex items-center justify-between text-xs font-mono text-[#E0C58C] tabular-nums mb-1.5">
            <span>
              {ui.questionLabel}: {completed ? total : index + 1} / {total}
            </span>
            <span>
              {ui.scoreLabel}: {score} / {total}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#211B1D] overflow-hidden border border-[#C5A15B]/15">
            <div
              className="h-full bg-gradient-to-r from-[#641D29] via-[#C5A15B] to-[#E0C58C] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          {!completed ? (
            <div className="space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C5A15B]">
                {current.eraLabel[language]}
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#E8DDC8] leading-snug">
                {current.question[language]}
              </h3>

              <div className="space-y-2.5 pt-1">
                {current.options[language].map((opt, optIdx) => {
                  const chosen = selectedOption === optIdx;
                  const rightOption = optIdx === current.correctIndex;
                  let styleClass =
                    'bg-[#211B1D]/85 border-[#C5A15B]/25 text-[#E8DDC8] hover:border-[#E0C58C]/60 hover:bg-[#3D141B]/45';
                  if (isAnswered) {
                    if (rightOption) {
                      styleClass =
                        'bg-emerald-950/60 border-emerald-400/70 text-emerald-100';
                    } else if (chosen) {
                      styleClass =
                        'bg-[#641D29]/75 border-rose-400/70 text-rose-100';
                    } else {
                      styleClass =
                        'bg-[#211B1D]/45 border-[#C5A15B]/10 text-[#A99F94] opacity-70';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full px-4 py-3 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-3 transition-all cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="w-6 h-6 rounded-lg bg-[#151416]/80 border border-[#C5A15B]/30 text-xs font-mono text-[#E0C58C] flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-snug">{opt}</span>
                      </span>
                      {isAnswered && rightOption && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && chosen && !rightOption && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-4 p-4 rounded-xl border border-[#C5A15B]/30 bg-[#211B1D]/90 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <p
                      className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                        isCorrect ? 'text-emerald-300' : 'text-[#E0C58C]'
                      }`}
                    >
                      {current.eraLabel[language]}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-[#E8DDC8]/90 leading-relaxed">
                    {current.explanation[language]}
                  </p>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigateHash(current.learnMoreHash);
                      }}
                      className="royal-glass-btn px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{current.learnMoreLabel[language]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#E0C58C]" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="royal-glass-btn-gold px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{index + 1 >= total ? ui.finish : ui.next}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-[#641D29]/65 border border-[#E0C58C]/50 text-[#E0C58C] flex items-center justify-center shadow-lg">
                <Trophy className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-[#E8DDC8]">
                  {ui.resultTitle}
                </h3>
                <div className="mt-2 font-mono text-3xl font-bold text-[#E0C58C] tabular-nums">
                  {score} / {total}
                </div>
                <p className="mt-2 text-sm text-[#A99F94] max-w-md mx-auto leading-relaxed">
                  {score >= 6 ? ui.resultHigh : score >= 4 ? ui.resultMid : ui.resultLow}
                </p>
              </div>

              <OymokDivider className="py-2" />

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="royal-glass-btn-gold px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{ui.restart}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateHash('#/time-machine');
                  }}
                  className="royal-glass-btn px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#E0C58C]" />
                  <span>
                    {language === 'RU'
                      ? 'Машина времени'
                      : language === 'EN'
                        ? 'Time Machine'
                        : 'Убакыт машинасы'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
