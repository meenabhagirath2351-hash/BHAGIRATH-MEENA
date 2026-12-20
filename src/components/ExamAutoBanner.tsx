import { ArrowRight, FileDown } from 'lucide-react';
import { EXAM_AUTO_BANNERS } from '../data/examBanners';
import { ExamId, LanguageMode } from '../types';
import { pickText } from '../utils/i18n';

interface ExamAutoBannerProps {
  selectedExam: ExamId;
  language: LanguageMode;
  totalSets: number;
  pyqCount: number;
  fullTestCount: number;
  onStartPrimary: () => void;
  onOpenPdf: () => void;
}

export function ExamAutoBanner({
  selectedExam,
  language,
  totalSets,
  pyqCount,
  fullTestCount,
  onStartPrimary,
  onOpenPdf,
}: ExamAutoBannerProps) {
  const theme = EXAM_AUTO_BANNERS[selectedExam] ?? EXAM_AUTO_BANNERS.all;

  return (
    <div
      className={`relative my-5 overflow-hidden rounded-xl bg-gradient-to-r ${theme.gradientClass} px-5 py-5 text-white shadow-sm sm:px-7 sm:py-6`}
    >
      <img
        key={selectedExam}
        src={theme.imageUrl}
        alt={pickText(language, theme.titleHi, theme.titleEn)}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/30"
      />

      <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 max-w-3xl">
          <div className={`text-[11px] font-semibold uppercase tracking-wider ${theme.badgeClass}`}>
            {pickText(language, theme.eyebrowHi, theme.eyebrowEn)}
          </div>
          <h3 className="mt-1 text-lg sm:text-xl font-bold leading-snug text-white">
            {pickText(language, theme.titleHi, theme.titleEn)}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/85">
            {pickText(language, theme.subtitleHi, theme.subtitleEn)}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-white/90 tabular-nums">
            <span>
              {totalSets} {pickText(language, 'टेस्ट सेट', 'Test Sets')}
            </span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>
              {pyqCount} {pickText(language, 'PYQ पेपर', 'PYQ Papers')}
            </span>
            {fullTestCount > 0 && (
              <>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>
                  {fullTestCount} {pickText(language, 'फुल मॉक टेस्ट', 'Full Mock Tests')}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onStartPrimary}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${theme.buttonClass}`}
          >
            {fullTestCount > 0
              ? pickText(language, 'फुल टेस्ट शुरू करें', 'Start Full Test')
              : pickText(language, 'अभ्यास शुरू करें', 'Start Practice')}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenPdf}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
          >
            <FileDown className="h-4 w-4" />
            {pickText(language, 'PYQ PDF बुकलेट', 'PYQ PDF Booklet')}
          </button>
        </div>
      </div>
    </div>
  );
}
