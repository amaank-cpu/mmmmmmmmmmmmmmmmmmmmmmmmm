import { useMemo, useState } from 'react';
import { ExternalLink, Link2, Play, PlayCircle } from 'lucide-react';
import { PREGENERATED_LESSON_ENTRIES } from '../data/pregeneratedAiLessons';
import { TEXTBOOKS } from '../data/textbooks';
import { VIDEO_LECTURES } from '../data/videos';
import {
  AIVideoLesson,
  ChapterNote,
  SubjectId,
  VideoLecture,
} from '../types/curriculum';
import { AIVideoLessonPlayer } from './AIVideoLessonPlayer';

interface VideoLecturesSectionProps {
  subjectFilter: 'all' | SubjectId;
  activeVideoId: string;
  aiLessons: Record<string, AIVideoLesson>;
  aiGeneratingKey: string | null;
  aiErrors: Record<string, string>;
  onChangeSubjectFilter: (filter: 'all' | SubjectId) => void;
  onSelectVideo: (videoId: string) => void;
  onGenerateAILesson: (
    subjectId: SubjectId,
    chapter: ChapterNote,
    customTopic?: string
  ) => void;
}

interface CustomEmbed {
  title: string;
  embedSrc: string;
  originalUrl: string;
}

function parseYouTubeUrl(raw: string): CustomEmbed | null {
  try {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    const host = url.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      if (id && id.length >= 6) {
        return {
          title: 'Custom YouTube Study Video',
          embedSrc: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
          originalUrl: url.toString(),
        };
      }
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const listId = url.searchParams.get('list');
      const vId = url.searchParams.get('v');
      if (url.pathname.startsWith('/playlist') && listId) {
        return {
          title: 'Custom YouTube Study Playlist',
          embedSrc: `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(listId)}`,
          originalUrl: url.toString(),
        };
      }
      if (vId) {
        return {
          title: 'Custom YouTube Study Video',
          embedSrc: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vId)}?rel=0`,
          originalUrl: url.toString(),
        };
      }
      if (url.pathname.startsWith('/embed/')) {
        const embedId = url.pathname.replace('/embed/', '').split('/')[0];
        if (embedId) {
          return {
            title: 'Custom YouTube Study Video',
            embedSrc: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(embedId)}?rel=0`,
            originalUrl: url.toString(),
          };
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

const VIDEO_SUBJECT_TABS: Array<{ id: 'all' | SubjectId; label: string }> = [
  { id: 'all', label: 'All Lectures' },
  { id: 'science', label: 'Science' },
  { id: 'algebra', label: 'Algebra' },
  { id: 'geometry', label: 'Geometry' },
  { id: 'history-civics', label: 'History & Civics' },
  { id: 'geography', label: 'Geography' },
  { id: 'english', label: 'English' },
  { id: 'hindi', label: 'Hindi' },
  { id: 'marathi', label: 'Marathi' },
];

export function VideoLecturesSection({
  subjectFilter,
  activeVideoId,
  aiLessons,
  aiGeneratingKey,
  aiErrors,
  onChangeSubjectFilter,
  onSelectVideo,
  onGenerateAILesson,
}: VideoLecturesSectionProps) {
  const [libraryMode, setLibraryMode] = useState<'ai' | 'youtube'>('ai');
  const [aiSubjectId, setAiSubjectId] = useState<SubjectId>(
    subjectFilter === 'all' ? 'science' : subjectFilter
  );
  const [aiChapterId, setAiChapterId] = useState<string>(
    TEXTBOOKS[0].chapters[0].id
  );
  const [customTopicInput, setCustomTopicInput] = useState('');
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [customEmbed, setCustomEmbed] = useState<CustomEmbed | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);

  // Sync AI Subject selector when user switches subject tab
  const effectiveAiSubjectId: SubjectId =
    subjectFilter === 'all' ? aiSubjectId : subjectFilter;

  const selectedAiBook = useMemo(
    () =>
      TEXTBOOKS.find((b) => b.id === effectiveAiSubjectId) ?? TEXTBOOKS[0],
    [effectiveAiSubjectId]
  );

  const selectedAiChapter = useMemo(() => {
    return (
      selectedAiBook.chapters.find((c) => c.id === aiChapterId) ??
      selectedAiBook.chapters[0]
    );
  }, [selectedAiBook, aiChapterId]);

  const subjectReadyLessons = useMemo(() => {
    if (subjectFilter === 'all') {
      return PREGENERATED_LESSON_ENTRIES;
    }
    return PREGENERATED_LESSON_ENTRIES.filter(
      (entry) => entry.subjectId === subjectFilter
    );
  }, [subjectFilter]);

  const activeAiKey = customTopicInput.trim()
    ? `custom:${effectiveAiSubjectId}:${customTopicInput.trim().toLowerCase()}`
    : selectedAiChapter.id;

  const filteredVideos = useMemo(() => {
    if (subjectFilter === 'all') return VIDEO_LECTURES;
    return VIDEO_LECTURES.filter((v) => v.subjectId === subjectFilter);
  }, [subjectFilter]);

  // Always prefer a video inside filteredVideos so switching subjects immediately plays that subject's video!
  const activeLecture: VideoLecture = useMemo(() => {
    return (
      filteredVideos.find((v) => v.id === activeVideoId) ??
      filteredVideos[0] ??
      VIDEO_LECTURES[0]
    );
  }, [activeVideoId, filteredVideos]);

  const activeEmbedSrc = useMemo(() => {
    if (customEmbed) return customEmbed.embedSrc;
    if (activeLecture.embedType === 'playlist') {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${activeLecture.youtubeId}`;
    }
    return `https://www.youtube-nocookie.com/embed/${activeLecture.youtubeId}?rel=0`;
  }, [activeLecture, customEmbed]);

  const handleLoadCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseYouTubeUrl(customUrlInput);
    if (!parsed) {
      setUrlError(
        'Please paste a valid YouTube video or playlist link (e.g. youtube.com/watch?v=... or youtu.be/...).'
      );
      return;
    }
    setUrlError(null);
    setCustomEmbed(parsed);
  };

  const handleSubjectTabClick = (tabId: 'all' | SubjectId) => {
    setCustomEmbed(null);
    onChangeSubjectFilter(tabId);
    if (tabId !== 'all') {
      setAiSubjectId(tabId);
      const book = TEXTBOOKS.find((b) => b.id === tabId);
      if (book && book.chapters[0]) {
        setAiChapterId(book.chapters[0].id);
      }
    }
  };

  return (
    <section
      id="video-lectures"
      className="max-w-[1200px] mx-auto p-4 sm:p-6 lg:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">
            AI Video Studio & Subject Lecture Library
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
            {subjectFilter === 'all'
              ? 'All Class 9 Explanation Videos'
              : `${selectedAiBook.title} — Explanation Videos`}
          </h2>
        </div>

        {/* AI Studio vs YouTube Lectures Mode Switch */}
        <div
          role="group"
          aria-label="Choose video source"
          className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start md:self-auto"
        >
          <button
            type="button"
            onClick={() => setLibraryMode('ai')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              libraryMode === 'ai'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            AI Video Studio
          </button>
          <button
            type="button"
            onClick={() => setLibraryMode('youtube')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              libraryMode === 'youtube'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            YouTube Subject Lectures ({filteredVideos.length})
          </button>
        </div>
      </div>

      {/* Subject Filter Tabs (clicking any subject updates both AI Studio and YouTube player!) */}
      <div className="flex flex-wrap items-center gap-1.5 mb-6">
        {VIDEO_SUBJECT_TABS.map((tab) => {
          const active = subjectFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSubjectTabClick(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-blue-700 dark:bg-blue-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {libraryMode === 'ai' ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5 transition-colors duration-150">
          {/* Subject + Chapter + Optional Custom Topic Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-3">
              <label
                htmlFor="ai-subject-select"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Subject
              </label>
              <select
                id="ai-subject-select"
                value={effectiveAiSubjectId}
                onChange={(e) => {
                  const nextSub = e.target.value as SubjectId;
                  setAiSubjectId(nextSub);
                  onChangeSubjectFilter(nextSub);
                  const book = TEXTBOOKS.find((b) => b.id === nextSub);
                  if (book && book.chapters[0]) {
                    setAiChapterId(book.chapters[0].id);
                  }
                }}
                className="w-full h-10 px-3 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
              >
                {TEXTBOOKS.map((book) => (
                  <option key={book.id} value={book.id}>
                    {book.shortTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="ai-chapter-select"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Textbook Chapter
              </label>
              <select
                id="ai-chapter-select"
                value={selectedAiChapter.id}
                onChange={(e) => {
                  setAiChapterId(e.target.value);
                  setCustomTopicInput('');
                }}
                className="w-full h-10 px-3 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
              >
                {selectedAiBook.chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {String(ch.chapterNumber).padStart(2, '0')}. {ch.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="ai-custom-topic"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Or Specific Topic (Optional)
              </label>
              <input
                id="ai-custom-topic"
                type="text"
                value={customTopicInput}
                onChange={(e) => setCustomTopicInput(e.target.value)}
                placeholder="e.g. Ohm's Law numericals"
                className="w-full h-10 px-3 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                disabled={aiGeneratingKey === activeAiKey}
                onClick={() =>
                  onGenerateAILesson(
                    effectiveAiSubjectId,
                    selectedAiChapter,
                    customTopicInput.trim() || undefined
                  )
                }
                className="w-full h-10 px-4 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {aiGeneratingKey === activeAiKey
                  ? 'Generating...'
                  : 'Create AI Video'}
              </button>
            </div>
          </div>

          {/* 2-Zone Chapter Study Video Theater (All Chapters of Selected Subject Ready) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="lg:col-span-8">
              <AIVideoLessonPlayer
                lesson={aiLessons[activeAiKey] ?? null}
                isGenerating={aiGeneratingKey === activeAiKey}
                error={aiErrors[activeAiKey] ?? null}
                subjectTitle={selectedAiBook.title}
                chapterLabel={
                  customTopicInput.trim()
                    ? customTopicInput.trim()
                    : `Ch ${selectedAiChapter.chapterNumber}: ${selectedAiChapter.title}`
                }
                onGenerate={() =>
                  onGenerateAILesson(
                    effectiveAiSubjectId,
                    selectedAiChapter,
                    customTopicInput.trim() || undefined
                  )
                }
              />
            </div>

            <aside className="lg:col-span-4 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-800/50">
                <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {subjectFilter === 'all'
                    ? 'All Chapter Study Videos'
                    : `${selectedAiBook.shortTitle} Chapter Videos`}
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {subjectReadyLessons.length} ch
                </span>
              </div>

              <div className="max-h-[460px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {subjectReadyLessons.map((entry) => {
                  const isActiveReady =
                    !customTopicInput.trim() &&
                    selectedAiChapter.id === entry.chapterId &&
                    effectiveAiSubjectId === entry.subjectId;
                  const bookShort =
                    TEXTBOOKS.find((b) => b.id === entry.subjectId)?.shortTitle ??
                    '';
                  return (
                    <button
                      key={entry.chapterId}
                      type="button"
                      onClick={() => {
                        setCustomTopicInput('');
                        setAiSubjectId(entry.subjectId);
                        if (
                          subjectFilter !== 'all' &&
                          subjectFilter !== entry.subjectId
                        ) {
                          onChangeSubjectFilter(entry.subjectId);
                        }
                        setAiChapterId(entry.chapterId);
                      }}
                      className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
                        isActiveReady
                          ? 'bg-blue-50/70 dark:bg-blue-950/50'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <PlayCircle
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isActiveReady
                            ? 'text-blue-700 dark:text-blue-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          <span className="font-medium text-slate-700 dark:text-slate-300">
                            {bookShort}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>4 scenes</span>
                        </div>
                        <p
                          className={`text-xs sm:text-sm mt-0.5 leading-snug ${
                            isActiveReady
                              ? 'font-semibold text-blue-800 dark:text-blue-300'
                              : 'font-medium text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {entry.topicLabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      ) : (
        /* 2-Zone YouTube Video Theater */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Player Stage */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors duration-150">
            <div className="aspect-video w-full bg-slate-900">
              <iframe
                key={activeEmbedSrc}
                src={activeEmbedSrc}
                title={customEmbed ? customEmbed.title : activeLecture.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="p-6 space-y-5">
              {customEmbed ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-medium text-blue-700 dark:text-blue-400">
                      Playing Custom Link
                    </p>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                      {customEmbed.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setCustomEmbed(null);
                        setCustomUrlInput('');
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg cursor-pointer"
                    >
                      Return to Subject Lectures
                    </button>
                    <a
                      href={customEmbed.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Open on YouTube
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className="font-medium text-blue-700 dark:text-blue-400">
                          {activeLecture.subjectName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Ch {activeLecture.chapterNumber}:{' '}
                          {activeLecture.chapterTitle}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeLecture.channelName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeLecture.durationLabel}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mt-1.5">
                        {activeLecture.title}
                      </h3>
                    </div>

                    <a
                      href={activeLecture.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Watch on YouTube
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        Topics Covered in This Lecture
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                        {activeLecture.topicsCovered.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/70 rounded-lg p-4">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-1.5">
                        Study Tip While Watching
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {activeLecture.lectureTakeaway}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* Custom YouTube URL Player */}
              <form
                onSubmit={handleLoadCustomUrl}
                className="pt-4 border-t border-slate-200 dark:border-slate-800"
              >
                <label
                  htmlFor="custom-youtube-url"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2"
                >
                  Play Any Extra YouTube Lecture or Playlist on This Site
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Link2 className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="custom-youtube-url"
                      type="text"
                      value={customUrlInput}
                      onChange={(e) => {
                        setCustomUrlInput(e.target.value);
                        if (urlError) setUrlError(null);
                      }}
                      placeholder="Paste YouTube watch or playlist URL (e.g. https://www.youtube.com/watch?v=...)"
                      className="w-full h-10 pl-9 pr-3 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-700 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 h-10 text-xs font-semibold text-white bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Load in Player
                  </button>
                </div>
                {urlError && (
                  <p className="mt-2 text-xs font-medium text-red-700 dark:text-red-400">
                    {urlError}
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Right Playlist Queue */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors duration-150">
            <div className="px-4 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {subjectFilter === 'all'
                  ? 'All Curated Lectures'
                  : `${selectedAiBook.shortTitle} Videos`}
              </h3>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {filteredVideos.length} videos
              </span>
            </div>

            <div className="max-h-[580px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {filteredVideos.map((vid) => {
                const isPlaying = !customEmbed && vid.id === activeLecture.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setCustomEmbed(null);
                      onSelectVideo(vid.id);
                    }}
                    className={`w-full text-left px-4 py-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                      isPlaying
                        ? 'bg-blue-50/70 dark:bg-blue-950/50'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <PlayCircle
                      className={`w-5 h-5 mt-0.5 shrink-0 ${
                        isPlaying
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {vid.subjectName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{vid.durationLabel}</span>
                        {vid.embedType === 'playlist' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-blue-700 dark:text-blue-400 font-medium">
                              Playlist
                            </span>
                          </>
                        )}
                      </div>
                      <p
                        className={`text-sm mt-0.5 leading-snug ${
                          isPlaying
                            ? 'font-semibold text-blue-800 dark:text-blue-300'
                            : 'font-medium text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {vid.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
