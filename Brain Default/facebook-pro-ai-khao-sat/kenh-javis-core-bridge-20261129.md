# Kiểm tra kênh Javis Core và Bridge

Thời điểm kiểm tra: 2026-11-29 khoảng 06:52–06:54 UTC+07 (đồng hồ máy). Kiểm tra chỉ đọc; không đổi cấu hình, không tiếp tục/hủy việc, không điều khiển tab, không sửa mã.

## Kênh liên hệ
- `javis_connections`: một connector bên ngoài hiển thị là Graphify - Mã nguồn Javis, readonly, đang ổn; không thấy connector liên hệ Javis Core.
- Tìm tool theo nhu cầu liên hệ Core và gửi tin nhóm: `javis_core_name` chỉ có get/set/asked/reset tên, không gửi câu hỏi; `javis_team` quản lý nhóm và dispatch việc khi chủ giao, không có thao tác nhắn riêng Core. `javis_core_name(op=get)` trả tên mặc định Javis Core; đây không phải phản hồi câu hỏi.
- `javis_team(op=list_agents)` không liệt kê Javis Core như một trợ lý; `op=list` không có nhóm Javis Core. Có nhóm Đội Kỹ thuật Facebook Bridge, nhưng các tool phát hiện được không có lệnh nhắn riêng, còn dispatch tạo việc mới chứ không phải kênh hỏi trực tiếp Core. Không tạo việc mới hay giả nhận đã liên hệ.
- Kết luận có giới hạn: không tìm được kênh hỏi trực tiếp Javis Core qua các tool và nguồn đã kiểm tra trong phiên, không khẳng định toàn hệ thống không tồn tại kênh khác. Chưa có câu hỏi nào được gửi tới Core, chưa có xác nhận từ Core.

## Nguồn thay thế
- `javis_task(op=list)` lúc kiểm tra: t_3ac5bee43154 CHỜ TRẢ LỜI (4 article quan sát, không trích xuất bài, SCROLL_NO_DELTA); t_e2e1397799b5 và t_a65ef37fefd0 đều MÁY TỰ KIỂM CHƯA QUA, CHỜ CHỌN. Danh sách không cho người ghi, phạm vi ghi dự kiến, khóa file, hay bằng chứng worker đã dừng; không trả lời thay/chọn thay người dùng.
- `fb_ext_status`: connected=true, paused=false, safe_mode=false, pending_commands=0, writes_last_hour=0; tab hiển thị Facebook tại https://www.facebook.com/. Snapshot không xác định debugger attach, quyền độc chiếm tab hay trạng thái Pro AI và không chứng minh tương lai không xung đột.
- Liệt kê tiến trình Windows chỉ theo tên và đường dẫn executable thấy Python/Node/Chrome; không gắn được PID với ba việc hay file đang mở, không đủ chứng minh không có worker hoặc khóa.
- Đối chiếu bằng chứng lịch sử tại `facebook-pro-ai-khao-sat/doi-chieu-pham-vi-bridge.md`: hai extension ở thư mục khác nhau nhưng Pro AI có sử dụng chrome.debugger; chưa có bằng chứng xung đột thực tế hoặc độc quyền tài nguyên.

## Điểm chặn và đường tiếp tục
Chưa xác minh được người ghi, file có thể ghi khi tiếp tục ba việc, tiến trình tương ứng, hoặc sở hữu tab/debugger. Có thể chuẩn bị kiểm thử offline trên bản sao riêng và cô lập hoàn toàn khỏi Bridge/Chrome, nhưng đây chỉ là phương án; cần đầu mối ghi mã kiểm tra baseline, backup và ranh giới độc lập trước khi thực hiện. Không nên từ trạng thái chờ suy ra an toàn sửa file Bridge hay chạy live trên tab chung. Chưa thay đổi mã, backup hay thực hiện kiểm thử trong bước này.
