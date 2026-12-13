import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Edit3,
  Link2,
  Plus,
  Send,
  ThumbsUp,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { TEXTBOOKS } from '../data/textbooks';
import {
  ChapterNote,
  CommunityNote,
  CommunityNoteCategory,
  SubjectId,
} from '../types/curriculum';
import {
  PublishCommunityNotePayload,
  WsConnectionStatus,
} from '../hooks/useSharedNotesSession';

interface SharedNotesSessionProps {
  activeSubjectId: SubjectId;
  activeSubjectTitle: string;
  activeChapter: ChapterNote;
  allNotes: CommunityNote[];
  countsByChapter: Record<string, number>;
  activeRooms: Record<string, number>;
  sessionId: string;
  peerName: string;
  wsStatus: WsConnectionStatus;
  isLoading: boolean;
  serverError: string | null;
  onUpdatePeerName: (name: string) => void;
  onPublishNote: (
    payload: PublishCommunityNotePayload
  ) => Promise<{ note?: CommunityNote; error?: string }>;
  onToggleUpvote: (noteId: string) => Promise<void>;
  onDeleteNote: (noteId: string) => Promise<{ error?: string }>;
  onJumpToChapter: (subjectId: SubjectId, chapterId: string) => void;
}

const CATEGORIES: CommunityNoteCategory[] = [
  'Summary',
  'Mnemonic / Trick',
  'Solved Example',
  'Exam Tip',
];

function formatNoteDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export function SharedNotesSession({
  activeSubjectId,
  activeSubjectTitle,
  activeChapter,
  allNotes,
  countsByChapter,
  activeRooms,
  sessionId,
  peerName,
  wsStatus,
  isLoading,
  serverError,
  onUpdatePeerName,
  onPublishNote,
  onToggleUpvote,
  onDeleteNote,
  onJumpToChapter,
}: SharedNotesSessionProps) {
  const [categoryFilter, setCategoryFilter] = useState<
    'All' | CommunityNoteCategory
  >('All');
  const [viewMode, setViewMode] = useState<'toggle' | 'all'>('toggle');
  const [showOfficialCompare, setShowOfficialCompare] = useState(false);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(peerName);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);

  // Composer form state
  const [titleInput, setTitleInput] = useState('');
  const [categoryInput, setCategoryInput] =
    useState<CommunityNoteCategory>('Summary');
  const [contentInput, setContentInput] = useState('');
  const [takeawaysInput, setTakeawaysInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setNameDraft(peerName);
  }, [peerName]);

  // All public community notes for the active chapter
  const chapterNotes = useMemo(() => {
    return allNotes
      .filter((n) => n.chapterId === activeChapter.id)
      .sort((a, b) => {
        const diff = b.upvotedBy.length - a.upvotedBy.length;
        if (diff !== 0) return diff;
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [allNotes, activeChapter.id]);

  // Filtered by selected category
  const filteredNotes = useMemo(() => {
    if (categoryFilter === 'All') return chapterNotes;
    return chapterNotes.filter((n) => n.category === categoryFilter);
  }, [chapterNotes, categoryFilter]);

  // Keep selectedNoteId aligned when switching chapters or filters
  useEffect(() => {
    setCategoryFilter('All');
    setSelectedNoteId(null);
    setFormError(null);
  }, [activeChapter.id]);

  const activeIndex = useMemo(() => {
    if (filteredNotes.length === 0) return -1;
    if (!selectedNoteId) return 0;
    const idx = filteredNotes.findIndex((n) => n.id === selectedNoteId);
    return idx >= 0 ? idx : 0;
  }, [filteredNotes, selectedNoteId]);

  const focusedNote =
    activeIndex >= 0 ? filteredNotes[activeIndex] : null;

  const peerCountInRoom = Math.max(1, activeRooms[activeChapter.id] ?? 1);

  // Chapters that currently have public notes for quick discovery
  const activeChaptersDirectory = useMemo(() => {
    const entries: Array<{
      subjectId: SubjectId;
      subjectShort: string;
      chapterId: string;
      chapterNumber: number;
      chapterTitle: string;
      count: number;
    }> = [];
    for (const book of TEXTBOOKS) {
      for (const ch of book.chapters) {
        const count = countsByChapter[ch.id] ?? 0;
        if (count > 0 && ch.id !== activeChapter.id) {
          entries.push({
            subjectId: book.id,
            subjectShort: book.shortTitle,
            chapterId: ch.id,
            chapterNumber: ch.chapterNumber,
            chapterTitle: ch.title,
            count,
          });
        }
      }
    }
    return entries.slice(0, 8);
  }, [countsByChapter, activeChapter.id]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePeerName(nameDraft);
    setEditingName(false);
  };

  const handleCopySessionLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('subject', activeSubjectId);
    url.searchParams.set('chapter', activeChapter.id);
    url.searchParams.set('tab', 'shared');
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleCopyCommunityNote = async (note: CommunityNote) => {
    const lines = [
      `${note.title} (${note.category} by ${note.authorName})`,
      `${activeSubjectTitle} · Ch ${activeChapter.chapterNumber}: ${activeChapter.title}`,
      '',
      note.content,
    ];
    if (note.keyTakeaways.length > 0) {
      lines.push('', 'Key Takeaways:', ...note.keyTakeaways.map((t) => `• ${t}`));
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedNoteId(note.id);
      setTimeout(() => setCopiedNoteId(null), 1800);
    } catch {
      setCopiedNoteId(null);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const title = titleInput.trim();
    const content = contentInput.trim();

    if (title.length < 3) {
      setFormError('Please enter a short descriptive title (at least 3 characters).');
      return;
    }
    if (content.length < 10) {
      setFormError('Please write at least 10 characters so classmates can learn from your note.');
      return;
    }

    const takeaways = takeawaysInput
      .split('\n')
      .map((line) => line.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean)
      .slice(0, 5);

    setSubmitting(true);
    const res = await onPublishNote({
      subjectId: activeSubjectId,
      chapterId: activeChapter.id,
      title,
      category: categoryInput,
      content,
      keyTakeaways: takeaways,
    });
    setSubmitting(false);

    if (res.error || !res.note) {
      setFormError(res.error ?? 'Could not publish note.');
      return;
    }

    setCategoryFilter('All');
    setSelectedNoteId(res.note.id);
    setViewMode('toggle');
    setTitleInput('');
    setContentInput('');
    setTakeawaysInput('');
    setComposerOpen(false);
  };

  const handlePrevNote = () => {
    if (filteredNotes.length <= 1) return;
    const prevIdx =
      (activeIndex - 1 + filteredNotes.length) % filteredNotes.length;
    setSelectedNoteId(filteredNotes[prevIdx].id);
  };

  const handleNextNote = () => {
    if (filteredNotes.length <= 1) return;
    const nextIdx = (activeIndex + 1) % filteredNotes.length;
    setSelectedNoteId(filteredNotes[nextIdx].id);
  };

  const renderNoteCardBody = (note: CommunityNote) => {
    const hasUpvoted = note.upvotedBy.includes(sessionId);
    const isOwner = note.authorSessionId === sessionId;

    return (
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {note.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {note.authorName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatNoteDate(note.createdAt)}</span>
            </div>
            <h5 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1 leading-snug">
              {note.title}
            </h5>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleUpvote(note.id)}
              aria-pressed={hasUpvoted}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                hasUpvoted
                  ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-300'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Helpful</span>
              <span className="font-mono tabular-nums">
                {note.upvotedBy.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyCommunityNote(note)}
              aria-label="Copy community note"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedNoteId === note.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>

            {isOwner && (
              <button
                type="button"
                onClick={() => onDeleteNote(note.id)}
                aria-label="Delete your public note"
                className="inline-flex items-center justify-center p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line max-w-[72ch]">
          {note.content}
        </p>

        {note.keyTakeaways.length > 0 && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
              Key Takeaways
            </p>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
              {note.keyTakeaways.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Live Collaborative Session Header */}
      <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    wsStatus === 'connected'
                      ? 'bg-emerald-500'
                      : wsStatus === 'connecting'
                      ? 'bg-amber-500'
                      : 'bg-slate-400'
                  }`}
                />
                {wsStatus === 'connected'
                  ? 'Live session synced'
                  : wsStatus === 'connecting'
                  ? 'Connecting session'
                  : 'Reconnecting session'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Users className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                {peerCountInRoom} {peerCountInRoom === 1 ? 'student' : 'students'} in chapter room
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {chapterNotes.length} public {chapterNotes.length === 1 ? 'note' : 'notes'}
              </span>
            </div>

            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Shared Community Notes · Ch {activeChapter.chapterNumber}: {activeChapter.title}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {editingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  maxLength={48}
                  aria-label="Your student display name"
                  placeholder="Your name"
                  className="h-9 w-36 px-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-700"
                />
                <button
                  type="submit"
                  className="h-9 px-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                >
                  Save
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setEditingName(true)}
                className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>As: {peerName}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopySessionLink}
              className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Link Copied
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                  Copy Session Link
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setComposerOpen((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {composerOpen ? (
                <>
                  <X className="w-3.5 h-3.5" />
                  Close Form
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  Share Public Note
                </>
              )}
            </button>
          </div>
        </div>

        {/* Publish New Public Note Form */}
        {composerOpen && (
          <form
            onSubmit={handlePublish}
            className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Note Title
                </label>
                <input
                  type="text"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  maxLength={110}
                  placeholder={`e.g. Easy trick for ${activeChapter.title}`}
                  className="w-full h-10 px-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Note Focus
                </label>
                <select
                  value={categoryInput}
                  onChange={(e) =>
                    setCategoryInput(e.target.value as CommunityNoteCategory)
                  }
                  className="w-full h-10 px-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Explanation / Study Note
                </label>
                <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                  {contentInput.length}/1400
                </span>
              </div>
              <textarea
                rows={4}
                value={contentInput}
                onChange={(e) => setContentInput(e.target.value)}
                maxLength={1400}
                placeholder="Share a clear summary, solved numerical step, memory hook, or board exam tip for classmates..."
                className="w-full p-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Key Takeaways (optional, one point per line)
              </label>
              <textarea
                rows={2}
                value={takeawaysInput}
                onChange={(e) => setTakeawaysInput(e.target.value)}
                placeholder="One-line formula or key revision bullet..."
                className="w-full p-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
              />
            </div>

            {formError && (
              <p className="text-xs font-medium text-red-700 dark:text-red-400">
                {formError}
              </p>
            )}

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-60 rounded-lg cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting ? 'Publishing...' : 'Publish to Public Session'}
              </button>
            </div>
          </form>
        )}
      </div>

      {serverError && (
        <p className="text-xs font-medium text-red-700 dark:text-red-400">
          {serverError}
        </p>
      )}

      {/* Filter & Toggle Mode Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter community notes by focus"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
        >
          {(['All', ...CATEGORIES] as const).map((cat) => {
            const count =
              cat === 'All'
                ? chapterNotes.length
                : chapterNotes.filter((n) => n.category === cat).length;
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}{' '}
                <span className="font-mono text-[11px] opacity-70 tabular-nums">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Community notes display layout"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setViewMode('toggle')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'toggle'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Toggle View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              View All ({filteredNotes.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowOfficialCompare((prev) => !prev)}
            aria-pressed={showOfficialCompare}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showOfficialCompare
                ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-700 text-blue-800 dark:text-blue-300'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            {showOfficialCompare ? 'Hide Digest Reference' : 'Compare Official Digest'}
          </button>
        </div>
      </div>

      {/* Main Content Area (Optional Split with Official Digest Reference) */}
      <div
        className={`grid grid-cols-1 gap-6 items-start ${
          showOfficialCompare ? 'xl:grid-cols-12' : ''
        }`}
      >
        <div className={showOfficialCompare ? 'xl:col-span-7 space-y-4' : 'space-y-4'}>
          {isLoading ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl">
              Loading shared community notes...
            </div>
          ) : filteredNotes.length === 0 ? (
            <div className="py-8 px-6 text-center border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {chapterNotes.length === 0
                  ? `No public community notes shared for Ch ${activeChapter.chapterNumber} yet`
                  : `No "${categoryFilter}" community notes for this chapter`}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                {chapterNotes.length === 0
                  ? 'Be the first student to kick off this chapter’s collaborative session with a summary, memory trick, or solved example.'
                  : 'Switch back to All categories or contribute a new note in this style.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {categoryFilter !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setCategoryFilter('All')}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Show All Notes ({chapterNotes.length})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setComposerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Share First Note
                </button>
              </div>
            </div>
          ) : viewMode === 'toggle' && focusedNote ? (
            <div className="space-y-4">
              {/* Interactive Switcher Between Different Public Community Notes */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Select a Public Community Note to View ({activeIndex + 1} of{' '}
                    {filteredNotes.length})
                  </p>
                  {filteredNotes.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevNote}
                        aria-label="Previous public note"
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={handleNextNote}
                        aria-label="Next public note"
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        Next
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredNotes.map((item, idx) => {
                    const isSelected = item.id === focusedNote.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedNoteId(item.id)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 text-blue-950 dark:text-blue-100'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="truncate">
                            {String(idx + 1).padStart(2, '0')} · {item.authorName} ·{' '}
                            {item.category}
                          </span>
                          <span className="font-mono tabular-nums shrink-0">
                            +{item.upvotedBy.length}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold mt-0.5 truncate">
                          {item.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Focused Community Note Viewer */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 bg-white dark:bg-slate-900">
                {renderNoteCardBody(focusedNote)}
              </div>
            </div>
          ) : (
            /* View All Mode */
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
              {filteredNotes.map((item) => (
                <div key={item.id} className="p-5 sm:p-6">
                  {renderNoteCardBody(item)}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Optional Official Textbook Digest Reference Column */}
        {showOfficialCompare && (
          <aside className="xl:col-span-5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="pb-3 border-b border-slate-200 dark:border-slate-700">
              <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                Official MSCERT Digest Reference
              </p>
              <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                Ch {activeChapter.chapterNumber}: {activeChapter.title}
              </h5>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Overview
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeChapter.overview}
              </p>
            </div>

            {activeChapter.keyDefinitions.length > 0 && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Key Definitions
                </p>
                <dl className="space-y-2">
                  {activeChapter.keyDefinitions.slice(0, 4).map((def) => (
                    <div key={def.term}>
                      <dt className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {def.term}
                      </dt>
                      <dd className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {def.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeChapter.formulasOrRules &&
              activeChapter.formulasOrRules.length > 0 && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Formulas & Rules
                  </p>
                  <ul className="space-y-1.5">
                    {activeChapter.formulasOrRules.slice(0, 4).map((f) => (
                      <li key={f.label} className="text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {f.label}:{' '}
                        </span>
                        <span className="font-mono text-blue-700 dark:text-blue-400">
                          {f.expression}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </aside>
        )}
      </div>

      {/* Cross-Chapter Collaborative Sessions Quick Switcher */}
      {activeChaptersDirectory.length > 0 && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
            Active Public Notes Sessions Across Textbooks
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {activeChaptersDirectory.map((entry) => (
              <button
                key={entry.chapterId}
                type="button"
                onClick={() => onJumpToChapter(entry.subjectId, entry.chapterId)}
                className="text-left px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-600 dark:hover:border-blue-500 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="truncate">
                    {entry.subjectShort} · Ch {entry.chapterNumber}
                  </span>
                  <span className="font-mono tabular-nums text-blue-700 dark:text-blue-400 shrink-0">
                    {entry.count} {entry.count === 1 ? 'note' : 'notes'}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate mt-0.5">
                  {entry.chapterTitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
