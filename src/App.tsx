import { useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { ImportantQuestionsSection } from './components/ImportantQuestionsSection';
import { Navbar } from './components/Navbar';
import { ChapterDeckTab, NotesWorkspace } from './components/NotesWorkspace';
import { PomodoroMode } from './components/PomodoroTimer';
import { ProgressOverview } from './components/ProgressOverview';
import { SidebarNav, WorkspaceView } from './components/SidebarNav';
import {
  PersonalStudyNote,
  TopSchoolDashboard,
} from './components/TopSchoolDashboard';
import { VideoLecturesSection } from './components/VideoLecturesSection';
import { computeAchievements } from './data/achievements';
import { PREGENERATED_AI_LESSONS } from './data/pregeneratedAiLessons';
import { useSharedNotesSession } from './hooks/useSharedNotesSession';
import {
  BrowserNotificationPermission,
  computeStudyStreak,
  getNotificationPermissionState,
  requestStudyNotificationPermission,
  triggerStudyPushNotification,
} from './data/streakAndReminders';
import { TEXTBOOKS } from './data/textbooks';
import { VIDEO_LECTURES } from './data/videos';
import {
  AIVideoLesson,
  ChapterMilestoneStatus,
  ChapterNote,
  SubjectId,
} from './types/curriculum';

const STORAGE_KEY = 'balbharati_std9_progress_v1';
const THEME_STORAGE_KEY = 'balbharati_std9_theme_v1';

export type AppTheme = 'light' | 'dark';

function getInitialTheme(): AppTheme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors
  }
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

interface StoredProgress {
  revisedChapterIds: string[];
  inProgressChapterIds: string[];
  bookmarkedChapterIds: string[];
  masteredQuestionIds: number[];
  personalNotes: PersonalStudyNote[];
  studyDays: string[];
  studyMinutes: number;
  lastOpenedAt: number;
  reminderEnabled: boolean;
  reminderIntervalHours: number;
  lastNudgedAt: number | null;
}

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function playPomodoroChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.16);
      gain.gain.setValueAtTime(0.08, now + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.16);
      osc.stop(now + i * 0.16 + 0.36);
    });
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

function loadStoredProgress(): {
  progress: StoredProgress;
  previousOpenedAt: number | null;
} {
  const today = getTodayDateKey();
  const now = Date.now();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        previousOpenedAt: null,
        progress: {
          revisedChapterIds: [],
          inProgressChapterIds: [],
          bookmarkedChapterIds: [],
          masteredQuestionIds: [],
          personalNotes: [],
          studyDays: [today],
          studyMinutes: 0,
          lastOpenedAt: now,
          reminderEnabled: false,
          reminderIntervalHours: 24,
          lastNudgedAt: null,
        },
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    const existingDays = Array.isArray(parsed.studyDays) ? parsed.studyDays : [];
    const studyDays = existingDays.includes(today)
      ? existingDays
      : [...existingDays, today];
    const previousOpenedAt =
      typeof parsed.lastOpenedAt === 'number' && parsed.lastOpenedAt > 0
        ? parsed.lastOpenedAt
        : null;
    const revisedList = Array.isArray(parsed.revisedChapterIds)
      ? parsed.revisedChapterIds
      : [];
    const inProgressList = Array.isArray(parsed.inProgressChapterIds)
      ? parsed.inProgressChapterIds.filter((id) => !revisedList.includes(id))
      : [];
    return {
      previousOpenedAt,
      progress: {
        revisedChapterIds: revisedList,
        inProgressChapterIds: inProgressList,
        bookmarkedChapterIds: Array.isArray(parsed.bookmarkedChapterIds)
          ? parsed.bookmarkedChapterIds
          : [],
        masteredQuestionIds: Array.isArray(parsed.masteredQuestionIds)
          ? parsed.masteredQuestionIds
          : [],
        personalNotes: Array.isArray(parsed.personalNotes)
          ? parsed.personalNotes
          : [],
        studyDays,
        studyMinutes:
          typeof parsed.studyMinutes === 'number' && parsed.studyMinutes >= 0
            ? Math.floor(parsed.studyMinutes)
            : 0,
        lastOpenedAt: now,
        reminderEnabled: Boolean(parsed.reminderEnabled),
        reminderIntervalHours:
          typeof parsed.reminderIntervalHours === 'number' &&
          [12, 24, 48].includes(parsed.reminderIntervalHours)
            ? parsed.reminderIntervalHours
            : 24,
        lastNudgedAt:
          typeof parsed.lastNudgedAt === 'number' ? parsed.lastNudgedAt : null,
      },
    };
  } catch {
    return {
      previousOpenedAt: null,
      progress: {
        revisedChapterIds: [],
        inProgressChapterIds: [],
        bookmarkedChapterIds: [],
        masteredQuestionIds: [],
        personalNotes: [],
        studyDays: [today],
        studyMinutes: 0,
        lastOpenedAt: now,
        reminderEnabled: false,
        reminderIntervalHours: 24,
        lastNudgedAt: null,
      },
    };
  }
}

function getInitialDeepLink(): {
  view: WorkspaceView;
  subjectId: SubjectId;
  chapterId: string;
  deckTab: ChapterDeckTab;
} {
  try {
    const params = new URLSearchParams(window.location.search);
    const subjectParam = params.get('subject') as SubjectId | null;
    const chapterParam = params.get('chapter');
    const tabParam = params.get('tab');

    const matchedBook = subjectParam
      ? TEXTBOOKS.find((b) => b.id === subjectParam)
      : undefined;

    if (matchedBook) {
      const matchedChapter = chapterParam
        ? matchedBook.chapters.find((c) => c.id === chapterParam)
        : undefined;
      const validTab: ChapterDeckTab =
        tabParam === 'shared' ||
        tabParam === 'video' ||
        tabParam === 'practice' ||
        tabParam === 'notes'
          ? tabParam
          : 'notes';
      return {
        view: 'subjects',
        subjectId: matchedBook.id,
        chapterId: (matchedChapter ?? matchedBook.chapters[0]).id,
        deckTab: validTab,
      };
    }

    if (chapterParam) {
      for (const book of TEXTBOOKS) {
        const found = book.chapters.find((c) => c.id === chapterParam);
        if (found) {
          return {
            view: 'subjects',
            subjectId: book.id,
            chapterId: found.id,
            deckTab: tabParam === 'shared' ? 'shared' : 'notes',
          };
        }
      }
    }
  } catch {
    // Ignore URL parsing errors
  }

  return {
    view: 'dashboard',
    subjectId: 'science',
    chapterId: TEXTBOOKS[0].chapters[0].id,
    deckTab: 'notes',
  };
}

export default function App() {
  const [initialRoute] = useState(getInitialDeepLink);
  const [theme, setTheme] = useState<AppTheme>(getInitialTheme);
  const [activeView, setActiveView] = useState<WorkspaceView>(initialRoute.view);
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>(
    initialRoute.subjectId
  );
  const [activeChapterId, setActiveChapterId] = useState<string>(
    initialRoute.chapterId
  );
  const [activeDeckTab, setActiveDeckTab] = useState<ChapterDeckTab>(
    initialRoute.deckTab
  );
  const [videoSubjectFilter, setVideoSubjectFilter] = useState<'all' | SubjectId>('all');
  const [activeVideoId, setActiveVideoId] = useState<string>(
    VIDEO_LECTURES[0].id
  );

  const sharedNotes = useSharedNotesSession(activeChapterId);
  const [questionStudyMode, setQuestionStudyMode] = useState<'study' | 'practice'>(
    'study'
  );

  // In-memory cache pre-seeded with already-generated AI explanation videos across all 8 subjects
  const [aiLessons, setAiLessons] = useState<Record<string, AIVideoLesson>>(() => ({
    ...PREGENERATED_AI_LESSONS,
  }));
  const [aiGeneratingKey, setAiGeneratingKey] = useState<string | null>(null);
  const [aiErrors, setAiErrors] = useState<Record<string, string>>({});

  const [initialBundle] = useState(loadStoredProgress);
  const [progress, setProgress] = useState<StoredProgress>(initialBundle.progress);
  const [notificationPermission, setNotificationPermission] =
    useState<BrowserNotificationPermission>(getNotificationPermissionState);
  const [reminderFeedback, setReminderFeedback] = useState<string | null>(null);
  const [comebackNudge, setComebackNudge] = useState<string | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  // Pomodoro sidebar timer state (persists across view changes; logs every completed focus minute)
  const [pomodoroMode, setPomodoroMode] = useState<PomodoroMode>('focus');
  const [pomodoroFocusMins, setPomodoroFocusMins] = useState<number>(25);
  const [pomodoroSecondsLeft, setPomodoroSecondsLeft] = useState<number>(25 * 60);
  const [pomodoroRunning, setPomodoroRunning] = useState<boolean>(false);
  const [pomodoroNotice, setPomodoroNotice] = useState<string | null>(null);
  const focusElapsedSecsRef = useRef<number>(0);
  const pomodoroSecondsRef = useRef<number>(25 * 60);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage may be unavailable in restricted contexts; keep in-memory state cleanly
    }
  }, [progress]);

  // Check inactivity gap once on initial app mount
  useEffect(() => {
    const prevOpen = initialBundle.previousOpenedAt;
    if (!prevOpen || !initialBundle.progress.reminderEnabled) return;

    const hoursAway = (Date.now() - prevOpen) / 3600000;
    if (hoursAway >= initialBundle.progress.reminderIntervalHours) {
      const stats = computeStudyStreak(initialBundle.progress.studyDays);
      const roundedHours = Math.round(hoursAway);
      const msg = `Welcome back after ${roundedHours}h! Revise one quick chapter today to keep your ${stats.currentStreak}-day study streak alive.`;
      setComebackNudge(msg);
      triggerStudyPushNotification(
        `Balbharati Std IX · ${stats.currentStreak}-Day Streak`,
        msg
      );
      setProgress((curr) => ({ ...curr, lastNudgedAt: Date.now() }));
    }
  }, [initialBundle]);

  // Monitor tab idle duration for study reminder notifications
  useEffect(() => {
    const markActive = () => {
      lastActivityRef.current = Date.now();
    };
    window.addEventListener('pointerdown', markActive, { passive: true });
    window.addEventListener('keydown', markActive, { passive: true });

    const checkInactivity = () => {
      if (!progress.reminderEnabled) return;
      const now = Date.now();
      const thresholdMs = progress.reminderIntervalHours * 3600000;
      const idleMs = now - lastActivityRef.current;
      const sinceLastNudge = progress.lastNudgedAt
        ? now - progress.lastNudgedAt
        : Infinity;

      if (idleMs >= thresholdMs && sinceLastNudge >= thresholdMs) {
        const currentStats = computeStudyStreak(progress.studyDays);
        const nudgeBody = `Time for a 15-minute MSCERT revision session to protect your ${currentStats.currentStreak}-day streak!`;
        setComebackNudge(nudgeBody);
        triggerStudyPushNotification(
          'MSCERT Class 9 Study Reminder',
          nudgeBody
        );
        setProgress((curr) => ({ ...curr, lastNudgedAt: now }));
      }
    };

    const idleCheckId = window.setInterval(checkInactivity, 60000);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkInactivity();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('pointerdown', markActive);
      window.removeEventListener('keydown', markActive);
      window.clearInterval(idleCheckId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [
    progress.reminderEnabled,
    progress.reminderIntervalHours,
    progress.lastNudgedAt,
    progress.studyDays,
  ]);

  useEffect(() => {
    if (!pomodoroRunning) return;

    let lastTick = Date.now();
    const intervalId = window.setInterval(() => {
      const now = Date.now();
      const deltaSecs = Math.max(1, Math.floor((now - lastTick) / 1000));
      lastTick += deltaSecs * 1000;

      const prevLeft = pomodoroSecondsRef.current;
      const consumed = Math.min(prevLeft, deltaSecs);
      const nextLeft = prevLeft - consumed;

      if (pomodoroMode === 'focus' && consumed > 0) {
        const oldElapsed = focusElapsedSecsRef.current;
        const newElapsed = oldElapsed + consumed;
        focusElapsedSecsRef.current = newElapsed;
        const newlyCompletedMins =
          Math.floor(newElapsed / 60) - Math.floor(oldElapsed / 60);
        if (newlyCompletedMins > 0) {
          setProgress((curr) => ({
            ...curr,
            studyMinutes: curr.studyMinutes + newlyCompletedMins,
          }));
        }
      }

      if (nextLeft <= 0) {
        playPomodoroChime();
        setPomodoroRunning(false);
        if (pomodoroMode === 'focus') {
          focusElapsedSecsRef.current = 0;
          const breakSecs = 5 * 60;
          pomodoroSecondsRef.current = breakSecs;
          setPomodoroSecondsLeft(breakSecs);
          setPomodoroMode('break');
          setPomodoroNotice(
            `Focus complete · +${pomodoroFocusMins} study min logged`
          );
        } else {
          const focusSecs = pomodoroFocusMins * 60;
          pomodoroSecondsRef.current = focusSecs;
          setPomodoroSecondsLeft(focusSecs);
          setPomodoroMode('focus');
          setPomodoroNotice('Break over · Ready for your next focus session');
        }
      } else {
        pomodoroSecondsRef.current = nextLeft;
        setPomodoroSecondsLeft(nextLeft);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [pomodoroRunning, pomodoroMode, pomodoroFocusMins]);

  const handleTogglePomodoro = () => {
    setPomodoroNotice(null);
    setPomodoroRunning((prev) => !prev);
  };

  const handleResetPomodoro = () => {
    setPomodoroRunning(false);
    setPomodoroNotice(null);
    focusElapsedSecsRef.current = 0;
    const secs = pomodoroMode === 'focus' ? pomodoroFocusMins * 60 : 5 * 60;
    pomodoroSecondsRef.current = secs;
    setPomodoroSecondsLeft(secs);
  };

  const handleSwitchPomodoroMode = (nextMode: PomodoroMode) => {
    setPomodoroRunning(false);
    setPomodoroNotice(null);
    focusElapsedSecsRef.current = 0;
    setPomodoroMode(nextMode);
    const secs = nextMode === 'focus' ? pomodoroFocusMins * 60 : 5 * 60;
    pomodoroSecondsRef.current = secs;
    setPomodoroSecondsLeft(secs);
  };

  const handleChangePomodoroDuration = (mins: number) => {
    setPomodoroRunning(false);
    setPomodoroNotice(null);
    focusElapsedSecsRef.current = 0;
    setPomodoroFocusMins(mins);
    if (pomodoroMode === 'focus') {
      const secs = mins * 60;
      pomodoroSecondsRef.current = secs;
      setPomodoroSecondsLeft(secs);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeView = (view: WorkspaceView) => {
    setActiveView(view);
    scrollToTop();
  };

  const handleChangeVideoSubjectFilter = (filter: 'all' | SubjectId) => {
    setVideoSubjectFilter(filter);
    if (filter === 'all') {
      setActiveVideoId(VIDEO_LECTURES[0].id);
    } else {
      const firstMatch = VIDEO_LECTURES.find((v) => v.subjectId === filter);
      if (firstMatch) {
        setActiveVideoId(firstMatch.id);
      }
    }
  };

  const markChapterInProgressIfUnstarted = (chapterId: string) => {
    setProgress((prev) => {
      if (
        prev.revisedChapterIds.includes(chapterId) ||
        prev.inProgressChapterIds.includes(chapterId)
      ) {
        return prev;
      }
      return {
        ...prev,
        inProgressChapterIds: [...prev.inProgressChapterIds, chapterId],
      };
    });
  };

  const handleSelectSubject = (subjectId: SubjectId) => {
    setActiveSubjectId(subjectId);
    const book = TEXTBOOKS.find((b) => b.id === subjectId);
    if (book && book.chapters.length > 0) {
      setActiveChapterId(book.chapters[0].id);
      markChapterInProgressIfUnstarted(book.chapters[0].id);
    }
    setActiveDeckTab('notes');
    // Keep Video Library synced to the clicked subject
    handleChangeVideoSubjectFilter(subjectId);
    setActiveView('subjects');
    scrollToTop();
  };

  const handleOpenSubjectVideos = (subjectId: SubjectId) => {
    setActiveSubjectId(subjectId);
    handleChangeVideoSubjectFilter(subjectId);
    setActiveView('videos');
    scrollToTop();
  };

  const handleJumpToChapter = (subjectId: SubjectId, chapterId: string) => {
    setActiveSubjectId(subjectId);
    setActiveChapterId(chapterId);
    markChapterInProgressIfUnstarted(chapterId);
    setActiveDeckTab('notes');
    handleChangeVideoSubjectFilter(subjectId);
    setActiveView('subjects');
    scrollToTop();
  };

  const handleSelectChapterInWorkspace = (chapterId: string) => {
    setActiveChapterId(chapterId);
    markChapterInProgressIfUnstarted(chapterId);
  };

  const handleOpenSharedNotesSession = (
    subjectId: SubjectId,
    chapterId?: string
  ) => {
    const book = TEXTBOOKS.find((b) => b.id === subjectId) ?? TEXTBOOKS[0];
    const targetChapterId =
      chapterId && book.chapters.some((c) => c.id === chapterId)
        ? chapterId
        : book.chapters[0].id;
    setActiveSubjectId(book.id);
    setActiveChapterId(targetChapterId);
    markChapterInProgressIfUnstarted(targetChapterId);
    setActiveDeckTab('shared');
    handleChangeVideoSubjectFilter(book.id);
    setActiveView('subjects');
    scrollToTop();
  };

  const handleOpenVideoFromChapter = (videoId: string, subjectId: SubjectId) => {
    setVideoSubjectFilter(subjectId);
    setActiveVideoId(videoId);
    setActiveView('videos');
    scrollToTop();
  };

  const handleStartPractice = () => {
    setQuestionStudyMode('practice');
    setActiveView('questions');
    scrollToTop();
  };

  const handleGenerateAILesson = async (
    subjectId: SubjectId,
    chapter: ChapterNote,
    customTopic?: string
  ) => {
    const cacheKey = customTopic
      ? `custom:${subjectId}:${customTopic.toLowerCase()}`
      : chapter.id;

    const book = TEXTBOOKS.find((b) => b.id === subjectId) ?? TEXTBOOKS[0];

    setAiGeneratingKey(cacheKey);
    setAiErrors((prev) => {
      const copy = { ...prev };
      delete copy[cacheKey];
      return copy;
    });

    try {
      const response = await fetch('/api/ai-video-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId,
          subjectTitle: book.title,
          chapterNumber: chapter.chapterNumber,
          chapterTitle: chapter.title,
          overview: chapter.overview,
          keyPoints: chapter.coreConcepts.flatMap((c) => c.points),
          formulas: (chapter.formulasOrRules ?? []).map(
            (f) => `${f.label}: ${f.expression}`
          ),
          customTopic,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          typeof data?.error === 'string'
            ? data.error
            : 'Failed to generate AI video lesson.'
        );
      }

      setAiLessons((prev) => ({
        ...prev,
        [cacheKey]: data as AIVideoLesson,
      }));
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Network error while generating AI explanation video.';
      setAiErrors((prev) => ({
        ...prev,
        [cacheKey]: message,
      }));
    } finally {
      setAiGeneratingKey((curr) => (curr === cacheKey ? null : curr));
    }
  };

  const setChapterStatus = (
    chapterId: string,
    status: ChapterMilestoneStatus
  ) => {
    setProgress((prev) => {
      const nextRevised = prev.revisedChapterIds.filter(
        (id) => id !== chapterId
      );
      const nextInProgress = prev.inProgressChapterIds.filter(
        (id) => id !== chapterId
      );
      if (status === 'completed') {
        nextRevised.push(chapterId);
      } else if (status === 'in-progress') {
        nextInProgress.push(chapterId);
      }
      return {
        ...prev,
        revisedChapterIds: nextRevised,
        inProgressChapterIds: nextInProgress,
      };
    });
  };

  const toggleRevised = (chapterId: string) => {
    setProgress((prev) => {
      const isCurrentlyRevised = prev.revisedChapterIds.includes(chapterId);
      return {
        ...prev,
        revisedChapterIds: isCurrentlyRevised
          ? prev.revisedChapterIds.filter((id) => id !== chapterId)
          : [...prev.revisedChapterIds, chapterId],
        inProgressChapterIds: prev.inProgressChapterIds.filter(
          (id) => id !== chapterId
        ),
      };
    });
  };

  const toggleInProgress = (chapterId: string) => {
    setProgress((prev) => {
      const isCurrentlyInProgress =
        !prev.revisedChapterIds.includes(chapterId) &&
        prev.inProgressChapterIds.includes(chapterId);
      return {
        ...prev,
        revisedChapterIds: prev.revisedChapterIds.filter(
          (id) => id !== chapterId
        ),
        inProgressChapterIds: isCurrentlyInProgress
          ? prev.inProgressChapterIds.filter((id) => id !== chapterId)
          : [...prev.inProgressChapterIds, chapterId],
      };
    });
  };

  const toggleBookmark = (chapterId: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarkedChapterIds: prev.bookmarkedChapterIds.includes(chapterId)
        ? prev.bookmarkedChapterIds.filter((id) => id !== chapterId)
        : [...prev.bookmarkedChapterIds, chapterId],
    }));
  };

  const toggleMasteredQuestion = (questionId: number) => {
    setProgress((prev) => ({
      ...prev,
      masteredQuestionIds: prev.masteredQuestionIds.includes(questionId)
        ? prev.masteredQuestionIds.filter((id) => id !== questionId)
        : [...prev.masteredQuestionIds, questionId],
    }));
  };

  const addPersonalNote = (subjectLabel: string, text: string) => {
    const newNote: PersonalStudyNote = {
      id: `note-${Date.now()}`,
      subjectLabel,
      text,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
    };
    setProgress((prev) => ({
      ...prev,
      personalNotes: [newNote, ...prev.personalNotes],
    }));
  };

  const deletePersonalNote = (noteId: string) => {
    setProgress((prev) => ({
      ...prev,
      personalNotes: prev.personalNotes.filter((n) => n.id !== noteId),
    }));
  };

  const resetAllProgress = () => {
    setProgress((curr) => ({
      revisedChapterIds: [],
      inProgressChapterIds: [],
      bookmarkedChapterIds: [],
      masteredQuestionIds: [],
      personalNotes: [],
      studyDays: [getTodayDateKey()],
      studyMinutes: 0,
      lastOpenedAt: Date.now(),
      reminderEnabled: curr.reminderEnabled,
      reminderIntervalHours: curr.reminderIntervalHours,
      lastNudgedAt: null,
    }));
  };

  const streakStats = computeStudyStreak(progress.studyDays);

  const handleToggleReminder = async () => {
    if (progress.reminderEnabled) {
      setProgress((curr) => ({ ...curr, reminderEnabled: false }));
      setReminderFeedback('Study reminders paused.');
      return;
    }

    const perm = await requestStudyNotificationPermission();
    setNotificationPermission(perm);
    setProgress((curr) => ({ ...curr, reminderEnabled: true }));
    if (perm === 'granted') {
      setReminderFeedback(
        `Reminders active! We will nudge you after ${progress.reminderIntervalHours}h of inactivity.`
      );
    } else if (perm === 'denied') {
      setReminderFeedback(
        'Browser notifications are blocked in settings; in-app streak nudges remain active.'
      );
    } else {
      setReminderFeedback(
        `In-app streak reminders enabled (${progress.reminderIntervalHours}h interval).`
      );
    }
  };

  const handleChangeReminderHours = (hours: number) => {
    setProgress((curr) => ({ ...curr, reminderIntervalHours: hours }));
    setReminderFeedback(`Inactivity reminder updated to ${hours} hours.`);
  };

  const handleSendTestNotification = async () => {
    let perm = getNotificationPermissionState();
    if (perm === 'default') {
      perm = await requestStudyNotificationPermission();
    }
    setNotificationPermission(perm);

    const book =
      TEXTBOOKS.find((b) => b.id === activeSubjectId) ?? TEXTBOOKS[0];
    const title = `Balbharati Std IX · ${streakStats.currentStreak}-Day Streak`;
    const body = `Ready for ${book.shortTitle}? One chapter or 15-min Pomodoro keeps your streak going!`;

    const fired = triggerStudyPushNotification(title, body);
    if (fired) {
      setReminderFeedback('Test browser push notification sent!');
    } else {
      setComebackNudge(body);
      setReminderFeedback(
        'Browser push blocked or unsupported in this frame — showed in-app study nudge above.'
      );
    }
  };

  const achievements = computeAchievements({
    revisedChapterIds: progress.revisedChapterIds,
    bookmarkedChapterIds: progress.bookmarkedChapterIds,
    masteredQuestionIds: progress.masteredQuestionIds,
    personalNotesCount: progress.personalNotes.length,
    studyDays: progress.studyDays,
    studyMinutes: progress.studyMinutes,
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 text-[#0F172A] dark:text-slate-100 transition-colors duration-150">
      <Navbar
        activeView={activeView}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onChangeView={handleChangeView}
        onStartPractice={handleStartPractice}
      />

      <div className="flex-1 flex">
        <SidebarNav
          activeView={activeView}
          activeSubjectId={activeSubjectId}
          revisedChapterIds={progress.revisedChapterIds}
          masteredCount={progress.masteredQuestionIds.length}
          studyMinutes={progress.studyMinutes}
          pomodoroMode={pomodoroMode}
          pomodoroFocusMins={pomodoroFocusMins}
          pomodoroSecondsLeft={pomodoroSecondsLeft}
          pomodoroRunning={pomodoroRunning}
          pomodoroNotice={pomodoroNotice}
          onTogglePomodoro={handleTogglePomodoro}
          onResetPomodoro={handleResetPomodoro}
          onSwitchPomodoroMode={handleSwitchPomodoroMode}
          onChangePomodoroDuration={handleChangePomodoroDuration}
          onChangeView={handleChangeView}
          onSelectSubject={handleSelectSubject}
        />

        <main className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1">
            {activeView === 'dashboard' && (
              <TopSchoolDashboard
                activeSubjectId={activeSubjectId}
                activeChapterId={activeChapterId}
                revisedChapterIds={progress.revisedChapterIds}
                inProgressChapterIds={progress.inProgressChapterIds}
                bookmarkedChapterIds={progress.bookmarkedChapterIds}
                masteredQuestionIds={progress.masteredQuestionIds}
                personalNotes={progress.personalNotes}
                achievements={achievements}
                studyMinutes={progress.studyMinutes}
                streakStats={streakStats}
                reminderEnabled={progress.reminderEnabled}
                reminderIntervalHours={progress.reminderIntervalHours}
                notificationPermission={notificationPermission}
                reminderFeedback={reminderFeedback}
                comebackNudge={comebackNudge}
                onDismissComebackNudge={() => setComebackNudge(null)}
                onToggleReminder={handleToggleReminder}
                onChangeReminderHours={handleChangeReminderHours}
                onSendTestNotification={handleSendTestNotification}
                onAddPersonalNote={addPersonalNote}
                onDeletePersonalNote={deletePersonalNote}
                onOpenSubject={handleSelectSubject}
                onOpenSubjectVideos={handleOpenSubjectVideos}
                onJumpToChapter={handleJumpToChapter}
                onOpenSharedNotesSession={handleOpenSharedNotesSession}
                communityCountsBySubject={sharedNotes.countsBySubject}
                totalCommunityNotes={sharedNotes.notes.length}
                onSetChapterStatus={setChapterStatus}
                onNavigateView={handleChangeView}
                onStartPractice={handleStartPractice}
              />
            )}

            {activeView === 'subjects' && (
              <NotesWorkspace
                activeSubjectId={activeSubjectId}
                activeChapterId={activeChapterId}
                activeDeckTab={activeDeckTab}
                revisedChapterIds={progress.revisedChapterIds}
                inProgressChapterIds={progress.inProgressChapterIds}
                bookmarkedChapterIds={progress.bookmarkedChapterIds}
                aiLessons={aiLessons}
                aiGeneratingKey={aiGeneratingKey}
                aiErrors={aiErrors}
                communityNotes={sharedNotes.notes}
                communityCountsByChapter={sharedNotes.countsByChapter}
                activeSharedRooms={sharedNotes.activeRooms}
                sharedSessionId={sharedNotes.sessionId}
                sharedPeerName={sharedNotes.peerName}
                sharedWsStatus={sharedNotes.wsStatus}
                sharedLoading={sharedNotes.isLoading}
                sharedError={sharedNotes.error}
                onChangeDeckTab={setActiveDeckTab}
                onUpdatePeerName={sharedNotes.updatePeerName}
                onPublishCommunityNote={sharedNotes.publishNote}
                onToggleCommunityUpvote={sharedNotes.toggleUpvote}
                onDeleteCommunityNote={sharedNotes.deleteNote}
                onSelectSubject={handleSelectSubject}
                onSelectChapter={handleSelectChapterInWorkspace}
                onJumpToChapter={handleOpenSharedNotesSession}
                onToggleRevised={toggleRevised}
                onToggleInProgress={toggleInProgress}
                onToggleBookmark={toggleBookmark}
                onOpenVideo={handleOpenVideoFromChapter}
                onGenerateAILesson={handleGenerateAILesson}
                onJumpToImportantQuestions={handleStartPractice}
                onBackToDashboard={() => handleChangeView('dashboard')}
              />
            )}

            {activeView === 'questions' && (
              <ImportantQuestionsSection
                masteredQuestionIds={progress.masteredQuestionIds}
                onToggleMastered={toggleMasteredQuestion}
                studyMode={questionStudyMode}
                onChangeMode={setQuestionStudyMode}
              />
            )}

            {activeView === 'videos' && (
              <VideoLecturesSection
                subjectFilter={videoSubjectFilter}
                activeVideoId={activeVideoId}
                aiLessons={aiLessons}
                aiGeneratingKey={aiGeneratingKey}
                aiErrors={aiErrors}
                onChangeSubjectFilter={handleChangeVideoSubjectFilter}
                onSelectVideo={setActiveVideoId}
                onGenerateAILesson={handleGenerateAILesson}
              />
            )}

            {activeView === 'progress' && (
              <ProgressOverview
                revisedChapterIds={progress.revisedChapterIds}
                inProgressChapterIds={progress.inProgressChapterIds}
                bookmarkedChapterIds={progress.bookmarkedChapterIds}
                masteredQuestionIds={progress.masteredQuestionIds}
                studyMinutes={progress.studyMinutes}
                onJumpToChapter={handleJumpToChapter}
                onResetAllProgress={resetAllProgress}
              />
            )}
          </div>

          <Footer
            onSelectSubject={handleSelectSubject}
            onChangeView={handleChangeView}
          />
        </main>
      </div>
    </div>
  );
}
