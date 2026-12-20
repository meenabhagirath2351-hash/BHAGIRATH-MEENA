import { QuestionTranslationEn, QuizTranslationEn } from './translationsEn';
import {
  PYQ_QUESTION_2024_2026_EN,
  PYQ_QUIZ_2024_2026_EN,
} from './pyqTranslations2024to2026En';
import {
  PYQ_QUESTION_BANK_EN,
  PYQ_QUIZ_BANK_EN,
} from './pyqTranslationsBankEn';
import {
  PYQ_QUESTION_RAJASTHAN_EN,
  PYQ_QUIZ_RAJASTHAN_EN,
} from './pyqTranslationsRajasthanEn';
import {
  PYQ_QUESTION_RAILWAY_POSTS_EN,
  PYQ_QUIZ_RAILWAY_POSTS_EN,
} from './pyqTranslationsRailwayPostsEn';
import {
  PYQ_QUESTION_ARCHIVE_EN,
  PYQ_QUIZ_ARCHIVE_EN,
} from './pyqTranslationsArchiveEn';

export const PYQ_QUIZ_EN: Record<string, QuizTranslationEn> = {
  ...PYQ_QUIZ_RAILWAY_POSTS_EN,
  ...PYQ_QUIZ_RAJASTHAN_EN,
  ...PYQ_QUIZ_BANK_EN,
  ...PYQ_QUIZ_2024_2026_EN,
  ...PYQ_QUIZ_ARCHIVE_EN,
  'pyq-ssc-gd-2024': {
    title: 'SSC GD 2024 — Memory-Based Previous Paper (Shift 1)',
    description:
      'Complete SSC GD 2024 pattern mock paper covering polity, static GK, sports, economy, and science.',
    targetExams: 'SSC GD Constable · 2024 Paper',
  },
  'pyq-railway-groupd-2022': {
    title: 'Railway Group D 2022 — Previous Year Paper (Science & GK)',
    description:
      'Repeated NCERT science, periodic table, optics, and Railway GK questions formatted with −0.33 marking.',
    targetExams: 'Railway Group D · NTPC CBT-1',
  },
  'pyq-up-police-2024': {
    title: 'UP Police Constable 2024 — Memory-Based Paper',
    description:
      'UP special GK, economy, human rights, and core Hindi vocabulary based on the 2024 exam pattern (+2 / −0.50).',
    targetExams: 'UP Police Constable · 2024 Paper',
  },
  'pyq-bssc-2018': {
    title: 'Bihar SSC Inter Level — Previous Year Paper (PT)',
    description:
      'Memory-based Bihar SSC prelims practice paper featuring Bihar history, polity, and geography (+4 / −1).',
    targetExams: 'Bihar SSC Inter Level · PYQ',
  },
  'pyq-ctet-2023': {
    title: 'CTET Paper 1 (2023) — Memory-Based Previous Paper',
    description:
      'High-yield CDP and NCERT EVS questions modeled on CTET Aug 2023 offline paper — zero negative marking.',
    targetExams: 'CTET Paper 1 · Aug 2023 Offline',
  },
};

export const PYQ_QUESTION_EN: Record<string, QuestionTranslationEn> = {
  ...PYQ_QUESTION_RAILWAY_POSTS_EN,
  ...PYQ_QUESTION_RAJASTHAN_EN,
  ...PYQ_QUESTION_BANK_EN,
  ...PYQ_QUESTION_2024_2026_EN,
  ...PYQ_QUESTION_ARCHIVE_EN,
  // SSC GD 2024
  'pssc-q1': {
    text: 'In which Part of the Indian Constitution are "Fundamental Rights" described?',
    options: ['Part II', 'Part III', 'Part IV', 'Part IV-A'],
    explanation:
      'Fundamental Rights are enshrined in Part III (Articles 12 to 35), often called the "Magna Carta of India".',
    topic: 'Polity',
  },
  'pssc-q2': {
    text: 'Lavani and Tamasha are famous folk dances of which Indian state?',
    options: ['Gujarat', 'Maharashtra', 'Rajasthan', 'Madhya Pradesh'],
    explanation:
      'Lavani and Tamasha belong to Maharashtra. Garba is from Gujarat and Ghoomar from Rajasthan.',
    topic: 'Art & Culture',
  },
  'pssc-q3': {
    text: 'According to the 2011 Census, which Indian state recorded the highest literacy rate?',
    options: ['Tamil Nadu', 'Maharashtra', 'Kerala', 'Mizoram'],
    explanation:
      'Kerala had the highest literacy rate (~94%) in Census 2011, while Bihar had the lowest (~61.8%).',
    topic: 'Census',
  },
  'pssc-q4': {
    text: 'India’s First Five-Year Plan (1951–56) was based on which economic model?',
    options: ['Mahalanobis Model', 'Harrod–Domar Model', 'Gadgil Model', 'Bombay Plan'],
    explanation:
      'The First Five-Year Plan followed the Harrod–Domar model and focused primarily on agriculture and irrigation.',
    topic: 'Economy',
  },
  'pssc-q5': {
    text: 'Who is known as the Father of the Green Revolution in India?',
    options: ['Dr. Verghese Kurien', 'Dr. M.S. Swaminathan', 'Norman Borlaug', 'Homi J. Bhabha'],
    explanation:
      'Dr. M.S. Swaminathan pioneered the Green Revolution in India (Norman Borlaug globally). Dr. Verghese Kurien led the White Revolution.',
    topic: 'Agriculture',
  },
  'pssc-q6': {
    text: 'FIFA is the international governing body of which sport?',
    options: ['Hockey', 'Cricket', 'Football', 'Basketball'],
    explanation:
      'FIFA governs world football and is headquartered in Zurich, Switzerland.',
    topic: 'Sports',
  },
  'pssc-q7': {
    text: 'Under which Article can a National Emergency be proclaimed in India?',
    options: ['Article 352', 'Article 356', 'Article 360', 'Article 368'],
    explanation:
      'Article 352 covers National Emergency, 356 President’s Rule, 360 Financial Emergency, and 368 Constitutional Amendments.',
    topic: 'Polity',
  },
  'pssc-q8': {
    text: 'The filament of an incandescent electric bulb is mainly made of which metal?',
    options: ['Copper', 'Tungsten', 'Aluminium', 'Silver'],
    explanation:
      'Tungsten has a very high melting point (~3,422°C), making it ideal for electric bulb filaments.',
    topic: 'Science',
  },
  'pssc-q9': {
    text: 'In which year was the Indian National Congress founded?',
    options: ['1885', '1905', '1911', '1920'],
    explanation:
      'The INC was founded on 28 December 1885 in Bombay by A.O. Hume, with Womesh Chunder Bonnerjee as its first president.',
    topic: 'Modern History',
  },
  'pssc-q10': {
    text: 'In which town is the famous Sun Temple ("Black Pagoda") located?',
    options: ['Puri', 'Konark', 'Khajuraho', 'Hampi'],
    explanation:
      'The 13th-century Konark Sun Temple in Odisha was built by King Narasimhadeva I.',
    topic: 'Heritage',
  },

  // Railway Group D 2022
  'prrb-q1': {
    text: 'On what property is the Modern Periodic Table based?',
    options: ['Atomic mass', 'Atomic number', 'Atomic radius', 'Density'],
    explanation:
      'Henry Moseley’s Modern Periodic Table arranges elements in increasing order of atomic number.',
    topic: 'Chemistry',
  },
  'prrb-q2': {
    text: 'What is the SI unit of the power of a lens?',
    options: ['Metre', 'Dioptre (D)', 'Candela', 'Hertz'],
    explanation:
      'Lens power P = 1/f (with f in metres) is measured in Dioptres (D).',
    topic: 'Physics',
  },
  'prrb-q3': {
    text: 'Which mirror is used as a rear-view (side) mirror in vehicles?',
    options: ['Concave mirror', 'Convex mirror', 'Plane mirror', 'Cylindrical mirror'],
    explanation:
      'A convex mirror always gives an erect, diminished image with a wider field of view.',
    topic: 'Optics',
  },
  'prrb-q4': {
    text: 'How many elements were known when Mendeleev published his Periodic Table?',
    options: ['56', '63', '92', '118'],
    explanation:
      '63 elements were known when Mendeleev introduced his table in 1869 (56 during Newlands’ Law of Octaves).',
    topic: 'Chemistry',
  },
  'prrb-q5': {
    text: 'Which tissue transports water and minerals in plants?',
    options: ['Phloem', 'Xylem', 'Parenchyma', 'Collenchyma'],
    explanation:
      'Xylem carries water and minerals from roots upward, while phloem transports prepared food throughout the plant.',
    topic: 'Biology',
  },
  'prrb-q6': {
    text: 'Which organ is primarily responsible for pumping blood throughout the human body?',
    options: ['Lungs', 'Kidney', 'Heart', 'Brain'],
    explanation:
      'The heart pumps blood across the body; kidneys filter waste from the blood.',
    topic: 'Human Body',
  },
  'prrb-q7': {
    text: 'What is the chemical formula of washing soda?',
    options: ['NaHCO₃', 'Na₂CO₃·10H₂O', 'CaOCl₂', 'NaOH'],
    explanation:
      'Washing soda is sodium carbonate decahydrate (Na₂CO₃·10H₂O). CaOCl₂ is bleaching powder.',
    topic: 'Chemistry',
  },
  'prrb-q8': {
    text: 'In which Indian state was the Panchayati Raj system first implemented?',
    options: ['Gujarat', 'Rajasthan', 'Bihar', 'Uttar Pradesh'],
    explanation:
      'Panchayati Raj was first inaugurated in Nagaur district of Rajasthan on 2 October 1959.',
    topic: 'Polity',
  },
  'prrb-q9': {
    text: 'What is the SI unit of both Work and Energy?',
    options: ['Newton', 'Joule', 'Pascal', 'Watt'],
    explanation:
      'Both work and energy share the SI unit Joule (J). Pascal is pressure and Newton is force.',
    topic: 'Physics',
  },
  'prrb-q10': {
    text: 'Between which two stations did India’s first passenger train run in 1853?',
    options: [
      'Howrah to Hooghly',
      'Bori Bunder (Mumbai) to Thane',
      'Delhi to Agra',
      'Madras to Arakkonam',
    ],
    explanation:
      'On 16 April 1853, India’s first passenger train ran 34 km from Bori Bunder (Bombay) to Thane.',
    topic: 'Railway History',
  },

  // UP Police 2024
  'pup-q1': {
    text: 'Moradabad in Uttar Pradesh is primarily famous for which industry?',
    options: ['Leather goods', 'Brass & metalware', 'Glass bangles', 'Locks'],
    explanation:
      'Moradabad is called "Brass City". Firozabad is known for bangles, Aligarh for locks, and Kanpur/Agra for leather.',
    topic: 'UP GK',
  },
  'pup-q2': {
    text: 'Who is known as the Father of the White Revolution (dairy production) in India?',
    options: ['M.S. Swaminathan', 'Verghese Kurien', 'Tribhuvandas Patel', 'Sam Pitroda'],
    explanation:
      'Dr. Verghese Kurien spearheaded Operation Flood and the White Revolution in India.',
    topic: 'Economy',
  },
  'pup-q3': {
    text: 'Which city in Uttar Pradesh is known as the "Perfume City" (Itra Nagari)?',
    options: ['Kannauj', 'Varanasi', 'Prayagraj', 'Bareilly'],
    explanation:
      'Kannauj is world-famous for traditional natural perfumes (ittar) and essential oils.',
    topic: 'UP GK',
  },
  'pup-q4': {
    text: 'From which date did Goods and Services Tax (GST) come into effect in India?',
    options: ['1 April 2017', '1 July 2017', '8 November 2016', '1 January 2018'],
    explanation:
      'GST was rolled out across India on 1 July 2017 through the 101st Constitutional Amendment.',
    topic: 'Economy',
  },
  'pup-q5': {
    text: 'Which of the following is a "Tatsam" (direct Sanskrit) Hindi word?',
    options: ['आग', 'अग्नि', 'सूरज', 'दूध'],
    explanation:
      '"अग्नि" (fire) is a direct Sanskrit Tatsam word; its evolved Tadbhav form is "आग".',
    topic: 'Hindi Grammar',
  },
  'pup-q6': {
    text: 'When is International Human Rights Day observed every year?',
    options: ['24 October', '10 December', '1 May', '14 November'],
    explanation:
      'Human Rights Day is observed on 10 December to mark the UN Universal Declaration of Human Rights (1948).',
    topic: 'Days',
  },
  'pup-q7': {
    text: 'In which city is Banaras Hindu University (BHU) located?',
    options: ['Prayagraj', 'Varanasi', 'Lucknow', 'Jhansi'],
    explanation:
      'Founded by Pandit Madan Mohan Malaviya in 1916, BHU is located in Varanasi.',
    topic: 'UP GK',
  },
  'pup-q8': {
    text: 'In which Indian state is Chilika Lake located?',
    options: ['Andhra Pradesh', 'Odisha', 'Kerala', 'West Bengal'],
    explanation:
      'Chilika Lake in Odisha is India’s largest brackish-water lagoon.',
    topic: 'Geography',
  },
  'pup-q9': {
    text: 'Where is the Sardar Vallabhbhai Patel National Police Academy located?',
    options: ['New Delhi', 'Dehradun', 'Hyderabad', 'Nashik'],
    explanation:
      'SVPNPA in Hyderabad trains Indian Police Service (IPS) officers.',
    topic: 'Institutes',
  },
  'pup-q10': {
    text: 'What does the Hindi proverb "अंगूर खट्टे हैं" (the grapes are sour) mean?',
    options: [
      'Calling something bad after failing to get it',
      'Working extremely hard',
      'Being afraid to speak the truth',
      'Celebrating victory',
    ],
    explanation:
      'It describes dismissing something as worthless simply because it could not be obtained.',
    topic: 'Hindi Grammar',
  },

  // Bihar SSC 2018
  'pbssc-q1': {
    text: 'In which year was the Patna High Court established?',
    options: ['1912', '1916', '1921', '1935'],
    explanation:
      'The Patna High Court was established on 3 February 1916.',
    topic: 'Bihar GK',
  },
  'pbssc-q2': {
    text: 'From which country’s constitution were Directive Principles of State Policy (DPSP) borrowed?',
    options: ['Canada', 'Ireland', 'Australia', 'France'],
    explanation:
      'DPSP (Part IV, Articles 36–51) were borrowed from the Irish Constitution.',
    topic: 'Polity',
  },
  'pbssc-q3': {
    text: 'What was the earliest capital of the Magadha Empire?',
    options: ['Pataliputra', 'Rajagriha (Girivraja)', 'Vaishali', 'Champa'],
    explanation:
      'Rajagriha (modern Rajgir) was Magadha’s earliest capital before Udayin shifted it to Pataliputra.',
    topic: 'Bihar History',
  },
  'pbssc-q4': {
    text: 'Which gas makes up the largest share of Earth’s atmosphere?',
    options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'],
    explanation:
      'Nitrogen accounts for roughly 78%, oxygen 21%, and CO₂ about 0.04% of Earth’s atmosphere.',
    topic: 'Science & Geography',
  },
  'pbssc-q5': {
    text: 'What is the minimum age required to become a member of the Lok Sabha?',
    options: ['21 years', '25 years', '30 years', '35 years'],
    explanation:
      'Minimum age: Lok Sabha / Vidhan Sabha = 25 yrs, Rajya Sabha = 30 yrs, President/Governor = 35 yrs.',
    topic: 'Polity',
  },
  'pbssc-q6': {
    text: 'Who led the Revolt of 1857 from Jagdishpur (Bihar)?',
    options: ['Tatya Tope', 'Veer Kunwar Singh', 'Nana Sahib', 'Rani Lakshmibai'],
    explanation:
      'Veer Kunwar Singh of Jagdishpur (Arrah) led the 1857 uprising in Bihar at age 80.',
    topic: 'Bihar History',
  },
  'pbssc-q7': {
    text: 'Which planet is closest to the Sun?',
    options: ['Venus', 'Mercury', 'Mars', 'Earth'],
    explanation:
      'Mercury is the closest planet to the Sun and the smallest in our Solar System. Venus is the hottest.',
    topic: 'Astronomy',
  },
  'pbssc-q8': {
    text: 'In which Indian state does the Sun rise first?',
    options: ['Assam', 'Arunachal Pradesh', 'Sikkim', 'Nagaland'],
    explanation:
      'Being the easternmost state of India, Arunachal Pradesh witnesses the earliest sunrise.',
    topic: 'Geography',
  },

  // CTET Paper 1 2023
  'pctet-q1': {
    text: 'In which Indian state is the "Khejri" tree—which survives with very little water—mainly found?',
    options: ['Assam', 'Rajasthan', 'Kerala', 'Himachal Pradesh'],
    explanation:
      'Khejri trees grow primarily in the desert regions of Rajasthan (featured in NCERT Class 4 EVS).',
    topic: 'EVS',
  },
  'pctet-q2': {
    text: 'Madhubani folk painting belongs to which state?',
    options: ['Madhya Pradesh', 'Bihar', 'Gujarat', 'Odisha'],
    explanation:
      'Madhubani (Mithila) art is a traditional painting style of Bihar made using rice paste and natural colors.',
    topic: 'EVS',
  },
  'pctet-q3': {
    text: 'According to Howard Gardner’s Theory of Multiple Intelligences, intelligence is:',
    options: [
      'A single fixed ability',
      'Several distinct and independent abilities',
      'Only mathematical speed',
      'Only exam scores',
    ],
    explanation:
      'Gardner proposed multiple intelligences such as linguistic, logical-mathematical, musical, spatial, and interpersonal.',
    topic: 'CDP',
  },
  'pctet-q4': {
    text: 'According to NCF 2005, what is the most effective way to teach Maths and EVS?',
    options: [
      'Memorizing definitions',
      'Connecting concepts to children’s everyday experiences',
      'Copying notes from the blackboard',
      'Holding long written exams every week',
    ],
    explanation:
      'NCF 2005 strongly recommends connecting classroom knowledge to real life outside school.',
    topic: 'Pedagogy',
  },
  'pctet-q5': {
    text: 'Malaria is transmitted by the bite of which mosquito?',
    options: [
      'Male Anopheles mosquito',
      'Female Anopheles mosquito',
      'Aedes mosquito',
      'Culex mosquito',
    ],
    explanation:
      'Malaria spreads via the Plasmodium parasite carried by female Anopheles mosquitoes. Dengue spreads via Aedes.',
    topic: 'EVS',
  },
  'pctet-q6': {
    text: '"Dysgraphia" is primarily associated with difficulty in:',
    options: ['Writing', 'Hearing', 'Reading', 'Seeing'],
    explanation:
      'Dysgraphia affects writing skills, Dyslexia affects reading, and Dyscalculia affects arithmetic.',
    topic: 'CDP',
  },
  'pctet-q7': {
    text: 'How many levels did Lawrence Kohlberg propose in his theory of moral development?',
    options: ['2 levels', '3 levels', '4 levels', '5 levels'],
    explanation:
      'Kohlberg proposed 3 levels (Pre-conventional, Conventional, Post-conventional) divided into 6 stages.',
    topic: 'CDP',
  },
  'pctet-q8': {
    text: 'Which of the following is an example of intrinsic motivation?',
    options: [
      'Studying to earn a chocolate',
      'Studying out of curiosity and joy of learning',
      'Doing homework to avoid punishment',
      'Playing only to win first prize',
    ],
    explanation:
      'Intrinsic motivation comes from internal interest, curiosity, and personal satisfaction.',
    topic: 'CDP',
  },
};
