import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { EXAM_AUTO_BANNERS } from '../data/examBanners';
import { EXAM_PROFILES } from '../data/exams';
import { ExamId, LanguageMode, Quiz } from '../types';
import { pickText } from '../utils/i18n';

interface HeroExamCarouselProps {
  allQuizzes: Quiz[];
  language: LanguageMode;
  selectedExam: ExamId;
  onOpenExam: (examId: Exclude<ExamId, 'all'>) => void;
}

const SLIDE_ORDER: Exclude<ExamId, 'all'>[] = [
  'railway',
  'bank',
  'ssc',
  'rajasthan',
  'stet',
  'up-police',
  'bihar-ssc',
  'ctet',
  'board',
];

const SLIDE_SHORT_LABELS: Record<Exclude<ExamId, 'all'>, { hi: string; en: string }> = {
  railway: { hi: 'Railway', en: 'Railway' },
  bank: { hi: 'Bank', en: 'Bank' },
  ssc: { hi: 'SSC', en: 'SSC' },
  rajasthan: { hi: 'Rajasthan', en: 'Rajasthan' },
  stet: { hi: 'STET', en: 'STET' },
  'up-police': { hi: 'UP Police', en: 'UP Police' },
  'bihar-ssc': { hi: 'Bihar SSC', en: 'Bihar SSC' },
  ctet: { hi: 'CTET', en: 'CTET' },
  board: { hi: 'Class 10/12', en: 'Class 10/12' },
};

export function HeroExamCarousel({
  allQuizzes,
  language,
  selectedExam,
  onOpenExam,
}: HeroExamCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Sync immediately when the user picks a specific exam below
  useEffect(() => {
    if (selectedExam === 'all') return;
    const idx = SLIDE_ORDER.indexOf(selectedExam);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  }, [selectedExam]);

  // Auto-rotate every 4 seconds when viewing all exams and not hovered
  useEffect(() => {
    if (paused || selectedExam !== 'all') return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDE_ORDER.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused, selectedExam]);

  const currentExamId = SLIDE_ORDER[activeIndex] ?? 'railway';
  const theme = EXAM_AUTO_BANNERS[currentExamId];
  const profile = EXAM_PROFILES.find((p) => p.id === currentExamId);

  const examQuizzes = allQuizzes.filter((qz) => qz.exams?.includes(currentExamId));
  const pyqCount = examQuizzes.filter((qz) => qz.isPYQ).length;
  const fullCount = examQuizzes.filter((qz) => qz.isFullTest).length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDE_ORDER.length) % SLIDE_ORDER.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDE_ORDER.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative flex h-full min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br ${theme.gradientClass} p-6 text-white shadow-sm`}
      role="region"
      aria-roledescription="carousel"
      aria-label={pickText(
        language,
        'परीक्षा बैनर स्लाइडर',
        'Featured exam banners',
      )}
    >
      {/* Real exam background image */}
      <img
        key={currentExamId}
        src={theme.imageUrl}
        alt={pickText(language, theme.titleHi, theme.titleEn)}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/60 to-slate-950/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent"
      />

      {/* Top eyebrow + counter */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className={`text-[11px] font-semibold uppercase tracking-wider drop-shadow-sm ${theme.badgeClass}`}>
          {pickText(language, theme.eyebrowHi, theme.eyebrowEn)}
        </span>
        <span className="font-mono text-[11px] text-white/85 tabular-nums shrink-0 drop-shadow-sm">
          {activeIndex + 1} / {SLIDE_ORDER.length}
        </span>
      </div>

      {/* Main banner content */}
      <div className="relative z-10 my-5">
        <h2 className="text-xl sm:text-2xl font-bold leading-snug text-white">
          {pickText(language, theme.titleHi, theme.titleEn)}
        </h2>
        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/85">
          {pickText(language, theme.subtitleHi, theme.subtitleEn)}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-white/95 tabular-nums">
          <span>
            {examQuizzes.length} {pickText(language, 'टेस्ट सेट', 'Sets')}
          </span>
          <span aria-hidden="true" className="text-white/35">·</span>
          <span>
            {pyqCount} {pickText(language, 'PYQ पेपर', 'PYQs')}
          </span>
          {fullCount > 0 && (
            <>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span>
                {fullCount} {pickText(language, 'फुल टेस्ट', 'Full Tests')}
              </span>
            </>
          )}
          {profile && (
            <>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className={theme.badgeClass}>{profile.patternSummary}</span>
            </>
          )}
        </div>
      </div>

      {/* CTA + Carousel controls */}
      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenExam(currentExamId)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${theme.buttonClass}`}
          >
            {pickText(
              language,
              `${SLIDE_SHORT_LABELS[currentExamId].hi} पेपर खोलें`,
              `Open ${SLIDE_SHORT_LABELS[currentExamId].en} Papers`,
            )}
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label={pickText(language, 'पिछला बैनर', 'Previous banner')}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={pickText(language, 'अगला बैनर', 'Next banner')}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clickable progress indicators */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Exam slides">
          {SLIDE_ORDER.map((examId, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={examId}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={SLIDE_SHORT_LABELS[examId].en}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  isCurrent ? 'flex-1 bg-white' : 'w-3 bg-white/30 hover:bg-white/55'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
