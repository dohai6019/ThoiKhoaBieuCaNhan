package com.dongochai.studenttimetable.data;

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
