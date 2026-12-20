import { ExamId } from '../types';
import bannerRailway from '../assets/images/banner_railway_1797758036836.jpg';
import bannerBank from '../assets/images/banner_bank_1797758035485.jpg';
import bannerSsc from '../assets/images/banner_ssc_1797758036798.jpg';
import bannerRajasthan from '../assets/images/banner_rajasthan_1797758037071.jpg';
import bannerPolice from '../assets/images/banner_police_1797758037128.jpg';
import bannerClassroom from '../assets/images/banner_classroom_1797758054083.jpg';

export interface ExamBannerTheme {
  imageUrl: string;
  gradientClass: string;
  badgeClass: string;
  eyebrowHi: string;
  eyebrowEn: string;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  buttonClass: string;
}

export const EXAM_AUTO_BANNERS: Record<ExamId, ExamBannerTheme> = {
  all: {
    imageUrl: bannerSsc,
    gradientClass: 'from-slate-900 via-blue-950 to-indigo-950',
    badgeClass: 'text-blue-200',
    eyebrowHi: 'ऑल-इंडिया मॉक टेस्ट व PYQ अर्काइव (2018–2026)',
    eyebrowEn: 'All-India Mock Tests & PYQ Archive (2018–2026)',
    titleHi: 'अपनी परीक्षा चुनें — बैनर व पेपर अपने आप बदल जाएंगे',
    titleEn: 'Choose Your Exam — Banner & Papers Switch Automatically',
    subtitleHi:
      'Railway, SSC, Bank, Rajasthan, STET, UP Police, Bihar SSC, CTET व बोर्ड परीक्षा के अलग-अलग फ़ोल्डर, फुल टेस्ट और प्रिंट-रेडी PDF बुकलेट।',
    subtitleEn:
      'Separate folders, full-length mock tests, and print-ready PDF booklets for Railway, SSC, Bank, Rajasthan, STET, UP/Bihar, CTET & Board exams.',
    buttonClass: 'bg-white text-slate-900 hover:bg-blue-50',
  },
  railway: {
    imageUrl: bannerRailway,
    gradientClass: 'from-sky-950 via-blue-900 to-slate-900',
    badgeClass: 'text-sky-200',
    eyebrowHi: 'RAILWAY भर्ती स्पेशल (2018–2026 PYQ)',
    eyebrowEn: 'RAILWAY Recruitment Special (2018–2026 PYQ)',
    titleHi: 'RRB NTPC · RRC Group D · ALP · Section Controller · Station Master',
    titleEn: 'RRB NTPC · RRC Group D · ALP · Section Controller · Station Master',
    subtitleHi:
      'RPF SI/Constable सहित सभी रेलवे पोस्ट के अलग-अलग फ़ोल्डर, NCERT विज्ञान प्रश्न और −0.33 (1/3) असली नेगेटिव मार्किंग पैटर्न।',
    subtitleEn:
      'Separate folders for every Railway post including RPF, NCERT science questions, and authentic −0.33 (1/3) negative marking.',
    buttonClass: 'bg-white text-sky-950 hover:bg-sky-50',
  },
  ssc: {
    imageUrl: bannerSsc,
    gradientClass: 'from-indigo-950 via-blue-950 to-slate-900',
    badgeClass: 'text-indigo-200',
    eyebrowHi: 'SSC स्पेशल अर्काइव (2020–2026 PYQ)',
    eyebrowEn: 'SSC Special Archive (2020–2026 PYQ)',
    titleHi: 'SSC CGL · CHSL · MTS · GD Constable तैयारी हब',
    titleEn: 'SSC CGL · CHSL · MTS · GD Constable Prep Hub',
    subtitleHi:
      'स्टैटिक GK, संविधान संशोधन, इतिहास, गणित व रीजनिंग के पिछले साल के पेपर (+2 सही / −0.25 गलत मार्किंग)।',
    subtitleEn:
      'Previous-year papers for Static GK, polity, history, maths & reasoning formatted with +2 / −0.25 marking.',
    buttonClass: 'bg-white text-indigo-950 hover:bg-indigo-50',
  },
  bank: {
    imageUrl: bannerBank,
    gradientClass: 'from-emerald-950 via-teal-900 to-slate-900',
    badgeClass: 'text-emerald-200',
    eyebrowHi: 'BANKING स्पेशल अर्काइव (2022–2026 PYQ)',
    eyebrowEn: 'BANKING Special Archive (2022–2026 PYQ)',
    titleHi: 'IBPS PO/Clerk · SBI PO/Clerk · RRB Bank मॉक ज़ोन',
    titleEn: 'IBPS PO/Clerk · SBI PO/Clerk · RRB Bank Mock Zone',
    subtitleHi:
      'बैंकिंग जागरूकता (RBI/IRDAI/IMPS), क्वांट, रीजनिंग और करेंट अफेयर्स के द्विभाषी पेपर (+1 / −0.25 पैटर्न)।',
    subtitleEn:
      'Bilingual banking awareness (RBI/IRDAI/IMPS), quant, reasoning & current affairs sets (+1 / −0.25 marking).',
    buttonClass: 'bg-white text-emerald-950 hover:bg-emerald-50',
  },
  rajasthan: {
    imageUrl: bannerRajasthan,
    gradientClass: 'from-amber-950 via-orange-900 to-stone-900',
    badgeClass: 'text-amber-200',
    eyebrowHi: 'RAJASTHAN राज्य परीक्षा स्पेशल (2021–2026)',
    eyebrowEn: 'RAJASTHAN State Exams Special (2021–2026)',
    titleHi: 'REET · Patwari · LDC · Rajasthan Police / CET · RPSC RAS',
    titleEn: 'REET · Patwari · LDC · Rajasthan Police / CET · RPSC RAS',
    subtitleHi:
      'राजस्थान का इतिहास, भूगोल, कला-संस्कृति, मेले-त्योहार और पिछले सालों के मेमोरी-आधारित पेपर एक ही जगह।',
    subtitleEn:
      'Rajasthan history, geography, art & culture, fairs, and memory-based previous papers in one dedicated space.',
    buttonClass: 'bg-white text-amber-950 hover:bg-amber-50',
  },
  stet: {
    imageUrl: bannerClassroom,
    gradientClass: 'from-purple-950 via-violet-900 to-slate-900',
    badgeClass: 'text-purple-200',
    eyebrowHi: 'STET शिक्षक पात्रता स्पेशल (2024–2026)',
    eyebrowEn: 'STET Teacher Eligibility Special (2024–2026)',
    titleHi: 'Bihar STET Paper 1 & Paper 2 — शिक्षण कला व विषय',
    titleEn: 'Bihar STET Paper 1 & Paper 2 — Art of Teaching & Subject',
    subtitleHi:
      'पेडागॉजी, GK, विज्ञान और रीजनिंग के ताज़ा मॉक पेपर व PYQ संकलन — कोई नेगेटिव मार्किंग नहीं।',
    subtitleEn:
      'Latest pedagogy, GK, science, and reasoning mock papers & PYQ compilations — zero negative marking.',
    buttonClass: 'bg-white text-purple-950 hover:bg-purple-50',
  },
  ctet: {
    imageUrl: bannerClassroom,
    gradientClass: 'from-cyan-950 via-teal-950 to-slate-900',
    badgeClass: 'text-cyan-200',
    eyebrowHi: 'CTET स्पेशल (Paper 1 & Paper 2)',
    eyebrowEn: 'CTET Special (Paper 1 & Paper 2)',
    titleHi: 'बाल विकास (CDP), EVS व NCERT पेडागॉजी अभ्यास',
    titleEn: 'Child Development (CDP), EVS & NCERT Pedagogy Practice',
    subtitleHi:
      'पियाजे, कोहलबर्ग, गार्डनर और NCF 2005 पर आधारित द्विभाषी प्रश्न — बिल्कुल असली ऑफ़लाइन पैटर्न।',
    subtitleEn:
      'Bilingual questions on Piaget, Kohlberg, Gardner & NCF 2005 matching the offline exam pattern.',
    buttonClass: 'bg-white text-cyan-950 hover:bg-cyan-50',
  },
  'up-police': {
    imageUrl: bannerPolice,
    gradientClass: 'from-rose-950 via-red-950 to-slate-900',
    badgeClass: 'text-rose-200',
    eyebrowHi: 'UP POLICE स्पेशल अर्काइव (2019–2026)',
    eyebrowEn: 'UP POLICE Special Archive (2019–2026)',
    titleHi: 'UP Police Constable व Sub-Inspector (SI) मॉक टेस्ट',
    titleEn: 'UP Police Constable & Sub-Inspector (SI) Mock Tests',
    subtitleHi:
      'UP विशेष GK, सामान्य हिंदी, संविधान, कानून व्यवस्था व मानवाधिकार के पिछले पेपर (+2 सही / −0.50 गलत)।',
    subtitleEn:
      'UP special GK, general Hindi, polity, law & human rights previous papers (+2 / −0.50 marking).',
    buttonClass: 'bg-white text-rose-950 hover:bg-rose-50',
  },
  'bihar-ssc': {
    imageUrl: bannerPolice,
    gradientClass: 'from-slate-900 via-emerald-950 to-teal-950',
    badgeClass: 'text-teal-200',
    eyebrowHi: 'BIHAR SSC स्पेशल (Inter Level / CGL)',
    eyebrowEn: 'BIHAR SSC Special (Inter Level / CGL)',
    titleHi: 'BSSC प्रारंभिक व मुख्य परीक्षा अभ्यास ज़ोन',
    titleEn: 'BSSC Prelims & Mains Practice Zone',
    subtitleHi:
      'बिहार विशेष इतिहास, भूगोल, संविधान और विज्ञान के महत्वपूर्ण प्रश्न (+4 सही / −1 गलत असली मार्किंग)।',
    subtitleEn:
      'Bihar history, geography, polity, and science questions formatted with real +4 / −1 marking.',
    buttonClass: 'bg-white text-slate-900 hover:bg-teal-50',
  },
  board: {
    imageUrl: bannerClassroom,
    gradientClass: 'from-slate-900 via-slate-800 to-blue-950',
    badgeClass: 'text-slate-200',
    eyebrowHi: 'CLASS 10 / 12 बोर्ड परीक्षा स्पेशल',
    eyebrowEn: 'CLASS 10 / 12 Board Exam Special',
    titleHi: 'मैट्रिक व इंटर ऑब्जेक्टिव (MCQ) रिवीजन सीरीज़',
    titleEn: 'Class 10 & 12 Objective (MCQ) Revision Series',
    subtitleHi:
      'NCERT विज्ञान, सामाजिक विज्ञान और इतिहास के तेज़ अभ्यास सेट — बिना नेगेटिव मार्किंग के।',
    subtitleEn:
      'Fast NCERT science, social science, and history MCQ sets — zero negative marking.',
    buttonClass: 'bg-white text-slate-900 hover:bg-slate-100',
  },
};
