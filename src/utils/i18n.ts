import { DifficultyLevel, LanguageMode, QuizCategory } from '../types';
import {
  QUESTION_EN,
  QUIZ_EN,
  QuestionTranslationEn,
  QuizTranslationEn,
} from '../data/translationsEn';
import { PYQ_QUESTION_EN, PYQ_QUIZ_EN } from '../data/pyqTranslationsEn';

export function getQuizEn(id: string): QuizTranslationEn | undefined {
  return QUIZ_EN[id] ?? PYQ_QUIZ_EN[id];
}

export function getQuestionEn(id: string): QuestionTranslationEn | undefined {
  return QUESTION_EN[id] ?? PYQ_QUESTION_EN[id];
}

export function pickText(lang: LanguageMode, hi: string, en: string): string {
  if (lang === 'en') return en;
  return hi;
}

export const CATEGORY_LABELS_EN: Record<'सभी' | QuizCategory, string> = {
  'सभी': 'All',
  'सामान्य ज्ञान': 'General Knowledge',
  'विज्ञान': 'Science',
  'इतिहास व संविधान': 'History & Polity',
  'करेंट अफेयर्स': 'Current Affairs',
  'गणित व रीजनिंग': 'Math & Reasoning',
};

export const DIFFICULTY_LABELS_EN: Record<DifficultyLevel, string> = {
  'आसान': 'Easy',
  'मध्यम': 'Medium',
  'कठिन': 'Hard',
};

export function formatCategory(lang: LanguageMode, cat: 'सभी' | QuizCategory): string {
  if (lang === 'en') return CATEGORY_LABELS_EN[cat] ?? cat;
  return cat;
}

export function formatDifficulty(lang: LanguageMode, diff: DifficultyLevel): string {
  if (lang === 'en') return DIFFICULTY_LABELS_EN[diff] ?? diff;
  return diff;
}

export function formatSiteName(lang: LanguageMode, siteName: string): string {
  if (lang === 'en' && siteName === 'परीक्षासेतु') {
    return 'ParikshaSetu';
  }
  return siteName;
}
