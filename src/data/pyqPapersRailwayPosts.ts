import { Quiz } from '../types';

export const PYQ_PAPERS_RAILWAY_POSTS: Quiz[] = [
  {
    id: 'pyq-rrb-section-controller-2026',
    title: 'RRB Section Controller 2026 — मेमोरी बेस्ड व मॉडल पेपर',
    category: 'गणित व रीजनिंग',
    targetExams: 'RRB Section Controller · NTPC · 2026',
    exams: ['railway'],
    subExams: ['rrb-section-controller', 'rrb-ntpc'],
    difficulty: 'मध्यम',
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.33,
    isPYQ: true,
    paperYear: 2026,
    paperShift: 'सेक्शन कंट्रोलर विशेष · CBT',
    paperShiftEn: 'Section Controller Special · CBT',
    description:
      'रेलवे सेक्शन कंट्रोलर (Section Controller) पैटर्न (+1 / −0.33) पर ट्रेन क्रॉसिंग, टाइम-टेबल शेड्यूलिंग, सिग्नल, ब्रॉड गेज और लॉजिक प्रश्न।',
    questions: [
      {
        id: 'prsc26-q1',
        text: '120 m और 180 m लंबी दो ट्रेनें विपरीत दिशाओं में 54 km/h और 36 km/h की चाल से चल रही हैं। वे एक-दूसरे को कितने सेकंड में पार करेंगी?',
        options: ['10 सेकंड', '12 सेकंड', '15 सेकंड', '18 सेकंड'],
        correctIndex: 1,
        explanation:
          'सापेक्ष चाल = 54 + 36 = 90 km/h = 25 m/s। कुल दूरी = 120 + 180 = 300 m। समय = 300 / 25 = 12 सेकंड।',
        topic: 'ट्रेन क्रॉसिंग',
      },
      {
        id: 'prsc26-q2',
        text: 'एक ट्रेन सुबह 8:00 बजे स्टेशन A से 60 km/h की चाल से 240 km दूर स्टेशन B के लिए निकलती है। वह कितने बजे पहुँचेगी?',
        options: ['सुबह 11:00 बजे', 'सुबह 11:30 बजे', 'दोपहर 12:00 बजे', 'दोपहर 12:30 बजे'],
        correctIndex: 2,
        explanation:
          'समय = 240 / 60 = 4 घंटे। सुबह 8:00 बजे + 4 घंटे = दोपहर 12:00 बजे।',
        topic: 'समय-सारणी व दूरी',
      },
      {
        id: 'prsc26-q3',
        text: 'एक स्टेशन पर 2 ट्रैक हैं। ट्रेन X 10:15 बजे पहुँचती है (10 मिनट रुकती है) और ट्रेन Y 10:20 बजे पहुँचती है (5 मिनट रुकती है)। दोनों ट्रैक कब खाली होंगे?',
        options: ['10:20 बजे', '10:25 बजे', '10:30 बजे', '10:35 बजे'],
        correctIndex: 1,
        explanation:
          'ट्रेन X 10:25 बजे छूटेगी और ट्रेन Y भी 10:25 बजे छूटेगी, अतः दोनों ट्रैक 10:25 बजे खाली होंगे।',
        topic: 'ट्रैक शेड्यूलिंग',
      },
      {
        id: 'prsc26-q4',
        text: '108 km/h की ट्रेन गति को मीटर प्रति सेकंड (m/s) में बदलने पर क्या मान होगा?',
        options: ['20 m/s', '25 m/s', '30 m/s', '36 m/s'],
        correctIndex: 2,
        explanation:
          '108 × (5 / 18) = 6 × 5 = 30 m/s।',
        topic: 'चाल रूपांतरण',
      },
      {
        id: 'prsc26-q5',
        text: 'एक ट्रेन 72 km/h की चाल से 200 m लंबे प्लेटफ़ॉर्म को 20 सेकंड में पार करती है। ट्रेन की लंबाई कितनी है?',
        options: ['150 m', '200 m', '250 m', '300 m'],
        correctIndex: 1,
        explanation:
          'चाल = 72 × 5/18 = 20 m/s। कुल दूरी = 20 × 20 = 400 m। ट्रेन की लंबाई = 400 − 200 = 200 m।',
        topic: 'प्लेटफ़ॉर्म व ट्रेन',
      },
      {
        id: 'prsc26-q6',
        text: 'रेलवे परिचालन में "लाल (Red) सिग्नल" का क्या अर्थ होता है?',
        options: [
          'पूर्णतः रुकें (Stop)',
          'धीमी गति से आगे बढ़ें',
          'अधिकतम गति से निकलें',
          'हॉर्न बजाकर गुजरें',
        ],
        correctIndex: 0,
        explanation:
          'लाल सिग्नल (Danger) का अर्थ है ट्रेन को सिग्नल से पहले पूरी तरह रोकना।',
        topic: 'रेलवे सिग्नलिंग',
      },
      {
        id: 'prsc26-q7',
        text: 'भारतीय रेलवे में "ब्रॉड गेज" (Broad Gauge) की मानक चौड़ाई कितनी होती है?',
        options: ['1.000 मीटर', '1.435 मीटर', '1.676 मीटर', '2.000 मीटर'],
        correctIndex: 2,
        explanation:
          'भारतीय रेलवे की ब्रॉड गेज लाइन में दो पटरियों के बीच की दूरी 1.676 मीटर (1676 mm) होती है।',
        topic: 'रेलवे संचालन',
      },
      {
        id: 'prsc26-q8',
        text: 'कंट्रोल चार्ट संख्या श्रृंखला में अगला पद ज्ञात करें: 10, 15, 25, 40, 60, ?',
        options: ['75', '80', '85', '90'],
        correctIndex: 2,
        explanation:
          'अंतर क्रमशः +5, +10, +15, +20 है। अगला अंतर +25 होगा: 60 + 25 = 85।',
        topic: 'तर्कशक्ति',
      },
    ],
  },
  {
    id: 'pyq-rrb-station-master-2026',
    title: 'RRB Station Master (स्टेशन मास्टर) 2026 — मेमोरी बेस्ड व मॉडल पेपर',
    category: 'सामान्य ज्ञान',
    targetExams: 'RRB NTPC Station Master · 2026',
    exams: ['railway'],
    subExams: ['rrb-station-master', 'rrb-ntpc'],
    difficulty: 'मध्यम',
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.33,
    isPYQ: true,
    paperYear: 2026,
    paperShift: 'स्टेशन मास्टर विशेष · CBT',
    paperShiftEn: 'Station Master Special · CBT',
    description:
      'स्टेशन मास्टर (NTPC) परीक्षा पैटर्न (+1 / −0.33) पर आधारित रेलवे ज़ोन, कवच (Kavach), सिग्नलिंग, PNR, सबसे लंबा प्लेटफ़ॉर्म और प्रमुख संस्थान।',
    questions: [
      {
        id: 'prsm26-q1',
        text: 'उत्तर रेलवे (Northern Railway) का मुख्यालय कहाँ स्थित है?',
        options: ['लखनऊ', 'नई दिल्ली', 'प्रयागराज', 'चंडीगढ़'],
        correctIndex: 1,
        explanation:
          'उत्तर रेलवे का मुख्यालय नई दिल्ली में स्थित है और यह भारत के प्रमुख रेलवे ज़ोनों में से एक है।',
        topic: 'रेलवे ज़ोन',
      },
      {
        id: 'prsm26-q2',
        text: 'भारत (और विश्व) का सबसे लंबा रेलवे प्लेटफ़ॉर्म किस स्टेशन पर स्थित है?',
        options: ['गोरखपुर', 'खड़गपुर', 'हुबली (श्री सिद्धरूढ़ स्वामीजी)', 'हावड़ा'],
        correctIndex: 2,
        explanation:
          'कर्नाटक के हुबली (श्री सिद्धरूढ़ स्वामीजी स्टेशन) का प्लेटफ़ॉर्म (1,507 मीटर) विश्व का सबसे लंबा रेलवे प्लेटफ़ॉर्म है।',
        topic: 'रेलवे GK',
      },
      {
        id: 'prsm26-q3',
        text: 'ट्रेनों की टक्कर रोकने हेतु भारतीय रेलवे द्वारा विकसित स्वचालित सुरक्षा प्रणाली का नाम क्या है?',
        options: ['शक्ति', 'कवच (Kavach)', 'चेतक', 'त्रिनेत्र'],
        correctIndex: 1,
        explanation:
          '"कवच" भारत की स्वदेशी ऑटोमैटिक ट्रेन प्रोटेक्शन (ATP) प्रणाली है जो ओवरस्पीडिंग और टकराव रोकती है।',
        topic: 'रेलवे सुरक्षा',
      },
      {
        id: 'prsm26-q4',
        text: 'रेलवे टिकट पर लिखे PNR का पूरा नाम क्या है?',
        options: [
          'Passenger Name Record',
          'Public Number Registry',
          'Personal National Route',
          'Passenger Network Ratio',
        ],
        correctIndex: 0,
        explanation:
          'PNR का पूरा नाम "Passenger Name Record" है, जो 10 अंकों का यूनिक बुकिंग नंबर होता है।',
        topic: 'रेलवे शब्दावली',
      },
      {
        id: 'prsm26-q5',
        text: 'रेलवे में "एक पीला (Single Yellow) सिग्नल" लोको पायलट को क्या संकेत देता है?',
        options: [
          'पूरी तरह रुकें',
          'सावधानी से बढ़ें और अगले सिग्नल पर रुकने को तैयार रहें',
          'गति दोगुनी करें',
          'इंजन बंद करें',
        ],
        correctIndex: 1,
        explanation:
          'सिंगल येलो (Caution) सिग्नल का अर्थ है आगे बढ़ें परंतु अगले सिग्नल पर रुकने के लिए तैयार रहें।',
        topic: 'सिग्नलिंग',
      },
      {
        id: 'prsm26-q6',
        text: 'पश्चिम रेलवे (Western Railway) का मुख्यालय किस शहर में है?',
        options: ['अहमदाबाद', 'सूरत', 'मुंबई (चर्चगेट)', 'वडोदरा'],
        correctIndex: 2,
        explanation:
          'पश्चिम रेलवे का मुख्यालय मुंबई के चर्चगेट में और मध्य रेलवे का CSMT मुंबई में है।',
        topic: 'रेलवे ज़ोन',
      },
      {
        id: 'prsm26-q7',
        text: 'भारतीय रेल राष्ट्रीय अकादमी (पूर्व नाम: रेलवे स्टाफ कॉलेज) कहाँ स्थित है?',
        options: ['पुणे', 'वडोदरा', 'जमालपुर', 'सिकंदराबाद'],
        correctIndex: 1,
        explanation:
          'National Academy of Indian Railways (NAIR) गुजरात के वडोदरा शहर में स्थित है।',
        topic: 'रेलवे संस्थान',
      },
      {
        id: 'prsm26-q8',
        text: 'रेलवे सिग्नलिंग में "डबल येलो (Double Yellow)" आस्पेक्ट का क्या मतलब होता है?',
        options: [
          'तत्काल इमरजेंसी ब्रेक',
          'ट्रेन वापस मोड़ें',
          'अटेंशन — अगले सिग्नल तक गति नियंत्रित रखें',
          'रेलवे फाटक बंद है',
        ],
        correctIndex: 2,
        explanation:
          'डबल येलो (Attention) का अर्थ है आगे वाला सिग्नल पीला (Caution) हो सकता है, इसलिए गति नियंत्रित कर आगे बढ़ें।',
        topic: 'सिग्नलिंग',
      },
    ],
  },
];
