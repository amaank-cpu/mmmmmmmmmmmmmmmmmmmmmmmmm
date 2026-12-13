import { BookOpen, CheckCircle2, ChevronRight } from 'lucide-react';
import { TEXTBOOKS } from '../data/textbooks';
import { SubjectId } from '../types/curriculum';

interface SubjectPackGridProps {
  activeSubjectId: SubjectId;
  revisedChapterIds: string[];
  onSelectSubject: (subjectId: SubjectId) => void;
}

export function SubjectPackGrid({
  activeSubjectId,
  revisedChapterIds,
  onSelectSubject,
}: SubjectPackGridProps) {
  return (
    <section
      aria-label="Class 9 Subject Course Packs"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-2"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">
            Maharashtra State Board · Standard IX Course Packs
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
            Select Your Subject Pack
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Pick any textbook below to open its Digest Notes, Video Explainer, and Practice Check
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TEXTBOOKS.map((book) => {
          const isSelected = book.id === activeSubjectId;
          const revisedCount = book.chapters.filter((ch) =>
            revisedChapterIds.includes(ch.id)
          ).length;
          const pct = Math.round((revisedCount / book.chapters.length) * 100);

          return (
            <button
              key={book.id}
              type="button"
              onClick={() => onSelectSubject(book.id)}
              className={`group text-left rounded-xl p-4 border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 flex flex-col justify-between ${
                isSelected
                  ? 'bg-white border-blue-700 ring-2 ring-blue-100'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${book.accentHex}14`,
                      color: book.accentHex,
                    }}
                  >
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {book.chapters.length} chapters
                  </span>
                </div>

                <h3
                  className={`text-sm font-bold leading-snug ${
                    isSelected ? 'text-blue-800' : 'text-slate-900'
                  }`}
                >
                  {book.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 truncate">
                  {book.boardTitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-600 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Revised {revisedCount}/{book.chapters.length}
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-semibold text-blue-700">
                    {isSelected ? 'Active' : 'Open'}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: book.accentHex,
                    }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
