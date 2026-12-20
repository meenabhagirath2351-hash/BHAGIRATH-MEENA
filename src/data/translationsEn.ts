export interface QuizTranslationEn {
  title: string;
  description: string;
  targetExams?: string;
}

export interface QuestionTranslationEn {
  text: string;
  options: [string, string, string, string];
  explanation: string;
  topic?: string;
}

export interface ExamTranslationEn {
  name: string;
  shortName: string;
  patternSummary: string;
  defaultDurationLabel: string;
  subjectsHint: string;
}

export const EXAM_EN: Record<string, ExamTranslationEn> = {
  ssc: {
    name: 'SSC (GD / CHSL / CGL)',
    shortName: 'SSC',
    patternSummary: '2 marks right · −0.25 wrong',
    defaultDurationLabel: '60 min',
    subjectsHint: 'GK, Maths, Reasoning, Hindi/English',
  },
  railway: {
    name: 'Railway (NTPC / Group D)',
    shortName: 'Railway',
    patternSummary: '1 mark right · 1/3 (−0.33) negative marking',
    defaultDurationLabel: '90 min',
    subjectsHint: 'General Science, GK, Current Affairs, Maths, Reasoning',
  },
  'up-police': {
    name: 'UP Police Constable / SI',
    shortName: 'UP Police',
    patternSummary: '2 marks right · −0.50 negative marking',
    defaultDurationLabel: '120 min',
    subjectsHint: 'General Hindi, GK, Polity, Reasoning, Maths',
  },
  'bihar-ssc': {
    name: 'Bihar SSC (Inter / CGL)',
    shortName: 'Bihar SSC',
    patternSummary: '4 marks right · 1 mark wrong (1/4 negative)',
    defaultDurationLabel: '135 min',
    subjectsHint: 'General Studies, Science, Maths, Reasoning, Bihar GK',
  },
  ctet: {
    name: 'CTET / Teacher Eligibility',
    shortName: 'CTET',
    patternSummary: '1 mark right · No negative marking',
    defaultDurationLabel: '150 min',
    subjectsHint: 'Child Development & Pedagogy, Language, EVS, Maths',
  },
  stet: {
    name: 'STET / State Teacher Eligibility (Bihar STET)',
    shortName: 'STET',
    patternSummary: '1 mark right · No negative marking',
    defaultDurationLabel: '150 min',
    subjectsHint: 'Art of Teaching, GK, Science, Reasoning & Subject',
  },
  bank: {
    name: 'Bank Exams (IBPS / SBI / RRB)',
    shortName: 'Bank',
    patternSummary: '1 mark right · −0.25 wrong (1/4)',
    defaultDurationLabel: '60 min',
    subjectsHint: 'Quant, Reasoning, Banking Awareness, English',
  },
  rajasthan: {
    name: 'Rajasthan (REET / Police / Patwari / RPSC)',
    shortName: 'Rajasthan',
    patternSummary: '1 mark right · −0.33 wrong (REET: 0)',
    defaultDurationLabel: '120 min',
    subjectsHint: 'Rajasthan GK, History, Geography, Art & Culture',
  },
  board: {
    name: 'Class 10 / 12 Board Exam',
    shortName: 'Class 10/12',
    patternSummary: '1 mark right · No negative marking (MCQ)',
    defaultDurationLabel: '180 min',
    subjectsHint: 'Science, Social Science, History, Geography, Hindi',
  },
};

export const QUIZ_EN: Record<string, QuizTranslationEn> = {
  'gk-ssc-gd-1': {
    title: 'SSC GD & Railway General Knowledge Set 1',
    description:
      'Frequently repeated questions on Indian geography, major rivers, national symbols, sports, and prestigious awards.',
    targetExams: 'SSC GD · CHSL · Railway Group D',
  },
  'sci-general-1': {
    title: 'General Science — Physics, Chemistry & Biology',
    description:
      'Exam-focused MCQs on SI units, vitamins, the human body, acids & bases, and everyday science.',
    targetExams: 'Railway NTPC · Group D · SSC CGL',
  },
  'hist-polity-1': {
    title: 'Indian History & Polity — Key Articles & Movements',
    description:
      'High-yield questions on fundamental rights, constitutional amendments, freedom struggle, and ancient India.',
    targetExams: 'UP Police · Bihar SSC · SSC CGL',
  },
  'ca-daily-sprint': {
    title: 'Daily Current Affairs & Static Quiz — Quick Sprint',
    description:
      'Rapid revision questions covering government schemes, space missions, Digital India, and global headquarters.',
    targetExams: 'All Competitive Exams · Daily Dose',
  },
  'math-reas-1': {
    title: 'Maths & Reasoning — Percentage, Average & Series',
    description:
      'High-scoring shortcut questions on percentages, ratios, speed-distance, simple interest, and coding.',
    targetExams: 'SSC GD · MTS · UP Police Constable',
  },
  'up-police-set-1': {
    title: 'UP Police Constable Special — UP GK & Hindi Grammar',
    description:
      'State symbols, rivers, historical sites of Uttar Pradesh along with core Hindi idioms, sandhi, and antonyms.',
    targetExams: 'UP Police Constable · SI',
  },
  'bihar-ssc-set-1': {
    title: 'Bihar SSC Inter Level — Bihar GK & General Studies',
    description:
      'Ancient history of Bihar, rivers, movements, and key places formatted for Bihar SSC (+4 / −1).',
    targetExams: 'Bihar SSC Inter Level · CGL',
  },
  'ctet-cdp-set-1': {
    title: 'CTET Special — Child Development & Pedagogy (CDP)',
    description:
      'CTET-pattern questions covering Piaget, Vygotsky, inclusive education, assessment, and NEP 2020.',
    targetExams: 'CTET Paper 1 · Paper 2 · UPTET',
  },
  'board-10-mix-1': {
    title: 'Class 10 Board Objective — Science & Social Science',
    description:
      'NCERT-based board exam multiple-choice practice set with zero negative marking.',
    targetExams: 'Class 10 · 12 Boards (UP / Bihar / MP / Rajasthan)',
  },
};

export const QUESTION_EN: Record<string, QuestionTranslationEn> = {
  // gk-ssc-gd-1
  'gk1-q1': {
    text: 'Which is the longest peninsular (South Indian) river in India?',
    options: ['Krishna', 'Kaveri', 'Godavari', 'Narmada'],
    explanation:
      'Godavari is the longest river of South India (about 1,465 km), also known as "Dakshin Ganga". It originates from Trimbakeshwar in Nashik, Maharashtra.',
    topic: 'Geography',
  },
  'gk1-q2': {
    text: 'Which is the largest state in India by area?',
    options: ['Madhya Pradesh', 'Rajasthan', 'Maharashtra', 'Uttar Pradesh'],
    explanation:
      'Rajasthan is the largest Indian state by area (342,239 sq km). By population, Uttar Pradesh is the largest state.',
    topic: 'Geography',
  },
  'gk1-q3': {
    text: 'Where is Kaziranga National Park located and what is it famous for?',
    options: [
      'Assam — One-horned rhinoceros',
      'Uttarakhand — Bengal tiger',
      'Gujarat — Asiatic lion',
      'Rajasthan — Siberian crane',
    ],
    explanation:
      'Kaziranga National Park is in Assam and is globally famous for the great Indian one-horned rhinoceros. It is also a UNESCO World Heritage Site.',
    topic: 'Environment',
  },
  'gk1-q4': {
    text: 'When is National Science Day celebrated in India every year?',
    options: ['22 March', '28 February', '14 April', '5 June'],
    explanation:
      'National Science Day is celebrated on 28 February to mark the discovery of the "Raman Effect" by Sir C.V. Raman on 28 February 1928.',
    topic: 'Important Days',
  },
  'gk1-q5': {
    text: 'Where is the headquarters of the Reserve Bank of India (RBI) located?',
    options: ['New Delhi', 'Kolkata', 'Mumbai', 'Chennai'],
    explanation:
      'RBI was established in Kolkata on 1 April 1935, and its headquarters was permanently moved to Mumbai in 1937.',
    topic: 'Economy',
  },
  'gk1-q6': {
    text: 'Which city is known as the "Manchester of India"?',
    options: ['Surat', 'Ahmedabad', 'Kanpur', 'Coimbatore'],
    explanation:
      'Ahmedabad (Gujarat) is called the Manchester of India for its major textile industry. Kanpur is known as the Manchester of North India.',
    topic: 'Geography',
  },
  'gk1-q7': {
    text: 'Who was the first Indian to win an individual Olympic gold medal?',
    options: ['Neeraj Chopra', 'Abhinav Bindra', 'Sushil Kumar', 'Milkha Singh'],
    explanation:
      'Abhinav Bindra won India’s first individual Olympic gold medal in the 10m Air Rifle event at the 2008 Beijing Olympics.',
    topic: 'Sports',
  },
  'gk1-q8': {
    text: 'Which is the highest mountain peak located entirely in undisputed Indian territory?',
    options: ['Mount Everest', 'Kanchenjunga', 'Nanda Devi', 'Anamudi'],
    explanation:
      'Kanchenjunga (8,586 m) in Sikkim is the highest peak located within undisputed Indian territory. Mount Everest lies in Nepal.',
    topic: 'Geography',
  },
  'gk1-q9': {
    text: 'Through how many Indian states does the Tropic of Cancer pass?',
    options: ['6 states', '7 states', '8 states', '9 states'],
    explanation:
      'It passes through 8 states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.',
    topic: 'Geography',
  },
  'gk1-q10': {
    text: 'Who was the first foreign national to be awarded the Bharat Ratna?',
    options: [
      'Nelson Mandela',
      'Khan Abdul Ghaffar Khan',
      'Mother Teresa',
      'Dalai Lama',
    ],
    explanation:
      'Khan Abdul Ghaffar Khan (Frontier Gandhi) received the Bharat Ratna in 1987, becoming the first foreign citizen honored with it.',
    topic: 'Awards',
  },

  // sci-general-1
  'sci1-q1': {
    text: 'Which disease is caused by a deficiency of Vitamin C?',
    options: ['Night blindness', 'Beriberi', 'Scurvy', 'Rickets'],
    explanation:
      'Deficiency of Vitamin C (ascorbic acid) causes Scurvy (bleeding gums). Night blindness is Vitamin A, Beriberi is B1, and Rickets is D.',
    topic: 'Biology',
  },
  'sci1-q2': {
    text: 'What is the SI unit of Electric Current?',
    options: ['Volt', 'Ohm', 'Watt', 'Ampere'],
    explanation:
      'The SI unit of electric current is the Ampere (A). Volt measures potential difference, Ohm resistance, and Watt power.',
    topic: 'Physics',
  },
  'sci1-q3': {
    text: 'Which is the largest gland in the human body?',
    options: ['Pancreas', 'Liver', 'Pituitary gland', 'Thyroid'],
    explanation:
      'The Liver is the largest gland in the human body. It produces bile and plays a vital role in digestion and detoxification.',
    topic: 'Biology',
  },
  'sci1-q4': {
    text: 'Which acid is primarily found in lemon juice?',
    options: ['Acetic acid', 'Citric acid', 'Lactic acid', 'Tartaric acid'],
    explanation:
      'Citrus fruits like lemon and orange contain citric acid. Vinegar has acetic acid, curd has lactic acid, and tamarind has tartaric acid.',
    topic: 'Chemistry',
  },
  'sci1-q5': {
    text: 'In which medium is the speed of sound the highest?',
    options: ['Vacuum', 'Air', 'Water', 'Solid (Steel)'],
    explanation:
      'Sound needs a medium to travel, and particles are most tightly packed in solids like steel, making sound travel fastest there. It cannot travel in vacuum.',
    topic: 'Physics',
  },
  'sci1-q6': {
    text: 'Which organelle is known as the "Powerhouse of the Cell"?',
    options: ['Ribosome', 'Lysosome', 'Mitochondria', 'Golgi body'],
    explanation:
      'Mitochondria generate cellular energy in the form of ATP, which is why they are called the powerhouse of the cell.',
    topic: 'Biology',
  },
  'sci1-q7': {
    text: 'What is the pH value of pure water?',
    options: ['0', '5.5', '7', '14'],
    explanation:
      'Pure water is neutral and has a pH value of exactly 7. Values below 7 are acidic and above 7 are basic/alkaline.',
    topic: 'Chemistry',
  },
  'sci1-q8': {
    text: 'Which lens is used to correct nearsightedness (Myopia)?',
    options: ['Convex lens', 'Concave lens', 'Cylindrical lens', 'Plane glass'],
    explanation:
      'A concave lens corrects Myopia (difficulty seeing distant objects). A convex lens corrects Hypermetropia (farsightedness).',
    topic: 'Physics',
  },
  'sci1-q9': {
    text: 'What is the chemical formula of common table salt?',
    options: ['NaHCO₃', 'NaCl', 'CaCO₃', 'HCl'],
    explanation:
      'Common salt is sodium chloride with formula NaCl. NaHCO₃ is baking soda.',
    topic: 'Chemistry',
  },
  'sci1-q10': {
    text: 'Which human blood group is called the "Universal Donor"?',
    options: ['AB+', 'O−', 'A+', 'B−'],
    explanation:
      'O negative (O−) lacks A, B, and Rh antigens, so in emergencies it can be transfused to any blood group.',
    topic: 'Biology',
  },

  // hist-polity-1
  'hp1-q1': {
    text: 'Which Article of the Indian Constitution abolishes untouchability?',
    options: ['Article 14', 'Article 17', 'Article 19', 'Article 21'],
    explanation:
      'Article 17 abolishes untouchability and forbids its practice in any form. Article 14 ensures equality before law and Article 21 protects life & liberty.',
    topic: 'Polity',
  },
  'hp1-q2': {
    text: 'In which year did Mahatma Gandhi start the Dandi March (Salt Satyagraha)?',
    options: ['1920', '1928', '1930', '1942'],
    explanation:
      'On 12 March 1930, Mahatma Gandhi began the Salt March from Sabarmati Ashram to Dandi with 78 followers.',
    topic: 'Modern History',
  },
  'hp1-q3': {
    text: 'Who was the Chairman of the Drafting Committee of the Indian Constituent Assembly?',
    options: [
      'Dr. Rajendra Prasad',
      'Dr. B.R. Ambedkar',
      'Jawaharlal Nehru',
      'Sardar Vallabhbhai Patel',
    ],
    explanation:
      'Dr. B.R. Ambedkar chaired the 7-member Drafting Committee. Dr. Rajendra Prasad was the permanent President of the Constituent Assembly.',
    topic: 'Polity',
  },
  'hp1-q4': {
    text: 'Which Constitutional Amendment granted constitutional status to Panchayati Raj?',
    options: ['42nd Amendment', '44th Amendment', '73rd Amendment', '86th Amendment'],
    explanation:
      'The 73rd Constitutional Amendment Act, 1992 gave constitutional status to Panchayati Raj and added the 11th Schedule.',
    topic: 'Polity',
  },
  'hp1-q5': {
    text: 'The First Battle of Panipat (1526) was fought between whom?',
    options: [
      'Akbar and Hemu',
      'Babur and Ibrahim Lodi',
      'Marathas and Ahmad Shah Abdali',
      'Sher Shah Suri and Humayun',
    ],
    explanation:
      'Fought on 21 April 1526, Babur defeated Ibrahim Lodi, laying the foundation of the Mughal Empire in India.',
    topic: 'Medieval History',
  },
  'hp1-q6': {
    text: 'From which country’s constitution were Fundamental Duties borrowed into the Indian Constitution?',
    options: ['USA', 'United Kingdom', 'Former USSR (Russia)', 'Ireland'],
    explanation:
      'Fundamental Duties (Article 51A) were added by the 42nd Amendment (1976) on the recommendation of the Swaran Singh Committee, inspired by the USSR.',
    topic: 'Polity',
  },
  'hp1-q7': {
    text: 'Who gave the slogan "Swaraj is my birthright and I shall have it"?',
    options: [
      'Lala Lajpat Rai',
      'Bal Gangadhar Tilak',
      'Subhas Chandra Bose',
      'Bhagat Singh',
    ],
    explanation:
      'Lokmanya Bal Gangadhar Tilak raised this iconic slogan during the Home Rule movement in 1916.',
    topic: 'Modern History',
  },
  'hp1-q8': {
    text: 'What is the tenure of a member of the Rajya Sabha?',
    options: ['4 years', '5 years', '6 years', 'Lifetime'],
    explanation:
      'Rajya Sabha is a permanent house. Each member serves a 6-year term, with one-third retiring every two years.',
    topic: 'Polity',
  },
  'hp1-q9': {
    text: 'Where did Gautam Buddha deliver his first sermon?',
    options: ['Lumbini', 'Bodh Gaya', 'Sarnath', 'Kushinagar'],
    explanation:
      'After attaining enlightenment, Buddha delivered his first sermon at Sarnath near Varanasi, known as Dharmachakra Pravartana.',
    topic: 'Ancient History',
  },
  'hp1-q10': {
    text: 'On which date was the Constitution of India adopted?',
    options: ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1949'],
    explanation:
      'The Constituent Assembly adopted the Constitution on 26 November 1949 (Constitution Day). It came into full effect on 26 January 1950.',
    topic: 'Polity',
  },

  // ca-daily-sprint
  'ca1-q1': {
    text: 'Where is the headquarters of India’s space agency ISRO located?',
    options: ['Hyderabad', 'Bengaluru', 'Thiruvananthapuram', 'Sriharikota'],
    explanation:
      'ISRO was founded on 15 August 1969 and is headquartered in Bengaluru (Karnataka). Its launch site is in Sriharikota (Andhra Pradesh).',
    topic: 'Space & Science',
  },
  'ca1-q2': {
    text: 'Which organization developed and operates UPI (Unified Payments Interface)?',
    options: ['NITI Aayog', 'SEBI', 'NPCI', 'Ministry of Finance'],
    explanation:
      'NPCI (National Payments Corporation of India) developed UPI in 2016. It is now one of the world’s largest real-time payment systems.',
    topic: 'Digital India',
  },
  'ca1-q3': {
    text: 'Who is the ex-officio Chairperson of NITI Aayog?',
    options: ['President', 'Prime Minister of India', 'Finance Minister', 'RBI Governor'],
    explanation:
      'NITI Aayog replaced the Planning Commission on 1 January 2015. The Prime Minister of India serves as its ex-officio Chairperson.',
    topic: 'Government Bodies',
  },
  'ca1-q4': {
    text: 'What was the name of the Chandrayaan-3 lander?',
    options: ['Pragyan', 'Vikram', 'Aditya', 'Gagan'],
    explanation:
      'Chandrayaan-3’s lander was named "Vikram" and its rover "Pragyan". Its soft landing on 23 August 2023 is celebrated as National Space Day.',
    topic: 'Space Missions',
  },
  'ca1-q5': {
    text: 'Where is the headquarters of the World Health Organization (WHO)?',
    options: ['New York', 'Paris', 'Geneva', 'Vienna'],
    explanation:
      'WHO is headquartered in Geneva, Switzerland, and was established on 7 April 1948 (World Health Day).',
    topic: 'Global Orgs',
  },
  'ca1-q6': {
    text: 'What is the name of India’s first space mission to study the Sun?',
    options: ['Suryayaan-1', 'Aditya-L1', 'Bhaskar-L1', 'Mars Orbiter'],
    explanation:
      'ISRO launched Aditya-L1 in September 2023 to study the solar corona and solar winds from Lagrange Point 1.',
    topic: 'Space Missions',
  },
  'ca1-q7': {
    text: 'What was the primary objective of the Pradhan Mantri Jan Dhan Yojana (PMJDY)?',
    options: [
      'Rural road construction',
      'Financial inclusion (bank accounts for all)',
      'Solar irrigation pumps',
      'Free laptop distribution',
    ],
    explanation:
      'Launched on 28 August 2014, PMJDY aims to provide universal access to banking, insurance, and direct benefit transfers (DBT).',
    topic: 'Govt Schemes',
  },
  'ca1-q8': {
    text: 'Which country is NOT one of the original five BRICS member nations?',
    options: ['Brazil', 'Russia', 'Japan', 'South Africa'],
    explanation:
      'The original five BRICS nations are Brazil, Russia, India, China, and South Africa. Japan is not a member.',
    topic: 'Global Orgs',
  },

  // math-reas-1
  'mr1-q1': {
    text: 'If an article costs ₹500 and is sold at a 20% discount, what is its selling price?',
    options: ['₹380', '₹400', '₹420', '₹450'],
    explanation:
      '20% of 500 = (500 × 20) / 100 = ₹100. Therefore, Selling Price = 500 − 100 = ₹400.',
    topic: 'Percentage & Discount',
  },
  'mr1-q2': {
    text: 'What is the next term in the number series?  2, 6, 12, 20, 30, ?',
    options: ['36', '40', '42', '44'],
    explanation:
      'Differences increase by +2 each time (+4, +6, +8, +10), so next difference is +12: 30 + 12 = 42. (Also n(n+1): 6×7 = 42.)',
    topic: 'Number Series',
  },
  'mr1-q3': {
    text: 'The average of 5 numbers is 20. If 4 is added to each number, what is the new average?',
    options: ['20', '24', '25', '40'],
    explanation:
      'Adding a constant k to every number increases the average by k. New average = 20 + 4 = 24.',
    topic: 'Average',
  },
  'mr1-q4': {
    text: 'A train travels at 72 km/h. What is its speed in metres per second (m/s)?',
    options: ['15 m/s', '18 m/s', '20 m/s', '25 m/s'],
    explanation:
      'To convert km/h to m/s, multiply by 5/18: 72 × (5/18) = 4 × 5 = 20 m/s.',
    topic: 'Speed & Distance',
  },
  'mr1-q5': {
    text: 'In a code language, if CAT is written as 24 (C=3, A=1, T=20), how is DOG written?',
    options: ['22', '24', '26', '28'],
    explanation:
      'Sum of alphabet positions: D=4, O=15, G=7. So 4 + 15 + 7 = 26.',
    topic: 'Coding-Decoding',
  },
  'mr1-q6': {
    text: 'What is the simple interest on ₹2,000 at 5% per annum for 3 years?',
    options: ['₹250', '₹300', '₹350', '₹400'],
    explanation:
      'SI = (P × R × T) / 100 = (2000 × 5 × 3) / 100 = ₹300.',
    topic: 'Simple Interest',
  },
  'mr1-q7': {
    text: 'Ram bought a bicycle for ₹1,200 and sold it for ₹1,500. What is his profit percentage?',
    options: ['20%', '22.5%', '25%', '30%'],
    explanation:
      'Profit = 1500 − 1200 = ₹300. Profit % = (300 / 1200) × 100 = 25%.',
    topic: 'Profit & Loss',
  },
  'mr1-q8': {
    text: 'A can finish a work in 10 days and B in 15 days. Together they will finish it in how many days?',
    options: ['5 days', '6 days', '8 days', '12 days'],
    explanation:
      'Total work = LCM(10, 15) = 30 units. A’s rate = 3, B’s rate = 2. Combined = 5/day. Time = 30 / 5 = 6 days.',
    topic: 'Time & Work',
  },

  // up-police-set-1
  'up1-q1': {
    text: 'Which is the state tree of Uttar Pradesh?',
    options: ['Banyan', 'Ashoka', 'Peepal', 'Neem'],
    explanation:
      'Ashoka is the state tree of Uttar Pradesh. The state animal is Barasingha, state bird is Sarus crane, and state flower is Palash.',
    topic: 'UP GK',
  },
  'up1-q2': {
    text: 'What is the meaning of the Hindi idiom "अंधेरे में तीर चलाना" (shooting an arrow in the dark)?',
    options: [
      'Taking a precise aim',
      'Making a blind guess without facts',
      'Running away in fear',
      'Hunting at night',
    ],
    explanation:
      'The idiom means acting blindly or guessing without certain information.',
    topic: 'Hindi Grammar',
  },
  'up1-q3': {
    text: 'Which is the longest river flowing through Uttar Pradesh?',
    options: ['Yamuna', 'Ganga', 'Ghaghara', 'Gomti'],
    explanation:
      'The Ganga flows through 28 districts in Uttar Pradesh for roughly 1,450 km, making it the longest river in the state.',
    topic: 'UP Geography',
  },
  'up1-q4': {
    text: 'What is the correct sandhi split of the Hindi word "सदैव" (Sadaiv)?',
    options: ['सद + एव', 'सदा + एव', 'सदा + ऐव', 'सत् + एव'],
    explanation:
      'सदा + एव = सदैव. This is an example of Vriddhi Swar Sandhi (आ + ए = ऐ).',
    topic: 'Sandhi',
  },
  'up1-q5': {
    text: 'In which district of Uttar Pradesh is Dudhwa National Park situated?',
    options: ['Pilibhit', 'Lakhimpur Kheri', 'Sonbhadra', 'Bahraich'],
    explanation:
      'Dudhwa National Park lies in Lakhimpur Kheri district along the India–Nepal border and is known for tigers and swamp deer.',
    topic: 'UP GK',
  },
  'up1-q6': {
    text: 'What is the antonym of the Hindi word "उत्कर्ष" (progress/rise)?',
    options: ['प्रगति (progress)', 'अपकर्ष (decline)', 'विकास (growth)', 'संकर्ष'],
    explanation:
      '"उत्कर्ष" means rise or prosperity; its exact opposite is "अपकर्ष" (decline/downfall).',
    topic: 'Antonyms',
  },
  'up1-q7': {
    text: 'Lucknow is situated on the banks of which river?',
    options: ['Ganga', 'Saryu', 'Gomti', 'Rapti'],
    explanation:
      'Lucknow stands on the Gomti River. Ayodhya is on the Saryu and Gorakhpur on the Rapti.',
    topic: 'UP GK',
  },
  'up1-q8': {
    text: 'The Kakori Train Action (1925) was carried out by revolutionaries of which organization?',
    options: [
      'Ghadar Party',
      'Hindustan Republican Association (HRA)',
      'Anushilan Samiti',
      'Swaraj Party',
    ],
    explanation:
      'On 9 August 1925, Ram Prasad Bismil, Ashfaqulla Khan, and other HRA members intercepted a government cash train near Kakori.',
    topic: 'UP History',
  },

  // bihar-ssc-set-1
  'bs1-q1': {
    text: 'Which Gupta ruler founded the ancient Nalanda University?',
    options: ['Samudragupta', 'Kumaragupta I', 'Chandragupta II', 'Skandagupta'],
    explanation:
      'In the 5th century CE, Gupta emperor Kumaragupta I founded the renowned Nalanda University.',
    topic: 'Bihar History',
  },
  'bs1-q2': {
    text: 'Which river is known as the "Sorrow of Bihar"?',
    options: ['Gandak', 'Kosi', 'Son', 'Bagmati'],
    explanation:
      'The Kosi river is called the "Sorrow of Bihar" due to frequent course changes and devastating annual floods.',
    topic: 'Bihar Geography',
  },
  'bs1-q3': {
    text: 'At whose request did Gandhiji launch the Champaran Satyagraha in 1917?',
    options: [
      'Dr. Rajendra Prasad',
      'Raj Kumar Shukla',
      'Anugrah Narayan Sinha',
      'Jayaprakash Narayan',
    ],
    explanation:
      'Indigo farmer Raj Kumar Shukla invited Gandhiji to Champaran in 1917 to oppose the exploitative tinkathia system.',
    topic: 'Modern History',
  },
  'bs1-q4': {
    text: 'In which district of Bihar is Valmiki National Park located?',
    options: ['Gaya', 'West Champaran', 'Rohtas', 'Nalanda'],
    explanation:
      'Valmiki Tiger Reserve / National Park in West Champaran is the only national park in Bihar.',
    topic: 'Bihar Geography',
  },
  'bs1-q5': {
    text: 'Which is the largest district in Bihar by area?',
    options: ['Patna', 'Gaya', 'West Champaran', 'East Champaran'],
    explanation:
      'West Champaran is the largest district by area in Bihar, while Patna is the largest by population.',
    topic: 'Bihar GK',
  },
  'bs1-q6': {
    text: 'Where is the tomb of Sher Shah Suri located in Bihar?',
    options: ['Patna', 'Sasaram', 'Munger', 'Rajgir'],
    explanation:
      'Sher Shah Suri’s iconic red sandstone mausoleum stands inside an artificial lake in Sasaram (Rohtas district).',
    topic: 'Medieval History',
  },
  'bs1-q7': {
    text: 'On which date is Bihar Diwas celebrated every year?',
    options: ['22 March', '1 May', '15 November', '26 January'],
    explanation:
      'Bihar was carved out of the Bengal Presidency on 22 March 1912, commemorated annually as Bihar Diwas.',
    topic: 'Bihar GK',
  },
  'bs1-q8': {
    text: 'Where was Lord Mahavira, the 24th Jain Tirthankara, born?',
    options: ['Pawapuri', 'Vaishali (Kundagrama)', 'Bodh Gaya', 'Rajgir'],
    explanation:
      'Lord Mahavira was born at Kundagrama near Vaishali and attained nirvana at Pawapuri (Nalanda).',
    topic: 'Ancient History',
  },

  // ctet-cdp-set-1
  'ct1-q1': {
    text: 'According to Lev Vygotsky, what plays the most important role in a child’s cognitive development?',
    options: [
      'Only heredity',
      'Social interaction and language',
      'Only rote memorization',
      'Punishment and rewards',
    ],
    explanation:
      'Vygotsky’s socio-cultural theory emphasizes that children learn best through social interaction, culture, and language.',
    topic: 'Vygotsky',
  },
  'ct1-q2': {
    text: 'In which stage of Jean Piaget’s cognitive development do children develop "Object Permanence"?',
    options: [
      'Sensorimotor stage (0–2 years)',
      'Pre-operational stage (2–7 years)',
      'Concrete operational stage (7–11 years)',
      'Formal operational stage (11+ years)',
    ],
    explanation:
      'By the end of the sensorimotor stage (0–2 yrs), infants understand that objects continue to exist even when out of sight.',
    topic: 'Jean Piaget',
  },
  'ct1-q3': {
    text: 'What is the core principle of Inclusive Education?',
    options: [
      'Teaching special-needs children in separate schools',
      'Educating all children together in one classroom with appropriate support',
      'Focusing only on gifted learners',
      'Testing every learner at the exact same pace',
    ],
    explanation:
      'Inclusive education welcomes learners of all backgrounds and abilities into the same supportive classroom environment.',
    topic: 'Inclusive Education',
  },
  'ct1-q4': {
    text: 'In NEP 2020, the old 10+2 school structure is replaced by which framework?',
    options: ['6+3+3+3', '5+3+3+4', '5+4+3+2', '4+4+4+3'],
    explanation:
      'NEP 2020 adopts the 5+3+3+4 design: Foundational (5), Preparatory (3), Middle (3), and Secondary (4) stages.',
    topic: 'NEP 2020',
  },
  'ct1-q5': {
    text: 'Dyslexia is primarily a learning disability associated with which skill?',
    options: ['Reading', 'Speaking', 'Running', 'Drawing'],
    explanation:
      'Dyslexia is a reading-related learning difficulty involving trouble identifying letters, speech sounds, and decoding words.',
    topic: 'Learning Disabilities',
  },
  'ct1-q6': {
    text: 'In Vygotsky’s theory, what does "Scaffolding" mean?',
    options: [
      'Leaving the child completely alone',
      'Temporary support and guidance given while learning a task',
      'Shortening the syllabus',
      'Allowing copying in exams',
    ],
    explanation:
      'Scaffolding is temporary assistance provided by an adult or skilled peer, gradually removed as the learner becomes independent.',
    topic: 'Vygotsky',
  },
  'ct1-q7': {
    text: 'Which of the following is an example of "Formative Assessment"?',
    options: [
      'Final annual exam at year-end',
      'Classroom questioning, observation & instant feedback',
      'Board exam scorecard',
      'Ranking purely on percentages',
    ],
    explanation:
      'Formative assessment happens continuously during teaching so teachers and students can improve learning in real time.',
    topic: 'Assessment',
  },
  'ct1-q8': {
    text: 'What is the role of the teacher in a child-centered classroom?',
    options: [
      'Strict controller who only lectures',
      'Facilitator of the learning process',
      'Only dictating answers from the board',
      'Authority focused only on punishment',
    ],
    explanation:
      'In child-centered education, learners actively construct knowledge while the teacher acts as a guide and facilitator.',
    topic: 'Pedagogy',
  },

  // board-10-mix-1
  'bd1-q1': {
    text: 'According to the law of reflection of light, what is the relation between angle of incidence (i) and reflection (r)?',
    options: ['i > r', 'i < r', 'i = r', 'i + r = 90°'],
    explanation:
      'The law of reflection states that the angle of incidence is always equal to the angle of reflection (∠i = ∠r).',
    topic: 'Physics',
  },
  'bd1-q2': {
    text: 'Which gas is released by plants during photosynthesis?',
    options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Methane'],
    explanation:
      'Using sunlight, chlorophyll, water, and CO₂, plants make food and release oxygen gas.',
    topic: 'Biology',
  },
  'bd1-q3': {
    text: 'Which is the correct mathematical formula of Ohm’s Law?',
    options: ['V = I + R', 'V = I / R', 'V = I × R', 'R = V × I'],
    explanation:
      'At constant temperature, potential difference (V) is directly proportional to current (I): V = I × R.',
    topic: 'Electricity',
  },
  'bd1-q4': {
    text: 'Which of the following is a "renewable" energy resource?',
    options: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'],
    explanation:
      'Solar, wind, and hydro energy replenish naturally and continuously, making them renewable resources.',
    topic: 'Geography',
  },
  'bd1-q5': {
    text: 'In which type of soil is cotton mainly grown in India?',
    options: ['Alluvial soil', 'Black soil (Regur)', 'Red soil', 'Desert soil'],
    explanation:
      'Black soil retains moisture well, making it ideal for cotton cultivation (also called black cotton soil).',
    topic: 'Geography',
  },
  'bd1-q6': {
    text: 'Why is power sharing considered desirable in a democracy?',
    options: [
      'To reduce social conflict and improve stability',
      'To maintain single-party rule',
      'To eliminate elections',
      'To limit minority rights',
    ],
    explanation:
      'Power sharing reduces conflict among social groups and ensures political stability and democratic legitimacy.',
    topic: 'Civics',
  },
  'bd1-q7': {
    text: 'In which city and year did the Jallianwala Bagh massacre take place?',
    options: [
      'Lahore, 1920',
      'Amritsar, 1919',
      'Delhi, 1930',
      'Calcutta, 1911',
    ],
    explanation:
      'On 13 April 1919 (Baisakhi), General Dyer opened fire on a peaceful gathering at Jallianwala Bagh in Amritsar.',
    topic: 'History',
  },
  'bd1-q8': {
    text: 'How many chambers does the human heart have?',
    options: ['2', '3', '4', '5'],
    explanation:
      'The human heart has 4 chambers: two upper atria and two lower ventricles, keeping oxygenated and deoxygenated blood separate.',
    topic: 'Biology',
  },
};

export const NOTE_EN: Record<
  string,
  {
    title: string;
    category: string;
    pagesLabel: string;
    summary: string;
    highlights: string[];
    previewLines: string[];
    ctaLabel: string;
  }
> = {
  'note-1000-gk': {
    title: '1000 Most Important GK One-Liner PDF',
    category: 'General Knowledge',
    pagesLabel: '48 pages · Bilingual',
    summary:
      'Subject-wise compilation of repeated SSC GD, Railway NTPC, and UP Police questions from the last 5 years.',
    highlights: [
      'Covers History, Geography, Polity & Economy',
      'Clean mobile-friendly print-ready layout',
      'Built for rapid last-10-day exam revision',
    ],
    previewLines: [
      '1. India shares its longest land border with Bangladesh (4,096.7 km).',
      '2. Dr. Ambedkar called Article 32 (Constitutional Remedies) the heart & soul of the Constitution.',
      '3. Hirakud Dam is built on the Mahanadi River in Odisha.',
      '4. Jim Corbett (Uttarakhand, 1936) is India’s first national park.',
      '5. Panchatantra was written by Vishnu Sharma.',
    ],
    ctaLabel: 'Buy via UPI (₹49)',
  },
  'note-science-oneliner': {
    title: 'General Science Quick Revision Notes',
    category: 'Science',
    pagesLabel: '24 pages · Free preview',
    summary:
      'Simple summary of SI units, vitamin deficiency diseases, chemical formulas, and human organ systems.',
    highlights: [
      'Tailored for Railway Group D & NTPC',
      'Acids, bases & periodic table essentials',
      'Read directly here or print anytime',
    ],
    previewLines: [
      '• SI Unit of Force: Newton | Work: Joule | Power: Watt',
      '• Baking Soda: NaHCO₃ | Washing Soda: Na₂CO₃·10H₂O',
      '• RBC lifespan: ~120 days | WBC: immune defense',
      '• Sound intensity is measured in decibels (dB).',
      '• Acid found in milk/curd: Lactic acid.',
    ],
    ctaLabel: 'Read full preview',
  },
  'note-polity-articles': {
    title: '50 Key Articles of the Indian Constitution',
    category: 'History & Polity',
    pagesLabel: '16 pages · PDF Notes',
    summary:
      'Only the highest-yield articles from Article 1 to 395 that consistently appear in competitive exams.',
    highlights: [
      'Fundamental Rights (12–35) & DPSP (36–51)',
      'President, Parliament & Emergency provisions',
      'Includes key constitutional amendments list',
    ],
    previewLines: [
      '• Article 14: Equality before the law',
      '• Article 17: Abolition of untouchability',
      '• Article 21A: Free & compulsory education (ages 6–14)',
      '• Article 40: Organization of village panchayats',
      '• Articles 352 / 356 / 360: National, State & Financial emergencies',
    ],
    ctaLabel: 'Buy via UPI (₹29)',
  },
};

export const BOOK_EN: Record<
  string,
  { title: string; author: string; whyGood: string }
> = {
  'book-lucent': {
    title: 'Lucent General Knowledge (Hindi / English)',
    author: 'Lucent Publication',
    whyGood: 'Most trusted compact reference for rapid revision of static GK, history, science, and polity.',
  },
  'book-rs-aggarwal': {
    title: 'Quantitative Aptitude (Ankganit)',
    author: 'Dr. R.S. Aggarwal',
    whyGood: 'Step-by-step solved examples and practice sets from beginner level to exam difficulty.',
  },
  'book-reasoning': {
    title: 'Verbal & Non-Verbal Reasoning',
    author: 'Arihant / K.P. Singh',
    whyGood: 'Extensive practice drills for coding-decoding, number series, direction sense, and seating puzzles.',
  },
};

export const UPDATE_EN: Record<
  string,
  { exam: string; status: string; dateLabel: string; note: string }
> = {
  'upd-1': {
    exam: 'SSC GD / CHSL Mock Practice',
    status: 'Regular update',
    dateLabel: 'Every Sunday',
    note: 'Fresh previous-year pattern bilingual sets are shared on the Telegram channel.',
  },
  'upd-2': {
    exam: 'Railway NTPC & Group D',
    status: 'Prep guide',
    dateLabel: 'Active',
    note: 'Practice CBT-style with General Science and −0.33 negative marking enabled.',
  },
  'upd-3': {
    exam: 'UP / Bihar / Rajasthan Police',
    status: 'Revision series',
    dateLabel: 'Updated',
    note: 'Timed quizzes available for History, Polity, Hindi Grammar, and State GK.',
  },
};
