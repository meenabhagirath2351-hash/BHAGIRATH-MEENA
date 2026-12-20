export type QuizCategory =
  | 'सामान्य ज्ञान'
  | 'विज्ञान'
  | 'इतिहास व संविधान'
  | 'करेंट अफेयर्स'
  | 'गणित व रीजनिंग';

export type DifficultyLevel = 'आसान' | 'मध्यम' | 'कठिन';

export type LanguageMode = 'hi' | 'en' | 'both';

export interface Question {
  id: string;
  text: string;
  textEn?: string;
  options: [string, string, string, string];
  optionsEn?: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  explanationEn?: string;
  topic?: string;
  topicEn?: string;
}

export type ExamId =
  | 'all'
  | 'ssc'
  | 'railway'
  | 'up-police'
  | 'bihar-ssc'
  | 'ctet'
  | 'stet'
  | 'bank'
  | 'rajasthan'
  | 'board';

export interface ExamProfile {
  id: Exclude<ExamId, 'all'>;
  name: string;
  shortName: string;
  patternSummary: string;
  defaultMarksPerQuestion: number;
  defaultNegativeMarking: number;
  defaultDurationLabel: string;
  subjectsHint: string;
}

export interface Quiz {
  id: string;
  title: string;
  titleEn?: string;
  category: QuizCategory;
  targetExams: string;
  exams?: Exclude<ExamId, 'all'>[];
  subExams?: string[];
  difficulty: DifficultyLevel;
  durationMinutes: number;
  marksPerQuestion: number;
  negativeMarkPerQuestion?: number;
  description: string;
  descriptionEn?: string;
  isCustom?: boolean;
  isPYQ?: boolean;
  isFullTest?: boolean;
  paperYear?: number;
  paperShift?: string;
  paperShiftEn?: string;
  questions: Question[];
}

export type NegativeMarkingMode = 'auto' | 0 | 0.25 | 0.33 | 0.5 | 1;
export type NegativeMarkingValue = number;

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  category: QuizCategory;
  dateISO: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  skipped: number;
  marksPerQuestion: number;
  negativeMarking: number;
  score: number;
  maxScore: number;
  accuracy: number;
  timeTakenSeconds: number;
  answers: Record<string, number>;
  questionsSnapshot: Question[];
}

export interface StudyNote {
  id: string;
  title: string;
  category: string;
  pagesLabel: string;
  price: number; // 0 means free
  summary: string;
  highlights: string[];
  previewLines: string[];
  ctaLabel: string;
  externalUrlKey?: 'pdfStoreUrl' | 'telegramUrl';
}

export interface BookRecommendation {
  id: string;
  title: string;
  author: string;
  exam: string;
  priceRange: string;
  whyGood: string;
  searchQuery: string;
}

export interface ExamUpdate {
  id: string;
  exam: string;
  status: string;
  dateLabel: string;
  note: string;
}

export type AdPlacement =
  | 'home-top'
  | 'home'
  | 'result'
  | 'notes'
  | 'footer'
  | 'sticky-mobile';

export type BannerAdMode = 'image' | 'promo';

export interface CustomBannerAd {
  id: string;
  placement: AdPlacement;
  mode: BannerAdMode;
  enabled: boolean;
  title: string;
  subtitle?: string;
  ctaText?: string;
  sponsorName?: string;
  imageUrl?: string;
  targetUrl: string;
  targetExam?: ExamId;
}

export interface OwnerSettings {
  siteName: string;
  telegramUrl: string;
  pdfStoreUrl: string;
  upiId: string;
  upiPayeeName: string;
  whatsappNumber: string;
  affiliateTag: string;
  showAdSlots: boolean;
  showStickyBanner: boolean;
  adsenseClientId: string;
  adSlotHomeTop: string;
  adSlotHome: string;
  adSlotResult: string;
  adSlotNotes: string;
  adSlotFooter: string;
  contactEmail: string;
  banners: CustomBannerAd[];
}

export type AppView = 'home' | 'quiz' | 'result' | 'notes' | 'history' | 'builder';

export type PolicyPageId = 'about' | 'privacy' | 'disclaimer' | 'contact';
