import { QuestionTranslationEn, QuizTranslationEn } from './translationsEn';

export const PYQ_QUIZ_RAILWAY_POSTS_EN: Record<string, QuizTranslationEn> = {
  'pyq-rrb-section-controller-2026': {
    title: 'RRB Section Controller 2026 — Memory-Based & Model Paper',
    description:
      'Section Controller pattern (+1 / −0.33) covering train crossing, scheduling, signaling, broad gauge, and logical reasoning.',
    targetExams: 'RRB Section Controller · NTPC · 2026',
  },
  'pyq-rrb-station-master-2026': {
    title: 'RRB Station Master 2026 — Memory-Based & Model Paper',
    description:
      'Station Master (NTPC) pattern (+1 / −0.33) covering railway zones, Kavach ATP, PNR, longest platform, and signal aspects.',
    targetExams: 'RRB NTPC Station Master · 2026',
  },
};

export const PYQ_QUESTION_RAILWAY_POSTS_EN: Record<string, QuestionTranslationEn> = {
  // Section Controller
  'prsc26-q1': {
    text: 'Two trains of lengths 120 m and 180 m run in opposite directions at 54 km/h and 36 km/h. In how many seconds will they cross each other?',
    options: ['10 sec', '12 sec', '15 sec', '18 sec'],
    explanation: 'Relative speed = 90 km/h = 25 m/s. Total distance = 300 m. Time = 300 / 25 = 12 seconds.',
    topic: 'Train Crossing',
  },
  'prsc26-q2': {
    text: 'A train leaves Station A at 8:00 AM at 60 km/h toward Station B (240 km away). What time will it arrive?',
    options: ['11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM'],
    explanation: 'Travel time = 240 / 60 = 4 hours. 8:00 AM + 4 hours = 12:00 PM.',
    topic: 'Scheduling & Distance',
  },
  'prsc26-q3': {
    text: 'A station has 2 tracks. Train X arrives at 10:15 (halt 10 min) and Train Y arrives at 10:20 (halt 5 min). When are both tracks free?',
    options: ['10:20 AM', '10:25 AM', '10:30 AM', '10:35 AM'],
    explanation: 'Both Train X and Train Y depart at 10:25 AM, freeing both tracks at 10:25 AM.',
    topic: 'Track Scheduling',
  },
  'prsc26-q4': {
    text: 'What is 108 km/h converted into metres per second (m/s)?',
    options: ['20 m/s', '25 m/s', '30 m/s', '36 m/s'],
    explanation: '108 × (5 / 18) = 30 m/s.',
    topic: 'Speed Conversion',
  },
  'prsc26-q5': {
    text: 'A train moving at 72 km/h crosses a 200 m platform in 20 seconds. What is the length of the train?',
    options: ['150 m', '200 m', '250 m', '300 m'],
    explanation: 'Speed = 20 m/s. Distance covered = 400 m. Train length = 400 − 200 = 200 m.',
    topic: 'Platform & Train',
  },
  'prsc26-q6': {
    text: 'In railway operations, what does a "Red" signal indicate?',
    options: [
      'Stop completely before the signal',
      'Proceed slowly',
      'Run at maximum speed',
      'Honk and pass',
    ],
    explanation: 'A Red (Danger) aspect commands the loco pilot to bring the train to a complete halt.',
    topic: 'Signaling',
  },
  'prsc26-q7': {
    text: 'What is the standard width of Broad Gauge tracks in Indian Railways?',
    options: ['1.000 m', '1.435 m', '1.676 m', '2.000 m'],
    explanation: 'Indian Railways Broad Gauge tracks are spaced 1.676 metres (1676 mm) apart.',
    topic: 'Railway Operations',
  },
  'prsc26-q8': {
    text: 'Find the next number in the control-chart series: 10, 15, 25, 40, 60, ?',
    options: ['75', '80', '85', '90'],
    explanation: 'Differences increase by +5 each step (+5, +10, +15, +20, +25): 60 + 25 = 85.',
    topic: 'Reasoning',
  },

  // Station Master
  'prsm26-q1': {
    text: 'Where is the headquarters of Northern Railway located?',
    options: ['Lucknow', 'New Delhi', 'Prayagraj', 'Chandigarh'],
    explanation: 'Northern Railway is headquartered in New Delhi.',
    topic: 'Railway Zones',
  },
  'prsm26-q2': {
    text: 'Which station has the longest railway platform in India and the world?',
    options: ['Gorakhpur', 'Kharagpur', 'Hubballi (SSS Hubballi)', 'Howrah'],
    explanation: 'Shree Siddharoodha Swamiji Hubballi station (Karnataka) has a 1,507 m platform.',
    topic: 'Railway GK',
  },
  'prsm26-q3': {
    text: 'What is the name of Indian Railways’ indigenous Automatic Train Protection (ATP) system?',
    options: ['Shakti', 'Kavach', 'Chetak', 'Trinetra'],
    explanation: 'Kavach prevents collisions and overspeeding by automatically applying brakes if needed.',
    topic: 'Railway Safety',
  },
  'prsm26-q4': {
    text: 'What does PNR stand for on an Indian Railways ticket?',
    options: [
      'Passenger Name Record',
      'Public Number Registry',
      'Personal National Route',
      'Passenger Network Ratio',
    ],
    explanation: 'PNR stands for Passenger Name Record, a unique 10-digit booking identifier.',
    topic: 'Railway Terms',
  },
  'prsm26-q5': {
    text: 'What does a "Single Yellow" railway signal aspect mean?',
    options: [
      'Stop immediately',
      'Proceed with caution and be prepared to stop at the next signal',
      'Double your speed',
      'Shut down engine',
    ],
    explanation: 'Single Yellow (Caution) warns the driver to expect a Stop aspect ahead.',
    topic: 'Signaling',
  },
  'prsm26-q6': {
    text: 'Where is the headquarters of Western Railway located?',
    options: ['Ahmedabad', 'Surat', 'Mumbai (Churchgate)', 'Vadodara'],
    explanation: 'Western Railway is headquartered at Churchgate, Mumbai.',
    topic: 'Railway Zones',
  },
  'prsm26-q7': {
    text: 'Where is the National Academy of Indian Railways (formerly Railway Staff College) located?',
    options: ['Pune', 'Vadodara', 'Jamalpur', 'Secunderabad'],
    explanation: 'NAIR is located in Vadodara, Gujarat.',
    topic: 'Institutes',
  },
  'prsm26-q8': {
    text: 'What does a "Double Yellow" signal aspect signify?',
    options: [
      'Emergency brake',
      'Reverse the train',
      'Attention — control speed for the next signal',
      'Level crossing closed',
    ],
    explanation: 'Double Yellow (Attention) signals the driver to prepare for a caution aspect at the next signal.',
    topic: 'Signaling',
  },
};
