import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  RotateCcw,
  X,
} from 'lucide-react';
import { LanguageMode, NegativeMarkingValue, Quiz, QuizAttempt } from '../types';
import { formatCategory, getQuestionEn, getQuizEn, pickText } from '../utils/i18n';
import { formatTimeMMSS } from '../utils/storage';
import { LanguageSwitcher } from './LanguageSwitcher';

interface QuizRunnerProps {
  quiz: Quiz;
  language: LanguageMode;
  onLanguageChange: (lang: LanguageMode) => void;
  negativeMarking: NegativeMarkingValue;
  onComplete: (attempt: QuizAttempt) => void;
  onExit: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export function QuizRunner({
  quiz,
  language,
  onLanguageChange,
  negativeMarking,
  onComplete,
  onExit,
}: QuizRunnerProps) {
  const totalSeconds = useMemo(
    () => Math.max(60, quiz.durationMinutes * 60),
    [quiz.durationMinutes],
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const submittedRef = useRef(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const secondsLeftRef = useRef(secondsLeft);
  secondsLeftRef.current = secondsLeft;

  const finalizeQuiz = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const currentAnswers = answersRef.current;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    for (const q of quiz.questions) {
      const selected = currentAnswers[q.id];
      if (selected === undefined) {
        skipped += 1;
      } else if (selected === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }

    const rawScore = correct * quiz.marksPerQuestion - wrong * negativeMarking;
    const score = Number(rawScore.toFixed(2));
    const maxScore = quiz.questions.length * quiz.marksPerQuestion;
    const attemptedCount = correct + wrong;
    const accuracy =
      attemptedCount > 0 ? Math.round((correct / attemptedCount) * 100) : 0;
    const timeTakenSeconds = Math.max(1, totalSeconds - secondsLeftRef.current);

    const attempt: QuizAttempt = {
      id: `att-${Date.now()}`,
      quizId: quiz.id,
      quizTitle: quiz.title,
      category: quiz.category,
      dateISO: new Date().toISOString(),
      totalQuestions: quiz.questions.length,
      correct,
      wrong,
      skipped,
      marksPerQuestion: quiz.marksPerQuestion,
      negativeMarking,
      score,
      maxScore,
      accuracy,
      timeTakenSeconds,
      answers: { ...currentAnswers },
      questionsSnapshot: quiz.questions,
    };

    onComplete(attempt);
  }, [negativeMarking, onComplete, quiz, totalSeconds]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0 && !submittedRef.current) {
      finalizeQuiz();
    }
  }, [secondsLeft, finalizeQuiz]);

  const currentQuestion = quiz.questions[currentIndex];
  const qTransEn = getQuestionEn(currentQuestion.id);
  const quizTransEn = getQuizEn(quiz.id);

  const qTextEn = currentQuestion.textEn || qTransEn?.text || '';
  const qOptionsEn = currentQuestion.optionsEn || qTransEn?.options;
  const qTopicEn = currentQuestion.topicEn || qTransEn?.topic || '';

  const quizDisplayTitle =
    language === 'en'
      ? quiz.titleEn || quizTransEn?.title || quiz.title
      : quiz.title;

  const selectedOption = answers[currentQuestion.id];
  const isMarked = Boolean(marked[currentQuestion.id]);

  useEffect(() => {
    if (showSubmitModal || showExitModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (['1', '2', '3', '4'].includes(key)) {
        const idx = Number(key) - 1;
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
      } else if (['a', 'b', 'c', 'd'].includes(key)) {
        const idx = ['a', 'b', 'c', 'd'].indexOf(key);
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
      } else if (e.key === 'ArrowRight' && currentIndex < quiz.questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, currentQuestion.id, quiz.questions.length, showExitModal, showSubmitModal]);

  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.values(marked).filter(Boolean).length;
  const unansweredCount = quiz.questions.length - answeredCount;
  const progressPercent = Math.round((answeredCount / quiz.questions.length) * 100);
  const isUrgent = secondsLeft <= 60;
  const penaltyValue = Number(negativeMarking.toFixed(2));

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Top exam bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
        <div className="min-w-0">
          <div className="text-xs font-medium text-slate-500">
            {formatCategory(language, quiz.category)} · +{quiz.marksPerQuestion}{' '}
            {pickText(language, 'सही', 'right')} /{' '}
            {negativeMarking > 0
              ? `−${penaltyValue} ${pickText(language, 'गलत', 'wrong')}`
              : pickText(language, 'कोई नेगेटिव मार्किंग नहीं', 'No negative marking')}
          </div>
          <h1 className="mt-0.5 truncate text-lg font-bold text-slate-900">
            {quizDisplayTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <LanguageSwitcher
            language={language}
            onChange={onLanguageChange}
            compact
          />

          <div
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-sm font-semibold tabular-nums ${
              isUrgent
                ? 'border-rose-300 bg-rose-50 text-rose-800'
                : 'border-slate-200 bg-slate-50 text-slate-900'
            }`}
            aria-live="polite"
          >
            <Clock className="h-4 w-4 shrink-0" />
            <span>{formatTimeMMSS(secondsLeft)}</span>
            {isUrgent && (
              <span className="font-sans text-xs font-medium">
                {pickText(language, 'कम समय', 'Low time')}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-blue-800"
          >
            {pickText(language, 'टेस्ट जमा करें', 'Submit Test')}
          </button>

          <button
            type="button"
            onClick={() => setShowExitModal(true)}
            aria-label={pickText(language, 'टेस्ट से बाहर निकलें', 'Exit test')}
            className="cursor-pointer rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main two-column exam workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5 sm:px-6">
            <div className="text-sm font-semibold text-slate-800 tabular-nums">
              {pickText(language, 'प्रश्न', 'Question')} {currentIndex + 1} /{' '}
              {quiz.questions.length}
              {(currentQuestion.topic || qTopicEn) && (
                <span className="ml-2 font-normal text-slate-500">
                  ·{' '}
                  {language === 'en'
                    ? qTopicEn || currentQuestion.topic
                    : language === 'both' && qTopicEn
                    ? `${currentQuestion.topic} / ${qTopicEn}`
                    : currentQuestion.topic}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                setMarked((prev) => ({
                  ...prev,
                  [currentQuestion.id]: !prev[currentQuestion.id],
                }))
              }
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                isMarked
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isMarked ? 'currentColor' : 'none'} />
              {isMarked
                ? pickText(language, 'रिव्यू के लिए चिह्नित', 'Marked for Review')
                : pickText(language, 'रिव्यू के लिए रखें', 'Mark for Review')}
            </button>
          </div>

          <div className="p-5 sm:p-7">
            {/* Bilingual Question Prompt */}
            {language === 'en' ? (
              <h2 className="text-lg sm:text-xl font-semibold leading-relaxed text-slate-900">
                {qTextEn || currentQuestion.text}
              </h2>
            ) : language === 'hi' ? (
              <h2 className="text-lg sm:text-xl font-semibold leading-relaxed text-slate-900">
                {currentQuestion.text}
              </h2>
            ) : (
              <div>
                <h2 className="text-lg sm:text-xl font-semibold leading-relaxed text-slate-900">
                  {currentQuestion.text}
                </h2>
                {qTextEn && (
                  <p className="mt-2 text-base font-medium leading-relaxed text-slate-600">
                    {qTextEn}
                  </p>
                )}
              </div>
            )}

            <div
              className="mt-6 space-y-3"
              role="radiogroup"
              aria-label={pickText(language, 'विकल्प चुनें', 'Choose option')}
            >
              {currentQuestion.options.map((opt, idx) => {
                const optEn = qOptionsEn?.[idx] || '';
                const isSelected = selectedOption === idx;
                const showEnSub =
                  language === 'both' && optEn && optEn.trim() !== opt.trim();

                return (
                  <button
                    key={`${currentQuestion.id}-${idx}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                    }
                    className={`flex w-full min-h-[52px] cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-semibold ${
                        isSelected
                          ? 'bg-blue-700 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                    <div className="min-w-0">
                      <div className="text-base leading-snug">
                        {language === 'en' ? optEn || opt : opt}
                      </div>
                      {showEnSub && (
                        <div className="mt-0.5 text-xs text-slate-500">{optEn}</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {pickText(language, 'पिछला', 'Previous')}
                </button>
                <button
                  type="button"
                  disabled={selectedOption === undefined}
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[currentQuestion.id];
                      return next;
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {pickText(language, 'जवाब हटाएं', 'Clear')}
                </button>
              </div>

              {currentIndex < quiz.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) =>
                      Math.min(quiz.questions.length - 1, prev + 1),
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                >
                  {pickText(language, 'अगला प्रश्न', 'Next Question')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {pickText(language, 'सबमिट करें', 'Submit')}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Palette */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">
              {pickText(language, 'प्रश्न पैलेट', 'Question Palette')}
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {progressPercent}% {pickText(language, 'पूर्ण', 'done')}
            </span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-blue-700 transition-transform duration-200 origin-left"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>

          <div className="mt-5 grid grid-cols-5 gap-2">
            {quiz.questions.map((q, idx) => {
              const isCurr = idx === currentIndex;
              const isAns = answers[q.id] !== undefined;
              const isRev = Boolean(marked[q.id]);

              let btnClass =
                'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
              if (isAns && isRev) {
                btnClass = 'border-amber-500 bg-amber-100 text-amber-900 font-semibold';
              } else if (isAns) {
                btnClass = 'border-blue-700 bg-blue-700 text-white font-semibold';
              } else if (isRev) {
                btnClass = 'border-amber-400 bg-amber-50 text-amber-800 font-semibold';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Question ${idx + 1}`}
                  className={`flex h-10 cursor-pointer items-center justify-center rounded-lg border font-mono text-sm tabular-nums transition-colors ${btnClass} ${
                    isCurr ? 'ring-2 ring-slate-900 ring-offset-2' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span>{pickText(language, 'उत्तर दिए गए', 'Answered')}</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">
                {answeredCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{pickText(language, 'अभी बाकी', 'Unanswered')}</span>
              <span className="font-mono font-semibold text-slate-800 tabular-nums">
                {unansweredCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>{pickText(language, 'रिव्यू के लिए चिह्नित', 'Marked for Review')}</span>
              <span className="font-mono font-semibold text-amber-700 tabular-nums">
                {markedCount}
              </span>
            </div>
          </div>

          <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
            {pickText(
              language,
              'शॉर्टकट: विकल्प चुनने के लिए कीबोर्ड से 1–4 दबाएं और आगे/पीछे के लिए तीर कुंजी का उपयोग करें।',
              'Shortcuts: Press 1–4 to pick an option and Left/Right arrow keys to navigate.',
            )}
          </p>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="submit-modal-title" className="text-lg font-bold text-slate-900">
              {pickText(
                language,
                'क्या आप टेस्ट जमा करना चाहते हैं?',
                'Submit your mock test?',
              )}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              {pickText(
                language,
                'जमा करने के बाद आपको तुरंत स्कोरकार्ड और हर प्रश्न की व्याख्या दिखेगी।',
                'You will immediately see your scorecard and detailed solutions.',
              )}
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 rounded-lg bg-slate-50 p-4 text-center">
              <div>
                <div className="font-mono text-xl font-bold text-blue-700 tabular-nums">
                  {answeredCount}
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  {pickText(language, 'उत्तर दिए', 'Answered')}
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-slate-700 tabular-nums">
                  {unansweredCount}
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  {pickText(language, 'छोड़े गए', 'Skipped')}
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-amber-700 tabular-nums">
                  {markedCount}
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  {pickText(language, 'रिव्यू', 'Review')}
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {pickText(language, 'वापस लौटें', 'Go Back')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitModal(false);
                  finalizeQuiz();
                }}
                className="cursor-pointer rounded-lg bg-blue-700 px-5 py-2 text-sm font-medium text-white hover:bg-blue-800"
              >
                {pickText(language, 'हाँ, जमा करें', 'Yes, Submit')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-modal-title"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <h2 id="exit-modal-title" className="text-lg font-bold text-slate-900">
                  {pickText(
                    language,
                    'टेस्ट बीच में छोड़ना चाहते हैं?',
                    'Exit the test early?',
                  )}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {pickText(
                    language,
                    'बाहर निकलने पर अभी तक चुने गए जवाब सुरक्षित नहीं रहेंगे।',
                    'Your selected answers will not be saved if you exit now.',
                  )}
                </p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {pickText(language, 'जारी रखें', 'Keep Going')}
              </button>
              <button
                type="button"
                onClick={onExit}
                className="cursor-pointer rounded-lg bg-rose-700 px-4 py-2 text-sm font-medium text-white hover:bg-rose-800"
              >
                {pickText(language, 'बाहर निकलें', 'Exit Test')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
