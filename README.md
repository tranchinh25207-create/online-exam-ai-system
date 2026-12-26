# Đồ án 1 

## HỆ THỐNG THI TRẮC NGHIỆM TRỰC TUYẾN (C&T Academy)
## Nhóm sinh viên thực hiện : NHÓM 4

| STT | Họ và tên | MSSV | Vai trò |
| :-: | :--- | :---: | :--- |
| 1 | Trần Thị Chinh | `25071162` | Phát triển hệ thống & tích hợp giám sát AI |
| 2 | Nguyễn Ngọc Bích Trà | `25071192` | Thiết kế ERD và lưu trữ dữ liệu |

## Hướng dẫn cài đặt
- Mở trực tiếp `index.html` hoặc `login.html` trong thư mục ` pages` bằng trình duyệt hiện đại (khuyến nghị chạy qua Live Server trong VS Code để cấp quyền camera và nạp tệp ổn định).
- Nếu bật luồng xác thực OTP qua email `@vnu.edu.vn`, khởi chạy dịch vụ backend tại cổng `3001` và cấu hình biến môi trường (như Resend) theo hướng dẫn nội bộ.
- Bản thực nghiệm hiện lưu dữ liệu trạng thái phía trình duyệt qua `localStorage` (định dạng JSON) thay cho cơ sở dữ liệu quan hệ SQL tập trung.

## Cấu trúc thư mục & file dự án

| Thư mục / File | Vai trò | File thành phần |
| :--- | :--- | :--- |
| `data/` | Dữ liệu mẫu phục vụ demo, đối chiếu và nạp thử CSDL | `users.sample.json`, `questions.sample.json`, `lecturers.sample.json`, `assignments.sample.json`, `seed_sample.sql` |
| `img/` | Ảnh chụp giao diện & minh họa dùng cho README / báo cáo | `landing.png`, `phan-cong.png`, `nguoi-dung.png`, `exam.png` |
| `mvc/` | Khung tổ chức theo mô hình MVC & logic đồng bộ dữ liệu | `core/config.js`, `models/LecturerModel.js`, `models/schema_3nf.sql`, `controllers/AssignmentController.js`, `views/assignment-sync.js` |
| `pages/` | Các trang HTML phân theo luồng/vai trò giao diện | `auth/`, `admin/`, `teacher/`, `student/` |
| `test/` | Bộ kiểm thử giả lập lưu trữ, đồng bộ và kiểm tra schema | `mock-storage.js`, `assignment-sync.test.js`, `smoke-schema.sql` |
| `.gitignore` | Loại trừ cache, thư mục phụ thuộc và file nhạy cảm khỏi Git | `.phpunit.result.cache`, `vendor/`, `.env` |
| `README.md` | Tài liệu tổng quan, hướng dẫn và bảng giải thích cấu trúc repo | — |
| `Thong-tin-nhom.txt` | Thông tin thành viên và phân công đồ án | — |
| `composer.json` | Khai báo gói phụ thuộc PHP & cấu hình autoload PSR-4 | `require`, `require-dev`, `autoload` |
| `config` | File cấu hình DB, đường dẫn app và key đồng bộ *(nên đổi tên thành `config.php`)* | `host_name`, `db_name`, `app_path`, `login_path` |
| `database.zip` | Gói lưu trữ CSDL | — |
| `package.json` | Khai báo script và phụ thuộc phía JS/tooling | — |
| `phpunit` | File cấu hình test PHPUnit | `<testsuite>`, `<directory>test</directory>` |

## Tài khoản đăng nhập
- **Giảng viên (mẫu thực nghiệm):**
  - `gv01` / `GV@2026#01` 
  - `gv01` / `GV@2026#02` 
- **Thí sinh:** Đăng nhập bằng MSSV (ví dụ: `25071162`).

## Chức năng
1. Trang khởi đầu và điều hướng phân hệ (`index.html`, `login.html`).
2. Đăng nhập, đăng xuất và phân quyền giữa Cổng Giảng viên (`teacher.html`) và Cổng Thí sinh (`student.html`).
3. Khôi phục mật khẩu / xác thực mã OTP qua email (dịch vụ backend cổng `3001`).
4. Cập nhật hồ sơ thí sinh và đồng bộ huy hiệu thông báo chưa đọc (`ct_student_profile_v1`, `ct_announcements_v1`).
5. Quản lý môn học (`mon-hoc.html`), nhóm học phần (`nhom-hoc-phan.html`) và phân công giảng dạy (`phan-cong.html`).
6. Quản lý người dùng (`nguoi-dung.html`), đồng bộ nhóm và nhập danh sách từ file.
7. Quản lý ngân hàng câu hỏi (`cau-hoi.html`): thêm, sửa, xóa, lọc theo môn/mức độ, nhập/xuất file JSON/CSV.
8. Tạo và cấu hình đề kiểm tra, khung giờ ca thi, thời lượng làm bài (`de-kiem-tra.html`).
9. Gửi và quản lý thông báo theo cá nhân, nhóm học phần hoặc toàn bộ sinh viên (`thong-bao.html`).
10. Ôn tập học phần, đối chiếu khung giờ ca thi và kiểm tra/cấp quyền camera trước khi vào phòng thi (`student.html`).
11. Phòng thi trắc nghiệm (`exam.html`) với đồng hồ đếm ngược, thanh điều hướng câu hỏi và lưu trạng thái làm bài.
12. Import danh sách sinh viên và người dùng vào hệ thống (hỗ trợ JSON/CSV, đồng bộ nhóm học phần).
13. Sinh viên tham gia nhóm học phần bằng mã mời (`ct_course_invite_code_v1`).
14. Xem và đối chiếu kết quả bài làm ngay sau khi nộp (`result.html`), kèm tổng hợp danh sách theo ca thi (`danh-sach-da-thi.html`).
15. Xuất báo cáo kết quả thi ra file CSV để mở và đối soát trên bảng tính (Excel).
16. Cấu hình đề kiểm tra và khung giờ ca thi (`de-kiem-tra.html`), kèm định hướng mở rộng hai chế độ tạo đề (thủ công chọn câu hỏi; tự động rút trích theo mức độ/chương kèm đảo câu hỏi và đảo đáp án).
17. Giám sát AI qua Webcam (mất mặt, quay mặt lệch `> 15s`, mặt thứ 2 `> 10s`, phát hiện thiết bị điện tử), theo dõi chuyển tab và ghi nhận số lần cảnh báo (`examWarnings`, `exit_count`).
18. Giới hạn thời gian bắt đầu, thời gian kết thúc và thời lượng làm bài của từng ca thi.
19. Khóa màn hình và tự động nộp bài khi chạm ngưỡng vi phạm (lần 3 hoặc phát hiện thiết bị điện tử) hoặc hết giờ.
20. Tự động lưu trạng thái đáp án đã chọn (`examAnswered`) và đồng bộ phiên làm bài để hạn chế mất dữ liệu khi tải lại trang.
21. Xem lại điểm số và thông tin phiên thi sau khi hoàn tất (hướng tới cấu hình bật/tắt chế độ xem lại bài làm theo từng đề).
22. Thống kê phổ điểm của thí sinh tham gia ca thi (Mean, Mode, Median).
23. Lọc trạng thái dự thi (đã nộp bài, chưa nộp bài, vắng thi) theo từng ca.
24. Sắp xếp và tra cứu danh sách thí sinh, mã đề, môn học và điểm số trên giao diện quản trị.

## Giao diện
 ### Cổng đăng nhập:
 <img width="1920" height="1080" alt="Ảnh chụp màn hình (386)" src="https://github.com/user-attachments/assets/5bad7e33-63e3-4401-b056-a1d01d5cc142" />
 
## Cổng giảng viên và các trang quản trị

### Trang Nhóm học phần
<img width="1920" height="1080" alt="Ảnh chụp màn hình (388)" src="https://github.com/user-attachments/assets/5bb75089-df5e-4279-8910-75f4364e5642" />

### Trang câu hỏi
<img width="1920" height="1080" alt="Ảnh chụp màn hình (389)" src="https://github.com/user-attachments/assets/766b2447-f47e-4449-b2b2-764d498610db" />

### Trang người dùng
<img width="1920" height="1080" alt="Ảnh chụp màn hình (390)" src="https://github.com/user-attachments/assets/bc3ae20f-902c-404b-9cfb-99ce88ebb2f0" />

### Trang môn học
<img width="1920" height="1080" alt="Ảnh chụp màn hình (391)" src="https://github.com/user-attachments/assets/7921e5d2-a05f-4e7d-a655-0d78929ac8c4" />

### Trang phân công
<img width="1920" height="1080" alt="Ảnh chụp màn hình (492)" src="https://github.com/user-attachments/assets/aff88ba2-bb4f-411e-a694-73c0da8e35e5" />


### Trang đề kiểm tra
<img width="1920" height="1080" alt="Ảnh chụp màn hình (393)" src="https://github.com/user-attachments/assets/ad75754c-3577-454e-8815-44e8f5a64dba" />

### Trang thông báo
<img width="1920" height="1080" alt="Ảnh chụp màn hình (394)" src="https://github.com/user-attachments/assets/7d1f5fcd-3d1e-4ad0-8373-36bb7eca2609" />

### Trang danh sách đã thi
<img width="1920" height="1080" alt="Ảnh chụp màn hình (395)" src="https://github.com/user-attachments/assets/e47b5dbd-3988-4ac6-ae03-46d5a9112214" />

## Cổng người dùng ( Thí sinh)

 ### Giao diện trước khi vào thi 
<img width="1920" height="1080" alt="Ảnh chụp màn hình (398)" src="https://github.com/user-attachments/assets/f4f41b5b-7e6b-4116-b402-8ad8a5ff4bff" />

### Giao diện làm bài thi
<img width="1920" height="1080" alt="Ảnh chụp màn hình (347)" src="https://github.com/user-attachments/assets/7133e3ff-6a28-4971-b5fa-e9508e57fd09" />

### Giao diện nộp bài thi
<img width="1920" height="1080" alt="Ảnh chụp màn hình (403)" src="https://github.com/user-attachments/assets/cc5968b2-69b2-4132-98da-40996b499709" />



## Kế hoạch phát triển tiếp theo (Repo Roadmap)
- **Kiến trúc dữ liệu:** Chuyển bộ dữ liệu lưu cục bộ bằng `localStorage` (JSON) sang CSDL quan hệ (SQL Server / MySQL) qua API có xác thực token.
- **Bảo mật & chống gian lận:** Đưa logic tính giờ, chấm điểm, xác thực OTP và nhật ký vi phạm (audit log) về phía máy chủ; triển khai HTTPS thay cho `file:///`.
- **Báo cáo & xuất tệp:** Chuẩn hóa UTF-8 BOM cho CSV, bổ sung xuất/in phiếu điểm cá nhân và toàn nhóm.
- **Giám sát AI:** Tối ưu mô hình nhận diện khuôn mặt/thiết bị chạy ổn định trên nhiều cấu hình trình duyệt và ghi nhận snapshot/timestamp phía server.
