import { Bell, BellOff, Check, Flame, Send } from 'lucide-react';
import {
  BrowserNotificationPermission,
  StreakStats,
} from '../data/streakAndReminders';

interface StudyStreakPanelProps {
  streakStats: StreakStats;
  reminderEnabled: boolean;
  reminderIntervalHours: number;
  notificationPermission: BrowserNotificationPermission;
  reminderFeedback: string | null;
  comebackNudge: string | null;
  onDismissComebackNudge: () => void;
  onToggleReminder: () => void;
  onChangeReminderHours: (hours: number) => void;
  onSendTestNotification: () => void;
}

const REMINDER_HOUR_OPTIONS = [12, 24, 48];

export function StudyStreakPanel({
  streakStats,
  reminderEnabled,
  reminderIntervalHours,
  notificationPermission,
  reminderFeedback,
  comebackNudge,
  onDismissComebackNudge,
  onToggleReminder,
  onChangeReminderHours,
  onSendTestNotification,
}: StudyStreakPanelProps) {
  const permissionLabel =
    notificationPermission === 'granted'
      ? 'Browser notifications allowed'
      : notificationPermission === 'denied'
      ? 'Browser notifications blocked in settings — in-app nudges active'
      : notificationPermission === 'unsupported'
      ? 'Browser Notification API unavailable — in-app nudges active'
      : 'Browser prompt will appear when enabled';

  return (
    <section
      aria-label="Daily Study Streak and Reminders"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5 transition-colors duration-150"
    >
      {comebackNudge && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 rounded-lg px-4 py-3 flex items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
            {comebackNudge}
          </p>
          <button
            type="button"
            onClick={onDismissComebackNudge}
            className="text-xs font-semibold text-amber-800 dark:text-amber-300 hover:underline shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Daily Study Streak & 7-Day Activity Strip */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {streakStats.currentStreak}-Day Study Streak
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  Best streak: {streakStats.longestStreak} days ·{' '}
                  {streakStats.totalActiveDays} total study days
                </p>
              </div>
            </div>
          </div>

          {/* 7-Day Strip */}
          <div className="flex items-center gap-2 pt-1">
            {streakStats.last7Days.map((slot) => (
              <div
                key={slot.dateKey}
                title={`${slot.dateKey}${slot.studied ? ' · Studied' : ' · Missed'}`}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-semibold transition-colors ${
                    slot.studied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700'
                  } ${slot.isToday ? 'ring-2 ring-blue-200 dark:ring-blue-800' : ''}`}
                >
                  {slot.studied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    slot.dayShort
                  )}
                </div>
                <span
                  className={`text-[10px] font-medium ${
                    slot.isToday ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {slot.isToday ? 'Today' : slot.dayShort}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Browser Push Notification Reminder Controls */}
        <div className="lg:col-span-6 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-6 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Study Nudge Notifications
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Get reminded to protect your streak if you stay away too long
              </p>
            </div>

            <div
              role="group"
              aria-label="Inactivity reminder threshold"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start sm:self-auto"
            >
              {REMINDER_HOUR_OPTIONS.map((hrs) => {
                const active = reminderIntervalHours === hrs;
                return (
                  <button
                    key={hrs}
                    type="button"
                    onClick={() => onChangeReminderHours(hrs)}
                    className={`px-2.5 py-1 font-mono text-[11px] rounded-md transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-semibold shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {hrs}h
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleReminder}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                reminderEnabled
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                  : 'bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
              }`}
            >
              {reminderEnabled ? (
                <>
                  <Bell className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                  Reminders Active ({reminderIntervalHours}h) · Turn Off
                </>
              ) : (
                <>
                  <BellOff className="w-3.5 h-3.5" />
                  Enable Study Reminders
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onSendTestNotification}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
              Test Nudge
            </button>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {reminderFeedback ?? permissionLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
