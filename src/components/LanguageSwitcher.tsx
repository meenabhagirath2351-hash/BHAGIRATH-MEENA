import { LanguageMode } from '../types';

interface LanguageSwitcherProps {
  language: LanguageMode;
  onChange: (next: LanguageMode) => void;
  compact?: boolean;
}

const OPTIONS: { value: LanguageMode; label: string }[] = [
  { value: 'hi', label: 'हिंदी' },
  { value: 'en', label: 'English' },
  { value: 'both', label: 'दोनों' },
];

export function LanguageSwitcher({
  language,
  onChange,
  compact = false,
}: LanguageSwitcherProps) {
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-lg bg-slate-200/75 p-1 shrink-0"
      role="group"
      aria-label="भाषा चुनें / Choose language"
    >
      {OPTIONS.map((opt) => {
        const isActive = language === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={isActive}
            className={`cursor-pointer rounded-md font-medium whitespace-nowrap shrink-0 transition-colors ${
              compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
            } ${
              isActive
                ? 'bg-white text-blue-700 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
