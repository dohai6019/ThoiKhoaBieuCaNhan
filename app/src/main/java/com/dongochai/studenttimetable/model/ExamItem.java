package com.dongochai.studenttimetable.model;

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
