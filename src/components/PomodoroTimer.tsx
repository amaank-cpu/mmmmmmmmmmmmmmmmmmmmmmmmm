import { Clock, Pause, Play, RotateCcw } from 'lucide-react';

export type PomodoroMode = 'focus' | 'break';

interface PomodoroTimerProps {
  mode: PomodoroMode;
  focusDurationMins: number;
  secondsLeft: number;
  isRunning: boolean;
  studyMinutes: number;
  sessionNotice: string | null;
  onToggleRun: () => void;
  onReset: () => void;
  onSwitchMode: (mode: PomodoroMode) => void;
  onChangeFocusDuration: (mins: number) => void;
  onOpenProgress: () => void;
}

const FOCUS_PRESETS = [15, 25, 45];

function formatCountdown(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function PomodoroTimer({
  mode,
  focusDurationMins,
  secondsLeft,
  isRunning,
  studyMinutes,
  sessionNotice,
  onToggleRun,
  onReset,
  onSwitchMode,
  onChangeFocusDuration,
  onOpenProgress,
}: PomodoroTimerProps) {
  const totalSeconds =
    mode === 'focus' ? focusDurationMins * 60 : 5 * 60;
  const elapsedPct = Math.min(
    100,
    Math.max(0, Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100))
  );

  return (
    <div className="p-4 border-b border-slate-200 dark:border-slate-800">
      <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-3">
        {/* Header & Mode Switch */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
            <Clock className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
            <span>Pomodoro Timer</span>
          </div>

          <div
            role="group"
            aria-label="Timer mode"
            className="flex items-center gap-0.5 p-0.5 bg-slate-200/80 dark:bg-slate-900/80 rounded-md"
          >
            <button
              type="button"
              onClick={() => onSwitchMode('focus')}
              className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                mode === 'focus'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Focus
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('break')}
              className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                mode === 'break'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Break
            </button>
          </div>
        </div>

        {/* Countdown Display */}
        <div className="flex items-baseline justify-between gap-2">
          <span
            aria-live="off"
            className="font-mono text-2xl font-bold text-slate-900 dark:text-white tabular-nums tracking-tight"
          >
            {formatCountdown(secondsLeft)}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {mode === 'focus' ? 'Study session' : '5 min rest'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              mode === 'focus' ? 'bg-blue-700 dark:bg-blue-500' : 'bg-emerald-600 dark:bg-emerald-500'
            }`}
            style={{ width: `${elapsedPct}%` }}
          />
        </div>

        {/* Duration Selector (Focus mode when paused/idle) */}
        {mode === 'focus' && !isRunning && (
          <div
            role="group"
            aria-label="Focus session length"
            className="grid grid-cols-3 gap-1"
          >
            {FOCUS_PRESETS.map((mins) => {
              const selected = focusDurationMins === mins;
              return (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onChangeFocusDuration(mins)}
                  className={`py-1 font-mono text-[11px] rounded-md border transition-colors cursor-pointer tabular-nums ${
                    selected
                      ? 'bg-blue-50 dark:bg-blue-950/70 border-blue-600 dark:border-blue-500 text-blue-800 dark:text-blue-300 font-semibold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {mins}m
                </button>
              );
            })}
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleRun}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              isRunning
                ? 'bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white'
                : 'bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Start
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="Reset Pomodoro timer"
            className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {sessionNotice && (
          <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 leading-snug">
            {sessionNotice}
          </p>
        )}

        {/* Study Minutes Logged Link */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-[11px]">
          <span className="text-slate-500 dark:text-slate-400">Logged today & total</span>
          <button
            type="button"
            onClick={onOpenProgress}
            className="font-mono font-semibold text-blue-700 dark:text-blue-400 hover:underline tabular-nums cursor-pointer"
          >
            {studyMinutes} min
          </button>
        </div>
      </div>
    </div>
  );
}
