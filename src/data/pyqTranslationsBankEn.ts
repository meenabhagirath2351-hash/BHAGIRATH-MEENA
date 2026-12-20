import { QuestionTranslationEn, QuizTranslationEn } from './translationsEn';

export const PYQ_QUIZ_BANK_EN: Record<string, QuizTranslationEn> = {
  'pyq-bank-2026': {
    title: 'IBPS / SBI PO & Clerk 2026 — Memory-Based & Model PYQ (Quant & Reasoning)',
    description:
      'Bank Prelims 2026 pattern (+1 / −0.25) covering simplification, number series, boats & streams, mixtures, inequalities, and syllogisms.',
    targetExams: 'IBPS PO/Clerk · SBI · RRB · 2026',
  },
  'pyq-bank-2025': {
    title: 'IBPS / SBI / RRB 2025 — Memory-Based PYQ (Banking Awareness)',
    description:
      'Bank Mains 2025 pattern (+1 / −0.25) covering RBI, Repo Rate, NEFT/RTGS, IFSC, NABARD, CRR, and DICGC deposit insurance.',
    targetExams: 'IBPS PO/Clerk · SBI Clerk · RRB · 2025',
  },
  'pyq-bank-2024': {
    title: 'IBPS / SBI Clerk 2024 — Memory-Based PYQ (Banking GK & Institutions)',
    description:
      'Repeated IBPS/SBI 2024 questions on banking history, SEBI, SIDBI, KYC, MICR, SLR, and NPA (+1 / −0.25).',
    targetExams: 'IBPS Clerk · SBI PO/Clerk · 2024',
  },
};

export const PYQ_QUESTION_BANK_EN: Record<string, QuestionTranslationEn> = {
  // Bank 2026
  'pbnk26-q1': {
    text: 'What is the value of 25% of 320 + 15 × 6?',
    options: ['150', '170', '180', '190'],
    explanation: '25% of 320 = 80 and 15 × 6 = 90. Sum = 80 + 90 = 170.',
    topic: 'Simplification',
  },
  'pbnk26-q2': {
    text: 'Find the next number in the series: 4, 9, 19, 39, 79, ?',
    options: ['139', '149', '159', '169'],
    explanation: 'Each term follows ×2 + 1: 79 × 2 + 1 = 159.',
    topic: 'Number Series',
  },
  'pbnk26-q3': {
    text: 'What is the simple interest on ₹4,000 at 7.5% per annum for 2 years?',
    options: ['₹500', '₹600', '₹650', '₹700'],
    explanation: 'SI = (4000 × 7.5 × 2) / 100 = ₹600.',
    topic: 'Simple Interest',
  },
  'pbnk26-q4': {
    text: 'A boat moves 12 km/h upstream and 18 km/h downstream. What is its speed in still water?',
    options: ['13 km/h', '14 km/h', '15 km/h', '16 km/h'],
    explanation: 'Speed in still water = (18 + 12) / 2 = 15 km/h.',
    topic: 'Boats & Streams',
  },
  'pbnk26-q5': {
    text: 'Statement: A > B = C ≥ D. Which conclusion is definitely true?',
    options: ['A > D', 'A = D', 'D > B', 'C > A'],
    explanation: 'Since A > B and B = C ≥ D, A is definitely greater than D (A > D).',
    topic: 'Inequality',
  },
  'pbnk26-q6': {
    text: 'A 40L milk-water mixture has ratio 3 : 1. How much water must be added to make it 1 : 1?',
    options: ['10 L', '15 L', '20 L', '25 L'],
    explanation: 'Milk = 30L, Water = 10L. To reach 1:1, add 30 − 10 = 20L of water.',
    topic: 'Mixtures',
  },
  'pbnk26-q7': {
    text: 'Statements: All cats are dogs. All dogs are animals. Which conclusion definitely follows?',
    options: [
      'No cat is an animal',
      'All cats are animals',
      'All animals are cats',
      'Some dogs are not cats',
    ],
    explanation: 'If all A are B and all B are C, then definitely all A are C.',
    topic: 'Syllogism',
  },
  'pbnk26-q8': {
    text: 'What is the approximate value of 19.9% of 499?',
    options: ['90', '100', '110', '125'],
    explanation: 'By approximation: 20% of 500 = 100.',
    topic: 'Approximation',
  },

  // Bank 2025
  'pbnk25-q1': {
    text: 'In which year was the Reserve Bank of India (RBI) nationalized?',
    options: ['1935', '1949', '1955', '1969'],
    explanation: 'RBI was founded on 1 April 1935 and nationalized on 1 January 1949.',
    topic: 'RBI',
  },
  'pbnk25-q2': {
    text: 'What is the full form of NEFT?',
    options: [
      'National Easy Fund Transfer',
      'National Electronic Funds Transfer',
      'New Electronic Financial Tool',
      'Net Electronic Finance Transfer',
    ],
    explanation: 'NEFT stands for National Electronic Funds Transfer, available 24×7.',
    topic: 'Digital Banking',
  },
  'pbnk25-q3': {
    text: 'The rate at which RBI lends short-term funds to commercial banks is called:',
    options: ['Repo Rate', 'Reverse Repo Rate', 'CRR', 'SLR'],
    explanation: 'Repo Rate is RBI’s key short-term lending rate used to manage inflation and liquidity.',
    topic: 'Monetary Policy',
  },
  'pbnk25-q4': {
    text: 'How many characters are in an Indian bank’s IFSC code?',
    options: ['9', '10', '11', '12'],
    explanation: 'IFSC is an 11-character alphanumeric code identifying the bank and specific branch.',
    topic: 'Banking Codes',
  },
  'pbnk25-q5': {
    text: 'Where is the headquarters of NABARD located?',
    options: ['New Delhi', 'Mumbai', 'Hyderabad', 'Lucknow'],
    explanation: 'NABARD (established 1982 for rural & agricultural development) is headquartered in Mumbai.',
    topic: 'Financial Bodies',
  },
  'pbnk25-q6': {
    text: 'What is the minimum transfer amount for RTGS in India?',
    options: ['₹50,000', '₹1 lakh', '₹2 lakh', '₹5 lakh'],
    explanation: 'RTGS (Real Time Gross Settlement) is meant for high-value transfers starting at ₹2 lakh.',
    topic: 'Payment Systems',
  },
  'pbnk25-q7': {
    text: 'Where do commercial banks maintain their CRR (Cash Reserve Ratio) balance?',
    options: ['In their own vault', 'With RBI', 'With SEBI', 'With Finance Ministry'],
    explanation: 'Banks must keep a fixed percentage of NDTL as cash with the Reserve Bank of India.',
    topic: 'Monetary Policy',
  },
  'pbnk25-q8': {
    text: 'What is the maximum DICGC deposit insurance cover per depositor per bank?',
    options: ['₹1 lakh', '₹3 lakh', '₹5 lakh', '₹10 lakh'],
    explanation: 'DICGC insures up to ₹5 lakh (principal + interest) per depositor per bank.',
    topic: 'Banking Safety',
  },

  // Bank 2024
  'pbnk24-q1': {
    text: 'Which is the largest public sector bank in India?',
    options: ['Punjab National Bank', 'State Bank of India (SBI)', 'Bank of Baroda', 'Canara Bank'],
    explanation: 'SBI is India’s largest public sector bank by assets and branch network.',
    topic: 'Banking GK',
  },
  'pbnk24-q2': {
    text: 'Which body regulates the capital and stock markets in India?',
    options: ['RBI', 'IRDAI', 'SEBI', 'TRAI'],
    explanation: 'SEBI (Securities and Exchange Board of India) regulates Indian securities markets.',
    topic: 'Regulators',
  },
  'pbnk24-q3': {
    text: 'How many digits are in a MICR code printed on a bank cheque?',
    options: ['6 digits', '9 digits', '11 digits', '12 digits'],
    explanation: 'MICR is a 9-digit code representing city (3), bank (3), and branch (3).',
    topic: 'Banking Codes',
  },
  'pbnk24-q4': {
    text: 'In banking, what does KYC stand for?',
    options: ['Know Your Customer', 'Keep Your Cash', 'Know Your Credit', 'Key Yield Control'],
    explanation: 'KYC refers to verifying a customer’s identity and address.',
    topic: 'Banking Terms',
  },
  'pbnk24-q5': {
    text: 'In which year were 14 major Indian banks first nationalized?',
    options: ['1955', '1969', '1980', '1991'],
    explanation: '14 major commercial banks were nationalized on 19 July 1969.',
    topic: 'Banking History',
  },
  'pbnk24-q6': {
    text: 'What is the full form of SLR?',
    options: [
      'Simple Lending Rate',
      'Special Liquidity Reserve',
      'Statutory Liquidity Ratio',
      'Standard Loan Ratio',
    ],
    explanation: 'SLR is the minimum share of deposits banks must hold in liquid assets like cash, gold, or govt securities.',
    topic: 'Monetary Policy',
  },
  'pbnk24-q7': {
    text: 'Where is the headquarters of SIDBI located?',
    options: ['Mumbai', 'New Delhi', 'Lucknow', 'Chennai'],
    explanation: 'SIDBI (Small Industries Development Bank of India) is headquartered in Lucknow, UP.',
    topic: 'Financial Bodies',
  },
  'pbnk24-q8': {
    text: 'What does NPA stand for in banking?',
    options: ['National Payment Account', 'Non-Performing Asset', 'Net Profit Analysis', 'New Policy Act'],
    explanation: 'A loan overdue for more than 90 days in principal or interest becomes a Non-Performing Asset (NPA).',
    topic: 'Banking Terms',
  },
};
