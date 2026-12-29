import { AUTHOR_INFO } from '../data/defaultData';
import { BookOpen, Code2, Download, Layers, Smartphone } from 'lucide-react';

interface AuthorViewProps {
  onDownloadZip: () => void;
  downloading: boolean;
}

const APP_ICON_SRC = '/src/assets/images/student_app_icon_1798556260703.jpg';
const DESK_BANNER_SRC = '/src/assets/images/academic_desk_banner_1798556261236.jpg';

export function AuthorView({ onDownloadZip, downloading }: AuthorViewProps) {
  return (
    <div className="space-y-8">
      {/* Hero Banner Split */}
      <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-slate-900">
                <img
                  src={APP_ICON_SRC}
                  alt="Biểu tượng ứng dụng Lịch Học SV"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Thông tin tác giả &amp; Đồ án
                </p>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
                  {AUTHOR_INFO.fullName}
                </h1>
              </div>
            </div>

            <dl className="mt-7 divide-y divide-slate-100 text-sm dark:divide-slate-800">
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Họ và tên</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">
                  {AUTHOR_INFO.fullName}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Mã số sinh viên (MSSV)</dt>
                <dd className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {AUTHOR_INFO.studentId}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Lớp sinh hoạt</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {AUTHOR_INFO.className}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <dt className="shrink-0 text-slate-500 dark:text-slate-400">Học phần</dt>
                <dd className="font-semibold text-slate-900 sm:text-right dark:text-slate-100">
                  {AUTHOR_INFO.courseName}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Năm học</dt>
                <dd className="tabular-nums text-slate-900 dark:text-slate-100">
                  {AUTHOR_INFO.academicYear}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={onDownloadZip}
              disabled={downloading}
              className="bg-accent ring-accent inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold text-white transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              <span>{downloading ? 'Đang đóng gói...' : 'Tải mã nguồn Android Studio (.ZIP)'}</span>
            </button>
          </div>
        </div>

        <div className="relative min-h-[260px] bg-slate-100 lg:col-span-6 dark:bg-slate-800">
          <img
            src={DESK_BANNER_SRC}
            alt="Góc học tập phát triển ứng dụng Android của sinh viên"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Project Overview Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Thông tin sơ bộ về dự án
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Dự án <strong className="text-slate-900 dark:text-slate-100">Lịch Học SV</strong> được
          xây dựng phục vụ học phần{' '}
          <strong className="text-slate-900 dark:text-slate-100">{AUTHOR_INFO.courseName}</strong>,
          giúp sinh viên chủ động quản lý thời khóa biểu theo từng thứ trong tuần, theo dõi lịch thi
          – lịch kiểm tra, nhận thông báo nhắc nhở trước giờ học và tùy biến giao diện sáng/tối
          cùng bảng màu theo sở thích cá nhân. Toàn bộ mã nguồn Android Studio kết hợp{' '}
          <strong className="text-slate-900 dark:text-slate-100">Kotlin, Java và XML</strong> đã
          sẵn sàng để đồng bộ lên GitHub và xuất file cài đặt APK.
        </p>

        <div className="grid grid-cols-1 gap-5 pt-2 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <Smartphone className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Nền tảng Android
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Android SDK 35 (tối thiểu API 24), Material Design 3, ViewBinding và BottomNavigation.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <Code2 className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Kotlin &amp; Java kết hợp
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Activity, Fragment, Adapter và BroadcastReceiver viết bằng Kotlin; Model, Storage và
              AlarmHelper viết bằng Java.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <Layers className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Lưu trữ &amp; Nhắc lịch
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              SharedPreferences + Gson lưu ngoại tuyến; AlarmManager và NotificationChannel nhắc
              trước giờ vào lớp.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <BookOpen className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Tự động build APK
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Đính kèm cấu hình Gradle Kotlin DSL và workflow GitHub Actions biên dịch file
              app-debug.apk khi push code.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
