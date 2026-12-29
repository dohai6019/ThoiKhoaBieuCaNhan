package com.dongochai.studenttimetable.model;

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
