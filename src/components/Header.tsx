import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView, LanguageMode } from '../types';
import { formatSiteName, pickText } from '../utils/i18n';

interface HeaderProps {
  siteName: string;
  language: LanguageMode;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onQuickStart: () => void;
}

const NAV_ITEMS: { view: AppView; hi: string; en: string }[] = [
  { view: 'home', hi: 'मॉक टेस्ट', en: 'Mock Tests' },
  { view: 'notes', hi: 'नोट्स व PDF', en: 'Notes & PDF' },
  { view: 'history', hi: 'इतिहास', en: 'History' },
  { view: 'builder', hi: 'सवाल जोड़ें', en: 'Add Questions' },
];

export function Header({
  siteName,
  language,
  activeView,
  onNavigate,
  onQuickStart,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="cursor-pointer whitespace-nowrap shrink-0 text-xl font-bold tracking-tight text-slate-900 transition-colors hover:text-blue-700"
        >
          {formatSiteName(language, siteName)}
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label={pickText(language, 'मुख्य नेविगेशन', 'Main navigation')}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.view ||
              (item.view === 'home' && (activeView === 'quiz' || activeView === 'result'));
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleSelect(item.view)}
                className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  isActive
                    ? 'border-blue-700 text-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {pickText(language, item.hi, item.en)}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onQuickStart}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-800"
          >
            {pickText(language, 'टेस्ट शुरू करें', 'Start Test')}
          </button>
          <button
            type="button"
            aria-label={
              mobileOpen
                ? pickText(language, 'मेनू बंद करें', 'Close menu')
                : pickText(language, 'मेनू खोलें', 'Open menu')
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden cursor-pointer items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleSelect(item.view)}
                  className={`cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pickText(language, item.hi, item.en)}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onQuickStart();
              }}
              className="mt-2 cursor-pointer rounded-lg bg-blue-700 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800"
            >
              {pickText(language, 'टेस्ट शुरू करें', 'Start Test')}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
