# Lịch Học SV — Ứng dụng Thời khóa biểu Sinh viên

<p align="left">
  <img src="src/assets/images/student_app_icon_1798556260703.jpg" alt="Biểu tượng ứng dụng Lịch Học SV" width="120" />
</p>

## 1. Thông tin tác giả

| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Đỗ Ngọc Hải |
| **Mã số sinh viên (MSSV)** | `K235480106019` |
| **Lớp** | `K59KTP.K01` |
| **Học phần** | Phát triển ứng dụng trên thiết bị di động |
| **Năm học** | 2026 |

---

## 2. Giới thiệu dự án

### Tên ứng dụng
**Lịch Học SV** (`StudentTimetableApp`)

### Ý tưởng
Sinh viên thường xuyên theo dõi nhiều học phần song song với lịch học trải dài từ Thứ 2 đến Chủ nhật, kèm các bài kiểm tra, thi giữa kỳ và cuối kỳ có thời gian, phòng thi khác nhau. Nếu chỉ lưu bằng ghi chú rời rạc hoặc ảnh chụp bảng lịch học, người học dễ quên giờ vào lớp, nhầm phòng học hoặc bỏ sót lịch kiểm tra.

**Lịch Học SV** được xây dựng nhằm tập trung toàn bộ lịch học, nhắc lịch tự động trước giờ vào lớp, lịch thi – kiểm tra và khả năng tùy biến giao diện cá nhân vào một ứng dụng Android gọn nhẹ, hoạt động hoàn toàn ngoại tuyến. Đồng thời, ứng dụng cung cấp bản xem trước tương tác trên web kèm trình duyệt và xuất trọn bộ mã nguồn **Android Studio (Kotlin & Java)** để dễ dàng đẩy lên GitHub và đóng gói thành file cài đặt `.apk`.

---

## 3. Chức năng chính

1. **Quản lý thời khóa biểu theo thứ**:
   - Thêm, chỉnh sửa và xóa buổi học (tên môn, mã học phần, số tín chỉ, thứ trong tuần, khung giờ, phòng học, giảng viên, ghi chú).
   - Chuyển đổi nhanh giữa từng ngày (`T2` → `CN`) hoặc chế độ xem tổng quan `Cả tuần`.
   - Thống kê tự động tổng số buổi học, số tín chỉ và số lịch đang bật nhắc nhở.
2. **Nhắc lịch trước giờ học**:
   - Tùy chọn bật/tắt nhắc lịch cho từng môn học và đặt mốc thời gian nhắc trước (`5`, `10`, `15`, `30`, `60` phút).
   - Hiển thị đếm ngược buổi học sắp tới và hỗ trợ thử thông báo trực tiếp trên trình duyệt.
   - Trên Android Studio sử dụng `AlarmManager`, `BroadcastReceiver` (`ReminderReceiver.kt`) và `NotificationChannel` để nhắc lịch tự động.
3. **Quản lý lịch thi & kiểm tra**:
   - Phân loại theo `Kiểm tra`, `Giữa kỳ`, `Cuối kỳ` và `Đã hoàn thành`.
   - Tìm kiếm nhanh theo tên môn, mã học phần hoặc phòng thi.
   - Đếm ngược số ngày còn lại đến ngày thi và đánh dấu hoàn thành từng kỳ thi.
4. **Tùy chỉnh giao diện cá nhân**:
   - Chuyển đổi chế độ **Sáng / Tối (Dark Mode)**.
   - Chọn **5 bảng màu chủ đạo**: Xanh dương, Xanh ngọc, Tím học thuật, Vàng hổ phách, Đỏ thắm.
   - Điều chỉnh mật độ hiển thị (`Thoáng` / `Gọn`) và cỡ chữ (`Vừa` / `Lớn`).
   - Dữ liệu giao diện và lịch học được đồng bộ ngay khi xuất mã nguồn Android Studio.
5. **Trang thông tin tác giả & Xuất mã nguồn Android Studio**:
   - Hiển thị đầy đủ thông tin sinh viên thực hiện và tổng quan kỹ thuật đồ án.
   - Duyệt toàn bộ tệp mã nguồn **Kotlin (`.kt`), Java (`.java`), XML, Gradle KTS** và tải về file `.ZIP` trọn bộ dự án kèm workflow GitHub Actions tự động build file `app-debug.apk`.

---

## 4. Kiến trúc & Công nghệ

- **Ứng dụng Android Studio (`StudentTimetableApp`)**:
  - Ngôn ngữ: **Kotlin** (`MainActivity.kt`, `ScheduleAdapter.kt`, `ReminderReceiver.kt`, các `Fragment`) kết hợp **Java** (`ScheduleItem.java`, `ExamItem.java`, `TimetableStorage.java`, `AlarmHelper.java`, `ExamAdapter.java`).
  - Giao diện: XML + **Material Design 3**, ViewBinding, `BottomNavigationView`.
  - Lưu trữ: `SharedPreferences` kết hợp `Gson` (hoạt động ngoại tuyến).
  - Thông báo: `AlarmManager` + `BroadcastReceiver` + `NotificationCompat`.
  - Đóng gói: Gradle Kotlin DSL (`compileSdk = 35`, `minSdk = 24`, JDK 17) và GitHub Actions (`.github/workflows/build-apk.yml`).
- **Ứng dụng xem trước & xuất mã nguồn trên web**:
  - React, TypeScript, Tailwind CSS v4, Vite, `lucide-react`, `jszip`.

---

## 5. Hướng dẫn mở dự án & Xuất file APK

### Cách 1: Build APK bằng Android Studio
1. Trong ứng dụng web, mở tab **Mã nguồn Android** và nhấn **Tải trọn bộ dự án (.ZIP)** (hoặc nút **Tải Android ZIP** trên thanh đầu trang).
2. Giải nén file `.zip` vừa tải về để thu được thư mục `StudentTimetableApp`.
3. Mở **Android Studio** → chọn **Open** → chọn thư mục `StudentTimetableApp`.
4. Chờ Gradle đồng bộ xong (JDK 17, SDK 35).
5. Chọn menu **Build → Build Bundle(s) / APK(s) → Build APK(s)** để xuất file `app/build/outputs/apk/debug/app-debug.apk`.

### Cách 2: Đẩy lên GitHub và build APK tự động
```bash
git init
git add .
git commit -m "Initial commit - Student Timetable App by Do Ngoc Hai"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/student-timetable-android.git
git push -u origin main
```
Sau khi đẩy mã nguồn lên GitHub, mở tab **Actions** → chọn workflow **Build Android APK** để tải về artifact `StudentTimetable-debug-apk`.

---

## 6. Nhật ký phát triển

Xem chi tiết các bước từ ý tưởng đến sản phẩm kèm ảnh minh họa tại [nhatky.md](nhatky.md).
