import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import {
  AdPlacement,
  CustomBannerAd,
  ExamId,
  LanguageMode,
  OwnerSettings,
} from '../types';
import { pickText } from '../utils/i18n';
import { isSafeHttpUrl, sanitizeBannerImageUrl } from '../utils/url';

interface AdSlotProps {
  settings: OwnerSettings;
  language: LanguageMode;
  placement: AdPlacement;
  activeExam?: ExamId;
  onConfigure?: () => void;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

function getAdsenseSlotId(settings: OwnerSettings, placement: AdPlacement): string {
  switch (placement) {
    case 'home-top':
      return settings.adSlotHomeTop.trim();
    case 'home':
      return settings.adSlotHome.trim();
    case 'result':
      return settings.adSlotResult.trim();
    case 'notes':
      return settings.adSlotNotes.trim();
    case 'footer':
      return settings.adSlotFooter.trim();
    default:
      return '';
  }
}

function getPlacementLabel(language: LanguageMode, placement: AdPlacement): string {
  switch (placement) {
    case 'home-top':
      return pickText(language, 'टॉप लीडरबोर्ड बैनर (728×90)', 'Top Leaderboard Banner');
    case 'home':
      return pickText(language, 'होम बॉटम बैनर', 'Home Bottom Banner');
    case 'result':
      return pickText(language, 'स्कोरकार्ड विज्ञापन बैनर', 'Result Page Banner');
    case 'notes':
      return pickText(language, 'नोट्स व PDF बैनर', 'Notes & PDF Banner');
    case 'footer':
      return pickText(language, 'फ़ुटर बैनर', 'Above-Footer Banner');
    case 'sticky-mobile':
      return pickText(language, 'स्टिकी बॉटम बैनर', 'Sticky Bottom Banner');
  }
}

function renderCustomBanner(
  banner: CustomBannerAd,
  language: LanguageMode,
  compact = false,
  onClose?: () => void,
) {
  const safeTarget = isSafeHttpUrl(banner.targetUrl) ? banner.targetUrl.trim() : '#';
  const safeImage = sanitizeBannerImageUrl(banner.imageUrl || '');
  const sponsorTag = banner.sponsorName?.trim()
    ? `${pickText(language, 'विज्ञापन', 'Ad')} · ${banner.sponsorName.trim()}`
    : pickText(language, 'विज्ञापन', 'Ad');

  if (banner.mode === 'image' && safeImage) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-3 py-1">
          <span className="text-[11px] font-medium text-slate-400">{sponsorTag}</span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={pickText(language, 'बैनर बंद करें', 'Close banner')}
              className="cursor-pointer rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <a
          href={safeTarget}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="block overflow-hidden"
        >
          <img
            src={safeImage}
            alt={banner.title || 'Sponsor banner'}
            referrerPolicy="no-referrer"
            className={`w-full object-cover ${compact ? 'max-h-16' : 'max-h-36 sm:max-h-44'}`}
          />
        </a>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-xl border border-blue-200 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white ${
        compact ? 'px-3.5 py-2.5' : 'px-5 py-4 sm:px-6'
      }`}
    >
      <div
        className={`flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between ${
          onClose ? 'pr-7' : ''
        }`}
      >
        <div className="min-w-0">
          <div className="text-[10px] font-medium uppercase tracking-wider text-blue-200/90">
            {sponsorTag}
          </div>
          <div
            className={`font-bold leading-snug text-white ${
              compact ? 'text-xs sm:text-sm truncate' : 'mt-0.5 text-sm sm:text-base'
            }`}
          >
            {banner.title}
          </div>
          {!compact && banner.subtitle && (
            <p className="mt-0.5 text-xs text-slate-200/90 line-clamp-2">
              {banner.subtitle}
            </p>
          )}
        </div>

        <a
          href={safeTarget}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white font-semibold text-slate-900 transition-colors hover:bg-blue-50 whitespace-nowrap ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs sm:text-sm'
          }`}
        >
          {banner.ctaText?.trim() || pickText(language, 'अभी देखें', 'Visit Now')}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={pickText(language, 'बैनर बंद करें', 'Close banner')}
          className="absolute right-2 top-2 cursor-pointer rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export function AdSlot({
  settings,
  language,
  placement,
  activeExam = 'all',
  onConfigure,
}: AdSlotProps) {
  const [stickyDismissed, setStickyDismissed] = useState(false);

  const candidateBanners = (settings.banners || []).filter(
    (b) => b.enabled && b.placement === placement && isSafeHttpUrl(b.targetUrl),
  );
  const examSpecificBanner =
    activeExam !== 'all'
      ? candidateBanners.find((b) => b.targetExam === activeExam)
      : undefined;
  const globalBanner = candidateBanners.find(
    (b) => !b.targetExam || b.targetExam === 'all',
  );
  const activeBanner = examSpecificBanner ?? globalBanner;

  const clientId = settings.adsenseClientId.trim();
  const slotId = getAdsenseSlotId(settings, placement);

  const isLiveAdsense =
    !activeBanner &&
    placement !== 'sticky-mobile' &&
    Boolean(clientId) &&
    /^ca-pub-\d{10,20}$/.test(clientId) &&
    Boolean(slotId) &&
    /^\d{6,16}$/.test(slotId);

  useEffect(() => {
    if (!settings.showAdSlots || !isLiveAdsense) return;

    const existingScript = document.querySelector(
      `script[data-adsense-client="${clientId}"]`,
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.dataset.adsenseClient = clientId;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
        clientId,
      )}`;
      document.head.appendChild(script);
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or sandbox may ignore push
    }
  }, [clientId, isLiveAdsense, settings.showAdSlots, slotId]);

  if (!settings.showAdSlots) return null;

  if (placement === 'sticky-mobile') {
    if (!settings.showStickyBanner || stickyDismissed || !activeBanner) {
      return null;
    }
    return (
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/80 bg-white/90 px-3 py-2 backdrop-blur-sm shadow-lg pdf-no-print">
        <div className="mx-auto max-w-4xl">
          {renderCustomBanner(activeBanner, language, true, () =>
            setStickyDismissed(true),
          )}
        </div>
      </div>
    );
  }

  if (activeBanner) {
    return (
      <div className="my-5 pdf-no-print">
        {renderCustomBanner(activeBanner, language, false)}
      </div>
    );
  }

  if (isLiveAdsense) {
    return (
      <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-white px-4 py-3 text-center pdf-no-print">
        <p className="mb-1 text-[11px] font-medium text-slate-400">
          {pickText(language, 'विज्ञापन', 'Advertisement')}
        </p>
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Keep secondary placements clean when empty (only show subtle owner placeholder on home, result, notes)
  if (placement === 'home-top' || placement === 'footer') {
    return null;
  }

  return (
    <div className="my-5 rounded-xl border border-dashed border-slate-300 bg-white/80 px-6 py-4 text-center pdf-no-print">
      <p className="text-xs font-medium text-slate-500">
        {pickText(language, 'बैनर विज्ञापन स्थान', 'Banner Ad Space')} ·{' '}
        {getPlacementLabel(language, placement)}
      </p>
      <p className="mt-1 text-xs text-slate-600">
        {pickText(
          language,
          'यहाँ अपना डायरेक्ट इमेज/प्रोमो बैनर या Google AdSense तुरंत चालू करें।',
          'Add a direct image/promo banner or Google AdSense slot here.',
        )}
      </p>
      {onConfigure && (
        <button
          type="button"
          onClick={onConfigure}
          className="mt-2 cursor-pointer text-xs font-semibold text-blue-700 hover:underline"
        >
          {pickText(language, 'बैनर ऐड मैनेजर खोलें', 'Open Banner Ad Manager')}
        </button>
      )}
    </div>
  );
}
