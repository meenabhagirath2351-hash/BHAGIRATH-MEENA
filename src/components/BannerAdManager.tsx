import { useState } from 'react';
import { Image as ImageIcon, Plus, Sparkles, Trash2 } from 'lucide-react';
import { EXAM_PROFILES, getExamProfile } from '../data/exams';
import {
  AdPlacement,
  BannerAdMode,
  CustomBannerAd,
  ExamId,
  LanguageMode,
  OwnerSettings,
} from '../types';
import { pickText } from '../utils/i18n';
import { isSafeHttpUrl } from '../utils/url';

interface BannerAdManagerProps {
  draftSettings: OwnerSettings;
  language: LanguageMode;
  onChange: (next: OwnerSettings) => void;
  onNotice: (msg: string) => void;
  onError: (msg: string) => void;
}

const PLACEMENT_OPTIONS: { value: AdPlacement; hi: string; en: string }[] = [
  { value: 'home-top', hi: 'टॉप लीडरबोर्ड (मॉक टेस्ट से ऊपर)', en: 'Home Top Leaderboard' },
  { value: 'home', hi: 'होम पेज बॉटम बैनर', en: 'Home Bottom Banner' },
  { value: 'result', hi: 'स्कोरकार्ड / रिज़ल्ट बैनर', en: 'Result Page Banner' },
  { value: 'notes', hi: 'नोट्स व PDF पेज बैनर', en: 'Notes & PDF Banner' },
  { value: 'footer', hi: 'फ़ुटर के ऊपर बैनर', en: 'Above Footer Banner' },
  { value: 'sticky-mobile', hi: 'स्टिकी बॉटम बैनर (बंद करने योग्य)', en: 'Sticky Bottom Banner' },
];

export function BannerAdManager({
  draftSettings,
  language,
  onChange,
  onNotice,
  onError,
}: BannerAdManagerProps) {
  const [placement, setPlacement] = useState<AdPlacement>('home-top');
  const [targetExam, setTargetExam] = useState<ExamId>('all');
  const [mode, setMode] = useState<BannerAdMode>('promo');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [sponsorName, setSponsorName] = useState('');
  const [ctaText, setCtaText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [targetUrl, setTargetUrl] = useState('');

  const handleLoadTemplate = () => {
    setMode('promo');
    setTitle(
      pickText(
        language,
        'रोज़ाना करेंट अफेयर्स व PDF नोट्स के लिए जुड़ें',
        'Join Daily Current Affairs & Exam PDF Channel',
      ),
    );
    setSubtitle(
      pickText(
        language,
        'SSC, Railway, Bank, Rajasthan व STET के नए मॉक टेस्ट लिंक सीधे पाएं।',
        'Get fresh mock tests and PYQ PDFs for SSC, Railway, Bank, Rajasthan & STET.',
      ),
    );
    setSponsorName(draftSettings.siteName || 'परीक्षासेतु');
    setCtaText(pickText(language, 'अभी जुड़ें', 'Join Now'));
    setTargetUrl(draftSettings.telegramUrl || 'https://t.me/');
  };

  const handleAddBanner = () => {
    if (!title.trim()) {
      onError(
        pickText(
          language,
          'कृपया बैनर का शीर्षक (Title) लिखें।',
          'Please enter a banner title.',
        ),
      );
      return;
    }
    if (!isSafeHttpUrl(targetUrl)) {
      onError(
        pickText(
          language,
          'कृपया सही क्लिक लिंक (https://...) डालें।',
          'Please enter a valid destination URL starting with https:// or http://.',
        ),
      );
      return;
    }
    if (mode === 'image' && !isSafeHttpUrl(imageUrl)) {
      onError(
        pickText(
          language,
          'इमेज बैनर के लिए सही Image URL (https://...) डालें या टेक्स्ट प्रोमो चुनें।',
          'Enter a valid image URL (https://...) for an image banner, or switch to Promo banner.',
        ),
      );
      return;
    }

    const newBanner: CustomBannerAd = {
      id: `banner-${Date.now()}`,
      placement,
      mode,
      enabled: true,
      title: title.trim(),
      subtitle: subtitle.trim() || undefined,
      ctaText: ctaText.trim() || undefined,
      sponsorName: sponsorName.trim() || undefined,
      imageUrl: mode === 'image' ? imageUrl.trim() : undefined,
      targetUrl: targetUrl.trim(),
      targetExam,
    };

    const nextSettings: OwnerSettings = {
      ...draftSettings,
      showAdSlots: true,
      showStickyBanner:
        placement === 'sticky-mobile' ? true : draftSettings.showStickyBanner,
      banners: [newBanner, ...(draftSettings.banners || [])],
    };

    onChange(nextSettings);
    setTitle('');
    setSubtitle('');
    setSponsorName('');
    setCtaText('');
    setImageUrl('');
    setTargetUrl('');
    onNotice(
      pickText(
        language,
        'नया बैनर ऐड जुड़ गया! नीचे "सेटिंग्स सेव करें" दबाकर लाइव करें।',
        'Banner added! Click "Save Settings" below to keep it live.',
      ),
    );
  };

  const handleToggleBanner = (id: string) => {
    const banners = (draftSettings.banners || []).map((b) =>
      b.id === id ? { ...b, enabled: !b.enabled } : b,
    );
    onChange({ ...draftSettings, banners });
  };

  const handleDeleteBanner = (id: string) => {
    const banners = (draftSettings.banners || []).filter((b) => b.id !== id);
    onChange({ ...draftSettings, banners });
    onNotice(
      pickText(
        language,
        'बैनर हटाया गया — बदलाव सुरक्षित करने हेतु सेटिंग्स सेव करें।',
        'Banner removed — save settings to apply.',
      ),
    );
  };

  const banners = draftSettings.banners || [];

  return (
    <div className="border-t border-slate-200 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            {pickText(
              language,
              'डायरेक्ट बैनर विज्ञापन मैनेजर (सभी बैनर चलाएं)',
              'Direct Banner Ad Manager',
            )}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {pickText(
              language,
              'बिना AdSense अप्रूवल के कोचिंग, किताब, Affiliate या अपने PDF/Telegram बैनर तुरंत चलाएं।',
              'Run image or sponsor promo banners immediately — no approval wait required.',
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadTemplate}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100 whitespace-nowrap"
        >
          <Sparkles className="h-3 w-3" />
          {pickText(language, 'उदाहरण भरें', 'Load Template')}
        </button>
      </div>

      <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
        <input
          type="checkbox"
          checked={draftSettings.showStickyBanner}
          onChange={(e) =>
            onChange({ ...draftSettings, showStickyBanner: e.target.checked })
          }
          className="h-4 w-4 rounded border-slate-300 accent-blue-700"
        />
        {pickText(
          language,
          'नीचे स्टिकी बैनर चालू करें (लाइव क्विज़ में बंद रहेगा)',
          'Enable dismissible sticky bottom banner (hidden during live quiz)',
        )}
      </label>

      {/* New Banner Form */}
      <div className="mt-3 space-y-2.5 rounded-lg border border-slate-200 bg-slate-50/80 p-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <select
            value={placement}
            onChange={(e) => setPlacement(e.target.value as AdPlacement)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
          >
            {PLACEMENT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {pickText(language, opt.hi, opt.en)}
              </option>
            ))}
          </select>

          <select
            value={targetExam}
            onChange={(e) => setTargetExam(e.target.value as ExamId)}
            aria-label={pickText(language, 'परीक्षा चुनें', 'Target exam')}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
          >
            <option value="all">
              {pickText(language, 'सभी परीक्षाओं पर', 'All Exams')}
            </option>
            {EXAM_PROFILES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {pickText(language, `सिर्फ़ ${ex.shortName}`, `${ex.shortName} Only`)}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5">
            <button
              type="button"
              onClick={() => setMode('promo')}
              className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                mode === 'promo'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              {pickText(language, 'टेक्स्ट प्रोमो', 'Promo Card')}
            </button>
            <button
              type="button"
              onClick={() => setMode('image')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                mode === 'image'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              <ImageIcon className="h-3 w-3" />
              {pickText(language, 'इमेज बैनर', 'Image Banner')}
            </button>
          </div>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={pickText(
            language,
            'बैनर शीर्षक (उदा. SSC व Rajasthan बैच 50% छूट)',
            'Banner headline',
          )}
          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
        />

        {mode === 'promo' ? (
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder={pickText(
              language,
              'छोटा विवरण (वैकल्पिक)',
              'Short description (optional)',
            )}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
          />
        ) : (
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/banner-728x90.jpg"
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900"
          />
        )}

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <input
            type="text"
            value={sponsorName}
            onChange={(e) => setSponsorName(e.target.value)}
            placeholder={pickText(
              language,
              'प्रायोजक का नाम (वैकल्पिक)',
              'Sponsor label (optional)',
            )}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
          />
          <input
            type="text"
            value={ctaText}
            onChange={(e) => setCtaText(e.target.value)}
            placeholder={pickText(language, 'बटन नाम (उदा. अभी देखें)', 'CTA text (e.g. Visit)')}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900"
          />
        </div>

        <input
          type="url"
          value={targetUrl}
          onChange={(e) => setTargetUrl(e.target.value)}
          placeholder="https://your-offer-or-telegram-link.com"
          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900"
        />

        <button
          type="button"
          onClick={handleAddBanner}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
        >
          <Plus className="h-3.5 w-3.5" />
          {pickText(language, 'बैनर ऐड जोड़ें', 'Add Banner Ad')}
        </button>
      </div>

      {/* Existing Banners List */}
      {banners.length > 0 && (
        <div className="mt-3 space-y-2">
          {banners.map((b) => {
            const pLabel = PLACEMENT_OPTIONS.find((p) => p.value === b.placement);
            return (
              <div
                key={b.id}
                className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 truncate">{b.title}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {pLabel ? pickText(language, pLabel.hi, pLabel.en) : b.placement} ·{' '}
                    {b.targetExam && b.targetExam !== 'all'
                      ? getExamProfile(b.targetExam)?.shortName || b.targetExam
                      : pickText(language, 'सभी परीक्षाएं', 'All Exams')}{' '}
                    ·{' '}
                    {b.mode === 'image'
                      ? pickText(language, 'इमेज', 'Image')
                      : pickText(language, 'प्रोमो', 'Promo')}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleBanner(b.id)}
                    className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-semibold ${
                      b.enabled
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                    }`}
                  >
                    {b.enabled
                      ? pickText(language, 'चालू', 'ON')
                      : pickText(language, 'बंद', 'OFF')}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteBanner(b.id)}
                    aria-label={pickText(language, 'बैनर हटाएं', 'Delete banner')}
                    className="cursor-pointer rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
