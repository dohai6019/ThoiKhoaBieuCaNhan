import { useMemo, useState } from 'react';
import {
  Bell,
  BellOff,
  Calendar,
  Clock,
  Moon,
  Pencil,
  Plus,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import type { DayOfWeek, ScheduleItem, ThemeSettings } from '../types/timetable';
import {
  ACCENT_OPTIONS,
  DAYS_OF_WEEK,
  REMINDER_OPTIONS,
  SUBJECT_COLORS,
} from '../data/defaultData';
import {
  findNextUpcomingClass,
  formatCountdownMinutes,
  getDayLabel,
  getTodayDayOfWeek,
  timeToMinutes,
} from '../utils/storage';

interface ScheduleViewProps {
  schedules: ScheduleItem[];
  theme: ThemeSettings;
  onAddSchedule: (item: ScheduleItem) => void;
  onUpdateSchedule: (item: ScheduleItem) => void;
  onDeleteSchedule: (id: string) => void;
  onToggleReminder: (id: string) => void;
  onUpdateTheme: (patch: Partial<ThemeSettings>) => void;
  onNotify: (title: string, body: string) => void;
}

const EMPTY_FORM = {
  subjectName: '',
  courseCode: '',
  dayOfWeek: 2 as DayOfWeek,
  startTime: '07:30',
  endTime: '10:00',
  room: '',
  lecturer: '',
  credits: 3,
  color: SUBJECT_COLORS[0],
  reminderEnabled: true,
  reminderMinutes: 15,
  note: '',
};

export function ScheduleView({
  schedules,
  theme,
  onAddSchedule,
  onUpdateSchedule,
  onDeleteSchedule,
  onToggleReminder,
  onUpdateTheme,
  onNotify,
}: ScheduleViewProps) {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | 'all'>(() => getTodayDayOfWeek());
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const nextClass = useMemo(() => findNextUpcomingClass(schedules), [schedules]);

  const totalCredits = useMemo(() => {
    const seen = new Set<string>();
    let sum = 0;
    for (const s of schedules) {
      const key = s.courseCode.trim() || s.subjectName.trim();
      if (!seen.has(key)) {
        seen.add(key);
        sum += s.credits;
      }
    }
    return sum;
  }, [schedules]);

  const activeReminders = useMemo(
    () => schedules.filter((s) => s.reminderEnabled).length,
    [schedules]
  );

  const visibleSchedules = useMemo(() => {
    const list =
      selectedDay === 'all'
        ? schedules
        : schedules.filter((s) => s.dayOfWeek === selectedDay);
    return [...list].sort((a, b) => {
      if (a.dayOfWeek !== b.dayOfWeek) return a.dayOfWeek - b.dayOfWeek;
      return timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
    });
  }, [schedules, selectedDay]);

  const groupedByDay = useMemo(() => {
    return DAYS_OF_WEEK.map((d) => ({
      ...d,
      items: schedules
        .filter((s) => s.dayOfWeek === d.value)
        .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime)),
    })).filter((g) => g.items.length > 0);
  }, [schedules]);

  const openAddModal = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      dayOfWeek: selectedDay === 'all' ? getTodayDayOfWeek() : selectedDay,
      reminderMinutes: theme.defaultReminderMinutes,
      color: SUBJECT_COLORS[schedules.length % SUBJECT_COLORS.length],
    });
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (item: ScheduleItem) => {
    setEditingId(item.id);
    setForm({
      subjectName: item.subjectName,
      courseCode: item.courseCode,
      dayOfWeek: item.dayOfWeek,
      startTime: item.startTime,
      endTime: item.endTime,
      room: item.room,
      lecturer: item.lecturer,
      credits: item.credits,
      color: item.color,
      reminderEnabled: item.reminderEnabled,
      reminderMinutes: item.reminderMinutes,
      note: item.note || '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subjectName.trim()) {
      setFormError('Vui lòng nhập tên môn học.');
      return;
    }
    if (timeToMinutes(form.endTime) <= timeToMinutes(form.startTime)) {
      setFormError('Giờ kết thúc phải sau giờ bắt đầu.');
      return;
    }

    const payload: ScheduleItem = {
      id: editingId || `sch-${Date.now()}`,
      subjectName: form.subjectName.trim(),
      courseCode: form.courseCode.trim() || 'HP',
      dayOfWeek: form.dayOfWeek,
      startTime: form.startTime,
      endTime: form.endTime,
      room: form.room.trim() || 'Chưa cập nhật',
      lecturer: form.lecturer.trim() || 'Đang cập nhật',
      credits: Math.max(1, Math.min(10, Number(form.credits) || 3)),
      color: form.color,
      reminderEnabled: form.reminderEnabled,
      reminderMinutes: Number(form.reminderMinutes) || theme.defaultReminderMinutes,
      note: form.note.trim(),
    };

    if (editingId) {
      onUpdateSchedule(payload);
    } else {
      onAddSchedule(payload);
      if (selectedDay !== 'all') setSelectedDay(payload.dayOfWeek);
    }
    setModalOpen(false);
  };

  const handleTestReminder = async () => {
    const sample = nextClass?.item || schedules[0];
    const title = sample ? `Nhắc lịch: ${sample.subjectName}` : 'Nhắc lịch học';
    const body = sample
      ? `${getDayLabel(sample.dayOfWeek)} · ${sample.startTime} tại phòng ${sample.room} (trước ${sample.reminderMinutes} phút)`
      : 'Thông báo nhắc lịch đã sẵn sàng hoạt động.';

    if ('Notification' in window) {
      if (Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      if (Notification.permission === 'granted') {
        new Notification(title, { body });
      }
    }
    onNotify(title, body);
  };

  const rowPadding = theme.density === 'compact' ? 'py-3 px-4' : 'py-4 px-5';

  return (
    <div className="space-y-8">
      {/* Compact heading row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Thời khóa biểu sinh viên
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            <span className="tabular-nums">{schedules.length} buổi học</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="tabular-nums">{totalCredits} tín chỉ</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="tabular-nums">{activeReminders} lịch đang bật nhắc nhở</span>
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="bg-accent ring-accent inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm lịch học</span>
        </button>
      </div>

      {/* Main 2-column workspace */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Day switcher & timetable list */}
        <section className="space-y-5 lg:col-span-8">
          {/* Interactive Day-of-Week Filter Bar */}
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900">
            {DAYS_OF_WEEK.map((day) => {
              const count = schedules.filter((s) => s.dayOfWeek === day.value).length;
              const isActive = selectedDay === day.value;
              return (
                <button
                  key={day.value}
                  type="button"
                  onClick={() => setSelectedDay(day.value)}
                  className={`ring-accent flex min-h-[44px] flex-1 shrink-0 flex-col items-center justify-center rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-accent text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                  }`}
                >
                  <span>{day.short}</span>
                  <span
                    className={`mt-0.5 text-[11px] tabular-nums ${
                      isActive ? 'text-white/85' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedDay('all')}
              className={`ring-accent flex min-h-[44px] shrink-0 items-center justify-center rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedDay === 'all'
                  ? 'bg-accent text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              Cả tuần
            </button>
          </div>

          {/* Timetable List */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            {visibleSchedules.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <Calendar className="mx-auto h-9 w-9 text-slate-300 dark:text-slate-600" />
                <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                  Không có lịch học trong {selectedDay === 'all' ? 'tuần này' : getDayLabel(selectedDay)}
                </h2>
                <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                  Thêm buổi học mới để hiển thị theo thứ và tự động kích hoạt thông báo nhắc giờ vào lớp.
                </p>
                <button
                  type="button"
                  onClick={openAddModal}
                  className="bg-accent ring-accent mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium text-white transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Thêm lịch học đầu tiên</span>
                </button>
              </div>
            ) : selectedDay === 'all' ? (
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {groupedByDay.map((group) => (
                  <div key={group.value}>
                    <div className="flex items-center justify-between bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-600 dark:bg-slate-800/50 dark:text-slate-300">
                      <span>{group.label}</span>
                      <span className="tabular-nums text-slate-500 dark:text-slate-400">
                        {group.items.length} buổi
                      </span>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {group.items.map((item) => (
                        <ScheduleRow
                          key={item.id}
                          item={item}
                          rowPadding={rowPadding}
                          fontScale={theme.fontScale}
                          onEdit={() => openEditModal(item)}
                          onDelete={() => onDeleteSchedule(item.id)}
                          onToggleReminder={() => onToggleReminder(item.id)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
                  <span>{getDayLabel(selectedDay)}</span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    {visibleSchedules.length} buổi học
                  </span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {visibleSchedules.map((item) => (
                    <ScheduleRow
                      key={item.id}
                      item={item}
                      rowPadding={rowPadding}
                      fontScale={theme.fontScale}
                      onEdit={() => openEditModal(item)}
                      onDelete={() => onDeleteSchedule(item.id)}
                      onToggleReminder={() => onToggleReminder(item.id)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Right: Upcoming Reminder & Theme Customization Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Next class reminder block */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Buổi học sắp tới
              </h2>
              <Clock className="h-4 w-4 text-slate-400" />
            </div>
            {nextClass ? (
              <div className="mt-4">
                <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {nextClass.item.subjectName}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span>{getDayLabel(nextClass.item.dayOfWeek)}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {nextClass.item.startTime} – {nextClass.item.endTime}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>Phòng {nextClass.item.room}</span>
                </p>
                <p className="text-accent mt-3 text-sm font-semibold tabular-nums">
                  Bắt đầu sau {formatCountdownMinutes(nextClass.minutesAway)}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Chưa có buổi học nào được thêm.
              </p>
            )}
            <button
              type="button"
              onClick={handleTestReminder}
              className="ring-accent mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Bell className="h-4 w-4" />
              <span>Thử thông báo nhắc lịch</span>
            </button>
          </div>

          {/* Theme Customization block */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Tùy chỉnh giao diện
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Thay đổi được lưu cục bộ và đồng bộ khi xuất dự án Android Studio.
            </p>

            {/* Light / Dark Toggle */}
            <div className="mt-4">
              <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Chế độ nền
              </span>
              <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => onUpdateTheme({ darkMode: false })}
                  className={`ring-accent flex h-9 items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-colors ${
                    !theme.darkMode
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                  <span>Sáng</span>
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateTheme({ darkMode: true })}
                  className={`ring-accent flex h-9 items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-colors ${
                    theme.darkMode
                      ? 'bg-slate-900 text-slate-100 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>Tối</span>
                </button>
              </div>
            </div>

            {/* Accent Color Picker */}
            <div className="mt-5">
              <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Màu chủ đạo
              </span>
              <div className="mt-2 flex items-center gap-2.5">
                {ACCENT_OPTIONS.map((opt) => {
                  const active = theme.accent === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      title={opt.label}
                      aria-label={opt.label}
                      onClick={() => onUpdateTheme({ accent: opt.key })}
                      className={`ring-accent h-8 w-8 rounded-full transition-transform ${
                        active ? 'scale-110 ring-2 ring-slate-900 ring-offset-2 dark:ring-white dark:ring-offset-slate-900' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: opt.swatch }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Density & Font scale */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Mật độ
                </span>
                <div className="mt-1.5 flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => onUpdateTheme({ density: 'comfortable' })}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                      theme.density === 'comfortable'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Thoáng
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateTheme({ density: 'compact' })}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                      theme.density === 'compact'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Gọn
                  </button>
                </div>
              </div>
              <div>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Cỡ chữ
                </span>
                <div className="mt-1.5 flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => onUpdateTheme({ fontScale: 'normal' })}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                      theme.fontScale === 'normal'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Vừa
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateTheme({ fontScale: 'large' })}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                      theme.fontScale === 'large'
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Lớn
                  </button>
                </div>
              </div>
            </div>

            {/* Default reminder time */}
            <div className="mt-5">
              <label
                htmlFor="default-reminder-select"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                Nhắc mặc định trước giờ học
              </label>
              <select
                id="default-reminder-select"
                value={theme.defaultReminderMinutes}
                onChange={(e) =>
                  onUpdateTheme({ defaultReminderMinutes: Number(e.target.value) })
                }
                className="ring-accent mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                {REMINDER_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    Trước {m} phút
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>
      </div>

      {/* Add / Edit Schedule Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Chỉnh sửa lịch học' : 'Thêm lịch học mới'}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {editingId ? 'Chỉnh sửa lịch học' : 'Thêm lịch học mới'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="ring-accent flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {formError && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
                  {formError}
                </p>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Tên môn học *
                </label>
                <input
                  type="text"
                  value={form.subjectName}
                  onChange={(e) => setForm({ ...form, subjectName: e.target.value })}
                  placeholder="Ví dụ: Phát triển ứng dụng di động"
                  className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Mã học phần
                  </label>
                  <input
                    type="text"
                    value={form.courseCode}
                    onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
                    placeholder="IT4785"
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Số tín chỉ
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={form.credits}
                    onChange={(e) => setForm({ ...form, credits: Number(e.target.value) })}
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Thứ trong tuần
                  </label>
                  <select
                    value={form.dayOfWeek}
                    onChange={(e) =>
                      setForm({ ...form, dayOfWeek: Number(e.target.value) as DayOfWeek })
                    }
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {DAYS_OF_WEEK.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Bắt đầu
                  </label>
                  <input
                    type="time"
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-mono tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Kết thúc
                  </label>
                  <input
                    type="time"
                    value={form.endTime}
                    onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-mono tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Phòng học
                  </label>
                  <input
                    type="text"
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                    placeholder="A2-304"
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Giảng viên
                  </label>
                  <input
                    type="text"
                    value={form.lecturer}
                    onChange={(e) => setForm({ ...form, lecturer: e.target.value })}
                    placeholder="TS. Nguyễn Minh Tuấn"
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Nhắc trước giờ học
                  </label>
                  <select
                    value={form.reminderMinutes}
                    onChange={(e) =>
                      setForm({ ...form, reminderMinutes: Number(e.target.value) })
                    }
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {REMINDER_OPTIONS.map((m) => (
                      <option key={m} value={m}>
                        Trước {m} phút
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Màu nhận diện
                  </span>
                  <div className="mt-2.5 flex items-center gap-2">
                    {SUBJECT_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setForm({ ...form, color: hex })}
                        aria-label={`Chọn màu ${hex}`}
                        className={`h-6 w-6 rounded-full transition-transform ${
                          form.color === hex
                            ? 'scale-110 ring-2 ring-slate-900 ring-offset-1 dark:ring-white'
                            : ''
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Ghi chú
                </label>
                <input
                  type="text"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Yêu cầu mang laptop, tài liệu..."
                  className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={form.reminderEnabled}
                  onChange={(e) => setForm({ ...form, reminderEnabled: e.target.checked })}
                  className="h-4 w-4 rounded border-slate-300"
                />
                <span>Bật thông báo nhắc lịch cho buổi học này</span>
              </label>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="ring-accent h-10 rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="bg-accent ring-accent h-10 rounded-lg px-5 text-sm font-semibold text-white transition-colors"
                >
                  {editingId ? 'Lưu thay đổi' : 'Thêm buổi học'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

interface ScheduleRowProps {
  item: ScheduleItem;
  rowPadding: string;
  fontScale: ThemeSettings['fontScale'];
  onEdit: () => void;
  onDelete: () => void;
  onToggleReminder: () => void;
}

function ScheduleRow({
  item,
  rowPadding,
  fontScale,
  onEdit,
  onDelete,
  onToggleReminder,
}: ScheduleRowProps) {
  return (
    <div
      className={`flex flex-col gap-3 transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center sm:justify-between ${rowPadding}`}
    >
      <div className="flex items-start gap-4">
        <div className="w-[86px] shrink-0 pt-0.5 font-mono text-xs font-medium tabular-nums text-slate-600 dark:text-slate-300">
          <div>{item.startTime}</div>
          <div className="text-slate-400 dark:text-slate-500">{item.endTime}</div>
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            <h3
              className={`font-semibold text-slate-900 dark:text-slate-100 ${
                fontScale === 'large' ? 'text-base' : 'text-[15px]'
              }`}
            >
              {item.subjectName}
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            <span>{item.courseCode}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>Phòng {item.room}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="tabular-nums">{item.credits} tín chỉ</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{item.lecturer}</span>
          </p>
          {item.note && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.note}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 self-end sm:self-center">
        <button
          type="button"
          onClick={onToggleReminder}
          title={
            item.reminderEnabled
              ? `Đang nhắc trước ${item.reminderMinutes} phút — Nhấn để tắt`
              : 'Đang tắt nhắc lịch — Nhấn để bật'
          }
          className={`ring-accent inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
            item.reminderEnabled
              ? 'text-accent hover:bg-slate-100 dark:hover:bg-slate-800'
              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800'
          }`}
        >
          {item.reminderEnabled ? (
            <>
              <Bell className="h-3.5 w-3.5" />
              <span className="tabular-nums">{item.reminderMinutes}p</span>
            </>
          ) : (
            <BellOff className="h-3.5 w-3.5" />
          )}
        </button>
        <button
          type="button"
          onClick={onEdit}
          aria-label="Chỉnh sửa"
          className="ring-accent flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label="Xóa"
          className="ring-accent flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
