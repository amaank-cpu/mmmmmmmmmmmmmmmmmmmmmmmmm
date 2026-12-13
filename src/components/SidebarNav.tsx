import {
  BarChart3,
  BookOpen,
  FileQuestion,
  LayoutDashboard,
  PlaySquare,
} from 'lucide-react';
import { TEXTBOOKS } from '../data/textbooks';
import { SubjectId } from '../types/curriculum';
import { PomodoroMode, PomodoroTimer } from './PomodoroTimer';

export type WorkspaceView =
  | 'dashboard'
  | 'subjects'
  | 'questions'
  | 'videos'
  | 'progress';

interface SidebarNavProps {
  activeView: WorkspaceView;
  activeSubjectId: SubjectId;
  revisedChapterIds: string[];
  masteredCount: number;
  studyMinutes: number;
  pomodoroMode: PomodoroMode;
  pomodoroFocusMins: number;
  pomodoroSecondsLeft: number;
  pomodoroRunning: boolean;
  pomodoroNotice: string | null;
  onTogglePomodoro: () => void;
  onResetPomodoro: () => void;
  onSwitchPomodoroMode: (mode: PomodoroMode) => void;
  onChangePomodoroDuration: (mins: number) => void;
  onChangeView: (view: WorkspaceView) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
}

export function SidebarNav({
  activeView,
  activeSubjectId,
  revisedChapterIds,
  masteredCount,
  studyMinutes,
  pomodoroMode,
  pomodoroFocusMins,
  pomodoroSecondsLeft,
  pomodoroRunning,
  pomodoroNotice,
  onTogglePomodoro,
  onResetPomodoro,
  onSwitchPomodoroMode,
  onChangePomodoroDuration,
  onChangeView,
  onSelectSubject,
}: SidebarNavProps) {
  const navItems: Array<{
    id: WorkspaceView;
    label: string;
    icon: typeof LayoutDashboard;
    meta?: string;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'subjects', label: 'My Subjects', icon: BookOpen, meta: '8 Books' },
    {
      id: 'questions',
      label: '15 Important Qs',
      icon: FileQuestion,
      meta: `${masteredCount}/15`,
    },
    { id: 'videos', label: 'Video Library', icon: PlaySquare, meta: '86 Ch' },
    { id: 'progress', label: '360° Progress', icon: BarChart3 },
  ];

  return (
    <aside
      aria-label="Workspace Navigation"
      className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 min-h-[calc(100vh-4rem)] transition-colors duration-150"
    >
      <div className="p-4 space-y-1 border-b border-slate-200 dark:border-slate-800">
        <p className="px-3 pb-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
          Student Portal · Std. IX
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-blue-700 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.meta && (
                <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                  {item.meta}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Sidebar Pomodoro Focus Timer */}
      <PomodoroTimer
        mode={pomodoroMode}
        focusDurationMins={pomodoroFocusMins}
        secondsLeft={pomodoroSecondsLeft}
        isRunning={pomodoroRunning}
        studyMinutes={studyMinutes}
        sessionNotice={pomodoroNotice}
        onToggleRun={onTogglePomodoro}
        onReset={onResetPomodoro}
        onSwitchMode={onSwitchPomodoroMode}
        onChangeFocusDuration={onChangePomodoroDuration}
        onOpenProgress={() => onChangeView('progress')}
      />

      {/* Quick Subject Jump List */}
      <div className="p-4 flex-1 overflow-y-auto">
        <p className="px-3 pb-2 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
          MSCERT Textbooks
        </p>
        <div className="space-y-0.5">
          {TEXTBOOKS.map((book) => {
            const isActiveBook =
              activeView === 'subjects' && activeSubjectId === book.id;
            const revised = book.chapters.filter((c) =>
              revisedChapterIds.includes(c.id)
            ).length;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onSelectSubject(book.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-xs rounded-lg transition-colors cursor-pointer ${
                  isActiveBook
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <span className="truncate">{book.shortTitle}</span>
                <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                  {revised}/{book.chapters.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
