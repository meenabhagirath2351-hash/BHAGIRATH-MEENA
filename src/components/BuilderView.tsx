import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { Check, Copy, Download, Plus, Trash2, Upload } from 'lucide-react';
import { EXAM_PROFILES } from '../data/exams';
import { EXAM_EN } from '../data/translationsEn';
import {
  DifficultyLevel,
  ExamId,
  LanguageMode,
  OwnerSettings,
  Question,
  Quiz,
  QuizCategory,
} from '../types';
import { formatCategory, formatDifficulty, pickText } from '../utils/i18n';
import { BannerAdManager } from './BannerAdManager';
import { LanguageSwitcher } from './LanguageSwitcher';

interface BuilderViewProps {
  customQuizzes: Quiz[];
  settings: OwnerSettings;
  language: LanguageMode;
  onLanguageChange: (lang: LanguageMode) => void;
  onSaveCustomQuizzes: (next: Quiz[]) => void;
  onSaveSettings: (next: OwnerSettings) => void;
  onStartQuiz: (quiz: Quiz) => void;
}

const CATEGORIES: QuizCategory[] = [
  'सामान्य ज्ञान',
  'विज्ञान',
  'इतिहास व संविधान',
  'करेंट अफेयर्स',
  'गणित व रीजनिंग',
];

const DIFFICULTIES: DifficultyLevel[] = ['आसान', 'मध्यम', 'कठिन'];

export function BuilderView({
  customQuizzes,
  settings,
  language,
  onLanguageChange,
  onSaveCustomQuizzes,
  onSaveSettings,
  onStartQuiz,
}: BuilderViewProps) {
  const [quizTitle, setQuizTitle] = useState('');
  const [quizTitleEn, setQuizTitleEn] = useState('');
  const [category, setCategory] = useState<QuizCategory>('सामान्य ज्ञान');
  const [selectedExamId, setSelectedExamId] =
    useState<Exclude<ExamId, 'all'>>('ssc');
  const [targetExams, setTargetExams] = useState('SSC (GD / CHSL / CGL)');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('मध्यम');
  const [durationMinutes, setDurationMinutes] = useState(5);
  const [marksPerQuestion, setMarksPerQuestion] = useState(2);
  const [negativeMarkPerQuestion, setNegativeMarkPerQuestion] = useState(0.25);
  const [isPYQ, setIsPYQ] = useState(false);
  const [paperYear, setPaperYear] = useState('2024');
  const [paperShift, setPaperShift] = useState('');

  const [selectedQuizId, setSelectedQuizId] = useState<string>(
    customQuizzes[0]?.id ?? '',
  );
  const [qText, setQText] = useState('');
  const [qTextEn, setQTextEn] = useState('');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [opt0En, setOpt0En] = useState('');
  const [opt1En, setOpt1En] = useState('');
  const [opt2En, setOpt2En] = useState('');
  const [opt3En, setOpt3En] = useState('');
  const [correctIndex, setCorrectIndex] = useState<0 | 1 | 2 | 3>(0);
  const [explanation, setExplanation] = useState('');
  const [explanationEn, setExplanationEn] = useState('');

  const [draftSettings, setDraftSettings] = useState<OwnerSettings>(settings);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const flashNotice = (msg: string) => {
    setError(null);
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3200);
  };

  const handleDownloadAdsTxt = () => {
    const raw = draftSettings.adsenseClientId.trim();
    const match = raw.match(/^(?:ca-)?(pub-\d{10,20})$/);
    if (!match) {
      setError(
        pickText(
          language,
          'कृपया पहले सही AdSense Publisher ID भरें (उदाहरण: ca-pub-1234567890123456)।',
          'Please enter a valid AdSense Publisher ID first (e.g. ca-pub-1234567890123456).',
        ),
      );
      return;
    }
    const content = `google.com, ${match[1]}, DIRECT, f08c47fec0942fa0\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ads.txt';
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(
      pickText(
        language,
        'ads.txt डाउनलोड हो गई — इसे अपनी वेबसाइट के रूट फ़ोल्डर में अपलोड करें।',
        'ads.txt downloaded — upload it to your website root folder.',
      ),
    );
  };

  const handleCopyAdsenseScript = async () => {
    const client = draftSettings.adsenseClientId.trim() || 'ca-pub-XXXXXXXXXXXXXXXX';
    const snippet = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 2200);
      flashNotice(
        pickText(
          language,
          'AdSense <head> स्क्रिप्ट कॉपी हो गई!',
          'AdSense <head> script copied!',
        ),
      );
    } catch {
      setError(
        pickText(
          language,
          'क्लिपबोर्ड कॉपी नहीं हो सका।',
          'Could not copy to clipboard.',
        ),
      );
    }
  };

  const handleCreateQuiz = (e: FormEvent) => {
    e.preventDefault();
    if (!quizTitle.trim()) {
      setError(
        pickText(
          language,
          'कृपया नए मॉक टेस्ट का नाम लिखें।',
          'Please enter a quiz title.',
        ),
      );
      return;
    }
    const newQuiz: Quiz = {
      id: `custom-${Date.now()}`,
      title: quizTitle.trim(),
      titleEn: quizTitleEn.trim() || undefined,
      category,
      targetExams: targetExams.trim() || 'Competitive Exams',
      exams: [selectedExamId],
      difficulty,
      durationMinutes: Math.max(1, Number(durationMinutes) || 5),
      marksPerQuestion: Math.max(1, Number(marksPerQuestion) || 1),
      negativeMarkPerQuestion: Math.max(0, Number(negativeMarkPerQuestion) || 0),
      description: 'आपके द्वारा जोड़ा गया कस्टम द्विभाषी मॉक टेस्ट।',
      descriptionEn: 'Custom bilingual mock test created by you.',
      isCustom: true,
      isPYQ,
      paperYear: isPYQ ? Number(paperYear) || undefined : undefined,
      paperShift: isPYQ && paperShift.trim() ? paperShift.trim() : undefined,
      questions: [],
    };
    const next = [newQuiz, ...customQuizzes];
    onSaveCustomQuizzes(next);
    setSelectedQuizId(newQuiz.id);
    setQuizTitle('');
    setQuizTitleEn('');
    setPaperShift('');
    flashNotice(
      pickText(
        language,
        'नया टेस्ट सेट बन गया। अब नीचे से इसमें प्रश्न जोड़ें।',
        'Quiz created! Now add questions below.',
      ),
    );
  };

  const handleAddQuestion = (e: FormEvent) => {
    e.preventDefault();
    const targetId = selectedQuizId || customQuizzes[0]?.id;
    if (!targetId) {
      setError(
        pickText(
          language,
          'पहले ऊपर से एक नया टेस्ट सेट बनाएं।',
          'Please create a quiz set above first.',
        ),
      );
      return;
    }
    if (!qText.trim() || !opt0.trim() || !opt1.trim() || !opt2.trim() || !opt3.trim()) {
      setError(
        pickText(
          language,
          'कृपया हिंदी प्रश्न और चारों विकल्प भरें।',
          'Please fill in the question and all 4 options.',
        ),
      );
      return;
    }

    const hasEnOptions =
      opt0En.trim() && opt1En.trim() && opt2En.trim() && opt3En.trim();

    const newQ: Question = {
      id: `cq-${Date.now()}`,
      text: qText.trim(),
      textEn: qTextEn.trim() || undefined,
      options: [opt0.trim(), opt1.trim(), opt2.trim(), opt3.trim()],
      optionsEn: hasEnOptions
        ? [opt0En.trim(), opt1En.trim(), opt2En.trim(), opt3En.trim()]
        : undefined,
      correctIndex,
      explanation: explanation.trim() || 'सही विकल्प ऊपर चिह्नित किया गया है।',
      explanationEn: explanationEn.trim() || undefined,
    };

    const next = customQuizzes.map((qz) =>
      qz.id === targetId ? { ...qz, questions: [...qz.questions, newQ] } : qz,
    );
    onSaveCustomQuizzes(next);
    setQText('');
    setQTextEn('');
    setOpt0('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
    setOpt0En('');
    setOpt1En('');
    setOpt2En('');
    setOpt3En('');
    setCorrectIndex(0);
    setExplanation('');
    setExplanationEn('');
    flashNotice(
      pickText(
        language,
        'प्रश्न सफलतापूर्वक जोड़ दिया गया!',
        'Question added successfully!',
      ),
    );
  };

  const handleDeleteQuiz = (id: string) => {
    const next = customQuizzes.filter((q) => q.id !== id);
    onSaveCustomQuizzes(next);
    if (selectedQuizId === id) {
      setSelectedQuizId(next[0]?.id ?? '');
    }
    flashNotice(
      pickText(language, 'कस्टम टेस्ट हटाया गया।', 'Custom quiz deleted.'),
    );
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(customQuizzes, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'parikshasetu-custom-quizzes.json';
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(
      pickText(language, 'JSON बैकअप डाउनलोड हो गया।', 'JSON backup downloaded.'),
    );
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed)) {
        throw new Error('Invalid format');
      }
      const valid = parsed.filter(
        (item): item is Quiz =>
          item &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          Array.isArray(item.questions),
      );
      if (valid.length === 0) {
        setError(
          pickText(
            language,
            'इस फ़ाइल में कोई मान्य क्विज़ नहीं मिला।',
            'No valid quizzes found in this file.',
          ),
        );
        return;
      }
      const merged = [
        ...valid.map((item) => ({ ...item, isCustom: true })),
        ...customQuizzes,
      ];
      onSaveCustomQuizzes(merged);
      setSelectedQuizId(merged[0].id);
      flashNotice(
        pickText(
          language,
          `${valid.length} क्विज़ इम्पोर्ट हो गए।`,
          `Imported ${valid.length} quizzes.`,
        ),
      );
    } catch {
      setError(
        pickText(
          language,
          'JSON फ़ाइल पढ़ी नहीं जा सकी। सही बैकअप फ़ाइल चुनें।',
          'Could not read JSON file. Please pick a valid backup.',
        ),
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveSettingsSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      ...draftSettings,
      siteName: draftSettings.siteName.trim() || 'परीक्षासेतु',
    });
    flashNotice(
      pickText(language, 'वेबसाइट सेटिंग्स सहेजी गईं।', 'Settings saved.'),
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {pickText(
              language,
              'नए सवाल जोड़ें और वेबसाइट सेटिंग्स',
              'Add Questions & Site Settings',
            )}
          </h1>
          <p className="mt-2 text-base text-slate-600">
            {pickText(
              language,
              'बिना कोडिंग के अपने हिंदी और English दोनों भाषाओं में मॉक टेस्ट जोड़ें, बैकअप लें और कमाई के लिंक अपडेट करें।',
              'Create bilingual Hindi + English mock tests, back them up as JSON, and manage monetization links without coding.',
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <LanguageSwitcher language={language} onChange={onLanguageChange} compact />
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <Upload className="h-4 w-4" />
            {pickText(language, 'JSON इम्पोर्ट', 'Import JSON')}
          </button>
          <button
            type="button"
            disabled={customQuizzes.length === 0}
            onClick={handleExportJson}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            {pickText(language, 'JSON बैकअप', 'Export JSON')}
          </button>
        </div>
      </div>

      {notice && (
        <div className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <Check className="h-4 w-4 shrink-0" />
          {notice}
        </div>
      )}
      {error && (
        <div className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
          {error}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <form
            onSubmit={handleCreateQuiz}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {pickText(language, '1. नया मॉक टेस्ट सेट बनाएं', '1. Create a New Test Set')}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(language, 'टेस्ट का नाम (हिंदी)', 'Test Title (Hindi)')}
                </label>
                <input
                  type="text"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  placeholder="उदाहरण: UP Police हिंदी व GK प्रैक्टिस सेट 2"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(
                    language,
                    'टेस्ट का नाम (English — वैकल्पिक)',
                    'Test Title (English — optional)',
                  )}
                </label>
                <input
                  type="text"
                  value={quizTitleEn}
                  onChange={(e) => setQuizTitleEn(e.target.value)}
                  placeholder="e.g. UP Police Hindi & GK Practice Set 2"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(language, 'विषय', 'Subject')}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as QuizCategory)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {formatCategory(language, cat)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(language, 'स्तर', 'Difficulty')}
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  {DIFFICULTIES.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {formatDifficulty(language, lvl)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(language, 'समय (मिनट)', 'Duration (min)')}
                </label>
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(language, 'प्रति प्रश्न अंक', 'Marks per question')}
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={marksPerQuestion}
                  onChange={(e) => setMarksPerQuestion(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(
                    language,
                    'नेगेटिव मार्क (गलत उत्तर पर)',
                    'Negative mark (per wrong)',
                  )}
                </label>
                <input
                  type="number"
                  min={0}
                  max={5}
                  step={0.01}
                  value={negativeMarkPerQuestion}
                  onChange={(e) =>
                    setNegativeMarkPerQuestion(Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-slate-900 tabular-nums"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(
                    language,
                    'मुख्य परीक्षा चुनें (उसी के टैब में दिखेगा)',
                    'Target exam (shown under its tab)',
                  )}
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <select
                    value={selectedExamId}
                    onChange={(e) => {
                      const nextId = e.target.value as Exclude<ExamId, 'all'>;
                      setSelectedExamId(nextId);
                      const profile = EXAM_PROFILES.find((p) => p.id === nextId);
                      if (profile) {
                        setTargetExams(profile.name);
                        setMarksPerQuestion(profile.defaultMarksPerQuestion);
                        setNegativeMarkPerQuestion(profile.defaultNegativeMarking);
                      }
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                  >
                    {EXAM_PROFILES.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {language === 'en' ? EXAM_EN[ex.id]?.name || ex.name : ex.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={targetExams}
                    onChange={(e) => setTargetExams(e.target.value)}
                    placeholder="Exam label"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={isPYQ}
                    onChange={(e) => setIsPYQ(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-blue-700"
                  />
                  {pickText(
                    language,
                    'यह पिछले साल का पेपर (PYQ) है',
                    'Mark as Previous Year Paper (PYQ)',
                  )}
                </label>

                {isPYQ && (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="number"
                      min={1990}
                      max={2030}
                      value={paperYear}
                      onChange={(e) => setPaperYear(e.target.value)}
                      placeholder={pickText(language, 'वर्ष (उदा. 2024)', 'Year (e.g. 2024)')}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 tabular-nums"
                    />
                    <input
                      type="text"
                      value={paperShift}
                      onChange={(e) => setPaperShift(e.target.value)}
                      placeholder={pickText(
                        language,
                        'शिफ्ट (उदा. Shift 1 / Morning)',
                        'Shift (e.g. Shift 1 / Morning)',
                      )}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                    />
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              {pickText(language, 'टेस्ट सेट बनाएं', 'Create Test Set')}
            </button>
          </form>

          <form
            onSubmit={handleAddQuestion}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {pickText(
                language,
                '2. टेस्ट सेट में नया प्रश्न जोड़ें (हिंदी + English)',
                '2. Add Bilingual Question (Hindi + English)',
              )}
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(
                    language,
                    'कौन-से टेस्ट में जोड़ना है?',
                    'Select target test set',
                  )}
                </label>
                <select
                  value={selectedQuizId}
                  onChange={(e) => setSelectedQuizId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  {customQuizzes.length === 0 ? (
                    <option value="">
                      {pickText(
                        language,
                        'पहले ऊपर एक नया टेस्ट सेट बनाएं',
                        'Create a test set above first',
                      )}
                    </option>
                  ) : (
                    customQuizzes.map((qz) => (
                      <option key={qz.id} value={qz.id}>
                        {language === 'en' ? qz.titleEn || qz.title : qz.title} (
                        {qz.questions.length} Q)
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    प्रश्न (हिंदी) *
                  </label>
                  <textarea
                    rows={2}
                    value={qText}
                    onChange={(e) => setQText(e.target.value)}
                    placeholder="जैसे: भारत की राजधानी कहाँ है?"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Question (English — optional)
                  </label>
                  <textarea
                    rows={2}
                    value={qTextEn}
                    onChange={(e) => setQTextEn(e.target.value)}
                    placeholder="e.g. What is the capital of India?"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-slate-700">
                  {pickText(language, 'विकल्प (हिंदी) *', 'Options (Hindi) *')}
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={opt0}
                    onChange={(e) => setOpt0(e.target.value)}
                    placeholder="विकल्प A"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    value={opt1}
                    onChange={(e) => setOpt1(e.target.value)}
                    placeholder="विकल्प B"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    value={opt2}
                    onChange={(e) => setOpt2(e.target.value)}
                    placeholder="विकल्प C"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    value={opt3}
                    onChange={(e) => setOpt3(e.target.value)}
                    placeholder="विकल्प D"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-slate-700">
                  Options (English — optional)
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={opt0En}
                    onChange={(e) => setOpt0En(e.target.value)}
                    placeholder="Option A (EN)"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    value={opt1En}
                    onChange={(e) => setOpt1En(e.target.value)}
                    placeholder="Option B (EN)"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    value={opt2En}
                    onChange={(e) => setOpt2En(e.target.value)}
                    placeholder="Option C (EN)"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    value={opt3En}
                    onChange={(e) => setOpt3En(e.target.value)}
                    placeholder="Option D (EN)"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  {pickText(language, 'सही विकल्प चुनें', 'Correct Option')}
                </label>
                <div className="flex items-center gap-2">
                  {(['A', 'B', 'C', 'D'] as const).map((lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setCorrectIndex(idx as 0 | 1 | 2 | 3)}
                      className={`h-10 w-12 cursor-pointer rounded-lg border font-mono text-sm font-semibold transition-colors ${
                        correctIndex === idx
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    व्याख्या (हिंदी — वैकल्पिक)
                  </label>
                  <textarea
                    rows={2}
                    value={explanation}
                    onChange={(e) => setExplanation(e.target.value)}
                    placeholder="हिंदी स्पष्टीकरण..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Explanation (English — optional)
                  </label>
                  <textarea
                    rows={2}
                    value={explanationEn}
                    onChange={(e) => setExplanationEn(e.target.value)}
                    placeholder="English explanation..."
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
            >
              <Plus className="h-4 w-4" />
              {pickText(language, 'प्रश्न जोड़ें', 'Add Question')}
            </button>
          </form>
        </div>

        {/* Right column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              {pickText(language, 'आपके कस्टम टेस्ट', 'Your Custom Tests')} (
              {customQuizzes.length})
            </h2>
            {customQuizzes.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">
                {pickText(
                  language,
                  'अभी कोई कस्टम टेस्ट नहीं बना है। बाईं ओर से नया टेस्ट सेट बनाएं।',
                  'No custom quizzes yet. Create one from the left panel.',
                )}
              </p>
            ) : (
              <div className="mt-4 divide-y divide-slate-100">
                {customQuizzes.map((qz) => (
                  <div
                    key={qz.id}
                    className="flex items-start justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-slate-900">
                        {language === 'en' ? qz.titleEn || qz.title : qz.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {formatCategory(language, qz.category)} · {qz.questions.length}{' '}
                        Q · {qz.durationMinutes} min
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {qz.questions.length > 0 && (
                        <button
                          type="button"
                          onClick={() => onStartQuiz(qz)}
                          className="cursor-pointer rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-50"
                        >
                          {pickText(language, 'चलाएं', 'Start')}
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={pickText(language, 'टेस्ट हटाएं', 'Delete test')}
                        onClick={() => handleDeleteQuiz(qz.id)}
                        className="cursor-pointer rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSaveSettingsSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {pickText(
                language,
                'कमाई व वेबसाइट सेटिंग्स',
                'Monetization & Site Settings',
              )}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {pickText(
                language,
                'ये लिंक आपकी साइट में लाइव अपडेट हो जाते हैं।',
                'These links update live across the portal.',
              )}
            </p>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {pickText(language, 'वेबसाइट का नाम', 'Website Name')}
                </label>
                <input
                  type="text"
                  value={draftSettings.siteName}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      siteName: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {pickText(language, 'Telegram चैनल लिंक', 'Telegram Channel URL')}
                </label>
                <input
                  type="url"
                  value={draftSettings.telegramUrl}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      telegramUrl: e.target.value,
                    }))
                  }
                  placeholder="https://t.me/yourchannel"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {pickText(
                    language,
                    'Razorpay / Cosmofeed ऑटो-अनलॉक लिंक (वैकल्पिक)',
                    'Razorpay / Cosmofeed Auto-Unlock URL (optional)',
                  )}
                </label>
                <input
                  type="url"
                  value={draftSettings.pdfStoreUrl}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      pdfStoreUrl: e.target.value,
                    }))
                  }
                  placeholder="https://rzp.io/l/your-pdf-link"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-3">
                <div>
                  <h3 className="text-xs font-bold text-emerald-950">
                    {pickText(
                      language,
                      'डायरेक्ट UPI QR से PDF बेचें (0% कमीशन)',
                      'Direct UPI QR Checkout (0% Fee)',
                    )}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-emerald-900/80">
                    {pickText(
                      language,
                      'अपना UPI ID डालने पर हर PDF पैक पर असली स्कैन करने वाला PhonePe/GPay/Paytm QR कोड अपने आप बन जाता है।',
                      'Enter your UPI ID to generate a real scannable PhonePe/GPay/Paytm QR code for every PDF pack.',
                    )}
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    {pickText(language, 'आपका UPI ID', 'Your UPI ID')}
                  </label>
                  <input
                    type="text"
                    value={draftSettings.upiId}
                    onChange={(e) =>
                      setDraftSettings((prev) => ({
                        ...prev,
                        upiId: e.target.value,
                      }))
                    }
                    placeholder="yourname@ybl"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {pickText(language, 'खाताधारक का नाम', 'Payee Name')}
                    </label>
                    <input
                      type="text"
                      value={draftSettings.upiPayeeName}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          upiPayeeName: e.target.value,
                        }))
                      }
                      placeholder={draftSettings.siteName || 'ParikshaSetu'}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {pickText(
                        language,
                        'WhatsApp नंबर (PDF भेजने हेतु)',
                        'WhatsApp No. (for PDF delivery)',
                      )}
                    </label>
                    <input
                      type="tel"
                      value={draftSettings.whatsappNumber}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value,
                        }))
                      }
                      placeholder="98XXXXXXXX"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Amazon Affiliate Tag ({pickText(language, 'वैकल्पिक', 'optional')})
                </label>
                <input
                  type="text"
                  value={draftSettings.affiliateTag}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      affiliateTag: e.target.value,
                    }))
                  }
                  placeholder="yourtag-21"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {pickText(
                    language,
                    'संपर्क ईमेल (Contact / AdSense के लिए)',
                    'Contact Email (for Contact page)',
                  )}
                </label>
                <input
                  type="email"
                  value={draftSettings.contactEmail}
                  onChange={(e) =>
                    setDraftSettings((prev) => ({
                      ...prev,
                      contactEmail: e.target.value,
                    }))
                  }
                  placeholder="yourname@gmail.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
              </div>

              <BannerAdManager
                draftSettings={draftSettings}
                language={language}
                onChange={setDraftSettings}
                onNotice={flashNotice}
                onError={(msg) => {
                  setNotice(null);
                  setError(msg);
                }}
              />

              <div className="border-t border-slate-200 pt-4">
                <h3 className="text-sm font-bold text-slate-900">
                  {pickText(
                    language,
                    'Google AdSense विज्ञापन सेटअप',
                    'Google AdSense Setup',
                  )}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {pickText(
                    language,
                    'विज्ञापन चलाकर कमाई के लिए AdSense से मिला ID यहाँ जोड़ें।',
                    'Paste your approved AdSense IDs below to activate real ads.',
                  )}
                </p>

                <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={draftSettings.showAdSlots}
                    onChange={(e) =>
                      setDraftSettings((prev) => ({
                        ...prev,
                        showAdSlots: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-slate-300 accent-blue-700"
                  />
                  {pickText(
                    language,
                    'वेबसाइट पर विज्ञापन स्थान दिखाएं',
                    'Show ad slots on website',
                  )}
                </label>

                <div className="mt-3 space-y-2.5">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      AdSense Publisher ID
                    </label>
                    <input
                      type="text"
                      value={draftSettings.adsenseClientId}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          adsenseClientId: e.target.value,
                        }))
                      }
                      placeholder="ca-pub-1234567890123456"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Home Top Slot ID
                      </label>
                      <input
                        type="text"
                        value={draftSettings.adSlotHomeTop}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            adSlotHomeTop: e.target.value,
                          }))
                        }
                        placeholder="0123456789"
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Home Bottom Slot ID
                      </label>
                      <input
                        type="text"
                        value={draftSettings.adSlotHome}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            adSlotHome: e.target.value,
                          }))
                        }
                        placeholder="1234567890"
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Result Slot ID
                      </label>
                      <input
                        type="text"
                        value={draftSettings.adSlotResult}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            adSlotResult: e.target.value,
                          }))
                        }
                        placeholder="2345678901"
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Notes Slot ID
                      </label>
                      <input
                        type="text"
                        value={draftSettings.adSlotNotes}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            adSlotNotes: e.target.value,
                          }))
                        }
                        placeholder="3456789012"
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs text-slate-900"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Footer Slot ID
                      </label>
                      <input
                        type="text"
                        value={draftSettings.adSlotFooter}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            adSlotFooter: e.target.value,
                          }))
                        }
                        placeholder="4567890123"
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleDownloadAdsTxt}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {pickText(language, 'ads.txt डाउनलोड', 'Download ads.txt')}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyAdsenseScript}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                    >
                      {copiedScript ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          {pickText(language, 'कॉपी हो गई', 'Copied')}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {pickText(language, 'स्क्रिप्ट कॉपी', 'Copy Head Code')}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 w-full cursor-pointer rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              {pickText(language, 'सेटिंग्स सेव करें', 'Save Settings')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
