# DinoHUD Studio

Bản phát triển độc lập dựa trên [KaizerHUD Studio](https://github.com/tomzangsad/KaizerHUD-Studio), GPL-3.0. Mục tiêu: giao diện tiếng Việt, logo DinoHUD và bộ cài Windows được build trên GitHub Actions.

Mã nguồn tương ứng của bản chỉnh sửa sẽ được đóng gói cùng bản build. Giữ nguyên thông báo bản quyền của dự án gốc.

## Build Windows

1. Tải `DinoHUD-Cloud-Build-0.2.zip` lên thư mục gốc repo (không giải nén).
2. Commit vào `main` để kích hoạt workflow **DinoHUD Windows Build**. Nếu chưa chạy, mở Actions và chọn Run workflow.
3. Sau khi job thành công, tải artifact `DinoHUD-Studio-Windows` gồm bộ cài, portable EXE và SHA256. Artifact `DinoHUD-Studio-Source` chứa mã nguồn tương ứng theo GPL-3.0.

Workflow lấy mã nguồn gốc tại commit `30286d494418a969d38080b6e5a32edef1953cfe` và chạy kiểm thử trước khi biên dịch. Không cần Rust hay Visual Studio trên máy cá nhân. Bản build không dùng khóa ký của KaizerHUD và tắt endpoint cập nhật gốc. Chưa kiểm thử chạy trên Windows.
