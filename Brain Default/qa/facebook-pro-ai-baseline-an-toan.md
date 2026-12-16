# Baseline QA độc lập — Facebook Pro AI

## Phạm vi và bằng chứng E1 thu trực tiếp trong lượt
- `javis_read_file({"path":"D:\\AI AGENT\\Extension Chrome\\Facebook Pro AI\\manifest.json"})` → ERROR: đường dẫn ngoài bộ não, không đọc được. Chưa kiểm tra manifest, quyền, CSP, source, test runner hoặc thiết kế Pro AI. Engine openai-compat không có terminal; cần Claude Code để khảo sát trực tiếp thư mục đích.
- `fb_ext_status()` → `connected=true`, `paused=false`, `safe_mode=false`, `active_fb_url=https://www.facebook.com/`, `pending_commands=1`, `writes_last_hour=0`, `max_writes_per_hour=12`, `extension_folder=D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`. Đây là Bridge riêng, không chứng minh Pro AI hoạt động hay Safe Mode của Pro AI. Một lệnh đang chờ, chưa rõ nội dung; bộ đếm giờ gần nhất không chứng minh không có hành động ngoài khoảng đó.
- `fb_ext_inspect_controls({})` → `ok=true`, `channel_type_detected=feed_or_reels`, `page_name=Trang chủ`, `has_post_composer_trigger=true`, `has_open_post_dialog=false`, `has_inbox_input=false`, `has_comment_input=false`, `articles_on_screen=4`. Không xác định được tài khoản; trạng thái DOM chỉ tại thời điểm đọc.
- Hai lời gọi trên là quan sát độc lập, không click, không gửi, không cuộn; không chứng minh không có tiến trình nền đang hoạt động.

## Ranh giới và xung đột
Bridge và Pro AI nằm ở hai thư mục khác nhau nhưng có thể cùng can thiệp tab, storage, cổng, lệnh và nội dung Facebook; chưa đủ dữ liệu kết luận không xung đột. Trước khi sửa phải xác định extension ID, service worker/content scripts, quyền host, endpoint/cổng, tab và các việc Bridge đang chạy; làm việc với snapshot/nhánh riêng, không chạm file Bridge nếu chưa thống nhất. Chưa xác minh nội dung lệnh chờ, không can thiệp hàng đợi.

## Tiêu chí nghiệm thu & thu E1
E1 là đầu ra thô có thời điểm, môi trường/phiên bản, extension ID, lệnh và tham số có thể lặp lại, exit code/log hoặc ảnh/video thích hợp; loại thông tin nhạy cảm. Không thay bằng khẳng định miệng. Không coi trạng thái Bridge là bằng chứng Pro AI.
1. Manifest trước/sau: lưu bản gốc và SHA-256; so sánh permissions, optional_permissions, host_permissions, content scripts, CSP và externally_connectable. Mọi mở rộng quyền phải được giải trình, không tự coi là an toàn.
2. Safe Mode và anti-ban: xác định thiết kế thực tế trước; test trong môi trường giả lập/mocked trước, xác nhận chặn hành động ghi khi chế độ yêu cầu, giới hạn tốc độ, dừng/hủy, lỗi mạng và không tự retry vô hạn. Ghi đầu vào/đầu ra, đồng hồ, biến trạng thái; không bật/tắt bảo mật tùy tiện trên tài khoản thật.
3. Hành động công khai: test spy/mock kiểm số lần gọi publish/comment/send bằng 0 trong toàn bộ bài đọc; log/network/DOM trước sau trên phiên thật chỉ bổ trợ, không khẳng định tuyệt đối nếu không giám sát đầy đủ. Không đăng, bình luận hoặc gửi inbox trong bước này.
4. Reload/cuộn: chạy ca giới hạn thời gian, ghi số reload/navigation và vị trí scroll theo thời gian, ngưỡng dừng xác định trước theo thiết kế; không có chu kỳ reload vô hạn hoặc tự cuộn ngoài lệnh; test lỗi và hủy. Chưa có ngưỡng thiết kế nên chưa đặt số đạt giả tạo.
5. Chrome thực tế: xác định đúng extension ID, tài khoản và quyền trước; ghi trạng thái ban đầu/cuối, log, video hoặc trace đã che dữ liệu; bắt đầu bằng đọc và quan sát. Kiểm chứng tương tác thật chỉ khi được phép rõ ràng.
6. Chạy test tự động bằng lệnh thực tế lấy từ README/package scripts sau khi đọc được mã, lưu nguyên lệnh, output, exit code và phiên bản; không đoán lệnh. Kiểm lại tương tự sau sửa, so sánh baseline.

## Backup/rollback đề xuất — chưa thực hiện
Trước sửa kiểm tra git status/diff và ranh giới việc Bridge; chụp snapshot hoặc backup có thời điểm toàn bộ file sẽ sửa ngoài working tree, kèm hash và danh sách; không ghi đè thay đổi chưa cam kết của người khác. Sau sửa đối chiếu hash/diff. Rollback chỉ các file thuộc phạm vi của mình bằng bản backup hoặc commit được xác định, không reset toàn bộ repository; xác minh hash phục hồi và chạy lại test baseline. Chưa tạo backup vì chưa có quyền truy cập công cụ tới thư mục dự án.

## Kết luận
Baseline chỉ là trạng thái quan sát Bridge và kế hoạch test; chưa nghiệm thu Pro AI hay bản sửa Bridge. Cần Claude Code truy cập thư mục đích và xác minh phạm vi hoạt động Bridge trước khi sửa/test sâu.
