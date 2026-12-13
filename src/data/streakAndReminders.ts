export interface DayStreakSlot {
  dateKey: string;
  dayShort: string;
  studied: boolean;
  isToday: boolean;
}

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  last7Days: DayStreakSlot[];
}

export function formatLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function computeStudyStreak(studyDays: string[]): StreakStats {
  const uniqueSet = new Set(studyDays.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
  const sorted = Array.from(uniqueSet).sort();

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayKey = formatLocalDateKey(today);

  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayKey = formatLocalDateKey(yesterday);

  // Compute current consecutive streak ending today or yesterday
  let currentStreak = 0;
  let cursor = new Date(today);
  if (!uniqueSet.has(todayKey) && uniqueSet.has(yesterdayKey)) {
    cursor = new Date(yesterday);
  }
  while (uniqueSet.has(formatLocalDateKey(cursor))) {
    currentStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Compute longest streak across all recorded days
  let longestStreak = 0;
  let run = 0;
  let prevTime: number | null = null;
  for (const key of sorted) {
    const dt = parseDateKey(key);
    dt.setHours(0, 0, 0, 0);
    const time = dt.getTime();
    if (prevTime !== null && Math.round((time - prevTime) / 86400000) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevTime = time;
  }

  // Last 7 days strip (6 days ago -> today)
  const last7Days: DayStreakSlot[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(today);
    d.setDate(today.getDate() - offset);
    const key = formatLocalDateKey(d);
    last7Days.push({
      dateKey: key,
      dayShort: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
      studied: uniqueSet.has(key),
      isToday: key === todayKey,
    });
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    totalActiveDays: sorted.length,
    last7Days,
  };
}

export type BrowserNotificationPermission =
  | 'granted'
  | 'denied'
  | 'default'
  | 'unsupported';

export function getNotificationPermissionState(): BrowserNotificationPermission {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestStudyNotificationPermission(): Promise<BrowserNotificationPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return Notification.permission ?? 'denied';
  }
}

export function triggerStudyPushNotification(
  title: string,
  body: string
): boolean {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return false;
  }
  try {
    const notification = new Notification(title, {
      body,
      tag: 'balbharati-std9-study-reminder',
    });
    notification.onclick = () => {
      try {
        window.focus();
        notification.close();
      } catch {
        // Ignore focus errors in sandboxed frames
      }
    };
    return true;
  } catch {
    return false;
  }
}
