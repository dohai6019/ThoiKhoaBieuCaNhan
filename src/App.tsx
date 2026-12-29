/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Bell, Calendar, ClipboardList, Code2, Download, User, X } from 'lucide-react';
import type { AppTab, ExamItem, ScheduleItem, ThemeSettings } from './types/timetable';
import {
  loadExams,
  loadSchedules,
  loadThemeSettings,
  saveExams,
  saveSchedules,
  saveThemeSettings,
} from './utils/storage';
import { downloadAndroidProjectZip } from './data/androidProjectFiles';
import { AUTHOR_INFO } from './data/defaultData';
import { ScheduleView } from './components/ScheduleView';
import { ExamView } from './components/ExamView';
import { AndroidCodeView } from './components/AndroidCodeView';
import { AuthorView } from './components/AuthorView';

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof Calendar }[] = [
  { id: 'schedule', label: 'Thời khóa biểu', icon: Calendar },
  { id: 'exams', label: 'Lịch thi', icon: ClipboardList },
  { id: 'code', label: 'Mã nguồn Android', icon: Code2 },
  { id: 'author', label: 'Tác giả', icon: User },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('schedule');
  const [schedules, setSchedules] = useState<ScheduleItem[]>(() => loadSchedules());
  const [exams, setExams] = useState<ExamItem[]>(() => loadExams());
  const [theme, setTheme] = useState<ThemeSettings>(() => loadThemeSettings());
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState<{ title: string; body: string } | null>(null);

  useEffect(() => {
    saveSchedules(schedules);
  }, [schedules]);

  useEffect(() => {
    saveExams(exams);
  }, [exams]);

  useEffect(() => {
    saveThemeSettings(theme);
    const root = document.documentElement;
    root.classList.toggle('dark', theme.darkMode);
    root.setAttribute('data-accent', theme.accent);
  }, [theme]);

  const showToast = (title: string, body: string) => {
    setToast({ title, body });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleUpdateTheme = (patch: Partial<ThemeSettings>) => {
    setTheme((prev) => ({ ...prev, ...patch }));
  };

  const handleDownloadZip = async () => {
    setDownloading(true);
    try {
      await downloadAndroidProjectZip(schedules, exams, theme);
      showToast(
        'Đã xuất dự án Android Studio',
        'Mở file ZIP trong Android Studio hoặc đẩy lên GitHub để build APK.'
      );
    } catch {
      showToast('Không thể tạo file ZIP', 'Vui lòng thử lại sau.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar Contract: 3 zones (Brand · Nav links · 1 Primary Action) */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setActiveTab('schedule')}
            className="ring-accent shrink-0 text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap dark:text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Lịch Học SV
          </button>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`ring-accent relative shrink-0 py-1 text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'text-accent'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="bg-accent absolute right-0 -bottom-[21px] left-0 h-0.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={downloading}
              className="bg-accent ring-accent inline-flex h-10 shrink-0 items-center gap-2 rounded-lg px-4 text-xs font-semibold text-white transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloading ? 'Đang tạo...' : 'Tải Android ZIP'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-8 pb-28 sm:px-6 md:pb-14 lg:px-8">
        {activeTab === 'schedule' && (
          <ScheduleView
            schedules={schedules}
            theme={theme}
            onAddSchedule={(item) => setSchedules((prev) => [...prev, item])}
            onUpdateSchedule={(item) =>
              setSchedules((prev) => prev.map((s) => (s.id === item.id ? item : s)))
            }
            onDeleteSchedule={(id) =>
              setSchedules((prev) => prev.filter((s) => s.id !== id))
            }
            onToggleReminder={(id) =>
              setSchedules((prev) =>
                prev.map((s) =>
                  s.id === id ? { ...s, reminderEnabled: !s.reminderEnabled } : s
                )
              )
            }
            onUpdateTheme={handleUpdateTheme}
            onNotify={showToast}
          />
        )}

        {activeTab === 'exams' && (
          <ExamView
            exams={exams}
            onAddExam={(item) => setExams((prev) => [...prev, item])}
            onUpdateExam={(item) =>
              setExams((prev) => prev.map((e) => (e.id === item.id ? item : e)))
            }
            onDeleteExam={(id) => setExams((prev) => prev.filter((e) => e.id !== id))}
            onToggleCompleted={(id) =>
              setExams((prev) =>
                prev.map((e) => (e.id === id ? { ...e, completed: !e.completed } : e))
              )
            }
          />
        )}

        {activeTab === 'code' && (
          <AndroidCodeView onDownloadZip={handleDownloadZip} downloading={downloading} />
        )}

        {activeTab === 'author' && (
          <AuthorView onDownloadZip={handleDownloadZip} downloading={downloading} />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="hidden border-t border-slate-200 py-6 text-center text-xs text-slate-500 md:block dark:border-slate-800 dark:text-slate-400">
        <span>{AUTHOR_INFO.fullName}</span>
        <span className="mx-2" aria-hidden="true">·</span>
        <span className="font-mono tabular-nums">{AUTHOR_INFO.studentId}</span>
        <span className="mx-2" aria-hidden="true">·</span>
        <span>Lớp {AUTHOR_INFO.className}</span>
        <span className="mx-2" aria-hidden="true">·</span>
        <span>{AUTHOR_INFO.courseName}</span>
      </footer>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="fixed right-0 bottom-0 left-0 z-40 grid h-16 grid-cols-4 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-900/95"
        aria-label="Điều hướng di động"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                active ? 'text-accent' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="truncate">{item.id === 'code' ? 'Mã nguồn' : item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Reminder / Export Toast Notification */}
      {toast && (
        <div
          className="fixed right-4 bottom-20 z-50 w-[min(360px,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white p-4 shadow-lg md:bottom-6 dark:border-slate-700 dark:bg-slate-900"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <Bell className="text-accent mt-0.5 h-4 w-4 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {toast.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{toast.body}</p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Đóng thông báo"
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
