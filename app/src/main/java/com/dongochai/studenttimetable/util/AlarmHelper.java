package com.dongochai.studenttimetable.util;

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
