import {
  AIVideoLesson,
  AIVideoScene,
  ChapterNote,
  SubjectId,
  Textbook,
} from '../types/curriculum';
import { TEXTBOOKS } from './textbooks';

export interface PregeneratedLessonEntry {
  chapterId: string;
  subjectId: SubjectId;
  chapterNumber: number;
  topicLabel: string;
  lesson: AIVideoLesson;
}

const HANDCRAFTED_LESSON_ENTRIES: PregeneratedLessonEntry[] = [
  // SCIENCE & TECHNOLOGY
  {
    chapterId: 'sci-1',
    subjectId: 'science',
    chapterNumber: 1,
    topicLabel: 'Ch 1: Laws of Motion & Kinematic Equations',
    lesson: {
      lessonTitle: 'Laws of Motion & Equations of Motion',
      summaryCaption: 'Distance vs displacement, velocity-time graphs, Newton’s laws, and momentum.',
      subjectTitle: 'Science & Technology',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Distance, Displacement & Acceleration',
          visualType: 'concept-flow',
          diagramNodes: [
            'Distance: Total path length (Scalar)',
            'Displacement: Shortest straight vector',
            'Velocity = Displacement / Time (m/s)',
            'Acceleration a = (v - u) / t (m/s²)',
          ],
          highlightFormula: 'Displacement ≤ Distance always',
          bulletPoints: [
            'If an object returns to its starting point, net displacement is zero.',
            'Positive acceleration speeds up motion; negative acceleration (retardation) slows it down.',
          ],
          narration:
            'Distance measures the complete path covered by a moving body, while displacement measures only the shortest straight-line separation from start to finish with direction. When velocity changes over time, the rate of change is called acceleration.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Newton’s Three Equations of Motion',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Initial velocity (u) at t = 0',
            'Final velocity (v) after time t',
            'Uniform acceleration (a) = slope of v-t graph',
            'Displacement (s) = area under v-t graph',
          ],
          highlightFormula: 'v = u + at  |  s = ut + ½at²  |  v² = u² + 2as',
          bulletPoints: [
            'The first equation gives velocity after time t directly from slope.',
            'The second and third equations relate distance covered under uniform acceleration.',
          ],
          narration:
            'Using a velocity-time graph for uniformly accelerated motion, the slope gives the first equation, v equals u plus a t. Computing the trapezium area under the graph yields s equals u t plus half a t squared, and eliminating time gives v squared equals u squared plus 2 a s.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Newton’s Laws & Momentum Conservation',
          visualType: 'comparison',
          diagramNodes: [
            '1st Law: Inertia resists state change',
            '2nd Law: Force F = m × a (Newtons)',
            '3rd Law: Equal & opposite action-reaction',
            'Total momentum: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂',
          ],
          highlightFormula: 'F = ma  |  1 N = 1 kg·m/s²',
          bulletPoints: [
            'Action and reaction forces act on two different bodies, so they never cancel.',
            'Gun recoil and rocket propulsion demonstrate conservation of momentum.',
          ],
          narration:
            'Newton’s first law defines inertia, the second connects force to rate of change of momentum as F equals m a, and the third explains action-reaction pairs. When no external force acts on colliding objects, their total momentum stays conserved.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Board Exam Numerical Strategy',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Step 1: List given u, v, a, t, s in SI units',
            'Step 2: Set u = 0 if body starts from rest',
            'Step 3: Pick formula matching unknown term',
            'Step 4: Box final answer with proper unit',
          ],
          highlightFormula: 'Starts from rest ⇒ u = 0 | Stops ⇒ v = 0',
          bulletPoints: [
            'Convert km/h to m/s by multiplying by 5/18 before substituting.',
            'Always mention direction when reporting velocity or displacement.',
          ],
          narration:
            'In Class 9 Science numericals, always convert speeds from kilometers per hour into meters per second first. Identify whether the object starts from rest or comes to rest, select the matching kinematic equation, and write the SI unit clearly.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'sci-2',
    subjectId: 'science',
    chapterNumber: 2,
    topicLabel: 'Ch 2: Work, Energy & Conservation Law',
    lesson: {
      lessonTitle: 'Work, Energy, Power & Free-Fall Conservation',
      summaryCaption: 'Positive, negative and zero work, KE & PE, and total energy conservation.',
      subjectTitle: 'Science & Technology',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Scientific Definition of Work',
          visualType: 'concept-flow',
          diagramNodes: [
            'Force F applied on object',
            'Displacement s occurs along angle θ',
            'Work done W = F · s · cos θ',
            'SI Unit: 1 Joule = 1 N × 1 m',
          ],
          highlightFormula: 'W = F · s · cos θ  (1 J = 10⁷ erg)',
          bulletPoints: [
            'Positive work: Force and displacement act in the same direction (θ = 0°).',
            'Zero work: Force is perpendicular to displacement (θ = 90°), as in circular motion.',
          ],
          narration:
            'In physics, work is done only when an applied force causes displacement. Work equals force times displacement times cosine of the angle between them. Carrying a load horizontally does zero gravitational work because gravity acts perpendicular to motion.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Kinetic Energy & Potential Energy',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Kinetic Energy: Energy due to motion',
            'Potential Energy: Energy due to height/state',
            'Work done accelerating mass = ½mv²',
            'Work lifting mass to height h = mgh',
          ],
          highlightFormula: 'KE = ½mv²   |   PE = mgh',
          bulletPoints: [
            'Doubling speed quadruples Kinetic Energy because velocity is squared.',
            'Water stored in a dam possesses Potential Energy before turning turbines.',
          ],
          narration:
            'Moving bodies carry kinetic energy equal to half m v squared, derived directly from the third equation of motion. Objects raised to a height h store gravitational potential energy equal to m g h.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Conservation of Energy in Free Fall',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Top (Point A): KE = 0, PE = mgh',
            'Midway (Point B): KE + PE = mgh',
            'Ground (Point C): KE = mgh, PE = 0',
            'Total Energy remains mgh everywhere',
          ],
          highlightFormula: 'Total Energy = KE + PE = mgh (Constant)',
          bulletPoints: [
            'Energy can neither be created nor destroyed; it only transforms from one form to another.',
            'As a stone falls freely, lost potential energy converts smoothly into kinetic energy.',
          ],
          narration:
            'During free fall from height h, potential energy is maximum at the top while kinetic energy is zero. Halfway down, both energies add up to m g h. Right before hitting the ground, all potential energy becomes kinetic energy, proving total energy stays constant.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Power & Commercial Electricity Unit',
          visualType: 'comparison',
          diagramNodes: [
            'Power P = Work / Time (Watt)',
            '1 Horsepower (HP) = 746 Watts',
            '1 Kilowatt-hour = 1 kW × 3600 s',
            '1 kWh (1 commercial unit) = 3.6 × 10⁶ J',
          ],
          highlightFormula: '1 kWh = 3.6 × 10⁶ Joules',
          bulletPoints: [
            'Power measures how fast work is performed, not the total work alone.',
            'Electricity meters record household consumption in kilowatt-hours.',
          ],
          narration:
            'Power is the rate of doing work, measured in Watts or Joules per second. For electricity bills, energy is measured in kilowatt-hours, where one kilowatt-hour equals three point six million Joules.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'sci-3',
    subjectId: 'science',
    chapterNumber: 3,
    topicLabel: 'Ch 3: Current Electricity & Ohm’s Law',
    lesson: {
      lessonTitle: 'Current Electricity, Ohm’s Law & Resistor Circuits',
      summaryCaption: 'Potential difference, Ohm’s law, resistivity, and series vs parallel combinations.',
      subjectTitle: 'Science & Technology',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Potential Difference & Electric Current',
          visualType: 'concept-flow',
          diagramNodes: [
            'Electric Charge Q (Coulomb)',
            'Potential Difference V = W / Q (Volt)',
            'Electric Current I = Q / t (Ampere)',
            '1 Ampere = 1 Coulomb / 1 Second',
          ],
          highlightFormula: 'I = Q / t   |   V = W / Q',
          bulletPoints: [
            'Conventional current flows from higher (positive) to lower (negative) potential.',
            'Ammeter connects in series; Voltmeter connects in parallel across a component.',
          ],
          narration:
            'Electric current is the rate of charge flow through a conductor, measured in Amperes. Electrons move only when a potential difference exists between two ends, measured in Volts using a parallel-connected voltmeter.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Ohm’s Law & Resistance',
          visualType: 'formula-derivation',
          diagramNodes: [
            'At constant temperature, I ∝ V',
            'Ratio V / I stays constant = R',
            'Unit of Resistance: 1 Ohm (Ω) = 1 V / 1 A',
            'Resistivity ρ depends only on material',
          ],
          highlightFormula: 'V = I × R   |   R = ρ · (L / A)',
          bulletPoints: [
            'Longer wires increase resistance; thicker cross-sections decrease resistance.',
            'Graph of V versus I for an ohmic conductor is a straight line through the origin.',
          ],
          narration:
            'According to Ohm’s law, current through a conductor is directly proportional to the potential difference across it at constant temperature, giving V equals I times R. Resistance increases with length and decreases with cross-sectional area.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Series vs Parallel Resistors',
          visualType: 'comparison',
          diagramNodes: [
            'Series: Same current I flows through all',
            'Series: Rs = R₁ + R₂ + R₃ (increases R)',
            'Parallel: Same voltage V across all',
            'Parallel: 1/Rp = 1/R₁ + 1/R₂ + 1/R₃',
          ],
          highlightFormula: 'Rs = R₁ + R₂ + R₃  |  1/Rp = 1/R₁ + 1/R₂ + 1/R₃',
          bulletPoints: [
            'Effective resistance in series is greater than the largest individual resistor.',
            'Domestic appliances are wired in parallel so each gets full 220V and an independent switch.',
          ],
          narration:
            'In series circuits, the same current passes through every resistor and total resistance equals their sum. In parallel circuits, potential difference stays equal across every branch and total resistance drops below the smallest resistor.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Electrical Safety & Fuse Wire',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Live Wire (220V), Neutral Wire (0V), Earth Wire',
            'Short circuit: Live touches Neutral directly',
            'High current melts low-melting-point fuse',
            'Circuit breaks instantly to prevent fire',
          ],
          highlightFormula: 'Fuse is always connected in SERIES on the Live wire',
          bulletPoints: [
            'Earthing safely routes leakage current from metallic bodies straight to ground.',
            'Never replace a blown fuse with thick copper wire.',
          ],
          narration:
            'To protect homes during overloading or short circuits, a fuse wire made of low-melting alloy is connected in series with the live wire. When current exceeds the safe limit, the fuse melts and breaks the circuit.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'sci-5',
    subjectId: 'science',
    chapterNumber: 5,
    topicLabel: 'Ch 5: Acids, Bases, Salts & pH Scale',
    lesson: {
      lessonTitle: 'Acids, Bases, Neutralization & the pH Scale',
      summaryCaption: 'Arrhenius theory, pH values 0–14, indicators, and ionic neutralization.',
      subjectTitle: 'Science & Technology',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Arrhenius Theory of Acids & Bases',
          visualType: 'concept-flow',
          diagramNodes: [
            'Acid in water → releases H⁺ ions (e.g. HCl)',
            'Base in water → releases OH⁻ ions (e.g. NaOH)',
            'Blue litmus turns Red in Acids',
            'Red litmus turns Blue in Bases',
          ],
          highlightFormula: 'HCl(aq) → H⁺ + Cl⁻  |  NaOH(aq) → Na⁺ + OH⁻',
          bulletPoints: [
            'Water-soluble bases like NaOH and KOH are called alkalis.',
            'Strong acids dissociate almost completely in water; weak acids like acetic acid dissociate partially.',
          ],
          narration:
            'By Arrhenius theory, acids dissociate in water to produce hydrogen ions, while bases produce hydroxide ions. Acids turn blue litmus red, whereas bases turn red litmus blue.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Understanding the pH Scale (0 to 14)',
          visualType: 'comparison',
          diagramNodes: [
            'pH < 7 : Acidic (0–3 Strong, 4–6 Weak)',
            'pH = 7 : Neutral (Pure distilled water)',
            'pH > 7 : Basic (8–10 Weak, 11–14 Strong)',
            'Universal indicator gives rainbow colour match',
          ],
          highlightFormula: 'pH = 7 Neutral | Lower pH = Stronger Acid',
          bulletPoints: [
            'Higher H⁺ ion concentration lowers the pH value.',
            'Human blood is slightly alkaline around pH 7.35 to 7.45.',
          ],
          narration:
            'The pH scale measures hydrogen ion strength from 0 to 14. Solutions below 7 are acidic, exact 7 is neutral like pure water, and values above 7 are basic.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Neutralization Reaction',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Acid (H⁺) + Base (OH⁻)',
            'Cation from base + Anion from acid → Salt',
            'H⁺ + OH⁻ → Water (H₂O)',
            'Heat is released (Exothermic)',
          ],
          highlightFormula: 'HCl + NaOH → NaCl + H₂O',
          bulletPoints: [
            'Antacids containing mild bases like Mg(OH)₂ neutralize excess stomach HCl.',
            'Farmers add slaked lime to neutralize overly acidic soil.',
          ],
          narration:
            'When an acid reacts with a base, hydrogen and hydroxide ions combine to form water while the remaining ions form a salt. This is called neutralization and helps treat acidity and balance soil pH.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Water of Crystallisation & Salts',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Blue Vitriol: CuSO₄·5H₂O (Blue crystals)',
            'Heating drives out water → White CuSO₄',
            'Adding water restores blue colour',
            'Baking Soda (NaHCO₃) & Washing Soda',
          ],
          highlightFormula: 'CuSO₄·5H₂O —(Heat)→ CuSO₄ + 5H₂O',
          bulletPoints: [
            'Fixed water molecules inside a crystal lattice are called water of crystallisation.',
            'Ionic salt solutions conduct electricity because ions are free to move.',
          ],
          narration:
            'Many crystalline salts lock fixed water molecules inside their structure, giving colours like blue copper sulphate pentahydrate. Heating removes these water molecules and turns the crystals white.',
          audioDataUrl: null,
        },
      ],
    },
  },

  // MATHEMATICS I (ALGEBRA)
  {
    chapterId: 'alg-1',
    subjectId: 'algebra',
    chapterNumber: 1,
    topicLabel: 'Ch 1: Sets, Subsets & Venn Diagrams',
    lesson: {
      lessonTitle: 'Sets, Notation Methods & Cardinality Formula',
      summaryCaption: 'Roster vs Rule method, types of sets, Venn diagrams, and union word problems.',
      subjectTitle: 'Mathematics I (Algebra)',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'What Makes a Collection a Well-Defined Set?',
          visualType: 'concept-flow',
          diagramNodes: [
            'Well-defined objects → YES (Days of week)',
            'Opinion-based → NO (Clever students)',
            'Capital letters name sets: A, B, C',
            '∈ means "belongs to", ∉ means "not in"',
          ],
          highlightFormula: 'Order & repetition of elements do NOT matter in a Set',
          bulletPoints: [
            'Days of the week and Prime numbers under 20 are sets.',
            '"Easy chapters in Std 9" is subjective, so it is NOT a set.',
          ],
          narration:
            'A set is a clearly defined collection where anyone can decide whether an object belongs to it. Subjective collections like best books or brave students are not sets. Elements are listed inside curly braces without repetition.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Listing (Roster) Method vs Rule Method',
          visualType: 'comparison',
          diagramNodes: [
            'Listing Method: A = {2, 4, 6, 8}',
            'Rule Method: A = {x | x = 2n, n ∈ N, n ≤ 4}',
            'N = {1,2,3...}, W = {0,1,2...}',
            'I = Integers, Q = Rational, R = Real',
          ],
          highlightFormula: 'A = { x | property of x }',
          bulletPoints: [
            'Always specify the domain such as n ∈ N or x ∈ I in Rule method.',
            'Read the vertical bar "|" as "such that".',
          ],
          narration:
            'Sets are written in two ways. Listing method writes every element separated by commas inside curly brackets. Rule method uses a variable like x and states its exact mathematical condition and number domain.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Subsets, Empty Set & Complement',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Subset (A ⊆ B): Every member of A is in B',
            'Empty Set ∅ or { } has 0 elements',
            '∅ ⊆ A for every set A',
            'Complement A′ = elements in U not in A',
          ],
          highlightFormula: 'A ⊆ A (Every set is a subset of itself)',
          bulletPoints: [
            'Two sets are Equal (A = B) only if they contain the exact same elements.',
            'Universal set U is drawn as a rectangle in Venn diagrams.',
          ],
          narration:
            'If every element of set A also lies in set B, then A is a subset of B. Remember that the empty set is a subset of every set, and the complement A dash includes everything in the universal set outside A.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Union, Intersection & Word Problem Formula',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Union (A ∪ B): Elements in A OR B',
            'Intersection (A ∩ B): Common elements',
            'Disjoint Sets: A ∩ B = ∅',
            'Inclusion-Exclusion Identity',
          ],
          highlightFormula: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
          bulletPoints: [
            'Subtract n(A ∩ B) once so common elements are not double-counted.',
            'Used in Practice Set 1.4 survey problems (tea/coffee, sports, languages).',
          ],
          narration:
            'To solve Practice Set 1.4 word problems, add the sizes of set A and set B, then subtract the overlap n of A intersection B once so common elements are never counted twice.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'alg-2',
    subjectId: 'algebra',
    chapterNumber: 2,
    topicLabel: 'Ch 2: Real Numbers & Simplifying Surds',
    lesson: {
      lessonTitle: 'Rational, Irrational Numbers & Surds',
      summaryCaption: 'Decimal forms, converting recurring decimals to p/q, and rationalizing denominators.',
      subjectTitle: 'Mathematics I (Algebra)',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Decimal Forms of Rational Numbers',
          visualType: 'concept-flow',
          diagramNodes: [
            'Rational p/q (q ≠ 0)',
            'Terminating: Factors of q are ONLY 2 and 5',
            'Non-terminating Recurring: Other prime factors',
            'Non-terminating Non-recurring → Irrational',
          ],
          highlightFormula: 'q = 2ᵐ × 5ⁿ ⇒ Terminating Decimal',
          bulletPoints: [
            'Without dividing, factorize denominator q in lowest form to check decimal type.',
            'π and √2 are irrational because decimals neither end nor repeat.',
          ],
          narration:
            'Every rational number has either a terminating or a non-terminating recurring decimal form. Check the denominator in simplest form: if its prime factors contain only twos and fives, the decimal terminates.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Converting Recurring Decimals to p/q',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Let x = 0.777... (1 repeating digit)',
            'Multiply both sides by 10: 10x = 7.777...',
            'Subtract: 10x − x = 7',
            'Solve: 9x = 7 ⇒ x = 7/9',
          ],
          highlightFormula: '1 digit repeats → ×10 | 2 digits repeat → ×100',
          bulletPoints: [
            'Multiply by 10ⁿ where n is the number of digits under the bar.',
            'Always reduce the resulting p/q fraction to lowest terms.',
          ],
          narration:
            'To write a recurring decimal in p by q form, call it x. Multiply by 10 if one digit repeats, or by 100 if two digits repeat, then subtract the original equation so the infinite tail cancels out.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Surds & Simplest Form',
          visualType: 'formula-derivation',
          diagramNodes: [
            'ⁿ√a is a surd if a > 0 is rational, n > 1',
            'And ⁿ√a itself must be IRRATIONAL',
            '√8 is a surd; √9 = 3 is NOT a surd',
            'Simplest form: √48 = √(16×3) = 4√3',
          ],
          highlightFormula: 'Like surds have identical order and radicand: 2√3 + 5√3 = 7√3',
          bulletPoints: [
            'Only like surds can be added or subtracted directly.',
            'Factor out the largest perfect square inside the root first.',
          ],
          narration:
            'A surd is an irrational root of a positive rational number. To simplify square-root surds, pull out the largest perfect square factor. Only like surds with identical order and radicand can be added or subtracted.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Rationalising the Denominator',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Monomial surd: Multiply top & bottom by √a',
            'Binomial surd: Use conjugate pair',
            'Conjugate of (√a + √b) is (√a − √b)',
            'Apply (x + y)(x − y) = x² − y²',
          ],
          highlightFormula: '(√a + √b)(√a − √b) = a − b',
          bulletPoints: [
            'Product of a binomial surd and its conjugate is always rational.',
            'Remember to multiply BOTH numerator and denominator by the conjugate.',
          ],
          narration:
            'To rationalize a binomial denominator like root 5 plus root 3, multiply both numerator and denominator by its conjugate, root 5 minus root 3. Using the difference of squares removes all roots from the denominator.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'alg-3',
    subjectId: 'algebra',
    chapterNumber: 3,
    topicLabel: 'Ch 3: Polynomials, Remainder & Factor Theorem',
    lesson: {
      lessonTitle: 'Polynomials, Remainder Theorem & Factorisation',
      summaryCaption: 'Degree of polynomial, synthetic division, and remainder/factor theorems.',
      subjectTitle: 'Mathematics I (Algebra)',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Identifying Polynomials & Degree',
          visualType: 'concept-flow',
          diagramNodes: [
            'Powers of variables must be Whole Numbers',
            '√x or 1/x are NOT polynomials',
            'Degree = Highest exponent of variable',
            'Linear (1), Quadratic (2), Cubic (3)',
          ],
          highlightFormula: 'Degree of non-zero constant = 0 | Zero polynomial = undefined',
          bulletPoints: [
            'Write polynomials in Standard Form by arranging powers in descending order.',
            'Insert 0 coefficients for missing powers before synthetic division.',
          ],
          narration:
            'An algebraic expression is a polynomial only when every variable exponent is a whole number. Negative or fractional powers disqualify it. The highest power of the variable determines the degree of the polynomial.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Remainder Theorem Shortcut',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Divide p(x) by linear divisor (x − a)',
            'Set divisor to zero: x − a = 0 ⇒ x = a',
            'Substitute x = a into p(x)',
            'Result p(a) equals exact Remainder!',
          ],
          highlightFormula: 'Remainder when p(x) ÷ (x − a) is simply p(a)',
          bulletPoints: [
            'For divisor (x + a), substitute x = −a carefully.',
            'Saves time compared to full long division when only remainder is needed.',
          ],
          narration:
            'The Remainder Theorem gives a fast shortcut: when polynomial p of x is divided by x minus a, you do not need long division. Simply substitute x equals a into the polynomial to get the exact remainder.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Factor Theorem',
          visualType: 'comparison',
          diagramNodes: [
            'Check Remainder p(a)',
            'If p(a) = 0 ⇒ (x − a) IS a factor of p(x)',
            'If p(a) ≠ 0 ⇒ (x − a) is NOT a factor',
            'Use to find unknown constant k in exams',
          ],
          highlightFormula: '(x − a) is a factor of p(x)  ⇔  p(a) = 0',
          bulletPoints: [
            'If exam states "(x − 2) is a factor", immediately set p(2) = 0 and solve for k.',
            'Always double-check sign flips when substituting negative values.',
          ],
          narration:
            'The Factor Theorem builds directly on the Remainder Theorem. If p of a evaluates to zero, then x minus a divides the polynomial cleanly with zero remainder, making it a factor.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Splitting the Middle Term (Quadratics)',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Given ax² + bx + c',
            'Find product = a × c, sum = b',
            'Split bx into two matching terms',
            'Factor by grouping pairs',
          ],
          highlightFormula: 'Example: x² + 5x + 6 = (x + 2)(x + 3)',
          bulletPoints: [
            'Always check signs of a×c: positive means same signs; negative means opposite signs.',
            'Verify factors quickly by multiplying brackets back mentally.',
          ],
          narration:
            'To factorize a quadratic polynomial a x squared plus b x plus c, find two numbers whose product is a times c and whose sum is b. Split the middle term and factor common terms in pairs.',
          audioDataUrl: null,
        },
      ],
    },
  },

  // MATHEMATICS II (GEOMETRY)
  {
    chapterId: 'geo-1',
    subjectId: 'geometry',
    chapterNumber: 1,
    topicLabel: 'Ch 1: Betweenness & Conditional Proofs',
    lesson: {
      lessonTitle: 'Distance, Betweenness & Conditional Statements',
      summaryCaption: 'Number line distances, A-B-C betweenness cases, and if-then converse statements.',
      subjectTitle: 'Mathematics II (Geometry)',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Distance on a Number Line',
          visualType: 'concept-flow',
          diagramNodes: [
            'Point P has coordinate x, Point Q has y',
            'Compare coordinates to find larger one',
            'd(P, Q) = Greater coordinate − Smaller coordinate',
            'Distance is ALWAYS non-negative',
          ],
          highlightFormula: 'd(P, Q) = |x − y| ≥ 0',
          bulletPoints: [
            'Be extra careful with negative numbers: −2 is greater than −7.',
            'Example: d(−7, −2) = −2 − (−7) = 5 units.',
          ],
          narration:
            'Distance between any two points on a number line equals the greater coordinate minus the smaller coordinate. Because distance can never be negative, always double-check comparisons between negative integers.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Betweenness Relation (P-Q-R)',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Three collinear points P, Q, R',
            'Test: d(P, Q) + d(Q, R) = d(P, R)?',
            'If YES ⇒ Q lies between P and R (P-Q-R)',
            'If order unknown, test all 3 possibilities!',
          ],
          highlightFormula: 'P-Q-R  ⇔  d(P, Q) + d(Q, R) = d(P, R)',
          bulletPoints: [
            'Add the two smaller distances and compare with the largest distance.',
            'If the sum does not match the largest segment, the points are non-collinear.',
          ],
          narration:
            'Three points are collinear with Q between P and R when the distance P Q plus Q R equals the total distance P R. If a word problem does not specify which point is in the middle, verify all possible orders.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Conditional Statements & Converse',
          visualType: 'comparison',
          diagramNodes: [
            'Form: "If [Antecedent], then [Consequent]"',
            'Conditional: If diagonals are equal, it’s a rectangle (False for isosceles trapezium!)',
            'Converse: Swap Antecedent & Consequent',
            'True statement can have a False converse',
          ],
          highlightFormula: 'If P then Q  ⟶  Converse: If Q then P',
          bulletPoints: [
            'Antecedent follows "If"; Consequent follows "then".',
            'Proofs by contradiction start by assuming the opposite of "To Prove".',
          ],
          narration:
            'In geometry, every theorem is an If-Then conditional statement. Swapping the If-part and the Then-part forms its converse. Remember that even when a theorem is true, its converse must be proved separately.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Writing a Full Board-Format Proof',
          visualType: 'example-walkthrough',
          diagramNodes: [
            '1. Neatly labelled diagram',
            '2. Given (from antecedent)',
            '3. To Prove (from consequent)',
            '4. Proof: Step-by-step Statement + Reason',
          ],
          highlightFormula: 'Every proof step carries marks only if Reason is written!',
          bulletPoints: [
            'Draw clean pencil figures even if the question paper shows one.',
            'Cite exact reasons such as Linear Pair, Vertically Opposite Angles, or Given.',
          ],
          narration:
            'To score full marks in Geometry proofs, always follow the four-part board structure: draw the diagram, list Given, state To Prove, and write each numbered step paired with its geometric reason.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'geo-2',
    subjectId: 'geometry',
    chapterNumber: 2,
    topicLabel: 'Ch 2: Parallel Lines & Angle Theorems',
    lesson: {
      lessonTitle: 'Parallel Lines, Transversal Angles & Tests',
      summaryCaption: 'Interior, corresponding and alternate angles, plus converse tests for parallel lines.',
      subjectTitle: 'Mathematics II (Geometry)',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Transversal & Special Angle Pairs',
          visualType: 'concept-flow',
          diagramNodes: [
            'Transversal cuts two lines → 8 angles formed',
            'Corresponding Angles (F-shape)',
            'Alternate Angles (Z-shape)',
            'Interior Angles on same side (C-shape)',
          ],
          highlightFormula: 'Parallel lines ⇒ Corresponding & Alternate equal; Interior sum = 180°',
          bulletPoints: [
            'Trace F, Z, and C letters on the diagram to spot angle pairs accurately.',
            'Interior angles on the same side of transversal are supplementary (180°).',
          ],
          narration:
            'When a transversal crosses two parallel lines, corresponding angles form an F-shape and are equal, alternate angles form a Z-shape and are equal, and interior angles on the same side form a C-shape summing to 180 degrees.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Interior Angle Theorem Proof Idea',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Given: Line l ∥ Line m, transversal n',
            'Assume ∠a + ∠b ≠ 180° (contradiction)',
            'By Euclid’s postulate, lines would intersect',
            'Contradicts l ∥ m ⇒ ∠a + ∠b = 180°',
          ],
          highlightFormula: '∠a + ∠b = 180° (Interior Angles Theorem)',
          bulletPoints: [
            'Direct proof uses linear pair and corresponding angles postulate.',
            'Indirect proof uses Euclid’s parallel postulate.',
          ],
          narration:
            'The Interior Angles Theorem can be proved by contradiction: if the sum of interior angles were less than 180 degrees, the lines would meet on that side, contradicting that they are parallel.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Three Tests for Parallel Lines',
          visualType: 'comparison',
          diagramNodes: [
            '1. Interior Angles Test: Sum = 180° ⇒ l ∥ m',
            '2. Alternate Angles Test: Pair equal ⇒ l ∥ m',
            '3. Corresponding Angles Test: Pair equal ⇒ l ∥ m',
            'Use Tests when question asks "Prove line l ∥ m"',
          ],
          highlightFormula: 'Lines parallel to the same line are parallel to each other',
          bulletPoints: [
            'Do NOT confuse Property (Given parallel → angles equal) with Test (Angles equal → lines parallel).',
            'State the exact test name in brackets as your proof reason.',
          ],
          narration:
            'To prove two lines are parallel, use one of the three converse tests: show a pair of interior angles sums to 180 degrees, or show a pair of alternate or corresponding angles is congruent.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Practice Set Solving Checklist',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Mark given parallel arrows on figure',
            'Extend rays mentally if shape looks zig-zag',
            'Draw an auxiliary parallel line at bends',
            'Combine linear pairs (180°) with Z-angles',
          ],
          highlightFormula: 'Zig-zag bends ⇒ Draw 1 helper line parallel to given lines',
          bulletPoints: [
            'Auxiliary construction at the vertex splits reflex or bent angles into two easy Z-angles.',
            'Verify final angle sum of any triangle formed equals 180°.',
          ],
          narration:
            'Whenever a Practice Set 2.1 or 2.2 diagram bends like a zig-zag between parallel lines, draw a short helper line through the vertex parallel to the given lines to create instant alternate angle pairs.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'geo-3',
    subjectId: 'geometry',
    chapterNumber: 3,
    topicLabel: 'Ch 3: Triangle Congruence & Isosceles Theorem',
    lesson: {
      lessonTitle: 'Triangles: Remote Exterior Angle, Congruence & Medians',
      summaryCaption: 'Exterior angle theorem, 5 congruence tests, isosceles triangle, and centroid.',
      subjectTitle: 'Mathematics II (Geometry)',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Theorem of Remote Interior Angles',
          visualType: 'formula-derivation',
          diagramNodes: [
            'In △PQR, extend QR to S → exterior ∠PRS',
            '∠P + ∠Q + ∠PRQ = 180° (Triangle sum)',
            '∠PRS + ∠PRQ = 180° (Linear pair)',
            'Therefore ∠PRS = ∠P + ∠Q',
          ],
          highlightFormula: 'Exterior Angle = Sum of 2 Remote Interior Angles',
          bulletPoints: [
            'An exterior angle is always strictly greater than either remote interior angle alone.',
            'Very common 3-mark proof in unit and semester exams.',
          ],
          narration:
            'The measure of an exterior angle of a triangle equals the sum of its two remote interior angles. This follows immediately because both the triangle angle sum and the linear pair add up to 180 degrees.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Five Tests for Congruence of Triangles',
          visualType: 'comparison',
          diagramNodes: [
            'SAS Test (Included angle between 2 sides)',
            'SSS Test (All 3 sides equal)',
            'ASA Test & AAS (SAA) Test',
            'Hypotenuse-Side Test (Right triangles only)',
          ],
          highlightFormula: 'c.s.c.t. & c.a.c.t. follow after proving △ABC ≅ △PQR',
          bulletPoints: [
            'SSA and AAA are NOT valid congruence tests!',
            'Always write vertex correspondence in exact matching order.',
          ],
          narration:
            'Two triangles are congruent by SAS, SSS, ASA, SAA, or the right-angled Hypotenuse-Side test. Once congruence is proved with correct vertex correspondence, all remaining sides and angles match automatically.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Isosceles Triangle Theorem & Perpendicular Bisector',
          visualType: 'concept-flow',
          diagramNodes: [
            'If AB = AC in △ABC',
            'Draw angle bisector AD of ∠A',
            '△ABD ≅ △ACD by SAS Test',
            'Hence ∠B = ∠C (opposite angles congruent)',
          ],
          highlightFormula: 'Angles opposite equal sides are equal (and vice versa)',
          bulletPoints: [
            'Every point on the perpendicular bisector of a segment is equidistant from its endpoints.',
            'Every point on an angle bisector is equidistant from both arms of the angle.',
          ],
          narration:
            'In an isosceles triangle, angles opposite the congruent sides are equal, proved cleanly by drawing the apex angle bisector and applying the SAS congruence test.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Medians & Centroid Property',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Median joins vertex to opposite midpoint',
            'All 3 medians meet at Centroid G',
            'Centroid G divides each median in 2 : 1',
            'In right triangle: Median to hypotenuse = ½ hypotenuse',
          ],
          highlightFormula: 'AG : GD = 2 : 1  |  Median to hypotenuse = ½ Hypotenuse',
          bulletPoints: [
            'In a 30°-60°-90° triangle, side opposite 30° is ½ hypotenuse and opposite 60° is (√3/2) hypotenuse.',
            '30°-60°-90° and 45°-45°-90° shortcuts solve MCQs in seconds.',
          ],
          narration:
            'All three medians of a triangle are concurrent at the centroid, which divides each median in a 2 to 1 ratio from the vertex. Also remember the 30-60-90 theorem for fast right-triangle calculations.',
          audioDataUrl: null,
        },
      ],
    },
  },

  // HISTORY & POLITICAL SCIENCE
  {
    chapterId: 'hc-1',
    subjectId: 'history-civics',
    chapterNumber: 1,
    topicLabel: 'History Ch 1: Sources of Modern Indian History',
    lesson: {
      lessonTitle: 'Sources of History (Post-1961 India)',
      summaryCaption: 'Written, Material, Oral & Audio-Visual sources used to reconstruct contemporary history.',
      subjectTitle: 'History & Political Science',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Four Main Categories of Sources',
          visualType: 'concept-flow',
          diagramNodes: [
            '1. Written Sources (Newspapers, Gazettes)',
            '2. Material Sources (Coins, Museums, Stamps)',
            '3. Oral Sources (Folk songs, Interviews)',
            '4. Audio-Visual Sources (TV, Radio, Films)',
          ],
          highlightFormula: 'National Archives of India is located in New Delhi',
          bulletPoints: [
            'Class 9 History covers India from 1961 to 2000 using modern archival records.',
            'Every claim in history requires cross-verification across multiple source types.',
          ],
          narration:
            'Modern Indian history since 1961 is studied through four major categories of sources: written, material, oral, and audio-visual. The National Archives of India in New Delhi is Asia’s largest archive.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Written Sources & Press Trust of India',
          visualType: 'comparison',
          diagramNodes: [
            'Newspapers & Periodicals (Fourth Pillar)',
            'Press Trust of India (PTI) started 1953',
            'Postage Stamps reflect historical themes',
            'Reference books, Diaries & Encyclopedias',
          ],
          highlightFormula: 'PTI switched from teleprinters to satellite broadcast in the 1990s',
          bulletPoints: [
            'PTI provides reliable primary reports, articles, and photographs to newspapers across India.',
            'Postal stamps issued by the Department of Posts preserve memory of leaders and events.',
          ],
          narration:
            'Written sources include newspapers, diaries, and government gazettes. Since 1953, the Press Trust of India has served as a vital primary source of verified news reports and photographs for Indian newspapers.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Material, Oral & Audio-Visual Records',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Material: Coins show alloys & national priorities',
            'Oral: Powadas & Ovis preserve local memory',
            'Audio-Visual: Doordarshan & FTII Pune (1960)',
            'Indian News Review produced newsreels',
          ],
          highlightFormula: 'Jal Cooper: First Philatelist to elevate Indian stamp study globally',
          bulletPoints: [
            'Coins trace economic shifts from agriculture-focus to science and food security.',
            'Oral powadas inspired people during the Samyukta Maharashtra Movement.',
          ],
          narration:
            'Material sources like coins and museums reveal economic priorities, while oral sources such as powadas capture public emotion. Audio-visual archives from FTII Pune and Doordarshan let historians directly observe past events.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Exam Concept-Map & Short Note Tips',
          visualType: 'concept-flow',
          diagramNodes: [
            'Concept Map: Complete 4 branches cleanly',
            'Match pairs: PTI ↔ News, FTII ↔ Films',
            'Write 3 clear points for Short Notes',
            'Always explain WHY a source is authentic',
          ],
          highlightFormula: '2 examples per source category = Full marks in Concept Maps',
          bulletPoints: [
            'Memorize exact years: PTI (1953), FTII Pune (1960), Jal Cooper stamp (1977).',
            'Use bulleted cause-and-role points in "Explain the statement with reasons".',
          ],
          narration:
            'For History board-pattern answers, memorize two solid institutions under each of the four source branches and connect years like 1953 for PTI and 1960 for FTII Pune to their historical significance.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'ps-1',
    subjectId: 'history-civics',
    chapterNumber: 11,
    topicLabel: 'Pol. Sci Ch 1: Post World War & Cold War',
    lesson: {
      lessonTitle: 'Post World War Political Developments & Non-Alignment',
      summaryCaption: 'Interdependence, WW1 & WW2 impact, Cold War blocs, and India’s NAM role.',
      subjectTitle: 'History & Political Science',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Global Interdependence & Two World Wars',
          visualType: 'concept-flow',
          diagramNodes: [
            'No nation is completely self-sufficient',
            'World War I (1914–1918) → League of Nations',
            'World War II (1939–1945) → Nuclear age begins',
            'United Nations established in 1945 for peace',
          ],
          highlightFormula: 'League of Nations (1920) failed; United Nations (1945) succeeded',
          bulletPoints: [
            'Allied Powers defeated Axis Powers (Germany, Italy, Japan) in 1945.',
            'Heavy destruction pushed nations to build collective international security.',
          ],
          narration:
            'After two devastating World Wars, nations realized no country can stand isolated. While the League of Nations failed to stop World War Two, the United Nations was formed in 1945 to protect global peace.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'The Cold War & Bipolar World (1945–1991)',
          visualType: 'comparison',
          diagramNodes: [
            'Superpower 1: USA (Capitalist, NATO)',
            'Superpower 2: Soviet Union / USSR (Communist, Warsaw Pact)',
            'No direct war, but intense arms race & tension',
            'Proxy conflicts & ideological rivalry',
          ],
          highlightFormula: 'Cold War = Intense superpower rivalry without direct military clash',
          bulletPoints: [
            'NATO (led by USA) and Warsaw Pact (led by USSR) divided Europe.',
            'Both superpowers stockpiled nuclear weapons, creating global fear.',
          ],
          narration:
            'Following 1945, the world split into two rival blocs led by the United States and the Soviet Union. This period of intense diplomatic hostility, military alliances, and arms buildup without direct war was the Cold War.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Non-Aligned Movement (NAM)',
          visualType: 'concept-flow',
          diagramNodes: [
            'Newly independent Asian & African nations',
            'Refused to join either USA or USSR bloc',
            'Leaders: Nehru, Tito, Nasser, Sukarno, Nkrumah',
            'Focus: Peace, sovereignty & development',
          ],
          highlightFormula: 'India chose independent foreign policy through Non-Alignment (NAM)',
          bulletPoints: [
            'Non-alignment did NOT mean isolation; it meant judging global issues independently.',
            'NAM opposed colonialism, imperialism, and racial discrimination like apartheid.',
          ],
          narration:
            'Newly independent nations led by Prime Minister Jawaharlal Nehru rejected both superpower military blocs and launched the Non-Aligned Movement. It promoted peaceful coexistence, decolonization, and independent decision-making.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'End of Cold War & Multipolar World',
          visualType: 'example-walkthrough',
          diagramNodes: [
            '1985: Gorbachev’s Perestroika & Glasnost',
            '1989: Fall of the Berlin Wall',
            '1991: Disintegration of the Soviet Union',
            'Rise of Globalization & Multipolar trade',
          ],
          highlightFormula: '1991 marked the end of the Cold War & rise of Globalization',
          bulletPoints: [
            'Economic liberalization opened borders for trade, capital, and technology.',
            'Today India participates actively in global forums like G20 and BRICS.',
          ],
          narration:
            'Mikhail Gorbachev’s reforms, the fall of the Berlin Wall in 1989, and the breakup of the Soviet Union in 1991 ended the Cold War, ushering in globalization and today’s multipolar world.',
          audioDataUrl: null,
        },
      ],
    },
  },

  // GEOGRAPHY
  {
    chapterId: 'geog-1',
    subjectId: 'geography',
    chapterNumber: 1,
    topicLabel: 'Ch 1: Distributional Maps (Dot, Choropleth, Isopleth)',
    lesson: {
      lessonTitle: 'Distributional Maps: Dot, Choropleth & Isopleth',
      summaryCaption: 'How geographers visualize population, density, rainfall, and temperature.',
      subjectTitle: 'Geography',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'What Are Distributional Maps?',
          visualType: 'concept-flow',
          diagramNodes: [
            'Thematic maps showing spatial pattern of data',
            'Requires statistical data of a region',
            'Three methods: Dot, Choropleth & Isopleth',
            'Chosen based on how the variable spreads',
          ],
          highlightFormula: 'Discrete counts → Dot | Admin ratios → Choropleth | Continuous → Isopleth',
          bulletPoints: [
            'Every distributional map needs a clear Index/Legend and Scale.',
            'They highlight regional imbalances in resources or population.',
          ],
          narration:
            'Distributional maps turn statistical numbers into clear visual patterns across a map. Depending on whether data is discrete, averaged over administrative boundaries, or continuous, geographers choose Dot, Choropleth, or Isopleth maps.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Dot Method Maps',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Each dot represents a fixed count (e.g. 1 dot = 10,000)',
            'Place dots precisely where variable exists',
            'Skip rivers, forests & steep hills for population',
            'Best for: Population, Livestock, Crops',
          ],
          highlightFormula: 'Dot size stays uniform; spacing shows density!',
          bulletPoints: [
            'First find lowest and highest taluka values to pick a sensible dot scale.',
            'Place larger urban city population using proportional circles.',
          ],
          narration:
            'In the Dot Method, each identical dot stands for a fixed numerical count. Dots are placed realistically across inhabitable plains and avoided over rivers, mountains, and reserve forests.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Choropleth vs Isopleth Maps',
          visualType: 'comparison',
          diagramNodes: [
            'Choropleth: Uniform tint per district/taluka',
            'Choropleth uses 5–7 progressive colour shades',
            'Isopleth: Smooth isolines joining equal values',
            'Isopleth ignores political borders (smooth change)',
          ],
          highlightFormula: 'Choropleth = Population Density  |  Isopleth = Rainfall / Temp / Altitude',
          bulletPoints: [
            'Closer isopleth lines mean rapid change (steep slope or sharp rainfall drop).',
            'Choropleth shading turns darker as the data value increases.',
          ],
          narration:
            'Choropleth maps shade entire administrative units like talukas in darker tints for higher values. Isopleth maps connect equal values with smooth isolines across boundaries for continuous phenomena like rainfall and altitude.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Reading & Selecting Maps in Exams',
          visualType: 'concept-flow',
          diagramNodes: [
            'Population of a state → Dot Method',
            'Literacy rate per district → Choropleth Method',
            'Annual rainfall distribution → Isopleth Method',
            'Check Legend FIRST before answering map Qs',
          ],
          highlightFormula: 'Compare Kolhapur & Amravati maps from Ch 1 textbook!',
          bulletPoints: [
            'Always read map questions carefully for direction (North/East/West) and highest/lowest value.',
            'Use exact unit from the map index in 1-mark answers.',
          ],
          narration:
            'In Geography exams, match the variable to the right map method: population counts use Dot maps, administrative percentages use Choropleth maps, and continuous weather values use Isopleth maps.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'geog-2',
    subjectId: 'geography',
    chapterNumber: 2,
    topicLabel: 'Ch 2: Endogenetic Movements & Earthquakes',
    lesson: {
      lessonTitle: 'Endogenetic Movements: Folding, Faulting & Volcanoes',
      summaryCaption: 'Slow mountain-building vs sudden earthquakes and volcanic eruptions.',
      subjectTitle: 'Geography',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Internal Energy & Slow vs Sudden Movements',
          visualType: 'concept-flow',
          diagramNodes: [
            'Heat & radioactive decay inside Earth’s mantle',
            'Creates convection currents moving crustal plates',
            'Slow Movements: Continuous mountain building',
            'Sudden Movements: Earthquakes & Volcanoes',
          ],
          highlightFormula: 'Endogenetic = Forces acting FROM INSIDE the Earth',
          bulletPoints: [
            'Slow movements take millions of years to build continents and mountain ranges.',
            'Sudden movements release built-up stress within seconds.',
          ],
          narration:
            'Endogenetic movements are powered by internal heat inside the Earth’s mantle. They act either slowly over millions of years to build mountains and continents, or suddenly as earthquakes and volcanoes.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Folding vs Faulting (Slow Movements)',
          visualType: 'comparison',
          diagramNodes: [
            'Compression on soft rock → Folds (Himalayas)',
            'Tension pulls hard rock apart → Faults',
            'Uplifted middle block → Block Mountain (Horst)',
            'Subsided middle block → Rift Valley (Graben)',
          ],
          highlightFormula: 'Black Forest = Block Mountain | Narmada Valley = Rift Valley',
          bulletPoints: [
            'Meghalaya Plateau and Satpura are Indian examples of block formations.',
            'Alps, Andes, Rockies, and Himalayas are Fold Mountains.',
          ],
          narration:
            'When horizontal compression pushes soft rock layers together, they wrinkle into fold mountains like the Himalayas. When tension fractures rigid rocks, blocks lift into block mountains or sink into rift valleys like the Narmada.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Earthquakes & Seismic Waves',
          visualType: 'formula-derivation',
          diagramNodes: [
            'Focus: Underground origin point of quake',
            'Epicentre: Surface point directly above Focus',
            'P-Waves (Primary): Fastest, travel in all media',
            'S-Waves (Secondary): Solids only | L-Waves: Surface damage',
          ],
          highlightFormula: 'Intensity/Magnitude measured on Richter Scale using Seismograph',
          bulletPoints: [
            'L-waves (Surface waves) travel last and cause the maximum destruction to buildings.',
            'Earthquakes under oceans can trigger massive Tsunamis.',
          ],
          narration:
            'An earthquake originates deep underground at the focus and reaches the surface first at the epicentre. Seismographs record three waves: fastest P-waves, solid-only S-waves, and destructive surface L-waves.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Volcanoes by Eruption & Activity',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'Central-type Volcano: Conical peak (Mt. Fuji)',
            'Fissure-type Volcano: Lava spreads in plateaus (Deccan)',
            'Active: Barren Island (Andaman)',
            'Dormant: Mt. Vesuvius | Extinct: Mt. Kilimanjaro',
          ],
          highlightFormula: 'Deccan Plateau of Maharashtra formed by ancient Fissure eruptions',
          bulletPoints: [
            'Volcanoes enrich soil fertility and create geothermal energy zones.',
            'Most active volcanoes ring the Pacific Ocean ("Ring of Fire").',
          ],
          narration:
            'Central-type volcanoes erupt through a pipe to build conical mountains, whereas fissure volcanoes ooze magma through long cracks to form vast plateaus like Maharashtra’s Deccan Trap.',
          audioDataUrl: null,
        },
      ],
    },
  },

  // ENGLISH KUMARBHARATI
  {
    chapterId: 'eng-1',
    subjectId: 'english',
    chapterNumber: 1,
    topicLabel: 'Unit 1: Poem "Life" & Appreciation Format',
    lesson: {
      lessonTitle: 'Unit 1.1: "Life" by Charlotte Brontë — Full Appreciation',
      summaryCaption: 'Stanza-by-stanza meaning, figures of speech, rhyme scheme, and 5-mark appreciation.',
      subjectTitle: 'English Kumarbharati',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Central Theme of "Life"',
          visualType: 'concept-flow',
          diagramNodes: [
            'Poet: Charlotte Brontë (Optimistic tone)',
            'Life is NOT a dark dream as sages claim',
            'Little morning rain often brings a pleasant day',
            'Clouds of gloom are temporary',
          ],
          highlightFormula: 'Central Idea: Hope and courage always overcome temporary sorrow',
          bulletPoints: [
            'The poet urges us to enjoy life’s "golden hours" while they fly swiftly.',
            'Even if death takes loved ones, courage must triumph over despair.',
          ],
          narration:
            'In "Life", Charlotte Brontë encourages readers to stay optimistic. Just as brief morning rain clears into a pleasant day, dark clouds of sadness are temporary and give way to sunlit golden hours.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Key Metaphors & Poetic Devices',
          visualType: 'comparison',
          diagramNodes: [
            'Rhyme Scheme: abab across stanzas',
            'Metaphor: "golden hours" = precious happy moments',
            'Metaphor: "clouds of gloom" = troubles & sadness',
            'Personification: "Hope" with elastic golden wings',
          ],
          highlightFormula: 'Personification: "Courage can quell despair" & "Hope springs"',
          bulletPoints: [
            'Rhetorical Question: "If the shower will make the roses bloom, O why lament its fall?"',
            'Alliteration: "sunnier and sweeter", "fleeting by".',
          ],
          narration:
            'Brontë uses rich imagery with rhyme scheme a b a b. Clouds of gloom represent sorrow, golden hours symbolize joyful youth, and Hope is personified as a bright bird rising courageously on golden wings.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: '5-Mark Board Appreciation Template',
          visualType: 'example-walkthrough',
          diagramNodes: [
            '1. Title & Poet: "Life" by Charlotte Brontë',
            '2. Rhyme Scheme: Alternate abab pattern',
            '3. Favourite Line: "If the shower will make the roses bloom..."',
            '4. Figure of Speech: Metaphor & Personification',
          ],
          highlightFormula: '5. Theme: Optimism, resilience, and trusting Hope in hard times',
          bulletPoints: [
            'Write Appreciation in paragraph or clean labelled points depending on school format.',
            'Quote at least one exact line from the poem in quotation marks.',
          ],
          narration:
            'For the 5-mark poem appreciation question, cover five points cleanly: title and poet, rhyme scheme a b a b, figures of speech like metaphor and personification, central theme of optimism, and your favourite line.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Unit 1 Prose Link: "The Necklace"',
          visualType: 'concept-flow',
          diagramNodes: [
            'Mathilde Loisel craves luxury beyond means',
            'Borrows diamond necklace from Madame Forestier',
            'Loses it → 10 years of exhausting debt',
            'Twist ending: Original necklace was imitation!',
          ],
          highlightFormula: 'Moral of "The Necklace": Honesty and contentment save needless ruin',
          bulletPoints: [
            'Contrast Mathilde’s vanity with her husband’s quiet devotion.',
            'Irony at the climax makes Maupassant’s story unforgettable.',
          ],
          narration:
            'Unit 1 also features Guy de Maupassant’s classic story "The Necklace", where Mathilde spends ten grueling years repaying a lost necklace—only to learn the original was an inexpensive imitation, teaching honesty and contentment.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'eng-2',
    subjectId: 'english',
    chapterNumber: 2,
    topicLabel: 'Unit 2: "Invictus" & Reading Comprehension',
    lesson: {
      lessonTitle: 'Unit 2: "Invictus" — Resilience & Poetic Imagery',
      summaryCaption: 'William Ernest Henley’s unconquerable spirit, poetic devices, and appreciation.',
      subjectTitle: 'English Kumarbharati',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'Meaning of "Invictus" (Unconquered)',
          visualType: 'concept-flow',
          diagramNodes: [
            'Latin title "Invictus" = Unconquerable',
            'Written by William Ernest Henley after illness',
            'Refuses to cry under "bludgeonings of chance"',
            'Ends with iconic self-mastery declaration',
          ],
          highlightFormula: '"I am the master of my fate, I am the captain of my soul."',
          bulletPoints: [
            'Even in darkness and pain, the speaker thanks whatever powers exist for his unconquerable soul.',
            'Inspired leaders including Nelson Mandela during hardship.',
          ],
          narration:
            'Invictus means unconquerable in Latin. Written by William Ernest Henley while overcoming severe hardship, the poem celebrates unshakeable inner strength and complete ownership of one’s destiny.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'Stanza Imagery & Figures of Speech',
          visualType: 'comparison',
          diagramNodes: [
            'Rhyme Scheme: abab across all 4 quatrains',
            'Metaphor: "Night that covers me" = extreme adversity',
            'Personification: "fell clutch of circumstance"',
            'Alliteration: "pit from pole to pole"',
          ],
          highlightFormula: '"My head is bloody, but unbowed." — Metaphor of defiance',
          bulletPoints: [
            '"Black as the pit from pole to pole" uses Simile ("as") to show deep despair.',
            '"Looms but the Horror of the shade" refers to approaching death.',
          ],
          narration:
            'Henley opens with a powerful simile comparing his suffering to a pitch-black pit from pole to pole. Circumstance and Chance are personified as fierce attackers, yet his head remains unbowed.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'Personal Response & Grammar Tips',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'A5 Personal Response (2 marks): 4–5 clear lines',
            'Connect poem message to real-life student grit',
            'Identify Non-finite verbs & Clauses cleanly',
            'Avoid copying whole lines directly as your answer',
          ],
          highlightFormula: 'Personal Response = Opinion + Example + Value Lesson',
          bulletPoints: [
            'In grammar transformation, preserve the original tense of the sentence.',
            'Learn meanings of archaic words like "strait" (narrow) and "scroll" (record).',
          ],
          narration:
            'In English Kumarbharati workshops, write Personal Response answers in four to five thoughtful sentences linking the poem’s resilience to real student challenges, rather than copying textbook lines verbatim.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'Unit 2 Revision Summary',
          visualType: 'concept-flow',
          diagramNodes: [
            '2.1 Invictus: Unconquerable human spirit',
            '2.2 True Height: Michael Stone’s determination',
            '2.3 Fall of Troy: Caution against blind pride',
            '2.4 Autumn: Kalidasa’s vivid nature imagery',
          ],
          highlightFormula: 'All 4 lessons in Unit 2 unite around character, courage & nature',
          bulletPoints: [
            'Revise Sea Turtles conservation efforts from Unit 2 workshops.',
            'Practice framing "Wh-questions" and "Question Tags" accurately.',
          ],
          narration:
            'Together, Unit 2 pairs "Invictus" with the inspiring story of blind pole-vaulter Michael Stone, the historic lesson of Troy, and Kalidasa’s poem "Autumn", reinforcing courage and wisdom.',
          audioDataUrl: null,
        },
      ],
    },
  },

  // HINDI LOKBHARATI
  {
    chapterId: 'hin-1',
    subjectId: 'hindi',
    chapterNumber: 1,
    topicLabel: 'पाठ 1: चाँदनी रात — संपूर्ण भावार्थ व प्रश्नोत्तर',
    lesson: {
      lessonTitle: 'चाँदनी रात (मैथिलीशरण गुप्त) — संपूर्ण भावार्थ',
      summaryCaption: 'प्रकृति-चित्रण, शब्दार्थ, काव्य-सौंदर्य एवं स्वाध्याय बिंदु।',
      subjectTitle: 'Hindi Lokbharati',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'कवि परिचय व कविता का मुख्य भाव',
          visualType: 'concept-flow',
          diagramNodes: [
            'कवि: राष्ट्रकवि मैथिलीशरण गुप्त',
            'काव्य-संग्रह: "पंचवटी" खंडकाव्य का अंश',
            'विषय: चाँदनी रात में प्रकृति का मनोहारी रूप',
            'संदेश: शांत प्रकृति मन को आनंद देती है',
          ],
          highlightFormula: 'प्रकृति का मानवीकरण इस कविता की प्रमुख विशेषता है',
          bulletPoints: [
            'चाँद की उज्ज्वल किरणें जल और थल दोनों में फैली हुई हैं।',
            'स्वच्छ चाँदनी धरती और आकाश को सुंदर आवरण से ढक लेती है।',
          ],
          narration:
            'चाँदनी रात कविता राष्ट्रकवि मैथिलीशरण गुप्त के प्रसिद्ध खंडकाव्य पंचवटी से ली गई है। इसमें कवि ने चाँदनी रात में आकाश, धरती, पेड़-पौधों और बहती हवा के अत्यंत शांत और सुंदर रूप का वर्णन किया है।',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'प्रमुख पंक्तियों का सरल भावार्थ',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'चारु चंद्र की चंचल किरणें — अनुप्रास अलंकार',
            'पुलक प्रकट करती है धरती — हरित तृणों से',
            'स्वच्छ चाँदनी बिछी हुई है अवनि और अंबरतल में',
            'तरुवर मंद पवन के झोंकों से झूम रहे हैं',
          ],
          highlightFormula: 'अवनि = धरती  |  अंबर = आकाश  |  चारु = सुंदर',
          bulletPoints: [
            'कवि कहता है कि हरी घास की नोकों से मानो धरती अपनी खुशी प्रकट कर रही है।',
            'रात्रि में भी सब ओर उजाला और मधुर सुगंध फैली हुई है।',
          ],
          narration:
            'चारु चंद्र की चंचल किरणों में च वर्ण की आवृत्ति से सुंदर अनुप्रास अलंकार बनता है। धरती हरी घास की नोकों के माध्यम से अपनी प्रसन्नता व्यक्त करती है और मंद हवा से पेड़ झूमते दिखाई देते हैं।',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'नियति (प्रकृति) का कर्मशील रूप',
          visualType: 'comparison',
          diagramNodes: [
            'शांत सरोवर व स्वच्छ आकाश',
            'जग के सो जाने पर भी प्रकृति जागती है',
            'नियति नटी के कार्य-कलाप चुपचाप चलते हैं',
            'परिवर्तन व सृजन का क्रम कभी नहीं रुकता',
          ],
          highlightFormula: 'संदेश: हमें भी प्रकृति की तरह शांत रहकर कर्तव्य करते रहना चाहिए',
          bulletPoints: [
            'रात के सन्नाटे में भी नियति रूपी नर्तकी अपना कार्य निरंतर करती रहती है।',
            'धरती को मोतियों की माला (ओस की बूँदों) से सजाया जाता है।',
          ],
          narration:
            'जब सारा संसार सो जाता है, तब भी नियति चुपचाप अपने कार्य करती रहती है। यह हमें सिखाता है कि दिखावे के बिना भी अपना कर्तव्य निरंतर करते रहना चाहिए।',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'परीक्षा के लिए महत्वपूर्ण शब्दार्थ व स्वाध्याय',
          visualType: 'formula-derivation',
          diagramNodes: [
            'पर्यायवाची: चंद्र (शशि), वसुंधरा (धरती)',
            'विलोम शब्द: स्वच्छ × मलिन, मंद × तीव्र',
            'भावार्थ लेखन: सरल व स्पष्ट वाक्य लिखें',
            'रसास्वादन में कवि और छंद का नाम अवश्य लिखें',
          ],
          highlightFormula: 'तृण = तिनका (घास) | तरु = वृक्ष | खग = पक्षी',
          bulletPoints: [
            'कृतिपत्रिका में पद्यांश पढ़कर संजाल पूर्ण करें और समानार्थी शब्द लिखें।',
            'कविता की चार पंक्तियों का सरल अर्थ अपने शब्दों में लिखने का अभ्यास करें।',
          ],
          narration:
            'परीक्षा में इस पाठ से समानार्थी शब्द, संजाल और चार पंक्तियों का भावार्थ पूछा जाता है। अवनि, अंबर, तृण और वसुंधरा जैसे मुख्य शब्दों के अर्थ अवश्य याद रखें।',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'hin-10',
    subjectId: 'hindi',
    chapterNumber: 10,
    topicLabel: 'व्याकरण: संधि, समास, अव्यय व काल परिवर्तन',
    lesson: {
      lessonTitle: 'हिंदी लोकभारती — संपूर्ण व्याकरण विभाग',
      summaryCaption: 'संधि विच्छेद, समास, अव्यय भेद, काल परिवर्तन और मुहावरे।',
      subjectTitle: 'Hindi Lokbharati',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'शब्द-भेद व अव्यय (अविकारी शब्द)',
          visualType: 'concept-flow',
          diagramNodes: [
            'क्रियाविशेषण अव्यय (धीरे-धीरे, कल, यहाँ)',
            'संबंधसूचक अव्यय (के सामने, के बाद)',
            'समुच्चयबोधक अव्यय (और, किंतु, इसलिए)',
            'विस्मयादिबोधक अव्यय (अरे!, वाह!, हाय!)',
          ],
          highlightFormula: 'अव्यय लिंग, वचन या कारक के कारण कभी नहीं बदलते',
          bulletPoints: [
            'सार्थक वाक्य में प्रयोग करते समय अव्यय को रेखांकित जरूर करें।',
            'क्रिया के साथ "कब, कहाँ, कैसे" प्रश्न पूछने पर क्रियाविशेषण मिलता है।',
          ],
          narration:
            'जिन शब्दों का रूप लिंग, वचन या काल के अनुसार नहीं बदलता, उन्हें अव्यय कहते हैं। इसके चार मुख्य भेद हैं: क्रियाविशेषण, संबंधसूचक, समुच्चयबोधक और विस्मयादिबोधक अव्यय।',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'संधि और समास के मुख्य नियम',
          visualType: 'comparison',
          diagramNodes: [
            'स्वर संधि: विद्या + आलय = विद्यालय',
            'व्यंजन संधि: जगत् + नाथ = जगन्नाथ',
            'द्वंद्व समास: माता-पिता (दोनों पद प्रधान)',
            'तत्पुरुष समास: राजपुत्र (कारक चिह्न लोप)',
          ],
          highlightFormula: 'संधि में वर्ण जुड़ते हैं  |  समास में शब्द जुड़ते हैं',
          bulletPoints: [
            'द्विगु समास में पहला पद संख्यावाचक होता है, जैसे "नवरत्न"।',
            'कर्मधारय समास में विशेषण-विशेष्य संबंध होता है, जैसे "नीलकमल"।',
          ],
          narration:
            'दो वर्णों के मेल को संधि कहते हैं, जबकि दो शब्दों के संक्षिप्त मेल को समास कहते हैं। परीक्षा में संधि विच्छेद और समास का नाम दोनों स्पष्ट रूप से लिखना आवश्यक है।',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'काल परिवर्तन और वाक्य के भेद',
          visualType: 'formula-derivation',
          diagramNodes: [
            'वर्तमान काल (सामान्य, अपूर्ण, पूर्ण)',
            'भूतकाल (लिखा, लिख रहा था, लिखा था)',
            'भविष्य काल (लिखेगा)',
            'अर्थ के अनुसार वाक्य: विधानार्थक, निषेधार्थक, प्रश्नार्थक',
          ],
          highlightFormula: 'काल बदलते समय वाक्य का मूल अर्थ और कर्ता न बदलें',
          bulletPoints: [
            'अपूर्ण काल में "रहा है / रही थी" का प्रयोग सही ढंग से करें।',
            'वाक्य शुद्धिकरण में वर्तनी, लिंग और वचन की गलतियाँ जाँचें।',
          ],
          narration:
            'काल परिवर्तन करते समय पहले वाक्य की मुख्य क्रिया पहचानें। सामान्य, अपूर्ण और पूर्ण भूतकाल तथा वर्तमान काल के सहायक शब्दों का सही प्रयोग करें ताकि वाक्य का अर्थ न बदले।',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'उपयोजित लेखन: पत्र, विज्ञापन व निबंध',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'औपचारिक पत्र: दिनांक, प्रति, विषय, महोदय, भवदीय',
            'विज्ञापन: आकर्षक शीर्षक, विशेषताएँ, संपर्क बॉक्स',
            'कहानी लेखन: भूतकाल व सटीक शीर्षक-सीख',
            'गद्य आकलन: गद्यांश पर 4 सार्थक प्रश्न बनाना',
          ],
          highlightFormula: 'गद्य आकलन के प्रश्नों के अंत में प्रश्नचिह्न (?) अनिवार्य है',
          bulletPoints: [
            'पत्र लेखन हमेशा नए पृष्ठ (नए पेज) से प्रारंभ करें और ई-मेल आईडी लिखें।',
            'विज्ञापन में पेन से आयताकार बॉक्स बनाकर मुख्य बातें लिखें।',
          ],
          narration:
            'उपयोजित लेखन में पूरे अंक पाने के लिए पत्र का सही प्रारूप अपनाएँ, विज्ञापन को सुंदर बॉक्स में लिखें और गद्य आकलन के चार प्रश्न बनाते समय प्रश्नचिह्न लगाना न भूलें।',
          audioDataUrl: null,
        },
      ],
    },
  },

  // MARATHI AKSHARBHARATI
  {
    chapterId: 'mar-1',
    subjectId: 'marathi',
    chapterNumber: 1,
    topicLabel: 'पाठ १: सर्वात्मका शिवसुंदरा — संपूर्ण भावार्थ',
    lesson: {
      lessonTitle: 'सर्वात्मका शिवसुंदरा (कुसुमाग्रज) — प्रार्थना व रसग्रहण',
      summaryCaption: 'कवी वि. वा. शिरवाडकर यांच्या प्रार्थनेचा भावार्थ, शब्दार्थ व कृती.',
      subjectTitle: 'Marathi Aksharbharati',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'कवी परिचय व प्रार्थनेचा आशय',
          visualType: 'concept-flow',
          diagramNodes: [
            'कवी: कुसुमाग्रज (वि. वा. शिरवाडकर)',
            'ज्ञानपीठ पुरस्कार विजेते श्रेष्ठ मराठी कवी',
            'प्रकार: ईश्वराकडे केलेली मानवतावादी प्रार्थना',
            'मुख्य आशय: अंधारातून प्रकाशाकडे नेण्याची विनंती',
          ],
          highlightFormula: 'तमातुनी तेजाकडे नेणे म्हणजेच अज्ञानातून ज्ञानाकडे नेणे',
          bulletPoints: [
            'कवी ईश्वराला सर्वांच्या ठायी असलेले मंगल आणि सुंदर रूप मानतो.',
            'अज्ञानाचा अंधार दूर करून सत्याचा प्रकाश दाखव अशी प्रार्थना कवी करतो.',
          ],
          narration:
            'सर्वात्मका शिवसुंदरा ही प्रार्थना ज्ञानपीठ पुरस्कार विजेते कवी कुसुमाग्रज यांनी लिहिली आहे. या कवितेत कवी ईश्वराकडे अज्ञानाच्या अंधारातून ज्ञानाच्या प्रकाशाकडे नेण्याची नम्र प्रार्थना करतो.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'प्रत्येक कडव्याचा सविस्तर भावार्थ',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'पाहू नको माझे दोष — करुणा ठेव प्रभू',
            'सत्यार्थ मी शोधीत आलो — जीवन प्रवासात',
            'कधी गवसले काटे, कधी फुले लाभली',
            'तुझ्या कृपेने मार्ग सुकर होऊ दे',
          ],
          highlightFormula: 'तम = अंधार  |  तेज = प्रकाश  |  पांथस्थ = वाटसरू',
          bulletPoints: [
            'जीवनाच्या वाटेवर संकटांचे काटे आले तरी धैर्य टिकून राहावे अशी इच्छा व्यक्त केली आहे.',
            'ईश्वराच्या सहवासात आपल्या हातून चांगले कर्म घडावे हीच कवीची अपेक्षा आहे.',
          ],
          narration:
            'कवी म्हणतो की जीवनाच्या प्रवासात मला कधी काटे म्हणजे संकटे भेटली तर कधी सुखाची फुले लाभली. तरीही मी सत्याचा शोध सोडला नाही; देवाने माझे दोष न पाहता योग्य मार्ग दाखवावा.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'काव्यसौंदर्य व रसग्रहण मुद्दे',
          visualType: 'comparison',
          diagramNodes: [
            'काव्यप्रकार: गेय व भावपूर्ण प्रार्थना',
            'प्रतीके: "तम" (अज्ञान), "तेज" (ज्ञान)',
            'भाषा: साधी, ओघवती व संस्कृतप्रचुर मराठी',
            'मूल्य: आशावाद, नम्रता व सत्यनिष्ठा',
          ],
          highlightFormula: 'रसग्रहणात आशयसौंदर्य, काव्यसौंदर्य आणि भाषिक वैशिष्ट्ये लिहावीत',
          bulletPoints: [
            'प्रार्थना ही तालबद्ध असल्यामुळे ती म्हणायला सहज आणि प्रभावी वाटते.',
            'रूपक आणि विरोधाभास यांनी कवितेचे सौंदर्य वाढले आहे.',
          ],
          narration:
            'या कवितेचे रसग्रहण करताना तम म्हणजे अज्ञान आणि तेज म्हणजे ज्ञान ही प्रतीके आवर्जून स्पष्ट करावीत. कुसुमाग्रजांची भाषा अत्यंत प्रवाही, साधी आणि हृदयस्पर्शी आहे.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'स्वाध्याय व परीक्षेसाठी शब्दार्थ',
          visualType: 'formula-derivation',
          diagramNodes: [
            'समानार्थी: तम = अंधार, नयन = डोळे, पंथ = मार्ग',
            'विरुद्धार्थी: तेज × तम, सुंदर × कुरूप',
            'स्वमत कृती: प्रार्थनेचे जीवनातील महत्त्व',
            'शुद्धलेखन: जोडाक्षरे व अनुस्वार तपासून लिहा',
          ],
          highlightFormula: 'नित्याचा प्रवास = जीवनप्रवास (प्रतीकात्मक अर्थ)',
          bulletPoints: [
            'आकृतीबंध पूर्ण करताना कवितेतील नेमके शब्द जसेच्या तसे भरा.',
            'स्वमत प्रश्नाचे उत्तर ४ ते ५ पूर्ण वाक्यांत स्पष्ट लिहा.',
          ],
          narration:
            'परीक्षेत या कवितेवर आकृतीबंध, शब्दार्थ आणि स्वमत विचारले जाते. तम, तेज, पांथस्थ आणि पंथ यांचे अचूक अर्थ लक्षात ठेवून शुद्धलेखनासह उत्तरे लिहावीत.',
          audioDataUrl: null,
        },
      ],
    },
  },
  {
    chapterId: 'mar-2',
    subjectId: 'marathi',
    chapterNumber: 2,
    topicLabel: 'पाठ २: संतवाणी — संत तुकाराम व संत बहिणाबाई',
    lesson: {
      lessonTitle: 'संतवाणी (अभंग व भारूड/ओवी परंपरा) — सविस्तर स्पष्टीकरण',
      summaryCaption: 'संत तुकाराम व संत बहिणाबाई यांचे अभंग, दृष्टांत आणि भावार्थ.',
      subjectTitle: 'Marathi Aksharbharati',
      isPreGenerated: true,
      scenes: [
        {
          sceneNumber: 1,
          title: 'संत तुकाराम: "भेटी लागी जीवा"',
          visualType: 'concept-flow',
          diagramNodes: [
            'संत तुकारामांची विठ्ठल भेटीची तीव्र ओढ',
            'दृष्टांत १: पौर्णिमेचा चंद्र पाहणारी चकोर पक्षिणी',
            'दृष्टांत २: माहेरची वाट पाहणारी सासुरवाशीण',
            'दृष्टांत ३: भुकेले बाळ आईची वाट पाहते',
          ],
          highlightFormula: 'अलंकार: दृष्टांत अलंकार (उदाहरणाद्वारे अर्थ स्पष्ट करणे)',
          bulletPoints: [
            'तीन्ही उदाहरणांतून भक्ताची परमेश्वराबद्दलची व्याकुळता दिसून येते.',
            'विठ्ठल दर्शनाशिवाय जीव शांत होत नाही असे तुकाराम महाराज म्हणतात.',
          ],
          narration:
            'पहिल्या अभंगात संत तुकाराम महाराजांनी विठ्ठल भेटीची व्याकुळता तीन सुंदर दृष्टांतांतून मांडली आहे. जशी चकोरी चंद्राला, सासुरवाशीण माहेराला आणि भुकेले बाळ आईला शोधते, तसेच माझे मन विठ्ठलासाठी आतुर झाले आहे.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 2,
          title: 'संत बहिणाबाई: "संतकृपा झाली"',
          visualType: 'example-walkthrough',
          diagramNodes: [
            'वारकरी संप्रदाय रूपी मंदिराची रूपक रचना',
            'पाया रचला: संत ज्ञानदेव (ज्ञानेश्वरी)',
            'खांब उभारले: संत नामदेव व संत एकनाथ',
            'कळस चढवला: संत तुकाराम महाराज',
          ],
          highlightFormula: 'वारकरी संप्रदाय रूपी मंदिर = ज्ञानदेव पाया, तुकाराम कळस!',
          bulletPoints: [
            'बहिणाबाई म्हणतात, "बहिणी फडकती ध्वजा" — मी या मंदिरावर धर्मध्वज फडकवत आहे.',
            'या अभंगातून महाराष्ट्रातील सर्व संतांच्या कार्याचा गौरव केला आहे.',
          ],
          narration:
            'दुसऱ्या अभंगात संत बहिणाबाईंनी भागवत धर्माची तुलना एका भव्य मंदिराशी केली आहे. या मंदिराचा पाया संत ज्ञानेश्वरांनी रचला, नामदेव-एकनाथांनी आधार दिला आणि संत तुकारामांनी त्यावर कळस चढवला.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 3,
          title: 'परीक्षा दृष्टीने प्रमुख शब्दार्थ व वैशिष्ट्ये',
          visualType: 'comparison',
          diagramNodes: [
            'आस = तीव्र इच्छा | भुकेलीवा = भुकेलेला',
            'तत्सम दृष्टांत: चकोर पक्षी व चंद्र',
            'रूपक रचना: पाया, किंकरा, खांब, कळस',
            'छंद: अभंग (भक्तीपर पारंपरिक रचना)',
          ],
          highlightFormula: 'नामदेव-एकनाथांचे कार्य = मंदिराचे भक्कम खांब व आवार',
          bulletPoints: [
            'तुकाराम महाराजांच्या अभंगातील प्रत्येक दृष्टांत स्वाध्यायात वारंवार विचारला जातो.',
            'संत बहिणाबाईंच्या अभंगातून संतांची कालानुक्रमे परंपरा समजते.',
          ],
          narration:
            'दोन्ही अभंगांमध्ये मराठी संत साहित्याची गोड भाषा व अभंग छंद पाहायला मिळतो. परीक्षेसाठी संतांचे योगदान दर्शवणारा तक्ता अचूक पाठ करावा.',
          audioDataUrl: null,
        },
        {
          sceneNumber: 4,
          title: 'स्वाध्याय व कृतीपत्रिका सराव',
          visualType: 'concept-flow',
          diagramNodes: [
            'तक्ता पूर्ण करा: संत व मंदिरातील भूमिका',
            'समानार्थी लिहा: चंद्र, आई, घर, मंदिर',
            'भावार्थ: "तुका म्हणे मज लागलीसे भूक"',
            'स्वमत: संतांच्या विचारांची आजची गरज',
          ],
          highlightFormula: 'अभंगाचा संदेश: भक्ती, समता व परस्परांवरील निरपेक्ष प्रेम',
          bulletPoints: [
            'रसग्रहण कृतीत अभंगाचा नेमका आशय व दृष्टांत उदाहरण द्या.',
            'संत तुकाराम व बहिणाबाई यांचा संदर्भ वेगळा स्पष्ट लिहा.',
          ],
          narration:
            'स्वाध्यायात विचारलेल्या तक्त्यात ज्ञानदेव पाया, नामदेव भिंती, एकनाथ खांब आणि तुकाराम कळस ही नावे अचूक लिहा. यामुळे तुम्हाला कृतीपत्रिकेत पूर्ण गुण मिळतील.',
          audioDataUrl: null,
        },
      ],
    },
  },
];

const HANDCRAFTED_MAP = new Map<string, PregeneratedLessonEntry>(
  HANDCRAFTED_LESSON_ENTRIES.map((entry) => [entry.chapterId, entry])
);

function shortenNode(text: string, max = 56): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

function buildChapterStudyLesson(
  book: Textbook,
  chapter: ChapterNote
): AIVideoLesson {
  const isHindi = book.id === 'hindi';
  const isMarathi = book.id === 'marathi';

  const defs = chapter.keyDefinitions ?? [];
  const concepts = chapter.coreConcepts ?? [];
  const formulas = chapter.formulasOrRules ?? [];
  const tips = chapter.giveReasonsOrTips ?? [];

  const firstConcept = concepts[0];
  const secondConcept = concepts[1] ?? concepts[0];

  // Scene 1: Overview & Key Terminology
  const scene1Nodes =
    defs.length > 0
      ? defs.slice(0, 4).map((d) => shortenNode(`${d.term}: ${d.definition}`))
      : (firstConcept?.points ?? [chapter.overview])
          .slice(0, 4)
          .map((p) => shortenNode(p));

  const scene1Highlight = defs[0]
    ? `${defs[0].term} — ${shortenNode(defs[0].definition, 72)}`
    : `${chapter.unitLabel} · ${chapter.studyMinutes} min core chapter`;

  const scene1Bullets = (firstConcept?.points ?? [chapter.overview]).slice(0, 2);

  // Scene 2: Core Concepts Breakdown
  const rawConceptPoints = concepts.flatMap((c) => c.points);
  const scene2Nodes =
    rawConceptPoints.length > 0
      ? rawConceptPoints.slice(0, 4).map((p) => shortenNode(p))
      : [shortenNode(chapter.overview)];

  const scene2Highlight = formulas[0]
    ? `${formulas[0].label}: ${formulas[0].expression}`
    : secondConcept?.heading
    ? `${secondConcept.heading}`
    : chapter.title;

  const scene2Bullets = (secondConcept?.points ?? rawConceptPoints).slice(0, 3);

  // Scene 3: Comparison OR Formulas & Rules
  let scene3Title = isHindi
    ? 'महत्वपूर्ण नियम एवं मुख्य अंतर'
    : isMarathi
    ? 'महत्त्वाचे नियम व मुख्य फरक'
    : 'Key Rules, Formulas & Distinctions';
  let scene3VisualType: AIVideoScene['visualType'] = 'formula-derivation';
  let scene3Nodes: string[] = [];
  let scene3Highlight = '';
  let scene3Bullets: string[] = [];

  if (chapter.comparison && chapter.comparison.rows.length > 0) {
    scene3Title = chapter.comparison.title;
    scene3VisualType = 'comparison';
    scene3Nodes = chapter.comparison.rows
      .slice(0, 4)
      .map(([left, right]) =>
        shortenNode(
          `${chapter.comparison!.leftHeading}: ${left} vs ${right}`
        )
      );
    scene3Highlight = `${chapter.comparison.leftHeading}  ↔  ${chapter.comparison.rightHeading}`;
    scene3Bullets = chapter.comparison.rows
      .slice(0, 2)
      .map(([l, r]) => `${l} — whereas ${r}`);
  } else if (formulas.length > 0) {
    scene3Nodes = formulas
      .slice(0, 4)
      .map((f) => shortenNode(`${f.label}: ${f.expression}`));
    scene3Highlight = formulas
      .slice(0, 2)
      .map((f) => `${f.label}: ${f.expression}`)
      .join('  |  ');
    scene3Bullets = formulas
      .slice(0, 3)
      .map((f) => (f.note ? `${f.label} — ${f.note}` : `${f.label}: ${f.expression}`));
  } else {
    scene3VisualType = 'concept-flow';
    scene3Nodes = rawConceptPoints
      .slice(2, 6)
      .concat(rawConceptPoints.slice(0, Math.max(0, 4 - rawConceptPoints.slice(2, 6).length)))
      .slice(0, 4)
      .map((p) => shortenNode(p));
    scene3Highlight = defs[1]
      ? `${defs[1].term}: ${shortenNode(defs[1].definition, 64)}`
      : chapter.unitLabel;
    scene3Bullets = rawConceptPoints.slice(0, 2);
  }

  // Scene 4: Swadhyay, Exam Reasons & Quick Check
  const scene4Nodes = [
    ...tips.slice(0, 3).map((t) => shortenNode(t.prompt)),
    ...(chapter.practiceCheck
      ? [shortenNode(`Practice Check: ${chapter.practiceCheck.prompt}`)]
      : []),
  ].slice(0, 4);

  if (scene4Nodes.length === 0) {
    scene4Nodes.push(shortenNode(`Revise ${chapter.title} textbook exercise`));
  }

  const scene4Highlight = tips[0]
    ? shortenNode(`${tips[0].prompt}: ${tips[0].explanation}`, 88)
    : chapter.practiceCheck
    ? shortenNode(chapter.practiceCheck.explanation, 88)
    : `Complete ${chapter.title} Swadhyay & Quick Check`;

  const scene4Bullets =
    tips.length > 0
      ? tips.slice(0, 2).map((t) => `${t.prompt} — ${t.explanation}`)
      : [chapter.overview];

  const scene1Title = isHindi
    ? `पाठ परिचय एवं शब्दार्थ — ${chapter.title}`
    : isMarathi
    ? `प्रस्तावना व मुख्य शब्दार्थ — ${chapter.title}`
    : `Introduction & Key Terms: ${chapter.title}`;

  const scene2Title = isHindi
    ? firstConcept?.heading || 'मुख्य संकल्पनाएँ व भावार्थ'
    : isMarathi
    ? firstConcept?.heading || 'मुख्य मुद्दे व सविस्तर आशय'
    : firstConcept?.heading || `Core Concepts in ${chapter.title}`;

  const scene4Title = isHindi
    ? 'स्वाध्याय एवं परीक्षा तैयारी टिप्स'
    : isMarathi
    ? 'स्वाध्याय व परीक्षा तयारी मुद्दे'
    : 'Exam Answers, Reasons & Revision Tips';

  const scene1Narration = chapter.overview;
  const scene2Narration =
    scene2Bullets.join(' ') || chapter.overview;
  const scene3Narration =
    scene3Bullets.join(' ') || scene1Narration;
  const scene4Narration =
    tips[0]?.explanation ||
    chapter.practiceCheck?.explanation ||
    scene1Narration;

  return {
    lessonTitle: `Ch ${chapter.chapterNumber}: ${chapter.title}`,
    summaryCaption: shortenNode(chapter.overview, 110),
    subjectTitle: book.title,
    isPreGenerated: true,
    scenes: [
      {
        sceneNumber: 1,
        title: scene1Title,
        visualType: 'concept-flow',
        diagramNodes: scene1Nodes,
        highlightFormula: scene1Highlight,
        bulletPoints: scene1Bullets,
        narration: scene1Narration,
        audioDataUrl: null,
      },
      {
        sceneNumber: 2,
        title: scene2Title,
        visualType: formulas.length > 0 ? 'formula-derivation' : 'concept-flow',
        diagramNodes: scene2Nodes,
        highlightFormula: scene2Highlight,
        bulletPoints: scene2Bullets,
        narration: scene2Narration,
        audioDataUrl: null,
      },
      {
        sceneNumber: 3,
        title: scene3Title,
        visualType: scene3VisualType,
        diagramNodes: scene3Nodes,
        highlightFormula: scene3Highlight,
        bulletPoints: scene3Bullets,
        narration: scene3Narration,
        audioDataUrl: null,
      },
      {
        sceneNumber: 4,
        title: scene4Title,
        visualType: 'example-walkthrough',
        diagramNodes: scene4Nodes,
        highlightFormula: scene4Highlight,
        bulletPoints: scene4Bullets,
        narration: scene4Narration,
        audioDataUrl: null,
      },
    ],
  };
}

export const PREGENERATED_LESSON_ENTRIES: PregeneratedLessonEntry[] =
  TEXTBOOKS.flatMap((book) =>
    book.chapters.map((chapter) => {
      const curated = HANDCRAFTED_MAP.get(chapter.id);
      if (curated) return curated;
      return {
        chapterId: chapter.id,
        subjectId: book.id,
        chapterNumber: chapter.chapterNumber,
        topicLabel: `Ch ${chapter.chapterNumber}: ${chapter.title}`,
        lesson: buildChapterStudyLesson(book, chapter),
      };
    })
  );

export const PREGENERATED_AI_LESSONS: Record<string, AIVideoLesson> = Object.fromEntries(
  PREGENERATED_LESSON_ENTRIES.map((entry) => [entry.chapterId, entry.lesson])
);

