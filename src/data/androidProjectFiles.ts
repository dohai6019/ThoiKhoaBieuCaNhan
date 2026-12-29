import JSZip from 'jszip';
import { ANDROID_CORE_FILES } from './androidCoreFiles';
import { ANDROID_RES_FILES } from './androidResFiles';
import type { AndroidFileEntry, ExamItem, ScheduleItem, ThemeSettings } from '../types/timetable';

const EXTRA_LAUNCHER_FILES: AndroidFileEntry[] = [
  {
    path: 'app/src/main/res/drawable/ic_launcher_background.xml',
    name: 'ic_launcher_background.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Nền xanh đậm cho biểu tượng ứng dụng Android adaptive icon.',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#1E3A8A"
        android:pathData="M0,0h108v108h-108z" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_launcher_foreground.xml',
    name: 'ic_launcher_foreground.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Biểu tượng lưới lịch cho adaptive icon Android.',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <group android:translateX="30" android:translateY="30">
        <path
            android:fillColor="#FFFFFF"
            android:pathData="M40,6H38V2H34V6H14V2H10V6H8C5.8,6 4,7.8 4,10V40C4,42.2 5.8,44 8,44H40C42.2,44 44,42.2 44,40V10C44,7.8 42.2,6 40,6ZM40,40H8V18H40V40Z" />
        <path
            android:fillColor="#2563EB"
            android:pathData="M13,23h8v6h-8zM27,23h8v6h-8zM13,32h8v5h-8z" />
    </group>
</vector>
`,
  },
  {
    path: 'app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    name: 'ic_launcher.xml',
    folder: 'res/mipmap-anydpi-v26',
    language: 'xml',
    description: 'Cấu hình icon ứng dụng mặc định cho Android 8.0+.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`,
  },
  {
    path: 'app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml',
    name: 'ic_launcher_round.xml',
    folder: 'res/mipmap-anydpi-v26',
    language: 'xml',
    description: 'Cấu hình icon tròn cho Android 8.0+.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`,
  },
  {
    path: 'gradle/wrapper/gradle-wrapper.properties',
    name: 'gradle-wrapper.properties',
    folder: 'gradle/wrapper',
    language: 'properties',
    description: 'Cấu hình Gradle Wrapper 8.9 tương thích AGP 8.7.2 và Kotlin 2.0.21 khi mở trên Android Studio.',
    content: `distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.9-bin.zip
networkTimeout=10000
validateDistributionUrl=true
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
`,
  },
  {
    path: '.gitignore',
    name: '.gitignore',
    folder: 'Gốc dự án',
    language: 'properties',
    description: 'Loại trừ các thư mục tạm khi đẩy dự án Android Studio lên GitHub.',
    content: `*.iml
.gradle
/local.properties
/.idea/
.DS_Store
/build
app/build
/captures
.externalNativeBuild
.cxx
local.properties
`,
  },
];

export const ALL_ANDROID_FILES: AndroidFileEntry[] = [
  ...ANDROID_CORE_FILES,
  ...ANDROID_RES_FILES,
  ...EXTRA_LAUNCHER_FILES,
];

function buildCustomizedStorageJava(
  schedules: ScheduleItem[],
  exams: ExamItem[],
  theme: ThemeSettings
): string {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ');
  const schEntries = schedules
    .map(
      (s) => `        list.add(new ScheduleItem(
                "${esc(s.id)}",
                "${esc(s.subjectName)}",
                "${esc(s.courseCode)}",
                ${s.dayOfWeek},
                "${esc(s.startTime)}",
                "${esc(s.endTime)}",
                "${esc(s.room)}",
                "${esc(s.lecturer)}",
                ${s.credits},
                ${s.reminderEnabled},
                ${s.reminderMinutes},
                "${esc(s.note || '')}"
        ));`
    )
    .join('\n');

  const examEntries = exams
    .map(
      (e) => `        list.add(new ExamItem(
                "${esc(e.id)}",
                "${esc(e.subjectName)}",
                "${esc(e.courseCode)}",
                "${esc(e.type)}",
                "${esc(e.date)}",
                "${esc(e.startTime)}",
                ${e.durationMinutes},
                "${esc(e.room)}",
                "${esc(e.seatOrFormat)}",
                ${e.reminderEnabled},
                ${e.completed}
        ));`
    )
    .join('\n');

  return `package com.dongochai.studenttimetable.data;

import android.content.Context;
import android.content.SharedPreferences;

import com.dongochai.studenttimetable.model.ExamItem;
import com.dongochai.studenttimetable.model.ScheduleItem;
import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;

import java.lang.reflect.Type;
import java.util.ArrayList;
import java.util.List;

/**
 * Kho lưu trữ dữ liệu thời khóa biểu, lịch thi và giao diện (đồng bộ từ dữ liệu hiện tại của bạn).
 */
public class TimetableStorage {
    private static final String PREF_NAME = "student_timetable_prefs";
    private static final String KEY_SCHEDULES = "schedules_json";
    private static final String KEY_EXAMS = "exams_json";
    private static final String KEY_DARK_MODE = "dark_mode";
    private static final String KEY_ACCENT_THEME = "accent_theme";
    private static final String KEY_REMINDER_DEFAULT = "default_reminder_min";

    private final SharedPreferences prefs;
    private final Gson gson = new Gson();

    public TimetableStorage(Context context) {
        this.prefs = context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
    }

    public List<ScheduleItem> getSchedules() {
        String json = prefs.getString(KEY_SCHEDULES, null);
        if (json == null || json.isEmpty()) {
            List<ScheduleItem> defaults = createDefaultSchedules();
            saveSchedules(defaults);
            return defaults;
        }
        Type listType = new TypeToken<ArrayList<ScheduleItem>>() {}.getType();
        List<ScheduleItem> items = gson.fromJson(json, listType);
        return items != null ? items : new ArrayList<>();
    }

    public void saveSchedules(List<ScheduleItem> schedules) {
        prefs.edit().putString(KEY_SCHEDULES, gson.toJson(schedules)).apply();
    }

    public List<ExamItem> getExams() {
        String json = prefs.getString(KEY_EXAMS, null);
        if (json == null || json.isEmpty()) {
            List<ExamItem> defaults = createDefaultExams();
            saveExams(defaults);
            return defaults;
        }
        Type listType = new TypeToken<ArrayList<ExamItem>>() {}.getType();
        List<ExamItem> items = gson.fromJson(json, listType);
        return items != null ? items : new ArrayList<>();
    }

    public void saveExams(List<ExamItem> exams) {
        prefs.edit().putString(KEY_EXAMS, gson.toJson(exams)).apply();
    }

    public boolean isDarkMode() {
        return prefs.getBoolean(KEY_DARK_MODE, ${theme.darkMode});
    }

    public void setDarkMode(boolean enabled) {
        prefs.edit().putBoolean(KEY_DARK_MODE, enabled).apply();
    }

    public String getAccentTheme() {
        return prefs.getString(KEY_ACCENT_THEME, "${theme.accent}");
    }

    public void setAccentTheme(String themeKey) {
        prefs.edit().putString(KEY_ACCENT_THEME, themeKey).apply();
    }

    public int getDefaultReminderMinutes() {
        return prefs.getInt(KEY_REMINDER_DEFAULT, ${theme.defaultReminderMinutes});
    }

    public void setDefaultReminderMinutes(int minutes) {
        prefs.edit().putInt(KEY_REMINDER_DEFAULT, minutes).apply();
    }

    private List<ScheduleItem> createDefaultSchedules() {
        List<ScheduleItem> list = new ArrayList<>();
${schEntries}
        return list;
    }

    private List<ExamItem> createDefaultExams() {
        List<ExamItem> list = new ArrayList<>();
${examEntries}
        return list;
    }
}
`;
}

export async function downloadAndroidProjectZip(
  schedules: ScheduleItem[],
  exams: ExamItem[],
  theme: ThemeSettings
): Promise<void> {
  const zip = new JSZip();
  const rootFolder = zip.folder('StudentTimetableApp');
  if (!rootFolder) return;

  for (const file of ALL_ANDROID_FILES) {
    if (file.path.endsWith('TimetableStorage.java')) {
      rootFolder.file(file.path, buildCustomizedStorageJava(schedules, exams, theme));
    } else {
      rootFolder.file(file.path, file.content);
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'StudentTimetableApp-DoNgocHai-K235480106019.zip';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
