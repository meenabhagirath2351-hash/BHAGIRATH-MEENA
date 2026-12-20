import { QuestionTranslationEn, QuizTranslationEn } from './translationsEn';

export const PYQ_QUIZ_ARCHIVE_EN: Record<string, QuizTranslationEn> = {
  'pyq-rrb-ntpc-2021': {
    title: 'RRB NTPC 2021 (CBT-1) — Memory-Based Previous Paper',
    description:
      'Frequently repeated computer, science, history, and geography questions from RRB NTPC 2021 (−0.33 marking).',
    targetExams: 'RRB NTPC · CBT-1 · 2021 Paper',
  },
  'pyq-rrb-alp-2018': {
    title: 'RRB ALP & Technician 2018 — Memory-Based Previous Paper',
    description:
      'Physics, chemistry, biology, and unit-conversion questions modeled on RRB ALP 2018 (−0.33 marking).',
    targetExams: 'RRB ALP · Technician · 2018 Paper',
  },
  'pyq-rrb-rpf-2019': {
    title: 'RPF SI / Constable 2019 — Memory-Based Previous Paper',
    description:
      'Polity, modern history, geography, and railway security questions from RPF 2019 (−0.33 marking).',
    targetExams: 'RPF SI · RPF Constable · 2019 Paper',
  },
  'pyq-ssc-cgl-2022': {
    title: 'SSC CGL 2022 — Memory-Based Previous Paper (GK & Polity)',
    description:
      'Constitutional amendments, classical dances, battles, and economy from SSC CGL 2022 (+2 / −0.25).',
    targetExams: 'SSC CGL · CHSL · 2022 Paper',
  },
  'pyq-ssc-chsl-2020': {
    title: 'SSC CHSL / MTS 2020 — Memory-Based Previous Paper',
    description:
      'Static GK, books & authors, dams, sports, and vitamins based on SSC CHSL/MTS 2020 (+2 / −0.25).',
    targetExams: 'SSC CHSL · MTS · 2020 Paper',
  },
  'pyq-bank-ibps-2022': {
    title: 'IBPS / SBI PO & Clerk 2022 — Memory-Based Previous Paper',
    description:
      'Banking awareness covering IRDAI, IMPS, SBI history, financial year, PAN, and ₹1 note rules (+1 / −0.25).',
    targetExams: 'IBPS · SBI · RRB · 2022 Paper',
  },
  'pyq-raj-patwari-2021': {
    title: 'Rajasthan Patwari & REET 2021 — Memory-Based Previous Paper',
    description:
      'Rajasthan forts, rivers, unification stages, Rajasthan Day, and folk instruments (+1 / −0.33).',
    targetExams: 'Rajasthan Patwari · REET · 2021 Paper',
  },
  'pyq-up-police-2019': {
    title: 'UP Police Constable 2019 — Memory-Based Previous Paper',
    description:
      'UP special GK, first woman governor/CM, Hindi idioms & synonyms from UP Police 2019 (+2 / −0.50).',
    targetExams: 'UP Police Constable · SI · 2019 Paper',
  },
};

export const PYQ_QUESTION_ARCHIVE_EN: Record<string, QuestionTranslationEn> = {
  // RRB NTPC 2021
  'pntpc21-q1': {
    text: 'In computers, what does CPU stand for?',
    options: [
      'Central Process Utility',
      'Central Processing Unit',
      'Control Program Unit',
      'Central Power Unit',
    ],
    explanation: 'CPU (Central Processing Unit) is called the brain of a computer.',
    topic: 'Computer',
  },
  'pntpc21-q2': {
    text: 'In which year was the Partition of Bengal annulled?',
    options: ['1905', '1907', '1911', '1919'],
    explanation: 'Partitioned in 1905 by Lord Curzon, it was annulled at the Delhi Durbar of 1911.',
    topic: 'Modern History',
  },
  'pntpc21-q3': {
    text: 'When is World Environment Day celebrated every year?',
    options: ['22 April', '5 June', '16 September', '11 July'],
    explanation: '5 June is World Environment Day; 22 April is Earth Day; 16 September is Ozone Day.',
    topic: 'Important Days',
  },
  'pntpc21-q4': {
    text: 'Which is the largest planet in our Solar System?',
    options: ['Saturn', 'Jupiter', 'Mars', 'Neptune'],
    explanation: 'Jupiter is the largest planet by both size and mass.',
    topic: 'Geography',
  },
  'pntpc21-q5': {
    text: 'What does HTTP stand for?',
    options: [
      'Hyper Text Transfer Protocol',
      'High Transfer Text Process',
      'Hyper Tool Transfer Path',
      'Home Text Transmission Protocol',
    ],
    explanation: 'HTTP is the standard web communication protocol between browsers and servers.',
    topic: 'Computer',
  },
  'pntpc21-q6': {
    text: 'Who was the first Indian to win the Nobel Peace Prize?',
    options: ['Rabindranath Tagore', 'Mother Teresa', 'Kailash Satyarthi', 'Amartya Sen'],
    explanation: 'Mother Teresa won the Nobel Peace Prize in 1979 (Kailash Satyarthi in 2014).',
    topic: 'Awards',
  },
  'pntpc21-q7': {
    text: 'Who founded the Ghadar Party in San Francisco in 1913?',
    options: ['Bhagat Singh', 'Lala Har Dayal', 'Subhas Chandra Bose', 'Rash Behari Bose'],
    explanation: 'Lala Har Dayal and Sohan Singh Bhakna established the Ghadar Party in 1913.',
    topic: 'Modern History',
  },
  'pntpc21-q8': {
    text: 'What is the main purpose of the Sukanya Samriddhi Yojana?',
    options: [
      'Farm loans',
      'Savings scheme for a girl child’s education & future',
      'Railway ticket booking',
      'Small business subsidies',
    ],
    explanation: 'It is a high-interest government savings account designed for girls under Beti Bachao Beti Padhao.',
    topic: 'Govt Schemes',
  },

  // RRB ALP 2018
  'palp18-q1': {
    text: 'What is the SI unit of Power?',
    options: ['Joule', 'Newton', 'Watt', 'Ampere'],
    explanation: 'Power = Work / Time, measured in Watts (W) or Joules per second.',
    topic: 'Physics',
  },
  'palp18-q2': {
    text: 'Which gas is commonly known as "Laughing Gas"?',
    options: ['Nitrogen dioxide', 'Nitrous oxide (N₂O)', 'Ammonia', 'Methane'],
    explanation: 'Nitrous oxide (N₂O) is called laughing gas.',
    topic: 'Chemistry',
  },
  'palp18-q3': {
    text: 'How many bones are present in a normal adult human body?',
    options: ['200', '206', '212', '300'],
    explanation: 'An adult human has 206 bones (newborns have around 300).',
    topic: 'Biology',
  },
  'palp18-q4': {
    text: 'Which element has the chemical symbol "Au"?',
    options: ['Silver', 'Gold', 'Copper', 'Aluminium'],
    explanation: 'Au (from Latin Aurum) denotes Gold; Ag (Argentum) denotes Silver.',
    topic: 'Chemistry',
  },
  'palp18-q5': {
    text: 'One Horse Power (1 HP) is equal to how many Watts?',
    options: ['500 W', '746 W', '1000 W', '1200 W'],
    explanation: '1 HP equals 746 Watts.',
    topic: 'Physics',
  },
  'palp18-q6': {
    text: 'Which acid is found in vinegar?',
    options: ['Citric acid', 'Acetic acid', 'Lactic acid', 'Formic acid'],
    explanation: 'Vinegar contains acetic acid (CH₃COOH). Ant stings contain formic acid.',
    topic: 'Chemistry',
  },
  'palp18-q7': {
    text: 'Which is the largest part of the human brain?',
    options: ['Cerebellum', 'Cerebrum', 'Medulla', 'Pons'],
    explanation: 'The cerebrum controls thinking, memory, and voluntary movements.',
    topic: 'Biology',
  },
  'palp18-q8': {
    text: 'What is the SI unit of Pressure?',
    options: ['Joule', 'Newton', 'Pascal (Pa)', 'Hertz'],
    explanation: 'Pressure = Force / Area (N/m²), known as the Pascal (Pa).',
    topic: 'Physics',
  },

  // RPF 2019
  'prpf19-q1': {
    text: 'Who was the first President of India?',
    options: [
      'Dr. Sarvepalli Radhakrishnan',
      'Dr. Rajendra Prasad',
      'Pandit Jawaharlal Nehru',
      'Sardar Vallabhbhai Patel',
    ],
    explanation: 'Dr. Rajendra Prasad served as India’s first President (1950–1962).',
    topic: 'Polity',
  },
  'prpf19-q2': {
    text: 'How many Schedules are currently in the Indian Constitution?',
    options: ['8', '10', '12', '14'],
    explanation: 'Originally 8 Schedules; amendments expanded the Constitution to 12 Schedules.',
    topic: 'Polity',
  },
  'prpf19-q3': {
    text: 'Who founded the Arya Samaj in 1875?',
    options: [
      'Raja Ram Mohan Roy',
      'Swami Dayananda Saraswati',
      'Swami Vivekananda',
      'Ishwar Chandra Vidyasagar',
    ],
    explanation: 'Swami Dayananda Saraswati founded Arya Samaj in Bombay in 1875.',
    topic: 'Modern History',
  },
  'prpf19-q4': {
    text: 'The Radcliffe Line forms the international boundary between:',
    options: ['India and China', 'India and Pakistan', 'India and Nepal', 'India and Myanmar'],
    explanation: 'Drawn in 1947 by Sir Cyril Radcliffe between India and Pakistan/Bangladesh.',
    topic: 'Geography',
  },
  'prpf19-q5': {
    text: 'What is the retirement age of a Supreme Court judge in India?',
    options: ['60 years', '62 years', '65 years', '68 years'],
    explanation: 'Supreme Court judges retire at 65; High Court judges retire at 62.',
    topic: 'Polity',
  },
  'prpf19-q6': {
    text: 'Who was the founder of the Maurya Empire?',
    options: ['Ashoka', 'Bindusara', 'Chandragupta Maurya', 'Samudragupta'],
    explanation: 'Guided by Chanakya, Chandragupta Maurya established the empire in 322 BCE.',
    topic: 'Ancient History',
  },
  'prpf19-q7': {
    text: 'On the banks of which river is the Taj Mahal situated?',
    options: ['Ganga', 'Yamuna', 'Gomti', 'Chambal'],
    explanation: 'The Taj Mahal stands on the southern bank of the Yamuna River in Agra.',
    topic: 'Heritage',
  },
  'prpf19-q8': {
    text: 'Under which Act was the Railway Protection Force (RPF) constituted?',
    options: ['RPF Act 1957', 'Railways Act 1989', 'IPC 1860', 'CrPC 1973'],
    explanation: 'RPF gained statutory status under the RPF Act of 1957.',
    topic: 'Railway Security',
  },

  // SSC CGL 2022
  'pssc22-q1': {
    text: 'Which Constitutional Amendment is known as the "Mini Constitution"?',
    options: ['42nd Amendment (1976)', '44th Amendment (1978)', '73rd Amendment', '86th Amendment'],
    explanation: 'The 42nd Amendment introduced sweeping changes including Fundamental Duties and Preamble updates.',
    topic: 'Polity',
  },
  'pssc22-q2': {
    text: 'Pandit Ravi Shankar was a world-renowned maestro of which instrument?',
    options: ['Tabla', 'Sitar', 'Sarod', 'Flute'],
    explanation: 'Pt. Ravi Shankar was a legendary sitar maestro honored with the Bharat Ratna (1999).',
    topic: 'Art & Culture',
  },
  'pssc22-q3': {
    text: 'The Second Battle of Tarain (1192) was fought between:',
    options: [
      'Babur and Rana Sanga',
      'Prithviraj Chauhan and Muhammad Ghori',
      'Akbar and Hemu',
      'Ashoka and Kalinga',
    ],
    explanation: 'Muhammad Ghori defeated Prithviraj Chauhan in the Second Battle of Tarain (1192).',
    topic: 'Medieval History',
  },
  'pssc22-q4': {
    text: 'What is the normal tenure of the Lok Sabha?',
    options: ['4 years', '5 years', '6 years', '7 years'],
    explanation: 'The normal term of the Lok Sabha is 5 years from its first sitting.',
    topic: 'Polity',
  },
  'pssc22-q5': {
    text: 'Who authored the ancient treatise "Arthashastra"?',
    options: ['Kalidasa', 'Kautilya (Chanakya)', 'Banabhatta', 'Vishakhadatta'],
    explanation: 'Kautilya (Chanakya) authored Arthashastra on statecraft and economics.',
    topic: 'Ancient History',
  },
  'pssc22-q6': {
    text: 'In which Indian state is the Sundarbans mangrove delta located?',
    options: ['Gujarat', 'West Bengal', 'Odisha', 'Andhra Pradesh'],
    explanation: 'The Sundarbans in West Bengal is the world’s largest mangrove forest.',
    topic: 'Geography',
  },
  'pssc22-q7': {
    text: 'Who was the first Indian Governor of the Reserve Bank of India?',
    options: ['Raghuram Rajan', 'C.D. Deshmukh', 'Manmohan Singh', 'Urjit Patel'],
    explanation: 'Sir C.D. Deshmukh became the first Indian Governor of RBI in 1943.',
    topic: 'Economy',
  },
  'pssc22-q8': {
    text: 'Mohiniyattam is a classical dance form of which state?',
    options: ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh'],
    explanation: 'Both Kathakali and Mohiniyattam originate from Kerala.',
    topic: 'Art & Culture',
  },

  // SSC CHSL / MTS 2020
  'pssc20-q1': {
    text: '"Wings of Fire" is the autobiography of which leader?',
    options: [
      'Jawaharlal Nehru',
      'Dr. A.P.J. Abdul Kalam',
      'Atal Bihari Vajpayee',
      'Sachin Tendulkar',
    ],
    explanation: 'It is the inspiring autobiography of Dr. A.P.J. Abdul Kalam.',
    topic: 'Books & Authors',
  },
  'pssc20-q2': {
    text: 'On which river is the Bhakra Nangal Dam built?',
    options: ['Ganga', 'Sutlej', 'Ravi', 'Yamuna'],
    explanation: 'Bhakra Nangal Dam is built across the Sutlej River on the Himachal–Punjab border.',
    topic: 'Geography',
  },
  'pssc20-q3': {
    text: 'How many Fundamental Duties are currently listed in the Indian Constitution?',
    options: ['9', '10', '11', '12'],
    explanation: 'Initially 10, the 86th Amendment (2002) added the 11th Fundamental Duty.',
    topic: 'Polity',
  },
  'pssc20-q4': {
    text: 'Kathak is primarily a classical dance form of which region?',
    options: ['North India', 'Kerala', 'Odisha', 'Manipur'],
    explanation: 'Kathak flourished in North India across the Lucknow and Jaipur gharanas.',
    topic: 'Art & Culture',
  },
  'pssc20-q5': {
    text: 'What is the official height of Mount Everest announced in 2020?',
    options: ['8,611 m', '8,848.86 m', '8,586 m', '8,167 m'],
    explanation: 'The jointly measured height of Mount Everest is 8,848.86 metres.',
    topic: 'Geography',
  },
  'pssc20-q6': {
    text: 'Which format of international cricket features 50 overs per side?',
    options: ['Test cricket', 'One Day International (ODI)', 'T20', 'T10'],
    explanation: 'ODI matches consist of 50 overs per inning.',
    topic: 'Sports',
  },
  'pssc20-q7': {
    text: 'Approximately how long does sunlight take to reach the Earth?',
    options: ['2 minutes', '8 min 20 sec', '15 minutes', '1 hour'],
    explanation: 'Sunlight travels ~150 million km to reach Earth in about 8 minutes and 20 seconds.',
    topic: 'Science',
  },
  'pssc20-q8': {
    text: 'Deficiency of Vitamin A causes which disease?',
    options: ['Scurvy', 'Night blindness', 'Beriberi', 'Anemia'],
    explanation: 'Vitamin A deficiency impairs vision and leads to night blindness.',
    topic: 'Biology',
  },

  // Bank IBPS 2022
  'pbnk22-q1': {
    text: 'Which organization regulates the insurance sector in India?',
    options: ['RBI', 'SEBI', 'IRDAI', 'PFRDA'],
    explanation: 'IRDAI (headquartered in Hyderabad) regulates India’s insurance industry.',
    topic: 'Regulators',
  },
  'pbnk22-q2': {
    text: 'What does IMPS stand for in Indian banking payments?',
    options: [
      'Instant Money Payment System',
      'Immediate Payment Service',
      'Indian Mobile Payment Service',
      'Integrated Money Process System',
    ],
    explanation: 'IMPS is an instant 24×7 interbank fund transfer system operated by NPCI.',
    topic: 'Digital Banking',
  },
  'pbnk22-q3': {
    text: 'State Bank of India (SBI) was formed in 1955 by nationalizing which bank?',
    options: [
      'Bank of India',
      'Imperial Bank of India',
      'Punjab National Bank',
      'Bank of Madras',
    ],
    explanation: 'The Imperial Bank of India was nationalized on 1 July 1955 to form SBI.',
    topic: 'Banking History',
  },
  'pbnk22-q4': {
    text: 'When does India’s official Financial Year run?',
    options: [
      '1 Jan to 31 Dec',
      '1 April to 31 March',
      '1 July to 30 June',
      '1 Oct to 30 Sep',
    ],
    explanation: 'India’s fiscal year begins on 1 April and ends on 31 March.',
    topic: 'Economy',
  },
  'pbnk22-q5': {
    text: 'What is the full form of ATM?',
    options: [
      'Any Time Money',
      'Automated Teller Machine',
      'Automatic Transfer Machine',
      'All Time Machine',
    ],
    explanation: 'ATM stands for Automated Teller Machine.',
    topic: 'Banking Terms',
  },
  'pbnk22-q6': {
    text: 'Who issues the ₹1 currency note in India?',
    options: ['RBI Governor', 'Ministry of Finance (Govt of India)', 'SBI', 'NITI Aayog'],
    explanation: 'The Finance Ministry issues the ₹1 note (signed by the Finance Secretary); RBI issues higher notes.',
    topic: 'Currency System',
  },
  'pbnk22-q7': {
    text: 'How many alphanumeric characters are in an Indian PAN card number?',
    options: ['8', '10', '12', '16'],
    explanation: 'PAN is a 10-character alphanumeric identifier; Aadhaar has 12 digits.',
    topic: 'Financial Codes',
  },
  'pbnk22-q8': {
    text: 'How is interest on savings bank accounts generally calculated in India?',
    options: ['Monthly minimum balance', 'Daily balance', 'Annual balance', 'Weekly balance'],
    explanation: 'Per RBI norms, savings account interest is calculated on the daily closing balance.',
    topic: 'Banking Rules',
  },

  // Rajasthan Patwari / REET 2021
  'praj21-q1': {
    text: 'In which district is Sonar Qila (Golden Fort) located?',
    options: ['Bikaner', 'Jaisalmer', 'Jodhpur', 'Barmer'],
    explanation: 'Built of yellow sandstone, Jaisalmer Fort is called Sonar Qila.',
    topic: 'Rajasthan Forts',
  },
  'praj21-q2': {
    text: 'Kumbhalgarh Fort—famous for its 36 km wall—is in which district?',
    options: ['Rajsamand', 'Ajmer', 'Pali', 'Chittorgarh'],
    explanation: 'Kumbhalgarh Fort in Rajsamand was built by Rana Kumbha.',
    topic: 'Rajasthan Forts',
  },
  'praj21-q3': {
    text: 'The Luni River is the principal river of which region of Rajasthan?',
    options: ['Western Rajasthan (Desert)', 'Hadoti Plateau', 'Mewat', 'Vagad'],
    explanation: 'Originating near Ajmer, the Luni is the main seasonal river of western Rajasthan.',
    topic: 'Rajasthan Rivers',
  },
  'praj21-q4': {
    text: 'When is Rajasthani Language Day celebrated annually?',
    options: ['21 February', '30 March', '1 November', '15 August'],
    explanation: '21 February is Rajasthani Language Day; 30 March is Rajasthan Day.',
    topic: 'Important Days',
  },
  'praj21-q5': {
    text: 'In how many stages was the unification of Rajasthan completed?',
    options: ['5 stages', '6 stages', '7 stages', '8 stages'],
    explanation: 'Rajasthan’s integration took place in 7 phases between March 1948 and November 1956.',
    topic: 'Rajasthan History',
  },
  'praj21-q6': {
    text: 'On which date is Rajasthan Day celebrated every year?',
    options: ['26 January', '30 March', '1 November', '15 May'],
    explanation: '30 March marks the formation of Greater Rajasthan in 1949.',
    topic: 'Rajasthan GK',
  },
  'praj21-q7': {
    text: 'In which city is the Taragarh Fort ("Gibraltar of Rajasthan") famously located?',
    options: ['Ajmer', 'Jaipur', 'Kota', 'Sikar'],
    explanation: 'Perched on Bithli hill, Ajmer’s Taragarh Fort is known as the Gibraltar of Rajasthan.',
    topic: 'Forts',
  },
  'praj21-q8': {
    text: 'Which traditional bowed string folk instrument is used to narrate Pabuji ki Phad?',
    options: ['Algoza', 'Ravanahatha', 'Manjira', 'Dholak'],
    explanation: 'Ravanahatha is a traditional string instrument closely tied to Rajasthani folk epics.',
    topic: 'Art & Culture',
  },

  // UP Police 2019
  'pup19-q1': {
    text: 'Since which year has Lucknow been the full capital of Uttar Pradesh?',
    options: ['1921', '1935', '1947', '1950'],
    explanation: 'Lucknow became the partial capital in 1921 and the full capital in 1935.',
    topic: 'UP GK',
  },
  'pup19-q2': {
    text: 'Which city in Uttar Pradesh is called the "City of Nawabs"?',
    options: ['Agra', 'Lucknow', 'Kanpur', 'Meerut'],
    explanation: 'Lucknow is renowned as the City of Nawabs for its heritage and etiquette.',
    topic: 'UP GK',
  },
  'pup19-q3': {
    text: 'Who was the first woman Governor of India (for Uttar Pradesh)?',
    options: ['Indira Gandhi', 'Sarojini Naidu', 'Vijaya Lakshmi Pandit', 'Sucheta Kripalani'],
    explanation: 'Sarojini Naidu served as the first woman Governor of UP (1947–49).',
    topic: 'UP History',
  },
  'pup19-q4': {
    text: 'Which UP city is nationally famous for manufacturing sports goods?',
    options: ['Meerut', 'Agra', 'Varanasi', 'Aligarh'],
    explanation: 'Meerut is famous for cricket bats, sports equipment, and scissors.',
    topic: 'UP GK',
  },
  'pup19-q5': {
    text: 'What does the Hindi idiom "अंधे की लकड़ी" mean?',
    options: ['A strong stick', 'The only support', 'Wrong path', 'Hard times'],
    explanation: 'It refers to the sole support or anchor for a helpless person.',
    topic: 'Hindi Grammar',
  },
  'pup19-q6': {
    text: 'Who was the first woman Chief Minister in India (Uttar Pradesh)?',
    options: ['Sucheta Kripalani', 'Sarojini Naidu', 'Mayawati', 'Indira Gandhi'],
    explanation: 'Sucheta Kripalani became Chief Minister of Uttar Pradesh in 1963.',
    topic: 'UP History',
  },
  'pup19-q7': {
    text: 'Which of the following is NOT a synonym for "सूर्य" (Sun)?',
    options: ['रवि', 'दिनकर', 'भास्कर', 'शशि'],
    explanation: '"शशि" means Moon, whereas रवि, दिनकर, and भास्कर mean Sun.',
    topic: 'Hindi Grammar',
  },
  'pup19-q8': {
    text: 'Which rivers meet at the Triveni Sangam in Prayagraj?',
    options: [
      'Ganga and Gomti',
      'Ganga, Yamuna, and mythical Saraswati',
      'Yamuna and Chambal',
      'Saryu and Ghaghara',
    ],
    explanation: 'Prayagraj is renowned for the sacred confluence of Ganga, Yamuna, and Saraswati.',
    topic: 'UP Geography',
  },
};
