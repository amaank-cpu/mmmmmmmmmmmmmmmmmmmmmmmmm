import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Copy,
  ExternalLink,
  HelpCircle,
  PlayCircle,
  Printer,
  Search,
  Users,
  X,
} from 'lucide-react';
import { IMPORTANT_QUESTIONS } from '../data/importantQuestions';
import { TEXTBOOKS } from '../data/textbooks';
import { VIDEO_LECTURES } from '../data/videos';
import {
  PublishCommunityNotePayload,
  WsConnectionStatus,
} from '../hooks/useSharedNotesSession';
import {
  AIVideoLesson,
  ChapterNote,
  CommunityNote,
  SubjectId,
} from '../types/curriculum';
import { AIVideoLessonPlayer } from './AIVideoLessonPlayer';
import { ResilientImage } from './ResilientImage';
import { SharedNotesSession } from './SharedNotesSession';

interface NotesWorkspaceProps {
  activeSubjectId: SubjectId;
  activeChapterId: string;
  activeDeckTab: ChapterDeckTab;
  revisedChapterIds: string[];
  inProgressChapterIds: string[];
  bookmarkedChapterIds: string[];
  aiLessons: Record<string, AIVideoLesson>;
  aiGeneratingKey: string | null;
  aiErrors: Record<string, string>;
  communityNotes: CommunityNote[];
  communityCountsByChapter: Record<string, number>;
  activeSharedRooms: Record<string, number>;
  sharedSessionId: string;
  sharedPeerName: string;
  sharedWsStatus: WsConnectionStatus;
  sharedLoading: boolean;
  sharedError: string | null;
  onChangeDeckTab: (tab: ChapterDeckTab) => void;
  onUpdatePeerName: (name: string) => void;
  onPublishCommunityNote: (
    payload: PublishCommunityNotePayload
  ) => Promise<{ note?: CommunityNote; error?: string }>;
  onToggleCommunityUpvote: (noteId: string) => Promise<void>;
  onDeleteCommunityNote: (noteId: string) => Promise<{ error?: string }>;
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectChapter: (chapterId: string) => void;
  onJumpToChapter: (subjectId: SubjectId, chapterId: string) => void;
  onToggleRevised: (chapterId: string) => void;
  onToggleInProgress: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
  onOpenVideo: (videoId: string, subjectId: SubjectId) => void;
  onGenerateAILesson: (subjectId: SubjectId, chapter: ChapterNote) => void;
  onJumpToImportantQuestions: () => void;
  onBackToDashboard?: () => void;
}

export type ChapterDeckTab = 'notes' | 'shared' | 'video' | 'practice';

export function NotesWorkspace({
  activeSubjectId,
  activeChapterId,
  activeDeckTab,
  revisedChapterIds,
  inProgressChapterIds,
  bookmarkedChapterIds,
  aiLessons,
  aiGeneratingKey,
  aiErrors,
  communityNotes,
  communityCountsByChapter,
  activeSharedRooms,
  sharedSessionId,
  sharedPeerName,
  sharedWsStatus,
  sharedLoading,
  sharedError,
  onChangeDeckTab,
  onUpdatePeerName,
  onPublishCommunityNote,
  onToggleCommunityUpvote,
  onDeleteCommunityNote,
  onSelectSubject,
  onSelectChapter,
  onJumpToChapter,
  onToggleRevised,
  onToggleInProgress,
  onToggleBookmark,
  onOpenVideo,
  onGenerateAILesson,
  onJumpToImportantQuestions,
  onBackToDashboard,
}: NotesWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedChapterId, setCopiedChapterId] = useState<string | null>(null);
  const [videoSourceMode, setVideoSourceMode] = useState<'ai' | 'youtube'>('ai');
  const [selectedSubjectVideoId, setSelectedSubjectVideoId] = useState<string | null>(null);
  const [practiceChoice, setPracticeChoice] = useState<Record<string, number>>({});

  useEffect(() => {
    setSelectedSubjectVideoId(null);
  }, [activeSubjectId, activeChapterId]);

  const activeTextbook = useMemo(
    () => TEXTBOOKS.find((b) => b.id === activeSubjectId) ?? TEXTBOOKS[0],
    [activeSubjectId]
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeTextbook.chapters;
    return activeTextbook.chapters.filter((ch) => {
      const inTitle = ch.title.toLowerCase().includes(q);
      const inOverview = ch.overview.toLowerCase().includes(q);
      const inDefs = ch.keyDefinitions.some(
        (d) =>
          d.term.toLowerCase().includes(q) ||
          d.definition.toLowerCase().includes(q)
      );
      const inConcepts = ch.coreConcepts.some(
        (c) =>
          c.heading.toLowerCase().includes(q) ||
          c.points.some((p) => p.toLowerCase().includes(q))
      );
      return inTitle || inOverview || inDefs || inConcepts;
    });
  }, [activeTextbook, searchQuery]);

  const activeChapter: ChapterNote = useMemo(() => {
    const exact = activeTextbook.chapters.find((c) => c.id === activeChapterId);
    if (exact) return exact;
    return filteredChapters[0] ?? activeTextbook.chapters[0];
  }, [activeTextbook, activeChapterId, filteredChapters]);

  const activeIndex = activeTextbook.chapters.findIndex(
    (c) => c.id === activeChapter.id
  );
  const prevChapter =
    activeIndex > 0 ? activeTextbook.chapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex >= 0 && activeIndex < activeTextbook.chapters.length - 1
      ? activeTextbook.chapters[activeIndex + 1]
      : null;

  const isRevised = revisedChapterIds.includes(activeChapter.id);
  const isInProgress =
    !isRevised && inProgressChapterIds.includes(activeChapter.id);
  const isBookmarked = bookmarkedChapterIds.includes(activeChapter.id);

  // All curated YouTube videos belonging to the currently selected subject
  const subjectVideos = useMemo(() => {
    return VIDEO_LECTURES.filter((v) => v.subjectId === activeTextbook.id);
  }, [activeTextbook.id]);

  // Resolve matching video or subject playlist for the inline TopScorer Video tab
  const chapterVideo = useMemo(() => {
    if (selectedSubjectVideoId) {
      const picked = subjectVideos.find((v) => v.id === selectedSubjectVideoId);
      if (picked) return picked;
    }
    if (activeChapter.relatedVideoId) {
      const matched = subjectVideos.find(
        (v) => v.id === activeChapter.relatedVideoId
      );
      if (matched) return matched;
    }
    return subjectVideos[0] ?? VIDEO_LECTURES[0];
  }, [selectedSubjectVideoId, subjectVideos, activeChapter]);

  const chapterVideoEmbedSrc = useMemo(() => {
    if (chapterVideo.embedType === 'playlist') {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${chapterVideo.youtubeId}`;
    }
    return `https://www.youtube-nocookie.com/embed/${chapterVideo.youtubeId}?rel=0`;
  }, [chapterVideo]);

  // Resolve chapter practice item or subject fallback quick check
  const chapterPractice = useMemo(() => {
    if (activeChapter.practiceCheck) return activeChapter.practiceCheck;
    const subjectQ = IMPORTANT_QUESTIONS.find(
      (q) => q.subjectId === activeTextbook.id
    );
    if (subjectQ) return subjectQ.quickCheck;
    return IMPORTANT_QUESTIONS[0].quickCheck;
  }, [activeChapter, activeTextbook.id]);

  const handleCopyNotes = async () => {
    const lines: string[] = [
      `${activeTextbook.boardTitle} — Chapter ${activeChapter.chapterNumber}: ${activeChapter.title}`,
      '',
      `Overview: ${activeChapter.overview}`,
      '',
      'Key Definitions:',
      ...activeChapter.keyDefinitions.map((d) => `- ${d.term}: ${d.definition}`),
      '',
      'Core Concepts:',
      ...activeChapter.coreConcepts.flatMap((c) => [
        `${c.heading}:`,
        ...c.points.map((p) => `  • ${p}`),
      ]),
    ];

    if (activeChapter.formulasOrRules?.length) {
      lines.push(
        '',
        'Key Formulas / Rules:',
        ...activeChapter.formulasOrRules.map(
          (f) => `- ${f.label}: ${f.expression}${f.note ? ` (${f.note})` : ''}`
        )
      );
    }

    lines.push(
      '',
      'Exam Tips & Reasons:',
      ...activeChapter.giveReasonsOrTips.map(
        (t) => `- ${t.prompt}\n  ${t.explanation}`
      )
    );

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedChapterId(activeChapter.id);
      setTimeout(() => setCopiedChapterId(null), 2000);
    } catch {
      setCopiedChapterId(null);
    }
  };

  const selectedPracticeAnswer = practiceChoice[activeChapter.id];
  const hasAttemptedPractice = selectedPracticeAnswer !== undefined;
  const practiceIsCorrect =
    selectedPracticeAnswer === chapterPractice.correctIndex;

  return (
    <section
      id="notes-workspace"
      className="max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
            {onBackToDashboard && (
              <>
                <button
                  type="button"
                  onClick={onBackToDashboard}
                  className="text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Dashboard
                </button>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span>My Subjects</span>
            <span aria-hidden="true">/</span>
            <span className="text-slate-700 dark:text-slate-300">{activeTextbook.shortTitle}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
            {activeTextbook.title} — Chapters & Notes
          </h2>
        </div>

        {/* Search chapters/topics */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search in ${activeTextbook.shortTitle}...`}
            aria-label="Search chapters and concepts"
            className="w-full h-10 pl-10 pr-9 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Subject Switcher Bar */}
      <div
        role="tablist"
        aria-label="Switch MSCERT Class 9 Textbook"
        className="flex items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-x-auto mb-6"
      >
        {TEXTBOOKS.map((book) => {
          const selected = book.id === activeTextbook.id;
          const revisedCount = book.chapters.filter((ch) =>
            revisedChapterIds.includes(ch.id)
          ).length;
          return (
            <button
              key={book.id}
              role="tab"
              aria-selected={selected}
              type="button"
              onClick={() => {
                onSelectSubject(book.id);
                setSearchQuery('');
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                selected
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-700/60'
              }`}
            >
              <span>{book.shortTitle}</span>
              <span className="ml-1.5 font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                {revisedCount}/{book.chapters.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Balanced 2-Zone Notes Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Textbook Cover + Chapter Index */}
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors duration-150">
          <div className="h-32 overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 relative">
            <ResilientImage
              src={activeTextbook.coverImage}
              alt={`${activeTextbook.title} study illustration`}
              fallbackTitle={activeTextbook.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {activeTextbook.boardTitle} · {activeTextbook.medium}
            </p>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1">
              {activeTextbook.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {activeTextbook.description}
            </p>
          </div>

          <div className="max-h-[540px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {filteredChapters.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  No chapters matched "{searchQuery}"
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Show all {activeTextbook.chapters.length} chapters
                </button>
              </div>
            ) : (
              filteredChapters.map((chapter) => {
                const isSelected = chapter.id === activeChapter.id;
                const chRevised = revisedChapterIds.includes(chapter.id);
                const chInProgress =
                  !chRevised && inProgressChapterIds.includes(chapter.id);
                const chBookmarked = bookmarkedChapterIds.includes(chapter.id);
                const sharedCount = communityCountsByChapter[chapter.id] ?? 0;

                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => onSelectChapter(chapter.id)}
                    className={`w-full text-left px-4 py-3.5 transition-colors duration-150 flex items-start justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-700 ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-blue-950/50'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className="font-mono font-medium">
                          {String(chapter.chapterNumber).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.studyMinutes} min</span>
                        {chInProgress && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-blue-700 dark:text-blue-400 font-medium">
                              In progress
                            </span>
                          </>
                        )}
                        {sharedCount > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-blue-700 dark:text-blue-400 font-medium">
                              {sharedCount} shared
                            </span>
                          </>
                        )}
                      </div>
                      <p
                        className={`text-sm mt-0.5 leading-snug ${
                          isSelected
                            ? 'font-semibold text-blue-800 dark:text-blue-300'
                            : 'font-medium text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {chapter.title}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 pt-1">
                      {chBookmarked && (
                        <Bookmark
                          aria-label="Bookmarked"
                          className="w-4 h-4 text-amber-600 dark:text-amber-400 fill-amber-500"
                        />
                      )}
                      {chRevised ? (
                        <CheckCircle2
                          aria-label="Completed"
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                        />
                      ) : chInProgress ? (
                        <Clock3
                          aria-label="In progress"
                          className="w-4 h-4 text-blue-700 dark:text-blue-400"
                        />
                      ) : null}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Stage: Navneet TopScorer 3-Mode Chapter Study Deck */}
        <article className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 transition-colors duration-150">
          {/* Header & Action Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span className="font-medium text-blue-700 dark:text-blue-400">
                  {activeTextbook.shortTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.unitLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.studyMinutes} min read</span>
              </div>
              <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-slate-900 dark:text-slate-100 mt-1.5 leading-tight">
                {String(activeChapter.chapterNumber).padStart(2, '0')}.{' '}
                {activeChapter.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
              <button
                type="button"
                onClick={() => onToggleBookmark(activeChapter.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isBookmarked
                    ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    isBookmarked ? 'fill-amber-500 text-amber-600 dark:text-amber-400' : ''
                  }`}
                />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>

              <button
                type="button"
                onClick={() => onToggleInProgress(activeChapter.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isInProgress
                    ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <Clock3 className="w-3.5 h-3.5" />
                {isInProgress ? 'In Progress' : 'Mark In Progress'}
              </button>

              <button
                type="button"
                onClick={() => onToggleRevised(activeChapter.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isRevised
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isRevised ? 'Completed' : 'Mark Completed'}
              </button>

              <button
                type="button"
                onClick={handleCopyNotes}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedChapterId === activeChapter.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Notes
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                aria-label="Print chapter notes"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>
            </div>
          </div>

          {/* Navneet TopScorer 4-Tab Mode Switcher */}
          <div
            role="tablist"
            aria-label="Chapter study mode"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg my-5 no-print"
          >
            <button
              role="tab"
              aria-selected={activeDeckTab === 'notes'}
              type="button"
              onClick={() => onChangeDeckTab('notes')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeDeckTab === 'notes'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpenText className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
              Digest & Textual Notes
            </button>

            <button
              role="tab"
              aria-selected={activeDeckTab === 'shared'}
              type="button"
              onClick={() => onChangeDeckTab('shared')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeDeckTab === 'shared'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
              <span>Shared Notes</span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                · {communityCountsByChapter[activeChapter.id] ?? 0}
              </span>
            </button>

            <button
              role="tab"
              aria-selected={activeDeckTab === 'video'}
              type="button"
              onClick={() => onChangeDeckTab('video')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeDeckTab === 'video'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
              Video Explanation
            </button>

            <button
              role="tab"
              aria-selected={activeDeckTab === 'practice'}
              type="button"
              onClick={() => onChangeDeckTab('practice')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeDeckTab === 'practice'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
              Quick Practice Check
            </button>
          </div>

          {/* TAB 1: Digest & Textual Notes */}
          {activeDeckTab === 'notes' && (
            <div>
              {/* Overview */}
              <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Chapter Overview
                </h4>
                <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-[70ch]">
                  {activeChapter.overview}
                </p>
              </div>

              {/* Key Definitions */}
              <div className="py-6 border-b border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
                  Key Textbook Definitions & Glossary
                </h4>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {activeChapter.keyDefinitions.map((item) => (
                    <div key={item.term} className="space-y-1">
                      <dt className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.term}
                      </dt>
                      <dd className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Core Concepts */}
              <div className="py-6 border-b border-slate-200 dark:border-slate-800 space-y-5">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Core Textual Concepts & Summary
                </h4>
                {activeChapter.coreConcepts.map((block) => (
                  <div key={block.heading} className="space-y-2">
                    <h5 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {block.heading}
                    </h5>
                    <ul className="space-y-2 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed list-disc pl-5 max-w-[72ch]">
                      {block.points.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Formulas or Grammar Rules */}
              {activeChapter.formulasOrRules &&
                activeChapter.formulasOrRules.length > 0 && (
                  <div className="py-6 border-b border-slate-200 dark:border-slate-800">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
                      Essential Formulas, Rules & Grammar
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400">
                            <th className="py-2 pr-4">Item / Law</th>
                            <th className="py-2 pr-4">Expression / Rule</th>
                            <th className="py-2">Usage Note</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {activeChapter.formulasOrRules.map((row) => (
                            <tr key={row.label}>
                              <td className="py-3 pr-4 font-medium text-slate-800 dark:text-slate-200">
                                {row.label}
                              </td>
                              <td className="py-3 pr-4 font-mono text-xs sm:text-sm text-blue-800 dark:text-blue-400 font-medium">
                                {row.expression}
                              </td>
                              <td className="py-3 text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                                {row.note || '—'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

              {/* Comparison Table */}
              {activeChapter.comparison && (
                <div className="py-6 border-b border-slate-200 dark:border-slate-800">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4">
                    Distinguish Between: {activeChapter.comparison.title}
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800">
                          <th className="py-2.5 px-3 w-1/2">
                            {activeChapter.comparison.leftHeading}
                          </th>
                          <th className="py-2.5 px-3 w-1/2">
                            {activeChapter.comparison.rightHeading}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {activeChapter.comparison.rows.map(([left, right], i) => (
                          <tr key={i}>
                            <td className="py-3 px-3 text-slate-700 dark:text-slate-300 align-top">
                              {left}
                            </td>
                            <td className="py-3 px-3 text-slate-700 dark:text-slate-300 align-top">
                              {right}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Give Reasons & Swadhyay Notes */}
              <div className="pt-6 pb-2 space-y-4">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Swadhyay, Scientific Reasons & Exam Notes
                </h4>
                {activeChapter.giveReasonsOrTips.map((item) => (
                  <div
                    key={item.prompt}
                    className="bg-slate-50 dark:bg-slate-800/70 rounded-lg p-4 space-y-1.5"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.prompt}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Shared Notes Session (Collaborative Public Community Notes) */}
          {activeDeckTab === 'shared' && (
            <SharedNotesSession
              activeSubjectId={activeTextbook.id}
              activeSubjectTitle={activeTextbook.title}
              activeChapter={activeChapter}
              allNotes={communityNotes}
              countsByChapter={communityCountsByChapter}
              activeRooms={activeSharedRooms}
              sessionId={sharedSessionId}
              peerName={sharedPeerName}
              wsStatus={sharedWsStatus}
              isLoading={sharedLoading}
              serverError={sharedError}
              onUpdatePeerName={onUpdatePeerName}
              onPublishNote={onPublishCommunityNote}
              onToggleUpvote={onToggleCommunityUpvote}
              onDeleteNote={onDeleteCommunityNote}
              onJumpToChapter={onJumpToChapter}
            />
          )}

          {/* TAB 3: AI Explanation Video + Subject YouTube Lectures */}
          {activeDeckTab === 'video' && (
            <div className="space-y-5">
              {/* Toggle between AI Explanation Video and Subject YouTube Videos */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Video mode"
                  className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
                >
                  <button
                    type="button"
                    onClick={() => setVideoSourceMode('ai')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      videoSourceMode === 'ai'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {aiLessons[activeChapter.id]
                      ? 'AI Explanation Video · Ready'
                      : 'AI Explanation Video'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideoSourceMode('youtube')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      videoSourceMode === 'youtube'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    YouTube ({activeTextbook.shortTitle} · {subjectVideos.length})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenVideo(chapterVideo.id, activeTextbook.id)}
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Open All {activeTextbook.shortTitle} Videos in Video Library
                </button>
              </div>

              {videoSourceMode === 'ai' ? (
                <AIVideoLessonPlayer
                  lesson={aiLessons[activeChapter.id] ?? null}
                  isGenerating={aiGeneratingKey === activeChapter.id}
                  error={aiErrors[activeChapter.id] ?? null}
                  subjectTitle={activeTextbook.title}
                  chapterLabel={`Ch ${activeChapter.chapterNumber}: ${activeChapter.title}`}
                  onGenerate={() => onGenerateAILesson(activeTextbook.id, activeChapter)}
                />
              ) : (
                <>
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <iframe
                      key={chapterVideoEmbedSrc}
                      src={chapterVideoEmbedSrc}
                      title={chapterVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>

                  {/* All YouTube Videos for This Subject */}
                  {subjectVideos.length > 1 && (
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        All {activeTextbook.shortTitle} Lectures ({subjectVideos.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {subjectVideos.map((vid) => {
                          const isCurrent = vid.id === chapterVideo.id;
                          return (
                            <button
                              key={vid.id}
                              type="button"
                              onClick={() => setSelectedSubjectVideoId(vid.id)}
                              className={`text-left px-3 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 text-blue-900 dark:text-blue-200 font-semibold'
                                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                              }`}
                            >
                              <p className="truncate">{vid.title}</p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                {vid.channelName} · {vid.durationLabel}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-blue-700 dark:text-blue-400">
                          {chapterVideo.subjectName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{chapterVideo.channelName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{chapterVideo.durationLabel}</span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1">
                        {chapterVideo.title}
                      </h4>
                    </div>

                    <a
                      href={chapterVideo.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg whitespace-nowrap shrink-0"
                    >
                      Watch on YouTube
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        Topics Covered
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                        {chapterVideo.topicsCovered.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/70 rounded-lg p-4">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1">
                        Study Note
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {chapterVideo.lectureTakeaway}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 4: Quick Practice Check */}
          {activeDeckTab === 'practice' && (
            <div className="space-y-5">
              <div className="bg-slate-50 dark:bg-slate-800/70 rounded-xl p-5 space-y-4">
                <div>
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
                    Chapter Concept Verification
                  </p>
                  <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {chapterPractice.prompt}
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {chapterPractice.options.map((opt, idx) => {
                    const picked = selectedPracticeAnswer === idx;
                    const isRight = idx === chapterPractice.correctIndex;
                    let style =
                      'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-500';
                    if (hasAttemptedPractice) {
                      if (isRight) {
                        style =
                          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (picked && !isRight) {
                        style =
                          'bg-red-50 dark:bg-red-950/60 border-red-400 dark:border-red-700 text-red-900 dark:text-red-200 font-medium';
                      } else {
                        style =
                          'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setPracticeChoice((prev) => ({
                            ...prev,
                            [activeChapter.id]: idx,
                          }))
                        }
                        className={`text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${style}`}
                      >
                        <span className="font-mono text-xs mr-2 opacity-70">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {hasAttemptedPractice && (
                  <p
                    className={`text-sm font-medium ${
                      practiceIsCorrect
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {practiceIsCorrect ? 'Correct: ' : 'Concept Note: '}
                    {chapterPractice.explanation}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Ready for full board-pattern 2, 3, and 4 mark exam questions across all 8 textbooks?
                </p>
                <button
                  type="button"
                  onClick={onJumpToImportantQuestions}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open 15 Important Questions
                </button>
              </div>
            </div>
          )}

          {/* Previous / Next Chapter Navigation */}
          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 no-print">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 py-2 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-[200px] sm:max-w-xs">
                  Ch {prevChapter.chapterNumber}: {prevChapter.title}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.id)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 py-2 cursor-pointer ml-auto"
              >
                <span className="truncate max-w-[200px] sm:max-w-xs">
                  Ch {nextChapter.chapterNumber}: {nextChapter.title}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <span />
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
