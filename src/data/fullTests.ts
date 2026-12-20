import { Question, Quiz } from '../types';
import { DEFAULT_QUIZZES } from './quizzes';
import { PYQ_QUIZZES } from './pyqQuizzes';

const ALL_SOURCE_QUIZZES: Quiz[] = [...PYQ_QUIZZES, ...DEFAULT_QUIZZES];

function collectUniqueQuestions(quizIds: string[], limit?: number): Question[] {
  const seen = new Set<string>();
  const collected: Question[] = [];
  for (const id of quizIds) {
    const source = ALL_SOURCE_QUIZZES.find((q) => q.id === id);
    if (!source) continue;
    for (const question of source.questions) {
      if (seen.has(question.id)) continue;
      seen.add(question.id);
      collected.push(question);
      if (limit && collected.length >= limit) {
        return collected;
      }
    }
  }
  return collected;
}

export const FULL_TESTS: Quiz[] = [
  {
    id: 'full-ssc-cgl-gd',
    title: 'SSC (GD / CHSL / CGL) — फुल मॉक टेस्ट',
    titleEn: 'SSC (GD / CHSL / CGL) — Full-Length Mock Test',
    category: 'सामान्य ज्ञान',
    targetExams: 'SSC GD · CHSL · CGL · MTS (Full CBT)',
    exams: ['ssc'],
    difficulty: 'मध्यम',
    durationMinutes: 30,
    marksPerQuestion: 2,
    negativeMarkPerQuestion: 0.25,
    isFullTest: true,
    description:
      'GK, इतिहास, संविधान, करेंट अफेयर्स, गणित व रीजनिंग के सभी SSC (2024–26) प्रश्न एक ही पूर्ण CBT मॉक टेस्ट में (+2 / −0.25)।',
    descriptionEn:
      'Combined full-length SSC CBT test covering GK, history, polity, current affairs, maths & reasoning (+2 / −0.25).',
    questions: collectUniqueQuestions(
      ['pyq-ssc-2026', 'pyq-ssc-gd-2025', 'pyq-ssc-cgl-2024', 'pyq-ssc-gd-2024'],
      30,
    ),
  },
  {
    id: 'full-railway-ntpc-gd',
    title: 'Railway (NTPC / Group D / ALP) — फुल मॉक टेस्ट',
    titleEn: 'Railway (NTPC / Group D / ALP) — Full-Length Mock Test',
    category: 'विज्ञान',
    targetExams: 'Railway NTPC · Group D · ALP (Full CBT)',
    exams: ['railway'],
    difficulty: 'मध्यम',
    durationMinutes: 30,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.33,
    isFullTest: true,
    description:
      'सामान्य विज्ञान, GK, रेलवे ज़ोन, भूगोल, गणित और रीजनिंग का पूरा रेलवे मॉक टेस्ट — असली 1/3 (−0.33) नेगेटिव मार्किंग के साथ।',
    descriptionEn:
      'Full Railway CBT simulation covering science, GK, railway zones, maths & reasoning with −0.33 negative marking.',
    questions: collectUniqueQuestions(
      [
        'pyq-rrb-section-controller-2026',
        'pyq-rrb-station-master-2026',
        'pyq-railway-2026',
        'pyq-railway-ntpc-2025',
        'pyq-railway-alp-2024',
        'pyq-railway-groupd-2022',
      ],
      30,
    ),
  },
  {
    id: 'full-bank-ibps-sbi',
    title: 'Bank (IBPS / SBI / RRB) — फुल मॉक टेस्ट',
    titleEn: 'Bank (IBPS / SBI / RRB) — Full-Length Mock Test',
    category: 'गणित व रीजनिंग',
    targetExams: 'IBPS PO/Clerk · SBI · RRB (Full Mock)',
    exams: ['bank'],
    difficulty: 'मध्यम',
    durationMinutes: 20,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.25,
    isFullTest: true,
    description:
      'सरलीकरण, नंबर सीरीज़, नाव-धारा, न्याय निगमन, RBI, मौद्रिक नीति और बैंकिंग जागरूकता का संपूर्ण फुल मॉक टेस्ट (+1 / −0.25)।',
    descriptionEn:
      'Complete banking exam mock test combining Quant, Reasoning & Banking Awareness (+1 / −0.25).',
    questions: collectUniqueQuestions(
      ['pyq-bank-2026', 'pyq-bank-2025', 'pyq-bank-2024'],
      24,
    ),
  },
  {
    id: 'full-rajasthan-exam',
    title: 'Rajasthan (Police / Patwari / CET / RPSC) — फुल मॉक टेस्ट',
    titleEn: 'Rajasthan (Police / Patwari / CET / RPSC) — Full-Length Mock Test',
    category: 'सामान्य ज्ञान',
    targetExams: 'Rajasthan Police · Patwari · CET · RPSC · REET',
    exams: ['rajasthan'],
    difficulty: 'मध्यम',
    durationMinutes: 30,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.33,
    isFullTest: true,
    description:
      'राजस्थान का भूगोल, इतिहास, दुर्ग, लोक संस्कृति, कला, राजनीति और पर्यावरण (REET सहित) का पूरा 32 प्रश्नों का टेस्ट (+1 / −0.33)।',
    descriptionEn:
      'Full 32-question Rajasthan exam mock covering geography, history, forts, culture, polity & EVS (+1 / −0.33).',
    questions: collectUniqueQuestions(
      [
        'pyq-raj-police-2026',
        'pyq-raj-patwari-2025',
        'pyq-rpsc-ras-2024',
        'pyq-reet-2025',
      ],
      32,
    ),
  },
  {
    id: 'full-stet-ctet',
    title: 'STET & CTET शिक्षक पात्रता — फुल मॉक टेस्ट',
    titleEn: 'STET & CTET Teacher Eligibility — Full-Length Mock Test',
    category: 'सामान्य ज्ञान',
    targetExams: 'Bihar STET · CTET · State TET (Full Paper)',
    exams: ['stet', 'ctet'],
    difficulty: 'मध्यम',
    durationMinutes: 30,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0,
    isFullTest: true,
    description:
      'शिक्षण कला (Art of Teaching), बाल विकास (CDP), RTE, संविधान, विज्ञान और EVS का पूरा पेपर — कोई नेगेटिव मार्किंग नहीं।',
    descriptionEn:
      'Full teaching eligibility mock covering Art of Teaching, CDP, RTE, polity, science & EVS — zero negative marking.',
    questions: collectUniqueQuestions(
      ['pyq-stet-2026', 'pyq-stet-2025', 'pyq-stet-2024', 'pyq-ctet-2023'],
      30,
    ),
  },
  {
    id: 'full-up-bihar-all',
    title: 'UP Police & Bihar SSC — फुल मॉक टेस्ट',
    titleEn: 'UP Police & Bihar SSC — Full-Length Mock Test',
    category: 'इतिहास व संविधान',
    targetExams: 'UP Police Constable/SI · Bihar SSC Inter/CGL',
    exams: ['up-police', 'bihar-ssc'],
    difficulty: 'मध्यम',
    durationMinutes: 25,
    marksPerQuestion: 2,
    negativeMarkPerQuestion: 0.5,
    isFullTest: true,
    description:
      'UP व Bihar विशेष GK, सामान्य हिंदी, संविधान, इतिहास, गणित और रीजनिंग का संयुक्त फुल मॉक टेस्ट (+2 / −0.50)।',
    descriptionEn:
      'Combined full mock test covering UP & Bihar GK, Hindi grammar, polity, maths & reasoning (+2 / −0.50).',
    questions: collectUniqueQuestions(
      ['pyq-up-police-2024', 'pyq-bssc-2018', 'math-reas-1'],
      26,
    ),
  },
];
