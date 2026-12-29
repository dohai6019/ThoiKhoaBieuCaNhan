import type { DayOfWeek, ExamItem, ScheduleItem, ThemeSettings } from '../types/timetable';
import { DEFAULT_THEME_SETTINGS, INITIAL_EXAMS, INITIAL_SCHEDULES } from '../data/defaultData';

const KEYS = {
  SCHEDULES: 'lichhoc_sv_schedules_v1',
  EXAMS: 'lichhoc_sv_exams_v1',
  THEME: 'lichhoc_sv_theme_v1',
};

export function loadSchedules(): ScheduleItem[] {
  try {
    const raw = localStorage.getItem(KEYS.SCHEDULES);
    if (!raw) return INITIAL_SCHEDULES;
    const parsed = JSON.parse(raw) as ScheduleItem[];
    return Array.isArray(parsed) ? parsed : INITIAL_SCHEDULES;
  } catch {
    return INITIAL_SCHEDULES;
  }
}

export function saveSchedules(items: ScheduleItem[]): void {
  try {
    localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function loadExams(): ExamItem[] {
  try {
    const raw = localStorage.getItem(KEYS.EXAMS);
    if (!raw) return INITIAL_EXAMS;
    const parsed = JSON.parse(raw) as ExamItem[];
    return Array.isArray(parsed) ? parsed : INITIAL_EXAMS;
  } catch {
    return INITIAL_EXAMS;
  }
}

export function saveExams(items: ExamItem[]): void {
  try {
    localStorage.setItem(KEYS.EXAMS, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

export function loadThemeSettings(): ThemeSettings {
  try {
    const raw = localStorage.getItem(KEYS.THEME);
    if (!raw) return DEFAULT_THEME_SETTINGS;
    return { ...DEFAULT_THEME_SETTINGS, ...(JSON.parse(raw) as Partial<ThemeSettings>) };
  } catch {
    return DEFAULT_THEME_SETTINGS;
  }
}

export function saveThemeSettings(settings: ThemeSettings): void {
  try {
    localStorage.setItem(KEYS.THEME, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function getTodayDayOfWeek(): DayOfWeek {
  const jsDay = new Date().getDay(); // 0=Sun, 1=Mon...
  if (jsDay === 0) return 8;
  return (jsDay + 1) as DayOfWeek;
}

export function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((n) => Number(n));
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function getDayLabel(day: DayOfWeek): string {
  return day === 8 ? 'Chủ nhật' : `Thứ ${day}`;
}

export function getExamTypeLabel(type: ExamItem['type']): string {
  if (type === 'midterm') return 'Giữa kỳ';
  if (type === 'final') return 'Cuối kỳ';
  return 'Kiểm tra';
}

export function getDaysUntil(dateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 0;
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatDateVN(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function findNextUpcomingClass(schedules: ScheduleItem[]): {
  item: ScheduleItem;
  minutesAway: number;
  dayOffset: number;
} | null {
  if (schedules.length === 0) return null;
  const now = new Date();
  const currentDay = getTodayDayOfWeek();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let best: { item: ScheduleItem; minutesAway: number; dayOffset: number } | null = null;

  for (const item of schedules) {
    let dayOffset = item.dayOfWeek - currentDay;
    if (dayOffset < 0) dayOffset += 7;
    const startMin = timeToMinutes(item.startTime);
    let minutesAway = dayOffset * 1440 + (startMin - currentMinutes);
    if (minutesAway <= 0) {
      dayOffset += 7;
      minutesAway += 7 * 1440;
    }
    if (!best || minutesAway < best.minutesAway) {
      best = { item, minutesAway, dayOffset };
    }
  }

  return best;
}

export function formatCountdownMinutes(totalMinutes: number): string {
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const mins = totalMinutes % 60;
  if (days > 0) return `${days} ngày ${hours} giờ`;
  if (hours > 0) return `${hours} giờ ${mins} phút`;
  return `${mins} phút`;
}
