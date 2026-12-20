import { LanguageMode, OwnerSettings, Quiz, QuizAttempt } from '../types';

const KEYS = {
  customQuizzes: 'parikshasetu_custom_quizzes_v1',
  attempts: 'parikshasetu_attempts_v1',
  settings: 'parikshasetu_settings_v1',
  language: 'parikshasetu_lang_v1',
};

export const DEFAULT_SETTINGS: OwnerSettings = {
  siteName: 'परीक्षासेतु',
  telegramUrl: 'https://t.me/',
  pdfStoreUrl: '',
  upiId: '',
  upiPayeeName: '',
  whatsappNumber: '',
  affiliateTag: '',
  showAdSlots: true,
  showStickyBanner: false,
  adsenseClientId: '',
  adSlotHomeTop: '',
  adSlotHome: '',
  adSlotResult: '',
  adSlotNotes: '',
  adSlotFooter: '',
  contactEmail: '',
  banners: [],
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadCustomQuizzes(): Quiz[] {
  return safeRead<Quiz[]>(KEYS.customQuizzes, []);
}

export function saveCustomQuizzes(quizzes: Quiz[]): void {
  safeWrite(KEYS.customQuizzes, quizzes);
}

export function loadAttempts(): QuizAttempt[] {
  return safeRead<QuizAttempt[]>(KEYS.attempts, []);
}

export function saveAttempts(attempts: QuizAttempt[]): void {
  safeWrite(KEYS.attempts, attempts);
}

export function loadSettings(): OwnerSettings {
  const stored = safeRead<Partial<OwnerSettings>>(KEYS.settings, {});
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    banners: Array.isArray(stored.banners) ? stored.banners : [],
  };
}

export function saveSettings(settings: OwnerSettings): void {
  safeWrite(KEYS.settings, settings);
}

export function loadLanguage(): LanguageMode {
  const stored = safeRead<string>(KEYS.language, 'both');
  if (stored === 'hi' || stored === 'en' || stored === 'both') {
    return stored;
  }
  return 'both';
}

export function saveLanguage(lang: LanguageMode): void {
  safeWrite(KEYS.language, lang);
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDateHi(iso: string): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('hi-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return iso;
  }
}
