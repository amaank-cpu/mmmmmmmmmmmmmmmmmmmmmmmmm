import { ChapterNote } from '../types/curriculum';

export const HISTORY_CIVICS_CHAPTERS: ChapterNote[] = [
  {
    id: 'hc-1',
    chapterNumber: 1,
    title: 'History Ch 1: Sources of History',
    unitLabel: 'History · Chapter 1',
    studyMinutes: 14,
    overview:
      'Examines written, material, oral, and audio-visual sources for studying post-1961 Indian history, including archives, newspapers, PTI, stamps, and museums.',
    keyDefinitions: [
      { term: 'Archives', definition: 'Institutions where historical official documents, treaties, and letters are preserved (e.g., National Archives of India, New Delhi).' },
      { term: 'Press Trust of India (PTI)', definition: 'Primary news agency since 1953 providing authentic reports, photographs, and articles across India.' },
    ],
    coreConcepts: [
      {
        heading: 'Four Categories of Sources',
        points: [
          'Written: Newspapers, periodicals, diaries, encyclopaedias, postal stamps (Jal Cooper philately).',
          'Material: Coins (Reserve Bank of India), museums, modern architecture, clothing, ornaments.',
          'Oral: Folk songs, Powadas (Lokshahir Anna Bhau Sathe, Shahir Amar Shaikh), proverbs.',
          'Audio-Visual: Television (Doordarshan), Films Division, FTII Pune, digital archives.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why are postal stamps considered a valuable historical source?',
        explanation: 'Stamps commemorate national leaders, flora, fauna, events, and jubilees, reflecting changing political and cultural themes.',
      },
    ],
    relatedVideoId: 'vid-hist-1',
  },
  {
    id: 'hc-2',
    chapterNumber: 2,
    title: 'History Ch 2: India: Events after 1960',
    unitLabel: 'History · Chapter 2',
    studyMinutes: 16,
    overview:
      'Traces India’s political journey decade by decade from 1960 to 2000: Nehru’s leadership, 1962/1965/1971 wars, Green Revolution, Emergency, Rajiv Gandhi’s IT reforms, and 1991 liberalisation.',
    keyDefinitions: [
      { term: 'Green Revolution', definition: 'Agricultural surge in the 1960s led by Dr. M.S. Swaminathan using high-yielding seeds and fertilizers, making India food self-sufficient.' },
      { term: 'Globalisation (1991)', definition: 'Economic liberalisation under PM P.V. Narasimha Rao & FM Dr. Manmohan Singh opening India to global investment.' },
    ],
    coreConcepts: [
      {
        heading: 'Milestone Decades',
        points: [
          '1960s: Liberation of Goa (1961), Lal Bahadur Shastri ("Jai Jawan Jai Kisan"), 1966 Indira Gandhi PM.',
          '1970s: 1971 Bangladesh Liberation War, 1974 Pokhran-I nuclear test, 1975–77 National Emergency.',
          '1980s–90s: Operation Blue Star, Telecom & Computer revolution, 1998 Pokhran-II, 1999 Kargil War.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why was 1991 a turning point in India’s economic history?',
        explanation: 'LPG reforms (Liberalisation, Privatisation, Globalisation) ended the license raj, boosted exports, and brought foreign investment.',
      },
    ],
  },
  {
    id: 'hc-3',
    chapterNumber: 3,
    title: 'History Ch 3: India’s Internal Challenges',
    unitLabel: 'History · Chapter 3',
    studyMinutes: 15,
    overview:
      'Addresses post-independence internal security challenges including Punjab separatism, North-East insurgency, Naxalism, communalism, and regionalism.',
    keyDefinitions: [
      { term: 'Naxalism', definition: 'Left-wing extremist movement started in 1967 at Naxalbari (West Bengal) targeting land inequality through armed struggle.' },
      { term: 'Communalism', definition: 'Narrow religious pride leading to intolerance and conflict between communities, threatening national unity.' },
    ],
    coreConcepts: [
      {
        heading: 'Regional & Security Resolutions',
        points: [
          '1985 Rajiv-Longowal Accord and 1987 Mizo Accord brought democratic peace to Punjab and Mizoram.',
          'North-East states (Assam, Meghalaya, Nagaland, Manipur, Tripura, Mizoram, Arunachal Pradesh, Sikkim) have distinct cultural identities.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why must communalism be countered with secular education?',
        explanation: 'Secularism upholds equal respect for all faiths and keeps public harmony intact across diverse regions.',
      },
    ],
  },
  {
    id: 'hc-4',
    chapterNumber: 4,
    title: 'History Ch 4: Economic Development',
    unitLabel: 'History · Chapter 4',
    studyMinutes: 15,
    overview:
      'Explains India’s Mixed Economy model, Five-Year Plans (1951–2012), Bank Nationalisation (1969), 20-Point Programme, textile strikes, and New Economic Policy.',
    keyDefinitions: [
      { term: 'Mixed Economy', definition: 'Economic system balancing Public Sector (government), Private Sector, and Joint Sector enterprises.' },
    ],
    coreConcepts: [
      {
        heading: 'Five-Year Plans & Banking',
        points: [
          'Planning Commission chaired by PM Nehru drafted Five-Year Plans targeting agriculture, heavy industry (Bhilai, Bokaro), and poverty eradication.',
          'In 1969, 14 major commercial banks were nationalised to channel credit to farmers and small businesses.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why did India adopt a Mixed Economy after independence?',
        explanation: 'Heavy infrastructure needed state investment while consumer goods and farming benefitted from private enterprise.',
      },
    ],
  },
  {
    id: 'hc-5',
    chapterNumber: 5,
    title: 'History Ch 5: Education',
    unitLabel: 'History · Chapter 5',
    studyMinutes: 15,
    overview:
      'Details educational progress from Radhakrishnan & Mudaliar Commissions to Kothari Commission (1964), National Policy on Education (1986), NCERT/MSCERT (Balbharati), IITs, and IGNOU.',
    keyDefinitions: [
      { term: 'Operation Blackboard (1987)', definition: 'Central scheme to improve minimum facilities (classrooms, teachers, teaching aids) in primary schools.' },
      { term: 'MSCERT (Pune)', definition: 'Maharashtra State Council of Educational Research and Training, upgrading school curriculum and teacher training (Balbharati textbooks).' },
    ],
    coreConcepts: [
      {
        heading: '10+2+3 Pattern',
        points: [
          'Recommended by Kothari Commission (1964–66) for uniform national schooling structure and three-language formula.',
          'Sarva Shiksha Abhiyan (2001) aimed at universal elementary education for ages 6–14.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why was District Primary Education Programme (DPEP) launched?',
        explanation: 'To achieve 100% enrolment, reduce dropouts, and promote education for girls and marginalized communities.',
      },
    ],
  },
  {
    id: 'hc-6',
    chapterNumber: 6,
    title: 'History Ch 6: Empowerment of Women and Other Weaker Sections',
    unitLabel: 'History · Chapter 6',
    studyMinutes: 14,
    overview:
      'Highlights Chipko movement, anti-liquor movement, Anti-Dowry Act, 73rd/74th Constitutional Amendments (women’s reservation in local bodies), and minority/SC/ST safeguards.',
    keyDefinitions: [
      { term: '73rd & 74th Amendments (1992)', definition: 'Reserved 33% (expanded to 50% in Maharashtra) of seats for women in Panchayats and Municipal bodies.' },
    ],
    coreConcepts: [
      {
        heading: 'Social Reform & Legislation',
        points: [
          'Chipko Movement (1973, Sundarlal Bahuguna, Gaura Devi) protected Himalayan forests.',
          'Protection of Women from Domestic Violence Act (2005) and Dowry Prohibition Act (1961) strengthened legal equality.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why did the Anti-Arrack / Anti-Liquor movement begin in rural areas?',
        explanation: 'Women organized collectively against alcoholism that caused domestic violence and economic ruin in families.',
      },
    ],
  },
  {
    id: 'hc-7',
    chapterNumber: 7,
    title: 'History Ch 7: Science and Technology',
    unitLabel: 'History · Chapter 7',
    studyMinutes: 15,
    overview:
      'Celebrates India’s scientific milestones: Atomic Energy Commission (Dr. Homi Bhabha), Pokhran tests, ISRO rockets & satellites (Aryabhata, Bhaskara, INSAT, Chandrayaan), Agni/Prithvi missiles (Dr. APJ Abdul Kalam), and Konkan Railway.',
    keyDefinitions: [
      { term: 'ISRO', definition: 'Indian Space Research Organisation established in 1969 (HQ: Bengaluru) under Dr. Vikram Sarabhai.' },
      { term: 'Dr. APJ Abdul Kalam', definition: 'Missile Man of India who spearheaded IGMDP (Prithvi, Agni, Akash, Trishul, Nag).' },
    ],
    coreConcepts: [
      {
        heading: 'Key Indian Achievements',
        points: [
          'Aryabhata (1975): First Indian satellite; INSAT series transformed telecom, weather forecasting, and distance education.',
          'DRDO & BARC (Trombay) advanced indigenous defence and peaceful nuclear power.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why was Pokhran selected for India’s 1974 nuclear test?',
        explanation: 'Remote desert terrain far from dense populations and free of underground water aquifers.',
      },
    ],
  },
  {
    id: 'hc-8',
    chapterNumber: 8,
    title: 'History Ch 8: Industry and Trade',
    unitLabel: 'History · Chapter 8',
    studyMinutes: 14,
    overview:
      'Reviews growth of textiles, automobile (Maruti Suzuki), cement, leather, Khadi & Village Industries, tourism, and India’s export-import balance.',
    keyDefinitions: [
      { term: 'Industrial Finance Corporation', definition: 'Bodies like IFCI and ICICI providing long-term capital for industrial growth.' },
    ],
    coreConcepts: [
      {
        heading: 'Major Industrial Sectors',
        points: [
          'Textile & Handloom industry employs millions; Solapur, Ichalkaranji, and Bhiwandi are major hubs in Maharashtra.',
          'Automobile & Engineering exports surged post-1991.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is tourism called an "invisible export"?',
        explanation: 'Foreign tourists spend foreign exchange on local hospitality and transport without physical goods leaving the country.',
      },
    ],
  },
  {
    id: 'hc-9',
    chapterNumber: 9,
    title: 'History Ch 9: Changing Life: 1',
    unitLabel: 'History · Chapter 9',
    studyMinutes: 13,
    overview:
      'Traces social transformation across family structure, healthcare breakthroughs (pulse polio, open-heart surgery, Jaipur foot), urbanisation, and rural development.',
    keyDefinitions: [
      { term: 'Jaipur Foot', definition: 'Affordable, durable artificial limb invented in 1968 by Dr. Pramod Sethi and Ramchandra Sharma.' },
    ],
    coreConcepts: [
      {
        heading: 'Healthcare & Social Shifts',
        points: [
          'Transition from joint families to nuclear families in cities.',
          'Eradication of smallpox and success of Pulse Polio immunisation drive.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'How did the Green Revolution and rural electrification change village life?',
        explanation: 'Mechanised irrigation, rural banks, and better roads connected villages directly to urban markets.',
      },
    ],
  },
  {
    id: 'hc-10',
    chapterNumber: 10,
    title: 'History Ch 10: Changing Life: 2',
    unitLabel: 'History · Chapter 10',
    studyMinutes: 13,
    overview:
      'Covers evolution of regional and Hindi cinema, theatre, television (Doordarshan), Indian languages & literature, newspapers, and international sporting achievements.',
    keyDefinitions: [
      { term: 'Kala Ghoda / Prithvi Theatre', definition: 'Cultural hubs nurturing modern Marathi, Hindi, and English stage performances.' },
    ],
    coreConcepts: [
      {
        heading: 'Sports & Media Evolution',
        points: [
          '1983 Cricket World Cup victory (Kapil Dev), Olympic medals (Khashaba Jadhav, Karnam Malleswari, Abhinav Bindra), Chess (Viswanathan Anand).',
          'Doordarshan colour broadcast started during 1982 Asian Games in New Delhi.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why did regional languages flourish after linguistic state reorganisation?',
        explanation: 'State support, Sahitya Akademi awards, and regional print media strengthened literary publishing.',
      },
    ],
  },
  {
    id: 'ps-1',
    chapterNumber: 11,
    title: 'Political Science Ch 1: Post World War Political Developments',
    unitLabel: 'Political Science · Chapter 1',
    studyMinutes: 15,
    overview:
      'Explains Interdependence of nations, Cold War rivalry between USA and USSR, NATO/Warsaw military alliances, Non-Aligned Movement (NAM), and end of Cold War in 1991.',
    keyDefinitions: [
      { term: 'Cold War', definition: 'Post-1945 ideological and geopolitical tension between capitalist USA and communist USSR without direct full-scale war.' },
      { term: 'Non-Aligned Movement (NAM)', definition: 'Coalition of newly independent countries refusing to join either Cold War military bloc (led by Nehru, Tito, Nasser).' },
    ],
    coreConcepts: [
      {
        heading: 'Rise of Unipolarity & Globalisation',
        points: [
          'Disintegration of USSR in 1991 under Mikhail Gorbachev’s Perestroika & Glasnost ended the bipolar world order.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why did newly independent Asian and African nations adopt Non-Alignment?',
        explanation: 'They needed peace and economic aid from all nations without sacrificing hard-won sovereignty to military pacts.',
      },
    ],
  },
  {
    id: 'ps-2',
    chapterNumber: 12,
    title: 'Political Science Ch 2: India’s Foreign Policy',
    unitLabel: 'Political Science · Chapter 2',
    studyMinutes: 15,
    overview:
      'Covers Article 51 Directive Principles, determinants of foreign policy (geography, economy, history), Panchsheel principles, and nuclear doctrine ("No First Use").',
    keyDefinitions: [
      { term: 'Panchsheel (1954)', definition: 'Five principles of peaceful co-existence: mutual respect for sovereignty, non-aggression, non-interference, equality, and peaceful co-existence.' },
    ],
    coreConcepts: [
      {
        heading: 'Objectives of India’s Foreign Policy',
        points: [
          'Safeguard national territorial integrity and security.',
          'Promote economic development, friendly regional ties, and international peace.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why does India support nuclear disarmament while maintaining minimum credible deterrence?',
        explanation: 'Regional security realities require defensive preparedness alongside commitment to a nuclear-free peaceful world.',
      },
    ],
  },
  {
    id: 'ps-3',
    chapterNumber: 13,
    title: 'Political Science Ch 3: India’s Defence System',
    unitLabel: 'Political Science · Chapter 3',
    studyMinutes: 14,
    overview:
      'Describes the three armed forces (Army, Navy, Air Force) under the President as Supreme Commander, Paramilitary forces (BSF, CRPF, CISF, Coast Guard), and NCC/Home Guards.',
    keyDefinitions: [
      { term: 'Supreme Commander', definition: 'The President of India serves as the constitutional Supreme Commander of all Armed Forces.' },
    ],
    coreConcepts: [
      {
        heading: 'Three Wings & Training Academies',
        points: [
          'Army (Chief of Army Staff), Navy (Admiral), Air Force (Air Chief Marshal).',
          'National Defence Academy (NDA) at Khadakwasla, Pune; Indian Military Academy (IMA) at Dehradun.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'What role does the Indian Coast Guard play?',
        explanation: 'Protects India’s maritime borders, prevents smuggling, and rescues distressed ships/fishermen in territorial waters.',
      },
    ],
  },
  {
    id: 'ps-4',
    chapterNumber: 14,
    title: 'Political Science Ch 4: The United Nations',
    unitLabel: 'Political Science · Chapter 4',
    studyMinutes: 15,
    overview:
      'Explains formation of the UN (24 October 1945), its six principal organs (General Assembly, Security Council, ICJ, Secretariat, ECOSOC), specialized agencies, and UN Peacekeeping.',
    keyDefinitions: [
      { term: 'Veto Power', definition: 'Negative vote by any of the 5 permanent Security Council members (USA, UK, France, Russia, China) blocking a resolution.' },
    ],
    coreConcepts: [
      {
        heading: 'Specialized UN Agencies',
        points: [
          'UNESCO (Education/Culture), UNICEF (Children), WHO (Health), ILO (Labour), IMF & World Bank.',
          'India is a founding member and major contributor to UN Peacekeeping Forces.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why does India demand permanent membership in the UN Security Council?',
        explanation: 'India represents 1/6th of humanity, is the world’s largest democracy, and consistently leads UN peacekeeping missions.',
      },
    ],
  },
  {
    id: 'ps-5',
    chapterNumber: 15,
    title: 'Political Science Ch 5: India and Other Countries',
    unitLabel: 'Political Science · Chapter 5',
    studyMinutes: 14,
    overview:
      'Reviews India’s bilateral relations with neighbours (Pakistan, China, Bangladesh, Nepal, Bhutan, Sri Lanka, Myanmar, Afghanistan, Maldives) and major global powers (USA, Russia, EU, ASEAN).',
    keyDefinitions: [
      { term: 'SAARC', definition: 'South Asian Association for Regional Cooperation fostering trade, agriculture, and cultural ties among South Asian neighbours.' },
    ],
    coreConcepts: [
      {
        heading: 'Neighbourhood & Global Partnerships',
        points: [
          'Shimla Agreement (1972) and Lahore Declaration with Pakistan; McMahon Line & LAC border dialogue with China.',
          'India’s "Act East Policy" deepens trade and strategic ties with ASEAN and Japan.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is Nepal geographically and strategically vital to India?',
        explanation: 'Open border, shared Himalayan rivers, and cultural ties make stable cooperation crucial for both countries.',
      },
    ],
  },
  {
    id: 'ps-6',
    chapterNumber: 16,
    title: 'Political Science Ch 6: International Problems',
    unitLabel: 'Political Science · Chapter 6',
    studyMinutes: 14,
    overview:
      'Examines global challenges: Human Rights (UDHR 1948), Environmental degradation & climate accords (Kyoto, Paris), Terrorism, and the Refugee crisis.',
    keyDefinitions: [
      { term: 'Human Rights', definition: 'Inherent rights to life, liberty, equality, and dignity regardless of nationality, gender, or religion (10 Dec = Human Rights Day).' },
    ],
    coreConcepts: [
      {
        heading: 'Global Collective Solutions',
        points: [
          'Stockholm (1972), Rio Earth Summit (1992), and Paris Agreement (2015) target greenhouse gas cuts.',
          'NHRC (National Human Rights Commission) protects citizens’ rights domestically.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why can terrorism and climate change only be solved through international cooperation?',
        explanation: 'Neither terrorists nor greenhouse gases respect national borders; intelligence sharing and global emission treaties are essential.',
      },
    ],
  },
];

export const GEOGRAPHY_CHAPTERS: ChapterNote[] = [
  {
    id: 'geog-1',
    chapterNumber: 1,
    title: 'Distributional Maps',
    unitLabel: 'Geography · Chapter 1',
    studyMinutes: 16,
    overview:
      'Teaches thematic distributional mapping techniques: Dot Method, Choropleth Method, and Isopleth Method, plus conducting a field visit.',
    keyDefinitions: [
      { term: 'Dot Method', definition: 'Uses uniformly sized dots representing fixed numerical value to map freely scattered variables (population, livestock).' },
      { term: 'Choropleth Method', definition: 'Uses tints/shades of one colour per administrative unit (district/taluka) to display density or percentage.' },
      { term: 'Isopleth Method', definition: 'Uses isolines joining places of equal value for continuous geographical data (temperature, altitude, rainfall).' },
    ],
    coreConcepts: [
      {
        heading: 'Map Construction Rules',
        points: [
          'In Dot maps, place dots accurately considering rivers, mountains, and roads; avoid placing dots in uninhabited steep slopes.',
          'In Choropleth maps, darker shades always represent higher values using 5–7 classes.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why are isopleth lines close together in some places and far apart in others?',
        explanation: 'Closely spaced isolines indicate a steep/rapid change in value; wide spacing indicates a gentle, gradual change.',
      },
    ],
    relatedVideoId: 'vid-geo-dist',
  },
  {
    id: 'geog-2',
    chapterNumber: 2,
    title: 'Endogenetic Movements',
    unitLabel: 'Geography · Chapter 2',
    studyMinutes: 18,
    overview:
      'Explains internal Earth movements driven by mantle heat: slow mountain-building (folding & faulting) and sudden movements (earthquakes & volcanic eruptions).',
    keyDefinitions: [
      { term: 'Folding', definition: 'Compression waves on soft rock layers creating Fold Mountains (Himalayas, Alps, Rockies, Andes).' },
      { term: 'Faulting', definition: 'Fracturing of hard rocks under tension or compression forming Block Mountains (Meghalaya Plateau, Black Forest) and Rift Valleys (Narmada, Great Rift Valley).' },
      { term: 'Focus & Epicentre', definition: 'Focus is the underground origin of an earthquake; Epicentre is the point directly above it on Earth’s surface.' },
    ],
    coreConcepts: [
      {
        heading: 'Seismic Waves',
        points: [
          'Primary (P) waves: Fastest, pass through solids, liquids, and gases.',
          'Secondary (S) waves: Travel only through solids.',
          'Surface (L) waves: Slowest but cause maximum surface destruction.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is the Circum-Pacific belt called the "Ring of Fire"?',
        explanation: 'Subduction along Pacific tectonic plate margins produces the world’s highest concentration of active volcanoes and earthquakes.',
      },
    ],
    relatedVideoId: 'vid-geo-endo',
  },
  {
    id: 'geog-3',
    chapterNumber: 3,
    title: 'Exogenetic Processes — Part 1',
    unitLabel: 'Geography · Chapter 3',
    studyMinutes: 16,
    overview:
      'Covers external denudation forces: Mechanical (physical), Chemical, and Biological weathering of rocks, plus mass wasting (landslides, solifluction).',
    keyDefinitions: [
      { term: 'Weathering', definition: 'In-situ breaking or weakening of rocks by atmospheric temperature, frost, water, oxygen, and organisms.' },
      { term: 'Exfoliation', definition: 'Peeling off of outer rock layers like onion skins due to extreme day-night thermal expansion and contraction.' },
    ],
    coreConcepts: [
      {
        heading: 'Types of Weathering',
        points: [
          'Mechanical: Granular disintegration, block disintegration, frost shattering (dominant in arid & cold climates).',
          'Chemical: Carbonation (limestone caves), Solution, Oxidation (rusting iron-rich rocks) in humid tropics.',
          'Biological: Plant roots widening cracks, burrowing animals, lichens.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is chemical weathering dominant in equatorial humid regions?',
        explanation: 'High rainfall and warm temperatures accelerate chemical reactions like oxidation and carbonation.',
      },
    ],
  },
  {
    id: 'geog-4',
    chapterNumber: 4,
    title: 'Exogenetic Processes — Part 2',
    unitLabel: 'Geography · Chapter 4',
    studyMinutes: 17,
    overview:
      'Details erosional, transportational, and depositional landforms sculpted by Rivers, Glaciers, Wind, Sea Waves, and Groundwater.',
    keyDefinitions: [
      { term: 'Meanders & Ox-bow Lake', definition: 'Broad bends formed by a mature river; when cut off during floods they leave a crescent ox-bow lake.' },
    ],
    coreConcepts: [
      {
        heading: 'Agent-wise Key Landforms',
        points: [
          'River: V-shaped valley, waterfall, pothole (erosion) → Floodplains, deltas (deposition).',
          'Glacier: Cirque, U-shaped valley, horn (erosion) → Moraines, drumlins (deposition).',
          'Wind: Mushroom rock, yardang (erosion) → Sand dunes, Barchans, Loess (deposition).',
          'Sea Waves: Sea cliff, sea cave, arch (erosion) → Beach, sand bar, lagoon (deposition).',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why do rivers form V-shaped valleys while glaciers carve U-shaped valleys?',
        explanation: 'Fast-flowing river water cuts downward vertically, whereas heavy glacial ice erodes both valley floor and side walls equally.',
      },
    ],
  },
  {
    id: 'geog-5',
    chapterNumber: 5,
    title: 'Precipitation',
    unitLabel: 'Geography · Chapter 5',
    studyMinutes: 16,
    overview:
      'Explains condensation forms (dew, frost, fog) and precipitation forms (rain, snow, hail), along with Convectional, Orographic, and Cyclonic rainfall.',
    keyDefinitions: [
      { term: 'Orographic Rainfall', definition: 'Moisture-laden winds forced upward by mountain ranges cool and condense, causing heavy rain on windward slopes and a rain-shadow zone on leeward slopes.' },
    ],
    coreConcepts: [
      {
        heading: 'Three Types of Rainfall',
        points: [
          'Convectional: Afternoon thunder-showers in equatorial regions from intense solar heating.',
          'Orographic: Most common in India (Western Ghats → heavy Konkan rain, Pune/Deccan rain-shadow).',
          'Cyclonic/Frontal: Warm and cold air masses meet in temperate latitudes.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why does Mahabaleshwar receive ~6000 mm rain while Wai just 35 km east receives far less?',
        explanation: 'Mahabaleshwar sits on the windward crest of the Sahyadris, whereas Wai lies in the dry leeward rain-shadow.',
      },
    ],
  },
  {
    id: 'geog-6',
    chapterNumber: 6,
    title: 'The Properties of Sea Water',
    unitLabel: 'Geography · Chapter 6',
    studyMinutes: 14,
    overview:
      'Examines ocean temperature variation with latitude & depth, salinity (35‰ average), factors affecting salinity, and sea water density.',
    keyDefinitions: [
      { term: 'Salinity', definition: 'Weight of dissolved salts in grams per 1000 grams of sea water (expressed in ‰ parts per thousand; ocean average ≈ 35‰).' },
    ],
    coreConcepts: [
      {
        heading: 'Temperature & Salinity Controls',
        points: [
          'High evaporation + low freshwater inflow → high salinity (Red Sea ~41‰, Dead Sea ~332‰).',
          'Sea water temperature drops rapidly up to 2000 m depth, stabilizing near 4°C in deep oceans.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is Baltic Sea salinity low despite being semi-enclosed?',
        explanation: 'Low evaporation in cold latitudes combined with abundant freshwater inflow from rivers lowers salinity.',
      },
    ],
  },
  {
    id: 'geog-7',
    chapterNumber: 7,
    title: 'International Date Line (IDL)',
    unitLabel: 'Geography · Chapter 7',
    studyMinutes: 15,
    overview:
      'Explains why the 180° meridian serves as the International Date Line, why it zig-zags over the Pacific Ocean, and day/date gain or loss when crossing eastward vs westward.',
    keyDefinitions: [
      { term: 'International Date Line', definition: 'An imaginary line roughly along 180° longitude where calendar date changes by one full day upon crossing.' },
    ],
    coreConcepts: [
      {
        heading: 'Crossing Direction Rule',
        points: [
          'Travelling West → East (e.g., Japan to USA across IDL): Subtract 1 day (gain an extra calendar day).',
          'Travelling East → West (e.g., USA to Japan across IDL): Add 1 day (skip forward one day).',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is the IDL not a completely straight line along 180° longitude?',
        explanation: 'It bends around islands (Fiji, Tonga, Aleutians) and Bering Strait so no single country or island group has two different calendar dates simultaneously.',
      },
    ],
  },
  {
    id: 'geog-8',
    chapterNumber: 8,
    title: 'Introduction to Economics',
    unitLabel: 'Geography · Chapter 8',
    studyMinutes: 12,
    overview:
      'Introduces basic economic concepts: family budget, income vs expenditure, Adam Smith’s definition, and Capitalistic, Socialistic, and Mixed economies.',
    keyDefinitions: [
      { term: 'Economics', definition: 'Social science studying how limited resources are managed to satisfy unlimited human wants (Greek: Oikonomia).' },
    ],
    coreConcepts: [
      {
        heading: 'Factors of Production & Economy Types',
        points: [
          'Capitalistic (USA, Germany): Profit-driven private ownership.',
          'Socialistic (pre-reform China, Cuba): State-owned social welfare focus.',
          'Mixed (India, UK): Co-existence of public and private sectors.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is prioritising needs before wants vital in family budgeting?',
        explanation: 'Finite household income requires securing essentials (food, health, education) before discretionary wants.',
      },
    ],
  },
  {
    id: 'geog-9',
    chapterNumber: 9,
    title: 'Trade',
    unitLabel: 'Geography · Chapter 9',
    studyMinutes: 14,
    overview:
      'Explains visible vs invisible trade, wholesale vs retail, domestic vs international trade, Balance of Trade (Favourable vs Unfavourable), and WTO/ASEAN/SAARC.',
    keyDefinitions: [
      { term: 'Balance of Trade', definition: 'Difference between value of a country’s exports and imports in a given period.' },
    ],
    coreConcepts: [
      {
        heading: 'Favourable vs Unfavourable Balance',
        points: [
          'Exports > Imports → Favourable (Surplus) Balance of Trade.',
          'Imports > Exports → Unfavourable (Deficit) Balance of Trade.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why do countries form regional trade blocs like ASEAN or EU?',
        explanation: 'To reduce customs tariffs, speed up cross-border supply chains, and boost mutual economic growth.',
      },
    ],
  },
  {
    id: 'geog-10',
    chapterNumber: 10,
    title: 'Urbanisation',
    unitLabel: 'Geography · Chapter 10',
    studyMinutes: 13,
    overview:
      'Analyses causes of urbanisation (industrialisation, trade, mechanisation, transport, migration), advantages (social harmony, jobs), and problems (slums, traffic, pollution).',
    keyDefinitions: [
      { term: 'Urbanisation', definition: 'Migration of population from rural areas to towns/cities and growth of non-agricultural occupations.' },
    ],
    coreConcepts: [
      {
        heading: 'Drivers & Challenges',
        points: [
          'Positive effects: Modern education, healthcare, social integration, cultural exchange.',
          'Challenges: Slum proliferation, traffic congestion, solid waste load, urban crime.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'How did agricultural mechanisation accelerate urbanisation?',
        explanation: 'Machines reduced farm labour demand, prompting rural workers to move to cities for industrial and service jobs.',
      },
    ],
  },
  {
    id: 'geog-11',
    chapterNumber: 11,
    title: 'Transport and Communication',
    unitLabel: 'Geography · Chapter 11',
    studyMinutes: 13,
    overview:
      'Evaluates roadways, railways, waterways, airways, pipelines, Ro-Ro transport, Green Corridor, and modern satellite/internet communication networks.',
    keyDefinitions: [
      { term: 'Green Corridor', definition: 'Rapid, signal-free traffic route cleared by police to transport live organs swiftly between hospitals.' },
    ],
    coreConcepts: [
      {
        heading: 'Selecting Transport Modes',
        points: [
          'Waterways: Cheapest for bulky international cargo; Airways: Fastest for perishables & emergencies; Railways: Efficient inland bulk & passenger transit.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why does dense road and rail infrastructure coincide with flat plains?',
        explanation: 'Level topography lowers construction cost and allows high-density settlements and industrial zones.',
      },
    ],
  },
  {
    id: 'geog-12',
    chapterNumber: 12,
    title: 'Tourism',
    unitLabel: 'Geography · Chapter 12',
    studyMinutes: 13,
    overview:
      'Categorizes domestic & international tourism (eco-tourism, agro-tourism, medical, religious, adventure) and Maharashtra’s Deccan Odyssey & MTDC initiatives.',
    keyDefinitions: [
      { term: 'Eco-Tourism', definition: 'Responsible travel to natural habitats conserving the environment and sustaining local communities.' },
    ],
    coreConcepts: [
      {
        heading: 'Benefits of Sustainable Tourism',
        points: [
          'Generates foreign exchange, local handicrafts jobs, and funds monument preservation (Ajanta, Ellora, forts).',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is agro-tourism gaining popularity in Maharashtra?',
        explanation: 'Urban families experience authentic rural farming life while farmers earn supplementary non-crop income.',
      },
    ],
  },
];

export const ENGLISH_UNITS: ChapterNote[] = [
  {
    id: 'eng-1',
    chapterNumber: 1,
    title: 'Unit 1: Life, Swiss Family Robinson & The Necklace',
    unitLabel: 'Kumarbharati · Unit 1',
    studyMinutes: 18,
    overview:
      'Covers Charlotte Brontë’s optimistic poem "Life", the adventure synopsis "The Swiss Family Robinson", wordplay in "Have you ever seen...?", verb usages of "have", and Guy de Maupassant’s ironic classic "The Necklace".',
    keyDefinitions: [
      { term: 'Theme of "Life" (1.1)', definition: 'Charlotte Brontë urges readers to face temporary sorrow bravely because clouds pass quickly and hope always triumphs over despair.' },
      { term: 'Irony in "The Necklace" (1.5)', definition: 'Mathilde Loisel spends ten years of gruelling poverty repaying a replacement diamond necklace, only to learn the borrowed original was fake paste worth 500 francs.' },
    ],
    coreConcepts: [
      {
        heading: 'Key Poetic Devices & Appreciation',
        points: [
          '"Life" Rhyme Scheme: abab; Personification ("Hope again elastic springs"), Metaphor ("morning rain", "clouds of gloom").',
          '"Have you ever seen...?" (1.3): Built entirely on Homographs / Puns (bed of a river, head of a cabbage, teeth of a rake).',
        ],
      },
      {
        heading: 'Grammar Focus',
        points: [
          'Modal auxiliaries & Auxiliary vs Main verb uses of "have" (possession, obligation, experience, causative).',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'What moral lesson does "The Necklace" convey?',
        explanation: 'Vanity and dishonesty cause needless suffering; contentment and truthfulness protect peace of mind.',
      },
    ],
    relatedVideoId: 'vid-eng-1',
  },
  {
    id: 'eng-2',
    chapterNumber: 2,
    title: 'Unit 2: Invictus, Sea Turtles, Fall of Troy & Autumn',
    unitLabel: 'Kumarbharati · Unit 2',
    studyMinutes: 18,
    overview:
      'Includes W.E. Henley’s unconquerable poem "Invictus", Bhau Katdare’s Olive Ridley conservation story, "Somebody’s Mother", the epic "Fall of Troy", Kalidasa’s "Autumn", and "The Past in the Present".',
    keyDefinitions: [
      { term: 'Invictus (2.1)', definition: 'Latin for "unconquered" — Henley asserts inner resilience ("I am the master of my fate, I am the captain of my soul").' },
      { term: 'Olive Ridley Conservation (2.2)', definition: 'Sahyadri Nisarga Mitra’s Velas Turtle Festival shifted villagers from egg poaching to eco-tourism conservation.' },
    ],
    coreConcepts: [
      {
        heading: 'Literary & Grammar Highlights',
        points: [
          '"Invictus" Rhyme Scheme: abab; Metaphor ("night that covers me", "captain of my soul"), Alliteration ("fell clutch", "bludgeonings").',
          '"Autumn" (translated by Prof. A.W. Ryder): Personifies Autumn as a graceful maiden dressed in rice-stems and lilies.',
          'Clauses (Noun, Adjective, Adverb) and Direct/Indirect Speech conversion.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why did the Trojans bring the wooden horse inside their fortified city?',
        explanation: 'Deceived by Odysseus’s stratagem and Sinon’s fabricated tale, they believed it was a sacred offering to Athena.',
      },
    ],
    relatedVideoId: 'vid-eng-playlist',
  },
  {
    id: 'eng-3',
    chapterNumber: 3,
    title: 'Unit 3: Silver, The Road Not Taken & Think Before You Speak',
    unitLabel: 'Kumarbharati · Unit 3',
    studyMinutes: 18,
    overview:
      'Covers Walter de la Mare’s imagery-rich poem "Silver", appreciation of Raza & Gond art, Robert Frost’s "The Road Not Taken", and wise speech ethics in "Think Before You Speak!".',
    keyDefinitions: [
      { term: 'Imagery in "Silver" (3.1)', definition: 'Moonlight turns fruits, trees, thatch, dog, doves, and river reeds silver (rhyme scheme: aabb).' },
      { term: 'Three Gates of Speech (3.4)', definition: 'Before speaking, ask: Is it true? Is it necessary? Is it kind? (Socrates’s wisdom).' },
    ],
    coreConcepts: [
      {
        heading: 'The Road Not Taken — Appreciation',
        points: [
          'Poet: Robert Frost | Rhyme Scheme: abaab | Central Metaphor: Diverging forest roads symbolise irreversible life choices.',
          'Alliteration: "wanted wear", "first for"; Repetition: "ages and ages".',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why does the speaker sigh at the end of "The Road Not Taken"?',
        explanation: 'A mix of wonder and reflection knowing how one decisive choice shaped their entire life path.',
      },
    ],
  },
  {
    id: 'eng-4',
    chapterNumber: 4,
    title: 'Unit 4: Great Scientists, What is Success? & Writing Skills',
    unitLabel: 'Kumarbharati · Unit 4',
    studyMinutes: 17,
    overview:
      'Covers Michael Faraday’s inspiring journey in "Great Scientists", Ralph Waldo Emerson’s "What is Success?", "Reading Works of Art", and MSCERT Board Writing Skills formats.',
    keyDefinitions: [
      { term: 'Michael Faraday (4.1)', definition: 'Self-taught bookbinder’s apprentice mentored by Humphry Davy who invented the electric motor and dynamo.' },
      { term: 'Emerson’s Success (4.3)', definition: 'True success lies in earning respect, appreciating beauty, leaving the world better, and knowing one life breathed easier.' },
    ],
    coreConcepts: [
      {
        heading: 'Board Exam Writing Skills Checklist',
        points: [
          'Formal vs Informal Letter: Block format (left-aligned) with Sender Address, Date, Subject (formal only), Salutation, 3-paragraph Body, Subscription.',
          'Speech / View-Counterview / Expansion of Idea: Strong opening hook, 2–3 logical arguments with real-life examples, memorable conclusion.',
          'Dialogue Writing & Report Writing: Headline, Dateline, Lead paragraph answering What/Where/When/Who.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Always use left-aligned block format for Letters in MSCERT English',
        explanation: 'Correct sender/receiver address, date, subject, and sign-off easily secure 2 out of 5 format marks before the body is even graded.',
      },
    ],
  },
];
