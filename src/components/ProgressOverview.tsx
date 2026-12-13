import { useState } from 'react';
import { Bookmark, CheckCircle2, RotateCcw } from 'lucide-react';
import { TEXTBOOKS } from '../data/textbooks';
import { SubjectId } from '../types/curriculum';

interface ProgressOverviewProps {
  revisedChapterIds: string[];
  inProgressChapterIds: string[];
  bookmarkedChapterIds: string[];
  masteredQuestionIds: number[];
  studyMinutes: number;
  onJumpToChapter: (subjectId: SubjectId, chapterId: string) => void;
  onResetAllProgress: () => void;
}

export function ProgressOverview({
  revisedChapterIds,
  inProgressChapterIds,
  bookmarkedChapterIds,
  masteredQuestionIds,
  studyMinutes,
  onJumpToChapter,
  onResetAllProgress,
}: ProgressOverviewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalChapters = TEXTBOOKS.reduce((acc, b) => acc + b.chapters.length, 0);
  const overallPercent = Math.round(
    (revisedChapterIds.length / totalChapters) * 100
  );

  const bookmarkedEntries = TEXTBOOKS.flatMap((book) =>
    book.chapters
      .filter((ch) => bookmarkedChapterIds.includes(ch.id))
      .map((ch) => ({ book, ch }))
  );

  return (
    <section
      id="study-progress"
      className="max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 transition-colors duration-150">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1.5">
              Saved Automatically in Your Browser
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
              Syllabus Revision & Exam Readiness
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Progress
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetAllProgress();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Chapters Revised
            </p>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
              {revisedChapterIds.length} / {totalChapters}{' '}
              <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                ({overallPercent}%)
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Important Questions Mastered
            </p>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
              {masteredQuestionIds.length} / 15
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Study Minutes
            </p>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
              {studyMinutes} min
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Bookmarked Chapters
            </p>
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
              {bookmarkedEntries.length}
            </p>
          </div>
        </div>

        {/* Textbook Breakdown + Bookmarked Quick Jump */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Revision by Textbook
            </h3>
            <div className="space-y-3.5">
              {TEXTBOOKS.map((book) => {
                const count = book.chapters.filter((ch) =>
                  revisedChapterIds.includes(ch.id)
                ).length;
                const inProgCount = book.chapters.filter(
                  (ch) =>
                    !revisedChapterIds.includes(ch.id) &&
                    inProgressChapterIds.includes(ch.id)
                ).length;
                const pct = Math.round((count / book.chapters.length) * 100);
                const inProgPct = Math.round(
                  (inProgCount / book.chapters.length) * 100
                );
                return (
                  <div key={book.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          onJumpToChapter(book.id, book.chapters[0].id)
                        }
                        className="font-medium text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:underline text-left cursor-pointer"
                      >
                        {book.title}
                      </button>
                      <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums shrink-0">
                        {count} done
                        {inProgCount > 0 ? ` · ${inProgCount} active` : ''} /{' '}
                        {book.chapters.length} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                      {pct > 0 && (
                        <div
                          className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      )}
                      {inProgPct > 0 && (
                        <div
                          className="h-full bg-blue-600 dark:bg-blue-400 transition-all duration-300"
                          style={{ width: `${inProgPct}%` }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              Bookmarked for Quick Revision
            </h3>
            {bookmarkedEntries.length === 0 ? (
              <div className="bg-slate-50 dark:bg-slate-800/70 rounded-lg p-5 text-sm text-slate-600 dark:text-slate-300">
                <p className="font-medium text-slate-800 dark:text-slate-100 mb-1">
                  No chapters bookmarked yet
                </p>
                <p className="text-xs leading-relaxed">
                  Click "Bookmark" on any chapter in the Textual Notes section to pin tricky topics here for fast exam-eve revision.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
                {bookmarkedEntries.map(({ book, ch }) => (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => onJumpToChapter(book.id, ch.id)}
                      className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/70 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {book.shortTitle} · Ch {ch.chapterNumber}
                        </p>
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {ch.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {revisedChapterIds.includes(ch.id) && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        )}
                        <Bookmark className="w-4 h-4 text-amber-600 dark:text-amber-400 fill-amber-500" />
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
