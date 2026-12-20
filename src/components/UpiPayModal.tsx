import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, ExternalLink, MessageCircle, QrCode, X } from 'lucide-react';
import { LanguageMode, OwnerSettings } from '../types';
import { pickText } from '../utils/i18n';
import { isSafeHttpUrl } from '../utils/url';

interface UpiPayModalProps {
  title: string;
  amount: number;
  settings: OwnerSettings;
  language: LanguageMode;
  onOpenSettings: () => void;
  onClose: () => void;
}

function isValidUpiId(value: string): boolean {
  const trimmed = value.trim();
  return /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(trimmed);
}

function sanitizeWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function UpiPayModal({
  title,
  amount,
  settings,
  language,
  onOpenSettings,
  onClose,
}: UpiPayModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [utr, setUtr] = useState('');

  const upiId = settings.upiId.trim();
  const hasValidUpi = isValidUpiId(upiId);
  const payeeName = settings.upiPayeeName.trim() || settings.siteName || 'ParikshaSetu';
  const noteText = title.slice(0, 48);

  const upiUri = hasValidUpi
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
        payeeName,
      )}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(noteText)}`
    : '';

  useEffect(() => {
    if (!upiUri) {
      setQrDataUrl('');
      return;
    }
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 220,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [upiUri]);

  const handleCopyUpi = async () => {
    if (!upiId) return;
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  const whatsappDigits = sanitizeWhatsappDigits(settings.whatsappNumber || '');
  const confirmMessage = `नमस्ते, मैंने "${title}" PDF के लिए ₹${amount} का UPI पेमेंट कर दिया है।${
    utr.trim() ? ` UTR: ${utr.trim()}` : ''
  } कृपया PDF भेजें।`;
  const whatsappUrl =
    whatsappDigits.length >= 10
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(confirmMessage)}`
      : '';
  const telegramFallback =
    settings.telegramUrl && isSafeHttpUrl(settings.telegramUrl)
      ? settings.telegramUrl.trim()
      : '';
  const razorpayFallback =
    settings.pdfStoreUrl && isSafeHttpUrl(settings.pdfStoreUrl)
      ? settings.pdfStoreUrl.trim()
      : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upi-pay-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-emerald-700">
              {pickText(
                language,
                'डायरेक्ट UPI पेमेंट (0% कमीशन)',
                'Direct UPI Payment (0% Fee)',
              )}
            </p>
            <h2
              id="upi-pay-title"
              className="mt-1 text-lg font-bold leading-snug text-slate-900"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={pickText(language, 'बंद करें', 'Close')}
            className="cursor-pointer rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3 border border-slate-200">
          <span className="text-xs font-medium text-slate-600">
            {pickText(language, 'कुल राशि (PDF पैक)', 'Total Amount')}
          </span>
          <span className="font-mono text-xl font-bold text-slate-900 tabular-nums">
            ₹{amount}
          </span>
        </div>

        {!hasValidUpi ? (
          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
            <QrCode className="mx-auto h-9 w-9 text-slate-400" />
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {pickText(
                language,
                'अभी आपका UPI ID सेट नहीं है',
                'Your UPI ID is not configured yet',
              )}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {pickText(
                language,
                'सेटिंग्स में अपना UPI ID (जैसे name@ybl) और WhatsApp नंबर जोड़ते ही यहाँ हर PDF पैक के लिए स्कैन करने वाला असली QR कोड दिखने लगेगा।',
                'Add your UPI ID (e.g. name@ybl) and WhatsApp number in Settings to enable instant scannable QR checkout.',
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="mt-4 cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
            >
              {pickText(language, 'अभी UPI ID जोड़ें', 'Add UPI ID in Settings')}
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {/* Scannable QR Code */}
            <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4 text-center">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`UPI QR code for ${upiId}`}
                  className="h-48 w-48 rounded-lg border border-slate-100"
                />
              ) : (
                <div className="flex h-48 w-48 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-500">
                  {pickText(language, 'QR तैयार हो रहा है...', 'Generating QR...')}
                </div>
              )}
              <p className="mt-2 text-xs font-medium text-slate-700">
                {pickText(
                  language,
                  'PhonePe, Google Pay, Paytm या BHIM से स्कैन करें',
                  'Scan with PhonePe, Google Pay, Paytm, or BHIM',
                )}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">{payeeName}</p>
            </div>

            {/* UPI ID copy row */}
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <div className="min-w-0">
                <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                  UPI ID
                </div>
                <div className="truncate font-mono text-xs font-semibold text-slate-900">
                  {upiId}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyUpi}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    {pickText(language, 'कॉपी हुआ', 'Copied')}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {pickText(language, 'कॉपी', 'Copy')}
                  </>
                )}
              </button>
            </div>

            {/* Open UPI app on mobile */}
            <a
              href={upiUri}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              {pickText(language, 'UPI ऐप में पेमेंट करें', 'Pay via UPI App')}
              <ExternalLink className="h-4 w-4" />
            </a>

            {/* Optional UTR & delivery confirmation */}
            <div className="border-t border-slate-200 pt-3 space-y-2.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {pickText(
                    language,
                    'पेमेंट के बाद 12-अंकों का UTR / Ref ID (वैकल्पिक)',
                    '12-digit UTR / Transaction Ref (optional)',
                  )}
                </label>
                <input
                  type="text"
                  value={utr}
                  onChange={(e) => setUtr(e.target.value)}
                  placeholder="4123XXXXXXXX"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900"
                />
              </div>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4" />
                  {pickText(
                    language,
                    'WhatsApp पर स्क्रीनशॉट भेजकर PDF लें',
                    'Send Screenshot on WhatsApp for PDF',
                  )}
                </a>
              ) : telegramFallback ? (
                <a
                  href={telegramFallback}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-900 hover:bg-blue-100"
                >
                  {pickText(
                    language,
                    'Telegram पर स्क्रीनशॉट भेजकर PDF लें',
                    'Share Screenshot on Telegram for PDF',
                  )}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}

              {razorpayFallback && (
                <a
                  href={razorpayFallback}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-xs font-medium text-blue-700 hover:underline"
                >
                  {pickText(
                    language,
                    'या कार्ड / ऑटो-अनलॉक लिंक से भुगतान करें',
                    'Or pay via card / auto-unlock link',
                  )}
                </a>
              )}

              <p className="text-[11px] leading-relaxed text-slate-500">
                {pickText(
                  language,
                  'सीधे UPI में पेमेंट वेरिफिकेशन मैन्युअल होता है — स्क्रीनशॉट या UTR भेजें। तुरंत ऑटो-अनलॉक के लिए सेटिंग्स में Razorpay/Cosmofeed लिंक भी जोड़ सकते हैं।',
                  'Direct UPI requires manual verification via screenshot/UTR. For instant automated unlock, attach a Razorpay/Cosmofeed link in Settings.',
                )}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
