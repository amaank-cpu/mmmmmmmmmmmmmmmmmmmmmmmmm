import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bookmark,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  FileQuestion,
  GraduationCap,
  Mic,
  MicOff,
  NotebookPen,
  PlayCircle,
  Plus,
  ShieldCheck,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import {
  BrowserNotificationPermission,
  StreakStats,
} from '../data/streakAndReminders';
import { TEXTBOOKS } from '../data/textbooks';
import {
  AchievementBadge,
  ChapterMilestoneStatus,
  SubjectId,
} from '../types/curriculum';
import { LearningPathVisualizer } from './LearningPathVisualizer';
import { ResilientImage } from './ResilientImage';
import { WorkspaceView } from './SidebarNav';
import { StudyStreakPanel } from './StudyStreakPanel';
import { TextbookSearchBar } from './TextbookSearchBar';

interface SpeechRecognitionResultAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionResultAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

export interface PersonalStudyNote {
  id: string;
  subjectLabel: string;
  text: string;
  createdAt: string;
}

interface TopSchoolDashboardProps {
  activeSubjectId: SubjectId;
  activeChapterId: string;
  revisedChapterIds: string[];
  inProgressChapterIds: string[];
  bookmarkedChapterIds: string[];
  masteredQuestionIds: number[];
  personalNotes: PersonalStudyNote[];
  achievements: AchievementBadge[];
  studyMinutes: number;
  streakStats: StreakStats;
  reminderEnabled: boolean;
  reminderIntervalHours: number;
  notificationPermission: BrowserNotificationPermission;
  reminderFeedback: string | null;
  comebackNudge: string | null;
  onDismissComebackNudge: () => void;
  onToggleReminder: () => void;
  onChangeReminderHours: (hours: number) => void;
  onSendTestNotification: () => void;
  onAddPersonalNote: (subjectLabel: string, text: string) => void;
  onDeletePersonalNote: (noteId: string) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenSubjectVideos: (subjectId: SubjectId) => void;
  onJumpToChapter: (subjectId: SubjectId, chapterId: string) => void;
  onOpenSharedNotesSession: (subjectId: SubjectId, chapterId?: string) => void;
  communityCountsBySubject: Record<string, number>;
  totalCommunityNotes: number;
  onSetChapterStatus: (
    chapterId: string,
    status: ChapterMilestoneStatus
  ) => void;
  onNavigateView: (view: WorkspaceView) => void;
  onStartPractice: () => void;
}

const BADGE_ICONS: Record<string, typeof Award> = {
  'first-step': Award,
  'frequent-reviewer': CalendarCheck,
  'chapter-master': GraduationCap,
  'question-ace': ShieldCheck,
  'board-exam-ready': Trophy,
  'active-note-taker': NotebookPen,
};

export function TopSchoolDashboard({
  activeSubjectId,
  activeChapterId,
  revisedChapterIds,
  inProgressChapterIds,
  bookmarkedChapterIds,
  masteredQuestionIds,
  personalNotes,
  achievements,
  studyMinutes,
  streakStats,
  reminderEnabled,
  reminderIntervalHours,
  notificationPermission,
  reminderFeedback,
  comebackNudge,
  onDismissComebackNudge,
  onToggleReminder,
  onChangeReminderHours,
  onSendTestNotification,
  onAddPersonalNote,
  onDeletePersonalNote,
  onOpenSubject,
  onOpenSubjectVideos,
  onJumpToChapter,
  onOpenSharedNotesSession,
  communityCountsBySubject,
  totalCommunityNotes,
  onSetChapterStatus,
  onNavigateView,
  onStartPractice,
}: TopSchoolDashboardProps) {
  const [noteSubject, setNoteSubject] = useState('Science');
  const [noteText, setNoteText] = useState('');
  const [isDictating, setIsDictating] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [dictationError, setDictationError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const unlockedBadgesCount = achievements.filter((a) => a.unlocked).length;

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors on unmount
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  const stopDictation = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setIsDictating(false);
    setInterimTranscript('');
  };

  const getDictationLang = (subject: string): string => {
    if (subject === 'Hindi') return 'hi-IN';
    if (subject === 'Marathi') return 'mr-IN';
    return 'en-IN';
  };

  const handleToggleDictation = () => {
    setDictationError(null);

    if (isDictating) {
      stopDictation();
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setDictationError(
        'Voice dictation is not supported in this browser. Please use Chrome or Edge, or type your note.'
      );
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = getDictationLang(noteSubject);

      recognition.onresult = (event) => {
        let finalChunk = '';
        let interimChunk = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? '';
          if (result.isFinal) {
            finalChunk += text;
          } else {
            interimChunk += text;
          }
        }

        if (finalChunk.trim()) {
          setNoteText((prev) => {
            const base = prev.trimEnd();
            const addition = finalChunk.trim();
            return base ? `${base} ${addition}` : addition;
          });
        }
        setInterimTranscript(interimChunk.trim());
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setDictationError(
            'Microphone access was blocked. Allow microphone permission in your browser settings to dictate notes.'
          );
        } else if (event.error === 'no-speech') {
          setDictationError('No speech detected. Please speak clearly into your microphone.');
        } else if (event.error !== 'aborted') {
          setDictationError(`Dictation stopped (${event.error}). Try again.`);
        }
        setIsDictating(false);
        setInterimTranscript('');
        recognitionRef.current = null;
      };

      recognition.onend = () => {
        setIsDictating(false);
        setInterimTranscript('');
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsDictating(true);
    } catch {
      setDictationError(
        'Could not start microphone dictation. Check microphone permissions and try again.'
      );
      setIsDictating(false);
    }
  };

  const totalChapters = TEXTBOOKS.reduce((acc, b) => acc + b.chapters.length, 0);
  const overallPercent = Math.round(
    (revisedChapterIds.length / totalChapters) * 100
  );

  const currentBook =
    TEXTBOOKS.find((b) => b.id === activeSubjectId) ?? TEXTBOOKS[0];
  const currentChapter =
    currentBook.chapters.find((c) => c.id === activeChapterId) ??
    currentBook.chapters[0];

  const bookmarkedEntries = TEXTBOOKS.flatMap((book) =>
    book.chapters
      .filter((ch) => bookmarkedChapterIds.includes(ch.id))
      .map((ch) => ({ book, ch }))
  );

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (isDictating) {
      stopDictation();
    }
    const combined = [noteText.trim(), interimTranscript.trim()]
      .filter(Boolean)
      .join(' ')
      .trim();
    if (!combined) return;
    onAddPersonalNote(noteSubject, combined);
    setNoteText('');
    setInterimTranscript('');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-[1200px] mx-auto">
      {/* Global Textbook Topic & Keyword Search */}
      <TextbookSearchBar
        revisedChapterIds={revisedChapterIds}
        onJumpToChapter={onJumpToChapter}
      />

      {/* Top School Welcome & Resume Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors duration-150">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">
              Maharashtra State Board · Standard IX Learning Desk (Direct Access)
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-tight [text-wrap:balance]">
              Welcome to Your Class 9 Study Hub
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed max-w-xl">
              Jump directly into all eight MSCERT textbooks without login — read chapter-wise textual notes, play embedded YouTube explanation videos, and test yourself with 15 board-pattern questions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onJumpToChapter(currentBook.id, currentChapter.id)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Resume: {currentBook.shortTitle} Ch {currentChapter.chapterNumber}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenSharedNotesSession(currentBook.id, currentChapter.id)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Users className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                Shared Notes ({totalCommunityNotes})
              </button>

              <button
                type="button"
                onClick={() => onNavigateView('videos')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                Video Library
              </button>

              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileQuestion className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                Self-Test 15 Qs
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[200px] border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
            <ResilientImage
              src="/src/assets/images/hero_mscert_study_1795681571063.jpg"
              alt="MSCERT Standard IX textbooks and study notebook"
              fallbackTitle="MSCERT Class 9 Study Desk"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 4-Column Quick Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50">
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500 dark:text-slate-400">Chapters Revised</p>
            <p className="font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 tabular-nums">
              {revisedChapterIds.length}/{totalChapters}{' '}
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                ({overallPercent}%)
              </span>
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500 dark:text-slate-400">15 Important Qs Mastered</p>
            <p className="font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 tabular-nums">
              {masteredQuestionIds.length}/15
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500 dark:text-slate-400">Study Minutes</p>
            <p className="font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 tabular-nums">
              {studyMinutes} min
            </p>
          </div>
          <div className="p-4 sm:px-6">
            <p className="text-xs text-slate-500 dark:text-slate-400">Pinned Bookmarks</p>
            <p className="font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5 tabular-nums">
              {bookmarkedEntries.length}
            </p>
          </div>
        </div>
      </div>

      {/* Daily Study Streak & Browser Push Reminder Panel */}
      <StudyStreakPanel
        streakStats={streakStats}
        reminderEnabled={reminderEnabled}
        reminderIntervalHours={reminderIntervalHours}
        notificationPermission={notificationPermission}
        reminderFeedback={reminderFeedback}
        comebackNudge={comebackNudge}
        onDismissComebackNudge={onDismissComebackNudge}
        onToggleReminder={onToggleReminder}
        onChangeReminderHours={onChangeReminderHours}
        onSendTestNotification={onSendTestNotification}
      />

      {/* My Subjects Course Pack Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              My Subjects (Std. IX)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Click any textbook to open its chapters, digest notes, video explanations, and practice checks
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateView('progress')}
            className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline self-start sm:self-auto cursor-pointer"
          >
            View 360° Progress Report
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEXTBOOKS.map((book) => {
            const revisedCount = book.chapters.filter((ch) =>
              revisedChapterIds.includes(ch.id)
            ).length;
            const pct = Math.round((revisedCount / book.chapters.length) * 100);
            return (
              <div
                key={book.id}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 rounded-xl p-4 transition-colors flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => onOpenSubject(book.id)}
                  className="text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${book.accentHex}1A`,
                        color: book.accentHex,
                      }}
                    >
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {book.chapters.length} ch
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
                    {book.boardTitle}
                  </p>
                </button>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {revisedCount}/{book.chapters.length} revised
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: book.accentHex,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenSubject(book.id)}
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      Notes
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenSharedNotesSession(book.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                      Shared
                      {(communityCountsBySubject[book.id] ?? 0) > 0 && (
                        <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                          ({communityCountsBySubject[book.id]})
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenSubjectVideos(book.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer"
                    >
                      <PlayCircle className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                      Videos
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subject Learning Path Roadmap */}
      <LearningPathVisualizer
        activeSubjectId={activeSubjectId}
        revisedChapterIds={revisedChapterIds}
        inProgressChapterIds={inProgressChapterIds}
        bookmarkedChapterIds={bookmarkedChapterIds}
        onJumpToChapter={onJumpToChapter}
        onSetChapterStatus={onSetChapterStatus}
      />

      {/* Study Achievements & Badges (Persisted via localStorage Progress) */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Study Achievements
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Earned automatically from your revised chapters, mastered questions, and saved notes
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
            {unlockedBadgesCount}/{achievements.length} Badges Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((badge) => {
            const Icon = BADGE_ICONS[badge.id] ?? Award;
            const pct = Math.min(
              100,
              Math.round((badge.progressCurrent / badge.progressTarget) * 100)
            );
            return (
              <div
                key={badge.id}
                className={`rounded-xl p-4 border transition-colors flex flex-col justify-between bg-white dark:bg-slate-900 ${
                  badge.unlocked
                    ? 'border-emerald-200 dark:border-emerald-800/80'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      badge.unlocked
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-sm font-bold truncate ${
                          badge.unlocked ? 'text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {badge.title}
                      </h3>
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                          badge.unlocked ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {badge.unlocked ? 'Unlocked' : badge.progressLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {badge.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        badge.unlocked ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-blue-600 dark:bg-blue-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom 2-Column Workspace Utility: Quick Doubt / Study Notepad + Bookmarked Chapters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Personal Doubt & Revision Notepad */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 transition-colors duration-150">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <NotebookPen className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                My Study Reminders & Doubt Notes
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
              {personalNotes.length} saved
            </span>
          </div>

          <form onSubmit={handleSaveNote} className="mt-4 space-y-2.5">
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                aria-label="Select subject for note"
                value={noteSubject}
                onChange={(e) => {
                  setNoteSubject(e.target.value);
                  if (isDictating) stopDictation();
                }}
                className="h-10 px-3 text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
              >
                {TEXTBOOKS.map((b) => (
                  <option key={b.id} value={b.shortTitle}>
                    {b.shortTitle}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={
                  interimTranscript
                    ? `${noteText}${noteText ? ' ' : ''}${interimTranscript}`
                    : noteText
                }
                onChange={(e) => {
                  setInterimTranscript('');
                  setNoteText(e.target.value);
                }}
                placeholder="Type or click Dictate to speak your reminder or doubt..."
                className="flex-1 h-10 px-3.5 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleToggleDictation}
                aria-pressed={isDictating}
                aria-label={
                  isDictating ? 'Stop voice dictation' : 'Dictate note with microphone'
                }
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 h-10 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isDictating
                    ? 'bg-red-50 dark:bg-red-950/50 border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/60'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {isDictating ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    Stop
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    Dictate
                  </>
                )}
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 h-10 text-xs font-semibold text-white bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Save Note
              </button>
            </div>

            {isDictating && (
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                Listening in{' '}
                {noteSubject === 'Hindi'
                  ? 'Hindi'
                  : noteSubject === 'Marathi'
                  ? 'Marathi'
                  : 'English'}{' '}
                — speak your study note clearly...
              </p>
            )}

            {dictationError && (
              <p className="text-xs font-medium text-red-700 dark:text-red-400">
                {dictationError}
              </p>
            )}
          </form>

          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {personalNotes.length === 0 ? (
              <p className="py-4 text-xs text-slate-500 dark:text-slate-400">
                No reminders saved yet. Jot down tough equations, Swadhyay questions, or homework tasks here—they stay saved in your browser.
              </p>
            ) : (
              personalNotes.map((note) => (
                <div
                  key={note.id}
                  className="py-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">
                        {note.subjectLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{note.createdAt}</span>
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 mt-0.5 leading-snug">
                      {note.text}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete study note"
                    onClick={() => onDeletePersonalNote(note.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pinned Bookmarks Quick Jump */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 transition-colors duration-150">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Pinned Chapters
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
              {bookmarkedEntries.length}
            </span>
          </div>

          {bookmarkedEntries.length === 0 ? (
            <div className="py-6 text-xs text-slate-600 dark:text-slate-400 leading-relaxed space-y-2">
              <p className="font-medium text-slate-800 dark:text-slate-200">
                No chapters pinned yet
              </p>
              <p>
                Open any textbook and click "Bookmark" on a chapter to keep it one click away on your dashboard.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 mt-2">
              {bookmarkedEntries.slice(0, 6).map(({ book, ch }) => (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => onJumpToChapter(book.id, ch.id)}
                    className="w-full text-left py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70 px-2 rounded-lg flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {book.shortTitle} · Ch {ch.chapterNumber}
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {ch.title}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
