import { Quiz } from '../types';

export const PYQ_PAPERS_BANK: Quiz[] = [
  {
    id: 'pyq-bank-2026',
    title: 'IBPS / SBI PO & Clerk 2026 — मेमोरी बेस्ड व मॉडल PYQ (Quant व Reasoning)',
    category: 'गणित व रीजनिंग',
    targetExams: 'IBPS PO/Clerk · SBI · RRB · 2026',
    exams: ['bank'],
    difficulty: 'मध्यम',
    durationMinutes: 10,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.25,
    isPYQ: true,
    paperYear: 2026,
    paperShift: 'मेमोरी व 2026 पैटर्न · Prelims',
    paperShiftEn: 'Memory-based & 2026 Pattern · Prelims',
    description:
      'बैंक प्रारंभिक परीक्षा 2026 पैटर्न (+1 सही / −0.25 गलत) पर आधारित सरलीकरण, नंबर सीरीज़, नाव-धारा, मिश्रण, असमानता और न्याय निगमन प्रश्न।',
    questions: [
      {
        id: 'pbnk26-q1',
        text: '320 का 25% + 15 × 6 का मान कितना होगा?',
        options: ['150', '170', '180', '190'],
        correctIndex: 1,
        explanation:
          '320 का 25% = 80 और 15 × 6 = 90। दोनों को जोड़ने पर 80 + 90 = 170।',
        topic: 'सरलीकरण',
      },
      {
        id: 'pbnk26-q2',
        text: 'संख्या श्रृंखला में अगला पद ज्ञात करें: 4, 9, 19, 39, 79, ?',
        options: ['139', '149', '159', '169'],
        correctIndex: 2,
        explanation:
          'प्रत्येक पद पिछले पद को 2 से गुणा कर 1 जोड़ने से प्राप्त होता है: 79 × 2 + 1 = 159।',
        topic: 'नंबर सीरीज़',
      },
      {
        id: 'pbnk26-q3',
        text: '₹4,000 पर 7.5% वार्षिक दर से 2 वर्ष का साधारण ब्याज कितना होगा?',
        options: ['₹500', '₹600', '₹650', '₹700'],
        correctIndex: 1,
        explanation:
          'SI = (P × R × T) / 100 = (4000 × 7.5 × 2) / 100 = ₹600।',
        topic: 'साधारण ब्याज',
      },
      {
        id: 'pbnk26-q4',
        text: 'एक नाव धारा के प्रतिकूल 12 km/h और धारा के अनुकूल 18 km/h की चाल से चलती है। शांत जल में नाव की चाल क्या है?',
        options: ['13 km/h', '14 km/h', '15 km/h', '16 km/h'],
        correctIndex: 2,
        explanation:
          'शांत जल में नाव की चाल = (अनुकूल + प्रतिकूल) / 2 = (18 + 12) / 2 = 15 km/h।',
        topic: 'नाव और धारा',
      },
      {
        id: 'pbnk26-q5',
        text: 'कथन: A > B = C ≥ D। निम्नलिखित में से कौन-सा निष्कर्ष निश्चित रूप से सही है?',
        options: ['A > D', 'A = D', 'D > B', 'C > A'],
        correctIndex: 0,
        explanation:
          'A > B और B = C ≥ D से स्पष्ट है कि A, D से निश्चित रूप से बड़ा है (A > D)।',
        topic: 'असमानता (Inequality)',
      },
      {
        id: 'pbnk26-q6',
        text: '40 लीटर दूध और पानी के मिश्रण में अनुपात 3 : 1 है। इसमें कितना पानी और मिलाया जाए ताकि अनुपात 1 : 1 हो जाए?',
        options: ['10 लीटर', '15 लीटर', '20 लीटर', '25 लीटर'],
        correctIndex: 2,
        explanation:
          'दूध = 30 लीटर, पानी = 10 लीटर। 1:1 अनुपात के लिए पानी भी 30 लीटर होना चाहिए, अतः 30 − 10 = 20 लीटर पानी मिलाना होगा।',
        topic: 'मिश्रण',
      },
      {
        id: 'pbnk26-q7',
        text: 'कथन: सभी बिल्लियाँ कुत्ते हैं। सभी कुत्ते जानवर हैं। निश्चित निष्कर्ष कौन-सा है?',
        options: [
          'कोई बिल्ली जानवर नहीं है',
          'सभी बिल्लियाँ जानवर हैं',
          'सभी जानवर बिल्लियाँ हैं',
          'कुछ कुत्ते बिल्लियाँ नहीं हैं',
        ],
        correctIndex: 1,
        explanation:
          'यदि सभी A, B हैं और सभी B, C हैं, तो निश्चित रूप से सभी A, C होंगे। अतः सभी बिल्लियाँ जानवर हैं।',
        topic: 'न्याय निगमन (Syllogism)',
      },
      {
        id: 'pbnk26-q8',
        text: '499 का 19.9% लगभग किस मान के बराबर होगा?',
        options: ['90', '100', '110', '125'],
        correctIndex: 1,
        explanation:
          'सन्निकटन (Approximation) से: 500 का 20% = 100।',
        topic: 'सन्निकटन',
      },
    ],
  },
  {
    id: 'pyq-bank-2025',
    title: 'IBPS / SBI / RRB 2025 — मेमोरी बेस्ड PYQ (Banking Awareness)',
    category: 'करेंट अफेयर्स',
    targetExams: 'IBPS PO/Clerk · SBI Clerk · RRB · 2025',
    exams: ['bank'],
    difficulty: 'मध्यम',
    durationMinutes: 8,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.25,
    isPYQ: true,
    paperYear: 2025,
    paperShift: 'मेमोरी आधारित · Mains GA',
    paperShiftEn: 'Memory-based · Mains GA',
    description:
      'बैंक मुख्य परीक्षा 2025 पैटर्न (+1 / −0.25) पर आधारित RBI, Repo Rate, NEFT/RTGS, IFSC, NABARD और DICGC से जुड़े महत्वपूर्ण प्रश्न।',
    questions: [
      {
        id: 'pbnk25-q1',
        text: 'भारतीय रिज़र्व बैंक (RBI) का राष्ट्रीयकरण किस वर्ष हुआ था?',
        options: ['1935', '1949', '1955', '1969'],
        correctIndex: 1,
        explanation:
          'RBI की स्थापना 1 अप्रैल 1935 को हुई थी और इसका राष्ट्रीयकरण 1 जनवरी 1949 को किया गया था।',
        topic: 'RBI',
      },
      {
        id: 'pbnk25-q2',
        text: 'NEFT का पूरा नाम (Full Form) क्या है?',
        options: [
          'National Easy Fund Transfer',
          'National Electronic Funds Transfer',
          'New Electronic Financial Tool',
          'Net Electronic Finance Transfer',
        ],
        correctIndex: 1,
        explanation:
          'NEFT का पूरा नाम "National Electronic Funds Transfer" है, जो 24×7 ऑनलाइन फंड ट्रांसफर सुविधा है।',
        topic: 'डिजिटल बैंकिंग',
      },
      {
        id: 'pbnk25-q3',
        text: 'जिस ब्याज दर पर RBI वाणिज्यिक बैंकों को अल्पकालिक ऋण देता है, उसे क्या कहते हैं?',
        options: ['रेपो रेट (Repo Rate)', 'रिवर्स रेपो रेट', 'CRR', 'SLR'],
        correctIndex: 0,
        explanation:
          'रेपो रेट वह दर है जिस पर बैंक RBI से अल्पकालिक उधार लेते हैं। यह महंगाई नियंत्रण का प्रमुख टूल है।',
        topic: 'मौद्रिक नीति',
      },
      {
        id: 'pbnk25-q4',
        text: 'बैंक खाते के IFSC कोड में कुल कितने अक्षर/अंक (Characters) होते हैं?',
        options: ['9', '10', '11', '12'],
        correctIndex: 2,
        explanation:
          'IFSC (Indian Financial System Code) 11 कैरेक्टर का अल्फान्यूमेरिक कोड है जिसमें पहले 4 अक्षर बैंक को और अंतिम 6 शाखा को दर्शाते हैं।',
        topic: 'बैंकिंग कोड',
      },
      {
        id: 'pbnk25-q5',
        text: 'नाबार्ड (NABARD) का मुख्यालय किस शहर में स्थित है?',
        options: ['नई दिल्ली', 'मुंबई', 'हैदराबाद', 'लखनऊ'],
        correctIndex: 1,
        explanation:
          'कृषि एवं ग्रामीण विकास हेतु स्थापित NABARD (1982) का मुख्यालय मुंबई में है।',
        topic: 'वित्तीय संस्थान',
      },
      {
        id: 'pbnk25-q6',
        text: 'भारत में RTGS के माध्यम से न्यूनतम कितनी राशि ट्रांसफर की जा सकती है?',
        options: ['₹50,000', '₹1 लाख', '₹2 लाख', '₹5 लाख'],
        correctIndex: 2,
        explanation:
          'RTGS (Real Time Gross Settlement) बड़े लेनदेन के लिए है और इसकी न्यूनतम सीमा ₹2 लाख है।',
        topic: 'भुगतान प्रणाली',
      },
      {
        id: 'pbnk25-q7',
        text: 'बैंक CRR (Cash Reserve Ratio) की राशि किसके पास जमा रखते हैं?',
        options: ['स्वयं की तिजोरी में', 'भारतीय रिज़र्व बैंक (RBI)', 'SEBI', 'वित्त मंत्रालय'],
        correctIndex: 1,
        explanation:
          'CRR के तहत बैंकों को अपनी कुल जमा (NDTL) का एक निश्चित प्रतिशत नकद रूप में RBI के पास रखना होता है।',
        topic: 'मौद्रिक नीति',
      },
      {
        id: 'pbnk25-q8',
        text: 'DICGC द्वारा एक जमाकर्ता को प्रति बैंक अधिकतम कितनी जमा राशि का बीमा सुरक्षा मिलता है?',
        options: ['₹1 लाख', '₹3 लाख', '₹5 लाख', '₹10 लाख'],
        correctIndex: 2,
        explanation:
          'RBI की सहायक संस्था DICGC प्रति जमाकर्ता, प्रति बैंक मूलधन व ब्याज सहित ₹5 लाख तक का बीमा देती है।',
        topic: 'बैंकिंग सुरक्षा',
      },
    ],
  },
  {
    id: 'pyq-bank-2024',
    title: 'IBPS / SBI Clerk 2024 — मेमोरी बेस्ड PYQ (Banking GK व संस्थान)',
    category: 'सामान्य ज्ञान',
    targetExams: 'IBPS Clerk · SBI PO/Clerk · 2024',
    exams: ['bank'],
    difficulty: 'आसान',
    durationMinutes: 8,
    marksPerQuestion: 1,
    negativeMarkPerQuestion: 0.25,
    isPYQ: true,
    paperYear: 2024,
    paperShift: 'मेमोरी आधारित · GA सेट',
    paperShiftEn: 'Memory-based · GA Set',
    description:
      'IBPS/SBI 2024 में बार-बार पूछे गए बैंकिंग इतिहास, SEBI, SIDBI, KYC, MICR, SLR और NPA से जुड़े प्रश्न (+1 / −0.25)।',
    questions: [
      {
        id: 'pbnk24-q1',
        text: 'भारत का सबसे बड़ा सार्वजनिक क्षेत्र का बैंक (Public Sector Bank) कौन-सा है?',
        options: ['पंजाब नेशनल बैंक', 'भारतीय स्टेट बैंक (SBI)', 'बैंक ऑफ बड़ौदा', 'केनरा बैंक'],
        correctIndex: 1,
        explanation:
          'भारतीय स्टेट बैंक (SBI) संपत्ति और शाखाओं के मामले में भारत का सबसे बड़ा सार्वजनिक क्षेत्र का बैंक है।',
        topic: 'बैंकिंग GK',
      },
      {
        id: 'pbnk24-q2',
        text: 'भारत में शेयर बाज़ार (Capital Market) का नियामक कौन है?',
        options: ['RBI', 'IRDAI', 'SEBI', 'TRAI'],
        correctIndex: 2,
        explanation:
          'SEBI (Securities and Exchange Board of India) शेयर और पूंजी बाज़ार को नियंत्रित करता है।',
        topic: 'नियामक संस्थाएँ',
      },
      {
        id: 'pbnk24-q3',
        text: 'बैंक चेक पर छपा MICR कोड कितने अंकों का होता है?',
        options: ['6 अंक', '9 अंक', '11 अंक', '12 अंक'],
        correctIndex: 1,
        explanation:
          'MICR कोड 9 अंकों का होता है (पहले 3 शहर, अगले 3 बैंक और अंतिम 3 शाखा को दर्शाते हैं)।',
        topic: 'बैंकिंग कोड',
      },
      {
        id: 'pbnk24-q4',
        text: 'बैंकिंग में KYC का पूरा नाम क्या है?',
        options: [
          'Know Your Customer',
          'Keep Your Cash',
          'Know Your Credit',
          'Key Yield Control',
        ],
        correctIndex: 0,
        explanation:
          'KYC (Know Your Customer) ग्राहक की पहचान व पते के सत्यापन की प्रक्रिया है।',
        topic: 'बैंकिंग शब्दावली',
      },
      {
        id: 'pbnk24-q5',
        text: 'भारत में 14 प्रमुख निजी बैंकों का पहली बार राष्ट्रीयकरण किस वर्ष हुआ था?',
        options: ['1955', '1969', '1980', '1991'],
        correctIndex: 1,
        explanation:
          '19 जुलाई 1969 को भारत के 14 बड़े बैंकों का पहली बार राष्ट्रीयकरण किया गया था।',
        topic: 'बैंकिंग इतिहास',
      },
      {
        id: 'pbnk24-q6',
        text: 'SLR का पूरा नाम क्या है?',
        options: [
          'Simple Lending Rate',
          'Special Liquidity Reserve',
          'Statutory Liquidity Ratio',
          'Standard Loan Ratio',
        ],
        correctIndex: 2,
        explanation:
          'SLR (Statutory Liquidity Ratio) वह न्यूनतम प्रतिशत है जो बैंक नकद, सोना या सरकारी प्रतिभूतियों के रूप में स्वयं के पास रखते हैं।',
        topic: 'मौद्रिक नीति',
      },
      {
        id: 'pbnk24-q7',
        text: 'लघु उद्योगों को बढ़ावा देने वाले SIDBI बैंक का मुख्यालय कहाँ है?',
        options: ['मुंबई', 'नई दिल्ली', 'लखनऊ', 'चेन्नई'],
        correctIndex: 2,
        explanation:
          'SIDBI (Small Industries Development Bank of India) की स्थापना 1990 में हुई और इसका मुख्यालय लखनऊ (उत्तर प्रदेश) में है।',
        topic: 'वित्तीय संस्थान',
      },
      {
        id: 'pbnk24-q8',
        text: 'बैंकिंग क्षेत्र में NPA का अर्थ क्या होता है?',
        options: [
          'National Payment Account',
          'Non-Performing Asset',
          'Net Profit Analysis',
          'New Policy Act',
        ],
        correctIndex: 1,
        explanation:
          'जब किसी ऋण का मूलधन या ब्याज 90 दिनों से अधिक समय तक बकाया रहता है, तो उसे NPA (Non-Performing Asset) कहा जाता है।',
        topic: 'बैंकिंग शब्दावली',
      },
    ],
  },
];
