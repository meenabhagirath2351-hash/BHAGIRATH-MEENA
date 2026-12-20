import { X } from 'lucide-react';
import { LanguageMode, OwnerSettings, PolicyPageId } from '../types';
import { formatSiteName, pickText } from '../utils/i18n';

interface PolicyModalProps {
  page: PolicyPageId;
  settings: OwnerSettings;
  language: LanguageMode;
  onClose: () => void;
}

export function PolicyModal({ page, settings, language, onClose }: PolicyModalProps) {
  const brand = formatSiteName(language, settings.siteName);
  const email = settings.contactEmail.trim() || 'contact@example.com';

  const titles: Record<PolicyPageId, { hi: string; en: string }> = {
    about: { hi: 'हमारे बारे में (About Us)', en: 'About Us' },
    privacy: { hi: 'गोपनीयता नीति (Privacy Policy)', en: 'Privacy Policy' },
    disclaimer: { hi: 'अस्वीकरण (Disclaimer)', en: 'Disclaimer' },
    contact: { hi: 'संपर्क करें (Contact Us)', en: 'Contact Us' },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
    >
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <h2 id="policy-modal-title" className="text-lg font-bold text-slate-900">
            {pickText(language, titles[page].hi, titles[page].en)}
          </h2>
          <button
            type="button"
            aria-label={pickText(language, 'बंद करें', 'Close')}
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-700 space-y-3.5">
          {page === 'about' && (
            <>
              <p>
                {pickText(
                  language,
                  `${brand} एक नि:शुल्क शैक्षिक मॉक टेस्ट और क्विज़ प्लेटफॉर्म है, जिसे SSC, Railway, UP Police, Bihar SSC, CTET तथा कक्षा 10/12 के छात्रों के नियमित अभ्यास के लिए बनाया गया है।`,
                  `${brand} is a free educational mock test and quiz portal created for SSC, Railway, UP Police, Bihar SSC, CTET, and Class 10/12 students to practice daily.`,
                )}
              </p>
              <p>
                {pickText(
                  language,
                  'यहाँ सभी प्रश्न हिंदी और English दोनों भाषाओं में टाइमर, परीक्षा-विशेष नेगेटिव मार्किंग और स्पष्ट व्याख्या के साथ उपलब्ध कराए जाते हैं।',
                  'All practice sets and memory-based previous year papers are presented in Hindi and English with timers, exam-specific negative marking, and explanations.',
                )}
              </p>
            </>
          )}

          {page === 'privacy' && (
            <>
              <p>
                {pickText(
                  language,
                  `${brand} आपकी गोपनीयता का सम्मान करता है। आपका टेस्ट इतिहास, चुनी हुई भाषा और कस्टम प्रश्न केवल आपके अपने ब्राउज़र (localStorage) में सुरक्षित रहते हैं।`,
                  `${brand} respects your privacy. Your test history, language preference, and custom quizzes are stored locally in your own browser (localStorage).`,
                )}
              </p>
              <p>
                {pickText(
                  language,
                  'Google AdSense व कुकीज़: जब इस वेबसाइट पर Google AdSense विज्ञापन सक्रिय होते हैं, तो Google और तृतीय-पक्ष विक्रेता आपकी पिछली विज़िट के आधार पर प्रासंगिक विज्ञापन दिखाने के लिए कुकीज़ का उपयोग कर सकते हैं। आप Google Ad Settings से व्यक्तिगत विज्ञापन बंद कर सकते हैं।',
                  'Google AdSense & Cookies: When Google AdSense ads are enabled on this site, Google and third-party vendors may use cookies to serve relevant ads based on prior visits. Users may opt out of personalized advertising through Google Ad Settings.',
                )}
              </p>
              <p>
                {pickText(
                  language,
                  'बाहरी लिंक: हमारी साइट पर Telegram, पुस्तक सुझाव (Amazon) या PDF पेमेंट पेज के लिंक हो सकते हैं। उन वेबसाइटों की अपनी गोपनीयता नीतियाँ लागू होती हैं।',
                  'External Links: This site may contain links to Telegram, Amazon book suggestions, or UPI/Razorpay PDF checkout pages. Those websites operate under their own privacy policies.',
                )}
              </p>
            </>
          )}

          {page === 'disclaimer' && (
            <>
              <p>
                {pickText(
                  language,
                  `${brand} किसी भी सरकारी संस्था, आयोग या भर्ती बोर्ड (जैसे SSC, RRB, UPPRPB, BSSC या CBSE) से आधिकारिक रूप से संबद्ध नहीं है।`,
                  `${brand} is an independent educational portal and is not officially affiliated with any government agency, commission, or exam board (such as SSC, RRB, UPPRPB, BSSC, or CBSE).`,
                )}
              </p>
              <p>
                {pickText(
                  language,
                  'पिछले साल के पेपर (PYQ) सेट अभ्यास के उद्देश्य से मेमोरी-आधारित प्रश्नों के रूप में तैयार किए गए हैं। परीक्षा तिथि, पाठ्यक्रम और आधिकारिक उत्तर कुंजी के लिए कृपया हमेशा संबंधित बोर्ड की आधिकारिक वेबसाइट देखें।',
                  'Previous year paper (PYQ) sets are compiled from memory-based practice questions. Always verify official notifications, syllabi, and final answer keys on the respective exam board website.',
                )}
              </p>
              <p>
                {pickText(
                  language,
                  'Affiliate अस्वीकरण: इस वेबसाइट पर दिए गए कुछ किताबों के लिंक Affiliate लिंक हो सकते हैं, जिनसे खरीद पर बिना किसी अतिरिक्त शुल्क के साइट को छोटा कमीशन मिल सकता है।',
                  'Affiliate Disclosure: Some book links on this website may be affiliate links that earn a small commission at no extra cost to the buyer.',
                )}
              </p>
            </>
          )}

          {page === 'contact' && (
            <>
              <p>
                {pickText(
                  language,
                  'किसी प्रश्न में त्रुटि, सुझाव, PDF सहयोग या विज्ञापन संबंधी जानकारी के लिए आप नीचे दिए गए माध्यमों से संपर्क कर सकते हैं:',
                  'For question corrections, feedback, PDF support, or advertising inquiries, please reach out using the details below:',
                )}
              </p>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-sm">
                <div>
                  <span className="font-semibold text-slate-900">
                    {pickText(language, 'ईमेल:', 'Email:')}{' '}
                  </span>
                  <span className="font-mono text-slate-800">{email}</span>
                </div>
                {settings.telegramUrl && (
                  <div>
                    <span className="font-semibold text-slate-900">Telegram: </span>
                    <a
                      href={settings.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline break-all"
                    >
                      {settings.telegramUrl}
                    </a>
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-500">
                {pickText(
                  language,
                  'वेबसाइट मालिक "सवाल जोड़ें" टैब से अपना असली ईमेल और Telegram लिंक अपडेट कर सकते हैं।',
                  'Site owners can update their contact email and Telegram link in the Add Questions settings tab.',
                )}
              </p>
            </>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-200 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            {pickText(language, 'बंद करें', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
}
