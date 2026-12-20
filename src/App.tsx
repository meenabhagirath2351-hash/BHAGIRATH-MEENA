import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Clock, Folder, Search, Send } from 'lucide-react';
import { DEFAULT_QUIZZES } from './data/quizzes';
import { PYQ_QUIZZES } from './data/pyqQuizzes';
import { FULL_TESTS } from './data/fullTests';
import { EXAM_PROFILES, getExamProfile } from './data/exams';
import { EXAM_FOLDERS, quizMatchesFolder } from './data/examFolders';
import { EXAM_EN } from './data/translationsEn';
import {
  AppView,
  ExamId,
  LanguageMode,
  NegativeMarkingMode,
  OwnerSettings,
  PolicyPageId,
  Quiz,
  QuizAttempt,
  QuizCategory,
} from './types';
import { formatPenalty, resolveNegativePenalty } from './utils/marking';
import {
  formatCategory,
  formatDifficulty,
  formatSiteName,
  getQuizEn,
  pickText,
} from './utils/i18n';
import {
  loadAttempts,
  loadCustomQuizzes,
  loadLanguage,
  loadSettings,
  saveAttempts,
  saveCustomQuizzes,
  saveLanguage,
  saveSettings,
} from './utils/storage';
import { Header } from './components/Header';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { QuizRunner } from './components/QuizRunner';
import { ResultView } from './components/ResultView';
import { NotesView } from './components/NotesView';
import { HistoryView } from './components/HistoryView';
import { AdSlot } from './components/AdSlot';
import { ExamAutoBanner } from './components/ExamAutoBanner';
import { HeroExamCarousel } from './components/HeroExamCarousel';
import { PdfBuilderModal } from './components/PdfBuilderModal';
import { PolicyModal } from './components/PolicyModal';
import { BuilderView } from './components/BuilderView';

const CATEGORY_TABS: ('सभी' | QuizCategory)[] = [
  'सभी',
  'सामान्य ज्ञान',
  'विज्ञान',
  'इतिहास व संविधान',
  'करेंट अफेयर्स',
  'गणित व रीजनिंग',
];

const NEGATIVE_OPTIONS: { value: NegativeMarkingMode; label: string; labelEn: string }[] = [
  { value: 'auto', label: 'ऑटो', labelEn: 'Auto' },
  { value: 0, label: 'बंद', labelEn: 'Off' },
  { value: 0.25, label: '−0.25', labelEn: '−0.25' },
  { value: 0.33, label: '−0.33', labelEn: '−0.33' },
  { value: 0.5, label: '−0.50', labelEn: '−0.50' },
  { value: 1, label: '−1', labelEn: '−1' },
];

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [language, setLanguage] = useState<LanguageMode>(() => loadLanguage());
  const [customQuizzes, setCustomQuizzes] = useState<Quiz[]>(() =>
    loadCustomQuizzes(),
  );
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() => loadAttempts());
  const [settings, setSettings] = useState<OwnerSettings>(() => loadSettings());

  const [selectedExam, setSelectedExam] = useState<ExamId>('all');
  const [selectedFolder, setSelectedFolder] = useState<string>('all');
  const [paperType, setPaperType] = useState<'all' | 'full' | 'pyq' | 'practice'>('all');
  const [selectedYear, setSelectedYear] = useState<'all' | '2026' | '2025' | '2024' | 'older'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'सभी' | QuizCategory>('सभी');
  const [searchQuery, setSearchQuery] = useState('');
  const [negativeMode, setNegativeMode] = useState<NegativeMarkingMode>('auto');

  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [activeAttempt, setActiveAttempt] = useState<QuizAttempt | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyPageId | null>(null);
  const [bannerPdfExam, setBannerPdfExam] = useState<ExamId | null>(null);

  const quizListRef = useRef<HTMLElement>(null);

  const handleLanguageChange = (next: LanguageMode) => {
    setLanguage(next);
    saveLanguage(next);
  };

  const allQuizzes = useMemo(
    () => [...customQuizzes, ...FULL_TESTS, ...PYQ_QUIZZES, ...DEFAULT_QUIZZES],
    [customQuizzes],
  );

  const fullTestCount = useMemo(
    () => allQuizzes.filter((q) => q.isFullTest).length,
    [allQuizzes],
  );

  const pyqCount = useMemo(
    () => allQuizzes.filter((q) => q.isPYQ).length,
    [allQuizzes],
  );

  const practiceCount = allQuizzes.length - pyqCount - fullTestCount;

  const totalQuestions = useMemo(
    () =>
      allQuizzes
        .filter((q) => !q.isFullTest)
        .reduce((sum, q) => sum + q.questions.length, 0),
    [allQuizzes],
  );

  const bestScoreByQuiz = useMemo(() => {
    const map: Record<string, QuizAttempt> = {};
    for (const att of attempts) {
      const existing = map[att.quizId];
      if (!existing || att.score > existing.score) {
        map[att.quizId] = att;
      }
    }
    return map;
  }, [attempts]);

  const activeExamProfile = useMemo(
    () => (selectedExam === 'all' ? undefined : getExamProfile(selectedExam)),
    [selectedExam],
  );

  const handleSelectExam = (examId: ExamId) => {
    setSelectedExam(examId);
    setSelectedFolder('all');
    setSelectedCategory('सभी');
    setNegativeMode('auto');
  };

  const activeFolders = useMemo(
    () => (selectedExam === 'all' ? [] : EXAM_FOLDERS[selectedExam] ?? []),
    [selectedExam],
  );

  const examBannerQuizzes = useMemo(
    () =>
      selectedExam === 'all'
        ? allQuizzes
        : allQuizzes.filter((qz) => qz.exams?.includes(selectedExam)),
    [allQuizzes, selectedExam],
  );

  const examBannerPyqCount = useMemo(
    () => examBannerQuizzes.filter((q) => q.isPYQ).length,
    [examBannerQuizzes],
  );

  const examBannerFullCount = useMemo(
    () => examBannerQuizzes.filter((q) => q.isFullTest).length,
    [examBannerQuizzes],
  );

  const handleBannerStartPrimary = () => {
    const full = examBannerQuizzes.find((q) => q.isFullTest && q.questions.length > 0);
    if (full) {
      handleStartQuiz(full);
      return;
    }
    const pyq = examBannerQuizzes.find((q) => q.isPYQ && q.questions.length > 0);
    if (pyq) {
      handleStartQuiz(pyq);
      return;
    }
    const first = examBannerQuizzes.find((q) => q.questions.length > 0);
    if (first) handleStartQuiz(first);
  };

  const filteredQuizzes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allQuizzes.filter((item) => {
      if (paperType === 'full' && !item.isFullTest) return false;
      if (paperType === 'pyq' && !item.isPYQ) return false;
      if (paperType === 'practice' && (item.isPYQ || item.isFullTest)) return false;
      if (selectedYear !== 'all') {
        if (!item.isPYQ || !item.paperYear) return false;
        if (selectedYear === 'older') {
          if (item.paperYear >= 2024) return false;
        } else if (String(item.paperYear) !== selectedYear) {
          return false;
        }
      }
      if (selectedExam !== 'all') {
        const matchesExam = item.exams?.includes(selectedExam);
        if (!matchesExam) return false;
        if (!quizMatchesFolder(item, selectedFolder)) return false;
      }
      if (selectedCategory !== 'सभी' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const en = getQuizEn(item.id);
      return (
        item.title.toLowerCase().includes(q) ||
        (item.titleEn?.toLowerCase().includes(q) ?? false) ||
        (en?.title.toLowerCase().includes(q) ?? false) ||
        item.category.toLowerCase().includes(q) ||
        item.targetExams.toLowerCase().includes(q) ||
        (item.paperYear ? String(item.paperYear).includes(q) : false) ||
        item.description.toLowerCase().includes(q) ||
        (en?.description.toLowerCase().includes(q) ?? false)
      );
    });
  }, [allQuizzes, paperType, searchQuery, selectedCategory, selectedExam, selectedFolder, selectedYear]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (quiz: Quiz) => {
    if (quiz.questions.length === 0) {
      navigate('builder');
      return;
    }
    setActiveQuiz(quiz);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickStart = () => {
    const dailyQuiz =
      allQuizzes.find((q) => q.id === 'ca-daily-sprint' && q.questions.length > 0) ??
      allQuizzes.find((q) => q.questions.length > 0);
    if (dailyQuiz) handleStartQuiz(dailyQuiz);
  };

  const handleQuizComplete = (attempt: QuizAttempt) => {
    const next = [attempt, ...attempts];
    setAttempts(next);
    saveAttempts(next);
    setActiveAttempt(attempt);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCustomQuizzes = (next: Quiz[]) => {
    setCustomQuizzes(next);
    saveCustomQuizzes(next);
  };

  const handleSaveSettings = (next: OwnerSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleClearHistory = () => {
    setAttempts([]);
    saveAttempts([]);
  };

  const handleRetake = () => {
    if (activeQuiz) {
      handleStartQuiz(activeQuiz);
      return;
    }
    if (activeAttempt) {
      const matched = allQuizzes.find((q) => q.id === activeAttempt.quizId);
      if (matched) handleStartQuiz(matched);
      else navigate('home');
    }
  };

  const scrollToQuizzes = () => {
    if (view !== 'home') {
      navigate('home');
      return;
    }
    quizListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openPYQSection = () => {
    setPaperType('pyq');
    setSelectedYear('all');
    setSelectedExam('all');
    setSelectedFolder('all');
    setSelectedCategory('सभी');
    setSearchQuery('');
    if (view !== 'home') {
      setView('home');
      window.setTimeout(() => {
        quizListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      quizListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-slate-900">
      <Header
        siteName={settings.siteName}
        language={language}
        activeView={view}
        onNavigate={navigate}
        onQuickStart={handleQuickStart}
      />

      <main className="flex-1">
        {view === 'quiz' && activeQuiz && (
          <QuizRunner
            quiz={activeQuiz}
            language={language}
            onLanguageChange={handleLanguageChange}
            negativeMarking={resolveNegativePenalty(
              activeQuiz,
              negativeMode,
              selectedExam,
            )}
            onComplete={handleQuizComplete}
            onExit={() => navigate('home')}
          />
        )}

        {view === 'result' && activeAttempt && (
          <ResultView
            attempt={activeAttempt}
            settings={settings}
            language={language}
            onLanguageChange={handleLanguageChange}
            siteName={settings.siteName}
            onRetake={handleRetake}
            onBackHome={() => navigate('home')}
            onOpenSettings={() => navigate('builder')}
          />
        )}

        {view === 'notes' && (
          <NotesView
            allQuizzes={allQuizzes}
            settings={settings}
            language={language}
            onLanguageChange={handleLanguageChange}
            onOpenBuilder={() => navigate('builder')}
          />
        )}

        {view === 'history' && (
          <HistoryView
            attempts={attempts}
            language={language}
            onLanguageChange={handleLanguageChange}
            onInspectAttempt={(att) => {
              setActiveAttempt(att);
              setView('result');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onClearHistory={handleClearHistory}
            onGoHome={() => navigate('home')}
          />
        )}

        {view === 'builder' && (
          <BuilderView
            customQuizzes={customQuizzes}
            settings={settings}
            language={language}
            onLanguageChange={handleLanguageChange}
            onSaveCustomQuizzes={handleSaveCustomQuizzes}
            onSaveSettings={handleSaveSettings}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {view === 'home' && (
          <>
            {/* Hero Section */}
            <section className="border-b border-slate-200 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
                  <div className="lg:col-span-7 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-medium text-blue-700">
                        SSC · Railway · Bank · Rajasthan · STET · UP / Bihar · CTET
                      </p>
                      <LanguageSwitcher
                        language={language}
                        onChange={handleLanguageChange}
                        compact
                      />
                    </div>

                    <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-slate-900 text-balance">
                      {pickText(
                        language,
                        'सरकारी परीक्षाओं के लिए हिंदी और English मॉक टेस्ट',
                        'Free Bilingual Mock Tests for Competitive Exams',
                      )}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
                      {pickText(
                        language,
                        'परीक्षा के अनुसार टाइमर, नेगेटिव मार्किंग विकल्प, तुरंत स्कोरकार्ड और हिंदी व अंग्रेज़ी दोनों भाषाओं में सरल व्याख्या के साथ रोज़ अभ्यास करें।',
                        'Practice daily by target exam with live timers, authentic negative marking, instant scorecards, and clear bilingual explanations — free without login.',
                      )}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={openPYQSection}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                      >
                        {pickText(
                          language,
                          'पिछले साल के पेपर (PYQ)',
                          'Previous Year Papers (PYQ)',
                        )}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={scrollToQuizzes}
                        className="cursor-pointer py-2 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-900 hover:decoration-slate-600 whitespace-nowrap"
                      >
                        {pickText(language, 'सभी मॉक टेस्ट देखें', 'Browse All Mock Tests')}
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <HeroExamCarousel
                      allQuizzes={allQuizzes}
                      language={language}
                      selectedExam={selectedExam}
                      onOpenExam={(examId) => {
                        handleSelectExam(examId);
                        quizListRef.current?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      }}
                    />
                  </div>
                </div>

                {/* 4-column summary strip */}
                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-7 md:grid-cols-4">
                  <div>
                    <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {allQuizzes.length}
                    </div>
                    <div className="mt-0.5 text-sm text-slate-600">
                      {pickText(language, 'उपलब्ध मॉक टेस्ट सेट', 'Mock test sets')}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {totalQuestions}+
                    </div>
                    <div className="mt-0.5 text-sm text-slate-600">
                      {pickText(
                        language,
                        'द्विभाषी व्याख्या सहित प्रश्न',
                        'Bilingual questions',
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {negativeMode === 'auto'
                        ? activeExamProfile
                          ? formatPenalty(activeExamProfile.defaultNegativeMarking)
                          : pickText(language, 'ऑटो', 'Auto')
                        : formatPenalty(negativeMode)}
                    </div>
                    <div className="mt-0.5 text-sm text-slate-600">
                      {pickText(language, 'परीक्षा नेगेटिव मार्किंग', 'Negative marking')}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {attempts.length}
                    </div>
                    <div className="mt-0.5 text-sm text-slate-600">
                      {pickText(language, 'आपके पूरे किए गए टेस्ट', 'Completed tests')}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Main Mock Test Directory */}
            <section
              ref={quizListRef}
              id="mock-tests"
              className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
            >
              <AdSlot
                settings={settings}
                language={language}
                placement="home-top"
                activeExam={selectedExam}
                onConfigure={() => navigate('builder')}
              />

              <ExamAutoBanner
                selectedExam={selectedExam}
                language={language}
                totalSets={examBannerQuizzes.length}
                pyqCount={examBannerPyqCount}
                fullTestCount={examBannerFullCount}
                onStartPrimary={handleBannerStartPrimary}
                onOpenPdf={() => setBannerPdfExam(selectedExam)}
              />

              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    {pickText(
                      language,
                      'अपनी परीक्षा चुनें और अभ्यास शुरू करें',
                      'Pick Your Exam & Start Practicing',
                    )}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {pickText(
                      language,
                      'परीक्षा चुनते ही उसी का असली पैटर्न व नेगेटिव मार्किंग नियम अपने आप लागू हो जाता है।',
                      'Selecting an exam automatically applies its real pattern and negative marking rule.',
                    )}
                  </p>
                </div>

                {/* Search box */}
                <div className="relative w-full lg:w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={pickText(
                      language,
                      'परीक्षा या विषय खोजें...',
                      'Search exam or topic...',
                    )}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                  />
                </div>
              </div>

              {/* Paper Type Switcher: All / PYQ / Practice */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-200/75 p-1"
                  role="group"
                  aria-label={pickText(language, 'टेस्ट का प्रकार', 'Paper type')}
                >
                  {(
                    [
                      {
                        key: 'all',
                        label: `${pickText(language, 'सभी सेट', 'All Sets')} (${allQuizzes.length})`,
                      },
                      {
                        key: 'full',
                        label: `${pickText(language, 'फुल टेस्ट', 'Full Tests')} (${fullTestCount})`,
                      },
                      {
                        key: 'pyq',
                        label: `${pickText(language, 'PYQ पेपर', 'PYQ Papers')} (${pyqCount})`,
                      },
                      {
                        key: 'practice',
                        label: `${pickText(language, 'प्रैक्टिस सेट', 'Practice Sets')} (${practiceCount})`,
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => {
                        setPaperType(tab.key);
                        if (tab.key === 'practice' || tab.key === 'full') {
                          setSelectedYear('all');
                        }
                      }}
                      className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        paperType === tab.key
                          ? 'bg-white text-blue-700 shadow-sm font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {(paperType === 'all' || paperType === 'pyq') && (
                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    role="group"
                    aria-label={pickText(language, 'पेपर वर्ष चुनें', 'Filter by paper year')}
                  >
                    <span className="text-xs font-medium text-slate-500 mr-0.5">
                      {pickText(language, 'वर्ष:', 'Year:')}
                    </span>
                    {(
                      [
                        { key: 'all', hi: 'सभी', en: 'All' },
                        { key: '2026', hi: '2026', en: '2026' },
                        { key: '2025', hi: '2025', en: '2025' },
                        { key: '2024', hi: '2024', en: '2024' },
                        { key: 'older', hi: '2018–23', en: '2018–23' },
                      ] as const
                    ).map((yr) => {
                      const active = selectedYear === yr.key;
                      return (
                        <button
                          key={yr.key}
                          type="button"
                          onClick={() => {
                            setSelectedYear(yr.key);
                            if (yr.key !== 'all') setPaperType('pyq');
                          }}
                          className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap transition-colors tabular-nums ${
                            active
                              ? 'border-blue-700 bg-blue-700 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {pickText(language, yr.hi, yr.en)}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {paperType === 'pyq' && (
                <p className="mt-2 text-xs text-slate-500">
                  {pickText(
                    language,
                    '2024, 2025 और 2026 के मेमोरी-आधारित व परीक्षा-पैटर्न प्रश्न (असली मार्किंग नियम के साथ)',
                    'Memory-based & exam-pattern PYQs for 2024, 2025, and 2026 with authentic marking schemes',
                  )}
                </p>
              )}

              {/* Exam-wise selector grid (2 rows x 5 balanced cards on desktop) */}
              <div
                className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5"
                role="tablist"
                aria-label={pickText(
                  language,
                  'परीक्षा के अनुसार चुनें',
                  'Filter by exam',
                )}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedExam === 'all'}
                  onClick={() => handleSelectExam('all')}
                    className={`cursor-pointer rounded-xl border px-2.5 py-2.5 text-left transition-colors ${
                      selectedExam === 'all'
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-[13px] font-semibold whitespace-nowrap truncate">
                      {pickText(language, 'सभी परीक्षाएं', 'All Exams')}
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-xs tabular-nums ${
                        selectedExam === 'all' ? 'text-blue-100' : 'text-slate-500'
                      }`}
                    >
                      {allQuizzes.length} {pickText(language, 'सेट', 'sets')}
                    </div>
                  </button>
                  {EXAM_PROFILES.map((exam) => {
                    const en = EXAM_EN[exam.id];
                    const count = allQuizzes.filter((qz) =>
                      qz.exams?.includes(exam.id),
                    ).length;
                    const isActive = selectedExam === exam.id;
                    return (
                      <button
                        key={exam.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectExam(exam.id)}
                        className={`cursor-pointer rounded-xl border px-2.5 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'border-blue-700 bg-blue-700 text-white'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-[13px] font-semibold whitespace-nowrap truncate">
                          {language === 'en' && en ? en.shortName : exam.shortName}
                        </div>
                      <div
                        className={`mt-0.5 font-mono text-xs tabular-nums ${
                          isActive ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {count} {pickText(language, 'सेट', 'sets')}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active exam pattern summary strip + separate post folders */}
              {activeExamProfile && (
                <div className="mt-4 space-y-3">
                  <div className="flex flex-col gap-2 rounded-xl border border-blue-200 bg-blue-50/60 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {language === 'en'
                          ? EXAM_EN[activeExamProfile.id]?.name || activeExamProfile.name
                          : activeExamProfile.name}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600">
                        {pickText(language, 'मुख्य विषय: ', 'Key subjects: ')}
                        {language === 'en'
                          ? EXAM_EN[activeExamProfile.id]?.subjectsHint ||
                            activeExamProfile.subjectsHint
                          : activeExamProfile.subjectsHint}
                      </div>
                    </div>
                    <div className="text-xs font-medium text-blue-900 sm:text-right">
                      <div>
                        {language === 'en'
                          ? EXAM_EN[activeExamProfile.id]?.patternSummary ||
                            activeExamProfile.patternSummary
                          : activeExamProfile.patternSummary}
                      </div>
                      <div className="mt-0.5 text-slate-600">
                        {pickText(language, 'असली परीक्षा अवधि: ', 'Official duration: ')}
                        {language === 'en'
                          ? EXAM_EN[activeExamProfile.id]?.defaultDurationLabel ||
                            activeExamProfile.defaultDurationLabel
                          : activeExamProfile.defaultDurationLabel}
                      </div>
                    </div>
                  </div>

                  {activeFolders.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Folder className="h-3.5 w-3.5 text-blue-700" />
                        {pickText(
                          language,
                          'अलग-अलग पोस्ट / परीक्षा फ़ोल्डर चुनें:',
                          'Select Separate Post / Exam Folder:',
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
                        <button
                          type="button"
                          onClick={() => setSelectedFolder('all')}
                          className={`cursor-pointer rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                            selectedFolder === 'all'
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <div className="font-semibold truncate">
                            {pickText(language, 'सभी फ़ोल्डर', 'All Folders')}
                          </div>
                          <div
                            className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                              selectedFolder === 'all' ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {
                              allQuizzes.filter((qz) =>
                                qz.exams?.includes(activeExamProfile.id),
                              ).length
                            }{' '}
                            {pickText(language, 'सेट', 'sets')}
                          </div>
                        </button>
                        {activeFolders.map((folder) => {
                          const fCount = allQuizzes.filter(
                            (qz) =>
                              qz.exams?.includes(activeExamProfile.id) &&
                              quizMatchesFolder(qz, folder.id),
                          ).length;
                          const fActive = selectedFolder === folder.id;
                          return (
                            <button
                              key={folder.id}
                              type="button"
                              onClick={() => setSelectedFolder(folder.id)}
                              className={`cursor-pointer rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                                fActive
                                  ? 'border-blue-700 bg-blue-50 text-blue-900'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 font-semibold truncate">
                                <Folder
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    fActive ? 'text-blue-700' : 'text-amber-500'
                                  }`}
                                />
                                <span className="truncate">
                                  {pickText(language, folder.labelHi, folder.labelEn)}
                                </span>
                              </div>
                              <div
                                className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                                  fActive ? 'text-blue-700' : 'text-slate-500'
                                }`}
                              >
                                {fCount} {pickText(language, 'सेट', 'sets')}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Filter toolbar */}
              <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/70 p-1">
                  {CATEGORY_TABS.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        selectedCategory === cat
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {formatCategory(language, cat)}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="text-xs font-medium text-slate-600 whitespace-nowrap">
                    {pickText(language, 'नेगेटिव मार्किंग:', 'Negative:')}
                  </span>
                  <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/70 p-1">
                    {NEGATIVE_OPTIONS.map((opt) => (
                      <button
                        key={String(opt.value)}
                        type="button"
                        onClick={() => setNegativeMode(opt.value)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                          negativeMode === opt.value
                            ? 'bg-white text-blue-700 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {language === 'en' ? opt.labelEn : opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quiz Cards Grid */}
              {filteredQuizzes.length === 0 ? (
                <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
                  <p className="text-sm font-medium text-slate-700">
                    {searchQuery
                      ? pickText(
                          language,
                          `"${searchQuery}" से मिलता कोई मॉक टेस्ट नहीं मिला।`,
                          `No mock test matched "${searchQuery}".`,
                        )
                      : pickText(
                          language,
                          'इस परीक्षा और विषय के संयोजन में अभी कोई मॉक टेस्ट नहीं है।',
                          'No mock test available for this exam & subject combination.',
                        )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('सभी');
                      setSelectedExam('all');
                      setSelectedFolder('all');
                      setPaperType('all');
                      setSelectedYear('all');
                    }}
                    className="mt-3 cursor-pointer text-sm font-medium text-blue-700 hover:underline"
                  >
                    {pickText(language, 'सभी टेस्ट दिखाएं', 'Show all tests')}
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {filteredQuizzes.map((quiz) => {
                    const en = getQuizEn(quiz.id);
                    const titleEn = quiz.titleEn || en?.title || '';
                    const descEn = quiz.descriptionEn || en?.description || '';
                    const best = bestScoreByQuiz[quiz.id];
                    const penalty = resolveNegativePenalty(
                      quiz,
                      negativeMode,
                      selectedExam,
                    );
                    const shiftLabel =
                      language === 'en'
                        ? quiz.paperShiftEn || quiz.paperShift
                        : quiz.paperShift;

                    return (
                      <article
                        key={quiz.id}
                        className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                      >
                        <div className="text-xs font-medium text-slate-500">
                          {quiz.isFullTest ? (
                            <span className="font-semibold text-emerald-700">
                              {pickText(language, 'फुल मॉक टेस्ट', 'Full Mock Test')}
                            </span>
                          ) : quiz.isPYQ ? (
                            <span className="font-semibold text-blue-700">
                              {pickText(language, 'PYQ पेपर', 'PYQ Paper')}
                              {quiz.paperYear ? ` ${quiz.paperYear}` : ''}
                            </span>
                          ) : (
                            formatCategory(language, quiz.category)
                          )}
                          <span aria-hidden="true"> · </span>
                          {formatDifficulty(language, quiz.difficulty)}
                          {quiz.isCustom
                            ? pickText(language, ' · कस्टम', ' · Custom')
                            : ''}
                        </div>

                        <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">
                          {language === 'en' ? titleEn || quiz.title : quiz.title}
                        </h3>

                        {language === 'both' && titleEn && (
                          <p className="mt-0.5 text-xs font-medium text-slate-500">
                            {titleEn}
                          </p>
                        )}

                        <p className="mt-1.5 text-xs text-slate-500">
                          {language === 'en' && en?.targetExams
                            ? en.targetExams
                            : quiz.targetExams}
                          {shiftLabel ? ` · ${shiftLabel}` : ''}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {language === 'en'
                            ? descEn || quiz.description
                            : quiz.description}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-4 text-xs text-slate-600 tabular-nums">
                          <span>
                            {quiz.questions.length} {pickText(language, 'प्रश्न', 'Q')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-slate-400" />
                            {quiz.durationMinutes} {pickText(language, 'मिनट', 'min')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            +{quiz.marksPerQuestion} / {formatPenalty(penalty)}{' '}
                            {pickText(language, 'अंक', 'marks')}
                          </span>
                        </div>

                        {best && (
                          <div className="mt-2 text-xs font-medium text-emerald-700 tabular-nums">
                            {pickText(language, 'पिछला सर्वश्रेष्ठ', 'Best score')}:{' '}
                            {best.score}/{best.maxScore} ({best.accuracy}%)
                          </div>
                        )}

                        <div className="mt-auto pt-5">
                          <button
                            type="button"
                            onClick={() => handleStartQuiz(quiz)}
                            className="w-full cursor-pointer rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                          >
                            {quiz.questions.length > 0
                              ? pickText(language, 'टेस्ट शुरू करें', 'Start Test')
                              : pickText(language, 'पहले प्रश्न जोड़ें', 'Add Questions First')}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Monetization / Resources Split Banner */}
              <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {pickText(
                        language,
                        'स्टडी मटीरियल व PDF नोट्स',
                        'Study Material & PDFs',
                      )}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                      {pickText(
                        language,
                        '1000 महत्वपूर्ण प्रश्न और रिवीजन नोट्स',
                        '1000 Important Questions & Revision PDFs',
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pickText(
                        language,
                        'कम दाम में विषयवार PDF नोट्स (₹29–₹49) और परीक्षा के लिए सबसे उपयोगी किताबों की सूची एक जगह देखें।',
                        'Affordable subject-wise PDF notes (₹29–₹49) and trusted exam preparation books in one place.',
                      )}
                    </p>
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => navigate('notes')}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50"
                    >
                      {pickText(language, 'नोट्स व किताबें देखें', 'View Notes & Books')}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {pickText(language, 'रोज़ाना नया अभ्यास', 'Daily Practice')}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                      {pickText(
                        language,
                        'Telegram चैनल से जुड़ें व नए क्विज़ पाएं',
                        'Join Telegram for Daily Bilingual Quizzes',
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pickText(
                        language,
                        'रोज़ाना करेंट अफेयर्स, एडमिट कार्ड अलर्ट और नए हिंदी/अंग्रेज़ी मॉक टेस्ट का लिंक सीधे अपने फ़ोन पर पाएं।',
                        'Get daily current affairs, admit card alerts, and fresh mock test links directly on your phone.',
                      )}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={settings.telegramUrl || 'https://t.me/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800"
                    >
                      <Send className="h-4 w-4" />
                      {pickText(language, 'Telegram चैनल खोलें', 'Open Telegram Channel')}
                    </a>
                    <button
                      type="button"
                      onClick={() => navigate('builder')}
                      className="cursor-pointer text-sm font-medium text-slate-600 hover:text-slate-900 hover:underline"
                    >
                      {pickText(language, 'लिंक बदलें', 'Edit link')}
                    </button>
                  </div>
                </div>
              </div>

              <AdSlot
                settings={settings}
                language={language}
                placement="home"
                activeExam={selectedExam}
                onConfigure={() => navigate('builder')}
              />
            </section>
          </>
        )}
      </main>

      {view !== 'quiz' && (
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <AdSlot
            settings={settings}
            language={language}
            placement="footer"
            activeExam={selectedExam}
            onConfigure={() => navigate('builder')}
          />
        </div>
      )}

      <footer className={`mt-6 border-t border-slate-200 bg-white ${settings.showStickyBanner ? 'pb-20' : ''}`}>
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-600 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-semibold text-slate-900">
                {formatSiteName(language, settings.siteName)}
              </span>
              <span className="ml-2 text-slate-500">
                {pickText(
                  language,
                  '· हिंदी व English मॉक टेस्ट पोर्टल',
                  '· Bilingual Mock Test Portal',
                )}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="cursor-pointer hover:text-slate-900"
              >
                {pickText(language, 'मॉक टेस्ट', 'Mock Tests')}
              </button>
              <button
                type="button"
                onClick={() => navigate('notes')}
                className="cursor-pointer hover:text-slate-900"
              >
                {pickText(language, 'नोट्स व PDF', 'Notes & PDF')}
              </button>
              <button
                type="button"
                onClick={() => navigate('history')}
                className="cursor-pointer hover:text-slate-900"
              >
                {pickText(language, 'इतिहास', 'History')}
              </button>
              <button
                type="button"
                onClick={() => navigate('builder')}
                className="cursor-pointer hover:text-slate-900"
              >
                {pickText(language, 'सवाल जोड़ें', 'Add Questions')}
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setActivePolicy('about')}
                className="cursor-pointer hover:text-slate-800 hover:underline"
              >
                {pickText(language, 'हमारे बारे में', 'About Us')}
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="cursor-pointer hover:text-slate-800 hover:underline"
              >
                {pickText(language, 'गोपनीयता नीति', 'Privacy Policy')}
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('disclaimer')}
                className="cursor-pointer hover:text-slate-800 hover:underline"
              >
                {pickText(language, 'अस्वीकरण', 'Disclaimer')}
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('contact')}
                className="cursor-pointer hover:text-slate-800 hover:underline"
              >
                {pickText(language, 'संपर्क करें', 'Contact Us')}
              </button>
            </div>
            <span>
              © {new Date().getFullYear()} {formatSiteName(language, settings.siteName)}
            </span>
          </div>
        </div>
      </footer>

      {view !== 'quiz' && (
        <AdSlot
          settings={settings}
          language={language}
          placement="sticky-mobile"
          activeExam={selectedExam}
        />
      )}

      {activePolicy && (
        <PolicyModal
          page={activePolicy}
          settings={settings}
          language={language}
          onClose={() => setActivePolicy(null)}
        />
      )}

      {bannerPdfExam !== null && (
        <PdfBuilderModal
          allQuizzes={allQuizzes}
          settings={settings}
          language={language}
          initialSource="pyq"
          initialSubject="सभी"
          initialExam={bannerPdfExam}
          initialPrice={bannerPdfExam === 'all' || bannerPdfExam === 'railway' ? 49 : 39}
          onClose={() => setBannerPdfExam(null)}
        />
      )}
    </div>
  );
}
