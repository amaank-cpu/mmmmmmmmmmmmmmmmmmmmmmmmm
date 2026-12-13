import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { TEXTBOOKS } from '../data/textbooks';
import { ChapterNote, SubjectId, Textbook } from '../types/curriculum';

interface TextbookSearchBarProps {
  revisedChapterIds: string[];
  onJumpToChapter: (subjectId: SubjectId, chapterId: string) => void;
}

interface SearchMatch {
  book: Textbook;
  chapter: ChapterNote;
  score: number;
  matchSource: string;
  snippet: string;
}

const SUGGESTED_TOPICS = [
  "Newton's Laws",
  'Pythagoras',
  'Linear Equations',
  'GST',
  'Precipitation',
  'United Nations',
  'Poetic Devices',
  'समास',
];

function buildSnippet(text: string, queryLower: string, tokens: string[]): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= 150) return clean;

  const lower = clean.toLowerCase();
  let idx = lower.indexOf(queryLower);
  if (idx === -1) {
    for (const token of tokens) {
      const tIdx = lower.indexOf(token);
      if (tIdx !== -1) {
        idx = tIdx;
        break;
      }
    }
  }
  if (idx === -1) idx = 0;

  const start = Math.max(0, idx - 45);
  const end = Math.min(clean.length, start + 150);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${clean.slice(start, end).trim()}${suffix}`;
}

function searchChapters(
  rawQuery: string,
  subjectFilter: 'all' | SubjectId
): SearchMatch[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const tokens = query.split(/\s+/).filter(Boolean);
  const books =
    subjectFilter === 'all'
      ? TEXTBOOKS
      : TEXTBOOKS.filter((b) => b.id === subjectFilter);

  const matches: SearchMatch[] = [];

  for (const book of books) {
    for (const chapter of book.chapters) {
      const searchableChunks: Array<{
        source: string;
        text: string;
        weight: number;
      }> = [
        {
          source: 'Chapter Title',
          text: `${chapter.title} (Chapter ${chapter.chapterNumber})`,
          weight: 100,
        },
        {
          source: 'Subject & Unit',
          text: `${book.title} ${book.shortTitle} ${chapter.unitLabel}`,
          weight: 40,
        },
        {
          source: 'Overview',
          text: chapter.overview,
          weight: 50,
        },
      ];

      for (const def of chapter.keyDefinitions) {
        searchableChunks.push({
          source: `Key Term · ${def.term}`,
          text: `${def.term}: ${def.definition}`,
          weight: 85,
        });
      }

      for (const formula of chapter.formulasOrRules ?? []) {
        searchableChunks.push({
          source: `Formula / Rule · ${formula.label}`,
          text: `${formula.label}: ${formula.expression}${formula.note ? ` — ${formula.note}` : ''}`,
          weight: 80,
        });
      }

      for (const concept of chapter.coreConcepts) {
        searchableChunks.push({
          source: `Concept · ${concept.heading}`,
          text: `${concept.heading} — ${concept.points.join(' ')}`,
          weight: 70,
        });
      }

      for (const tip of chapter.giveReasonsOrTips) {
        searchableChunks.push({
          source: 'Exam Tip / Reason',
          text: `${tip.prompt} — ${tip.explanation}`,
          weight: 60,
        });
      }

      if (chapter.comparison) {
        const rowsText = chapter.comparison.rows
          .map(([l, r]) => `${l} vs ${r}`)
          .join('; ');
        searchableChunks.push({
          source: `Comparison · ${chapter.comparison.title}`,
          text: `${chapter.comparison.title}: ${rowsText}`,
          weight: 65,
        });
      }

      if (chapter.practiceCheck) {
        searchableChunks.push({
          source: 'Chapter Practice Check',
          text: `${chapter.practiceCheck.prompt} — ${chapter.practiceCheck.explanation}`,
          weight: 55,
        });
      }

      const fullTextLower = searchableChunks
        .map((c) => c.text.toLowerCase())
        .join(' ');

      const allTokensPresent = tokens.every((t) => fullTextLower.includes(t));
      if (!allTokensPresent) continue;

      let bestScore = 0;
      let bestChunk = searchableChunks[0];

      for (const chunk of searchableChunks) {
        const lower = chunk.text.toLowerCase();
        let chunkScore = 0;
        if (lower.includes(query)) {
          chunkScore += chunk.weight + 45;
        } else {
          const matchedTokens = tokens.filter((t) => lower.includes(t)).length;
          if (matchedTokens > 0) {
            chunkScore += (chunk.weight * matchedTokens) / tokens.length;
          }
        }
        if (chunkScore > bestScore) {
          bestScore = chunkScore;
          bestChunk = chunk;
        }
      }

      matches.push({
        book,
        chapter,
        score: bestScore,
        matchSource: bestChunk.source,
        snippet: buildSnippet(bestChunk.text, query, tokens),
      });
    }
  }

  matches.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.chapter.chapterNumber - b.chapter.chapterNumber;
  });

  return matches;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedText({
  text,
  rawQuery,
}: {
  text: string;
  rawQuery: string;
}) {
  const tokens = Array.from(
    new Set(rawQuery.trim().split(/\s+/).filter(Boolean))
  ).sort((a, b) => b.length - a.length);

  if (tokens.length === 0) return <>{text}</>;

  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi');
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, idx) => {
        const isMatch = tokens.some(
          (token) => part.toLowerCase() === token.toLowerCase()
        );
        return isMatch ? (
          <mark
            key={idx}
            className="bg-amber-100 dark:bg-amber-900/60 text-slate-900 dark:text-amber-100 rounded px-0.5 font-semibold"
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        );
      })}
    </>
  );
}

export function TextbookSearchBar({
  revisedChapterIds,
  onJumpToChapter,
}: TextbookSearchBarProps) {
  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [showAll, setShowAll] = useState(false);

  const totalChapterCount = useMemo(
    () => TEXTBOOKS.reduce((sum, b) => sum + b.chapters.length, 0),
    []
  );

  const results = useMemo(
    () => searchChapters(query, subjectFilter),
    [query, subjectFilter]
  );

  const hasQuery = query.trim().length > 0;
  const visibleResults = showAll ? results : results.slice(0, 10);

  const handleQueryChange = (next: string) => {
    setQuery(next);
    setShowAll(false);
  };

  const handleClear = () => {
    setQuery('');
    setShowAll(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape' && hasQuery) {
      handleClear();
    } else if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault();
      const top = results[0];
      onJumpToChapter(top.book.id, top.chapter.id);
    }
  };

  return (
    <section
      aria-label="Search across all textbooks"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 transition-colors duration-150"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Search All 8 Textbooks
          </h2>
        </div>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {hasQuery
            ? `${results.length} matching ${results.length === 1 ? 'chapter' : 'chapters'}`
            : `${totalChapterCount} chapters · notes, definitions & formulas`}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search any topic, theorem, definition, or keyword (e.g. Inertia, Pythagoras, GST, समास)..."
            aria-label="Search textbook topics or keywords"
            className="w-full h-11 pl-10 pr-10 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500 transition-colors"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <select
          aria-label="Filter search by subject"
          value={subjectFilter}
          onChange={(e) => {
            setSubjectFilter(e.target.value as 'all' | SubjectId);
            setShowAll(false);
          }}
          className="h-11 px-3.5 text-xs sm:text-sm font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500 shrink-0"
        >
          <option value="all">All Subjects (8)</option>
          {TEXTBOOKS.map((book) => (
            <option key={book.id} value={book.id}>
              {book.shortTitle}
            </option>
          ))}
        </select>
      </div>

      {!hasQuery && (
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="shrink-0">Quick topics:</span>
          {SUGGESTED_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => handleQueryChange(topic)}
              className="px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-700 dark:hover:text-blue-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {topic}
            </button>
          ))}
        </div>
      )}

      {hasQuery && (
        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
          {results.length === 0 ? (
            <div className="py-5 text-center space-y-1.5">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                No textbook chapters matched “{query.trim()}”
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try shorter keywords, check spelling, or switch the filter to All Subjects.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[440px] overflow-y-auto pr-1">
                {visibleResults.map(({ book, chapter, matchSource, snippet }) => {
                  const isRevised = revisedChapterIds.includes(chapter.id);
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => onJumpToChapter(book.id, chapter.id)}
                        className="w-full text-left py-3 px-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors flex items-start justify-between gap-4 cursor-pointer group"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                            <span
                              className="font-semibold"
                              style={{ color: book.accentHex }}
                            >
                              {book.shortTitle}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              Ch {chapter.chapterNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{chapter.unitLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-600 dark:text-slate-300 font-medium">
                              {matchSource}
                            </span>
                            {isRevised && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Revised
                                </span>
                              </>
                            )}
                          </div>

                          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                            <HighlightedText text={chapter.title} rawQuery={query} />
                          </p>

                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                            <HighlightedText text={snippet} rawQuery={query} />
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 whitespace-nowrap shrink-0 mt-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          Open Chapter
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {results.length > 10 && (
                <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Showing {visibleResults.length} of {results.length} matches
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {showAll
                      ? 'Show Top 10'
                      : `Show All ${results.length} Results`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
