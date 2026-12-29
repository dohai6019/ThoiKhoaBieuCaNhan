export type DayOfWeek = 2 | 3 | 4 | 5 | 6 | 7 | 8; // 2=Thứ 2 ... 7=Thứ 7, 8=Chủ nhật

export type AccentKey = 'cobalt' | 'emerald' | 'violet' | 'amber' | 'rose';
export type DensityMode = 'comfortable' | 'compact';
export type FontScale = 'normal' | 'large';
export type AppTab = 'schedule' | 'exams' | 'code' | 'author';
export type ExamType = 'quiz' | 'midterm' | 'final';

export interface ScheduleItem {
  id: string;
  subjectName: string;
  courseCode: string;
  dayOfWeek: DayOfWeek;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  room: string;
  lecturer: string;
  credits: number;
  color: string;
  reminderEnabled: boolean;
  reminderMinutes: number;
  note?: string;
}

export interface ExamItem {
  id: string;
  subjectName: string;
  courseCode: string;
  type: ExamType;
  date: string;      // YYYY-MM-DD
  startTime: string; // HH:mm
  durationMinutes: number;
  room: string;
  seatOrFormat: string;
  reminderEnabled: boolean;
  completed: boolean;
  note?: string;
}

export interface ThemeSettings {
  darkMode: boolean;
  accent: AccentKey;
  density: DensityMode;
  fontScale: FontScale;
  defaultReminderMinutes: number;
  notificationsEnabled: boolean;
}

export interface AndroidFileEntry {
  path: string;
  name: string;
  language: 'kotlin' | 'java' | 'xml' | 'gradle' | 'yaml' | 'markdown' | 'properties';
  folder: string;
  description: string;
  content: string;
}

export interface AuthorInfo {
  fullName: string;
  studentId: string;
  className: string;
  courseName: string;
  projectTitle: string;
  academicYear: string;
  email: string;
}
