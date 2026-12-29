import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ClipboardList,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { ExamItem, ExamType } from '../types/timetable';
import { formatDateVN, getDaysUntil, getExamTypeLabel } from '../utils/storage';

interface ExamViewProps {
  exams: ExamItem[];
  onAddExam: (item: ExamItem) => void;
  onUpdateExam: (item: ExamItem) => void;
  onDeleteExam: (id: string) => void;
  onToggleCompleted: (id: string) => void;
}

type ExamFilter = 'all' | ExamType | 'done';

const EMPTY_EXAM_FORM = {
  subjectName: '',
  courseCode: '',
  type: 'midterm' as ExamType,
  date: '2027-01-15',
  startTime: '08:00',
  durationMinutes: 60,
  room: '',
  seatOrFormat: '',
  reminderEnabled: true,
  note: '',
};

export function ExamView({
  exams,
  onAddExam,
  onUpdateExam,
  onDeleteExam,
  onToggleCompleted,
}: ExamViewProps) {
  const [filter, setFilter] = useState<ExamFilter>('all');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_EXAM_FORM);
  const [formError, setFormError] = useState('');

  const filteredExams = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...exams]
      .filter((item) => {
        if (filter === 'done') return item.completed;
        if (filter !== 'all' && item.type !== filter) return false;
        if (!q) return true;
        return (
          item.subjectName.toLowerCase().includes(q) ||
          item.courseCode.toLowerCase().includes(q) ||
          item.room.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`);
      });
  }, [exams, filter, query]);

  const upcomingCount = exams.filter((e) => !e.completed).length;

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_EXAM_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (item: ExamItem) => {
    setEditingId(item.id);
    setForm({
      subjectName: item.subjectName,
      courseCode: item.courseCode,
      type: item.type,
      date: item.date,
      startTime: item.startTime,
      durationMinutes: item.durationMinutes,
      room: item.room,
      seatOrFormat: item.seatOrFormat,
      reminderEnabled: item.reminderEnabled,
      note: item.note || '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subjectName.trim()) {
      setFormError('Vui lòng nhập tên môn thi.');
      return;
    }
    const payload: ExamItem = {
      id: editingId || `exam-${Date.now()}`,
      subjectName: form.subjectName.trim(),
      courseCode: form.courseCode.trim() || 'HP',
      type: form.type,
      date: form.date,
      startTime: form.startTime,
      durationMinutes: Math.max(15, Number(form.durationMinutes) || 60),
      room: form.room.trim() || 'Chưa cập nhật',
      seatOrFormat: form.seatOrFormat.trim() || 'Trực tiếp',
      reminderEnabled: form.reminderEnabled,
      completed: editingId ? exams.find((x) => x.id === editingId)?.completed || false : false,
      note: form.note.trim(),
    };
    if (editingId) {
      onUpdateExam(payload);
    } else {
      onAddExam(payload);
    }
    setModalOpen(false);
  };

  const filterTabs: { key: ExamFilter; label: string }[] = [
    { key: 'all', label: 'Tất cả' },
    { key: 'quiz', label: 'Kiểm tra' },
    { key: 'midterm', label: 'Giữa kỳ' },
    { key: 'final', label: 'Cuối kỳ' },
    { key: 'done', label: 'Đã hoàn thành' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Lịch thi &amp; kiểm tra
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            <span className="tabular-nums">{upcomingCount} lịch sắp diễn ra</span>
            <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <span className="tabular-nums">{exams.length - upcomingCount} đã hoàn thành</span>
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="bg-accent ring-accent inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm lịch thi</span>
        </button>
      </div>

      {/* Filter & search toolbar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {filterTabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`ring-accent h-9 shrink-0 rounded-md px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm môn thi, mã HP, phòng..."
            className="ring-accent h-10 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Exam list */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {filteredExams.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <ClipboardList className="mx-auto h-9 w-9 text-slate-300 dark:text-slate-600" />
            <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
              Không tìm thấy lịch thi phù hợp
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Thử đổi bộ lọc hoặc thêm lịch kiểm tra mới để theo dõi ngày thi.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filteredExams.map((item) => {
              const daysLeft = getDaysUntil(item.date);
              const countdownText = item.completed
                ? 'Đã hoàn thành'
                : daysLeft > 0
                ? `Còn ${daysLeft} ngày`
                : daysLeft === 0
                ? 'Hôm nay'
                : `Đã qua ${Math.abs(daysLeft)} ngày`;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center sm:justify-between ${
                    item.completed ? 'opacity-65' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <button
                      type="button"
                      onClick={() => onToggleCompleted(item.id)}
                      aria-label={item.completed ? 'Đánh dấu chưa thi' : 'Đánh dấu đã hoàn thành'}
                      className="ring-accent mt-0.5 shrink-0 text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      {item.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>

                    <div className="min-w-0">
                      <h3
                        className={`text-[15px] font-semibold text-slate-900 dark:text-slate-100 ${
                          item.completed ? 'line-through' : ''
                        }`}
                      >
                        {item.subjectName}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {getExamTypeLabel(item.type)}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{item.courseCode}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatDateVN(item.date)} · {item.startTime}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.durationMinutes} phút</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        <span>Phòng {item.room}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{item.seatOrFormat}</span>
                        {item.note && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span>{item.note}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                    <span
                      className={`text-xs font-semibold tabular-nums whitespace-nowrap ${
                        item.completed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : daysLeft <= 7 && daysLeft >= 0
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {countdownText}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        aria-label="Chỉnh sửa lịch thi"
                        className="ring-accent flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteExam(item.id)}
                        aria-label="Xóa lịch thi"
                        className="ring-accent flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add / Edit Exam Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Chỉnh sửa lịch thi' : 'Thêm lịch thi mới'}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {editingId ? 'Chỉnh sửa lịch thi' : 'Thêm lịch thi / kiểm tra'}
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
                  Tên môn thi / kiểm tra *
                </label>
                <input
                  type="text"
                  value={form.subjectName}
                  onChange={(e) => setForm({ ...form, subjectName: e.target.value })}
                  placeholder="Ví dụ: Cơ sở dữ liệu nâng cao"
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
                    placeholder="IT3290"
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Phân loại
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as ExamType })}
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="quiz">Kiểm tra</option>
                    <option value="midterm">Giữa kỳ</option>
                    <option value="final">Cuối kỳ</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Ngày thi
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-2 text-sm font-mono tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Giờ thi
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
                    Thời lượng (phút)
                  </label>
                  <input
                    type="number"
                    min={15}
                    value={form.durationMinutes}
                    onChange={(e) =>
                      setForm({ ...form, durationMinutes: Number(e.target.value) })
                    }
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm tabular-nums text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Phòng thi
                  </label>
                  <input
                    type="text"
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                    placeholder="B1-205"
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Hình thức / Số báo danh
                  </label>
                  <input
                    type="text"
                    value={form.seatOrFormat}
                    onChange={(e) => setForm({ ...form, seatOrFormat: e.target.value })}
                    placeholder="Tự luận · SBD 19"
                    className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Ghi chú ôn tập
                </label>
                <input
                  type="text"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Nội dung trọng tâm cần ôn..."
                  className="ring-accent mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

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
                  {editingId ? 'Lưu thay đổi' : 'Thêm lịch thi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
