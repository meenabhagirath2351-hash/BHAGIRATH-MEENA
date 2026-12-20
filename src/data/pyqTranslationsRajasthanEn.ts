import { QuestionTranslationEn, QuizTranslationEn } from './translationsEn';

export const PYQ_QUIZ_RAJASTHAN_EN: Record<string, QuizTranslationEn> = {
  'pyq-raj-police-2026': {
    title: 'Rajasthan Police / CET 2026 — Memory-Based & Model PYQ (Rajasthan GK)',
    description:
      'Rajasthan Police & CET 2026 pattern (+1 / −0.33) covering state symbols, Hawa Mahal, Aravalli, Keoladeo, and Sambhar Lake.',
    targetExams: 'Rajasthan Police · CET · 2026',
  },
  'pyq-raj-patwari-2025': {
    title: 'RSSB Patwari / LDC / VDO 2025 — Memory-Based PYQ (History & Culture)',
    description:
      'RSSB Patwari & LDC 2025 pattern (+1 / −0.33) covering Haldighati, Vijay Stambh, Kalbelia dance, Kishangarh painting, and Ranthambore.',
    targetExams: 'RSSB Patwari · LDC · VDO · 2025',
  },
  'pyq-rpsc-ras-2024': {
    title: 'RPSC RAS / 2nd Grade 2024 — Memory-Based PYQ (Geography & Polity)',
    description:
      'RPSC RAS & 2nd Grade 2024 pattern (+1 / −0.33) on Panchayati Raj, Thar Desert, Chambal, Kalibangan, Vidhan Sabha, and IGNP.',
    targetExams: 'RPSC RAS · 2nd Grade · SI · 2024',
  },
  'pyq-reet-2025': {
    title: 'REET (Rajasthan Teacher Eligibility) 2025 — Memory-Based PYQ (EVS & GK)',
    description:
      'REET 2025 pattern (+1 / zero negative marking) covering wildlife, Pushkar Fair, heritage forts, and the Khejarli movement.',
    targetExams: 'REET Level 1 & 2 · Rajasthan · 2025',
  },
};

export const PYQ_QUESTION_RAJASTHAN_EN: Record<string, QuestionTranslationEn> = {
  // Rajasthan Police / CET 2026
  'praj26-q1': {
    text: 'Which is the largest state in India by geographical area?',
    options: ['Madhya Pradesh', 'Rajasthan', 'Maharashtra', 'Uttar Pradesh'],
    explanation: 'Rajasthan (342,239 sq km) is India’s largest state by area.',
    topic: 'Rajasthan Geography',
  },
  'praj26-q2': {
    text: 'Which is the state bird of Rajasthan?',
    options: ['Peacock', 'Great Indian Bustard (Godawan)', 'Sarus crane', 'Parrot'],
    explanation: 'The Great Indian Bustard (Godawan) was declared Rajasthan’s state bird in 1981.',
    topic: 'State Symbols',
  },
  'praj26-q3': {
    text: 'Which is the state tree of Rajasthan?',
    options: ['Banyan', 'Peepal', 'Khejri', 'Neem'],
    explanation: 'Khejri (Prosopis cineraria), called the Kalpavriksha of Rajasthan, became the state tree in 1983.',
    topic: 'State Symbols',
  },
  'praj26-q4': {
    text: 'Which is the official traditional state folk dance of Rajasthan?',
    options: ['Garba', 'Ghoomar', 'Bhangra', 'Kathak'],
    explanation: 'Ghoomar is the signature state folk dance of Rajasthan.',
    topic: 'Art & Culture',
  },
  'praj26-q5': {
    text: 'Who built the iconic "Hawa Mahal" in Jaipur?',
    options: ['Sawai Jai Singh II', 'Sawai Pratap Singh', 'Maharaja Man Singh', 'Sawai Ram Singh'],
    explanation: 'Maharaja Sawai Pratap Singh built Hawa Mahal in 1799; architect Lal Chand Ustad designed it.',
    topic: 'Heritage',
  },
  'praj26-q6': {
    text: 'Which is the highest peak of the Aravalli Range?',
    options: ['Taragarh', 'Achalgarh', 'Guru Shikhar', 'Dilwara'],
    explanation: 'Guru Shikhar (1,722 m) in Mount Abu, Sirohi district is the highest peak of the Aravallis.',
    topic: 'Rajasthan Geography',
  },
  'praj26-q7': {
    text: 'In which district of Rajasthan is Keoladeo National Park (Ghana Bird Sanctuary) located?',
    options: ['Alwar', 'Bharatpur', 'Sawai Madhopur', 'Udaipur'],
    explanation: 'Keoladeo National Park, a UNESCO World Heritage Site, is located in Bharatpur.',
    topic: 'Environment',
  },
  'praj26-q8': {
    text: 'Which is the largest saltwater lake in Rajasthan?',
    options: ['Sambhar Lake', 'Pichola Lake', 'Fateh Sagar Lake', 'Pushkar Lake'],
    explanation: 'Sambhar Lake is India’s largest inland saltwater lake, major for salt production.',
    topic: 'Lakes',
  },

  // RSSB Patwari / LDC 2025
  'praj25-q1': {
    text: 'The Battle of Haldighati (18 June 1576) was fought between:',
    options: [
      'Rana Sanga and Babur',
      'Maharana Pratap and Akbar (Man Singh)',
      'Prithviraj Chauhan and Muhammad Ghori',
      'Maharana Kumbha and Mahmud Khilji',
    ],
    explanation: 'It was fought between Maharana Pratap of Mewar and Akbar’s army led by Raja Man Singh.',
    topic: 'Rajasthan History',
  },
  'praj25-q2': {
    text: 'Who built the "Vijay Stambh" (Victory Tower) inside Chittorgarh Fort?',
    options: ['Rana Sanga', 'Rana Kumbha', 'Maharana Pratap', 'Udai Singh'],
    explanation: 'Rana Kumbha built the 9-storey Vijay Stambh to commemorate his victory over Malwa’s Mahmud Khilji.',
    topic: 'Forts & Monuments',
  },
  'praj25-q3': {
    text: 'The UNESCO-listed "Kalbelia" folk dance belongs to which community?',
    options: ['Bhil', 'Garasia', 'Kalbelia (snake-charmer)', 'Meena'],
    explanation: 'Inscribed by UNESCO in 2010, Kalbelia dance was popularized globally by Gulabo Sapera.',
    topic: 'Art & Culture',
  },
  'praj25-q4': {
    text: 'Which city in Rajasthan is known as the "Blue City" and "Sun City"?',
    options: ['Jaipur', 'Jodhpur', 'Bikaner', 'Jaisalmer'],
    explanation: 'Jodhpur is the Blue/Sun City; Jaipur is the Pink City and Jaisalmer is the Golden City.',
    topic: 'City Nicknames',
  },
  'praj25-q5': {
    text: 'Which is the only hill station in Rajasthan?',
    options: ['Pushkar', 'Udaipur', 'Mount Abu', 'Chittorgarh'],
    explanation: 'Mount Abu in Sirohi district on the Aravalli hills is Rajasthan’s lone hill station.',
    topic: 'Geography',
  },
  'praj25-q6': {
    text: 'In which year and by whom was Jaipur city founded?',
    options: [
      '1559 — Udai Singh',
      '1727 — Sawai Jai Singh II',
      '1459 — Rao Jodha',
      '1488 — Rao Bika',
    ],
    explanation: 'Sawai Jai Singh II founded Jaipur on 18 November 1727 with Vidyadhar Bhattacharya as planner.',
    topic: 'Rajasthan History',
  },
  'praj25-q7': {
    text: 'The famous "Bani Thani" painting belongs to which Rajasthani school of art?',
    options: ['Kishangarh School', 'Mewar School', 'Kota School', 'Bundi School'],
    explanation: 'Painted by Nihal Chand under Kishangarh school, Bani Thani is nicknamed the "Mona Lisa of India".',
    topic: 'Painting',
  },
  'praj25-q8': {
    text: 'In which district is Ranthambore National Park located?',
    options: ['Kota', 'Alwar', 'Sawai Madhopur', 'Bundi'],
    explanation: 'Ranthambore National Park and fort lie in Sawai Madhopur district.',
    topic: 'Wildlife',
  },

  // RPSC RAS / 2nd Grade 2024
  'prpsc24-q1': {
    text: 'From which district of Rajasthan was Panchayati Raj inaugurated on 2 October 1959?',
    options: ['Ajmer', 'Nagaur', 'Jaipur', 'Jodhpur'],
    explanation: 'PM Jawaharlal Nehru inaugurated Panchayati Raj in Bagdari village, Nagaur district.',
    topic: 'Polity',
  },
  'prpsc24-q2': {
    text: 'The Thar Desert primarily occupies which part of Rajasthan?',
    options: ['Western part', 'Eastern part', 'South-eastern part', 'Central only'],
    explanation: 'The Thar Desert covers roughly 61% of Rajasthan’s area in the western region.',
    topic: 'Rajasthan Geography',
  },
  'prpsc24-q3': {
    text: 'Through which major Rajasthan city does the Chambal River flow?',
    options: ['Bikaner', 'Jodhpur', 'Kota', 'Sikar'],
    explanation: 'The perennial Chambal River flows past Kota with major dams like Rana Pratap Sagar.',
    topic: 'Rivers',
  },
  'prpsc24-q4': {
    text: 'Where are the famous marble-carved Dilwara Jain Temples located?',
    options: ['Ranakpur', 'Mount Abu (Sirohi)', 'Udaipur', 'Jaisalmer'],
    explanation: 'The 11th–13th century Dilwara Jain Temples sit at Mount Abu in Sirohi district.',
    topic: 'Architecture',
  },
  'prpsc24-q5': {
    text: 'In which district is the Indus Valley site "Kalibangan" situated?',
    options: ['Ganganagar', 'Bikaner', 'Hanumangarh', 'Churu'],
    explanation: 'Kalibangan lies on the Ghaggar river bank in Hanumangarh, famous for ploughed field evidence.',
    topic: 'Ancient History',
  },
  'prpsc24-q6': {
    text: 'How many total elected seats are there in the Rajasthan Legislative Assembly?',
    options: ['180', '200', '225', '250'],
    explanation: 'Rajasthan has a unicameral Vidhan Sabha with 200 elected constituencies.',
    topic: 'Rajasthan Polity',
  },
  'prpsc24-q7': {
    text: 'Which Rajasthan city is popularly called the "City of Lakes"?',
    options: ['Ajmer', 'Jaipur', 'Udaipur', 'Bundi'],
    explanation: 'Known for Pichola and Fateh Sagar lakes, Udaipur is called the City of Lakes.',
    topic: 'City Nicknames',
  },
  'prpsc24-q8': {
    text: 'From which barrage does the Indira Gandhi Canal draw its water?',
    options: ['Bhakra Dam', 'Harike Barrage (Sutlej–Beas)', 'Gandhi Sagar', 'Bisalpur Dam'],
    explanation: 'The canal originates from Harike Barrage in Punjab at the confluence of Sutlej and Beas.',
    topic: 'Irrigation',
  },

  // REET 2025
  'preet25-q1': {
    text: 'Which is Rajasthan’s state animal under the wildlife category?',
    options: ['Tiger', 'Chinkara', 'Deer', 'Nilgai'],
    explanation: 'Chinkara is the wildlife state animal; the camel is the livestock category state animal.',
    topic: 'State Symbols',
  },
  'preet25-q2': {
    text: 'In which district of Rajasthan is the world-famous Pushkar Fair held?',
    options: ['Jaipur', 'Ajmer', 'Udaipur', 'Alwar'],
    explanation: 'The annual Pushkar Fair takes place on Kartik Purnima in Ajmer district.',
    topic: 'Fairs & Festivals',
  },
  'preet25-q3': {
    text: 'In which city is the massive Mehrangarh Fort located?',
    options: ['Bikaner', 'Jaipur', 'Jodhpur', 'Ajmer'],
    explanation: 'Built by Rao Jodha atop Chidiyatook hill, Mehrangarh Fort overlooks Jodhpur.',
    topic: 'Forts & Monuments',
  },
  'preet25-q4': {
    text: 'Where in Rajasthan is the UNESCO-listed Jantar Mantar observatory situated?',
    options: ['Jaipur', 'Kota', 'Bikaner', 'Bharatpur'],
    explanation: 'Jaipur’s Jantar Mantar houses Samrat Yantra, the world’s largest stone sundial.',
    topic: 'Heritage',
  },
  'preet25-q5': {
    text: 'Which is the state flower of Rajasthan?',
    options: ['Lotus', 'Marigold', 'Rohida', 'Rose'],
    explanation: 'Rohida (known as Marwar teak) is the state flower of Rajasthan.',
    topic: 'State Symbols',
  },
  'preet25-q6': {
    text: 'Veer Tejaji and Pabuji are revered folk deities of which state?',
    options: ['Gujarat', 'Rajasthan', 'Haryana', 'Punjab'],
    explanation: 'Tejaji, Pabuji, Ramdevji, and Gogaji are celebrated folk deities of Rajasthan.',
    topic: 'Folk Culture',
  },
  'preet25-q7': {
    text: 'In which district is Sariska Tiger Reserve located?',
    options: ['Udaipur', 'Alwar', 'Chittorgarh', 'Pali'],
    explanation: 'Sariska Tiger Reserve lies in the Aravalli hills of Alwar district.',
    topic: 'Environment',
  },
  'preet25-q8': {
    text: 'In which year did the Khejarli sacrifice led by Amrita Devi Bishnoi take place?',
    options: ['1650 CE', '1700 CE', '1730 CE', '1800 CE'],
    explanation: 'In 1730 CE, Amrita Devi and 363 Bishnoi villagers laid down their lives protecting Khejri trees.',
    topic: 'Conservation',
  },
};
