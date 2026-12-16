# Fitness At Home — Post Read Ledger v1

- Timestamp: 2026-11-28T04:02:46+07:00
- Target supplied: https://www.facebook.com/people/Fitness-At-Home/100090963493728/
- ID lead: `100090963493728` (chưa nâng thành Page ID canonical)
- Phạm vi: chỉ đọc; tối đa 20 bài; không đăng/bình luận/Inbox/đổi cấu hình
- Kết quả: **0 bài trích xuất được / NOT CHECKED về nội dung**

## Preflight

| Kiểm tra | Bằng chứng | Kết quả |
|---|---|---|
| Bridge | `fb_ext_status` | connected=true, paused=false |
| Safe Mode / Anti-Ban | `fb_ext_status` | safe_mode=true; writes_last_hour=0/12; pending_commands=0 |
| URL đang mở | `fb_ext_status` | đúng URL people/Fitness-At-Home/100090963493728 (có query javis_reload) |
| Ngữ cảnh DOM | `fb_ext_inspect_controls` | page_name=`Quản lý trang`; channel=`page_or_profile`; is_group=false; articles_on_screen=2; không có textbox/comment/inbox |

## Nhật ký đọc/cuộn

1. Gọi `fb_ext_read_page(limit=20)` tại URL people đã cấp. Đây là luồng đọc có cơ chế humanReadScroll tích hợp, tuân Safe Mode/Anti-Ban. Kết quả: `ok=true`, `page_name=Quản lý trang`, `posts_count=0`, `posts=[]`.
2. Thử đường dẫn ID tối thiểu `https://www.facebook.com/100090963493728` (chỉ chuyển URL để đọc). Facebook resolve thành `https://www.facebook.com/profile.php?id=100090963493728#`.
3. Preflight lại bằng `fb_ext_inspect_controls`: `page_name=Quản lý trang`, `channel=profile_or_page`, `articles_on_screen=2`, `is_group=false`.
4. Gọi lại `fb_ext_read_page(limit=20)` trên đường dẫn ID. Kết quả: `ok=true`, `posts_count=0`, `posts=[]`.

## Ledger từng bài

Không có hàng dữ liệu. Permalink/ID, thời gian, nội dung, định dạng và tương tác đều **NOT CHECKED**; không suy số ẩn và không diễn giải `posts_count=0` là Page trống.

## Chẩn đoán điểm chặn

- Bridge hoạt động, URL đích đúng ID lead và DOM có 2 phần tử `article`.
- Tuy nhiên tab vẫn ở management shell có heading `Quản lý trang`, không xác nhận được heading `Fitness At Home` hay vùng feed/Bài viết canonical.
- Parser `fb_ext_read_page` loại cả hai `article`; tool hiện không trả reason code theo từng node, nên chưa xác định được điều kiện cụ thể bị thiếu (permalink/timestamp/body hay post container hợp lệ).
- humanReadScroll dừng mà không tạo record vì số bài hợp lệ vẫn bằng 0; đây là lỗi chọn ngữ cảnh/khả năng quan sát của parser, **không phải bằng chứng kênh không có bài**.

## Bước sửa tối thiểu

1. Trong Bridge, điều hướng read-only tới timeline/Bài viết canonical của Page và chỉ tiếp tục khi heading hiển thị `Fitness At Home` thay cho `Quản lý trang`; không chọn tab ngầm.
2. Nếu DOM vẫn có article nhưng kết quả 0, bổ sung chẩn đoán read-only cho `fb_ext_read_page`: với mỗi `article`, trả `rejected_reason` và sự hiện diện của permalink, timestamp, message body, engagement block.
3. Sau sửa, chạy lại `fb_ext_inspect_controls` rồi đúng một lượt `fb_ext_read_page(limit=20)` với humanReadScroll; giữ Safe Mode và hạn mức Anti-Ban.

## Khóa phân tích

Không đủ dữ liệu bài để phân tích chủ đề, định dạng, giọng điệu, tương tác, điểm mạnh/yếu hoặc đề xuất dựa trên hiệu suất thực tế. Mọi phân tích thực tế phải giữ **NOT CHECKED** cho đến khi parser trả ít nhất một post record có bằng chứng.