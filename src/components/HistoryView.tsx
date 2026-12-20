import { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { LanguageMode, QuizAttempt } from '../types';
import { formatCategory, getQuizEn, pickText } from '../utils/i18n';
import { formatDateHi, formatTimeMMSS } from '../utils/storage';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HistoryViewProps {
  attempts: QuizAttempt[];
  language: LanguageMode;
  onLanguageChange: (lang: LanguageMode) => void;
  onInspectAttempt: (attempt: QuizAttempt) => void;
  onClearHistory: () => void;
  onGoHome: () => void;
}

export function HistoryView({
  attempts,
  language,
  onLanguageChange,
  onInspectAttempt,
  onClearHistory,
  onGoHome,
}: HistoryViewProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const totalAttempts = attempts.length;
  const avgAccuracy =
    totalAttempts > 0
      ? Math.round(
          attempts.reduce((sum, item) => sum + item.accuracy, 0) / totalAttempts,
        )
      : 0;
  const bestPercent =
    totalAttempts > 0
      ? Math.max(
          ...attempts.map((a) =>
            a.maxScore > 0 ? Math.max(0, Math.round((a.score / a.maxScore) * 100)) : 0,
          ),
        )
      : 0;
  const totalSolved = attempts.reduce(
    (sum, item) => sum + item.correct + item.wrong,
    0,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {pickText(language, 'आपका टेस्ट इतिहास', 'Your Test History')}
          </h1>
          <p className="mt-2 text-base text-slate-600">
            {pickText(
              language,
              'आपके सभी पिछले प्रयास इसी ब्राउज़र में सुरक्षित रहते हैं ताकि आप रोज़ की प्रगति देख सकें।',
              'All past attempts are saved in this browser so you can track daily progress.',
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <LanguageSwitcher language={language} onChange={onLanguageChange} compact />

          {attempts.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50"
            >
              <Trash2 className="h-4 w-4" />
              {pickText(language, 'इतिहास साफ़ करें', 'Clear History')}
            </button>
          )}

          {confirmClear && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-700">
                {pickText(language, 'पक्का हटाएं?', 'Delete all?')}
              </span>
              <button
                type="button"
                onClick={() => {
                  onClearHistory();
                  setConfirmClear(false);
                }}
                className="cursor-pointer rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-800"
              >
                {pickText(language, 'हाँ, हटाएं', 'Yes, clear')}
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {pickText(language, 'रद्द करें', 'Cancel')}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Summary metrics */}
      <div className="mt-8 grid grid-cols-2 gap-6 rounded-xl border border-slate-200 bg-white p-6 sm:grid-cols-4">
        <div>
          <div className="text-xs font-medium text-slate-500">
            {pickText(language, 'कुल दिए गए टेस्ट', 'Tests Taken')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {totalAttempts}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">
            {pickText(language, 'औसत सटीकता', 'Avg Accuracy')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {avgAccuracy}%
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">
            {pickText(language, 'सर्वश्रेष्ठ स्कोर', 'Best Score')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {bestPercent}%
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">
            {pickText(language, 'हल किए गए प्रश्न', 'Questions Solved')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {totalSolved}
          </div>
        </div>
      </div>

      {attempts.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <h2 className="text-lg font-semibold text-slate-900">
            {pickText(
              language,
              'अभी तक कोई टेस्ट नहीं दिया गया है',
              'No tests attempted yet',
            )}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            {pickText(
              language,
              'पहला मॉक टेस्ट शुरू करें और अपना स्कोरकार्ड व व्याख्या यहाँ सुरक्षित रखें।',
              'Take your first mock test to save scorecards and explanations here.',
            )}
          </p>
          <button
            type="button"
            onClick={onGoHome}
            className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
          >
            {pickText(language, 'मॉक टेस्ट देखें', 'Browse Mock Tests')}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-600">
                <th className="px-5 py-3.5">
                  {pickText(language, 'टेस्ट का नाम', 'Test Name')}
                </th>
                <th className="px-4 py-3.5">
                  {pickText(language, 'तारीख', 'Date')}
                </th>
                <th className="px-4 py-3.5 text-right">
                  {pickText(language, 'अंक', 'Score')}
                </th>
                <th className="px-4 py-3.5 text-right">
                  {pickText(language, 'सटीकता', 'Accuracy')}
                </th>
                <th className="px-4 py-3.5 text-right">
                  {pickText(language, 'समय', 'Time')}
                </th>
                <th className="px-5 py-3.5 text-right">
                  {pickText(language, 'विवरण', 'Action')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attempts.map((att) => {
                const displayTitle =
                  language === 'en'
                    ? getQuizEn(att.quizId)?.title || att.quizTitle
                    : att.quizTitle;
                return (
                  <tr key={att.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-slate-900">
                        {displayTitle}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {formatCategory(language, att.category)} ·{' '}
                        {pickText(
                          language,
                          `सही ${att.correct}, गलत ${att.wrong}, छोड़े ${att.skipped}`,
                          `${att.correct} right, ${att.wrong} wrong, ${att.skipped} skipped`,
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600 whitespace-nowrap">
                      {formatDateHi(att.dateISO)}
                    </td>
                    <td className="px-4 py-4 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {att.score} / {att.maxScore}
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-slate-800 tabular-nums whitespace-nowrap">
                      {att.accuracy}%
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-slate-600 tabular-nums whitespace-nowrap">
                      {formatTimeMMSS(att.timeTakenSeconds)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onInspectAttempt(att)}
                        className="cursor-pointer text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap"
                      >
                        {pickText(language, 'व्याख्या देखें', 'Review')}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
