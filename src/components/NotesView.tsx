import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, FileDown, FileText, X } from 'lucide-react';
import { PYQ_PDF_PACKS, PyqPdfPack } from '../data/pdfCatalog';
import { EXAM_UPDATES, RECOMMENDED_BOOKS, STUDY_NOTES } from '../data/resources';
import { BOOK_EN, NOTE_EN, UPDATE_EN } from '../data/translationsEn';
import {
  ExamId,
  LanguageMode,
  OwnerSettings,
  Quiz,
  QuizCategory,
  StudyNote,
} from '../types';
import { formatCategory, pickText } from '../utils/i18n';
import { AdSlot } from './AdSlot';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PdfBuilderModal } from './PdfBuilderModal';
import { UpiPayModal } from './UpiPayModal';

interface NotesViewProps {
  allQuizzes: Quiz[];
  settings: OwnerSettings;
  language: LanguageMode;
  onLanguageChange: (lang: LanguageMode) => void;
  onOpenBuilder: () => void;
}

type PdfFilterKey = 'सभी' | QuizCategory | 'ऑल-ईयर अर्काइव';

const PDF_FILTERS: PdfFilterKey[] = [
  'सभी',
  'ऑल-ईयर अर्काइव',
  'सामान्य ज्ञान',
  'विज्ञान',
  'इतिहास व संविधान',
  'गणित व रीजनिंग',
  'करेंट अफेयर्स',
];

export function NotesView({
  allQuizzes,
  settings,
  language,
  onLanguageChange,
  onOpenBuilder,
}: NotesViewProps) {
  const [previewNote, setPreviewNote] = useState<StudyNote | null>(null);
  const [pdfFilter, setPdfFilter] = useState<PdfFilterKey>('सभी');
  const [pdfModalConfig, setPdfModalConfig] = useState<{
    source: 'pyq' | 'all';
    subject: 'सभी' | QuizCategory;
    exam?: ExamId;
    price: number;
  } | null>(null);
  const [upiModal, setUpiModal] = useState<{ title: string; amount: number } | null>(
    null,
  );

  const visiblePacks = useMemo(() => {
    if (pdfFilter === 'सभी') return PYQ_PDF_PACKS;
    if (pdfFilter === 'ऑल-ईयर अर्काइव') {
      return PYQ_PDF_PACKS.filter(
        (pack) =>
          pack.subject === 'ऑल-ईयर अर्काइव' || pack.subject === 'कॉम्बो पैक',
      );
    }
    return PYQ_PDF_PACKS.filter(
      (pack) => pack.subject === pdfFilter || pack.subject === 'कॉम्बो पैक',
    );
  }, [pdfFilter]);

  const countQuestionsForPack = (pack: PyqPdfPack): number => {
    let total = 0;
    const examFilter = pack.generatorFilter.exam ?? 'all';
    for (const qz of allQuizzes) {
      if (qz.isFullTest) continue;
      if (pack.generatorFilter.source === 'pyq' && !qz.isPYQ) continue;
      if (examFilter !== 'all' && !qz.exams?.includes(examFilter)) continue;
      if (
        pack.generatorFilter.subject !== 'सभी' &&
        qz.category !== pack.generatorFilter.subject
      ) {
        continue;
      }
      total += qz.questions.length;
    }
    return total;
  };

  const handleBuyOrOpenNote = (note: StudyNote) => {
    if (note.price === 0) {
      setPreviewNote(note);
      return;
    }
    const noteTitle =
      language === 'en' && NOTE_EN[note.id] ? NOTE_EN[note.id].title : note.title;
    if (settings.upiId.trim().includes('@')) {
      setUpiModal({ title: noteTitle, amount: note.price });
      return;
    }
    if (settings.pdfStoreUrl.trim()) {
      const anchor = document.createElement('a');
      anchor.href = settings.pdfStoreUrl.trim();
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
      return;
    }
    setPreviewNote(note);
  };

  const handleBuyPdfPack = (pack: PyqPdfPack) => {
    const packTitle = language === 'en' ? pack.titleEn : pack.title;
    if (settings.upiId.trim().includes('@')) {
      setUpiModal({ title: packTitle, amount: pack.price });
      return;
    }
    if (settings.pdfStoreUrl.trim()) {
      const anchor = document.createElement('a');
      anchor.href = settings.pdfStoreUrl.trim();
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
      return;
    }
    setUpiModal({ title: packTitle, amount: pack.price });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {pickText(
              language,
              'विषयवार PYQ PDF स्टोर और नोट्स',
              'Subject-Wise PYQ PDF Store & Notes',
            )}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            {pickText(
              language,
              'पिछले साल के पेपरों का विषयवार द्विभाषी PDF एक क्लिक में तैयार करें, प्रिंट/डाउनलोड करें और ₹19–₹49 में बेचें।',
              'Generate print-ready subject-wise bilingual PYQ PDFs in one click and sell them directly via your UPI or Razorpay link.',
            )}
          </p>
        </div>

        <LanguageSwitcher language={language} onChange={onLanguageChange} compact />
      </div>

      {/* Prominent PDF Generator Callout */}
      <section className="mt-8 flex flex-col gap-5 rounded-xl border border-blue-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-700">
            {pickText(
              language,
              'बिल्ट-इन PDF बुकलेट मेकर',
              'Built-in PDF Booklet Maker',
            )}
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            {pickText(
              language,
              'अपनी ब्रांडिंग के साथ विषयवार PYQ PDF अभी बनाएं',
              'Create Branded Subject-Wise PYQ PDFs Now',
            )}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {pickText(
              language,
              'विषय, भाषा (हिंदी / English / दोनों), उत्तर कुंजी, व्याख्या और कवर मूल्य टैग चुनकर तुरंत प्रिंट-रेडी या डाउनलोड योग्य बुकलेट निकालें।',
              'Choose subject, language (Hindi / English / Both), answer key, solutions, and cover MRP to export a ready-to-sell booklet.',
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              setPdfModalConfig({ source: 'pyq', subject: 'सभी', price: 49 })
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
          >
            <FileDown className="h-4 w-4" />
            {pickText(language, 'PYQ PDF बनाएं', 'Generate PYQ PDF')}
          </button>
        </div>
      </section>

      {/* Subject-wise Previous Year Paper PDF Store */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {pickText(
                language,
                'पिछले साल के पेपर — विषयवार PDF पैक',
                'Previous Year Papers — Subject-Wise PDF Packs',
              )}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {pickText(
                language,
                'इन पैक को बेचने के लिए "सवाल जोड़ें" टैब में अपना Razorpay/UPI पेमेंट लिंक जोड़ें।',
                'Add your Razorpay/UPI payment URL in Settings to connect the Buy buttons.',
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenBuilder}
            className="cursor-pointer text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline self-start md:self-auto"
          >
            {pickText(language, 'UPI/Razorpay लिंक जोड़ें', 'Add UPI/Razorpay link')}
          </button>
        </div>

        {/* Subject filter tabs */}
        <div className="mt-5 flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/70 p-1 w-fit max-w-full">
          {PDF_FILTERS.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setPdfFilter(sub)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                pdfFilter === sub
                  ? 'bg-white text-slate-900 shadow-sm font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {sub === 'ऑल-ईयर अर्काइव'
                ? pickText(language, 'ऑल-ईयर अर्काइव', 'All-Year Archive')
                : formatCategory(language, sub)}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visiblePacks.map((pack) => {
            const liveCount = countQuestionsForPack(pack);
            const title = language === 'en' ? pack.titleEn : pack.title;
            const summary = language === 'en' ? pack.summaryEn : pack.summary;
            const pagesLabel =
              language === 'en' ? pack.pagesLabelEn : pack.pagesLabel;

            return (
              <article
                key={pack.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {pack.subject === 'कॉम्बो पैक'
                      ? pickText(language, 'कॉम्बो पैक', 'Combo Bundle')
                      : pack.subject === 'ऑल-ईयर अर्काइव'
                      ? pickText(language, 'ऑल-ईयर अर्काइव', 'All-Year Archive')
                      : formatCategory(language, pack.subject)}
                  </span>
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    ₹{pack.price}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold leading-snug text-slate-900">
                  {title}
                </h3>
                {language === 'both' && (
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {pack.titleEn}
                  </p>
                )}

                <p className="mt-1.5 text-xs text-slate-500">{pack.examsLabel}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {summary}
                </p>

                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600 tabular-nums">
                  <span>
                    {liveCount} {pickText(language, 'प्रश्न तैयार', 'ready questions')}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{pagesLabel}</span>
                </div>

                <div className="mt-auto pt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPdfModalConfig({
                        source: pack.generatorFilter.source,
                        subject: pack.generatorFilter.subject,
                        exam: pack.generatorFilter.exam,
                        price: pack.price,
                      })
                    }
                    className="flex-1 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    {pickText(language, 'PDF बनाएं / देखें', 'Preview / Export')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBuyPdfPack(pack)}
                    className="cursor-pointer rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 whitespace-nowrap"
                  >
                    {pickText(language, `UPI ₹${pack.price}`, `UPI ₹${pack.price}`)}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Study Notes One-liners */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-3">
          <h2 className="text-xl font-bold text-slate-900">
            {pickText(language, 'अन्य रिवीजन नोट्स', 'Additional Revision Notes')}
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STUDY_NOTES.map((note) => {
            const en = NOTE_EN[note.id];
            const title = language === 'en' && en ? en.title : note.title;
            const category = language === 'en' && en ? en.category : note.category;
            const pagesLabel =
              language === 'en' && en ? en.pagesLabel : note.pagesLabel;
            const summary = language === 'en' && en ? en.summary : note.summary;
            const highlights =
              language === 'en' && en ? en.highlights : note.highlights;
            const ctaLabel = language === 'en' && en ? en.ctaLabel : note.ctaLabel;

            return (
              <article
                key={note.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{category}</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {note.price === 0
                      ? pickText(language, 'फ्री', 'Free')
                      : `₹${note.price}`}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold leading-snug text-slate-900">
                  {title}
                </h3>
                {language === 'both' && en && (
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {en.title}
                  </p>
                )}
                <p className="mt-1 text-xs text-slate-500">{pagesLabel}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {summary}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {highlights.map((item) => (
                    <li key={item} className="leading-snug">
                      • {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleBuyOrOpenNote(note)}
                    className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    {note.price > 0 && !settings.pdfStoreUrl.trim()
                      ? pickText(language, 'प्रीव्यू देखें', 'View Preview')
                      : ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Recommended Books */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-xl font-bold text-slate-900">
            {pickText(
              language,
              'तैयारी के लिए बेस्ट किताबें',
              'Best Books for Preparation',
            )}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {pickText(
              language,
              'किताबों के Amazon लिंक में अपना Affiliate Tag जोड़कर हर बिक्री पर कमीशन कमाया जा सकता है।',
              'Add your Amazon Affiliate tag in settings to earn commission on book orders.',
            )}
          </p>
        </div>

        <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {RECOMMENDED_BOOKS.map((book) => {
            const en = BOOK_EN[book.id];
            const tagParam = settings.affiliateTag.trim()
              ? `&tag=${encodeURIComponent(settings.affiliateTag.trim())}`
              : '';
            const href = `https://www.amazon.in/s?k=${encodeURIComponent(
              book.searchQuery,
            )}${tagParam}`;
            return (
              <div
                key={book.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="min-w-0 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{book.exam}</span>
                    <span aria-hidden="true">·</span>
                    <span>{language === 'en' && en ? en.author : book.author}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-700 tabular-nums">
                      {book.priceRange}
                    </span>
                  </div>
                  <h3 className="mt-1 text-base font-bold text-slate-900">
                    {language === 'en' && en ? en.title : book.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {language === 'en' && en ? en.whyGood : book.whyGood}
                  </p>
                </div>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4 text-slate-500" />
                  {pickText(language, 'कीमत देखें', 'Check Price')}
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exam Updates */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-xl font-bold text-slate-900">
            {pickText(
              language,
              'जॉब अलर्ट और रिवीजन शेड्यूल',
              'Job Alerts & Revision Schedule',
            )}
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {EXAM_UPDATES.map((upd) => {
            const en = UPDATE_EN[upd.id];
            return (
              <div
                key={upd.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{language === 'en' && en ? en.status : upd.status}</span>
                  <span>{language === 'en' && en ? en.dateLabel : upd.dateLabel}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {language === 'en' && en ? en.exam : upd.exam}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {language === 'en' && en ? en.note : upd.note}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <AdSlot
        settings={settings}
        language={language}
        placement="notes"
        onConfigure={onOpenBuilder}
      />

      {/* Note Preview Modal */}
      {previewNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-preview-title"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <FileText className="h-3.5 w-3.5" />
                  {language === 'en' && NOTE_EN[previewNote.id]
                    ? `${NOTE_EN[previewNote.id].category} · ${NOTE_EN[previewNote.id].pagesLabel}`
                    : `${previewNote.category} · ${previewNote.pagesLabel}`}
                </div>
                <h2
                  id="note-preview-title"
                  className="mt-1 text-xl font-bold text-slate-900"
                >
                  {language === 'en' && NOTE_EN[previewNote.id]
                    ? NOTE_EN[previewNote.id].title
                    : previewNote.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label={pickText(language, 'बंद करें', 'Close')}
                onClick={() => setPreviewNote(null)}
                className="cursor-pointer rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
              {(language === 'en' && NOTE_EN[previewNote.id]
                ? NOTE_EN[previewNote.id].previewLines
                : previewNote.previewLines
              ).map((line, i) => (
                <div key={line}>
                  <p>{line}</p>
                  {language === 'both' && NOTE_EN[previewNote.id]?.previewLines[i] && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      {NOTE_EN[previewNote.id].previewLines[i]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreviewNote(null)}
                className="cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                {pickText(language, 'बंद करें', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subject-Wise PYQ PDF Builder Modal */}
      {pdfModalConfig && (
        <PdfBuilderModal
          allQuizzes={allQuizzes}
          settings={settings}
          language={language}
          initialSource={pdfModalConfig.source}
          initialSubject={pdfModalConfig.subject}
          initialExam={pdfModalConfig.exam}
          initialPrice={pdfModalConfig.price}
          onClose={() => setPdfModalConfig(null)}
        />
      )}

      {/* Direct UPI QR Checkout Modal */}
      {upiModal && (
        <UpiPayModal
          title={upiModal.title}
          amount={upiModal.amount}
          settings={settings}
          language={language}
          onOpenSettings={onOpenBuilder}
          onClose={() => setUpiModal(null)}
        />
      )}
    </div>
  );
}
