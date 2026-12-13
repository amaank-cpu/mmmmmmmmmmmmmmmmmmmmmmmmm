import { ChapterNote } from '../types/curriculum';

export const SCIENCE_CHAPTERS: ChapterNote[] = [
  {
    id: 'sci-1',
    chapterNumber: 1,
    title: 'Laws of Motion',
    unitLabel: 'Physics · Part 1',
    studyMinutes: 20,
    overview:
      'Explores motion of objects, distance versus displacement, uniform and non-uniform acceleration, graphical equations of motion, and Newton’s three laws alongside conservation of momentum.',
    keyDefinitions: [
      { term: 'Displacement', definition: 'The minimum distance between the starting and finishing points in a specified direction (vector quantity).' },
      { term: 'Acceleration', definition: 'The rate of change of velocity with respect to time: a = (v − u) / t (SI unit: m/s²).' },
      { term: 'Momentum (P)', definition: 'The product of mass and velocity of an object: P = m · v (SI unit: kg·m/s).' },
    ],
    coreConcepts: [
      {
        heading: 'Uniform Circular Motion',
        points: [
          'When an object moves along a circular path with constant speed, its velocity changes continuously due to changing direction.',
          'Speed along circumference of radius r in time t is v = 2πr / t.',
        ],
      },
      {
        heading: 'Newton’s Three Laws of Motion',
        points: [
          'First Law (Inertia): An object continues to remain at rest or in uniform motion unless acted upon by an external unbalanced force.',
          'Second Law: Rate of change of momentum is proportional to the applied force (F = ma).',
          'Third Law: Every action force has an equal and opposite reaction force acting simultaneously on different objects.',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'First Equation of Motion', expression: 'v = u + at', note: 'Velocity–time relation' },
      { label: 'Second Equation of Motion', expression: 's = ut + ½at²', note: 'Displacement–time relation' },
      { label: 'Third Equation of Motion', expression: 'v² = u² + 2as', note: 'Displacement–velocity relation' },
      { label: 'Conservation of Momentum', expression: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂', note: 'No external force acting' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is velocity zero at the highest point when a ball is thrown vertically upward?',
        explanation: 'Gravitational acceleration (−g) opposes upward motion until instantaneous velocity momentarily drops to 0 before reversing.',
      },
    ],
    comparison: {
      title: 'Distance vs Displacement',
      leftHeading: 'Distance',
      rightHeading: 'Displacement',
      rows: [
        ['Actual path length travelled by a body', 'Shortest straight-line distance from start to end'],
        ['Scalar quantity (magnitude only)', 'Vector quantity (magnitude and direction)'],
        ['Always positive for moving bodies', 'Can be positive, negative, or zero'],
      ],
    },
    relatedVideoId: 'vid-sci-1',
  },
  {
    id: 'sci-2',
    chapterNumber: 2,
    title: 'Work and Energy',
    unitLabel: 'Physics · Part 1',
    studyMinutes: 18,
    overview:
      'Defines scientific work, positive/negative/zero work, kinetic and potential energy transformations, the law of conservation of energy, and electrical power units.',
    keyDefinitions: [
      { term: 'Work (W)', definition: 'Work is said to be done when a force applied on an object causes displacement in the direction of force: W = F · s · cos θ (SI unit: Joule).' },
      { term: 'Kinetic Energy', definition: 'Energy possessed by an object due to its state of motion: KE = ½mv².' },
      { term: 'Power (P)', definition: 'The rate at which work is done: P = W / t (SI unit: Watt, 1 kWh = 3.6 × 10⁶ J).' },
    ],
    coreConcepts: [
      {
        heading: 'Types of Work',
        points: [
          'Positive Work (θ = 0°): Force and displacement are in the same direction (pushing a stalled car).',
          'Negative Work (θ = 180°): Force opposes displacement (frictional force, catching a fast ball).',
          'Zero Work (θ = 90°): Force is perpendicular to displacement or displacement is zero (satellite in circular orbit).',
        ],
      },
      {
        heading: 'Law of Conservation of Energy',
        points: [
          'Energy can neither be created nor destroyed; it converts from one form to another so total energy in the universe remains constant.',
          'For a freely falling object from height h, KE + PE = mgh stays invariant at top, midpoint, and bottom.',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Work Formula', expression: 'W = F · s · cos θ', note: '1 Joule = 10⁷ ergs' },
      { label: 'Kinetic Energy', expression: 'KE = ½mv²', note: 'Depends on mass & speed²' },
      { label: 'Potential Energy', expression: 'PE = mgh', note: 'Gravitational potential' },
      { label: 'Commercial Energy Unit', expression: '1 kWh = 3.6 × 10⁶ J', note: '1 Unit of electricity' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is work done by centripetal force on a revolving satellite zero?',
        explanation: 'Centripetal force acts radially inward at 90° to the tangential displacement (cos 90° = 0).',
      },
    ],
    relatedVideoId: 'vid-sci-2',
  },
  {
    id: 'sci-3',
    chapterNumber: 3,
    title: 'Current Electricity',
    unitLabel: 'Physics · Part 1',
    studyMinutes: 20,
    overview:
      'Covers electric potential difference, current flow, Ohm’s Law, resistivity of conductors, series and parallel resistor networks, and household circuit safety.',
    keyDefinitions: [
      { term: 'Potential Difference (V)', definition: 'Work done to move a unit positive charge from one point to another: V = W / Q (SI unit: Volt).' },
      { term: 'Electric Current (I)', definition: 'Charge flowing through a conductor cross-section per unit time: I = Q / t (SI unit: Ampere).' },
      { term: 'Ohm’s Law', definition: 'At constant temperature and physical state, current I through a conductor is directly proportional to potential difference V across its ends (V = IR).' },
    ],
    coreConcepts: [
      {
        heading: 'Factors Affecting Resistance',
        points: [
          'Resistance R is directly proportional to length L and inversely proportional to cross-sectional area A: R = ρ(L/A).',
          'Resistivity (ρ) is a material property measured in Ω·m (very low for Copper/Silver, high for Nichrome).',
        ],
      },
      {
        heading: 'Series vs Parallel Circuits',
        points: [
          'Series: Same current flows through all resistors; total resistance increases (Rs = R₁ + R₂ + R₃).',
          'Parallel: Same potential difference across each branch; effective resistance drops below the smallest resistor (used in domestic wiring).',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Ohm’s Law', expression: 'V = I · R', note: '1 Ω = 1 V / 1 A' },
      { label: 'Series Combination', expression: 'Rs = R₁ + R₂ + R₃', note: 'Current constant' },
      { label: 'Parallel Combination', expression: '1/Rp = 1/R₁ + 1/R₂ + 1/R₃', note: 'Voltage constant' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why are household appliances connected in parallel instead of series?',
        explanation: 'In parallel, every appliance receives the full 220V mains supply independently and switching off one does not cut power to others.',
      },
    ],
    relatedVideoId: 'vid-sci-3',
  },
  {
    id: 'sci-4',
    chapterNumber: 4,
    title: 'Measurement of Matter',
    unitLabel: 'Chemistry · Part 1',
    studyMinutes: 18,
    overview:
      'Introduces laws of chemical combination, Dalton’s atomic theory, molecular mass, the mole concept (Avogadro’s number), and writing chemical formulae using radicals and valency.',
    keyDefinitions: [
      { term: 'Law of Conservation of Matter', definition: 'Total mass of reactants equals total mass of products in any chemical reaction (Antoine Lavoisier).' },
      { term: '1 Mole', definition: 'Quantity of a substance whose mass in grams equals its atomic/molecular mass, containing 6.022 × 10²³ particles (Avogadro’s number, NA).' },
      { term: 'Valency', definition: 'Combining capacity of an element equal to the number of electrons donated, accepted, or shared to attain an octet.' },
    ],
    coreConcepts: [
      {
        heading: 'Law of Constant Proportion',
        points: [
          'Proposed by Joseph Proust: A pure chemical compound always contains the same elements combined in a fixed proportion by weight (e.g., H₂O always has H:O = 1:8 by mass).',
        ],
      },
      {
        heading: 'Cross-Multiplication Formula Method',
        points: [
          'Write basic (cation) radical on left and acidic (anion) radical on right with their valencies underneath.',
          'Cross-multiply valencies and simplify to lowest ratio (e.g., Ca²⁺ and SO₄²⁻ → CaSO₄; Al³⁺ and O²⁻ → Al₂O₃).',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Number of Moles (n)', expression: 'n = Given Mass (m) / Molar Mass (M)', note: 'Avogadro NA = 6.022 × 10²³' },
      { label: 'Atomic Mass Unit', expression: '1 u = 1.66 × 10⁻²⁷ kg', note: 'Relative to Carbon-12' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why was Carbon-12 chosen as the international standard for atomic mass?',
        explanation: 'C-12 gives nearly whole-number relative atomic masses for most elements and is stable and abundant.',
      },
    ],
  },
  {
    id: 'sci-5',
    chapterNumber: 5,
    title: 'Acids, Bases and Salts',
    unitLabel: 'Chemistry · Part 1',
    studyMinutes: 17,
    overview:
      'Explains Arrhenius theory of acids and bases, concentration, the universal pH scale, neutralization reactions, electrolysis of water, and water of crystallization.',
    keyDefinitions: [
      { term: 'Arrhenius Acid', definition: 'A substance which dissolves in water to yield H⁺ (hydronium H₃O⁺) ions as the only positive ions.' },
      { term: 'Arrhenius Base', definition: 'A substance which dissolves in water to produce OH⁻ (hydroxide) ions as the only negative ions.' },
      { term: 'Neutralization', definition: 'Reaction between an acid and a base forming salt and water: Acid + Base → Salt + Water.' },
    ],
    coreConcepts: [
      {
        heading: 'pH Scale (0 to 14)',
        points: [
          'pH < 7 indicates Acidic solution; pH = 7 is Neutral (pure water); pH > 7 indicates Basic/Alkaline solution.',
          'Strong acids (HCl, H₂SO₄, HNO₃) dissociate completely; weak acids (CH₃COOH, H₂CO₃) dissociate partially.',
        ],
      },
      {
        heading: 'Water of Crystallization',
        points: [
          'Fixed number of water molecules chemically bound inside a crystal lattice, e.g., Blue Vitriol (CuSO₄·5H₂O) turns white on heating.',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Acid + Metal', expression: '2HCl + Mg → MgCl₂ + H₂↑', note: 'Liberates hydrogen gas' },
      { label: 'Acid + Carbonate', expression: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑', note: 'Turns limewater milky' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why should concentrated sulphuric acid be added slowly to water, not water to acid?',
        explanation: 'Dilution of concentrated acid is highly exothermic; adding water to acid can cause sudden localized boiling and splashing.',
      },
    ],
  },
  {
    id: 'sci-6',
    chapterNumber: 6,
    title: 'Classification of Plants',
    unitLabel: 'Biology · Part 2',
    studyMinutes: 16,
    overview:
      'Covers Robert Whittaker’s Kingdom Plantae classification into Cryptogams (spore-bearing) and Phanerogams (seed-bearing) with structural characteristics and examples.',
    keyDefinitions: [
      { term: 'Cryptogams', definition: 'Non-flowering plants that reproduce by spores and have concealed reproductive organs (Thallophyta, Bryophyta, Pteridophyta).' },
      { term: 'Phanerogams', definition: 'Seed-bearing plants with specialized reproductive structures (Gymnosperms and Angiosperms).' },
    ],
    coreConcepts: [
      {
        heading: 'Divisions of Cryptogams',
        points: [
          'Thallophyta: Mainly aquatic algae (Spirogyra, Ulva) with soft, fibre-like bodies lacking true roots, stems, or leaves.',
          'Bryophyta ("Amphibians of Plant Kingdom"): Grow in moist soil, need water for fertilization (Funaria, Marchantia), lack vascular conducting tissues.',
          'Pteridophyta: First vascular plants with true roots, stems, leaves, xylem and phloem (Nephrolepis/Fern).',
        ],
      },
      {
        heading: 'Gymnosperms vs Angiosperms',
        points: [
          'Gymnosperms: Naked seeds not enclosed in fruits (Cycas, Pinus); evergreen woody stems.',
          'Angiosperms: Seeds enclosed inside fruits; divided into Monocots (fibrous roots, parallel venation) and Dicots (tap root, reticulate venation).',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why are Bryophytes called amphibians of the plant kingdom?',
        explanation: 'Although they grow on moist land, they require external water for the swimming of male gametes during sexual reproduction.',
      },
    ],
    relatedVideoId: 'vid-sci-playlist',
  },
  {
    id: 'sci-7',
    chapterNumber: 7,
    title: 'Energy Flow in an Ecosystem',
    unitLabel: 'Biology · Part 2',
    studyMinutes: 16,
    overview:
      'Describes food chains, food webs, trophic levels, ecological pyramids of numbers, biomass and energy, and the Carbon, Oxygen, and Nitrogen biogeochemical cycles.',
    keyDefinitions: [
      { term: 'Trophic Level', definition: 'Each step or feeding level in a food chain where energy transfer takes place (Producers → Primary → Secondary → Apex Consumers).' },
      { term: 'Biogeochemical Cycle', definition: 'Cyclic flow of essential nutrients between biotic (living) and abiotic (non-living) ecosystem components.' },
    ],
    coreConcepts: [
      {
        heading: 'Energy Pyramid & 10% Law',
        points: [
          'Only ~10% of energy at one trophic level passes to the next; 90% is used in life processes or lost as heat.',
          'Because energy decreases upwards, the pyramid of energy is ALWAYS upright.',
        ],
      },
      {
        heading: 'Nitrogen Cycle Steps',
        points: [
          'Nitrogen Fixation (Rhizobium, Azotobacter, lightning) → Ammonification → Nitrification (Nitrosomonas, Nitrobacter) → Denitrification (Pseudomonas).',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is the flow of nutrients cyclic whereas energy flow is one-way?',
        explanation: 'Decomposers return mineral nutrients back to soil/air for reuse by producers, whereas dissipated heat energy cannot be recaptured by plants.',
      },
    ],
  },
  {
    id: 'sci-8',
    chapterNumber: 8,
    title: 'Useful and Harmful Microbes',
    unitLabel: 'Biology · Part 2',
    studyMinutes: 15,
    overview:
      'Details beneficial microorganisms (Lactobacilli, Rhizobium, Yeast, Penicillium) in food, agriculture and medicine, alongside harmful microbes causing food poisoning and diseases.',
    keyDefinitions: [
      { term: 'Fermentation', definition: 'Anaerobic conversion of sugars into alcohol or lactic acid by microbes such as Yeast and Lactobacilli.' },
      { term: 'Antibiotics', definition: 'Carbon compounds obtained from bacteria or fungi that destroy or inhibit growth of harmful microbes (e.g., Penicillin from Penicillium).' },
    ],
    coreConcepts: [
      {
        heading: 'Beneficial Roles',
        points: [
          'Lactobacilli: Convert milk lactose to lactic acid, coagulating milk proteins into yoghurt and buttermilk.',
          'Rhizobium: Symbiotic bacteria in leguminous root nodules fixing atmospheric nitrogen into nitrates.',
          'Yeast (Saccharomyces cerevisiae): Releases CO₂ during bread baking and ethanol in bio-fuel production.',
        ],
      },
      {
        heading: 'Harmful Microbes',
        points: [
          'Clostridium species produce fatal toxins in improperly canned/cooked food causing food poisoning.',
          'Fungi like Aspergillus spoil pickles and grains with mycotoxins in damp conditions.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is salt or sugar added to pickles and jams?',
        explanation: 'High osmotic pressure draws water out of microbial cells via plasmolysis, preventing spoilage.',
      },
    ],
  },
  {
    id: 'sci-9',
    chapterNumber: 9,
    title: 'Environmental Management',
    unitLabel: 'Environment · Part 2',
    studyMinutes: 14,
    overview:
      'Explains weather versus climate, meteorology (IMD), monsoon forecasting models, and scientific solid & e-waste management practices.',
    keyDefinitions: [
      { term: 'Meteorology', definition: 'Scientific study of atmospheric conditions, weather phenomena, and climate patterns.' },
      { term: 'Solid Waste Management', definition: 'Systematic segregation, composting, recycling, and safe disposal of biodegradable and non-biodegradable waste.' },
    ],
    coreConcepts: [
      {
        heading: '7 Principles of Solid Waste Management',
        points: ['Reuse, Refuse, Recycle, Rethink, Reduce, Research, and Regulation & Public Awareness.'],
      },
      {
        heading: 'Disaster Management Cycle',
        points: ['Preparation → Redemption → Preparedness → Impact of Disaster → Response → Resurgence → Restoration.'],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why should wet and dry garbage be segregated at home?',
        explanation: 'Wet biodegradable waste can be composted into manure, while dry plastics, glass, and metals remain clean for recycling.',
      },
    ],
  },
  {
    id: 'sci-10',
    chapterNumber: 10,
    title: 'Information Communication Technology (ICT)',
    unitLabel: 'ICT · Part 2',
    studyMinutes: 12,
    overview:
      'Covers computer hardware, RAM vs ROM, operating systems, Microsoft Office productivity tools (Word, Excel, PowerPoint), and safe internet practices.',
    keyDefinitions: [
      { term: 'Hardware & Software', definition: 'Physical electronic components constitute hardware, while programs and instruction sets constitute software.' },
      { term: 'RAM vs ROM', definition: 'RAM is volatile temporary working memory; ROM is non-volatile permanent boot memory.' },
    ],
    coreConcepts: [
      {
        heading: 'Spreadsheet & Presentation Applications',
        points: [
          'Spreadsheets use formulas (=SUM, =AVERAGE) and charts for numerical analysis.',
          'C-DAC Pune developed PARAM supercomputers for Indian scientific research.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is periodic data backup essential in scientific work?',
        explanation: 'Prevents permanent data loss from hardware crashes, malware, or accidental deletion.',
      },
    ],
  },
  {
    id: 'sci-11',
    chapterNumber: 11,
    title: 'Reflection of Light',
    unitLabel: 'Physics · Part 1',
    studyMinutes: 18,
    overview:
      'Studies plane mirrors, spherical mirrors (concave and convex), sign conventions, ray diagrams, the mirror formula, and magnification.',
    keyDefinitions: [
      { term: 'Focal Length (f)', definition: 'Distance between the pole (P) and principal focus (F) of a spherical mirror: f = R / 2.' },
      { term: 'Magnification (M)', definition: 'Ratio of height of image to height of object: M = h₂ / h₁ = −v / u.' },
    ],
    coreConcepts: [
      {
        heading: 'Concave vs Convex Mirror Uses',
        points: [
          'Concave: Shaving mirrors, dentist mirrors, headlights, solar concentrators (converging).',
          'Convex: Rear-view mirrors in vehicles and wide-angle security mirrors (always forms erect, diminished virtual image).',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Mirror Formula', expression: '1/f = 1/v + 1/u', note: 'Apply Cartesian sign convention' },
      { label: 'Images in Inclined Mirrors', expression: 'n = (360° / θ) − 1', note: 'Number of images at angle θ' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is a convex mirror used as a rear-view mirror in vehicles?',
        explanation: 'It always forms a smaller, erect image and provides a much wider field of view than a plane mirror.',
      },
    ],
  },
  {
    id: 'sci-12',
    chapterNumber: 12,
    title: 'Study of Sound',
    unitLabel: 'Physics · Part 1',
    studyMinutes: 16,
    overview:
      'Explains longitudinal sound waves, velocity of sound in different media, audible/infrasonic/ultrasonic ranges, echo, reverberation, SONAR, and human ear anatomy.',
    keyDefinitions: [
      { term: 'Echo', definition: 'Repetition of original sound due to reflection from a distant rigid surface (minimum distance at 22°C ≈ 17.2 m).' },
      { term: 'SONAR', definition: 'Sound Navigation and Ranging — uses ultrasonic waves to measure ocean depth and detect underwater objects.' },
    ],
    coreConcepts: [
      {
        heading: 'Speed of Sound Factors',
        points: [
          'Speed is fastest in solids, slower in liquids, slowest in gases (v_solid > v_liquid > v_gas).',
          'Increases with temperature (v ∝ √T) and humidity; independent of air pressure at constant temperature.',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Wave Speed Relation', expression: 'v = ν · λ', note: 'Frequency ν × Wavelength λ' },
      { label: 'SONAR Depth', expression: 'd = (v × t) / 2', note: 'Echo travels twice the depth' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why do auditorium walls have perforated acoustic panels and curtains?',
        explanation: 'To absorb sound waves and prevent excessive reverberation that blurs speech clarity.',
      },
    ],
  },
  {
    id: 'sci-13',
    chapterNumber: 13,
    title: 'Carbon: An Important Element',
    unitLabel: 'Chemistry · Part 1',
    studyMinutes: 16,
    overview:
      'Examines carbon’s catenation property, crystalline allotropes (diamond, graphite, fullerene), amorphous forms (coal, charcoal), hydrocarbons, and CO₂/CH₄ chemistry.',
    keyDefinitions: [
      { term: 'Allotropy', definition: 'Existence of an element in multiple physical forms having different crystal structures but identical chemical properties.' },
      { term: 'Catenation', definition: 'Unique ability of carbon atoms to bond covalently with other carbon atoms forming long chains and rings.' },
    ],
    coreConcepts: [
      {
        heading: 'Diamond vs Graphite',
        points: [
          'Diamond: Each C bonded to 4 carbons (tetrahedral), hardest natural substance, electrical insulator.',
          'Graphite: Each C bonded to 3 carbons in hexagonal layers with 1 free electron; soft lubricant and good electrical conductor.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why does graphite conduct electricity whereas diamond does not?',
        explanation: 'Graphite retains one delocalized free valence electron per carbon atom; diamond uses all four valence electrons in covalent bonds.',
      },
    ],
  },
  {
    id: 'sci-14',
    chapterNumber: 14,
    title: 'Substances in Common Use',
    unitLabel: 'Chemistry · Part 1',
    studyMinutes: 15,
    overview:
      'Covers common salt (NaCl), baking soda (NaHCO₃), washing soda (Na₂CO₃·10H₂O), bleaching powder (CaOCl₂), Plaster of Paris, radioactivity, and food colours/dyes.',
    keyDefinitions: [
      { term: 'Baking Soda', definition: 'Sodium bicarbonate (NaHCO₃) used in baking cakes and as an antacid to neutralize excess stomach acidity.' },
      { term: 'Bleaching Powder', definition: 'Calcium oxychloride (CaOCl₂) prepared by passing chlorine gas over dry slaked lime for water disinfection.' },
    ],
    coreConcepts: [
      {
        heading: 'Radioactive Isotopes Uses',
        points: [
          'Cobalt-60: Cancer radiotherapy; Iodine-131: Thyroid goitre treatment; Carbon-14: Archaeological age dating.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why does Plaster of Paris set into a hard mass when mixed with water?',
        explanation: 'CaSO₄·½H₂O rehydrates into solid interlocking crystals of gypsum (CaSO₄·2H₂O).',
      },
    ],
  },
  {
    id: 'sci-15',
    chapterNumber: 15,
    title: 'Life Processes in Living Organisms',
    unitLabel: 'Biology · Part 2',
    studyMinutes: 18,
    overview:
      'Explains plant transport via xylem and phloem, root pressure, transpiration pull, excretion in plants and humans (nephron), and nervous & hormonal coordination.',
    keyDefinitions: [
      { term: 'Transpiration', definition: 'Loss of excess water vapour through leaf stomata, generating suction pull for upward water ascent.' },
      { term: 'Nephron', definition: 'Structural and functional filtration unit of the human kidney.' },
      { term: 'Reflex Action', definition: 'Immediate, involuntary response to a stimulus mediated through the spinal cord without conscious brain delay.' },
    ],
    coreConcepts: [
      {
        heading: 'Human Nervous & Endocrine Control',
        points: [
          'Neurons transmit electrochemical impulses across synapses.',
          'Plant hormones (Auxin, Gibberellin, Cytokinin, Abscisic acid) regulate phototropism, stem elongation, and dormancy.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why is the xylem transport unidirectional whereas phloem translocation is bidirectional?',
        explanation: 'Xylem carries water strictly upward from roots to leaves, while phloem distributes sucrose from leaves to growing buds, roots, and storage organs.',
      },
    ],
  },
  {
    id: 'sci-16',
    chapterNumber: 16,
    title: 'Heredity and Variation',
    unitLabel: 'Biology · Part 2',
    studyMinutes: 17,
    overview:
      'Introduces genes, chromosomes, DNA Watson-Crick double helix, RNA types, Mendel’s monohybrid & dihybrid crosses, and genetic disorders (Down syndrome, Turner, Sickle-cell).',
    keyDefinitions: [
      { term: 'Heredity', definition: 'Transfer of biological characters from parents to offspring via genes.' },
      { term: 'DNA', definition: 'Deoxyribonucleic acid: double-stranded helical macromolecule carrying hereditary information (A=T, G≡C).' },
    ],
    coreConcepts: [
      {
        heading: 'Mendel’s Ratios',
        points: [
          'Monohybrid Cross: Phenotypic ratio 3:1 (Tall:Dwarf), Genotypic ratio 1:2:1 (TT:Tt:tt).',
          'Dihybrid Cross: Phenotypic ratio 9:3:3:1.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why are disorders like Down syndrome caused by chromosomal abnormalities?',
        explanation: 'Down syndrome (46+1 = 47 chromosomes) results from trisomy of the 21st chromosome during gamete formation.',
      },
    ],
  },
  {
    id: 'sci-17',
    chapterNumber: 17,
    title: 'Introduction to Biotechnology',
    unitLabel: 'Biology · Part 2',
    studyMinutes: 15,
    overview:
      'Explores animal tissues, plant meristematic and permanent tissues, tissue culture (micropropagation), agritourism, apiculture, sericulture, and dairy farming.',
    keyDefinitions: [
      { term: 'Tissue Culture', definition: 'Ex-vivo growth of cells or tissues in an aseptic nutrient medium to produce disease-free clones.' },
      { term: 'Totipotency', definition: 'Inherent ability of a living plant cell to regenerate into a complete new plant.' },
    ],
    coreConcepts: [
      {
        heading: 'Plant Tissue Types',
        points: [
          'Meristematic Tissue (Apical, Intercalary, Lateral): Actively dividing growth cells.',
          'Permanent Tissue: Simple (Parenchyma, Collenchyma, Sclerenchyma) and Complex (Xylem, Phloem).',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why are tissue-cultured banana plantlets preferred by Maharashtra farmers?',
        explanation: 'They are genetically uniform, pest-free, mature faster, and yield uniform harvest batches.',
      },
    ],
  },
  {
    id: 'sci-18',
    chapterNumber: 18,
    title: 'Observing Space: Telescopes',
    unitLabel: 'Astronomy · Part 1',
    studyMinutes: 14,
    overview:
      'Covers the electromagnetic spectrum, refracting & reflecting optical telescopes (Newtonian, Cassegrain), radio telescopes (GMRT Narayangaon), and space observatories (Hubble, Chandra, Astrosat).',
    keyDefinitions: [
      { term: 'Refracting Telescope', definition: 'Uses convex objective and eyepiece lenses to focus visible light from celestial bodies.' },
      { term: 'GMRT', definition: 'Giant Metrewave Radio Telescope near Pune (Narayangaon), comprising 30 parabolic dishes studying radio waves from space.' },
    ],
    coreConcepts: [
      {
        heading: 'Why Space Telescopes Are Needed',
        points: [
          'Earth’s atmosphere absorbs X-rays, UV rays, and blurs visible light due to turbulence and city lights.',
          'ISRO launched India’s first multi-wavelength space observatory, Astrosat, in 2015.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Why are large astronomical telescopes reflecting (mirror-based) rather than refracting (lens-based)?',
        explanation: 'Large mirrors are lighter, easier to support from behind, and free from chromatic aberration.',
      },
    ],
  },
];

export const ALGEBRA_CHAPTERS: ChapterNote[] = [
  {
    id: 'alg-1',
    chapterNumber: 1,
    title: 'Sets',
    unitLabel: 'Algebra · Chapter 1',
    studyMinutes: 18,
    overview:
      'Introduces well-defined sets, Roster and Rule representation, types of sets, Venn diagrams, subsets, union, intersection, and word problem cardinal identities.',
    keyDefinitions: [
      { term: 'Set', definition: 'A well-defined collection of distinct objects denoted by capital letters (A, B, C) with elements inside curly braces { }.' },
      { term: 'Subset (A ⊆ B)', definition: 'Set A is a subset of B if every element of A is also an element of B.' },
      { term: 'Disjoint Sets', definition: 'Two sets having no common elements: A ∩ B = ∅.' },
    ],
    coreConcepts: [
      {
        heading: 'Methods of Writing Sets',
        points: [
          'Listing (Roster) Method: List every element separated by commas, e.g., A = {2, 4, 6, 8}.',
          'Rule (Set-Builder) Method: Describe element property, e.g., A = {x | x = 2n, n ∈ N, n ≤ 4}.',
        ],
      },
      {
        heading: 'Types of Sets',
        points: [
          'Singleton Set (1 element), Empty/Null Set ∅ or { } (0 elements), Finite Set, Infinite Set, Equal Sets.',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Cardinal Union Formula', expression: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', note: 'Core board exam formula' },
      { label: 'Complement of A', expression: "n(A') = n(U) − n(A)", note: 'Elements in U not in A' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Difference between 0, {0}, and ∅',
        explanation: '∅ = { } has 0 elements (empty set); {0} has 1 element (0) so it is a singleton set!',
      },
    ],
    relatedVideoId: 'vid-alg-1',
  },
  {
    id: 'alg-2',
    chapterNumber: 2,
    title: 'Real Numbers',
    unitLabel: 'Algebra · Chapter 2',
    studyMinutes: 20,
    overview:
      'Covers properties of rational and irrational numbers, terminating vs non-terminating recurring decimals, surds, rationalization of denominators, and absolute value equations.',
    keyDefinitions: [
      { term: 'Irrational Number', definition: 'A number whose decimal expansion is non-terminating and non-recurring (e.g., √2, √3, π).' },
      { term: 'Surd', definition: 'An irrational root of a positive rational number: ⁿ√a where a > 0 is rational, n > 1 is an integer, and ⁿ√a is irrational.' },
      { term: 'Absolute Value |x|', definition: '|x| = x if x ≥ 0, and |x| = −x if x < 0 (always non-negative).' },
    ],
    coreConcepts: [
      {
        heading: 'Terminating Decimal Test',
        points: [
          'A fraction p/q in lowest form has a terminating decimal iff prime factors of denominator q are ONLY 2 and/or 5.',
        ],
      },
      {
        heading: 'Conjugate Pairs for Rationalization',
        points: [
          'Conjugate of (√a + √b) is (√a − √b) because (√a + √b)(√a − √b) = a − b (rational!).',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Surd Multiplication', expression: 'ⁿ√a × ⁿ√b = ⁿ√(ab)', note: 'Requires equal order n' },
      { label: 'Absolute Equation', expression: '|x| = k ⇒ x = k or x = −k', note: 'For k > 0' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Converting 0.777... (0.7̄) to p/q form',
        explanation: 'Let x = 0.777..., then 10x = 7.777... Subtracting gives 9x = 7 ⇒ x = 7/9.',
      },
    ],
    relatedVideoId: 'vid-alg-playlist',
  },
  {
    id: 'alg-3',
    chapterNumber: 3,
    title: 'Polynomials',
    unitLabel: 'Algebra · Chapter 3',
    studyMinutes: 20,
    overview:
      'Explains polynomial degree, standard/index/coefficient forms, synthetic & linear division, Remainder Theorem, Factor Theorem, and quadratic/cubic factorization.',
    keyDefinitions: [
      { term: 'Polynomial', definition: 'An algebraic expression where powers of every variable are whole numbers (0, 1, 2, ...).' },
      { term: 'Degree of Polynomial', definition: 'Highest power of the variable in a non-zero polynomial (degree of non-zero constant is 0).' },
    ],
    coreConcepts: [
      {
        heading: 'Index vs Coefficient Form',
        points: [
          'Write missing variable powers with 0 coefficient first: x³ − 5 = x³ + 0x² + 0x − 5.',
          'Coefficient form is simply (1, 0, 0, −5).',
        ],
      },
      {
        heading: 'Remainder & Factor Theorems',
        points: [
          'When p(x) is divided by (x − a), Remainder = p(a).',
          'If p(a) = 0, then (x − a) is an exact factor of p(x).',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Division Identity', expression: 'Dividend = Divisor × Quotient + Remainder', note: 'deg(R) < deg(Divisor)' },
      { label: 'Cubic Expansion', expression: 'a³ + b³ = (a + b)(a² − ab + b²)', note: 'Used in factorization' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Synthetic Division Sign Trap',
        explanation: 'When dividing by (x + 4), use −4 outside the synthetic division bracket; for (x − 4), use +4.',
      },
    ],
  },
  {
    id: 'alg-4',
    chapterNumber: 4,
    title: 'Ratio and Proportion',
    unitLabel: 'Algebra · Chapter 4',
    studyMinutes: 18,
    overview:
      'Covers comparison of ratios, properties of equal ratios (Invertendo, Alternendo, Componendo, Dividendo, Componendo-Dividendo), k-method, and continued proportion.',
    keyDefinitions: [
      { term: 'Continued Proportion', definition: 'a, b, c are in continued proportion if a/b = b/c, i.e., b² = a·c (b is geometric mean).' },
      { term: 'Theorem on Equal Ratios', definition: 'If a/b = c/d = k, then (a + c)/(b + d) = k and (pa + qc)/(pb + qd) = k.' },
    ],
    coreConcepts: [
      {
        heading: 'Five Key Operations on a/b = c/d',
        points: [
          'Invertendo: b/a = d/c | Alternendo: a/c = b/d',
          'Componendo: (a+b)/b = (c+d)/d | Dividendo: (a−b)/b = (c−d)/d',
          'Componendo-Dividendo: (a+b)/(a−b) = (c+d)/(c−d)',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Geometric Mean', expression: 'b = √(a · c)', note: 'When a, b, c in continued proportion' },
      { label: 'k-Method', expression: 'a = bk, c = dk', note: 'Simplifies complex ratio proofs' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Solving equations with square roots in numerator/denominator',
        explanation: 'Apply Componendo-Dividendo immediately whenever you see matching (A + B)/(A − B) structure.',
      },
    ],
  },
  {
    id: 'alg-5',
    chapterNumber: 5,
    title: 'Linear Equations in Two Variables',
    unitLabel: 'Algebra · Chapter 5',
    studyMinutes: 18,
    overview:
      'Focuses on simultaneous linear equations ax + by = c, solving via elimination by equating coefficients and substitution, and translating age/digit/fraction word problems.',
    keyDefinitions: [
      { term: 'Simultaneous Linear Equations', definition: 'Two linear equations in two variables considered together to find a unique ordered pair (x, y) satisfying both.' },
    ],
    coreConcepts: [
      {
        heading: 'Special Symmetry Pattern (ax + by = p, bx + ay = q)',
        points: [
          'When coefficients of x and y are interchanged, first ADD the two equations and divide, then SUBTRACT the two equations and divide.',
          'This reduces large coefficients like 99x + 101y = 499 into simple x + y and x − y equations in two steps!',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Standard Form', expression: 'ax + by + c = 0', note: 'a, b not both zero' },
      { label: 'Two-Digit Number', expression: '10x + y', note: 'x = tens, y = units digit' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Always state units and final sentence in word problems',
        explanation: 'Write "(x, y) = (3, 6) is the solution" and conclude with the real-world sentence (e.g., "Age of mother is 36 years").',
      },
    ],
  },
  {
    id: 'alg-6',
    chapterNumber: 6,
    title: 'Financial Planning',
    unitLabel: 'Algebra · Chapter 6',
    studyMinutes: 15,
    overview:
      'Teaches personal savings, provident fund & insurance investments, compound growth mindset, and computing taxable income and Income Tax under Indian tax slabs.',
    keyDefinitions: [
      { term: 'Taxable Income', definition: 'Gross Annual Income minus eligible Section 80C / 80D / 80G deductions and standard deduction.' },
      { term: 'Health & Education Cess', definition: 'Additional surcharge (2% Primary + 1% Higher Education / 4% Health & Education Cess per textbook table) calculated on income tax.' },
    ],
    coreConcepts: [
      {
        heading: 'Steps to Compute Income Tax',
        points: [
          'Step 1: Compute Gross Annual Income = (Monthly Salary × 12) + Bonus/Interest.',
          'Step 2: Subtract allowable deductions (PF, LIC, PPF, NSC up to ₹1,50,000 under 80C).',
          'Step 3: Apply progressive slab rates to Taxable Income, then add Education Cess on the tax amount.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Never charge Education Cess on Total Income!',
        explanation: 'Cess is ALWAYS a percentage of the calculated Income Tax, never of the entire salary.',
      },
    ],
  },
  {
    id: 'alg-7',
    chapterNumber: 7,
    title: 'Statistics',
    unitLabel: 'Algebra · Chapter 7',
    studyMinutes: 17,
    overview:
      'Covers primary vs secondary data, grouped frequency tables (inclusive & exclusive classes), sub-divided and percentage bar diagrams, and Mean, Median, Mode for ungrouped data.',
    keyDefinitions: [
      { term: 'Mean (x̄)', definition: 'Sum of all observations divided by total number of observations: x̄ = Σxᵢ / N.' },
      { term: 'Median', definition: 'Middle-most observation when data is arranged in ascending or descending order.' },
      { term: 'Mode', definition: 'Observation that occurs with the highest frequency in the dataset.' },
    ],
    coreConcepts: [
      {
        heading: 'Inclusive vs Exclusive Classes',
        points: [
          'In inclusive classes (1–10, 11–20), upper limit belongs to the class; make them continuous by subtracting 0.5 from lower and adding 0.5 to upper limits.',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Class Mark', expression: 'Class Mark = (Lower Limit + Upper Limit) / 2', note: 'Midpoint of class' },
      { label: 'Median (Odd N)', expression: '((N + 1) / 2)ᵗʰ observation', note: 'After sorting' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Sort before finding Median!',
        explanation: 'Forgetting to arrange scores in ascending order before picking the middle value is the #1 mistake in Statistics.',
      },
    ],
  },
];

export const GEOMETRY_CHAPTERS: ChapterNote[] = [
  {
    id: 'geo-1',
    chapterNumber: 1,
    title: 'Basic Concepts in Geometry',
    unitLabel: 'Geometry · Chapter 1',
    studyMinutes: 16,
    overview:
      'Establishes point, line, plane, distance between coordinates on a number line, betweenness (P-Q-R), segments, congruence, and conditional "If–then" proofs.',
    keyDefinitions: [
      { term: 'Distance d(A, B)', definition: 'Greater coordinate minus smaller coordinate: d(A, B) = |x₁ − x₂| (always ≥ 0).' },
      { term: 'Betweenness (P–Q–R)', definition: 'Point Q is between P and R iff d(P, Q) + d(Q, R) = d(P, R).' },
    ],
    coreConcepts: [
      {
        heading: 'Conditional Statements & Converse',
        points: [
          'If–then statement: Antecedent ("If" part = Given) → Consequent ("then" part = To Prove).',
          'Converse swaps antecedent and consequent; a true statement does not guarantee a true converse.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Euclid’s Postulates',
        explanation: 'Every theorem proof uses axioms/postulates; remember a unique line passes through any two distinct points.',
      },
    ],
    relatedVideoId: 'vid-geo-1',
  },
  {
    id: 'geo-2',
    chapterNumber: 2,
    title: 'Parallel Lines',
    unitLabel: 'Geometry · Chapter 2',
    studyMinutes: 19,
    overview:
      'Proves Interior, Corresponding, and Alternate angle theorems when a transversal cuts parallel lines, plus their converses (Parallel Line Tests).',
    keyDefinitions: [
      { term: 'Parallel Lines', definition: 'Coplanar lines that do not intersect each other anywhere.' },
      { term: 'Transversal', definition: 'A line intersecting two or more given lines at distinct points, forming 8 angles.' },
    ],
    coreConcepts: [
      {
        heading: 'Angle Pairs Formed by Parallel Lines',
        points: [
          'Interior Angles (on same side): Supplementary (sum = 180°).',
          'Corresponding Angles (F-shape): Congruent (equal measure).',
          'Alternate Interior / Exterior Angles (Z-shape): Congruent.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Distinguish Property vs Test',
        explanation: 'When lines are GIVEN parallel → use Theorem/Property. When asked to PROVE lines parallel → use Interior/Alternate/Corresponding Angle Test.',
      },
    ],
    relatedVideoId: 'vid-geo-2',
  },
  {
    id: 'geo-3',
    chapterNumber: 3,
    title: 'Triangles',
    unitLabel: 'Geometry · Chapter 3',
    studyMinutes: 22,
    overview:
      'Covers Remote Interior Angle Theorem, 5 congruence tests (SAS, SSS, ASA, AAS, Hypotenuse-Side), Isosceles Triangle Theorem, 30°-60°-90° & 45°-45°-90° theorems, medians, and similarity.',
    keyDefinitions: [
      { term: 'Remote Interior Angle Theorem', definition: 'Measure of an exterior angle of a triangle equals the sum of its two remote interior angles.' },
      { term: 'Median to Hypotenuse', definition: 'In a right-angled triangle, length of the median drawn to the hypotenuse is half the length of the hypotenuse.' },
    ],
    coreConcepts: [
      {
        heading: '30°-60°-90° & 45°-45°-90° Triangle Theorems',
        points: [
          'In 30°-60°-90° triangle: side opposite 30° = ½ × Hypotenuse; side opposite 60° = (√3/2) × Hypotenuse.',
          'In 45°-45°-90° triangle: each perpendicular side = (1/√2) × Hypotenuse.',
        ],
      },
      {
        heading: 'Triangle Inequalities',
        points: [
          'Sum of any two sides of a triangle is strictly greater than the third side.',
          'Side opposite a greater angle is longer than the side opposite a smaller angle.',
        ],
      },
    ],
    formulasOrRules: [
      { label: '30°-60°-90° Sides', expression: '1 : √3 : 2', note: 'Opposite 30°, 60°, 90°' },
      { label: 'Centroid Ratio', expression: '2 : 1', note: 'Divides median from vertex' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Always write vertex correspondence correctly!',
        explanation: 'In △ABC ≅ △PQR, vertex order matters: AB = PQ, BC = QR, ∠A = ∠P.',
      },
    ],
  },
  {
    id: 'geo-4',
    chapterNumber: 4,
    title: 'Constructions of Triangles',
    unitLabel: 'Geometry · Chapter 4',
    studyMinutes: 16,
    overview:
      'Step-by-step ruler-and-compass constructions for three special triangle cases: base + base angle + sum of sides, base + base angle + difference of sides, and perimeter + two base angles.',
    keyDefinitions: [
      { term: 'Perpendicular Bisector Property', definition: 'Every point on the perpendicular bisector of a segment is equidistant from its endpoints.' },
    ],
    coreConcepts: [
      {
        heading: 'Three Core Construction Types',
        points: [
          'Case 1 (AB + AC given): Draw base BC, ray at ∠B with length (AB+AC) to D, join DC, draw perpendicular bisector of DC to locate A.',
          'Case 2 (AB − AC given): Cut difference above if AB > AC, or below ray B if AB < AC, then draw perpendicular bisector.',
          'Case 3 (Perimeter + ∠B, ∠C): Draw segment PQ = perimeter, construct ½∠B at P and ½∠C at Q to find apex A, then bisect AP and AQ.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Always draw an Analytical (Rough) Figure first',
        explanation: 'Rough figure with given measurements clearly marked carries 1 full mark in board construction questions.',
      },
    ],
  },
  {
    id: 'geo-5',
    chapterNumber: 5,
    title: 'Quadrilaterals',
    unitLabel: 'Geometry · Chapter 5',
    studyMinutes: 20,
    overview:
      'Proves properties and tests of Parallelograms, Rectangles, Rhombuses, Squares, Trapeziums, and the Midpoint Theorem of triangles.',
    keyDefinitions: [
      { term: 'Parallelogram', definition: 'Quadrilateral whose opposite sides are parallel and congruent, opposite angles congruent, and diagonals bisect each other.' },
      { term: 'Midpoint Theorem', definition: 'Segment joining midpoints of any two sides of a triangle is parallel to the third side and half of its length.' },
    ],
    coreConcepts: [
      {
        heading: 'Diagonal Properties Summary',
        points: [
          'Parallelogram: Diagonals bisect each other.',
          'Rectangle: Diagonals are congruent and bisect each other.',
          'Rhombus: Diagonals are perpendicular bisectors of each other.',
          'Square: Diagonals are congruent AND perpendicular bisectors of each other.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Every square is a rectangle and a rhombus, but the converse is false.',
        explanation: 'Keep the hierarchy clear for True/False and 2-mark proof steps.',
      },
    ],
  },
  {
    id: 'geo-6',
    chapterNumber: 6,
    title: 'Circle',
    unitLabel: 'Geometry · Chapter 6',
    studyMinutes: 18,
    overview:
      'Establishes chord theorems (perpendicular from centre bisects chord, congruent chords are equidistant from centre) and constructions of Incircle and Circumcircle.',
    keyDefinitions: [
      { term: 'Circumcircle', definition: 'Circle passing through all three vertices of a triangle; centre is intersection of perpendicular bisectors of sides.' },
      { term: 'Incircle', definition: 'Circle touching all three sides internally; centre is intersection of angle bisectors of the triangle.' },
    ],
    coreConcepts: [
      {
        heading: 'Chord Theorems',
        points: [
          'Perpendicular drawn from centre of a circle to a chord bisects the chord.',
          'Segment joining centre to midpoint of a chord is perpendicular to the chord.',
          'Congruent chords of a circle are equidistant from the centre.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Incircle Construction Check',
        explanation: 'Before drawing the incircle, ALWAYS construct the perpendicular from incentre I to one side to measure the exact inradius.',
      },
    ],
  },
  {
    id: 'geo-7',
    chapterNumber: 7,
    title: 'Co-ordinate Geometry',
    unitLabel: 'Geometry · Chapter 7',
    studyMinutes: 14,
    overview:
      'Explains Cartesian axes, four quadrants with sign conventions, plotting points, and equations of lines parallel to the X-axis and Y-axis.',
    keyDefinitions: [
      { term: 'Origin (0, 0)', definition: 'Point of intersection of horizontal X-axis and vertical Y-axis.' },
      { term: 'Coordinates (x, y)', definition: 'x is abscissa (distance from Y-axis) and y is ordinate (distance from X-axis).' },
    ],
    coreConcepts: [
      {
        heading: 'Quadrant Signs & Axis Equations',
        points: [
          'Q-I: (+, +) | Q-II: (−, +) | Q-III: (−, −) | Q-IV: (+, −)',
          'Equation of X-axis is y = 0; line parallel to X-axis is y = b.',
          'Equation of Y-axis is x = 0; line parallel to Y-axis is x = a.',
        ],
      },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Points on Axes',
        explanation: 'A point like (0, −5) lies on the Y-axis (not in any quadrant), because its x-coordinate is 0.',
      },
    ],
  },
  {
    id: 'geo-8',
    chapterNumber: 8,
    title: 'Trigonometry',
    unitLabel: 'Geometry · Chapter 8',
    studyMinutes: 18,
    overview:
      'Introduces right-triangle trigonometric ratios (sin, cos, tan), standard angle values (0°, 30°, 45°, 60°, 90°), complementary angle relations, and the fundamental identity.',
    keyDefinitions: [
      { term: 'sin θ', definition: 'Opposite side / Hypotenuse' },
      { term: 'cos θ', definition: 'Adjacent side / Hypotenuse' },
      { term: 'tan θ', definition: 'Opposite side / Adjacent side = sin θ / cos θ' },
    ],
    coreConcepts: [
      {
        heading: 'Standard Angles Table (0° to 90°)',
        points: [
          'sin: 0, 1/2, 1/√2, √3/2, 1',
          'cos: 1, √3/2, 1/√2, 1/2, 0',
          'tan: 0, 1/√3, 1, √3, Not Defined',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Fundamental Identity', expression: 'sin²θ + cos²θ = 1', note: 'Derives cos from sin' },
      { label: 'Complementary Ratios', expression: 'sin(90° − θ) = cos θ', note: 'And cos(90° − θ) = sin θ' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Identify Opposite & Adjacent relative to the angle θ!',
        explanation: 'Opposite and adjacent sides swap depending on which acute angle (θ) you select in the right triangle.',
      },
    ],
  },
  {
    id: 'geo-9',
    chapterNumber: 9,
    title: 'Surface Area and Volume',
    unitLabel: 'Geometry · Chapter 9',
    studyMinutes: 17,
    overview:
      'Consolidates cuboid/cube/cylinder formulas and introduces slant height, curved surface area, total surface area, and volume of Right Circular Cone, Sphere, and Hemisphere.',
    keyDefinitions: [
      { term: 'Slant Height of Cone (l)', definition: 'l = √(r² + h²), where r is base radius and h is perpendicular height.' },
    ],
    coreConcepts: [
      {
        heading: 'Cone, Sphere & Hemisphere',
        points: [
          'Volume of a cone is exactly 1/3 the volume of a cylinder with identical radius and height.',
        ],
      },
    ],
    formulasOrRules: [
      { label: 'Cone CSA / TSA / Vol', expression: 'CSA = πrl | TSA = πr(l + r) | V = ⅓πr²h', note: 'l² = r² + h²' },
      { label: 'Sphere Surface & Vol', expression: 'SA = 4πr² | V = (4/3)πr³', note: 'Single curved surface' },
      { label: 'Hemisphere TSA & Vol', expression: 'CSA = 2πr² | TSA = 3πr² | V = (2/3)πr³', note: 'Includes flat circular base' },
    ],
    giveReasonsOrTips: [
      {
        prompt: 'Exam Tip: Hollow vs Solid Hemisphere',
        explanation: 'A solid hemisphere has Total Surface Area = 3πr² (curved 2πr² + flat circle πr²).',
      },
    ],
  },
];
