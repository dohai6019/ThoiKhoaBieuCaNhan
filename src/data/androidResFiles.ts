import type { AndroidFileEntry } from '../types/timetable';

export const ANDROID_RES_FILES: AndroidFileEntry[] = [
  {
    path: 'app/src/main/res/layout/activity_main.xml',
    name: 'activity_main.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Bố cục chính chứa vùng Fragment và thanh điều hướng BottomNavigationView.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <FrameLayout
        android:id="@+id/fragmentContainer"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:layout_marginBottom="72dp" />

    <com.google.android.material.bottomnavigation.BottomNavigationView
        android:id="@+id/bottomNav"
        android:layout_width="match_parent"
        android:layout_height="72dp"
        android:layout_gravity="bottom"
        app:menu="@menu/bottom_nav_menu" />

</androidx.coordinatorlayout.widget.CoordinatorLayout>
`,
  },
  {
    path: 'app/src/main/res/layout/fragment_schedule.xml',
    name: 'fragment_schedule.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Giao diện chọn thứ trong tuần và danh sách lịch học.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Thời khóa biểu"
            android:textSize="22sp"
            android:textStyle="bold" />

        <HorizontalScrollView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="12dp"
            android:scrollbars="none">

            <com.google.android.material.chip.ChipGroup
                android:id="@+id/dayChipGroup"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                app:singleSelection="true"
                app:selectionRequired="true">

                <com.google.android.material.chip.Chip
                    android:id="@+id/chipMon"
                    style="@style/Widget.Material3.Chip.Filter"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:checked="true"
                    android:text="T2" />

                <com.google.android.material.chip.Chip
                    android:id="@+id/chipTue"
                    style="@style/Widget.Material3.Chip.Filter"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="T3" />

                <com.google.android.material.chip.Chip
                    android:id="@+id/chipWed"
                    style="@style/Widget.Material3.Chip.Filter"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="T4" />

                <com.google.android.material.chip.Chip
                    android:id="@+id/chipThu"
                    style="@style/Widget.Material3.Chip.Filter"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="T5" />

                <com.google.android.material.chip.Chip
                    android:id="@+id/chipFri"
                    style="@style/Widget.Material3.Chip.Filter"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="T6" />

                <com.google.android.material.chip.Chip
                    android:id="@+id/chipSat"
                    style="@style/Widget.Material3.Chip.Filter"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="T7" />

                <com.google.android.material.chip.Chip
                    android:id="@+id/chipSun"
                    style="@style/Widget.Material3.Chip.Filter"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="CN" />

            </com.google.android.material.chip.ChipGroup>
        </HorizontalScrollView>

        <TextView
            android:id="@+id/tvEmptyState"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="40dp"
            android:gravity="center"
            android:text="Chưa có lịch học trong ngày này. Nhấn nút + để thêm."
            android:visibility="gone" />

        <androidx.recyclerview.widget.RecyclerView
            android:id="@+id/rvSchedules"
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="12dp"
            android:layout_weight="1" />

    </LinearLayout>

    <com.google.android.material.floatingactionbutton.FloatingActionButton
        android:id="@+id/fabAddSchedule"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        android:contentDescription="Thêm lịch học"
        android:src="@drawable/ic_add" />

</androidx.coordinatorlayout.widget.CoordinatorLayout>
`,
  },
  {
    path: 'app/src/main/res/layout/fragment_exam.xml',
    name: 'fragment_exam.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Giao diện quản lý lịch thi và lịch kiểm tra.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Lịch thi &amp; Kiểm tra"
            android:textSize="22sp"
            android:textStyle="bold" />

        <androidx.recyclerview.widget.RecyclerView
            android:id="@+id/rvExams"
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="12dp"
            android:layout_weight="1" />
    </LinearLayout>

    <com.google.android.material.floatingactionbutton.FloatingActionButton
        android:id="@+id/fabAddExam"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        android:contentDescription="Thêm lịch thi"
        android:src="@drawable/ic_add" />

</androidx.coordinatorlayout.widget.CoordinatorLayout>
`,
  },
  {
    path: 'app/src/main/res/layout/fragment_settings.xml',
    name: 'fragment_settings.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Giao diện tùy chỉnh chế độ sáng/tối, màu nhấn và thời gian nhắc học mặc định.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<ScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="20dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Tùy chỉnh giao diện"
            android:textSize="22sp"
            android:textStyle="bold" />

        <com.google.android.material.materialswitch.MaterialSwitch
            android:id="@+id/switchDarkMode"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="20dp"
            android:text="Chế độ tối (Dark Mode)" />

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="24dp"
            android:text="Bảng màu chủ đạo"
            android:textStyle="bold" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="12dp"
            android:orientation="horizontal">

            <Button
                android:id="@+id/btnThemeCobalt"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="Xanh" />

            <Button
                android:id="@+id/btnThemeEmerald"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="8dp"
                android:layout_weight="1"
                android:text="Ngọc" />

            <Button
                android:id="@+id/btnThemeViolet"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="8dp"
                android:layout_weight="1"
                android:text="Tím" />

            <Button
                android:id="@+id/btnThemeAmber"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="8dp"
                android:layout_weight="1"
                android:text="Cam" />
        </LinearLayout>

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="24dp"
            android:text="Nhắc trước giờ học mặc định (phút)"
            android:textStyle="bold" />

        <EditText
            android:id="@+id/etDefaultReminder"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="8dp"
            android:inputType="number" />

        <Button
            android:id="@+id/btnSaveReminder"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="12dp"
            android:text="Lưu cài đặt" />

    </LinearLayout>
</ScrollView>
`,
  },
  {
    path: 'app/src/main/res/layout/fragment_author.xml',
    name: 'fragment_author.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Giao diện thông tin tác giả Đỗ Ngọc Hải và giới thiệu dự án.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<ScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="20dp">

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Thông tin tác giả"
            android:textSize="22sp"
            android:textStyle="bold" />

        <com.google.android.material.card.MaterialCardView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="16dp">

            <LinearLayout
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:orientation="vertical"
                android:padding="18dp">

                <TextView
                    android:id="@+id/tvAuthorName"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="Đỗ Ngọc Hải"
                    android:textSize="20sp"
                    android:textStyle="bold" />

                <TextView
                    android:id="@+id/tvStudentId"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="6dp"
                    android:text="MSSV: K235480106019" />

                <TextView
                    android:id="@+id/tvClassName"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="4dp"
                    android:text="Lớp: K59KTP.K01" />

                <TextView
                    android:id="@+id/tvCourseName"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="4dp"
                    android:text="Học phần: Phát triển ứng dụng trên thiết bị di động" />

            </LinearLayout>
        </com.google.android.material.card.MaterialCardView>

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="24dp"
            android:text="Giới thiệu sơ bộ dự án"
            android:textSize="18sp"
            android:textStyle="bold" />

        <TextView
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="8dp"
            android:lineSpacingExtra="4dp"
            android:text="Ứng dụng Thời khóa biểu Sinh viên được xây dựng trên nền tảng Android Studio sử dụng kết hợp Kotlin và Java cùng Material Design 3. Hỗ trợ thêm lịch học, xem lịch theo thứ, nhắc lịch tự động trước giờ học bằng AlarmManager, quản lý lịch thi kiểm tra và cho phép người dùng tùy chỉnh giao diện sáng/tối và màu chủ đạo." />

    </LinearLayout>
</ScrollView>
`,
  },
  {
    path: 'app/src/main/res/layout/item_schedule.xml',
    name: 'item_schedule.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Item layout cho một buổi học trong RecyclerView.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<com.google.android.material.card.MaterialCardView
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_marginBottom="10dp">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="14dp">

        <TextView
            android:id="@+id/tvTimeRange"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="07:30 – 10:00"
            android:textStyle="bold" />

        <TextView
            android:id="@+id/tvSubjectName"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="4dp"
            android:text="Tên môn học"
            android:textSize="16sp"
            android:textStyle="bold" />

        <TextView
            android:id="@+id/tvMeta"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="4dp"
            android:text="IT4785 · Phòng A2-304 · 3 TC" />

        <TextView
            android:id="@+id/tvLecturer"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:layout_marginTop="2dp"
            android:text="Giảng viên" />

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_marginTop="8dp"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <com.google.android.material.materialswitch.MaterialSwitch
                android:id="@+id/switchReminder"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="Nhắc trước 15 phút" />

            <Button
                android:id="@+id/btnDelete"
                style="@style/Widget.Material3.Button.TextButton"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Xóa" />

        </LinearLayout>
    </LinearLayout>
</com.google.android.material.card.MaterialCardView>
`,
  },
  {
    path: 'app/src/main/res/layout/item_exam.xml',
    name: 'item_exam.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Item layout cho một lịch thi / kiểm tra.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<com.google.android.material.card.MaterialCardView
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/rootCard"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:layout_marginBottom="10dp">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:gravity="center_vertical"
        android:orientation="horizontal"
        android:padding="14dp">

        <CheckBox
            android:id="@+id/cbDone"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content" />

        <LinearLayout
            android:layout_width="0dp"
            android:layout_height="wrap_content"
            android:layout_marginStart="8dp"
            android:layout_weight="1"
            android:orientation="vertical">

            <TextView
                android:id="@+id/tvExamTitle"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:text="Môn thi"
                android:textSize="16sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tvExamMeta"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginTop="4dp"
                android:text="Giữa kỳ · 2027-01-11 lúc 13:30" />

            <TextView
                android:id="@+id/tvExamRoom"
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginTop="2dp"
                android:text="Phòng B1-205" />
        </LinearLayout>

        <Button
            android:id="@+id/btnDeleteExam"
            style="@style/Widget.Material3.Button.TextButton"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Xóa" />

    </LinearLayout>
</com.google.android.material.card.MaterialCardView>
`,
  },
  {
    path: 'app/src/main/res/layout/dialog_add_schedule.xml',
    name: 'dialog_add_schedule.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Hộp thoại nhập thông tin lịch học mới.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<ScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        android:padding="18dp">

        <EditText
            android:id="@+id/etSubject"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Tên môn học" />

        <EditText
            android:id="@+id/etCourseCode"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Mã học phần (ví dụ: IT4785)" />

        <EditText
            android:id="@+id/etStartTime"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Giờ bắt đầu (HH:mm)" />

        <EditText
            android:id="@+id/etEndTime"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Giờ kết thúc (HH:mm)" />

        <EditText
            android:id="@+id/etRoom"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Phòng học" />

        <EditText
            android:id="@+id/etLecturer"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Giảng viên" />

        <EditText
            android:id="@+id/etReminderMin"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:hint="Nhắc trước (phút)"
            android:inputType="number" />

    </LinearLayout>
</ScrollView>
`,
  },
  {
    path: 'app/src/main/res/layout/dialog_add_exam.xml',
    name: 'dialog_add_exam.xml',
    folder: 'res/layout (XML)',
    language: 'xml',
    description: 'Hộp thoại nhập thông tin lịch thi hoặc kiểm tra.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="vertical"
    android:padding="18dp">

    <EditText
        android:id="@+id/etExamSubject"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Tên môn thi / kiểm tra" />

    <EditText
        android:id="@+id/etExamDate"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Ngày thi (YYYY-MM-DD)" />

    <EditText
        android:id="@+id/etExamTime"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Giờ thi (HH:mm)" />

    <EditText
        android:id="@+id/etExamDuration"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Thời lượng (phút)"
        android:inputType="number" />

    <EditText
        android:id="@+id/etExamRoom"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:hint="Phòng thi" />

</LinearLayout>
`,
  },
  {
    path: 'app/src/main/res/menu/bottom_nav_menu.xml',
    name: 'bottom_nav_menu.xml',
    folder: 'res/menu (XML)',
    language: 'xml',
    description: 'Thanh điều hướng 4 tab dưới cùng.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">
    <item
        android:id="@+id/nav_schedule"
        android:icon="@drawable/ic_calendar"
        android:title="Lịch học" />
    <item
        android:id="@+id/nav_exam"
        android:icon="@drawable/ic_exam"
        android:title="Lịch thi" />
    <item
        android:id="@+id/nav_settings"
        android:icon="@drawable/ic_palette"
        android:title="Giao diện" />
    <item
        android:id="@+id/nav_author"
        android:icon="@drawable/ic_person"
        android:title="Tác giả" />
</menu>
`,
  },
  {
    path: 'app/src/main/res/values/colors.xml',
    name: 'colors.xml',
    folder: 'res/values (XML)',
    language: 'xml',
    description: 'Khai báo các bộ màu nhấn cho người dùng tùy chỉnh.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="accent_cobalt">#2563EB</color>
    <color name="accent_emerald">#059669</color>
    <color name="accent_violet">#6D28D9</color>
    <color name="accent_amber">#D97706</color>
    <color name="accent_rose">#DC2626</color>
    <color name="surface_light">#F8FAFC</color>
    <color name="surface_dark">#0F172A</color>
</resources>
`,
  },
  {
    path: 'app/src/main/res/values/strings.xml',
    name: 'strings.xml',
    folder: 'res/values (XML)',
    language: 'xml',
    description: 'Chuỗi văn bản hiển thị trong ứng dụng.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Lịch Học SV</string>
    <string name="author_name">Đỗ Ngọc Hải</string>
    <string name="author_mssv">K235480106019</string>
    <string name="author_class">K59KTP.K01</string>
    <string name="author_course">Phát triển ứng dụng trên thiết bị di động</string>
</resources>
`,
  },
  {
    path: 'app/src/main/res/values/themes.xml',
    name: 'themes.xml',
    folder: 'res/values (XML)',
    language: 'xml',
    description: 'Định nghĩa 4 theme Material 3 hỗ trợ đổi màu chủ đạo trong ứng dụng.',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.StudentTimetable.Cobalt" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/accent_cobalt</item>
    </style>

    <style name="Theme.StudentTimetable.Emerald" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/accent_emerald</item>
    </style>

    <style name="Theme.StudentTimetable.Violet" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/accent_violet</item>
    </style>

    <style name="Theme.StudentTimetable.Amber" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/accent_amber</item>
    </style>

    <style name="Theme.StudentTimetable.Rose" parent="Theme.Material3.DayNight.NoActionBar">
        <item name="colorPrimary">@color/accent_rose</item>
    </style>
</resources>
`,
  },
  {
    path: '.github/workflows/build-apk.yml',
    name: 'build-apk.yml',
    folder: '.github/workflows',
    language: 'yaml',
    description: 'GitHub Actions tự động biên dịch file APK debug mỗi khi bạn push code lên GitHub.',
    content: `name: Build Android APK

on:
  push:
    branches: [ "main", "master" ]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.9'

      - name: Build Debug APK
        run: gradle assembleDebug --stacktrace

      - name: Upload APK artifact
        uses: actions/upload-artifact@v4
        with:
          name: StudentTimetable-debug-apk
          path: app/build/outputs/apk/debug/app-debug.apk
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_add.xml',
    name: 'ic_add.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Biểu tượng vector nút thêm (+).',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M19,13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_bell.xml',
    name: 'ic_bell.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Biểu tượng chuông nhắc lịch.',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M12,22c1.1,0 2,-0.9 2,-2h-4c0,1.1 0.9,2 2,2zm6,-6v-5c0,-3.07 -1.64,-5.64 -4.5,-6.32V4c0,-0.83 -0.67,-1.5 -1.5,-1.5s-1.5,0.67 -1.5,1.5v0.68C7.63,5.36 6,7.92 6,11v5l-2,2v1h16v-1l-2,-2z" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_calendar.xml',
    name: 'ic_calendar.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Biểu tượng tab Thời khóa biểu.',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#0F172A"
        android:pathData="M19,4h-1V2h-2v2H8V2H6v2H5C3.9,4 3,4.9 3,6v14c0,1.1 0.9,2 2,2h14c1.1,0 2,-0.9 2,-2V6C21,4.9 20.1,4 19,4zM19,20H5V10h14V20z" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_exam.xml',
    name: 'ic_exam.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Biểu tượng tab Lịch thi.',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#0F172A"
        android:pathData="M19,3h-4.18C14.4,1.84 13.3,1 12,1c-1.3,0 -2.4,0.84 -2.82,2H5C3.9,3 3,3.9 3,5v14c0,1.1 0.9,2 2,2h14c1.1,0 2,-0.9 2,-2V5C21,3.9 20.1,3 19,3zM12,3c0.55,0 1,0.45 1,1s-0.45,1 -1,1 -1,-0.45 -1,-1 0.45,-1 1,-1zM14,17H7v-2h7V17zM17,13H7v-2h10V13zM17,9H7V7h10V9z" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_palette.xml',
    name: 'ic_palette.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Biểu tượng tab Tùy chỉnh giao diện.',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#0F172A"
        android:pathData="M12,3c-4.97,0 -9,4.03 -9,9 0,4.97 4.03,9 9,9 0.83,0 1.5,-0.67 1.5,-1.5 0,-0.39 -0.15,-0.74 -0.39,-1.01 -0.23,-0.26 -0.38,-0.61 -0.38,-0.99 0,-0.83 0.67,-1.5 1.5,-1.5H16c2.76,0 5,-2.24 5,-5 0,-4.42 -4.03,-8 -9,-8z" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_person.xml',
    name: 'ic_person.xml',
    folder: 'res/drawable (XML)',
    language: 'xml',
    description: 'Biểu tượng tab Tác giả.',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#0F172A"
        android:pathData="M12,12c2.21,0 4,-1.79 4,-4s-1.79,-4 -4,-4 -4,1.79 -4,4 1.79,4 4,4zm0,2c-2.67,0 -8,1.34 -8,4v2h16v-2c0,-2.66 -5.33,-4 -8,-4z" />
</vector>
`,
  },
  {
    path: 'README.md',
    name: 'README.md',
    folder: 'Gốc dự án',
    language: 'markdown',
    description: 'Hướng dẫn chi tiết mở dự án trên Android Studio, push lên GitHub và xuất file APK.',
    content: `# Ứng dụng Thời khóa biểu Sinh viên (Android Studio · Kotlin & Java)

## Thông tin tác giả
- **Họ và tên:** Đỗ Ngọc Hải
- **MSSV:** K235480106019
- **Lớp:** K59KTP.K01
- **Học phần:** Phát triển ứng dụng trên thiết bị di động

## Chức năng chính
- Thêm, xóa và xem lịch học theo từng thứ trong tuần (Thứ 2 – Chủ nhật).
- Nhắc lịch học tự động trước giờ học bằng \`AlarmManager\` và \`NotificationChannel\`.
- Quản lý lịch thi, lịch kiểm tra (đánh dấu hoàn thành, phòng thi, thời lượng).
- Tùy chỉnh giao diện: Chế độ Sáng/Tối (Dark Mode), đổi bảng màu chủ đạo (Xanh, Ngọc, Tím, Cam), thời gian nhắc mặc định.
- Trang **Tác giả** trình bày đầy đủ thông tin sinh viên và tổng quan đề tài.

## Cách mở và xuất file APK bằng Android Studio
1. Giải nén thư mục dự án đã tải về.
2. Mở **Android Studio** -> **Open** -> Chọn thư mục gốc \`StudentTimetableApp\`.
3. Đợi Android Studio đồng bộ Gradle (JDK 17, Gradle 8.9, compileSdk 35). Biểu tượng \`ic_launcher\` adaptive icon đã được cấu hình sẵn trong \`res/mipmap-anydpi-v26/\`.
4. Xuất file APK: Chọn menu **Build -> Build Bundle(s) / APK(s) -> Build APK(s)**.
5. File APK nằm tại: \`app/build/outputs/apk/debug/app-debug.apk\`.

## Cách đẩy mã nguồn lên GitHub và build APK tự động
\`\`\`bash
git init
git add .
git commit -m "Initial commit - Student Timetable App by Do Ngoc Hai"
git branch -M main
git remote add origin https://github.com/<tai-khoan-cua-ban>/student-timetable-android.git
git push -u origin main
\`\`\`
Sau khi push, vào tab **Actions** trên GitHub -> chọn workflow **Build Android APK** để tải về file \`app-debug.apk\` đã được biên dịch tự động.
`,
  },
];
