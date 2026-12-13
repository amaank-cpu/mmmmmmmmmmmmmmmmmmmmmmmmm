export type SubjectId =
  | 'science'
  | 'algebra'
  | 'geometry'
  | 'history-civics'
  | 'geography'
  | 'english'
  | 'hindi'
  | 'marathi';

export interface NoteComparison {
  title: string;
  leftHeading: string;
  rightHeading: string;
  rows: Array<[string, string]>;
}

export interface ChapterPracticeItem {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterNote {
  id: string;
  chapterNumber: number;
  title: string;
  unitLabel: string;
  studyMinutes: number;
  overview: string;
  keyDefinitions: Array<{
    term: string;
    definition: string;
  }>;
  coreConcepts: Array<{
    heading: string;
    points: string[];
  }>;
  formulasOrRules?: Array<{
    label: string;
    expression: string;
    note?: string;
  }>;
  giveReasonsOrTips: Array<{
    prompt: string;
    explanation: string;
  }>;
  comparison?: NoteComparison;
  relatedVideoId?: string;
  practiceCheck?: ChapterPracticeItem;
}

export interface Textbook {
  id: SubjectId;
  title: string;
  shortTitle: string;
  boardTitle: string;
  medium: string;
  totalChapters: number;
  accentHex: string;
  coverImage: string;
  description: string;
  chapters: ChapterNote[];
}

export interface ImportantQuestion {
  id: number;
  subjectId: SubjectId;
  subjectName: string;
  chapterTitle: string;
  marks: 2 | 3 | 4;
  questionType:
    | 'Numerical'
    | 'Theorem / Proof'
    | 'Short Note'
    | 'Give Scientific Reason'
    | 'Long Answer'
    | 'Appreciation'
    | 'Swadhyay / Bhavarth';
  question: string;
  subParts?: string[];
  modelAnswer: string[];
  examinerTip: string;
  quickCheck: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface VideoLecture {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  chapterNumber: number;
  chapterTitle: string;
  title: string;
  channelName: string;
  durationLabel: string;
  embedType: 'video' | 'playlist';
  youtubeId: string;
  youtubeUrl: string;
  topicsCovered: string[];
  lectureTakeaway: string;
}

export interface AIVideoScene {
  sceneNumber: number;
  title: string;
  visualType:
    | 'concept-flow'
    | 'formula-derivation'
    | 'comparison'
    | 'example-walkthrough';
  diagramNodes: string[];
  highlightFormula: string;
  bulletPoints: string[];
  narration: string;
  audioDataUrl: string | null;
}

export interface AIVideoLesson {
  lessonTitle: string;
  summaryCaption: string;
  subjectTitle: string;
  scenes: AIVideoScene[];
  isPreGenerated?: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressCurrent: number;
  progressTarget: number;
  progressLabel: string;
}

export type CommunityNoteCategory =
  | 'Summary'
  | 'Mnemonic / Trick'
  | 'Solved Example'
  | 'Exam Tip';

export interface CommunityNote {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  authorName: string;
  authorSessionId: string;
  title: string;
  category: CommunityNoteCategory;
  content: string;
  keyTakeaways: string[];
  upvotedBy: string[];
  createdAt: string;
}

export type ChapterMilestoneStatus = 'not-started' | 'in-progress' | 'completed';
