# Nhật ký phát triển dự án — Lịch Học SV

- **Tên ứng dụng:** Lịch Học SV (`StudentTimetableApp`)
- **Tác giả:** Đỗ Ngọc Hải
- **MSSV:** `K235480106019`
- **Lớp:** `K59KTP.K01`
- **Học phần:** Phát triển ứng dụng trên thiết bị di động

Tài liệu này ghi lại các bước chính từ lúc hình thành ý tưởng đến khi hoàn thiện sản phẩm và xuất mã nguồn Android Studio sẵn sàng build file `.apk`.

---

## Bước 1. Khảo sát nhu cầu và hình thành ý tưởng

Xuất phát từ nhu cầu thực tế của sinh viên khi quản lý nhiều môn học trong cùng học kỳ:
- Cần xem nhanh lịch học theo từng thứ trong tuần (`Thứ 2` – `Chủ nhật`) và nắm được phòng học, giảng viên, số tín chỉ.
- Cần được nhắc trước giờ học (`5–60 phút`) để không bị trễ tiết hoặc quên phòng thực hành.
- Cần quản lý riêng lịch kiểm tra, thi giữa kỳ và cuối kỳ kèm số ngày đếm ngược.
- Muốn cá nhân hóa giao diện (Sáng/Tối, màu nhấn, mật độ hiển thị, cỡ chữ) cho dễ nhìn.
- Yêu cầu kết hợp mã nguồn **Kotlin + Java + XML** theo cấu trúc dự án Android Studio chuẩn để có thể đẩy lên GitHub và xuất file APK.

<p align="center">
  <img src="src/assets/images/academic_desk_banner_1798556261236.jpg" alt="Góc học tập và lên ý tưởng ứng dụng Lịch Học SV" width="100%" />
</p>
<p align="center"><em>Hình 1. Khảo sát nhu cầu học tập và phác thảo định hướng ứng dụng trên Android.</em></p>
Hình thành ý tưởng
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b335a5a9-0653-4c5e-9fb6-f11f93bc3506" />

---

## Bước 2. Thiết kế nhận diện, kiến trúc dữ liệu và bộ mã nguồn Android

Thiết kế biểu tượng ứng dụng tối giản theo phong cách Material Design 3 và phân tách rõ trách nhiệm giữa Kotlin và Java trong gói `com.dongochai.studenttimetable`:
- **Lớp Java**: `ScheduleItem.java`, `ExamItem.java` (mô hình dữ liệu), `TimetableStorage.java` (lưu trữ bằng `SharedPreferences` + `Gson`), `AlarmHelper.java` (đặt và hủy báo thức bằng `AlarmManager`), `ExamAdapter.java` (hiển thị danh sách lịch thi).
- **Lớp Kotlin**: `MainActivity.kt` (điều phối `BottomNavigationView`, áp dụng giao diện và xin quyền thông báo), `ScheduleAdapter.kt`, `ReminderReceiver.kt` (tạo `NotificationChannel` và gửi thông báo), cùng 4 màn hình `ScheduleFragment.kt`, `ExamFragment.kt`, `SettingsFragment.kt`, `AuthorFragment.kt`.
- **Giao diện XML & Cấu hình Gradle**: Xây dựng đầy đủ các layout, menu điều hướng, adaptive icon, `colors.xml`, `strings.xml`, `themes.xml`, file Gradle Kotlin DSL và workflow `.github/workflows/build-apk.yml`.

<p align="center">
  <img src="src/assets/images/student_app_icon_1798556260703.jpg" alt="Biểu tượng ứng dụng Lịch Học SV" width="220" />
</p>
<p align="center"><em>Hình 2. Biểu tượng ứng dụng Lịch Học SV được thiết kế theo phong cách lịch tối giản.</em></p>
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/4404f6bb-686e-44fe-9aed-0bc751b4fe13" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/567371f4-4a1e-46f6-9cf4-58b9e99c8698" />

---

## Bước 3. Xây dựng màn hình Thời khóa biểu, nhắc lịch và tùy chỉnh giao diện

Triển khai màn hình chính cho phép:
- Chọn thứ từ `T2` đến `CN` hoặc xem `Cả tuần`, sắp xếp tự động các buổi học theo giờ bắt đầu.
- Thêm, chỉnh sửa và xóa buổi học bằng hộp thoại nhập liệu có kiểm tra hợp lệ (tên môn bắt buộc, giờ kết thúc phải sau giờ bắt đầu).
- Hiển thị thẻ đếm ngược buổi học sắp tới và nút **Thử thông báo nhắc lịch** sử dụng Notification API / thông báo trực tiếp.
- Bảng **Tùy chỉnh giao diện** cho phép đổi chế độ Sáng/Tối, chọn 5 màu nhấn (`cobalt`, `emerald`, `violet`, `amber`, `rose`), đổi mật độ hiển thị (`Thoáng` / `Gọn`), cỡ chữ (`Vừa` / `Lớn`) và thời gian nhắc mặc định.

<p align="center">
  <img src="src/assets/images/nhatky/man_hinh_thoi_khoa_bieu.svg" alt="Màn hình Thời khóa biểu sinh viên và tùy chỉnh giao diện" width="100%" />
</p>
<p align="center"><em>Hình 3. Giao diện Thời khóa biểu theo thứ kết hợp đếm ngược nhắc lịch và tùy chỉnh giao diện.</em></p>
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/ad8d5210-ebcd-4d5d-83a5-4f7726b83c93" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e7aacbee-56d0-46e7-a1de-f932ccc66fc1" />

---

## Bước 4. Xây dựng chức năng quản lý lịch thi & kiểm tra

Hoàn thiện màn hình quản lý lịch thi với:
- Bộ lọc tương tác theo loại kỳ thi (`Tất cả`, `Kiểm tra`, `Giữa kỳ`, `Cuối kỳ`, `Đã hoàn thành`).
- Thanh tìm kiếm thời gian thực theo tên môn, mã học phần hoặc phòng thi.
- Đếm ngược tự động số ngày còn lại đến ngày thi (làm nổi bật các lịch thi còn từ 7 ngày trở xuống).
- Thao tác đánh dấu hoàn thành, thêm mới, chỉnh sửa và xóa lịch thi lưu bền vững bằng `localStorage` (và đồng bộ sang `TimetableStorage.java` khi xuất ZIP).

<p align="center">
  <img src="src/assets/images/nhatky/man_hinh_lich_thi.svg" alt="Màn hình Quản lý lịch thi và kiểm tra" width="100%" />
</p>
<p align="center"><em>Hình 4. Giao diện quản lý lịch thi và kiểm tra với bộ lọc, tìm kiếm và đếm ngược ngày thi.</em></p>

---

## Bước 5. Tích hợp trình duyệt mã nguồn Android Studio và xuất file ZIP

Xây dựng tab **Mã nguồn Android** mô phỏng không gian IDE:
- Cây thư mục phân nhóm rõ theo tầng (`model (Java)`, `data (Java)`, `util (Java)`, `ui (Kotlin)`, `receiver (Kotlin)`, `res/layout (XML)`, `Gradle & GitHub Actions`).
- Bộ lọc nhanh theo ngôn ngữ (`Kotlin`, `Java`, `XML`, `Gradle & GitHub`), hỗ trợ sao chép từng tệp mã nguồn và lệnh Git.
- Nút **Tải trọn bộ dự án (.ZIP)** dùng thư viện `jszip` đóng gói toàn bộ cấu trúc dự án Android Studio kèm dữ liệu thời khóa biểu, lịch thi và giao diện người dùng đang chọn, sẵn sàng mở trong Android Studio hoặc đẩy lên GitHub để chạy GitHub Actions xuất `app-debug.apk`.

<p align="center">
  <img src="src/assets/images/nhatky/man_hinh_ma_nguon_android.svg" alt="Màn hình Trình duyệt mã nguồn Android Studio" width="100%" />
</p>
<p align="center"><em>Hình 5. Trình duyệt mã nguồn Kotlin/Java/XML và hướng dẫn đẩy lên GitHub, xuất file APK.</em></p>

---

## Bước 6. Hoàn thiện trang Tác giả và kiểm thử sản phẩm

Bổ sung trang **Tác giả** trình bày rõ thông tin sinh viên thực hiện và tổng quan kỹ thuật đồ án:
- **Họ và tên:** Đỗ Ngọc Hải
- **MSSV:** `K235480106019`
- **Lớp:** `K59KTP.K01`
- **Học phần:** Phát triển ứng dụng trên thiết bị di động

Thực hiện kiểm tra biên dịch TypeScript (`tsc --noEmit`) và đóng gói ứng dụng (`vite build`) không có lỗi cú pháp hoặc cảnh báo thiếu import; kiểm tra lại toàn bộ đường dẫn tương đối cho hình ảnh, chức năng thêm/sửa/xóa, chuyển chế độ sáng/tối và chức năng xuất ZIP dự án Android Studio.

<p align="center">
  <img src="src/assets/images/nhatky/man_hinh_tac_gia.svg" alt="Màn hình Thông tin tác giả Đỗ Ngọc Hải" width="100%" />
</p>
<p align="center"><em>Hình 6. Trang Thông tin tác giả và tổng quan kỹ thuật dự án Lịch Học SV.</em></p>
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/a68d5923-a8ad-48a8-9a80-1877cd25e8e6" />

---

## Kết quả đạt được

- Ứng dụng chạy mượt trên cả máy tính và thiết bị di động với thanh điều hướng phù hợp từng kích thước màn hình.
- Đáp ứng đầy đủ yêu cầu quản lý thời khóa biểu theo thứ, nhắc lịch trước giờ học, quản lý lịch thi kiểm tra, tùy chỉnh giao diện và hiển thị thông tin tác giả.
- Đã có sẵn trọn bộ mã nguồn **Android Studio (Kotlin + Java + XML + Gradle)** và workflow **GitHub Actions** để tự động đóng gói file cài đặt `.apk`.
- Đã bổ sung đầy đủ `README.md` và `nhatky.md` kèm ảnh minh họa trong kho mã nguồn.
