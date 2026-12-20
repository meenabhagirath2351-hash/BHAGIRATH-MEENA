import { useMemo, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EXAM_PROFILES, getExamProfile } from '../data/exams';
import {
  ExamId,
  LanguageMode,
  OwnerSettings,
  Question,
  Quiz,
  QuizCategory,
} from '../types';
import { formatCategory, formatSiteName, getQuestionEn, pickText } from '../utils/i18n';

interface PdfBuilderModalProps {
  allQuizzes: Quiz[];
  settings: OwnerSettings;
  language: LanguageMode;
  initialSource: 'pyq' | 'all';
  initialSubject: 'सभी' | QuizCategory;
  initialExam?: ExamId;
  initialPrice?: number;
  onClose: () => void;
}

interface FlattenedQuestion {
  question: Question;
  sourceTitle: string;
  category: QuizCategory;
  year?: number;
  isPYQ?: boolean;
}

const SUBJECT_OPTIONS: ('सभी' | QuizCategory)[] = [
  'सभी',
  'सामान्य ज्ञान',
  'विज्ञान',
  'इतिहास व संविधान',
  'करेंट अफेयर्स',
  'गणित व रीजनिंग',
];

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function PdfBuilderModal({
  allQuizzes,
  settings,
  language,
  initialSource,
  initialSubject,
  initialExam = 'all',
  initialPrice = 29,
  onClose,
}: PdfBuilderModalProps) {
  const [source, setSource] = useState<'pyq' | 'all'>(initialSource);
  const [examFilter, setExamFilter] = useState<ExamId>(initialExam);
  const [subject, setSubject] = useState<'सभी' | QuizCategory>(initialSubject);
  const [pdfLang, setPdfLang] = useState<LanguageMode>(language);
  const [includeAnswers, setIncludeAnswers] = useState(true);
  const [includeExplanations, setIncludeExplanations] = useState(true);
  const [includeBranding, setIncludeBranding] = useState(true);
  const [priceLabel, setPriceLabel] = useState(
    initialPrice > 0 ? `₹${initialPrice}` : 'Free',
  );
  const [downloadedMsg, setDownloadedMsg] = useState(false);

  const items = useMemo<FlattenedQuestion[]>(() => {
    const out: FlattenedQuestion[] = [];
    for (const quiz of allQuizzes) {
      if (quiz.isFullTest) continue;
      if (source === 'pyq' && !quiz.isPYQ) continue;
      if (examFilter !== 'all' && !quiz.exams?.includes(examFilter)) continue;
      if (subject !== 'सभी' && quiz.category !== subject) continue;
      for (const q of quiz.questions) {
        out.push({
          question: q,
          sourceTitle: quiz.title,
          category: quiz.category,
          year: quiz.paperYear,
          isPYQ: quiz.isPYQ,
        });
      }
    }
    return out;
  }, [allQuizzes, source, examFilter, subject]);

  const selectedExamProfile =
    examFilter === 'all' ? undefined : getExamProfile(examFilter);
  const examPrefixHi = selectedExamProfile
    ? `${selectedExamProfile.shortName} · `
    : '';
  const examPrefixEn = selectedExamProfile
    ? `${selectedExamProfile.shortName} · `
    : '';

  const brandName = formatSiteName(pdfLang, settings.siteName);
  const bookletTitle =
    subject === 'सभी'
      ? source === 'pyq'
        ? pickText(
            pdfLang,
            `${examPrefixHi}पिछले साल के पेपर (PYQ) — संपूर्ण अर्काइव संकलन`,
            `${examPrefixEn}Previous Year Papers (PYQ) — Complete Archive`,
          )
        : pickText(
            pdfLang,
            `${examPrefixHi}संपूर्ण प्रश्न बैंक — सभी विषय`,
            `${examPrefixEn}Complete Question Bank — All Subjects`,
          )
      : source === 'pyq'
      ? pickText(
          pdfLang,
          `${examPrefixHi}${subject} — पिछले साल के पेपर (PYQ) प्रश्न बैंक`,
          `${examPrefixEn}${formatCategory('en', subject)} — Previous Year (PYQ) Question Bank`,
        )
      : pickText(
          pdfLang,
          `${examPrefixHi}${subject} — अभ्यास प्रश्न व हल PDF`,
          `${examPrefixEn}${formatCategory('en', subject)} — Practice Questions & Solutions PDF`,
        );

  const estimatedPages = Math.max(
    2,
    Math.ceil(items.length / (pdfLang === 'both' ? 5 : 7)) + (includeAnswers ? 1 : 0),
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPrintableHtml = () => {
    const safeBrand = escapeHtml(brandName);
    const safeTitle = escapeHtml(bookletTitle);
    const safePrice = escapeHtml(priceLabel.trim());
    const safeTelegram = escapeHtml(settings.telegramUrl || '');

    const qBlocks = items
      .map((item, idx) => {
        const q = item.question;
        const en = getQuestionEn(q.id);
        const qTextEn = q.textEn || en?.text || '';
        const qOptsEn = q.optionsEn || en?.options;
        const qExpEn = q.explanationEn || en?.explanation || '';
        const yearBadge = item.year ? ` (${item.year})` : '';

        const mainQ =
          pdfLang === 'en' ? qTextEn || q.text : q.text;
        const subQ =
          pdfLang === 'both' && qTextEn
            ? `<div class="q-sub">${escapeHtml(qTextEn)}</div>`
            : '';

        const optsHtml = q.options
          .map((opt, oi) => {
            const optEn = qOptsEn?.[oi] || '';
            const primary = pdfLang === 'en' ? optEn || opt : opt;
            const sub =
              pdfLang === 'both' && optEn && optEn.trim() !== opt.trim()
                ? ` <span class="opt-sub">/ ${escapeHtml(optEn)}</span>`
                : '';
            return `<div class="opt"><strong>${OPTION_LABELS[oi]}.</strong> ${escapeHtml(
              primary,
            )}${sub}</div>`;
          })
          .join('');

        const expHtml =
          includeAnswers && includeExplanations
            ? `<div class="exp"><strong>${
                pdfLang === 'en' ? 'Ans:' : 'उत्तर:'
              } ${OPTION_LABELS[q.correctIndex]}</strong> — ${escapeHtml(
                pdfLang === 'en' ? qExpEn || q.explanation : q.explanation,
              )}${
                pdfLang === 'both' && qExpEn
                  ? `<div class="exp-sub">${escapeHtml(qExpEn)}</div>`
                  : ''
              }</div>`
            : '';

        return `
          <div class="q-card">
            <div class="q-meta">Q${idx + 1} · ${escapeHtml(
              pdfLang === 'en' ? formatCategory('en', item.category) : item.category,
            )}${escapeHtml(yearBadge)}</div>
            <div class="q-text">${escapeHtml(mainQ)}</div>
            ${subQ}
            <div class="opts">${optsHtml}</div>
            ${expHtml}
          </div>`;
      })
      .join('\n');

    const answerKeyHtml = includeAnswers
      ? `<div class="answer-key">
          <h2>${pdfLang === 'en' ? 'Quick Answer Key' : 'त्वरित उत्तर कुंजी (Answer Key)'}</h2>
          <div class="key-grid">
            ${items
              .map(
                (item, idx) =>
                  `<div class="key-cell"><span>Q${idx + 1}</span><strong>${
                    OPTION_LABELS[item.question.correctIndex]
                  }</strong></div>`,
              )
              .join('')}
          </div>
        </div>`
      : '';

    const htmlDoc = `<!doctype html>
<html lang="${pdfLang === 'en' ? 'en' : 'hi'}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${safeTitle}</title>
<style>
  body { font-family: "Noto Sans Devanagari", system-ui, -apple-system, sans-serif; color: #0f172a; margin: 0; padding: 28px; background: #fff; line-height: 1.5; }
  .toolbar { background: #f1f5f9; padding: 12px 16px; border-radius: 8px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; }
  .toolbar button { background: #1d4ed8; color: #fff; border: 0; padding: 8px 16px; border-radius: 6px; font-weight: 600; cursor: pointer; }
  .cover { border-bottom: 2px solid #0f172a; padding-bottom: 16px; margin-bottom: 24px; }
  .brand-row { display: flex; justify-content: space-between; font-size: 13px; color: #1d4ed8; font-weight: 700; }
  h1 { margin: 8px 0 6px; font-size: 24px; }
  .meta { color: #475569; font-size: 13px; }
  .q-card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 14px; margin-bottom: 12px; page-break-inside: avoid; break-inside: avoid; }
  .q-meta { font-size: 11px; color: #64748b; margin-bottom: 4px; }
  .q-text { font-weight: 600; font-size: 15px; }
  .q-sub { font-size: 13px; color: #475569; margin-top: 2px; }
  .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 14px; margin-top: 8px; font-size: 13px; }
  .opt-sub { color: #64748b; font-size: 12px; }
  .exp { margin-top: 8px; padding-top: 8px; border-top: 1px dashed #cbd5e1; font-size: 12.5px; color: #334155; }
  .exp-sub { color: #64748b; margin-top: 2px; }
  .answer-key { margin-top: 24px; padding-top: 16px; border-top: 2px solid #0f172a; page-break-inside: avoid; }
  .key-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: 6px; margin-top: 10px; }
  .key-cell { border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px; text-align: center; font-size: 12px; display: flex; justify-content: space-between; }
  .footer { margin-top: 28px; border-top: 1px solid #e2e8f0; padding-top: 10px; font-size: 11px; color: #64748b; display: flex; justify-content: space-between; }
  @media print { .toolbar { display: none; } body { padding: 0; } }
</style>
</head>
<body>
  <div class="toolbar">
    <span><strong>${safeBrand}</strong> — Print / Save as PDF तैयार है</span>
    <button onclick="window.print()">Print / Save PDF</button>
  </div>
  <div class="cover">
    ${
      includeBranding
        ? `<div class="brand-row"><span>${safeBrand}</span>${
            safePrice ? `<span>MRP: ${safePrice}</span>` : ''
          }</div>`
        : ''
    }
    <h1>${safeTitle}</h1>
    <div class="meta">Total Questions: ${items.length} · ${
      source === 'pyq' ? 'Memory-Based Previous Year Questions' : 'PYQ + Practice Questions'
    }</div>
  </div>
  ${qBlocks}
  ${answerKeyHtml}
  ${
    includeBranding
      ? `<div class="footer"><span>© ${safeBrand}</span><span>${safeTelegram}</span></div>`
      : ''
  }
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const subjectSlug =
      subject === 'सभी' ? 'all-subjects' : subject.replace(/\s+/g, '-');
    const examSlug = examFilter === 'all' ? 'all-exams' : examFilter;
    a.href = url;
    a.download = `${source}-${examSlug}-${subjectSlug}.html`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedMsg(true);
    window.setTimeout(() => setDownloadedMsg(false), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-builder-title"
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
        {/* Top controls bar (hidden when printing) */}
        <div className="pdf-no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <h2 id="pdf-builder-title" className="text-lg font-bold text-slate-900">
              {pickText(
                language,
                'विषयवार PYQ PDF बनाएं (बेचने के लिए तैयार)',
                'Subject-Wise PYQ PDF Builder (Ready to Sell)',
              )}
            </h2>
            <p className="text-xs text-slate-600 tabular-nums">
              {items.length} {pickText(language, 'प्रश्न शामिल', 'questions included')} · ~
              {estimatedPages} {pickText(language, 'पृष्ठ', 'pages')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={items.length === 0}
              onClick={handleDownloadPrintableHtml}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              {downloadedMsg
                ? pickText(language, 'डाउनलोड हो गया!', 'Downloaded!')
                : pickText(language, 'बुकलेट फ़ाइल डाउनलोड', 'Download Booklet')}
            </button>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={handlePrint}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-40 whitespace-nowrap"
            >
              <Printer className="h-4 w-4" />
              {pickText(language, 'प्रिंट / Save PDF', 'Print / Save PDF')}
            </button>
            <button
              type="button"
              aria-label={pickText(language, 'बंद करें', 'Close')}
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filter bar (hidden when printing) */}
        <div className="pdf-no-print grid grid-cols-1 gap-3 border-b border-slate-200 bg-white px-5 py-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              {pickText(language, 'प्रश्न स्रोत', 'Source')}
            </label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value as 'pyq' | 'all')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
            >
              <option value="pyq">
                {pickText(language, 'केवल पिछले साल के पेपर (PYQ)', 'Previous Year Only (PYQ)')}
              </option>
              <option value="all">
                {pickText(language, 'सभी प्रश्न (PYQ + प्रैक्टिस)', 'All Questions (PYQ + Practice)')}
              </option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              {pickText(language, 'परीक्षा चुनें', 'Exam')}
            </label>
            <select
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value as ExamId)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
            >
              <option value="all">
                {pickText(language, 'सभी परीक्षाएं (2018–26)', 'All Exams (2018–26)')}
              </option>
              {EXAM_PROFILES.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.shortName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              {pickText(language, 'विषय चुनें', 'Subject')}
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value as 'सभी' | QuizCategory)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
            >
              {SUBJECT_OPTIONS.map((sub) => (
                <option key={sub} value={sub}>
                  {formatCategory(language, sub)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              {pickText(language, 'PDF भाषा', 'PDF Language')}
            </label>
            <select
              value={pdfLang}
              onChange={(e) => setPdfLang(e.target.value as LanguageMode)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900"
            >
              <option value="both">हिंदी + English (दोनों)</option>
              <option value="hi">केवल हिंदी</option>
              <option value="en">English Only</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              {pickText(language, 'कवर पर दाम टैग', 'Cover Price Tag')}
            </label>
            <input
              type="text"
              value={priceLabel}
              onChange={(e) => setPriceLabel(e.target.value)}
              placeholder="₹29"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-5 flex flex-wrap items-center gap-5 pt-1 text-xs text-slate-700">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={includeAnswers}
                onChange={(e) => setIncludeAnswers(e.target.checked)}
                className="h-3.5 w-3.5 accent-blue-700"
              />
              {pickText(language, 'उत्तर कुंजी शामिल करें', 'Include Answer Key')}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={includeExplanations}
                disabled={!includeAnswers}
                onChange={(e) => setIncludeExplanations(e.target.checked)}
                className="h-3.5 w-3.5 accent-blue-700 disabled:opacity-40"
              />
              {pickText(language, 'व्याख्या (Solution) शामिल करें', 'Include Explanations')}
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={includeBranding}
                onChange={(e) => setIncludeBranding(e.target.checked)}
                className="h-3.5 w-3.5 accent-blue-700"
              />
              {pickText(
                language,
                'वेबसाइट का नाम व Telegram फ़ुटर जोड़ें',
                'Add site brand & Telegram footer',
              )}
            </label>
          </div>
        </div>

        {/* Live Printable PDF Preview Sheet */}
        <div className="flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-8">
          <div
            id="pdf-print-sheet"
            className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 sm:p-10 shadow-sm"
          >
            {items.length === 0 ? (
              <div className="py-16 text-center text-sm text-slate-600">
                {pickText(
                  language,
                  'इस फ़िल्टर में अभी कोई प्रश्न नहीं है। ऊपर से "सभी प्रश्न" या दूसरा विषय चुनें।',
                  'No questions match this filter. Try switching source to "All Questions" or another subject.',
                )}
              </div>
            ) : (
              <>
                {/* Booklet Header */}
                <div className="border-b-2 border-slate-900 pb-4">
                  {includeBranding && (
                    <div className="flex items-center justify-between text-xs font-bold text-blue-700">
                      <span>{brandName}</span>
                      {priceLabel.trim() && (
                        <span className="font-mono text-slate-800">
                          MRP: {priceLabel.trim()}
                        </span>
                      )}
                    </div>
                  )}
                  <h3 className="mt-2 text-2xl font-bold leading-snug text-slate-900">
                    {bookletTitle}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 tabular-nums">
                    {items.length}{' '}
                    {pickText(pdfLang, 'प्रश्न', 'Questions')} ·{' '}
                    {source === 'pyq'
                      ? pickText(
                          pdfLang,
                          'मेमोरी-आधारित पिछले साल के पेपर',
                          'Memory-based Previous Year Papers',
                        )
                      : pickText(
                          pdfLang,
                          'PYQ + प्रैक्टिस संकलन',
                          'PYQ + Practice Compilation',
                        )}
                  </p>
                </div>

                {/* Questions */}
                <div className="mt-6 space-y-4">
                  {items.map((item, idx) => {
                    const q = item.question;
                    const en = getQuestionEn(q.id);
                    const qTextEn = q.textEn || en?.text || '';
                    const qOptsEn = q.optionsEn || en?.options;
                    const qExpEn = q.explanationEn || en?.explanation || '';

                    return (
                      <div
                        key={`${q.id}-${idx}`}
                        className="pdf-question-block rounded-lg border border-slate-200 p-4"
                      >
                        <div className="text-[11px] font-medium text-slate-500 tabular-nums">
                          Q{idx + 1} ·{' '}
                          {pdfLang === 'en'
                            ? formatCategory('en', item.category)
                            : item.category}
                          {item.year ? ` (${item.year})` : ''}
                        </div>

                        <div className="mt-1 text-sm font-semibold leading-snug text-slate-900">
                          {pdfLang === 'en' ? qTextEn || q.text : q.text}
                        </div>
                        {pdfLang === 'both' && qTextEn && (
                          <div className="mt-0.5 text-xs text-slate-600">
                            {qTextEn}
                          </div>
                        )}

                        <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs text-slate-800">
                          {q.options.map((opt, oi) => {
                            const optEn = qOptsEn?.[oi] || '';
                            const primary = pdfLang === 'en' ? optEn || opt : opt;
                            return (
                              <div key={`${q.id}-pdf-o-${oi}`}>
                                <strong className="font-mono">
                                  {OPTION_LABELS[oi]}.
                                </strong>{' '}
                                {primary}
                                {pdfLang === 'both' &&
                                  optEn &&
                                  optEn.trim() !== opt.trim() && (
                                    <span className="text-slate-500">
                                      {' '}
                                      / {optEn}
                                    </span>
                                  )}
                              </div>
                            );
                          })}
                        </div>

                        {includeAnswers && includeExplanations && (
                          <div className="mt-2.5 border-t border-dashed border-slate-200 pt-2 text-xs text-slate-700">
                            <span className="font-semibold text-emerald-800">
                              {pdfLang === 'en' ? 'Ans' : 'उत्तर'}:{' '}
                              {OPTION_LABELS[q.correctIndex]}
                            </span>{' '}
                            —{' '}
                            {pdfLang === 'en'
                              ? qExpEn || q.explanation
                              : q.explanation}
                            {pdfLang === 'both' && qExpEn && (
                              <div className="mt-0.5 text-[11px] text-slate-500">
                                {qExpEn}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Quick Answer Key Table */}
                {includeAnswers && (
                  <div className="pdf-question-block mt-8 border-t-2 border-slate-900 pt-4">
                    <h4 className="text-base font-bold text-slate-900">
                      {pdfLang === 'en'
                        ? 'Quick Answer Key'
                        : 'त्वरित उत्तर कुंजी (Answer Key)'}
                    </h4>
                    <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-8">
                      {items.map((item, idx) => (
                        <div
                          key={`${item.question.id}-key-${idx}`}
                          className="flex items-center justify-between rounded border border-slate-300 px-2 py-1 font-mono text-xs tabular-nums"
                        >
                          <span className="text-slate-500">Q{idx + 1}</span>
                          <span className="font-bold text-slate-900">
                            {OPTION_LABELS[item.question.correctIndex]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {includeBranding && (
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] text-slate-500">
                    <span>© {brandName}</span>
                    {settings.telegramUrl && <span>{settings.telegramUrl}</span>}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
