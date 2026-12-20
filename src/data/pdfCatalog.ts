import { ExamId, QuizCategory } from '../types';

export interface PyqPdfPack {
  id: string;
  title: string;
  titleEn: string;
  subject: QuizCategory | 'कॉम्बो पैक' | 'ऑल-ईयर अर्काइव';
  examsLabel: string;
  pagesLabel: string;
  pagesLabelEn: string;
  questionCountLabel: string;
  questionCountLabelEn: string;
  price: number;
  summary: string;
  summaryEn: string;
  generatorFilter: {
    source: 'pyq' | 'all';
    subject: 'सभी' | QuizCategory;
    exam?: ExamId;
  };
}

export const PYQ_PDF_PACKS: PyqPdfPack[] = [
  {
    id: 'pdf-pyq-gk',
    title: 'पिछले साल के सामान्य ज्ञान (GK) प्रश्न PDF',
    titleEn: 'Previous Year General Knowledge (GK) PDF',
    subject: 'सामान्य ज्ञान',
    examsLabel: 'SSC · Railway · Rajasthan · STET · Bihar SSC (2024–26)',
    pagesLabel: 'द्विभाषी (हिंदी + EN) · प्रिंट-रेडी',
    pagesLabelEn: 'Bilingual (HI + EN) · Print-ready',
    questionCountLabel: 'GK के सभी PYQ व व्याख्या',
    questionCountLabelEn: 'All GK PYQs with explanations',
    price: 29,
    summary:
      'भूगोल, खेल, पुरस्कार, जनगणना, कला-संस्कृति और लोक नृत्य के बार-बार पूछे गए पिछले पेपर प्रश्न उत्तर कुंजी सहित।',
    summaryEn:
      'Repeated previous-year questions on geography, sports, awards, census, and culture with full answer key.',
    generatorFilter: { source: 'pyq', subject: 'सामान्य ज्ञान' },
  },
  {
    id: 'pdf-pyq-science',
    title: 'Railway व SSC सामान्य विज्ञान PYQ PDF',
    titleEn: 'Railway & SSC General Science PYQ PDF',
    subject: 'विज्ञान',
    examsLabel: 'Railway ALP/NTPC/Group D · STET (2024–26)',
    pagesLabel: 'द्विभाषी (हिंदी + EN) · उत्तर कुंजी',
    pagesLabelEn: 'Bilingual (HI + EN) · Answer key',
    questionCountLabel: 'भौतिकी, रसायन व जीव विज्ञान',
    questionCountLabelEn: 'Physics, Chemistry & Biology',
    price: 29,
    summary:
      'आवर्त सारणी, SI मात्रक, दर्पण-लेंस, विटामिन और मानव शरीर से जुड़े Railway Group D 2022 व NCERT प्रश्न।',
    summaryEn:
      'Periodic table, SI units, optics, vitamins, and human body questions modeled on Railway Group D 2022 & NCERT.',
    generatorFilter: { source: 'pyq', subject: 'विज्ञान' },
  },
  {
    id: 'pdf-pyq-polity',
    title: 'इतिहास, संविधान व UP/Bihar GK PYQ PDF',
    titleEn: 'History, Polity & State GK PYQ PDF',
    subject: 'इतिहास व संविधान',
    examsLabel: 'Rajasthan Patwari/RPSC · UP Police · Bihar SSC · SSC',
    pagesLabel: 'द्विभाषी (हिंदी + EN) · व्याख्या सहित',
    pagesLabelEn: 'Bilingual (HI + EN) · Explained',
    questionCountLabel: 'अनुच्छेद, आंदोलन व राज्य विशेष',
    questionCountLabelEn: 'Articles, movements & state GK',
    price: 39,
    summary:
      'मौलिक अधिकार, आपातकाल अनुच्छेद, स्वतंत्रता संग्राम, UP Police 2024 और Bihar विशेष के महत्वपूर्ण प्रश्न।',
    summaryEn:
      'Fundamental rights, emergency articles, freedom struggle, UP Police 2024, and Bihar special PYQs.',
    generatorFilter: { source: 'pyq', subject: 'इतिहास व संविधान' },
  },
  {
    id: 'pdf-pyq-math',
    title: 'गणित व रीजनिंग प्रैक्टिस सेट PDF (शॉर्टकट हल)',
    titleEn: 'Maths & Reasoning Solved Practice PDF',
    subject: 'गणित व रीजनिंग',
    examsLabel: 'Bank · SSC · Railway 2026 · UP Police',
    pagesLabel: 'स्टेप-बाय-स्टेप हल · द्विभाषी',
    pagesLabelEn: 'Step-by-step solutions · Bilingual',
    questionCountLabel: 'प्रतिशत, औसत, श्रृंखला व कोडिंग',
    questionCountLabelEn: 'Percentage, average, series & coding',
    price: 29,
    summary:
      'परीक्षा में सबसे तेज़ी से अंक दिलाने वाले गणित व रीजनिंग प्रश्नों का आसान ट्रिक आधारित हल।',
    summaryEn:
      'High-scoring maths and reasoning questions with clear shortcut-based bilingual solutions.',
    generatorFilter: { source: 'all', subject: 'गणित व रीजनिंग' },
  },
  {
    id: 'pdf-pyq-ca',
    title: 'करेंट अफेयर्स व स्टैटिक क्विक PDF',
    titleEn: 'Current Affairs & Static Quick PDF',
    subject: 'करेंट अफेयर्स',
    examsLabel: 'Bank (IBPS/SBI) व सभी प्रतियोगी परीक्षाएं',
    pagesLabel: 'वन-लाइनर व MCQ · द्विभाषी',
    pagesLabelEn: 'MCQs & quick facts · Bilingual',
    questionCountLabel: 'ISRO, योजनाएं, मुख्यालय व संगठन',
    questionCountLabelEn: 'ISRO, schemes, HQ & organizations',
    price: 19,
    summary:
      'अंतरिक्ष मिशन, डिजिटल भारत, प्रमुख संगठन और सरकारी योजनाओं का अंतिम समय में तेज़ रिवीजन पैक।',
    summaryEn:
      'Fast last-minute revision booklet covering space missions, Digital India, global orgs, and schemes.',
    generatorFilter: { source: 'all', subject: 'करेंट अफेयर्स' },
  },
  {
    id: 'pdf-pyq-combo',
    title: 'ऑल-इन-वन मास्टर PYQ बुकलेट (सभी विषय)',
    titleEn: 'All-in-One Master PYQ Booklet (All Subjects)',
    subject: 'कॉम्बो पैक',
    examsLabel: 'SSC · Railway · Bank · Rajasthan · STET · UP/Bihar (2018–26)',
    pagesLabel: 'संपूर्ण संकलन · उत्तर कुंजी + व्याख्या',
    pagesLabelEn: 'Complete bundle · Key + explanations',
    questionCountLabel: 'सभी पिछले साल के पेपर एक PDF में',
    questionCountLabelEn: 'All PYQ papers in one booklet',
    price: 49,
    summary:
      'सभी विषयों और परीक्षाओं के पिछले साल के मेमोरी-आधारित पेपर (2018–2026) एक साथ — सबसे बेहतर कॉम्बो बुकलेट।',
    summaryEn:
      'Every memory-based previous year paper (2018–2026) across all exams combined into one printable sellable booklet.',
    generatorFilter: { source: 'pyq', subject: 'सभी', exam: 'all' },
  },
  {
    id: 'pdf-archive-railway',
    title: 'Railway ऑल-ईयर PYQ अर्काइव PDF (2018–26)',
    titleEn: 'Railway All-Year PYQ Archive PDF (2018–26)',
    subject: 'ऑल-ईयर अर्काइव',
    examsLabel: 'RRB NTPC · RRC Group D · ALP · Section Controller · Station Master · RPF',
    pagesLabel: 'द्विभाषी (हिंदी + EN) · उत्तर कुंजी',
    pagesLabelEn: 'Bilingual (HI + EN) · Answer key',
    questionCountLabel: 'Railway 2018–2026 सभी पेपर',
    questionCountLabelEn: 'All Railway 2018–2026 papers',
    price: 49,
    summary:
      'RRB ALP 2018, RPF 2019, NTPC 2021, Group D 2022 से लेकर 2026 तक के सभी रेलवे पोस्ट पेपर एक प्रिंट-रेडी बुकलेट में।',
    summaryEn:
      'Compiled Railway memory-based papers from ALP 2018, RPF 2019, NTPC 2021, Group D 2022 through 2026 in one booklet.',
    generatorFilter: { source: 'pyq', subject: 'सभी', exam: 'railway' },
  },
  {
    id: 'pdf-archive-ssc',
    title: 'SSC ऑल-ईयर PYQ अर्काइव PDF (2020–26)',
    titleEn: 'SSC All-Year PYQ Archive PDF (2020–26)',
    subject: 'ऑल-ईयर अर्काइव',
    examsLabel: 'SSC CGL · CHSL · MTS · GD Constable (2020–26)',
    pagesLabel: 'द्विभाषी (हिंदी + EN) · व्याख्या सहित',
    pagesLabelEn: 'Bilingual (HI + EN) · Explained',
    questionCountLabel: 'SSC 2020–2026 सभी पेपर',
    questionCountLabelEn: 'All SSC 2020–2026 papers',
    price: 39,
    summary:
      'SSC CHSL/MTS 2020, CGL 2022, GD 2024 और 2025–26 के मेमोरी-आधारित पेपर उत्तर कुंजी व हल सहित।',
    summaryEn:
      'SSC CHSL/MTS 2020, CGL 2022, GD 2024, and 2025–26 memory-based papers with answer key and solutions.',
    generatorFilter: { source: 'pyq', subject: 'सभी', exam: 'ssc' },
  },
  {
    id: 'pdf-archive-bank',
    title: 'Bank ऑल-ईयर PYQ अर्काइव PDF (2022–26)',
    titleEn: 'Bank All-Year PYQ Archive PDF (2022–26)',
    subject: 'ऑल-ईयर अर्काइव',
    examsLabel: 'IBPS PO/Clerk · SBI PO/Clerk · RRB Bank (2022–26)',
    pagesLabel: 'द्विभाषी (हिंदी + EN) · प्रिंट-रेडी',
    pagesLabelEn: 'Bilingual (HI + EN) · Print-ready',
    questionCountLabel: 'Bank 2022–2026 सभी पेपर',
    questionCountLabelEn: 'All Bank 2022–2026 papers',
    price: 39,
    summary:
      'IBPS/SBI 2022 से 2026 तक के बैंकिंग जागरूकता, क्वांट व रीजनिंग मेमोरी-आधारित पेपर एक PDF में।',
    summaryEn:
      'IBPS, SBI, and RRB banking awareness, quant, and reasoning papers from 2022 to 2026 in one PDF.',
    generatorFilter: { source: 'pyq', subject: 'सभी', exam: 'bank' },
  },
  {
    id: 'pdf-archive-rajasthan',
    title: 'Rajasthan ऑल-ईयर PYQ अर्काइव PDF (2021–26)',
    titleEn: 'Rajasthan All-Year PYQ Archive PDF (2021–26)',
    subject: 'ऑल-ईयर अर्काइव',
    examsLabel: 'Patwari · REET · Police/CET · RPSC RAS (2021–26)',
    pagesLabel: 'द्विभाषी (हिंदी + EN) · उत्तर कुंजी',
    pagesLabelEn: 'Bilingual (HI + EN) · Answer key',
    questionCountLabel: 'Rajasthan 2021–2026 सभी पेपर',
    questionCountLabelEn: 'All Rajasthan 2021–2026 papers',
    price: 39,
    summary:
      'राजस्थान पटवारी/REET 2021, RPSC RAS 2024, LDC/REET 2025 और Police/CET 2026 के सभी मेमोरी-आधारित पेपर एक साथ।',
    summaryEn:
      'Rajasthan Patwari/REET 2021, RPSC RAS 2024, LDC/REET 2025, and Police/CET 2026 memory-based papers bundled together.',
    generatorFilter: { source: 'pyq', subject: 'सभी', exam: 'rajasthan' },
  },
];
