import type { AndroidFileEntry } from '../types/timetable';

export const ANDROID_CORE_FILES: AndroidFileEntry[] = [
  {
    path: 'settings.gradle.kts',
    name: 'settings.gradle.kts',
    folder: 'Gốc dự án',
    language: 'gradle',
    description: 'Cấu hình tên dự án và kho thư viện Gradle (Google, Maven Central).',
    content: `pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\\\.android.*")
                includeGroupByRegex("com\\\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "StudentTimetableApp"
include(":app")
`,
  },
  {
    path: 'build.gradle.kts',
    name: 'build.gradle.kts',
    folder: 'Gốc dự án',
    language: 'gradle',
    description: 'Khai báo plugin Android Application và Kotlin ở cấp dự án.',
    content: `plugins {
    id("com.android.application") version "8.7.2" apply false
    id("org.jetbrains.kotlin.android") version "2.0.21" apply false
}
`,
  },
  {
    path: 'gradle.properties',
    name: 'gradle.properties',
    folder: 'Gốc dự án',
    language: 'properties',
    description: 'Thiết lập bộ nhớ JVM và bật AndroidX.',
    content: `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
android.nonTransitiveRClass=true
`,
  },
  {
    path: 'app/build.gradle.kts',
    name: 'build.gradle.kts',
    folder: 'app',
    language: 'gradle',
    description: 'Cấu hình module app (SDK 35, Kotlin + Java 17, ViewBinding, Material 3, Gson).',
    content: `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.dongochai.studenttimetable"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.dongochai.studenttimetable"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        viewBinding = true
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("androidx.constraintlayout:constraintlayout:2.2.0")
    implementation("androidx.recyclerview:recyclerview:1.3.2")
    implementation("androidx.fragment:fragment-ktx:1.8.5")
    implementation("com.google.code.gson:gson:2.11.0")

    testImplementation("junit:junit:4.13.2")
    androidTestImplementation("androidx.test.ext:junit:1.2.1")
    androidTestImplementation("androidx.test.espresso:espresso-core:3.6.1")
}
`,
  },
  {
    path: 'app/proguard-rules.pro',
    name: 'proguard-rules.pro',
    folder: 'app',
    language: 'properties',
    description: 'Quy tắc giữ lại lớp model Java khi nén APK bằng R8/ProGuard.',
    content: `# Giữ lại các lớp model để Gson serialize/deserialize an toàn
-keep class com.dongochai.studenttimetable.model.** { *; }
`,
  },
  {
    path: 'app/src/main/AndroidManifest.xml',
    name: 'AndroidManifest.xml',
    folder: 'app/src/main',
    language: 'xml',
    description: 'Khai báo quyền thông báo, đặt báo thức, Activity chính và BroadcastReceiver.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.StudentTimetable.Cobalt">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <receiver
            android:name=".receiver.ReminderReceiver"
            android:enabled="true"
            android:exported="false" />
    </application>

</manifest>
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/model/ScheduleItem.java',
    name: 'ScheduleItem.java',
    folder: 'model (Java)',
    language: 'java',
    description: 'Lớp đối tượng Java đại diện cho một buổi học trong thời khóa biểu.',
    content: `package com.dongochai.studenttimetable.model;

import java.io.Serializable;

/**
 * Model Java đại diện cho một lịch học theo thứ trong tuần.
 * Tác giả: Đỗ Ngọc Hải - MSSV: K235480106019 - Lớp: K59KTP.K01
 */
public class ScheduleItem implements Serializable {
    private String id;
    private String subjectName;
    private String courseCode;
    private int dayOfWeek; // 2 = Thứ 2 ... 7 = Thứ 7, 8 = Chủ nhật
    private String startTime; // HH:mm
    private String endTime;   // HH:mm
    private String room;
    private String lecturer;
    private int credits;
    private boolean reminderEnabled;
    private int reminderMinutes;
    private String note;

    public ScheduleItem() {
    }

    public ScheduleItem(
            String id,
            String subjectName,
            String courseCode,
            int dayOfWeek,
            String startTime,
            String endTime,
            String room,
            String lecturer,
            int credits,
            boolean reminderEnabled,
            int reminderMinutes,
            String note
    ) {
        this.id = id;
        this.subjectName = subjectName;
        this.courseCode = courseCode;
        this.dayOfWeek = dayOfWeek;
        this.startTime = startTime;
        this.endTime = endTime;
        this.room = room;
        this.lecturer = lecturer;
        this.credits = credits;
        this.reminderEnabled = reminderEnabled;
        this.reminderMinutes = reminderMinutes;
        this.note = note;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getSubjectName() { return subjectName; }
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }

    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }

    public int getDayOfWeek() { return dayOfWeek; }
    public void setDayOfWeek(int dayOfWeek) { this.dayOfWeek = dayOfWeek; }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }

    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }

    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }

    public String getLecturer() { return lecturer; }
    public void setLecturer(String lecturer) { this.lecturer = lecturer; }

    public int getCredits() { return credits; }
    public void setCredits(int credits) { this.credits = credits; }

    public boolean isReminderEnabled() { return reminderEnabled; }
    public void setReminderEnabled(boolean reminderEnabled) { this.reminderEnabled = reminderEnabled; }

    public int getReminderMinutes() { return reminderMinutes; }
    public void setReminderMinutes(int reminderMinutes) { this.reminderMinutes = reminderMinutes; }

    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }

    public String getDayLabel() {
        if (dayOfWeek == 8) return "Chủ nhật";
        return "Thứ " + dayOfWeek;
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/model/ExamItem.java',
    name: 'ExamItem.java',
    folder: 'model (Java)',
    language: 'java',
    description: 'Lớp đối tượng Java đại diện cho một lịch thi hoặc lịch kiểm tra.',
    content: `package com.dongochai.studenttimetable.model;

import java.io.Serializable;

/**
 * Model Java đại diện cho lịch thi / kiểm tra học phần.
 */
public class ExamItem implements Serializable {
    private String id;
    private String subjectName;
    private String courseCode;
    private String type; // "quiz", "midterm", "final"
    private String examDate; // YYYY-MM-DD
    private String startTime; // HH:mm
    private int durationMinutes;
    private String room;
    private String formatNote;
    private boolean reminderEnabled;
    private boolean completed;

    public ExamItem() {
    }

    public ExamItem(
            String id,
            String subjectName,
            String courseCode,
            String type,
            String examDate,
            String startTime,
            int durationMinutes,
            String room,
            String formatNote,
            boolean reminderEnabled,
            boolean completed
    ) {
        this.id = id;
        this.subjectName = subjectName;
        this.courseCode = courseCode;
        this.type = type;
        this.examDate = examDate;
        this.startTime = startTime;
        this.durationMinutes = durationMinutes;
        this.room = room;
        this.formatNote = formatNote;
        this.reminderEnabled = reminderEnabled;
        this.completed = completed;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getSubjectName() { return subjectName; }
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }

    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getExamDate() { return examDate; }
    public void setExamDate(String examDate) { this.examDate = examDate; }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }

    public int getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(int durationMinutes) { this.durationMinutes = durationMinutes; }

    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }

    public String getFormatNote() { return formatNote; }
    public void setFormatNote(String formatNote) { this.formatNote = formatNote; }

    public boolean isReminderEnabled() { return reminderEnabled; }
    public void setReminderEnabled(boolean reminderEnabled) { this.reminderEnabled = reminderEnabled; }

    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }

    public String getTypeLabel() {
        switch (type) {
            case "midterm": return "Giữa kỳ";
            case "final": return "Cuối kỳ";
            default: return "Kiểm tra";
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/data/TimetableStorage.java',
    name: 'TimetableStorage.java',
    folder: 'data (Java)',
    language: 'java',
    description: 'Lớp lưu trữ dữ liệu cục bộ bằng SharedPreferences + Gson cho lịch học, lịch thi và giao diện.',
    content: `package com.dongochai.studenttimetable.data;

import android.content.Context;
import android.content.SharedPreferences;

import com.dongochai.studenttimetable.model.ExamItem;
import com.dongochai.studenttimetable.model.ScheduleItem;
import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;

import java.lang.reflect.Type;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Kho lưu trữ dữ liệu thời khóa biểu, lịch thi và tùy chỉnh giao diện.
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
        return prefs.getBoolean(KEY_DARK_MODE, false);
    }

    public void setDarkMode(boolean enabled) {
        prefs.edit().putBoolean(KEY_DARK_MODE, enabled).apply();
    }

    public String getAccentTheme() {
        return prefs.getString(KEY_ACCENT_THEME, "cobalt");
    }

    public void setAccentTheme(String themeKey) {
        prefs.edit().putString(KEY_ACCENT_THEME, themeKey).apply();
    }

    public int getDefaultReminderMinutes() {
        return prefs.getInt(KEY_REMINDER_DEFAULT, 15);
    }

    public void setDefaultReminderMinutes(int minutes) {
        prefs.edit().putInt(KEY_REMINDER_DEFAULT, minutes).apply();
    }

    private List<ScheduleItem> createDefaultSchedules() {
        List<ScheduleItem> list = new ArrayList<>();
        list.add(new ScheduleItem(
                UUID.randomUUID().toString(),
                "Phát triển ứng dụng trên thiết bị di động",
                "IT4785",
                2,
                "07:30",
                "10:00",
                "A2-304",
                "TS. Nguyễn Minh Tuấn",
                3,
                true,
                15,
                "Thực hành Kotlin & Java trên Android Studio"
        ));
        list.add(new ScheduleItem(
                UUID.randomUUID().toString(),
                "Cơ sở dữ liệu nâng cao",
                "IT3290",
                2,
                "13:30",
                "16:00",
                "B1-205",
                "ThS. Trần Thị Lan Anh",
                3,
                true,
                15,
                "Ôn tập Index & Transaction"
        ));
        list.add(new ScheduleItem(
                UUID.randomUUID().toString(),
                "Kiến trúc và Thiết kế phần mềm",
                "IT4080",
                3,
                "09:20",
                "11:50",
                "C3-102",
                "PGS.TS. Lê Hoàng Nam",
                3,
                true,
                30,
                "Thuyết trình mô hình MVVM"
        ));
        list.add(new ScheduleItem(
                UUID.randomUUID().toString(),
                "Kiểm thử và Đảm bảo chất lượng phần mềm",
                "IT4501",
                4,
                "07:30",
                "10:00",
                "A3-401",
                "ThS. Phạm Đức Huy",
                3,
                true,
                15,
                "Thực hành JUnit & Espresso"
        ));
        list.add(new ScheduleItem(
                UUID.randomUUID().toString(),
                "Thực hành Lập trình Android",
                "IT4785P",
                6,
                "13:30",
                "16:30",
                "Lab-D2",
                "TS. Nguyễn Minh Tuấn",
                1,
                true,
                30,
                "Đóng gói APK và kiểm thử nhắc lịch"
        ));
        return list;
    }

    private List<ExamItem> createDefaultExams() {
        List<ExamItem> list = new ArrayList<>();
        list.add(new ExamItem(
                UUID.randomUUID().toString(),
                "Phát triển ứng dụng trên thiết bị di động",
                "IT4785",
                "quiz",
                "2027-01-05",
                "08:00",
                45,
                "A2-304",
                "Thực hành tại lớp",
                true,
                false
        ));
        list.add(new ExamItem(
                UUID.randomUUID().toString(),
                "Cơ sở dữ liệu nâng cao",
                "IT3290",
                "midterm",
                "2027-01-11",
                "13:30",
                60,
                "B1-205",
                "Tự luận",
                true,
                false
        ));
        list.add(new ExamItem(
                UUID.randomUUID().toString(),
                "Phát triển ứng dụng trên thiết bị di động",
                "IT4785",
                "final",
                "2027-01-28",
                "13:30",
                90,
                "Lab-D2",
                "Bảo vệ đồ án · APK",
                true,
                false
        ));
        return list;
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/util/AlarmHelper.java',
    name: 'AlarmHelper.java',
    folder: 'util (Java)',
    language: 'java',
    description: 'Tiện ích Java lên lịch và hủy thông báo nhắc lịch trước giờ học bằng AlarmManager.',
    content: `package com.dongochai.studenttimetable.util;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import com.dongochai.studenttimetable.model.ScheduleItem;
import com.dongochai.studenttimetable.receiver.ReminderReceiver;

import java.util.Calendar;

/**
 * Tiện ích đặt lịch nhắc học hàng tuần bằng AlarmManager.
 */
public class AlarmHelper {

    public static void scheduleClassReminder(Context context, ScheduleItem item) {
        if (!item.isReminderEnabled()) {
            cancelClassReminder(context, item.getId());
            return;
        }

        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) return;

        Intent intent = new Intent(context, ReminderReceiver.class);
        intent.putExtra(ReminderReceiver.EXTRA_TITLE, "Sắp vào lớp: " + item.getSubjectName());
        intent.putExtra(
                ReminderReceiver.EXTRA_MESSAGE,
                item.getStartTime() + " · Phòng " + item.getRoom() + " (Nhắc trước " + item.getReminderMinutes() + " phút)"
        );
        intent.putExtra(ReminderReceiver.EXTRA_NOTIFICATION_ID, item.getId().hashCode());

        PendingIntent pendingIntent = PendingIntent.getBroadcast(
                context,
                item.getId().hashCode(),
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );

        Calendar trigger = Calendar.getInstance();
        int calendarDay = convertToCalendarDay(item.getDayOfWeek());
        int hour = 7;
        int minute = 30;
        try {
            String[] parts = item.getStartTime().split(":");
            if (parts.length > 0) hour = Integer.parseInt(parts[0].trim());
            if (parts.length > 1) minute = Integer.parseInt(parts[1].trim());
        } catch (NumberFormatException ignored) {
            hour = 7;
            minute = 30;
        }
        hour = Math.max(0, Math.min(23, hour));
        minute = Math.max(0, Math.min(59, minute));

        trigger.set(Calendar.DAY_OF_WEEK, calendarDay);
        trigger.set(Calendar.HOUR_OF_DAY, hour);
        trigger.set(Calendar.MINUTE, minute);
        trigger.set(Calendar.SECOND, 0);
        trigger.add(Calendar.MINUTE, -item.getReminderMinutes());

        if (trigger.getTimeInMillis() <= System.currentTimeMillis()) {
            trigger.add(Calendar.DAY_OF_YEAR, 7);
        }

        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && !alarmManager.canScheduleExactAlarms()) {
                alarmManager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, trigger.getTimeInMillis(), pendingIntent);
            } else {
                alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, trigger.getTimeInMillis(), pendingIntent);
            }
        } catch (SecurityException ignored) {
            alarmManager.set(AlarmManager.RTC_WAKEUP, trigger.getTimeInMillis(), pendingIntent);
        }
    }

    public static void cancelClassReminder(Context context, String itemId) {
        AlarmManager alarmManager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarmManager == null) return;

        Intent intent = new Intent(context, ReminderReceiver.class);
        PendingIntent pendingIntent = PendingIntent.getBroadcast(
                context,
                itemId.hashCode(),
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        alarmManager.cancel(pendingIntent);
    }

    private static int convertToCalendarDay(int vnDay) {
        switch (vnDay) {
            case 2: return Calendar.MONDAY;
            case 3: return Calendar.TUESDAY;
            case 4: return Calendar.WEDNESDAY;
            case 5: return Calendar.THURSDAY;
            case 6: return Calendar.FRIDAY;
            case 7: return Calendar.SATURDAY;
            default: return Calendar.SUNDAY;
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/receiver/ReminderReceiver.kt',
    name: 'ReminderReceiver.kt',
    folder: 'receiver (Kotlin)',
    language: 'kotlin',
    description: 'BroadcastReceiver Kotlin nhận sự kiện nhắc lịch và hiển thị Notification.',
    content: `package com.dongochai.studenttimetable.receiver

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import com.dongochai.studenttimetable.R

class ReminderReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        val title = intent.getStringExtra(EXTRA_TITLE) ?: "Nhắc lịch học"
        val message = intent.getStringExtra(EXTRA_MESSAGE) ?: "Đã sắp đến giờ vào lớp."
        val notificationId = intent.getIntExtra(EXTRA_NOTIFICATION_ID, 1001)

        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Nhắc lịch học & lịch thi",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Thông báo nhắc nhở sinh viên trước giờ học và lịch kiểm tra."
            }
            manager.createNotificationChannel(channel)
        }

        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_bell)
            .setContentTitle(title)
            .setContentText(message)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .build()

        manager.notify(notificationId, notification)
    }

    companion object {
        const val CHANNEL_ID = "student_timetable_channel"
        const val EXTRA_TITLE = "extra_title"
        const val EXTRA_MESSAGE = "extra_message"
        const val EXTRA_NOTIFICATION_ID = "extra_notification_id"
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/adapter/ScheduleAdapter.kt',
    name: 'ScheduleAdapter.kt',
    folder: 'adapter (Kotlin)',
    language: 'kotlin',
    description: 'RecyclerView Adapter viết bằng Kotlin hiển thị danh sách buổi học.',
    content: `package com.dongochai.studenttimetable.adapter

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.dongochai.studenttimetable.databinding.ItemScheduleBinding
import com.dongochai.studenttimetable.model.ScheduleItem

class ScheduleAdapter(
    private val onToggleReminder: (ScheduleItem) -> Unit,
    private val onDelete: (ScheduleItem) -> Unit
) : RecyclerView.Adapter<ScheduleAdapter.ScheduleViewHolder>() {

    private val items = mutableListOf<ScheduleItem>()

    fun submitList(newItems: List<ScheduleItem>) {
        items.clear()
        items.addAll(newItems.sortedBy { it.startTime })
        notifyDataSetChanged()
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ScheduleViewHolder {
        val binding = ItemScheduleBinding.inflate(
            LayoutInflater.from(parent.context),
            parent,
            false
        )
        return ScheduleViewHolder(binding)
    }

    override fun onBindViewHolder(holder: ScheduleViewHolder, position: Int) {
        holder.bind(items[position])
    }

    override fun getItemCount(): Int = items.size

    inner class ScheduleViewHolder(
        private val binding: ItemScheduleBinding
    ) : RecyclerView.ViewHolder(binding.root) {

        fun bind(item: ScheduleItem) {
            binding.tvTimeRange.text = "\${item.startTime} – \${item.endTime}"
            binding.tvSubjectName.text = item.subjectName
            binding.tvMeta.text = "\${item.courseCode} · Phòng \${item.room} · \${item.credits} TC"
            binding.tvLecturer.text = item.lecturer
            binding.switchReminder.setOnCheckedChangeListener(null)
            binding.switchReminder.isChecked = item.isReminderEnabled
            binding.switchReminder.text = if (item.isReminderEnabled) {
                "Nhắc trước \${item.reminderMinutes} phút"
            } else {
                "Tắt nhắc lịch"
            }

            binding.switchReminder.setOnCheckedChangeListener { _, isChecked ->
                item.isReminderEnabled = isChecked
                onToggleReminder(item)
            }

            binding.btnDelete.setOnClickListener {
                onDelete(item)
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/adapter/ExamAdapter.java',
    name: 'ExamAdapter.java',
    folder: 'adapter (Java)',
    language: 'java',
    description: 'RecyclerView Adapter viết bằng Java quản lý danh sách lịch thi & kiểm tra.',
    content: `package com.dongochai.studenttimetable.adapter;

import android.graphics.Paint;
import android.view.LayoutInflater;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.dongochai.studenttimetable.databinding.ItemExamBinding;
import com.dongochai.studenttimetable.model.ExamItem;

import java.util.ArrayList;
import java.util.List;

/**
 * Adapter Java hiển thị lịch thi và kiểm tra.
 */
public class ExamAdapter extends RecyclerView.Adapter<ExamAdapter.ExamViewHolder> {

    public interface OnExamActionListener {
        void onToggleCompleted(ExamItem item);
        void onDeleteExam(ExamItem item);
    }

    private final List<ExamItem> items = new ArrayList<>();
    private final OnExamActionListener listener;

    public ExamAdapter(OnExamActionListener listener) {
        this.listener = listener;
    }

    public void submitList(List<ExamItem> newItems) {
        items.clear();
        items.addAll(newItems);
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public ExamViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        ItemExamBinding binding = ItemExamBinding.inflate(
                LayoutInflater.from(parent.getContext()),
                parent,
                false
        );
        return new ExamViewHolder(binding);
    }

    @Override
    public void onBindViewHolder(@NonNull ExamViewHolder holder, int position) {
        holder.bind(items.get(position));
    }

    @Override
    public int getItemCount() {
        return items.size();
    }

    class ExamViewHolder extends RecyclerView.ViewHolder {
        private final ItemExamBinding binding;

        ExamViewHolder(ItemExamBinding binding) {
            super(binding.getRoot());
            this.binding = binding;
        }

        void bind(ExamItem item) {
            binding.tvExamTitle.setText(item.getSubjectName());
            binding.tvExamMeta.setText(
                    item.getTypeLabel() + " · " + item.getExamDate() + " lúc " + item.getStartTime() +
                            " (" + item.getDurationMinutes() + " phút)"
            );
            binding.tvExamRoom.setText("Phòng " + item.getRoom() + " · " + item.getFormatNote());

            if (item.isCompleted()) {
                binding.tvExamTitle.setPaintFlags(binding.tvExamTitle.getPaintFlags() | Paint.STRIKE_THRU_TEXT_FLAG);
                binding.rootCard.setAlpha(0.65f);
            } else {
                binding.tvExamTitle.setPaintFlags(binding.tvExamTitle.getPaintFlags() & (~Paint.STRIKE_THRU_TEXT_FLAG));
                binding.rootCard.setAlpha(1.0f);
            }

            binding.cbDone.setOnCheckedChangeListener(null);
            binding.cbDone.setChecked(item.isCompleted());
            binding.cbDone.setOnCheckedChangeListener((buttonView, isChecked) -> {
                item.setCompleted(isChecked);
                listener.onToggleCompleted(item);
            });

            binding.btnDeleteExam.setOnClickListener(v -> listener.onDeleteExam(item));
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/MainActivity.kt',
    name: 'MainActivity.kt',
    folder: 'studenttimetable (Kotlin)',
    language: 'kotlin',
    description: 'Activity chính điều phối BottomNavigationView, áp dụng giao diện tùy chỉnh và xin quyền thông báo.',
    content: `package com.dongochai.studenttimetable

import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.app.AppCompatDelegate
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.fragment.app.Fragment
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.ActivityMainBinding
import com.dongochai.studenttimetable.ui.AuthorFragment
import com.dongochai.studenttimetable.ui.ExamFragment
import com.dongochai.studenttimetable.ui.ScheduleFragment
import com.dongochai.studenttimetable.ui.SettingsFragment

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private lateinit var storage: TimetableStorage

    override fun onCreate(savedInstanceState: Bundle?) {
        storage = TimetableStorage(this)
        applySavedTheme()
        super.onCreate(savedInstanceState)

        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        requestNotificationPermissionIfNeeded()

        if (savedInstanceState == null) {
            replaceFragment(ScheduleFragment())
        }

        binding.bottomNav.setOnItemSelectedListener { item ->
            when (item.itemId) {
                R.id.nav_schedule -> {
                    replaceFragment(ScheduleFragment())
                    true
                }
                R.id.nav_exam -> {
                    replaceFragment(ExamFragment())
                    true
                }
                R.id.nav_settings -> {
                    replaceFragment(SettingsFragment())
                    true
                }
                R.id.nav_author -> {
                    replaceFragment(AuthorFragment())
                    true
                }
                else -> false
            }
        }
    }

    private fun applySavedTheme() {
        val mode = if (storage.isDarkMode) {
            AppCompatDelegate.MODE_NIGHT_YES
        } else {
            AppCompatDelegate.MODE_NIGHT_NO
        }
        AppCompatDelegate.setDefaultNightMode(mode)

        val themeRes = when (storage.accentTheme) {
            "emerald" -> R.style.Theme_StudentTimetable_Emerald
            "violet" -> R.style.Theme_StudentTimetable_Violet
            "amber" -> R.style.Theme_StudentTimetable_Amber
            "rose" -> R.style.Theme_StudentTimetable_Rose
            else -> R.style.Theme_StudentTimetable_Cobalt
        }
        setTheme(themeRes)
    }

    private fun replaceFragment(fragment: Fragment) {
        supportFragmentManager.beginTransaction()
            .replace(R.id.fragmentContainer, fragment)
            .commit()
    }

    private fun requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                ActivityCompat.requestPermissions(
                    this,
                    arrayOf(Manifest.permission.POST_NOTIFICATIONS),
                    100
                )
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/ui/ScheduleFragment.kt',
    name: 'ScheduleFragment.kt',
    folder: 'ui (Kotlin)',
    language: 'kotlin',
    description: 'Màn hình hiển thị thời khóa biểu theo thứ, thêm lịch học và bật/tắt nhắc lịch.',
    content: `package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.LinearLayoutManager
import com.dongochai.studenttimetable.adapter.ScheduleAdapter
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.DialogAddScheduleBinding
import com.dongochai.studenttimetable.databinding.FragmentScheduleBinding
import com.dongochai.studenttimetable.model.ScheduleItem
import com.dongochai.studenttimetable.util.AlarmHelper
import java.util.UUID

class ScheduleFragment : Fragment() {

    private var _binding: FragmentScheduleBinding? = null
    private val binding get() = _binding!!

    private lateinit var storage: TimetableStorage
    private lateinit var adapter: ScheduleAdapter
    private var selectedDay: Int = 2 // Mặc định Thứ 2
    private var allSchedules = mutableListOf<ScheduleItem>()

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentScheduleBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        storage = TimetableStorage(requireContext())
        allSchedules = storage.schedules.toMutableList()

        adapter = ScheduleAdapter(
            onToggleReminder = { item ->
                storage.saveSchedules(allSchedules)
                AlarmHelper.scheduleClassReminder(requireContext(), item)
            },
            onDelete = { item ->
                allSchedules.removeAll { it.id == item.id }
                storage.saveSchedules(allSchedules)
                AlarmHelper.cancelClassReminder(requireContext(), item.id)
                refreshDayList()
            }
        )

        binding.rvSchedules.layoutManager = LinearLayoutManager(requireContext())
        binding.rvSchedules.adapter = adapter

        binding.dayChipGroup.setOnCheckedStateChangeListener { _, checkedIds ->
            selectedDay = when (checkedIds.firstOrNull()) {
                binding.chipMon.id -> 2
                binding.chipTue.id -> 3
                binding.chipWed.id -> 4
                binding.chipThu.id -> 5
                binding.chipFri.id -> 6
                binding.chipSat.id -> 7
                binding.chipSun.id -> 8
                else -> 2
            }
            refreshDayList()
        }

        binding.fabAddSchedule.setOnClickListener { showAddDialog() }

        refreshDayList()
    }

    private fun refreshDayList() {
        val filtered = allSchedules.filter { it.dayOfWeek == selectedDay }
        adapter.submitList(filtered)
        binding.tvEmptyState.visibility = if (filtered.isEmpty()) View.VISIBLE else View.GONE
    }

    private fun showAddDialog() {
        val dialogBinding = DialogAddScheduleBinding.inflate(layoutInflater)
        dialogBinding.etReminderMin.setText(storage.defaultReminderMinutes.toString())

        AlertDialog.Builder(requireContext())
            .setTitle("Thêm lịch học mới")
            .setView(dialogBinding.root)
            .setPositiveButton("Lưu") { _, _ ->
                val subject = dialogBinding.etSubject.text.toString().trim()
                val code = dialogBinding.etCourseCode.text.toString().trim()
                val start = dialogBinding.etStartTime.text.toString().trim().ifEmpty { "07:30" }
                val end = dialogBinding.etEndTime.text.toString().trim().ifEmpty { "09:30" }
                val room = dialogBinding.etRoom.text.toString().trim().ifEmpty { "A1-101" }
                val lecturer = dialogBinding.etLecturer.text.toString().trim()
                val reminderMin = dialogBinding.etReminderMin.text.toString().toIntOrNull() ?: 15

                if (subject.isEmpty()) {
                    Toast.makeText(requireContext(), "Vui lòng nhập tên môn học", Toast.LENGTH_SHORT).show()
                    return@setPositiveButton
                }

                val newItem = ScheduleItem(
                    UUID.randomUUID().toString(),
                    subject,
                    code,
                    selectedDay,
                    start,
                    end,
                    room,
                    lecturer,
                    3,
                    true,
                    reminderMin,
                    ""
                )

                allSchedules.add(newItem)
                storage.saveSchedules(allSchedules)
                AlarmHelper.scheduleClassReminder(requireContext(), newItem)
                refreshDayList()
            }
            .setNegativeButton("Hủy", null)
            .show()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/ui/ExamFragment.kt',
    name: 'ExamFragment.kt',
    folder: 'ui (Kotlin)',
    language: 'kotlin',
    description: 'Màn hình quản lý lịch thi và lịch kiểm tra học phần.',
    content: `package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.fragment.app.Fragment
import androidx.recyclerview.widget.LinearLayoutManager
import com.dongochai.studenttimetable.adapter.ExamAdapter
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.DialogAddExamBinding
import com.dongochai.studenttimetable.databinding.FragmentExamBinding
import com.dongochai.studenttimetable.model.ExamItem
import java.util.UUID

class ExamFragment : Fragment() {

    private var _binding: FragmentExamBinding? = null
    private val binding get() = _binding!!

    private lateinit var storage: TimetableStorage
    private lateinit var adapter: ExamAdapter
    private var exams = mutableListOf<ExamItem>()

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentExamBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        storage = TimetableStorage(requireContext())
        exams = storage.exams.toMutableList()

        adapter = ExamAdapter(object : ExamAdapter.OnExamActionListener {
            override fun onToggleCompleted(item: ExamItem) {
                storage.saveExams(exams)
                adapter.submitList(exams.sortedBy { it.examDate })
            }

            override fun onDeleteExam(item: ExamItem) {
                exams.removeAll { it.id == item.id }
                storage.saveExams(exams)
                adapter.submitList(exams.sortedBy { it.examDate })
            }
        })

        binding.rvExams.layoutManager = LinearLayoutManager(requireContext())
        binding.rvExams.adapter = adapter
        adapter.submitList(exams.sortedBy { it.examDate })

        binding.fabAddExam.setOnClickListener { showAddExamDialog() }
    }

    private fun showAddExamDialog() {
        val dialogBinding = DialogAddExamBinding.inflate(layoutInflater)
        AlertDialog.Builder(requireContext())
            .setTitle("Thêm lịch thi / kiểm tra")
            .setView(dialogBinding.root)
            .setPositiveButton("Lưu") { _, _ ->
                val subject = dialogBinding.etExamSubject.text.toString().trim()
                val date = dialogBinding.etExamDate.text.toString().trim().ifEmpty { "2027-01-20" }
                val time = dialogBinding.etExamTime.text.toString().trim().ifEmpty { "07:30" }
                val room = dialogBinding.etExamRoom.text.toString().trim().ifEmpty { "A2-304" }
                val duration = dialogBinding.etExamDuration.text.toString().toIntOrNull() ?: 60

                if (subject.isEmpty()) {
                    Toast.makeText(requireContext(), "Vui lòng nhập môn thi", Toast.LENGTH_SHORT).show()
                    return@setPositiveButton
                }

                val item = ExamItem(
                    UUID.randomUUID().toString(),
                    subject,
                    "",
                    "midterm",
                    date,
                    time,
                    duration,
                    room,
                    "Trực tiếp",
                    true,
                    false
                )

                exams.add(item)
                storage.saveExams(exams)
                adapter.submitList(exams.sortedBy { it.examDate })
            }
            .setNegativeButton("Hủy", null)
            .show()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/ui/SettingsFragment.kt',
    name: 'SettingsFragment.kt',
    folder: 'ui (Kotlin)',
    language: 'kotlin',
    description: 'Màn hình tùy chỉnh giao diện (Chế độ tối/sáng, màu chủ đạo, thời gian nhắc mặc định).',
    content: `package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.fragment.app.Fragment
import com.dongochai.studenttimetable.data.TimetableStorage
import com.dongochai.studenttimetable.databinding.FragmentSettingsBinding

class SettingsFragment : Fragment() {

    private var _binding: FragmentSettingsBinding? = null
    private val binding get() = _binding!!
    private lateinit var storage: TimetableStorage

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentSettingsBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        storage = TimetableStorage(requireContext())

        binding.switchDarkMode.isChecked = storage.isDarkMode
        binding.switchDarkMode.setOnCheckedChangeListener { _, isChecked ->
            storage.isDarkMode = isChecked
            requireActivity().recreate()
        }

        binding.btnThemeCobalt.setOnClickListener { applyAccent("cobalt") }
        binding.btnThemeEmerald.setOnClickListener { applyAccent("emerald") }
        binding.btnThemeViolet.setOnClickListener { applyAccent("violet") }
        binding.btnThemeAmber.setOnClickListener { applyAccent("amber") }

        binding.etDefaultReminder.setText(storage.defaultReminderMinutes.toString())
        binding.btnSaveReminder.setOnClickListener {
            val minutes = binding.etDefaultReminder.text.toString().toIntOrNull() ?: 15
            storage.defaultReminderMinutes = minutes
            Toast.makeText(
                requireContext(),
                "Đã lưu nhắc lịch mặc định: trước \$minutes phút",
                Toast.LENGTH_SHORT
            ).show()
        }
    }

    private fun applyAccent(themeKey: String) {
        storage.accentTheme = themeKey
        requireActivity().recreate()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/dongochai/studenttimetable/ui/AuthorFragment.kt',
    name: 'AuthorFragment.kt',
    folder: 'ui (Kotlin)',
    language: 'kotlin',
    description: 'Màn hình thông tin tác giả Đỗ Ngọc Hải và giới thiệu sơ bộ dự án.',
    content: `package com.dongochai.studenttimetable.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.dongochai.studenttimetable.databinding.FragmentAuthorBinding

/**
 * Trang hiển thị thông tin tác giả & mô tả dự án.
 * Tác giả: Đỗ Ngọc Hải | MSSV: K235480106019 | Lớp: K59KTP.K01
 */
class AuthorFragment : Fragment() {

    private var _binding: FragmentAuthorBinding? = null
    private val binding get() = _binding!!

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentAuthorBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)
        binding.tvAuthorName.text = "Đỗ Ngọc Hải"
        binding.tvStudentId.text = "MSSV: K235480106019"
        binding.tvClassName.text = "Lớp: K59KTP.K01"
        binding.tvCourseName.text = "Học phần: Phát triển ứng dụng trên thiết bị di động"
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
`,
  },
];
