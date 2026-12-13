import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Image as ImageIcon,
  Loader2,
  Pin,
  PinOff,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import { IMPORTANT_QUESTIONS } from '../data/importantQuestions';
import { ImportantQuestion, SubjectId } from '../types/curriculum';

interface QuestionDiagramData {
  diagramTitle: string;
  caption: string;
  keyLabels: string[];
  imageDataUrl: string;
}

interface ImportantQuestionsSectionProps {
  masteredQuestionIds: number[];
  onToggleMastered: (questionId: number) => void;
  studyMode: 'study' | 'practice';
  onChangeMode: (mode: 'study' | 'practice') => void;
}

const DIAGRAM_CACHE_KEY = 'balbharati_std9_question_diagrams_v1';

const SUBJECT_FILTERS: Array<{ id: 'all' | SubjectId; label: string }> = [
  { id: 'all', label: 'All 15 Questions' },
  { id: 'science', label: 'Science' },
  { id: 'algebra', label: 'Algebra' },
  { id: 'geometry', label: 'Geometry' },
  { id: 'history-civics', label: 'History & Civics' },
  { id: 'geography', label: 'Geography' },
  { id: 'english', label: 'English' },
  { id: 'hindi', label: 'Hindi' },
  { id: 'marathi', label: 'Marathi' },
];

const AUTO_HOVER_SUBJECTS = new Set<SubjectId>([
  'science',
  'geometry',
  'geography',
]);

function loadCachedDiagrams(): Record<number, QuestionDiagramData> {
  try {
    const raw = window.localStorage.getItem(DIAGRAM_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, QuestionDiagramData>;
    const result: Record<number, QuestionDiagramData> = {};
    for (const [key, val] of Object.entries(parsed)) {
      const id = Number(key);
      if (
        Number.isFinite(id) &&
        val &&
        typeof val.imageDataUrl === 'string' &&
        val.imageDataUrl.startsWith('data:image/')
      ) {
        result[id] = val;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function ImportantQuestionsSection({
  masteredQuestionIds,
  onToggleMastered,
  studyMode,
  onChangeMode,
}: ImportantQuestionsSectionProps) {
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectId>('all');
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  // Hover & on-demand diagram generation state
  const [diagrams, setDiagrams] = useState<Record<number, QuestionDiagramData>>(
    loadCachedDiagrams
  );
  const [loadingDiagramIds, setLoadingDiagramIds] = useState<Record<number, boolean>>({});
  const [diagramErrors, setDiagramErrors] = useState<Record<number, string>>({});
  const [hoveredQuestionId, setHoveredQuestionId] = useState<number | null>(null);
  const [pinnedDiagramIds, setPinnedDiagramIds] = useState<number[]>([]);
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(DIAGRAM_CACHE_KEY, JSON.stringify(diagrams));
    } catch {
      // Ignore storage quota errors
    }
  }, [diagrams]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const filteredQuestions = useMemo(() => {
    if (subjectFilter === 'all') return IMPORTANT_QUESTIONS;
    return IMPORTANT_QUESTIONS.filter((q) => q.subjectId === subjectFilter);
  }, [subjectFilter]);

  const toggleReveal = (id: number) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetQuickChecks = () => {
    setSelectedAnswers({});
    setRevealedIds([]);
  };

  const generateDiagram = async (
    q: ImportantQuestion,
    forceRegenerate = false
  ) => {
    if (!forceRegenerate && diagrams[q.id]) return;
    if (loadingDiagramIds[q.id]) return;

    setLoadingDiagramIds((prev) => ({ ...prev, [q.id]: true }));
    setDiagramErrors((prev) => {
      const next = { ...prev };
      delete next[q.id];
      return next;
    });

    try {
      const response = await fetch('/api/question-diagram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: q.id,
          subjectName: q.subjectName,
          chapterTitle: q.chapterTitle,
          questionType: q.questionType,
          questionText: q.question,
          keyConcepts: q.modelAnswer,
          forceRegenerate,
        }),
      });

      const data = (await response.json()) as Partial<QuestionDiagramData> & {
        error?: string;
      };

      if (!response.ok || !data.imageDataUrl) {
        throw new Error(
          typeof data?.error === 'string'
            ? data.error
            : 'Failed to generate diagram visual aid.'
        );
      }

      setDiagrams((prev) => ({
        ...prev,
        [q.id]: {
          diagramTitle: data.diagramTitle ?? `${q.chapterTitle} Diagram`,
          caption: data.caption ?? '',
          keyLabels: Array.isArray(data.keyLabels) ? data.keyLabels : [],
          imageDataUrl: data.imageDataUrl!,
        },
      }));
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Network error while generating diagram.';
      setDiagramErrors((prev) => ({ ...prev, [q.id]: message }));
    } finally {
      setLoadingDiagramIds((prev) => {
        const next = { ...prev };
        delete next[q.id];
        return next;
      });
    }
  };

  const handleQuestionMouseEnter = (q: ImportantQuestion) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }

    if (!AUTO_HOVER_SUBJECTS.has(q.subjectId) && !diagrams[q.id]) {
      return;
    }

    hoverTimerRef.current = window.setTimeout(() => {
      setHoveredQuestionId(q.id);
      if (!diagrams[q.id] && !loadingDiagramIds[q.id]) {
        void generateDiagram(q);
      }
    }, 300);
  };

  const handleQuestionMouseLeave = (questionId: number) => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoveredQuestionId((curr) => (curr === questionId ? null : curr));
  };

  const togglePinDiagram = (q: ImportantQuestion) => {
    const isPinned = pinnedDiagramIds.includes(q.id);
    if (isPinned) {
      setPinnedDiagramIds((prev) => prev.filter((id) => id !== q.id));
    } else {
      setPinnedDiagramIds((prev) => [...prev, q.id]);
      if (!diagrams[q.id] && !loadingDiagramIds[q.id]) {
        void generateDiagram(q);
      }
    }
  };

  const handleOpenVisualAidClick = (q: ImportantQuestion) => {
    const isPinned = pinnedDiagramIds.includes(q.id);
    if (isPinned) {
      setPinnedDiagramIds((prev) => prev.filter((id) => id !== q.id));
      setHoveredQuestionId((curr) => (curr === q.id ? null : curr));
      return;
    }
    setPinnedDiagramIds((prev) => [...prev, q.id]);
    if (!diagrams[q.id] && !loadingDiagramIds[q.id]) {
      void generateDiagram(q);
    }
  };

  const correctQuickCheckCount = IMPORTANT_QUESTIONS.reduce((acc, q) => {
    if (selectedAnswers[q.id] === q.quickCheck.correctIndex) return acc + 1;
    return acc;
  }, 0);

  const renderDiagramContent = (q: ImportantQuestion, isPinned: boolean) => {
    const diagram = diagrams[q.id];
    const isLoading = Boolean(loadingDiagramIds[q.id]);
    const err = diagramErrors[q.id];

    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 shadow-lg space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
              Visual Diagram Aid · {q.subjectName}
            </p>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
              {diagram ? diagram.diagramTitle : q.chapterTitle}
            </h4>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => void generateDiagram(q, true)}
              disabled={isLoading}
              aria-label="Regenerate diagram"
              title="Regenerate diagram"
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`}
              />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={() => togglePinDiagram(q)}
              aria-label={isPinned ? 'Unpin diagram' : 'Pin diagram inline'}
              title={isPinned ? 'Unpin diagram' : 'Pin diagram inline'}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer ${
                isPinned
                  ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {isPinned ? (
                <>
                  <PinOff className="w-3 h-3" />
                  <span>Unpin</span>
                </>
              ) : (
                <>
                  <Pin className="w-3 h-3" />
                  <span>Pin</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setPinnedDiagramIds((prev) => prev.filter((id) => id !== q.id));
                setHoveredQuestionId((curr) => (curr === q.id ? null : curr));
              }}
              aria-label="Close diagram preview"
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="aspect-video w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 flex flex-col items-center justify-center gap-2 p-4 text-center">
            <Loader2 className="w-6 h-6 text-blue-700 dark:text-blue-400 animate-spin" />
            <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Generating labeled diagram for {q.chapterTitle}...
            </p>
          </div>
        ) : err ? (
          <div className="rounded-lg border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/40 p-4 space-y-2">
            <p className="text-xs font-medium text-red-800 dark:text-red-300">
              {err}
            </p>
            <button
              type="button"
              onClick={() => void generateDiagram(q, true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Try Again
            </button>
          </div>
        ) : diagram ? (
          <>
            <div className="aspect-video w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
              <img
                src={diagram.imageDataUrl}
                alt={`${diagram.diagramTitle} diagram for ${q.chapterTitle}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            {diagram.caption && (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {diagram.caption}
              </p>
            )}

            {diagram.keyLabels.length > 0 && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Key Labels:{' '}
                </span>
                {diagram.keyLabels.join(' · ')}
              </p>
            )}
          </>
        ) : null}
      </div>
    );
  };

  return (
    <section
      id="important-questions"
      className="max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 transition-colors duration-150">
        {/* Header & Mode Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1.5">
              Curated Board-Pattern Question Bank · 47 Total Marks · Hover Science Questions for Visual Diagrams
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
              15 Most Important Questions for Standard IX
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
              Hand-picked high-weightage proofs, numericals, scientific reasons, distinctions, poem appreciations, and Hindi & Marathi Swadhyay questions across all eight MSCERT textbooks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 mr-2 tabular-nums">
              <span>
                Mastered:{' '}
                <strong className="font-mono text-slate-900 dark:text-slate-100">
                  {masteredQuestionIds.length}/15
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Quick-Check Score:{' '}
                <strong className="font-mono text-slate-900 dark:text-slate-100">
                  {correctQuickCheckCount}/15
                </strong>
              </span>
            </div>

            <div
              role="group"
              aria-label="Question view mode"
              className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onChangeMode('study')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  studyMode === 'study'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Study Answers
              </button>
              <button
                type="button"
                onClick={() => onChangeMode('practice')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  studyMode === 'practice'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Self-Test Mode
              </button>
            </div>
          </div>
        </div>

        {/* Subject Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {SUBJECT_FILTERS.map((tab) => {
              const active = subjectFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubjectFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-blue-700 dark:bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(Object.keys(selectedAnswers).length > 0 || revealedIds.length > 0) && (
            <button
              type="button"
              onClick={resetQuickChecks}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Self-Test
            </button>
          )}
        </div>

        {/* Questions List */}
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {filteredQuestions.map((q) => {
            const isAnswerVisible =
              studyMode === 'study' || revealedIds.includes(q.id);
            const isMastered = masteredQuestionIds.includes(q.id);
            const userChoice = selectedAnswers[q.id];
            const hasAnswered = userChoice !== undefined;
            const isCorrect = userChoice === q.quickCheck.correctIndex;
            const supportsAutoHover = AUTO_HOVER_SUBJECTS.has(q.subjectId);
            const isPinned = pinnedDiagramIds.includes(q.id);
            const isHovered = hoveredQuestionId === q.id;
            const hasDiagram = Boolean(diagrams[q.id]);
            const isLoadingDiagram = Boolean(loadingDiagramIds[q.id]);

            return (
              <div
                key={q.id}
                onMouseEnter={() => handleQuestionMouseEnter(q)}
                onMouseLeave={() => handleQuestionMouseLeave(q.id)}
                className="relative py-7 first:pt-6 last:pb-2"
              >
                {/* Clean Unboxed Metadata Line + Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                      Q{String(q.id).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {q.subjectName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.chapterTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-700 dark:text-slate-300">
                      {q.marks} Marks
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.questionType}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenVisualAidClick(q)}
                      aria-pressed={isPinned}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isPinned || hasDiagram
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-300'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      {isLoadingDiagram ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isPinned
                          ? 'Hide Diagram'
                          : hasDiagram
                          ? 'View Diagram'
                          : supportsAutoHover
                          ? 'Hover / Diagram Aid'
                          : 'Diagram Aid'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleMastered(q.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isMastered
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isMastered ? 'Mastered' : 'Mark Mastered'}
                    </button>
                  </div>
                </div>

                {/* Hover Visual Aid Popover (Zero Layout Shift on Desktop, when not pinned inline) */}
                {!isPinned && isHovered && (
                  <div className="mt-3 mb-4 lg:mt-0 lg:mb-0 lg:absolute lg:right-0 lg:top-16 lg:z-30 lg:w-[400px]">
                    {renderDiagramContent(q, false)}
                  </div>
                )}

                {/* Question Prompt */}
                <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug max-w-4xl">
                  {q.question}
                </h3>

                {/* Pinned Inline Visual Diagram Aid */}
                {isPinned && (
                  <div className="mt-4 max-w-xl">
                    {renderDiagramContent(q, true)}
                  </div>
                )}

                {/* Quick-Check Interactive Mini-Quiz */}
                <div className="mt-4 bg-slate-50 dark:bg-slate-800/70 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2.5">
                    <HelpCircle className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                    <span>Concept Quick-Check: {q.quickCheck.prompt}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {q.quickCheck.options.map((opt, idx) => {
                      const picked = userChoice === idx;
                      const optionIsRight = idx === q.quickCheck.correctIndex;

                      let btnClasses =
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-400';
                      if (hasAnswered) {
                        if (optionIsRight) {
                          btnClasses =
                            'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (picked && !optionIsRight) {
                          btnClasses =
                            'bg-red-50 dark:bg-red-950/60 border-red-400 dark:border-red-700 text-red-900 dark:text-red-200 font-medium';
                        } else {
                          btnClasses =
                            'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: idx,
                            }))
                          }
                          className={`text-left px-3 py-2 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${btnClasses}`}
                        >
                          <span className="font-mono text-xs mr-1.5 opacity-70">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {hasAnswered && (
                    <p
                      className={`mt-2.5 text-xs font-medium ${
                        isCorrect
                          ? 'text-emerald-800 dark:text-emerald-300'
                          : 'text-red-800 dark:text-red-300'
                      }`}
                    >
                      {isCorrect ? 'Correct: ' : 'Check Concept: '}
                      {q.quickCheck.explanation}
                    </p>
                  )}
                </div>

                {/* Reveal Toggle in Practice Mode */}
                {studyMode === 'practice' && (
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 rounded-lg transition-colors cursor-pointer"
                    >
                      {isAnswerVisible ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          Hide Model Answer
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          Reveal Step-by-Step Model Answer
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Model Answer & Examiner Tip */}
                {isAnswerVisible && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        Step-by-Step Model Answer
                      </p>
                      <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal pl-5 max-w-4xl">
                        {q.modelAnswer.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 pt-1">
                      <strong className="font-semibold text-slate-800 dark:text-slate-200">
                        Examiner Scoring Tip:{' '}
                      </strong>
                      {q.examinerTip}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
