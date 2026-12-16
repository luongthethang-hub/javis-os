# Kiểm tra trực tiếp phạm vi Bridge và Pro AI

Thời điểm 2026-11-29 khoảng 06:58–07:00 UTC+07, đồng hồ máy. Chỉ đọc file, trạng thái tool và danh sách tiến trình; không sửa mã, không điều khiển Facebook, không thay đổi task, tab hoặc debugger.

## Thư mục gốc
`D:\AI AGENT\Extension Chrome\Facebook Pro AI` tồn tại, gồm đúng năm file ở gốc; output `Get-ChildItem -File -Recurse` và `Get-FileHash -Algorithm SHA256`:

- background.js (11.291 byte): `1A29E4F6EE985FD2938E500E092C1847BF7668E11D38DC239D1FD223E00D5AAE`
- content.js (48.179 byte): `AE08E525CCBA06361BDE1EF2CFE0487CEA0FC1E7FBF7B9CD1B0A7B7F94D422E0`
- icon.png (27.639 byte): `BC343DE92A881CD503870D352AE9C607C3A123789E3B24CB9F6BC47BB0A31B9B`
- Info + change log.txt (10.825 byte): `6CFE2DDAAC95EDA9CC6029BE0598040F94C6A95C4F30333280F96A01EF8726E2`
- manifest.json (701 byte): `652599C723267B7CF5AC18B0383978B08EB663B18DDCEB8911DDB5F4A2EA4970`

Hash là snapshot đọc, không phải backup hay bằng chứng không có thay đổi sau đó. Bản gốc có icon; xem báo cáo khảo sát trước để phân biệt bản sao thiếu icon.

## Ba việc Bridge — `javis_task(op=list)`
- `t_3ac5bee43154`: kẹt, CHỜ TRẢ LỜI; thông báo quan sát bốn article, không trích xuất bài, cuộn `SCROLL_NO_DELTA`.
- `t_e2e1397799b5`: kẹt, MÁY TỰ KIỂM CHƯA QUA, CHỜ CHỌN; thông báo chưa xác định nguyên nhân DOM, chưa sửa/test hồi quy.
- `t_a65ef37fefd0`: kẹt, MÁY TỰ KIỂM CHƯA QUA, CHỜ CHỌN; thông báo chưa thu thập DOM thực hoặc kiểm thử sau sửa.

Tool list không trả danh tính người ghi, danh sách file dự định ghi, PID hay khóa. Không thể suy từ trạng thái chờ rằng không có worker hay người khác ghi. Bằng chứng lịch sử `facebook-pro-ai-khao-sat/doi-chieu-pham-vi-bridge.md` trỏ `reports/facebook-bridge-t_a65ef37fefd0.md:37–44`: từng sao chép Bridge content.js, background.js và tests vào `reports/facebook-bridge-t_a65ef37fefd0-copy/`; đó không xác nhận phạm vi ghi khi tiếp tục. Snapshot liệt kê `Win32_Process` theo command line có nhiều tiến trình không liên quan; không thể gắn đáng tin cậy với ba task hay xác định handle file.

## Tab và debugger
`manifest.json:6,13,21–22` cấp debugger, nạp background và content trên facebook.com. `background.js:19,56–58,72` có detach, getTargets, attach và sendCommand. Bridge theo `fb_ext_status` dùng thư mục khác `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`, connected=true, paused=false, safe_mode=false, pending_commands=0, writes_last_hour=0 và tab Facebook đang mở. Đây là snapshot Bridge, không xác nhận Pro AI đã nạp, chủ sở hữu debugger, quyền độc chiếm hay sự cạnh tranh thực tế. Cùng tab là nguy cơ cần loại trừ, không phải xung đột đã chứng minh. Không dùng status này làm giấy phép chạy live.

## Kênh Core
`javis_connections` chỉ có Graphify mã nguồn readonly; `javis_team(op=list)` không liệt kê nhóm Core. `reports/core-routing-audit-t_060bb0cd2bf4.md:5–25` là kiểm tra đã hoàn thành của việc `t_060bb0cd2bf4`: không chứng minh được tuyến hai chiều trưởng nhóm–Core; probe source cho thấy đường team dispatch được khảo sát chặn nguồn team, nhưng không khẳng định toàn hệ thống không có kênh khác hay runtime giống source. Việc `t_7bffc9b2c74e` đang chạy có tiêu đề báo Telegram kết quả kiểm tra kênh; không chứng minh Core nhận hay phản hồi. Trong lượt này không gửi liên hệ, chưa có phản hồi Core.

## Kết luận và giới hạn
Đã xác thực đọc thư mục gốc, snapshot hash, trạng thái ba task và mã liên quan debugger. Chưa xác minh người ghi/phạm vi ghi khi task được tiếp tục hay độc quyền tab/debugger; không áp dụng vào bản gốc/live chỉ vì task đang chờ. Hướng khả thi cần nhóm xác minh riêng: workspace và backup tách biệt, xác nhận baseline/hash, môi trường kiểm thử chặn mạng cấp hệ điều hành, DOM/CDP giả lập không dùng Chrome/tab thật, cùng một đầu mối ghi; việc này chưa được bước kiểm tra này thực hiện hoặc chứng minh. Cách ly mạng và tạo backup do phần kiểm tra khác phụ trách; không kết luận thay.
