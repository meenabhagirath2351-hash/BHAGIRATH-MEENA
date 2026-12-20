import { ExamId, Quiz } from '../types';

export interface ExamFolder {
  id: string;
  labelHi: string;
  labelEn: string;
  shortNoteHi?: string;
  shortNoteEn?: string;
}

export const EXAM_FOLDERS: Record<Exclude<ExamId, 'all'>, ExamFolder[]> = {
  railway: [
    { id: 'rrb-ntpc', labelHi: 'RRB NTPC', labelEn: 'RRB NTPC' },
    { id: 'rrc-group-d', labelHi: 'RRC Group D', labelEn: 'RRC Group D' },
    { id: 'rrb-alp', labelHi: 'RRB ALP / Tech', labelEn: 'RRB ALP / Tech' },
    {
      id: 'rrb-section-controller',
      labelHi: 'Section Controller',
      labelEn: 'Section Controller',
    },
    {
      id: 'rrb-station-master',
      labelHi: 'Station Master',
      labelEn: 'Station Master',
    },
    { id: 'rrb-rpf', labelHi: 'RPF SI / Constable', labelEn: 'RPF SI / Constable' },
  ],
  ssc: [
    { id: 'ssc-cgl', labelHi: 'SSC CGL', labelEn: 'SSC CGL' },
    { id: 'ssc-chsl', labelHi: 'SSC CHSL', labelEn: 'SSC CHSL' },
    { id: 'ssc-gd', labelHi: 'SSC GD Constable', labelEn: 'SSC GD Constable' },
    { id: 'ssc-mts', labelHi: 'SSC MTS', labelEn: 'SSC MTS' },
  ],
  bank: [
    { id: 'ibps-po-clerk', labelHi: 'IBPS PO / Clerk', labelEn: 'IBPS PO / Clerk' },
    { id: 'sbi-po-clerk', labelHi: 'SBI PO / Clerk', labelEn: 'SBI PO / Clerk' },
    { id: 'rrb-bank', labelHi: 'RRB PO / Clerk', labelEn: 'RRB PO / Clerk' },
  ],
  rajasthan: [
    { id: 'raj-police', labelHi: 'Rajasthan Police', labelEn: 'Rajasthan Police' },
    { id: 'raj-patwari-ldc', labelHi: 'Patwari / LDC / VDO', labelEn: 'Patwari / LDC / VDO' },
    { id: 'raj-cet', labelHi: 'Rajasthan CET', labelEn: 'Rajasthan CET' },
    { id: 'rpsc-ras', labelHi: 'RPSC RAS / 2nd Grade', labelEn: 'RPSC RAS / 2nd Grade' },
    { id: 'raj-reet', labelHi: 'REET', labelEn: 'REET' },
  ],
  stet: [
    { id: 'stet-paper-1', labelHi: 'STET Paper 1', labelEn: 'STET Paper 1' },
    { id: 'stet-paper-2', labelHi: 'STET Paper 2', labelEn: 'STET Paper 2' },
  ],
  'up-police': [
    { id: 'up-constable', labelHi: 'UP Constable', labelEn: 'UP Constable' },
    { id: 'up-si', labelHi: 'UP SI (दरोगा)', labelEn: 'UP SI' },
  ],
  'bihar-ssc': [
    { id: 'bssc-inter', labelHi: 'BSSC Inter Level', labelEn: 'BSSC Inter Level' },
    { id: 'bssc-cgl', labelHi: 'BSSC CGL', labelEn: 'BSSC CGL' },
  ],
  ctet: [
    { id: 'ctet-paper-1', labelHi: 'CTET Paper 1', labelEn: 'CTET Paper 1' },
    { id: 'ctet-paper-2', labelHi: 'CTET Paper 2', labelEn: 'CTET Paper 2' },
  ],
  board: [
    { id: 'class-10', labelHi: 'Class 10th', labelEn: 'Class 10th' },
    { id: 'class-12', labelHi: 'Class 12th', labelEn: 'Class 12th' },
  ],
};

// Maps every built-in quiz ID to its specific post/sub-exam folders
const QUIZ_FOLDER_MAP: Record<string, string[]> = {
  // Railway dedicated posts
  'pyq-rrb-section-controller-2026': ['rrb-section-controller', 'rrb-ntpc'],
  'pyq-rrb-station-master-2026': ['rrb-station-master', 'rrb-ntpc'],
  'pyq-railway-2026': ['rrb-ntpc', 'rrb-alp', 'rrb-station-master', 'rrb-section-controller'],
  'pyq-railway-ntpc-2025': ['rrb-ntpc', 'rrc-group-d', 'rrb-station-master'],
  'pyq-railway-alp-2024': ['rrb-alp', 'rrb-rpf', 'rrc-group-d'],
  'pyq-railway-groupd-2022': ['rrc-group-d', 'rrb-ntpc'],
  'full-railway-ntpc-gd': [
    'rrb-ntpc',
    'rrc-group-d',
    'rrb-alp',
    'rrb-section-controller',
    'rrb-station-master',
    'rrb-rpf',
  ],

  // SSC
  'pyq-ssc-2026': ['ssc-cgl', 'ssc-chsl', 'ssc-gd', 'ssc-mts'],
  'pyq-ssc-gd-2025': ['ssc-gd', 'ssc-mts'],
  'pyq-ssc-cgl-2024': ['ssc-cgl', 'ssc-chsl'],
  'pyq-ssc-gd-2024': ['ssc-gd', 'ssc-mts'],
  'full-ssc-cgl-gd': ['ssc-cgl', 'ssc-chsl', 'ssc-gd', 'ssc-mts'],

  // Bank
  'pyq-bank-2026': ['ibps-po-clerk', 'sbi-po-clerk', 'rrb-bank'],
  'pyq-bank-2025': ['ibps-po-clerk', 'sbi-po-clerk', 'rrb-bank'],
  'pyq-bank-2024': ['ibps-po-clerk', 'sbi-po-clerk', 'rrb-bank'],
  'full-bank-ibps-sbi': ['ibps-po-clerk', 'sbi-po-clerk', 'rrb-bank'],

  // Rajasthan
  'pyq-raj-police-2026': ['raj-police', 'raj-cet'],
  'pyq-raj-patwari-2025': ['raj-patwari-ldc', 'raj-cet'],
  'pyq-rpsc-ras-2024': ['rpsc-ras', 'raj-patwari-ldc'],
  'pyq-reet-2025': ['raj-reet'],
  'full-rajasthan-exam': [
    'raj-police',
    'raj-patwari-ldc',
    'raj-cet',
    'rpsc-ras',
    'raj-reet',
  ],

  // STET & CTET
  'pyq-stet-2026': ['stet-paper-1', 'stet-paper-2'],
  'pyq-stet-2025': ['stet-paper-1', 'stet-paper-2'],
  'pyq-stet-2024': ['stet-paper-1'],
  'pyq-ctet-2023': ['ctet-paper-1'],
  'ctet-cdp-set-1': ['ctet-paper-1', 'ctet-paper-2'],
  'full-stet-ctet': ['stet-paper-1', 'stet-paper-2', 'ctet-paper-1', 'ctet-paper-2'],

  // UP Police & Bihar SSC
  'pyq-up-police-2024': ['up-constable', 'up-si'],
  'up-police-set-1': ['up-constable', 'up-si'],
  'pyq-bssc-2018': ['bssc-inter', 'bssc-cgl'],
  'bihar-ssc-set-1': ['bssc-inter', 'bssc-cgl'],
  'full-up-bihar-all': ['up-constable', 'up-si', 'bssc-inter', 'bssc-cgl'],

  // Shared practice sets
  'gk-ssc-gd-1': ['ssc-gd', 'ssc-chsl', 'rrc-group-d', 'rrb-ntpc', 'rrb-rpf'],
  'sci-general-1': ['rrc-group-d', 'rrb-ntpc', 'rrb-alp', 'ssc-cgl', 'ssc-mts'],
  'hist-polity-1': ['ssc-cgl', 'up-constable', 'up-si', 'bssc-inter', 'bssc-cgl'],
  'ca-daily-sprint': [
    'ssc-cgl',
    'ssc-gd',
    'rrb-ntpc',
    'rrc-group-d',
    'ibps-po-clerk',
    'sbi-po-clerk',
    'raj-police',
    'raj-cet',
    'up-constable',
    'bssc-inter',
  ],
  'math-reas-1': [
    'ssc-gd',
    'ssc-mts',
    'rrb-ntpc',
    'rrb-alp',
    'rrb-section-controller',
    'rrb-station-master',
    'up-constable',
    'bssc-inter',
  ],

  // Board
  'board-10-mix-1': ['class-10', 'class-12'],
};

export function getQuizFolders(quiz: Quiz): string[] {
  if (quiz.subExams && quiz.subExams.length > 0) return quiz.subExams;
  return QUIZ_FOLDER_MAP[quiz.id] ?? [];
}

export function quizMatchesFolder(quiz: Quiz, folderId: string): boolean {
  if (folderId === 'all') return true;
  return getQuizFolders(quiz).includes(folderId);
}
