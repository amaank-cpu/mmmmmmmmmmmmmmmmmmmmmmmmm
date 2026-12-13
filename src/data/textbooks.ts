import { Textbook } from '../types/curriculum';
import { ALGEBRA_CHAPTERS, GEOMETRY_CHAPTERS, SCIENCE_CHAPTERS } from './scienceAndMaths';
import { ENGLISH_UNITS, GEOGRAPHY_CHAPTERS, HISTORY_CIVICS_CHAPTERS } from './humanitiesAndEnglish';
import { HINDI_CHAPTERS, MARATHI_CHAPTERS } from './hindiAndMarathi';

export const TEXTBOOKS: Textbook[] = [
  {
    id: 'science',
    title: 'Science and Technology',
    shortTitle: 'Science',
    boardTitle: 'MSCERT Std. IX · Science & Technology',
    medium: 'English Medium',
    totalChapters: SCIENCE_CHAPTERS.length,
    accentHex: '#0284C7',
    coverImage: '/src/assets/images/subject_science_visual_1795681571739.jpg',
    description:
      'Complete 18-chapter study notes spanning Physics, Chemistry, Biology, Environmental Management, ICT, and Space Astronomy.',
    chapters: SCIENCE_CHAPTERS,
  },
  {
    id: 'algebra',
    title: 'Mathematics Part I (Algebra)',
    shortTitle: 'Algebra',
    boardTitle: 'MSCERT Std. IX · Mathematics Part I',
    medium: 'English Medium',
    totalChapters: ALGEBRA_CHAPTERS.length,
    accentHex: '#1D4ED8',
    coverImage: '/src/assets/images/subject_maths_visual_1795681572932.jpg',
    description:
      'All 7 chapters from Sets and Real Numbers through Polynomials, Ratio & Proportion, Linear Equations, Financial Planning, and Statistics.',
    chapters: ALGEBRA_CHAPTERS,
  },
  {
    id: 'geometry',
    title: 'Mathematics Part II (Geometry)',
    shortTitle: 'Geometry',
    boardTitle: 'MSCERT Std. IX · Mathematics Part II',
    medium: 'English Medium',
    totalChapters: GEOMETRY_CHAPTERS.length,
    accentHex: '#0F766E',
    coverImage: '/src/assets/images/subject_maths_visual_1795681572932.jpg',
    description:
      'All 9 chapters covering Proofs, Parallel Lines, Triangles, Constructions, Quadrilaterals, Circle, Trigonometry, and Mensuration.',
    chapters: GEOMETRY_CHAPTERS,
  },
  {
    id: 'history-civics',
    title: 'History and Political Science',
    shortTitle: 'History & Civics',
    boardTitle: 'MSCERT Std. IX · History & Political Science',
    medium: 'English Medium',
    totalChapters: HISTORY_CIVICS_CHAPTERS.length,
    accentHex: '#B45309',
    coverImage: '/src/assets/images/subject_humanities_visual_1795681572017.jpg',
    description:
      'Post-independence Modern Indian History (10 chapters) paired with International Relations, UN, Defence, and Foreign Policy (6 chapters).',
    chapters: HISTORY_CIVICS_CHAPTERS,
  },
  {
    id: 'geography',
    title: 'Geography',
    shortTitle: 'Geography',
    boardTitle: 'MSCERT Std. IX · Geography',
    medium: 'English Medium',
    totalChapters: GEOGRAPHY_CHAPTERS.length,
    accentHex: '#059669',
    coverImage: '/src/assets/images/subject_humanities_visual_1795681572017.jpg',
    description:
      'All 12 chapters covering Distributional Maps, Endogenetic & Exogenetic landforms, Precipitation, Sea Water, IDL, Economics, Trade, and Urbanisation.',
    chapters: GEOGRAPHY_CHAPTERS,
  },
  {
    id: 'english',
    title: 'English Kumarbharati',
    shortTitle: 'English',
    boardTitle: 'MSCERT Std. IX · English Kumarbharati',
    medium: 'First Language',
    totalChapters: ENGLISH_UNITS.length,
    accentHex: '#4338CA',
    coverImage: '/src/assets/images/subject_humanities_visual_1795681572017.jpg',
    description:
      'All 4 Kumarbharati units with prose summaries, complete poem appreciations, poetic devices, grammar rules, and board writing formats.',
    chapters: ENGLISH_UNITS,
  },
  {
    id: 'hindi',
    title: 'Hindi Lokbharati',
    shortTitle: 'Hindi',
    boardTitle: 'MSCERT Std. IX · हिंदी लोकभारती',
    medium: 'Second / Third Language',
    totalChapters: HINDI_CHAPTERS.length,
    accentHex: '#DC2626',
    coverImage: '/src/assets/images/subject_humanities_visual_1795681572017.jpg',
    description:
      'Complete Hindi Lokbharati notes across Pahali & Dusari Ikai poems, stories, Purak Pathan, ShabdArth, Vyakaran, and writing skills.',
    chapters: HINDI_CHAPTERS,
  },
  {
    id: 'marathi',
    title: 'Marathi Aksharbharati',
    shortTitle: 'Marathi',
    boardTitle: 'MSCERT Std. IX · मराठी अक्षरभारती',
    medium: 'Second Language',
    totalChapters: MARATHI_CHAPTERS.length,
    accentHex: '#C2410C',
    coverImage: '/src/assets/images/subject_humanities_visual_1795681572017.jpg',
    description:
      'Complete Marathi Aksharbharati notes covering prayers, Santvani Abhangas, prose lessons, Bhavarth, Vyakaran, and Upayojit Lekhan.',
    chapters: MARATHI_CHAPTERS,
  },
];
