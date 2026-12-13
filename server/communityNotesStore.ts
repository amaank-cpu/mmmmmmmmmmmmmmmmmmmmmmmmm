import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type {
  CommunityNote,
  CommunityNoteCategory,
  SubjectId,
} from '../src/types/curriculum';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '..', '.data');
const DATA_FILE = path.join(DATA_DIR, 'community-notes.json');

const VALID_SUBJECTS: SubjectId[] = [
  'science',
  'algebra',
  'geometry',
  'history-civics',
  'geography',
  'english',
  'hindi',
  'marathi',
];

const VALID_CATEGORIES: CommunityNoteCategory[] = [
  'Summary',
  'Mnemonic / Trick',
  'Solved Example',
  'Exam Tip',
];

const SEEDED_COMMUNITY_NOTES: CommunityNote[] = [
  {
    id: 'seed-sci1-1',
    subjectId: 'science',
    chapterId: 'sci-1',
    authorName: 'Aarav Kulkarni',
    authorSessionId: 'seed-community',
    title: 'Kinematic Equations Cheat Sheet (u, v, a, s, t)',
    category: 'Summary',
    content:
      'For numericals in Laws of Motion, always start by writing down "Given" values with SI units before picking a formula. Check whether the body starts from rest (u = 0) or comes to a stop (v = 0). Remember acceleration due to retardation is negative!',
    keyTakeaways: [
      '1st Equation: v = u + at (links velocity and time — no s)',
      '2nd Equation: s = ut + ½at² (links displacement and time — no v)',
      '3rd Equation: v² = u² + 2as (links velocity and displacement — no t)',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'],
    createdAt: '2026-11-18T10:15:00.000Z',
  },
  {
    id: 'seed-sci1-2',
    subjectId: 'science',
    chapterId: 'sci-1',
    authorName: 'Sneha Patil',
    authorSessionId: 'seed-community',
    title: 'Quick Trick to Remember Distance vs Displacement',
    category: 'Mnemonic / Trick',
    content:
      'Think of "Distance" as the odometer reading on a bike (it keeps increasing along any curved road, never zero if you moved). Think of "Displacement" as a straight crow-fly arrow from Start to Finish. If you walk 100 m round a circular track and return to start, Distance = 100 m but Displacement = 0 m.',
    keyTakeaways: [
      'Distance is scalar (magnitude only); Displacement is vector (magnitude + direction)',
      'Displacement ≤ Distance always',
      'Uniform circular motion has constant speed but changing velocity',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5'],
    createdAt: '2026-11-19T14:20:00.000Z',
  },
  {
    id: 'seed-sci1-3',
    subjectId: 'science',
    chapterId: 'sci-1',
    authorName: 'Rohan Deshmukh',
    authorSessionId: 'seed-community',
    title: '3-Mark Board Answer: Recoil of a Gun (3rd Law)',
    category: 'Exam Tip',
    content:
      'MSCERT examiners look for two specific points when explaining gun recoil: (1) Conservation of total momentum (initial momentum = 0), and (2) Action-reaction pair acting on two DIFFERENT bodies (bullet moves forward, gun experiences equal backward impulse). Always end with m₁v₁ + m₂v₂ = 0.',
    keyTakeaways: [
      'State Newton’s Third Law word-for-word first',
      'Mention action & reaction act simultaneously on different objects',
      'Show m₁v₁ = −m₂v₂ to explain why heavier gun has smaller recoil speed',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4'],
    createdAt: '2026-11-20T17:45:00.000Z',
  },
  {
    id: 'seed-sci2-1',
    subjectId: 'science',
    chapterId: 'sci-2',
    authorName: 'Meera Joshi',
    authorSessionId: 'seed-community',
    title: 'Zero Work, Positive Work & Negative Work Cases',
    category: 'Summary',
    content:
      'In W = F·s·cosθ, the angle θ between force F and displacement s decides everything! If θ = 0° (pushing a box forward), W is positive. If θ = 180° (friction or brakes opposing motion), W is negative. If θ = 90° (coolie carrying luggage horizontally against vertical gravity), cos 90° = 0 so W = 0.',
    keyTakeaways: [
      '1 Joule = 1 Newton × 1 metre; 1 erg = 1 dyne × 1 cm',
      '1 Joule = 10⁷ erg (frequently asked 1-mark MCQ)',
      '1 kWh = 3.6 × 10⁶ Joules (household electricity unit)',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
    createdAt: '2026-11-21T09:10:00.000Z',
  },
  {
    id: 'seed-sci2-2',
    subjectId: 'science',
    chapterId: 'sci-2',
    authorName: 'Kabir Sharma',
    authorSessionId: 'seed-community',
    title: 'Solved Numerical: Kinetic Energy Doubling Velocity',
    category: 'Solved Example',
    content:
      'Question: If the velocity of a car is doubled, how many times does its Kinetic Energy increase? Step 1: KE₁ = ½mv². Step 2: New velocity v₂ = 2v. Step 3: KE₂ = ½m(2v)² = 4 × (½mv²) = 4 × KE₁. Therefore, Kinetic Energy becomes 4 times!',
    keyTakeaways: [
      'KE depends on the SQUARE of velocity (v²)',
      'Doubling mass doubles KE; doubling velocity quadruples KE',
      'Free fall converts Potential Energy (mgh) smoothly into Kinetic Energy (½mv²)',
    ],
    upvotedBy: ['p1', 'p2', 'p3'],
    createdAt: '2026-11-22T11:30:00.000Z',
  },
  {
    id: 'seed-sci3-1',
    subjectId: 'science',
    chapterId: 'sci-3',
    authorName: 'Tanvi Pawar',
    authorSessionId: 'seed-community',
    title: 'Series vs Parallel Circuits Comparison Memory Hook',
    category: 'Mnemonic / Trick',
    content:
      'Remember "S-C" (Series = Same Current, voltage splits) and "P-V" (Parallel = Parallel Voltage stays same, current splits). In Series, effective resistance increases (R_s = R₁ + R₂); in Parallel, effective resistance is smaller than the smallest individual resistor!',
    keyTakeaways: [
      'Ammeter is always connected in Series (low resistance)',
      'Voltmeter is always connected in Parallel (high resistance)',
      'Domestic home wiring uses Parallel so each appliance gets 220V independently',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5'],
    createdAt: '2026-11-21T16:00:00.000Z',
  },
  {
    id: 'seed-sci5-1',
    subjectId: 'science',
    chapterId: 'sci-5',
    authorName: 'Pranav Gokhale',
    authorSessionId: 'seed-community',
    title: 'Indicators & pH Colour Chart for Practical & Theory',
    category: 'Exam Tip',
    content:
      'Litmus turns Blue → Red in Acid (remember "Acid = Red = Danger") and Red → Blue in Base ("Base = Blue"). Phenolphthalein stays colourless in acids and neutral solutions, and turns bright pink in bases. Methyl orange turns red in acid and yellow in base.',
    keyTakeaways: [
      'pH < 7 is Acidic, pH = 7 is Neutral (pure water), pH > 7 is Basic',
      'Strong acid + Strong base → Neutral salt (pH 7), e.g., HCl + NaOH → NaCl + H₂O',
      'Tooth decay starts when mouth pH drops below 5.5',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4'],
    createdAt: '2026-11-22T18:20:00.000Z',
  },
  {
    id: 'seed-alg1-1',
    subjectId: 'algebra',
    chapterId: 'alg-1',
    authorName: 'Nandini Rao',
    authorSessionId: 'seed-community',
    title: 'Roster vs Rule Method Step-by-Step Conversion',
    category: 'Solved Example',
    content:
      'Example: Convert B = {x | x is a letter in the word "MISSISSIPPI"} into Listing (Roster) method. Watch out for the cardinal trap! Never repeat elements inside curly braces. Correct Roster form: B = {M, I, S, P}, so n(B) = 4, NOT 11.',
    keyTakeaways: [
      'Elements in a set are never repeated and order does not matter',
      'Empty set Ø has n(Ø) = 0; {0} is a singleton set with n = 1, NOT empty!',
      'Number of subsets of a set with n elements is 2ⁿ',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
    createdAt: '2026-11-20T08:40:00.000Z',
  },
  {
    id: 'seed-alg1-2',
    subjectId: 'algebra',
    chapterId: 'alg-1',
    authorName: 'Devika More',
    authorSessionId: 'seed-community',
    title: 'Word Problem Formula: n(A ∪ B) Venn Diagram Trick',
    category: 'Mnemonic / Trick',
    content:
      'In hostel/school survey word problems ("students who like tea, coffee, or both"), always write: Total = Both + Only A + Only B + Neither. Or use n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Remember "At least one" means A ∪ B, while "Both" means A ∩ B.',
    keyTakeaways: [
      'Disjoint sets have A ∩ B = Ø, so n(A ∩ B) = 0',
      'Always draw a rough 2-circle Venn diagram to verify your subtraction',
      'Universal set U minus A gives complement A′',
    ],
    upvotedBy: ['p1', 'p2', 'p3'],
    createdAt: '2026-11-21T13:15:00.000Z',
  },
  {
    id: 'seed-alg3-1',
    subjectId: 'algebra',
    chapterId: 'alg-3',
    authorName: 'Siddharth Nair',
    authorSessionId: 'seed-community',
    title: 'Synthetic Division Checklist (Avoid Zero-Coefficient Traps)',
    category: 'Exam Tip',
    content:
      'Before writing coefficients in the top row of synthetic division, ALWAYS write the dividend in standard descending-power form AND index form! If x² is missing in (x³ − 5x + 2), write x³ + 0x² − 5x + 2 so the top row is [1, 0, −5, 2]. Missing the 0 is the #1 mistake in Practice Set 3.3.',
    keyTakeaways: [
      'Divisor (x − a) → use +a on the left; Divisor (x + a) → use −a',
      'Last number in bottom row is Remainder; earlier numbers give Quotient coefficients',
      'Factor Theorem: If p(a) = 0, then (x − a) is a factor of p(x)',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'],
    createdAt: '2026-11-22T15:50:00.000Z',
  },
  {
    id: 'seed-geo2-1',
    subjectId: 'geometry',
    chapterId: 'geo-2',
    authorName: 'Ishaan Sawant',
    authorSessionId: 'seed-community',
    title: 'F, Z, and C Letter Trick for Parallel Line Angles',
    category: 'Mnemonic / Trick',
    content:
      'When two parallel lines are cut by a transversal: Look for "F" shape → Corresponding Angles (equal). Look for "Z" shape → Alternate Interior Angles (equal). Look for "C" or "U" shape → Interior Angles on the same side (supplementary, sum = 180°).',
    keyTakeaways: [
      'Corresponding angles are congruent (F-pattern)',
      'Alternate angles are congruent (Z-pattern)',
      'Interior angles add up to 180° (C-pattern) — never mark them equal unless 90° each!',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5'],
    createdAt: '2026-11-19T19:00:00.000Z',
  },
  {
    id: 'seed-geo3-1',
    subjectId: 'geometry',
    chapterId: 'geo-3',
    authorName: 'Riya Bhosale',
    authorSessionId: 'seed-community',
    title: '30°-60°-90° and 45°-45°-90° Theorem Quick Reference',
    category: 'Summary',
    content:
      'For fast geometry proofs in Chapter 3: In a 30°-60°-90° triangle, side opposite 30° = ½ × Hypotenuse, and side opposite 60° = (√3 / 2) × Hypotenuse. In a 45°-45°-90° triangle, each perpendicular side = (1 / √2) × Hypotenuse.',
    keyTakeaways: [
      'Median to the hypotenuse of a right triangle = ½ × Hypotenuse',
      'Remote Interior Angle Theorem: Exterior angle = sum of two remote interior angles',
      '5 Congruence tests: SSS, SAS, ASA, SAA (AAS), and Hypotenuse-Side',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4'],
    createdAt: '2026-11-23T10:05:00.000Z',
  },
  {
    id: 'seed-hc1-1',
    subjectId: 'history-civics',
    chapterId: 'hc-1',
    authorName: 'Aditi Chavan',
    authorSessionId: 'seed-community',
    title: '4-Category Mind Map for Modern Indian Sources of History',
    category: 'Summary',
    content:
      'Organize Chapter 1 into 4 crisp pillars for concept-map questions: (1) Written Sources (newspapers like Kesari/Loksatta, PTI news agency, India Postage stamps, encyclopedias), (2) Material Sources (coins, museums, memorials, Cellular Jail), (3) Oral Sources (folk songs, Powadas, interviews), and (4) Audio-Visual Sources (Akashvani, Doordarshan, FTII documentaries).',
    keyTakeaways: [
      'Jal Cooper was an internationally acclaimed philatelist (postage stamps expert)',
      'Press Trust of India (PTI) has provided reliable primary reports since 1953',
      'Audio-visual media like Films Division capture real post-1960 events vividly',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4'],
    createdAt: '2026-11-21T12:10:00.000Z',
  },
  {
    id: 'seed-ps4-1',
    subjectId: 'history-civics',
    chapterId: 'ps-4',
    authorName: 'Omkar Kadam',
    authorSessionId: 'seed-community',
    title: '6 Principal Organs of the UN & Permanent Veto Members',
    category: 'Exam Tip',
    content:
      'Always double-check the 5 Permanent Members (P5) of the UN Security Council with Veto power: USA, UK, France, Russia, and China. Note that India contributes significantly to UN Peacekeeping Forces and is actively advocating for permanent Security Council reform.',
    keyTakeaways: [
      'UN founded on 24 October 1945 (San Francisco Charter)',
      '6 Organs: General Assembly, Security Council, ECOSOC, ICJ (The Hague), Secretariat, Trusteeship Council',
      'All 5 P5 members must agree (or abstain) for substantive Security Council resolutions',
    ],
    upvotedBy: ['p1', 'p2', 'p3'],
    createdAt: '2026-11-22T09:45:00.000Z',
  },
  {
    id: 'seed-geog2-1',
    subjectId: 'geography',
    chapterId: 'geog-2',
    authorName: 'Vaishnavi Jadhav',
    authorSessionId: 'seed-community',
    title: 'Block Mountains vs Fold Mountains + P, S, L Seismic Waves',
    category: 'Summary',
    content:
      'Compression forces push rock layers together to create Fold Mountains (Himalayas, Alps, Rockies). Tension pulls crust apart along fault lines so a central block rises to form Block Mountains (Black Forest, Meghalaya Plateau) or drops to form Rift Valleys (Narmada Rift Valley).',
    keyTakeaways: [
      'Primary (P) waves travel fastest through solid, liquid, and gas',
      'Secondary (S) waves travel only through solids (cannot pass outer liquid core)',
      'Surface (L) waves move along the crust and cause maximum earthquake destruction',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5'],
    createdAt: '2026-11-20T16:30:00.000Z',
  },
  {
    id: 'seed-eng1-1',
    subjectId: 'english',
    chapterId: 'eng-1',
    authorName: 'Zoya Shaikh',
    authorSessionId: 'seed-community',
    title: '5-Mark Poem Appreciation Template: "Life" by Charlotte Brontë',
    category: 'Exam Tip',
    content:
      'For the MSCERT 5-mark Appreciation question, cover all 5 points in sequence: (1) Title & Poet: "Life" by Charlotte Brontë. (2) Rhyme Scheme: abab. (3) Figures of Speech: Personification, Metaphor, Rhetorical Question ("O why lament its fall?"). (4) Theme: Life has both joy and sorrow, but hope helps us stay resilient. (5) Why I like it: Simple, uplifting message.',
    keyTakeaways: [
      'Write poem title and poet name cleanly in bullet or paragraph format',
      'Identify at least two figures of speech with quoted lines from the poem',
      'In "The Necklace", note irony: Mathilde worked 10 years to pay for an imitation necklace!',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
    createdAt: '2026-11-21T20:10:00.000Z',
  },
  {
    id: 'seed-hin1-1',
    subjectId: 'hindi',
    chapterId: 'hin-1',
    authorName: 'Aayush Verma',
    authorSessionId: 'seed-community',
    title: 'चाँदनी रात — सरल भावार्थ और कठिन शब्दों के अर्थ',
    category: 'Summary',
    content:
      'मैथिलीशरण गुप्त की कविता "चाँदनी रात" में पंचवटी की प्राकृतिक सुंदरता का मनमोहक वर्णन है। चंद्रमा की निर्मल किरणें जल और थल पर फैली हैं, पृथ्वी हरी घास की नोकों से अपनी प्रसन्नता प्रकट कर रही है, और शांत पवन चारों ओर सुगंध फैला रहा है।',
    keyTakeaways: [
      'पुलक = खुशी/रोमांच, वसुंधरा = पृथ्वी, अवनि = धरती',
      'पद्य विश्लेषण में प्रकृति के मानवीकरण (प्रकृति में मानवीय भाव) का उल्लेख ज़रूर करें',
      'मुद्दे: कवि का नाम, कविता का विषय, पसंद की पंक्तियाँ और संदेश',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4'],
    createdAt: '2026-11-22T14:00:00.000Z',
  },
  {
    id: 'seed-mar1-1',
    subjectId: 'marathi',
    chapterId: 'mar-1',
    authorName: 'Tejaswini Kulkarni',
    authorSessionId: 'seed-community',
    title: 'सर्वात्मका शिवसुंदरा — रसग्रहण व महत्त्वाचे शब्दार्थ',
    category: 'Exam Tip',
    content:
      'कवी कुसुमाग्रज (वि. वा. शिरवाडकर) यांनी या प्रार्थनेत ईश्वराकडे केवळ भौतिक सुखाची नाही, तर सत्य, ज्ञान, करुणा आणि संकटात धैर्य देण्याची मागणी केली आहे. "तिमिर" म्हणजे अंधार (अज्ञान) आणि "तेज" म्हणजे प्रकाश (ज्ञान).',
    keyTakeaways: [
      'काव्यसौंदर्य प्रश्नात कवींचे पूर्ण नाव (वि. वा. शिरवाडकर / कुसुमाग्रज) लिहा',
      'प्रमुख मूल्ये: सत्याची कास, नम्रता, आणि दुर्बलांबद्दल कणव',
      'समानार्थी शब्द: तिमिर = अंधार, पाषाण = दगड, वसुंधरा = पृथ्वी',
    ],
    upvotedBy: ['p1', 'p2', 'p3', 'p4', 'p5'],
    createdAt: '2026-11-23T08:50:00.000Z',
  },
];

let cachedNotes: CommunityNote[] | null = null;

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function saveNotesToDisk(notes: CommunityNote[]) {
  try {
    ensureDataDir();
    fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not persist community notes to disk:', err);
  }
}

export function loadCommunityNotes(): CommunityNote[] {
  if (cachedNotes) return cachedNotes;
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        cachedNotes = parsed as CommunityNote[];
        return cachedNotes;
      }
    }
  } catch (err) {
    console.warn('Failed reading community notes store, restoring defaults:', err);
  }
  cachedNotes = [...SEEDED_COMMUNITY_NOTES];
  saveNotesToDisk(cachedNotes);
  return cachedNotes;
}

export function getCommunityCountsByChapter(): Record<string, number> {
  const notes = loadCommunityNotes();
  const counts: Record<string, number> = {};
  for (const note of notes) {
    counts[note.chapterId] = (counts[note.chapterId] ?? 0) + 1;
  }
  return counts;
}

export interface CreateCommunityNoteInput {
  subjectId: string;
  chapterId: string;
  authorName: string;
  authorSessionId: string;
  title: string;
  category: string;
  content: string;
  keyTakeaways?: unknown;
}

export function createCommunityNote(
  input: CreateCommunityNoteInput
): { note?: CommunityNote; error?: string } {
  const subjectId = input.subjectId as SubjectId;
  if (!VALID_SUBJECTS.includes(subjectId)) {
    return { error: 'Invalid subject identifier.' };
  }

  const chapterId = String(input.chapterId ?? '').trim();
  if (!chapterId || chapterId.length > 40) {
    return { error: 'Valid chapter identifier is required.' };
  }

  const title = String(input.title ?? '').trim().slice(0, 110);
  if (title.length < 3) {
    return { error: 'Please enter a note title (at least 3 characters).' };
  }

  const content = String(input.content ?? '').trim().slice(0, 1400);
  if (content.length < 10) {
    return { error: 'Please write at least 10 characters in your shared note.' };
  }

  const authorName =
    String(input.authorName ?? '').trim().slice(0, 48) || 'Std IX Student';
  const authorSessionId =
    String(input.authorSessionId ?? '').trim().slice(0, 64) || 'anonymous';

  const category: CommunityNoteCategory = VALID_CATEGORIES.includes(
    input.category as CommunityNoteCategory
  )
    ? (input.category as CommunityNoteCategory)
    : 'Summary';

  const rawTakeaways = Array.isArray(input.keyTakeaways)
    ? input.keyTakeaways
    : [];
  const keyTakeaways = rawTakeaways
    .map((item) => String(item ?? '').trim().slice(0, 180))
    .filter(Boolean)
    .slice(0, 5);

  const note: CommunityNote = {
    id: `cn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    subjectId,
    chapterId,
    authorName,
    authorSessionId,
    title,
    category,
    content,
    keyTakeaways,
    upvotedBy: [authorSessionId],
    createdAt: new Date().toISOString(),
  };

  const notes = loadCommunityNotes();
  cachedNotes = [note, ...notes];
  saveNotesToDisk(cachedNotes);
  return { note };
}

export function toggleCommunityNoteUpvote(
  noteId: string,
  sessionId: string
): { note?: CommunityNote; error?: string } {
  const cleanSessionId = String(sessionId ?? '').trim().slice(0, 64);
  if (!cleanSessionId) {
    return { error: 'Session ID is required to upvote.' };
  }

  const notes = loadCommunityNotes();
  const idx = notes.findIndex((n) => n.id === noteId);
  if (idx === -1) {
    return { error: 'Community note not found.' };
  }

  const existing = notes[idx];
  const alreadyUpvoted = existing.upvotedBy.includes(cleanSessionId);
  const updated: CommunityNote = {
    ...existing,
    upvotedBy: alreadyUpvoted
      ? existing.upvotedBy.filter((id) => id !== cleanSessionId)
      : [...existing.upvotedBy, cleanSessionId],
  };

  const next = [...notes];
  next[idx] = updated;
  cachedNotes = next;
  saveNotesToDisk(cachedNotes);
  return { note: updated };
}

export function deleteCommunityNote(
  noteId: string,
  sessionId: string
): { deletedId?: string; error?: string; status?: number } {
  const cleanSessionId = String(sessionId ?? '').trim().slice(0, 64);
  const notes = loadCommunityNotes();
  const existing = notes.find((n) => n.id === noteId);
  if (!existing) {
    return { error: 'Community note not found.', status: 404 };
  }
  if (existing.authorSessionId !== cleanSessionId) {
    return {
      error: 'You can only remove community notes published from your session.',
      status: 403,
    };
  }
  cachedNotes = notes.filter((n) => n.id !== noteId);
  saveNotesToDisk(cachedNotes);
  return { deletedId: noteId };
}
