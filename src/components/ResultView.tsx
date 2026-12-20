import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LanguageMode, OwnerSettings, QuizAttempt } from '../types';
import {
  formatCategory,
  formatSiteName,
  getQuestionEn,
  getQuizEn,
  pickText,
} from '../utils/i18n';
import { formatTimeMMSS } from '../utils/storage';
import { AdSlot } from './AdSlot';
import { LanguageSwitcher } from './LanguageSwitcher';

interface ResultViewProps {
  attempt: QuizAttempt;
  settings: OwnerSettings;
  language: LanguageMode;
  onLanguageChange: (lang: LanguageMode) => void;
  onRetake: () => void;
  onBackHome: () => void;
  onOpenSettings: () => void;
  siteName: string;
}

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'skipped';
const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export function ResultView({
  attempt,
  settings,
  language,
  onLanguageChange,
  onRetake,
  onBackHome,
  onOpenSettings,
  siteName,
}: ResultViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [copied, setCopied] = useState(false);

  const percentScore =
    attempt.maxScore > 0
      ? Math.max(0, Math.round((attempt.score / attempt.maxScore) * 100))
      : 0;

  const verdictHi =
    percentScore >= 80
      ? 'उत्कृष्ट प्रदर्शन'
      : percentScore >= 60
      ? 'अच्छा प्रयास'
      : percentScore >= 40
      ? 'और अभ्यास की ज़रूरत है'
      : 'मूल बातों का रिवीजन करें';
  const verdictEn =
    percentScore >= 80
      ? 'Excellent performance'
      : percentScore >= 60
      ? 'Good effort'
      : percentScore >= 40
      ? 'Needs more practice'
      : 'Revise core concepts';

  const correctPct = Math.round((attempt.correct / attempt.totalQuestions) * 100);
  const wrongPct = Math.round((attempt.wrong / attempt.totalQuestions) * 100);
  const skippedPct = Math.max(0, 100 - correctPct - wrongPct);

  const filteredQuestions = attempt.questionsSnapshot.filter((q) => {
    const selected = attempt.answers[q.id];
    if (filter === 'wrong') return selected !== undefined && selected !== q.correctIndex;
    if (filter === 'correct') return selected === q.correctIndex;
    if (filter === 'skipped') return selected === undefined;
    return true;
  });

  const displayTitle =
    language === 'en'
      ? getQuizEn(attempt.quizId)?.title || attempt.quizTitle
      : attempt.quizTitle;

  const penaltyValue = Number(attempt.negativeMarking.toFixed(2));

  const handleCopySummary = async () => {
    const text =
      language === 'en'
        ? `${formatSiteName(language, siteName)} Mock Test Scorecard\nTest: ${displayTitle}\nScore: ${attempt.score} / ${attempt.maxScore}\nCorrect: ${attempt.correct} | Wrong: ${attempt.wrong} | Skipped: ${attempt.skipped}\nAccuracy: ${attempt.accuracy}%\nTime: ${formatTimeMMSS(attempt.timeTakenSeconds)}`
        : `${siteName} मॉक टेस्ट स्कोरकार्ड\nविषय: ${attempt.quizTitle}\nअंक: ${attempt.score} / ${attempt.maxScore}\nसही: ${attempt.correct} | गलत: ${attempt.wrong} | छोड़े: ${attempt.skipped}\nसटीकता: ${attempt.accuracy}%\nसमय: ${formatTimeMMSS(attempt.timeTakenSeconds)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          {pickText(language, 'सभी मॉक टेस्ट देखें', 'Back to all mock tests')}
        </button>

        <LanguageSwitcher language={language} onChange={onLanguageChange} compact />
      </div>

      {/* Summary scorecard */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              {formatCategory(language, attempt.category)} ·{' '}
              {pickText(language, verdictHi, verdictEn)}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              {displayTitle}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {pickText(language, 'नेगेटिव मार्किंग: ', 'Negative marking: ')}
              {attempt.negativeMarking > 0
                ? pickText(
                    language,
                    `−${penaltyValue} प्रति गलत उत्तर`,
                    `−${penaltyValue} per wrong answer`,
                  )
                : pickText(language, 'बंद', 'Off')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" />
                  {pickText(language, 'कॉपी हो गया', 'Copied')}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {pickText(language, 'स्कोर कॉपी करें', 'Copy Score')}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              {pickText(language, 'दोबारा टेस्ट दें', 'Retake Test')}
            </button>
          </div>
        </div>

        {/* 4-column tabular KPI row */}
        <div className="mt-7 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-4">
          <div>
            <div className="text-xs font-medium text-slate-500">
              {pickText(language, 'कुल प्राप्त अंक', 'Total Score')}
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {attempt.score}
              <span className="text-base font-normal text-slate-400">
                {' '}
                / {attempt.maxScore}
              </span>
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">
              {pickText(language, 'सटीकता (Accuracy)', 'Accuracy')}
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {attempt.accuracy}%
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">
              {pickText(language, 'लगा समय', 'Time Taken')}
            </div>
            <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {formatTimeMMSS(attempt.timeTakenSeconds)}
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">
              {pickText(language, 'सही / गलत / छोड़े', 'Correct / Wrong / Skipped')}
            </div>
            <div className="mt-1 font-mono text-xl sm:text-2xl font-bold tabular-nums">
              <span className="text-emerald-700">{attempt.correct}</span>
              <span className="text-slate-300"> / </span>
              <span className="text-rose-700">{attempt.wrong}</span>
              <span className="text-slate-300"> / </span>
              <span className="text-slate-500">{attempt.skipped}</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
            {correctPct > 0 && (
              <div
                className="h-full bg-emerald-600"
                style={{ width: `${correctPct}%` }}
              />
            )}
            {wrongPct > 0 && (
              <div
                className="h-full bg-rose-600"
                style={{ width: `${wrongPct}%` }}
              />
            )}
            {skippedPct > 0 && (
              <div
                className="h-full bg-slate-300"
                style={{ width: `${skippedPct}%` }}
              />
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-5 text-xs text-slate-600">
            <span>
              {pickText(language, 'सही', 'Correct')}: {attempt.correct} ({correctPct}%)
            </span>
            <span>
              {pickText(language, 'गलत', 'Wrong')}: {attempt.wrong} ({wrongPct}%)
            </span>
            <span>
              {pickText(language, 'छोड़े गए', 'Skipped')}: {attempt.skipped} ({skippedPct}%)
            </span>
          </div>
        </div>
      </section>

      <AdSlot
        settings={settings}
        language={language}
        placement="result"
        onConfigure={onOpenSettings}
      />

      {/* Answer key and explanations */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900">
            {pickText(
              language,
              'उत्तर कुंजी और विस्तृत व्याख्या',
              'Answer Key & Detailed Explanations',
            )}
          </h2>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(
              [
                {
                  key: 'all',
                  label: `${pickText(language, 'सभी', 'All')} (${attempt.totalQuestions})`,
                },
                {
                  key: 'wrong',
                  label: `${pickText(language, 'गलत', 'Wrong')} (${attempt.wrong})`,
                },
                {
                  key: 'correct',
                  label: `${pickText(language, 'सही', 'Correct')} (${attempt.correct})`,
                },
                {
                  key: 'skipped',
                  label: `${pickText(language, 'छोड़े', 'Skipped')} (${attempt.skipped})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  filter === tab.key
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              {pickText(
                language,
                'इस श्रेणी में कोई प्रश्न नहीं है। ऊपर से दूसरा फ़िल्टर चुनें।',
                'No questions in this filter. Try selecting another filter above.',
              )}
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const originalIndex = attempt.questionsSnapshot.findIndex(
                (item) => item.id === q.id,
              );
              const qEn = getQuestionEn(q.id);
              const qTextEn = q.textEn || qEn?.text || '';
              const qOptsEn = q.optionsEn || qEn?.options;
              const qExpEn = q.explanationEn || qEn?.explanation || '';
              const qTopicEn = q.topicEn || qEn?.topic || '';

              const selected = attempt.answers[q.id];
              const isSkipped = selected === undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="text-xs font-medium text-slate-500 tabular-nums">
                      {pickText(language, 'प्रश्न', 'Q')} {originalIndex + 1}
                      {(q.topic || qTopicEn) &&
                        ` · ${
                          language === 'en' ? qTopicEn || q.topic : q.topic || qTopicEn
                        }`}
                    </div>
                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isSkipped
                          ? 'text-slate-600'
                          : isCorrect
                          ? 'text-emerald-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {isSkipped ? (
                        <>
                          <MinusCircle className="h-4 w-4" />
                          {pickText(language, 'छोड़ा गया', 'Skipped')}
                        </>
                      ) : isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          {pickText(language, 'सही उत्तर', 'Correct')}
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          {pickText(language, 'गलत उत्तर', 'Wrong')}
                        </>
                      )}
                    </div>
                  </div>

                  {language === 'en' ? (
                    <h3 className="mt-2 text-base sm:text-lg font-semibold leading-relaxed text-slate-900">
                      {qTextEn || q.text}
                    </h3>
                  ) : (
                    <div className="mt-2">
                      <h3 className="text-base sm:text-lg font-semibold leading-relaxed text-slate-900">
                        {q.text}
                      </h3>
                      {language === 'both' && qTextEn && (
                        <p className="mt-1 text-sm font-medium text-slate-600">
                          {qTextEn}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const optEn = qOptsEn?.[optIdx] || '';
                      const isRightOpt = optIdx === q.correctIndex;
                      const isUserWrongOpt =
                        !isSkipped && selected === optIdx && !isRightOpt;

                      let cls = 'border-slate-200 bg-slate-50/60 text-slate-700';
                      let tag = '';
                      if (isRightOpt) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-medium';
                        tag = pickText(language, 'सही जवाब', 'Correct');
                      } else if (isUserWrongOpt) {
                        cls = 'border-rose-300 bg-rose-50 text-rose-900 font-medium';
                        tag = pickText(language, 'आपका चुनाव', 'Your pick');
                      }

                      return (
                        <div
                          key={`${q.id}-rev-${optIdx}`}
                          className={`flex items-start justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm ${cls}`}
                        >
                          <div>
                            <span className="mr-2 font-mono font-semibold">
                              {OPTION_LABELS[optIdx]}.
                            </span>
                            {language === 'en' ? optEn || opt : opt}
                            {language === 'both' &&
                              optEn &&
                              optEn.trim() !== opt.trim() && (
                                <span className="block pl-5 text-xs opacity-80">
                                  {optEn}
                                </span>
                              )}
                          </div>
                          {tag && (
                            <span className="shrink-0 text-xs font-semibold">
                              {tag}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
                    {language === 'en' ? (
                      <>
                        <span className="font-semibold text-slate-900">
                          Explanation:{' '}
                        </span>
                        {qExpEn || q.explanation}
                      </>
                    ) : (
                      <>
                        <p>
                          <span className="font-semibold text-slate-900">
                            व्याख्या:{' '}
                          </span>
                          {q.explanation}
                        </p>
                        {language === 'both' && qExpEn && (
                          <p className="mt-1.5 border-t border-slate-200/70 pt-1.5 text-xs text-slate-600">
                            <span className="font-semibold text-slate-800">
                              Explanation:{' '}
                            </span>
                            {qExpEn}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
