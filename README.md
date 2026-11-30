# DinoHUD Studio

Bản phát triển độc lập dựa trên [KaizerHUD Studio](https://github.com/tomzangsad/KaizerHUD-Studio), GPL-3.0. Mục tiêu: giao diện tiếng Việt, logo DinoHUD và bộ cài Windows được build trên GitHub Actions.

Mã nguồn tương ứng của bản chỉnh sửa sẽ được đóng gói cùng bản build. Giữ nguyên thông báo bản quyền của dự án gốc.

## Build Windows

1. Tải `DinoHUD-Cloud-Build-0.2.zip` lên thư mục gốc repo (không giải nén).
2. Commit vào `main` để kích hoạt workflow **DinoHUD Windows Build**. Nếu chưa chạy, mở Actions và chọn Run workflow.
3. Sau khi job thành công, tải artifact `DinoHUD-Studio-Windows` gồm bộ cài, portable EXE và SHA256. Artifact `DinoHUD-Studio-Source` chứa mã nguồn tương ứng theo GPL-3.0.

Workflow lấy mã nguồn gốc tại commit `30286d494418a969d38080b6e5a32edef1953cfe` và chạy kiểm thử trước khi biên dịch. Không cần Rust hay Visual Studio trên máy cá nhân. Bản build không dùng khóa ký của KaizerHUD và tắt endpoint cập nhật gốc. Chưa kiểm thử chạy trên Windows.

## DinoHUD 0.3 — Professional UI

- Editor chrome in jade/graphite, larger text and labeled HUD/GUI tools.
- Vietnamese status, properties, frequent GUI labels and local AI connection dialog.
- Home panel with shortcuts to new/open project, templates, local MCP.
- Dark/light theme preference saved locally; canvas assets and export model remain unchanged.
- Existing storage identifier and plugin compatibility retained; Windows package version 1.1.1 (DinoHUD release 0.3) to upgrade from the earlier build.
- Original KaizerHUD updater endpoint remains disabled. Remote ChatGPT MCP is not included yet.

Version 0.3 additions are stored in dinohud-v03 and applied on top of the verified 0.2 archive. Windows build runs syntax checks and Rust tests before exporting binaries. UI smoke testing in Windows remains required.
