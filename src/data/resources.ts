import { BookRecommendation, ExamUpdate, StudyNote } from '../types';

export const STUDY_NOTES: StudyNote[] = [
  {
    id: 'note-1000-gk',
    title: '1000 सबसे महत्वपूर्ण GK वन-लाइनर PDF',
    category: 'सामान्य ज्ञान',
    pagesLabel: '48 पृष्ठ · हिंदी माध्यम',
    price: 49,
    summary:
      'पिछले 5 सालों के SSC GD, Railway NTPC और UP Police में बार-बार पूछे गए प्रश्नों का विषयवार संकलन।',
    highlights: [
      'इतिहास, भूगोल, संविधान व अर्थव्यवस्था कवर',
      'मोबाइल पर आसानी से पढ़ने योग्य प्रिंट-रेडी लेआउट',
      'अंतिम 10 दिनों के तेज़ रिवीजन के लिए उपयोगी',
    ],
    previewLines: [
      '1. भारत की सबसे लंबी सीमा बांग्लादेश के साथ लगती है (4,096.7 किमी)।',
      '2. संविधान की आत्मा अनुच्छेद 32 (संवैधानिक उपचारों का अधिकार) को डॉ. अंबेडकर ने कहा।',
      '3. हीराकुंड बाँध महानदी पर ओडिशा राज्य में स्थित है।',
      '4. भारत का पहला राष्ट्रीय उद्यान जिम कॉर्बेट (उत्तराखंड, 1936) है।',
      '5. पंचतंत्र पुस्तक के लेखक विष्णु शर्मा हैं।',
    ],
    ctaLabel: 'UPI से खरीदें (₹49)',
    externalUrlKey: 'pdfStoreUrl',
  },
  {
    id: 'note-science-oneliner',
    title: 'सामान्य विज्ञान क्विक रिवीजन नोट्स',
    category: 'विज्ञान',
    pagesLabel: '24 पृष्ठ · फ्री प्रीव्यू',
    price: 0,
    summary:
      'SI मात्रक, विटामिन की कमी से रोग, प्रमुख रासायनिक सूत्र और मानव तंत्र का सरल हिंदी सारांश।',
    highlights: [
      'Railway Group D व NTPC के लिए विशेष फोकस',
      'अम्ल-क्षार और आवर्त सारणी के मुख्य तथ्य',
      'सीधे इस पेज पर पढ़ें या प्रिंट करें',
    ],
    previewLines: [
      '• बल का SI मात्रक: न्यूटन | कार्य का मात्रक: जूल | शक्ति: वाट',
      '• बेकिंग सोडा: NaHCO₃ | धोने का सोडा: Na₂CO₃·10H₂O',
      '• RBC का जीवनकाल: लगभग 120 दिन | WBC: शरीर की रोग प्रतिरोधक क्षमता',
      '• ध्वनि की तीव्रता डेसिबल (dB) में मापी जाती है।',
      '• दूध में पाया जाने वाला अम्ल: लैक्टिक अम्ल।',
    ],
    ctaLabel: 'पूरा प्रीव्यू पढ़ें',
  },
  {
    id: 'note-polity-articles',
    title: 'भारतीय संविधान के 50 प्रमुख अनुच्छेद',
    category: 'इतिहास व संविधान',
    pagesLabel: '16 पृष्ठ · PDF नोट्स',
    price: 29,
    summary:
      'अनुच्छेद 1 से 395 तक केवल वही अनुच्छेद जो प्रतियोगी परीक्षाओं में लगातार पूछे जाते हैं।',
    highlights: [
      'मौलिक अधिकार (12–35) व नीति निदेशक तत्व (36–51)',
      'राष्ट्रपति, संसद और आपातकालीन प्रावधान एक जगह',
      'महत्वपूर्ण संविधान संशोधनों की सूची शामिल',
    ],
    previewLines: [
      '• अनुच्छेद 14: विधि के समक्ष समता',
      '• अनुच्छेद 17: अस्पृश्यता का अंत',
      '• अनुच्छेद 21A: 6–14 वर्ष के बच्चों को नि:शुल्क शिक्षा',
      '• अनुच्छेद 40: ग्राम पंचायतों का गठन',
      '• अनुच्छेद 352 / 356 / 360: राष्ट्रीय, राज्य व वित्तीय आपातकाल',
    ],
    ctaLabel: 'UPI से खरीदें (₹29)',
    externalUrlKey: 'pdfStoreUrl',
  },
];

export const RECOMMENDED_BOOKS: BookRecommendation[] = [
  {
    id: 'book-lucent',
    title: 'Lucent सामान्य ज्ञान (हिंदी संस्करण)',
    author: 'Lucent Publication',
    exam: 'SSC · Railway · State Exams',
    priceRange: '₹220 – ₹280',
    whyGood: 'स्टैटिक GK, इतिहास, विज्ञान और संविधान के तेज़ रिवीजन के लिए सबसे विश्वसनीय किताब।',
    searchQuery: 'Lucent Samanya Gyan Hindi book',
  },
  {
    id: 'book-rs-aggarwal',
    title: 'अंकगणित (Quantitative Aptitude) हिंदी में',
    author: 'डॉ. आर.एस. अग्रवाल',
    exam: 'SSC CGL · GD · Police',
    priceRange: '₹450 – ₹580',
    whyGood: 'बिल्कुल बेसिक से लेकर परीक्षा स्तर के हल किए हुए उदाहरण और अभ्यास सेट।',
    searchQuery: 'RS Aggarwal Ankganit Hindi book',
  },
  {
    id: 'book-reasoning',
    title: 'सामान्य बुद्धि एवं तर्कशक्ति परीक्षण',
    author: 'अरिहंत / के.पी. सिंह',
    exam: 'UP Police · Railway · CHSL',
    priceRange: '₹290 – ₹420',
    whyGood: 'कोडिंग, श्रृंखला, दिशा ज्ञान और बैठक व्यवस्था के ढेरों प्रैक्टिस प्रश्न।',
    searchQuery: 'Samanya Buddhi evam Tarkshakti Hindi book',
  },
];

export const EXAM_UPDATES: ExamUpdate[] = [
  {
    id: 'upd-1',
    exam: 'SSC GD / CHSL मॉक अभ्यास',
    status: 'नियमित अपडेट',
    dateLabel: 'हर रविवार',
    note: 'नए पिछले साल के पैटर्न पर आधारित हिंदी सेट Telegram चैनल पर साझा किए जाते हैं।',
  },
  {
    id: 'upd-2',
    exam: 'Railway NTPC व Group D',
    status: 'तैयारी गाइड',
    dateLabel: 'सक्रिय',
    note: 'सामान्य विज्ञान और नेगेटिव मार्किंग (-0.33) चुनकर CBT जैसा अभ्यास करें।',
  },
  {
    id: 'upd-3',
    exam: 'UP / Bihar / Rajasthan Police',
    status: 'रिवीजन सीरीज़',
    dateLabel: 'अपडेटेड',
    note: 'इतिहास, संविधान और हिंदी सामान्य ज्ञान के लिए टाइमर वाला क्विज़ उपलब्ध है।',
  },
];
