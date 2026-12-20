import { QuestionTranslationEn, QuizTranslationEn } from './translationsEn';

export const PYQ_QUIZ_2024_2026_EN: Record<string, QuizTranslationEn> = {
  'pyq-ssc-2026': {
    title: 'SSC CGL / GD 2026 — Memory-Based & Model PYQ (Maths & Reasoning)',
    description:
      'Complete SSC 2026 pattern practice set (+2 / −0.25) covering percentages, ratios, series, profit & loss, and coding.',
    targetExams: 'SSC CGL · CHSL · GD · 2026',
  },
  'pyq-railway-2026': {
    title: 'Railway NTPC / ALP 2026 — Memory-Based & Model PYQ (Maths & Reasoning)',
    description:
      'Railway CBT-1 2026 pattern paper (+1 / −0.33) with trains, compound interest, time & work, directions, and geometry.',
    targetExams: 'Railway NTPC · ALP · Group D · 2026',
  },
  'pyq-stet-2026': {
    title: 'STET / State TET 2026 — Memory-Based & Model PYQ (Science & Pedagogy)',
    description:
      'STET 2026 pattern mock paper (+1 / no negative marking) covering general science, environment, and science teaching pedagogy.',
    targetExams: 'Bihar STET · State TET · 2026',
  },
  'pyq-ssc-gd-2025': {
    title: 'SSC GD / MTS 2025 — Memory-Based PYQ (Current Affairs & Static GK)',
    description:
      'SSC GD & MTS 2025 pattern questions (+2 / −0.25) covering space missions, Olympics, government schemes, and static GK.',
    targetExams: 'SSC GD · MTS · 2025 Paper',
  },
  'pyq-railway-ntpc-2025': {
    title: 'Railway NTPC / Group D 2025 — Memory-Based PYQ (General Knowledge)',
    description:
      'Railway NTPC & Group D 2025 pattern paper (+1 / −0.33) on Indian geography, dams, railway zones, and polity.',
    targetExams: 'Railway NTPC · Group D · 2025',
  },
  'pyq-stet-2025': {
    title: 'STET / State TET 2025 — Memory-Based PYQ (Polity & Art of Teaching)',
    description:
      'STET 2025 pattern paper (+1 / no negative marking) featuring RTE Act, constitutional amendments, Bloom’s taxonomy, and history.',
    targetExams: 'Bihar STET · UPTET · State TET · 2025',
  },
  'pyq-ssc-cgl-2024': {
    title: 'SSC CGL / CHSL 2024 — Memory-Based PYQ (Shift 2 · GK & History)',
    description:
      'High-yield SSC CGL/CHSL 2024 shift questions covering classical dances, money bills, economy, and Indian history (+2 / −0.25).',
    targetExams: 'SSC CGL · CHSL · 2024 Paper',
  },
  'pyq-railway-alp-2024': {
    title: 'Railway ALP / RPF 2024 — Memory-Based PYQ (General Science)',
    description:
      'Railway ALP / RPF 2024 science questions covering laws of motion, electricity, metals, and human biology (−0.33 pattern).',
    targetExams: 'Railway ALP · Technician · RPF · 2024',
  },
  'pyq-stet-2024': {
    title: 'Bihar STET / State TET 2024 — Memory-Based PYQ (Paper 1 · GK & Teaching)',
    description:
      'Bihar STET 2024 pattern questions (+1 / no negative marking) on Bihar GK, lesson planning, assessment, and teaching aids.',
    targetExams: 'Bihar STET · State TET · 2024',
  },
};

export const PYQ_QUESTION_2024_2026_EN: Record<string, QuestionTranslationEn> = {
  // SSC 2026
  'pssc26-q1': {
    text: 'What is the value of 15% of 400 + 25% of 200?',
    options: ['100', '110', '120', '130'],
    explanation: '15% of 400 = 60 and 25% of 200 = 50. Sum = 60 + 50 = 110.',
    topic: 'Percentage',
  },
  'pssc26-q2': {
    text: 'If A : B = 3 : 5 and B : C = 2 : 3, then what is A : B : C?',
    options: ['3 : 5 : 6', '6 : 10 : 12', '6 : 10 : 15', '5 : 10 : 15'],
    explanation: 'Equalize B: A:B = 6:10 and B:C = 10:15, so A:B:C = 6:10:15.',
    topic: 'Ratio',
  },
  'pssc26-q3': {
    text: 'Find the next number in the series: 3, 9, 27, 81, ?',
    options: ['162', '216', '243', '324'],
    explanation: 'Each term is multiplied by 3: 81 × 3 = 243.',
    topic: 'Number Series',
  },
  'pssc26-q4': {
    text: 'The cost price of an item is ₹800. What must be the selling price to earn a 15% profit?',
    options: ['₹900', '₹920', '₹940', '₹960'],
    explanation: 'Profit = 15% of 800 = ₹120. Selling price = 800 + 120 = ₹920.',
    topic: 'Profit & Loss',
  },
  'pssc26-q5': {
    text: 'Choose the odd one out from the following options:',
    options: ['Copper', 'Iron', 'Aluminium', 'Wood'],
    explanation: 'Copper, iron, and aluminium are metals, whereas wood is a non-metal organic material.',
    topic: 'Classification',
  },
  'pssc26-q6': {
    text: 'What is the angle between the hour and minute hands of a clock at exactly 3:00?',
    options: ['60°', '90°', '120°', '180°'],
    explanation: 'Each hour mark equals 30°, so 3 × 30° = 90°.',
    topic: 'Clock',
  },
  'pssc26-q7': {
    text: 'What is the LCM of 12, 18, and 24?',
    options: ['48', '60', '72', '96'],
    explanation: '12 = 2²×3, 18 = 2×3², 24 = 2³×3. LCM = 2³ × 3² = 72.',
    topic: 'LCM & HCF',
  },
  'pssc26-q8': {
    text: 'If PEN is coded as 35 (P=16, E=5, N=14), how is BOOK coded?',
    options: ['41', '43', '45', '47'],
    explanation: 'B(2) + O(15) + O(15) + K(11) = 43.',
    topic: 'Coding-Decoding',
  },

  // Railway 2026
  'prrb26-q1': {
    text: 'In how many seconds will a 150 m long train running at 54 km/h cross a pole?',
    options: ['10 sec', '12 sec', '15 sec', '18 sec'],
    explanation: 'Speed = 54 × (5/18) = 15 m/s. Time = 150 / 15 = 10 seconds.',
    topic: 'Trains & Speed',
  },
  'prrb26-q2': {
    text: 'What is the average of the first 5 prime numbers?',
    options: ['5.0', '5.2', '5.6', '6.0'],
    explanation: 'First 5 primes: 2, 3, 5, 7, 11. Sum = 28. Average = 28 / 5 = 5.6.',
    topic: 'Average',
  },
  'prrb26-q3': {
    text: 'What is the compound interest on ₹1,000 at 10% per annum for 2 years?',
    options: ['₹200', '₹210', '₹220', '₹250'],
    explanation: 'Amount = 1000 × (1.1)² = ₹1,210. CI = 1210 − 1000 = ₹210.',
    topic: 'Compound Interest',
  },
  'prrb26-q4': {
    text: 'Complete the series: 5, 11, 23, 47, ?',
    options: ['89', '92', '95', '99'],
    explanation: 'Rule is ×2 + 1: 47 × 2 + 1 = 95.',
    topic: 'Number Series',
  },
  'prrb26-q5': {
    text: '12 workers finish a task in 15 days. In how many days will 18 workers finish the same task?',
    options: ['8 days', '10 days', '12 days', '14 days'],
    explanation: 'M₁D₁ = M₂D₂ ⇒ 12 × 15 = 18 × D₂ ⇒ D₂ = 10 days.',
    topic: 'Time & Work',
  },
  'prrb26-q6': {
    text: 'What is the sum of all interior angles of a pentagon?',
    options: ['360°', '450°', '540°', '720°'],
    explanation: 'Formula: (n − 2) × 180°. For n = 5: 3 × 180° = 540°.',
    topic: 'Geometry',
  },
  'prrb26-q7': {
    text: 'What is the value of √144 + √81?',
    options: ['19', '21', '23', '25'],
    explanation: '√144 = 12 and √81 = 9. Therefore 12 + 9 = 21.',
    topic: 'Square Roots',
  },
  'prrb26-q8': {
    text: 'Ravi walks 6 km North and then turns right to walk 8 km East. How far is he from the starting point?',
    options: ['8 km', '9 km', '10 km', '14 km'],
    explanation: 'By Pythagoras theorem: √(6² + 8²) = √100 = 10 km.',
    topic: 'Direction Sense',
  },

  // STET 2026
  'pstet26-q1': {
    text: 'Deficiency of Vitamin D causes which disease in children?',
    options: ['Scurvy', 'Rickets', 'Beriberi', 'Night blindness'],
    explanation: 'Vitamin D deficiency weakens bones in children, causing Rickets. Sunlight helps synthesize it.',
    topic: 'Biology',
  },
  'pstet26-q2': {
    text: 'Which atmospheric layer lies closest to the Earth’s surface?',
    options: ['Stratosphere', 'Troposphere', 'Mesosphere', 'Ionosphere'],
    explanation: 'All weather phenomena (clouds, rain, storms) occur in the Troposphere.',
    topic: 'Environment',
  },
  'pstet26-q3': {
    text: 'In which unit is the loudness of sound measured?',
    options: ['Hertz', 'Decibel (dB)', 'Volt', 'Ohm'],
    explanation: 'Loudness is measured in decibels (dB), while frequency is measured in Hertz (Hz).',
    topic: 'Physics',
  },
  'pstet26-q4': {
    text: 'In science teaching, "Learning by Doing" is the core principle of which method?',
    options: [
      'Lecture method',
      'Laboratory & activity-based method',
      'Rote memorization',
      'Dictating notes',
    ],
    explanation: 'Hands-on experiments help learners construct lasting conceptual understanding.',
    topic: 'Art of Teaching',
  },
  'pstet26-q5': {
    text: 'Which vitamin plays a crucial role in blood clotting?',
    options: ['Vitamin A', 'Vitamin C', 'Vitamin K', 'Vitamin B12'],
    explanation: 'Vitamin K helps synthesize proteins required for blood coagulation.',
    topic: 'Biology',
  },
  'pstet26-q6': {
    text: 'Which gas is primarily responsible for the Greenhouse Effect?',
    options: ['Nitrogen', 'Oxygen', 'Carbon dioxide (CO₂)', 'Argon'],
    explanation: 'CO₂, methane, and water vapor trap outgoing heat radiation to warm the planet.',
    topic: 'Environment',
  },
  'pstet26-q7': {
    text: 'A solar cell converts which form of energy into electrical energy?',
    options: ['Mechanical energy', 'Light / solar energy', 'Sound energy', 'Chemical energy'],
    explanation: 'Solar cells use semiconductors like silicon to convert sunlight directly into electricity.',
    topic: 'Physics',
  },
  'pstet26-q8': {
    text: 'The ozone layer shields living organisms on Earth from which harmful rays?',
    options: ['Infrared rays', 'Ultraviolet (UV) rays', 'Radio waves', 'Sound waves'],
    explanation: 'Stratospheric ozone absorbs harmful solar ultraviolet (UV) radiation.',
    topic: 'Environment',
  },

  // SSC 2025
  'pssc25-q1': {
    text: 'On which date is "National Space Day" celebrated in India?',
    options: ['15 August', '23 August', '14 September', '28 February'],
    explanation: 'It commemorates Chandrayaan-3’s soft landing near the lunar south pole on 23 August 2023.',
    topic: 'Current Affairs',
  },
  'pssc25-q2': {
    text: 'How many total medals did India win at the Paris 2024 Olympics?',
    options: ['5 medals', '6 medals', '7 medals', '8 medals'],
    explanation: 'India won 6 medals in Paris 2024 (1 silver and 5 bronze).',
    topic: 'Sports',
  },
  'pssc25-q3': {
    text: 'Who was the chief architect of India’s new Parliament building?',
    options: ['Edwin Lutyens', 'Bimal Patel', 'Herbert Baker', 'Le Corbusier'],
    explanation: 'Architect Bimal Patel (HCP Design) designed the new Parliament building in New Delhi.',
    topic: 'National News',
  },
  'pssc25-q4': {
    text: 'PM Vishwakarma Yojana primarily supports which group?',
    options: [
      'Large industrialists',
      'Traditional artisans & craftspeople',
      'Government officers only',
      'Foreign tourists',
    ],
    explanation: 'Launched on 17 September 2023, it assists artisans across 18 traditional trades.',
    topic: 'Govt Schemes',
  },
  'pssc25-q5': {
    text: 'Where is the headquarters of the United Nations (UN) located?',
    options: ['Geneva', 'New York', 'Paris', 'Vienna'],
    explanation: 'Founded on 24 October 1945, the UN is headquartered in New York City.',
    topic: 'Global Orgs',
  },
  'pssc25-q6': {
    text: 'What is the full form of NITI Aayog?',
    options: [
      'National Institute for Trade in India',
      'National Institution for Transforming India',
      'National Indian Tax Initiative',
      'New India Technology Institute',
    ],
    explanation: 'NITI stands for National Institution for Transforming India.',
    topic: 'Institutions',
  },
  'pssc25-q7': {
    text: 'Which organization operates India’s UPI digital payment system?',
    options: ['RBI directly', 'NPCI', 'SEBI', 'NABARD'],
    explanation: 'NPCI (National Payments Corporation of India) developed and operates UPI.',
    topic: 'Digital India',
  },
  'pssc25-q8': {
    text: 'Which is India’s first space mission dedicated to studying the Sun?',
    options: ['Chandrayaan-3', 'Aditya-L1', 'Mangalyaan', 'Gaganyaan'],
    explanation: 'ISRO launched Aditya-L1 in September 2023 to observe the Sun.',
    topic: 'Space Science',
  },

  // Railway 2025
  'prrb25-q1': {
    text: 'In which year was the Indian Railways nationalized?',
    options: ['1947', '1950', '1955', '1961'],
    explanation: 'Indian Railways was nationalized in 1950 into a unified public system.',
    topic: 'Railway GK',
  },
  'prrb25-q2': {
    text: 'Where is the headquarters of the South Central Railway zone located?',
    options: ['Chennai', 'Secunderabad', 'Bengaluru', 'Hubballi'],
    explanation: 'South Central Railway is headquartered at Secunderabad (Telangana).',
    topic: 'Railway Zones',
  },
  'prrb25-q3': {
    text: 'Hirakud Dam is built on which river and in which state?',
    options: ['Bihar — Kosi', 'Odisha — Mahanadi', 'Punjab — Sutlej', 'Gujarat — Narmada'],
    explanation: 'Hirakud Dam across the Mahanadi River in Odisha is India’s longest dam.',
    topic: 'Geography',
  },
  'prrb25-q4': {
    text: 'Which Indian state has the longest coastline?',
    options: ['Maharashtra', 'Tamil Nadu', 'Gujarat', 'Andhra Pradesh'],
    explanation: 'Gujarat has the longest coastline among Indian states, followed by Andhra Pradesh.',
    topic: 'Geography',
  },
  'prrb25-q5': {
    text: 'From which country’s constitution was the "Concurrent List" borrowed?',
    options: ['USA', 'UK', 'Australia', 'Canada'],
    explanation: 'Both the Concurrent List and joint sitting of Parliament were borrowed from Australia.',
    topic: 'Polity',
  },
  'prrb25-q6': {
    text: 'Loktak Lake, famous for the floating Keibul Lamjao National Park, is in which state?',
    options: ['Assam', 'Manipur', 'Tripura', 'Meghalaya'],
    explanation: 'Loktak Lake is located in Manipur.',
    topic: 'Environment',
  },
  'prrb25-q7': {
    text: 'Which is India’s first national park?',
    options: ['Kaziranga', 'Jim Corbett', 'Gir', 'Bandhavgarh'],
    explanation: 'Established in 1936 as Hailey National Park, Jim Corbett (Uttarakhand) is India’s first national park.',
    topic: 'Environment',
  },
  'prrb25-q8': {
    text: 'By what name is Mount Everest known in Nepal?',
    options: ['Kanchenjunga', 'Sagarmatha', 'Chomolungma', 'Annapurna'],
    explanation: 'Mount Everest is called "Sagarmatha" in Nepal and "Chomolungma" in Tibet.',
    topic: 'Geography',
  },

  // STET 2025
  'pstet25-q1': {
    text: 'The Right to Education (RTE Act 2009) guarantees free and compulsory education for which age group?',
    options: ['3 to 10 years', '6 to 14 years', '6 to 18 years', '5 to 12 years'],
    explanation: 'RTE Act 2009 guarantees free and compulsory education for children aged 6 to 14.',
    topic: 'Education Policy',
  },
  'pstet25-q2': {
    text: 'Which Constitutional Amendment added Article 21A (Right to Education)?',
    options: ['73rd Amendment', '86th Amendment (2002)', '42nd Amendment', '91st Amendment'],
    explanation: 'The 86th Constitutional Amendment Act, 2002 made elementary education a fundamental right.',
    topic: 'Polity',
  },
  'pstet25-q3': {
    text: 'In Bloom’s Revised Taxonomy (2001), what is the highest cognitive level?',
    options: ['Understanding', 'Applying', 'Evaluating', 'Creating'],
    explanation: 'The hierarchy is: Remember, Understand, Apply, Analyze, Evaluate, and Create.',
    topic: 'Art of Teaching',
  },
  'pstet25-q4': {
    text: 'In which year was the Quit India Movement launched?',
    options: ['1930', '1935', '1942', '1946'],
    explanation: 'Mahatma Gandhi launched the Quit India Movement on 8 August 1942 with the call "Do or Die".',
    topic: 'Modern History',
  },
  'pstet25-q5': {
    text: 'How should a teacher view students’ mistakes in an effective classroom?',
    options: [
      'As student failure',
      'As part of learning and an opportunity to improve',
      'As a reason to punish',
      'As something to ignore',
    ],
    explanation: 'In constructivist pedagogy, errors reveal student thinking and guide better teaching.',
    topic: 'Art of Teaching',
  },
  'pstet25-q6': {
    text: 'After which incident did Gandhiji suspend the Non-Cooperation Movement?',
    options: ['Jallianwala Bagh', 'Chauri Chaura incident (1922)', 'Dandi March', 'Partition of Bengal'],
    explanation: 'Gandhiji withdrew the movement following violence at Chauri Chaura in February 1922.',
    topic: 'Modern History',
  },
  'pstet25-q7': {
    text: 'Who is the ex-officio Chairman of the Rajya Sabha?',
    options: ['President', 'Vice President of India', 'Prime Minister', 'Lok Sabha Speaker'],
    explanation: 'Under Article 64, the Vice President serves as ex-officio Chairman of the Rajya Sabha.',
    topic: 'Polity',
  },
  'pstet25-q8': {
    text: 'What is the main objective of Continuous and Comprehensive Evaluation (CCE)?',
    options: [
      'Taking only a year-end exam',
      'Continuously assessing both scholastic and co-scholastic growth',
      'Issuing rankings only',
      'Counting homework pages',
    ],
    explanation: 'CCE tracks holistic student development continuously across academic and co-curricular areas.',
    topic: 'Art of Teaching',
  },

  // SSC CGL 2024
  'pssc24c-q1': {
    text: 'Sattriya is a classical dance form of which Indian state?',
    options: ['Manipur', 'Assam', 'Kerala', 'Tamil Nadu'],
    explanation: 'Sattriya originated in Assam in the 15th century under the Vaishnava saint Srimanta Sankardev.',
    topic: 'Art & Culture',
  },
  'pssc24c-q2': {
    text: 'Which Article of the Indian Constitution defines a "Money Bill"?',
    options: ['Article 108', 'Article 110', 'Article 112', 'Article 123'],
    explanation: 'Article 110 defines Money Bills, 112 covers the Budget, and 108 covers joint sittings.',
    topic: 'Polity',
  },
  'pssc24c-q3': {
    text: 'In which year was the Planning Commission of India established?',
    options: ['1947', '1950', '1952', '1956'],
    explanation: 'Established on 15 March 1950, it was replaced by NITI Aayog in 2015.',
    topic: 'Economy',
  },
  'pssc24c-q4': {
    text: 'The Battle of Plassey (1757) was fought between the British East India Company and whom?',
    options: ['Tipu Sultan', 'Siraj-ud-Daulah', 'Mir Jafar', 'Hyder Ali'],
    explanation: 'On 23 June 1757, Robert Clive defeated Bengal Nawab Siraj-ud-Daulah.',
    topic: 'Modern History',
  },
  'pssc24c-q5': {
    text: 'What does Gross Domestic Product (GDP) measure?',
    options: [
      'Only foreign imports',
      'Market value of all final goods & services produced within a country in a year',
      'Salaries of government staff',
      'Only agricultural output',
    ],
    explanation: 'GDP counts all final goods and services produced inside a nation’s borders within a fiscal year.',
    topic: 'Economy',
  },
  'pssc24c-q6': {
    text: 'The famous Khajuraho temples were built by rulers of which dynasty?',
    options: ['Chola', 'Chandela', 'Gupta', 'Pallava'],
    explanation: 'The Chandela dynasty built the Khajuraho temple complex in Madhya Pradesh (950–1050 CE).',
    topic: 'History & Heritage',
  },
  'pssc24c-q7': {
    text: 'Who first deciphered Ashoka’s Brahmi script inscriptions?',
    options: ['Alexander Cunningham', 'James Prinsep', 'John Marshall', 'William Jones'],
    explanation: 'James Prinsep successfully deciphered the Brahmi script in 1837.',
    topic: 'Ancient History',
  },
  'pssc24c-q8': {
    text: 'Which of the following rivers drains into the Arabian Sea?',
    options: ['Godavari', 'Krishna', 'Narmada', 'Kaveri'],
    explanation: 'Narmada and Tapi flow westward into the Arabian Sea; the others flow into the Bay of Bengal.',
    topic: 'Geography',
  },

  // Railway ALP 2024
  'prrb24a-q1': {
    text: 'Which of Newton’s laws is known as the "Law of Inertia"?',
    options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravitation'],
    explanation: 'An object remains at rest or uniform motion unless acted upon by an external force.',
    topic: 'Physics',
  },
  'prrb24a-q2': {
    text: 'What is the SI unit of electrical resistance?',
    options: ['Ampere', 'Volt', 'Ohm (Ω)', 'Watt'],
    explanation: 'Resistance R = V / I is measured in Ohms (Ω).',
    topic: 'Electricity',
  },
  'prrb24a-q3': {
    text: 'Which metal exists in liquid state at room temperature?',
    options: ['Sodium', 'Mercury', 'Iron', 'Copper'],
    explanation: 'Mercury (Hg) is the only metal that is liquid at room temperature. Bromine is a liquid non-metal.',
    topic: 'Chemistry',
  },
  'prrb24a-q4': {
    text: 'Which pigment gives human blood its red color?',
    options: ['Chlorophyll', 'Hemoglobin', 'Melanin', 'Keratin'],
    explanation: 'Iron-rich hemoglobin carries oxygen and imparts the red color to blood.',
    topic: 'Biology',
  },
  'prrb24a-q5': {
    text: 'On which part of the human eye is the image of an object formed?',
    options: ['Cornea', 'Pupil', 'Retina', 'Iris'],
    explanation: 'The eye lens focuses a real, inverted image onto the retina.',
    topic: 'Optics',
  },
  'prrb24a-q6': {
    text: 'What is the chemical name of baking soda?',
    options: [
      'Sodium carbonate',
      'Sodium bicarbonate (NaHCO₃)',
      'Calcium carbonate',
      'Sodium hydroxide',
    ],
    explanation: 'Baking soda is sodium bicarbonate (NaHCO₃); washing soda is sodium carbonate.',
    topic: 'Chemistry',
  },
  'prrb24a-q7': {
    text: 'How is an ammeter connected in an electrical circuit?',
    options: ['In parallel', 'In series', 'Either way', 'Ground only'],
    explanation: 'An ammeter is connected in series to measure current, while a voltmeter is connected in parallel.',
    topic: 'Electricity',
  },
  'prrb24a-q8': {
    text: 'What happens to an object’s mass when taken from Earth to the Moon?',
    options: ['Becomes 1/6', 'Becomes 6 times', 'Remains the same', 'Becomes zero'],
    explanation: 'Mass stays constant everywhere; only weight drops to 1/6 due to lower lunar gravity.',
    topic: 'Physics',
  },

  // STET 2024
  'pstet24-q1': {
    text: 'Which three pillars make up John Dewey’s tri-polar process of education?',
    options: [
      'School, book, and exam',
      'Teacher, learner, and curriculum',
      'Mother, father, and friend',
      'Blackboard, chalk, and duster',
    ],
    explanation: 'John Dewey viewed education as a tri-polar interaction of teacher, student, and curriculum/society.',
    topic: 'Art of Teaching',
  },
  'pstet24-q2': {
    text: 'In which district of Bihar are the ruins of ancient Nalanda University located?',
    options: ['Gaya', 'Nalanda', 'Patna', 'Bhagalpur'],
    explanation: 'The ancient Nalanda Mahavihara UNESCO site is located in Nalanda district, Bihar.',
    topic: 'Bihar GK',
  },
  'pstet24-q3': {
    text: 'What is the greatest benefit of preparing a lesson plan?',
    options: [
      'Relaxation for the teacher',
      'Structured classroom delivery with clear learning objectives',
      'Passing time in class',
      'Removing the need for exams',
    ],
    explanation: 'Lesson planning keeps teaching structured, purposeful, and engaging within available time.',
    topic: 'Art of Teaching',
  },
  'pstet24-q4': {
    text: 'Who is regarded as India’s first female teacher?',
    options: ['Sarojini Naidu', 'Savitribai Phule', 'Annie Besant', 'Aruna Asaf Ali'],
    explanation: 'Savitribai Phule opened India’s first girls’ school in Pune in 1848.',
    topic: 'Education History',
  },
  'pstet24-q5': {
    text: 'National Education Day (11 November) marks whose birth anniversary?',
    options: [
      'Dr. Sarvepalli Radhakrishnan',
      'Maulana Abul Kalam Azad',
      'Dr. Rajendra Prasad',
      'Swami Vivekananda',
    ],
    explanation: '11 November honors Maulana Abul Kalam Azad, independent India’s first Education Minister.',
    topic: 'Important Days',
  },
  'pstet24-q6': {
    text: 'Which type of assessment measures final achievement at the end of a term?',
    options: [
      'Diagnostic assessment',
      'Formative assessment',
      'Summative assessment',
      'Peer assessment',
    ],
    explanation: 'Summative assessments evaluate overall learning outcomes at the end of an instructional period.',
    topic: 'Assessment',
  },
  'pstet24-q7': {
    text: 'The Champaran Satyagraha (1917) was linked to the struggles of farmers growing which crop?',
    options: ['Cotton', 'Indigo', 'Sugarcane', 'Jute'],
    explanation: 'Farmers were forced under the tinkathia system to cultivate indigo on 3/20 of their land.',
    topic: 'Bihar History',
  },
  'pstet24-q8': {
    text: 'Which of the following is the best example of an audio-visual teaching aid?',
    options: ['Radio', 'Blackboard', 'Educational video / smart board', 'Printed chart'],
    explanation: 'Videos and smart boards combine sound and visuals, boosting comprehension and retention.',
    topic: 'Art of Teaching',
  },
};
