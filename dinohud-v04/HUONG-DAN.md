# DinoHUD Studio 0.4 — Creative Update

## Pixel Studio
Trong HUD hoặc GUI, nhấn Pixel Studio ở thanh công cụ bên trái. Chọn kích thước 16/32/64 px, màu, bút, tẩy, đổ màu hoặc lấy màu. Ctrl+Z/Y hoàn tác/làm lại trong Studio. Thêm, nhân bản hoặc xóa khung; tối đa 16 khung. Phát thử với 1–20 FPS. Xuất PNG của khung đang chọn hoặc chèn toàn bộ ảnh/ảnh động vào dự án. Lưu dự án bằng chức năng Lưu của editor. Bản nháp trong Pixel Studio chỉ tồn tại trong phiên hiện tại. Khả năng animation trong game phụ thuộc exporter và plugin gốc.

## MCP cục bộ (tùy chọn)
Giữ nguyên MCP stdio gốc trong ứng dụng. Adapter HTTP mới là công cụ riêng, không tự chạy, không mở cổng Internet.

1. Cài Node.js 18+ nếu chưa có.
2. Giải nén DinoHUD-Studio-0.4-MCP, mở ứng dụng DinoHUD trước.
3. Mở PowerShell trong thư mục giải nén, chạy `node dinohud-v04/http-mcp.mjs`.
4. Client MCP tương thích HTTP dùng URL `http://127.0.0.1:18765/mcp` và header Authorization Bearer với token riêng được in trong terminal. Không chia sẻ token.
5. Mặc định chỉ đọc trạng thái/xem trước. Muốn AI căn chỉnh các thành phần đang chọn, tự chạy với `--write`. Dừng bằng Ctrl+C.

Không công khai cổng này, không dùng tunnel trực tiếp. Adapter chưa hỗ trợ OAuth hoặc kết nối ChatGPT Web từ Internet. Không cho phép đọc file tùy ý, publish lên server hay thực thi lệnh. Kiểm thử HTTP sử dụng mô phỏng RPC, chưa xác minh kết nối với app Windows thật.

## Bản quyền
Dựa trên KaizerHUD Studio (GPL-3.0). Giữ nguyên giấy phép và thông báo bản quyền nguồn gốc. Các thay đổi DinoHUD 0.4 cũng theo GPL-3.0.
