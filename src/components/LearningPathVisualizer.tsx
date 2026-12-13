import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock3,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { TEXTBOOKS } from '../data/textbooks';
import {
  ChapterMilestoneStatus,
  ChapterNote,
  SubjectId,
} from '../types/curriculum';

interface LearningPathVisualizerProps {
  activeSubjectId: SubjectId;
  revisedChapterIds: string[];
  inProgressChapterIds: string[];
  bookmarkedChapterIds: string[];
  onJumpToChapter: (subjectId: SubjectId, chapterId: string) => void;
  onSetChapterStatus: (
    chapterId: string,
    status: ChapterMilestoneStatus
  ) => void;
}

type PathFilter = 'all' | 'in-progress' | 'completed' | 'remaining';

export function LearningPathVisualizer({
  activeSubjectId,
  revisedChapterIds,
  inProgressChapterIds,
  bookmarkedChapterIds,
  onJumpToChapter,
  onSetChapterStatus,
}: LearningPathVisualizerProps) {
  const [selectedSubjectId, setSelectedSubjectId] =
    useState<SubjectId>(activeSubjectId);
  const [filterMode, setFilterMode] = useState<PathFilter>('all');
  const [expandedAll, setExpandedAll] = useState(false);

  const selectedBook = useMemo(
    () =>
      TEXTBOOKS.find((b) => b.id === selectedSubjectId) ?? TEXTBOOKS[0],
    [selectedSubjectId]
  );

  const completedSet = useMemo(
    () => new Set(revisedChapterIds),
    [revisedChapterIds]
  );
  const inProgressSet = useMemo(
    () =>
      new Set(
        inProgressChapterIds.filter((id) => !completedSet.has(id))
      ),
    [inProgressChapterIds, completedSet]
  );
  const bookmarkedSet = useMemo(
    () => new Set(bookmarkedChapterIds),
    [bookmarkedChapterIds]
  );

  const getStatus = (chapterId: string): ChapterMilestoneStatus => {
    if (completedSet.has(chapterId)) return 'completed';
    if (inProgressSet.has(chapterId)) return 'in-progress';
    return 'not-started';
  };

  const totalChapters = selectedBook.chapters.length;
  const completedCount = selectedBook.chapters.filter((ch) =>
    completedSet.has(ch.id)
  ).length;
  const inProgressChapters = selectedBook.chapters.filter((ch) =>
    inProgressSet.has(ch.id)
  );
  const inProgressCount = inProgressChapters.length;
  const notStartedChapters = selectedBook.chapters.filter(
    (ch) => !completedSet.has(ch.id) && !inProgressSet.has(ch.id)
  );
  const remainingChapters = selectedBook.chapters.filter(
    (ch) => !completedSet.has(ch.id)
  );
  const remainingCount = remainingChapters.length;
  const remainingMinutes = remainingChapters.reduce(
    (sum, ch) => sum + ch.studyMinutes,
    0
  );

  const completedPct = Math.round((completedCount / totalChapters) * 100);
  const inProgressPct = Math.round((inProgressCount / totalChapters) * 100);
  const coveredPct = Math.min(100, completedPct + inProgressPct);

  // Next milestone prefers the first in-progress chapter, then the first not-started chapter
  const nextUpChapter: ChapterNote | null =
    inProgressChapters[0] ?? notStartedChapters[0] ?? null;

  const filteredChapters = useMemo(() => {
    if (filterMode === 'in-progress') return inProgressChapters;
    if (filterMode === 'completed') {
      return selectedBook.chapters.filter((ch) => completedSet.has(ch.id));
    }
    if (filterMode === 'remaining') return remainingChapters;
    return selectedBook.chapters;
  }, [
    filterMode,
    inProgressChapters,
    remainingChapters,
    selectedBook.chapters,
    completedSet,
  ]);

  const DEFAULT_VISIBLE_COUNT = 6;
  const canCollapse = filteredChapters.length > DEFAULT_VISIBLE_COUNT;
  const visibleChapters = useMemo(() => {
    if (!canCollapse || expandedAll) return filteredChapters;

    // Anchor window around the next active or in-progress milestone
    if (filterMode === 'all' && nextUpChapter) {
      const nextIdx = filteredChapters.findIndex(
        (ch) => ch.id === nextUpChapter.id
      );
      if (nextIdx > 1) {
        const start = Math.max(
          0,
          Math.min(nextIdx - 1, filteredChapters.length - DEFAULT_VISIBLE_COUNT)
        );
        return filteredChapters.slice(start, start + DEFAULT_VISIBLE_COUNT);
      }
    }

    return filteredChapters.slice(0, DEFAULT_VISIBLE_COUNT);
  }, [canCollapse, expandedAll, filteredChapters, filterMode, nextUpChapter]);

  const cycleMilestoneStatus = (chapterId: string) => {
    const current = getStatus(chapterId);
    if (current === 'not-started') {
      onSetChapterStatus(chapterId, 'in-progress');
    } else if (current === 'in-progress') {
      onSetChapterStatus(chapterId, 'completed');
    } else {
      onSetChapterStatus(chapterId, 'not-started');
    }
  };

  return (
    <section
      aria-label="Subject Learning Path Visualizer"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors duration-150"
    >
      {/* Section Header & Status Filter */}
      <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Visual Learning Path & Syllabus Coverage
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Mark chapters as In Progress or Completed across every subject to track your MSCERT syllabus roadmap
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter roadmap milestones"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start lg:self-auto"
        >
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              filterMode === 'all'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All ({totalChapters})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('in-progress')}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              filterMode === 'in-progress'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            In Progress ({inProgressCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('completed')}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              filterMode === 'completed'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Completed ({completedCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('remaining')}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              filterMode === 'remaining'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Remaining ({remainingCount})
          </button>
        </div>
      </div>

      {/* Subject Milestone Tabs with Stacked Coverage Bars (Completed + In Progress) */}
      <div
        role="tablist"
        aria-label="Select subject roadmap"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800"
      >
        {TEXTBOOKS.map((book) => {
          const done = book.chapters.filter((ch) =>
            completedSet.has(ch.id)
          ).length;
          const activeProg = book.chapters.filter((ch) =>
            inProgressSet.has(ch.id)
          ).length;
          const donePct = (done / book.chapters.length) * 100;
          const progPct = (activeProg / book.chapters.length) * 100;
          const isSelected = book.id === selectedBook.id;

          return (
            <button
              key={book.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedSubjectId(book.id);
                setExpandedAll(false);
              }}
              className={`text-left px-3.5 py-3 transition-colors cursor-pointer relative ${
                isSelected
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span
                  className={`text-xs truncate ${
                    isSelected
                      ? 'font-bold text-blue-800 dark:text-blue-300'
                      : 'font-medium'
                  }`}
                >
                  {book.shortTitle}
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                  {done}/{book.chapters.length}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
                {donePct > 0 && (
                  <div
                    className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                    style={{ width: `${donePct}%` }}
                  />
                )}
                {progPct > 0 && (
                  <div
                    className="h-full bg-blue-600 dark:bg-blue-400 transition-all duration-300"
                    style={{ width: `${progPct}%` }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Subject Syllabus Coverage Summary & Horizontal Visual Path Track */}
      <div className="px-5 sm:px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {selectedBook.title}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                {completedCount} completed ({completedPct}%)
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-blue-700 dark:text-blue-400 font-medium">
                {inProgressCount} in progress
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {remainingCount === 0
                  ? 'Full syllabus completed'
                  : `${notStartedChapters.length} not started · ~${remainingMinutes} min remaining`}
              </span>
            </div>

            {/* Stacked Progress Track */}
            <div className="flex items-center gap-3">
              <div className="h-2.5 flex-1 max-w-lg bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                {completedPct > 0 && (
                  <div
                    className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                    style={{ width: `${completedPct}%` }}
                  />
                )}
                {inProgressPct > 0 && (
                  <div
                    className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
                    style={{ width: `${inProgressPct}%` }}
                  />
                )}
              </div>
              <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                {coveredPct}% active/done
              </span>
            </div>
          </div>

          {nextUpChapter ? (
            <button
              type="button"
              onClick={() => onJumpToChapter(selectedBook.id, nextUpChapter.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
            >
              {getStatus(nextUpChapter.id) === 'in-progress'
                ? `Continue Ch ${nextUpChapter.chapterNumber}`
                : `Start Ch ${nextUpChapter.chapterNumber}`}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
              All {totalChapters} chapters completed
            </span>
          )}
        </div>

        {/* Horizontal Visual Node Path for All Chapters in Selected Subject */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Chapter Milestone Path (click any node to open chapter)
            </p>
            <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Completed</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                <span>In Progress</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-slate-400 dark:border-slate-500 inline-block" />
                <span>Not Started</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1.5">
            {selectedBook.chapters.map((ch, idx) => {
              const status = getStatus(ch.id);
              const isLast = idx === selectedBook.chapters.length - 1;
              return (
                <div key={ch.id} className="flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={() => onJumpToChapter(selectedBook.id, ch.id)}
                    title={`Ch ${ch.chapterNumber}: ${ch.title} (${
                      status === 'completed'
                        ? 'Completed'
                        : status === 'in-progress'
                        ? 'In Progress'
                        : 'Not Started'
                    })`}
                    className={`group flex flex-col items-center gap-1 px-1.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      status === 'in-progress'
                        ? 'bg-blue-50/70 dark:bg-blue-950/40'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                        status === 'completed'
                          ? 'bg-emerald-600 text-white'
                          : status === 'in-progress'
                          ? 'bg-blue-700 text-white ring-2 ring-blue-200 dark:ring-blue-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 group-hover:border-blue-500'
                      }`}
                    >
                      {status === 'completed' ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : status === 'in-progress' ? (
                        <Clock3 className="w-3.5 h-3.5" />
                      ) : (
                        String(ch.chapterNumber).padStart(2, '0')
                      )}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 tabular-nums">
                      Ch {ch.chapterNumber}
                    </span>
                  </button>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`w-4 sm:w-6 h-0.5 mx-0.5 rounded-full ${
                        status === 'completed'
                          ? 'bg-emerald-400 dark:bg-emerald-600'
                          : status === 'in-progress'
                          ? 'bg-blue-400 dark:bg-blue-600'
                          : 'bg-slate-200 dark:bg-slate-700'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Connected Chapter Milestones List */}
      {visibleChapters.length === 0 ? (
        <div className="p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {filterMode === 'in-progress'
              ? `No chapters currently marked In Progress in ${selectedBook.shortTitle}`
              : filterMode === 'completed'
              ? `No chapters completed in ${selectedBook.shortTitle} yet`
              : `All ${selectedBook.shortTitle} milestones completed`}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Switch to "All ({totalChapters})" above or open any chapter to begin tracking progress.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {visibleChapters.map((ch, idx) => {
            const status = getStatus(ch.id);
            const isCompleted = status === 'completed';
            const isInProgress = status === 'in-progress';
            const isNextUp = nextUpChapter?.id === ch.id;
            const isBookmarked = bookmarkedSet.has(ch.id);
            const isLastVisible = idx === visibleChapters.length - 1;

            return (
              <div
                key={ch.id}
                className={`px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                  isInProgress
                    ? 'bg-blue-50/45 dark:bg-blue-950/30'
                    : isNextUp
                    ? 'bg-slate-50/80 dark:bg-slate-800/40'
                    : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Interactive 3-State Milestone Node & Connector */}
                  <div className="relative flex flex-col items-center shrink-0">
                    <button
                      type="button"
                      onClick={() => cycleMilestoneStatus(ch.id)}
                      aria-label={`Cycle status for Chapter ${ch.chapterNumber} (currently ${status})`}
                      title="Click to cycle: Not Started → In Progress → Completed"
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                        isCompleted
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : isInProgress
                          ? 'bg-blue-700 text-white ring-4 ring-blue-100 dark:ring-blue-900/70 hover:bg-blue-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:text-blue-700 dark:hover:text-blue-400'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4" />
                      ) : isInProgress ? (
                        <Clock3 className="w-4 h-4" />
                      ) : (
                        String(ch.chapterNumber).padStart(2, '0')
                      )}
                    </button>
                    {!isLastVisible && (
                      <span
                        aria-hidden="true"
                        className={`hidden sm:block w-0.5 h-3.5 -mb-5 mt-1 ${
                          isCompleted
                            ? 'bg-emerald-300 dark:bg-emerald-700'
                            : isInProgress
                            ? 'bg-blue-300 dark:bg-blue-700'
                            : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      />
                    )}
                  </div>

                  {/* Chapter Milestone Details */}
                  <button
                    type="button"
                    onClick={() => onJumpToChapter(selectedBook.id, ch.id)}
                    className="text-left min-w-0 cursor-pointer group"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>{ch.unitLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ch.studyMinutes} min study</span>
                      <span aria-hidden="true">·</span>
                      {isCompleted ? (
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          Completed
                        </span>
                      ) : isInProgress ? (
                        <span className="font-semibold text-blue-700 dark:text-blue-400">
                          In Progress
                        </span>
                      ) : (
                        <span className="text-slate-500 dark:text-slate-400">
                          {isNextUp ? 'Next up · Not Started' : 'Not Started'}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm font-semibold truncate mt-0.5 transition-colors ${
                        isCompleted
                          ? 'text-slate-600 dark:text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400'
                          : 'text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400'
                      }`}
                    >
                      {ch.chapterNumber}. {ch.title}
                    </p>
                  </button>
                </div>

                {/* Right Status Controls + Open Chapter */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 pl-11 sm:pl-0">
                  {isBookmarked && (
                    <Bookmark
                      aria-label="Bookmarked chapter"
                      className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 fill-amber-500"
                    />
                  )}

                  <div
                    role="group"
                    aria-label={`Set status for chapter ${ch.chapterNumber}`}
                    className="inline-flex items-center gap-0.5 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onSetChapterStatus(
                          ch.id,
                          isInProgress ? 'not-started' : 'in-progress'
                        )
                      }
                      className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        isInProgress
                          ? 'bg-blue-700 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      In Progress
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSetChapterStatus(
                          ch.id,
                          isCompleted ? 'not-started' : 'completed'
                        )
                      }
                      className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        isCompleted
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Completed
                    </button>
                    {(isInProgress || isCompleted) && (
                      <button
                        type="button"
                        onClick={() => onSetChapterStatus(ch.id, 'not-started')}
                        aria-label={`Reset chapter ${ch.chapterNumber} status`}
                        title="Reset to Not Started"
                        className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToChapter(selectedBook.id, ch.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {isCompleted ? 'Review' : isInProgress ? 'Continue' : 'Study'}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Expand / Collapse Remaining Milestones */}
      {canCollapse && (
        <div className="px-5 sm:px-6 py-3 bg-slate-50/70 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Showing {visibleChapters.length} of {filteredChapters.length}{' '}
            milestones
          </span>
          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
          >
            {expandedAll ? (
              <>
                Show compact view
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Show all {filteredChapters.length} chapters
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
