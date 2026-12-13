import { ImportantQuestion } from '../types/curriculum';

export const IMPORTANT_QUESTIONS: ImportantQuestion[] = [
  {
    id: 1,
    subjectId: 'science',
    subjectName: 'Science & Technology',
    chapterTitle: 'Ch 1: Laws of Motion',
    marks: 3,
    questionType: 'Theorem / Proof',
    question:
      'State Newton’s Second Law of Motion and derive the mathematical relation F = ma (Force = mass × acceleration).',
    modelAnswer: [
      'Statement: The rate of change of momentum is directly proportional to the applied force, and the change of momentum occurs in the direction of the force.',
      'Let an object of mass m have initial velocity u. When a constant force F acts on it for time t, its velocity becomes v.',
      'Initial momentum (P1) = m·u and Final momentum (P2) = m·v.',
      'Change in momentum = P2 − P1 = m(v − u). Rate of change of momentum = m(v − u) / t.',
      'Since acceleration a = (v − u) / t, rate of change of momentum = m·a.',
      'By Newton’s Second Law: F ∝ ma, hence F = k·ma. In SI units, k = 1, therefore F = ma (unit: Newton, N).',
    ],
    examinerTip:
      'Always define symbols (m, u, v, t, a) clearly and mention that k = 1 in SI units before writing F = ma for full 3 marks.',
    quickCheck: {
      prompt: 'If a net force of 12 N acts on a 3 kg block, what is its acceleration?',
      options: ['4 m/s²', '36 m/s²', '0.25 m/s²', '9 m/s²'],
      correctIndex: 0,
      explanation: 'Using F = ma → a = F / m = 12 / 3 = 4 m/s².',
    },
  },
  {
    id: 2,
    subjectId: 'science',
    subjectName: 'Science & Technology',
    chapterTitle: 'Ch 2: Work and Energy',
    marks: 3,
    questionType: 'Numerical',
    question:
      'An electric pump has 2 kW power. How much water will the pump lift every minute to a height of 10 m? (Take g = 9.8 m/s²)',
    modelAnswer: [
      'Given: Power (P) = 2 kW = 2000 W, Time (t) = 1 minute = 60 s, Height (h) = 10 m, g = 9.8 m/s².',
      'Formula: Power P = Work / Time = (m · g · h) / t.',
      'Rearranging for mass m: m = (P × t) / (g × h).',
      'Substituting values: m = (2000 × 60) / (9.8 × 10) = 120000 / 98.',
      'm ≈ 1224.49 kg. Since 1 kg of water equals 1 litre, the pump lifts 1224.49 litres of water per minute.',
    ],
    examinerTip:
      'Convert kW to Watts (×1000) and minutes to seconds (×60) in the first step; missing unit conversion is the most common deduction.',
    quickCheck: {
      prompt: 'Which SI unit is equivalent to 1 Watt of power?',
      options: ['1 Joule / second', '1 Newton · metre', '1 Kilogram · metre', '1 Joule · second'],
      correctIndex: 0,
      explanation: 'Power = Work / Time, so 1 Watt = 1 Joule per second (1 J/s).',
    },
  },
  {
    id: 3,
    subjectId: 'science',
    subjectName: 'Science & Technology',
    chapterTitle: 'Ch 3: Current Electricity',
    marks: 3,
    questionType: 'Numerical',
    question:
      'Three resistors having resistances of 15 Ω, 20 Ω, and 10 Ω are connected in parallel. Find the effective resistance of the circuit.',
    modelAnswer: [
      'Given: R1 = 15 Ω, R2 = 20 Ω, R3 = 10 Ω connected in parallel.',
      'Formula for parallel combination: 1 / Rp = (1 / R1) + (1 / R2) + (1 / R3).',
      '1 / Rp = (1 / 15) + (1 / 20) + (1 / 10).',
      'LCM of 15, 20, and 10 is 60: 1 / Rp = (4 + 3 + 6) / 60 = 13 / 60.',
      'Therefore, Rp = 60 / 13 ≈ 4.615 Ω.',
      'Result: The effective resistance in parallel is 4.62 Ω (always smaller than the smallest individual resistor).',
    ],
    examinerTip:
      'Students often forget to take the reciprocal at the end (leaving 13/60 instead of 60/13). Double-check that Rp < 10 Ω.',
    quickCheck: {
      prompt: 'When resistors are connected in parallel, which quantity remains the same across all resistors?',
      options: ['Potential difference (Voltage)', 'Electric current', 'Effective resistance', 'Charge flow rate'],
      correctIndex: 0,
      explanation: 'In a parallel circuit, the potential difference (V) across every branch is identical.',
    },
  },
  {
    id: 4,
    subjectId: 'science',
    subjectName: 'Science & Technology',
    chapterTitle: 'Ch 6: Classification of Plants',
    marks: 3,
    questionType: 'Short Note',
    question:
      'Distinguish between Monocotyledonous and Dicotyledonous plants with three points and two examples each.',
    modelAnswer: [
      '1. Seed Structure: Monocots have a single cotyledon inside the seed; Dicots have two cotyledons.',
      '2. Root System: Monocots have fibrous roots; Dicots have a well-developed tap root system.',
      '3. Leaf Venation & Flowers: Monocots show parallel venation and trimerous flowers (3 or multiples of 3); Dicots show reticulate venation and pentamerous/tetramerous flowers.',
      'Examples: Monocots — Maize, Wheat, Rice, Bamboo. Dicots — Pea, Mustard, Mango, Banyan.',
    ],
    examinerTip:
      'Present distinctions in a clean two-column table and include at least 2 authentic textbook examples per column.',
    quickCheck: {
      prompt: 'Which type of leaf venation is characteristic of Dicotyledonous plants?',
      options: ['Reticulate venation', 'Parallel venation', 'Spiral venation', 'No venation'],
      correctIndex: 0,
      explanation: 'Dicots feature a net-like (reticulate) vein network, whereas monocots have parallel veins.',
    },
  },
  {
    id: 5,
    subjectId: 'algebra',
    subjectName: 'Mathematics I (Algebra)',
    chapterTitle: 'Ch 1: Sets',
    marks: 3,
    questionType: 'Numerical',
    question:
      'In a hostel there are 125 students, out of which 80 drink tea, 60 drink coffee, and 20 drink both tea and coffee. Find the number of students who do not drink tea or coffee.',
    modelAnswer: [
      'Let U be the universal set of all hostel students: n(U) = 125.',
      'Let T be the set of students drinking tea: n(T) = 80; C be the set drinking coffee: n(C) = 60.',
      'Students drinking both: n(T ∩ C) = 20.',
      'Using formula: n(T ∪ C) = n(T) + n(C) − n(T ∩ C) = 80 + 60 − 20 = 120.',
      'Students who drink neither tea nor coffee = n(U) − n(T ∪ C) = 125 − 120 = 5.',
      'Answer: 5 students do not drink tea or coffee.',
    ],
    examinerTip:
      'State the cardinal number formula n(A ∪ B) = n(A) + n(B) − n(A ∩ B) explicitly; it carries 1 standalone mark.',
    quickCheck: {
      prompt: 'If n(A) = 15, n(B) = 12, and n(A ∩ B) = 5, what is n(A ∪ B)?',
      options: ['22', '27', '32', '20'],
      correctIndex: 0,
      explanation: 'n(A ∪ B) = 15 + 12 − 5 = 22.',
    },
  },
  {
    id: 6,
    subjectId: 'algebra',
    subjectName: 'Mathematics I (Algebra)',
    chapterTitle: 'Ch 5: Linear Equations in Two Variables',
    marks: 4,
    questionType: 'Numerical',
    question:
      'The sum of the digits of a two-digit number is 9. When the digits are interchanged, the new number obtained is greater than the original number by 27. Find the original two-digit number.',
    modelAnswer: [
      'Let the tens place digit be x and the units place digit be y. Original number = 10x + y.',
      'Condition 1: x + y = 9  ... (Equation I)',
      'Number obtained by interchanging digits = 10y + x.',
      'Condition 2: (10y + x) = (10x + y) + 27 → 9y − 9x = 27 → −x + y = 3  ... (Equation II)',
      'Adding (I) and (II): 2y = 12 → y = 6. Substituting y = 6 in (I): x + 6 = 9 → x = 3.',
      'Original number = 10(3) + 6 = 36. (Verification: 63 − 36 = 27).',
    ],
    examinerTip:
      'Always represent a two-digit number as 10x + y (never xy) and verify your final answer against both conditions.',
    quickCheck: {
      prompt: 'If the tens digit is 4 and the units digit is 7, what is the value of the number?',
      options: ['10(4) + 7 = 47', '4 + 7 = 11', '10(7) + 4 = 74', '4 × 7 = 28'],
      correctIndex: 0,
      explanation: 'In base 10, a digit x in the tens place contributes 10x to the number.',
    },
  },
  {
    id: 7,
    subjectId: 'geometry',
    subjectName: 'Mathematics II (Geometry)',
    chapterTitle: 'Ch 2: Parallel Lines',
    marks: 3,
    questionType: 'Theorem / Proof',
    question:
      'Prove the Interior Angles Theorem: If two parallel lines are intersected by a transversal, the interior angles on either side of the transversal are supplementary (sum = 180°).',
    modelAnswer: [
      'Given: Line l || line m and line n is a transversal intersecting them. Let ∠a and ∠b be a pair of interior angles on the same side of the transversal.',
      'To prove: ∠a + ∠b = 180°.',
      'Proof: Consider three possibilities: (1) ∠a + ∠b < 180°, (2) ∠a + ∠b > 180°, (3) ∠a + ∠b = 180°.',
      'If ∠a + ∠b < 180°, then by Euclid’s Parallel Postulate, lines l and m would intersect on that side, contradicting l || m.',
      'Similarly, if ∠a + ∠b > 180°, the interior angles on the other side (∠c + ∠d = 360° − (∠a + ∠b)) would sum to < 180°, causing lines l and m to intersect on the other side, again a contradiction.',
      'Therefore, the only remaining possibility is ∠a + ∠b = 180°.',
    ],
    examinerTip:
      'Draw a neat labelled figure with parallel arrows on lines l and m; in MSCERT Geometry, proofs without figures receive zero marks.',
    quickCheck: {
      prompt: 'Two interior angles on the same side of a transversal between parallel lines are 72° and x°. What is x?',
      options: ['108°', '72°', '18°', '288°'],
      correctIndex: 0,
      explanation: 'Interior angles are supplementary: 72° + x = 180° → x = 108°.',
    },
  },
  {
    id: 8,
    subjectId: 'geometry',
    subjectName: 'Mathematics II (Geometry)',
    chapterTitle: 'Ch 8: Trigonometry',
    marks: 3,
    questionType: 'Numerical',
    question:
      'In right-angled △LMN, ∠M = 90°, ∠N = θ, and sin θ = 5/13. Find the values of cos θ and tan θ.',
    modelAnswer: [
      'Method using Trigonometric Identity: sin²θ + cos²θ = 1.',
      '(5/13)² + cos²θ = 1 → 25/169 + cos²θ = 1.',
      'cos²θ = 1 − 25/169 = (169 − 25)/169 = 144/169.',
      'Taking positive square root (acute angle): cos θ = 12/13.',
      'Now, tan θ = sin θ / cos θ = (5/13) ÷ (12/13) = 5/12.',
    ],
    examinerTip:
      'You can solve using either Pythagoras (5-12-13 triplet) or the identity sin²θ + cos²θ = 1; the identity method is preferred in board scoring.',
    quickCheck: {
      prompt: 'What is the value of sin 30° + cos 60°?',
      options: ['1', '0', '√3', '1/2'],
      correctIndex: 0,
      explanation: 'sin 30° = 1/2 and cos 60° = 1/2, so 1/2 + 1/2 = 1.',
    },
  },
  {
    id: 9,
    subjectId: 'history-civics',
    subjectName: 'History & Political Science',
    chapterTitle: 'History Ch 1: Sources of History',
    marks: 3,
    questionType: 'Short Note',
    question:
      'Explain the four major categories of sources of Modern Indian History with suitable examples.',
    modelAnswer: [
      '1. Written Sources: Newspapers, periodicals, diaries, reference books, correspondence, and government gazettes preserved in Archives (e.g., National Archives of India, New Delhi; Press Trust of India).',
      '2. Material Sources: Coins, places of worship, statues, museums, clothing, and modern architectural landmarks.',
      '3. Oral Sources: Folk tales, folk songs, proverbs, ballads (Powadas), and personal interviews passed down through generations.',
      '4. Audio-Visual Sources: Television broadcasts, films, internet archives, and documentaries (e.g., Films Division of India / FTII Pune).',
    ],
    examinerTip:
      'Highlight the National Archives of India (New Delhi) and the Role of Press Trust of India (PTI) since 1953 — frequent 1-mark objective questions come from these!',
    quickCheck: {
      prompt: 'Where is the National Archives of India located?',
      options: ['New Delhi', 'Mumbai', 'Pune', 'Kolkata'],
      correctIndex: 0,
      explanation: 'The National Archives of India, the largest archive in Asia, is located in New Delhi.',
    },
  },
  {
    id: 10,
    subjectId: 'history-civics',
    subjectName: 'History & Political Science',
    chapterTitle: 'Political Science Ch 2: India’s Foreign Policy',
    marks: 3,
    questionType: 'Long Answer',
    question:
      'State the core principles and objectives of India’s Foreign Policy.',
    modelAnswer: [
      '1. Non-Alignment (NAM): Staying independent of Cold War military power blocs while deciding international issues on merit.',
      '2. Panchsheel Principles: Mutual respect for sovereignty, non-aggression, non-interference in internal affairs, equality, and peaceful co-existence.',
      '3. Anti-Colonialism & Anti-Apartheid: Supporting freedom movements of colonized nations in Asia and Africa.',
      '4. Objectives: Protecting India’s unity, integrity, and security; promoting economic growth through trade; and fostering world peace and friendly ties with neighbours.',
    ],
    examinerTip:
      'Include Article 51 of the Indian Constitution (Directive Principles) which directs the state to promote international peace and security.',
    quickCheck: {
      prompt: 'Which Prime Minister was the primary architect of India’s Non-Aligned foreign policy?',
      options: ['Pandit Jawaharlal Nehru', 'Lal Bahadur Shastri', 'Atal Bihari Vajpayee', 'Morarji Desai'],
      correctIndex: 0,
      explanation: 'Pandit Jawaharlal Nehru formulated Panchsheel and co-founded the Non-Aligned Movement (NAM).',
    },
  },
  {
    id: 11,
    subjectId: 'geography',
    subjectName: 'Geography',
    chapterTitle: 'Ch 1: Distributional Maps',
    marks: 3,
    questionType: 'Short Note',
    question:
      'Compare the Dot, Choropleth, and Isopleth methods of distributional maps and state when each is used.',
    modelAnswer: [
      '1. Dot Method: Uses dots of uniform size to show freely scattered discrete data like population, livestock, or crop distribution based on actual counts.',
      '2. Choropleth Method: Uses different shades or tints of one colour for sub-administrative units (talukas, districts) to represent density or percentages.',
      '3. Isopleth Method: Uses lines joining places of equal value (isolines) for continuous geographical variables such as altitude, temperature, or rainfall.',
    ],
    examinerTip:
      'Remember the keyword pairing: Dot → Discrete/Scattered (Population); Choropleth → Administrative boundaries; Isopleth → Continuous data (Rainfall/Temperature).',
    quickCheck: {
      prompt: 'Which distributional map method is best suited to display annual rainfall across a state?',
      options: ['Isopleth Method', 'Dot Method', 'Choropleth Method', 'Flow Map'],
      correctIndex: 0,
      explanation: 'Rainfall is a continuous spatial variable, best represented with equal-value isolines (Isopleth method).',
    },
  },
  {
    id: 12,
    subjectId: 'geography',
    subjectName: 'Geography',
    chapterTitle: 'Ch 2: Endogenetic Movements',
    marks: 3,
    questionType: 'Short Note',
    question:
      'Differentiate between Folding and Faulting movements in the Earth’s crust with one mountain example each.',
    modelAnswer: [
      '1. Folding: Occurs due to compressional horizontal forces acting on soft, elastic sedimentary rock layers, creating wave-like anticlines (upfolds) and synclines (downfolds). Example: Himalayas, Alps.',
      '2. Faulting: Occurs due to tensional or compressional forces acting on hard, rigid rock strata, causing fractures (faults) along which blocks uplift or subside. Example: Black Forest Mountains / Meghalaya Plateau (Block Mountains) and Narmada Rift Valley.',
    ],
    examinerTip:
      'Draw small labelled cross-sections showing Fold Mountain waves versus Block Mountain / Rift Valley steps for full credit.',
    quickCheck: {
      prompt: 'Which Indian river flows through a Rift Valley formed by faulting?',
      options: ['Narmada River', 'Ganga River', 'Brahmaputra River', 'Kaveri River'],
      correctIndex: 0,
      explanation: 'Both the Narmada and Tapi rivers flow through rift valleys formed by crust faulting.',
    },
  },
  {
    id: 13,
    subjectId: 'english',
    subjectName: 'English Kumarbharati',
    chapterTitle: 'Unit 3.3: The Road Not Taken (Robert Frost)',
    marks: 4,
    questionType: 'Appreciation',
    question:
      'Write a critical appreciation of the poem "The Road Not Taken" covering Title, Poet, Rhyme Scheme, Figures of Speech, and Central Idea.',
    modelAnswer: [
      'Title & Poet: "The Road Not Taken" is a celebrated philosophical poem composed by the American poet Robert Frost.',
      'Rhyme Scheme: The poem consists of 4 stanzas of 5 lines each, following a consistent rhyme scheme of a-b-a-a-b.',
      'Figures of Speech: Metaphor ("Two roads diverged in a yellow wood" — roads represent life choices), Alliteration ("wanted wear"), Repetition ("ages and ages"), and Inversion.',
      'Central Idea: The poem explores the dilemma of making life-defining decisions when we cannot predict the future. Once a path is chosen, one rarely returns, and choosing the less conventional road can make all the difference in life.',
    ],
    examinerTip:
      'In MSCERT Std IX English, Poem Appreciation is written in paragraph or neat bullet format covering all 5 rubric points (Title, Poet, Rhyme Scheme, Figure of Speech, Theme).',
    quickCheck: {
      prompt: 'What is the rhyme scheme of each 5-line stanza in "The Road Not Taken"?',
      options: ['abaab', 'abab', 'aabb', 'abcba'],
      correctIndex: 0,
      explanation: 'Each quintain in Frost’s poem follows the abaab rhyme pattern (e.g., wood/both/stood/could/undergrowth).',
    },
  },
  {
    id: 14,
    subjectId: 'hindi',
    subjectName: 'Hindi Lokbharati',
    chapterTitle: 'इकाई १ · पाठ ५: जूलिया (एकांकी)',
    marks: 3,
    questionType: 'Swadhyay / Bhavarth',
    question:
      '‘जूलिया’ एकांकी के आधार पर बताइए कि गृहस्वामी ने जूलिया के वेतन में कटौती क्यों की और अंत में उसने जूलिया को क्या सीख दी?',
    modelAnswer: [
      'गृहस्वामी जानता था कि जूलिया अत्यंत सीधी, संकोची और दब्बू स्वभाव की है तथा वह गलत आरोपों का भी विरोध नहीं करती।',
      'इसलिए उसने जानबूझकर इतवार की छुट्टी, टूटी प्याली और फटी जाकेट के बहाने बनाकर 80 रूबल में से केवल 11 रूबल देने का नाटक किया।',
      'जब जूलिया ने बिना विरोध किए वे 11 रूबल भी स्वीकार कर ‘धन्यवाद’ कहा, तब गृहस्वामी ने उसे पूरा वेतन (80 रूबल) दिया।',
      'सीख: गृहस्वामी ने जूलिया को समझाया कि इस कठोर संसार में खुद को बचाए रखने के लिए अन्याय का विरोध करना और अपने हक के लिए लड़ना आवश्यक है।',
    ],
    examinerTip:
      'स्वमत अभिव्यक्ति (Personal Response) प्रश्नों में जूलिया के स्वभाव और आज के समाज में आत्मविश्वास की आवश्यकता पर 2–3 स्पष्ट वाक्य अवश्य लिखें।',
    quickCheck: {
      prompt: 'अंत में गृहस्वामी ने जूलिया को कुल कितने रूबल दिए?',
      options: ['80 रूबल', '11 रूबल', '40 रूबल', '14 रूबल'],
      correctIndex: 0,
      explanation: 'जूलिया को सबक सिखाने के बाद गृहस्वामी ने उसे पूरा दो महीने का वेतन (80 रूबल) दे दिया।',
    },
  },
  {
    id: 15,
    subjectId: 'marathi',
    subjectName: 'Marathi Aksharbharati',
    chapterTitle: 'भाग १ · पाठ २: संतवाणी (संतकृपा झाली)',
    marks: 3,
    questionType: 'Swadhyay / Bhavarth',
    question:
      '‘संतकृपा झाली’ या अभंगात संत बहिणाबाईंनी वारकरी संप्रदायरूपी मंदिराच्या उभारणीत कोणत्या चार संतांचे योगदान वर्णिले आहे ते स्पष्ट करा.',
    modelAnswer: [
      'संत बहिणाबाईंनी ‘संतकृपा झाली’ या अभंगात वारकरी संप्रदायाला एका भव्य मंदिराची उपमा दिली आहे.',
      '१. संत ज्ञानेश्वर महाराज: यांनी या भागवत धर्मरूपी मंदिराचा भक्कम ‘पाया’ (Foundation) रचला.',
      '२. संत नामदेव महाराज: यांनी भक्तीचा विस्तार करून या मंदिराच्या ‘भिंती’ (Walls) उभारल्या.',
      '३. संत एकनाथ महाराज: यांनी या मंदिराचा भक्कम ‘खांब’ (Pillar) दिला आणि जनार्दन स्वामींचे मार्गदर्शन घडवले.',
      '४. संत तुकाराम महाराज: हे या भक्ती मंदिराचे सुंदर ‘कळस’ (Pinnacle) ठरले, ज्यामुळे मंदिराची शोभा पूर्ण झाली.',
    ],
    examinerTip:
      'अभंगातील रूपक स्पष्ट करताना पाया (ज्ञानेश्वर) → भिंती (नामदेव) → खांब (एकनाथ) → कळस (तुकाराम) हा क्रम अचूक लिहावा.',
    quickCheck: {
      prompt: '‘संतकृपा झाली’ अभंगानुसार वारकरी संप्रदाय मंदिराचे कळस कोण ठरले?',
      options: ['संत तुकाराम महाराज', 'संत ज्ञानेश्वर महाराज', 'संत नामदेव महाराज', 'संत एकनाथ महाराज'],
      correctIndex: 0,
      explanation: '‘तुका झालासे कळस’ असे संत बहिणाबाईंनी स्पष्टपणे म्हटले आहे.',
    },
  },
];
