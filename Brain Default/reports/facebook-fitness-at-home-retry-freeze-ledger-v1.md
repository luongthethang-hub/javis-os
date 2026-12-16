# Fitness At Home — Retry/Read/Scroll Freeze Ledger

- **Phiên bản:** v1.0
- **Mã hồ sơ:** `FB-FAH-RETRY-FREEZE-V1`
- **Thời điểm xác nhận đóng băng:** `2026-11-28T04:06:25.2512776+07:00`
- **URL được cấp:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID lead:** `100090963493728` — chưa nâng thành canonical Page ID đã xác minh
- **Phạm vi khóa:** dừng toàn bộ retry, `read_page`, read-scroll và reload/điều hướng tới Fitness At Home; không đăng, bình luận, Inbox, đổi cấu hình hoặc sửa Bridge.

## 1. Trạng thái đóng băng trực tiếp

| Bằng chứng | Quan sát | Kết luận |
|---|---|---|
| `fb_ext_status()` tại thời điểm đóng băng | `connected=true`; `paused=false`; `safe_mode=true`; `pending_commands=0`; `writes_last_hour=0`; `max_writes_per_hour=12`; active URL=`https://www.facebook.com/` | Bridge sống; Safe Mode bật; không có lệnh chờ; **0/12 lượt ghi** trong giờ |
| `fb_ext_inspect_controls({})` không truyền URL, không điều hướng | URL vẫn `https://www.facebook.com/`; `page_name=Trang chủ`; `channel_type_detected=feed_or_reels`; `articles_on_screen=2`; không có composer dialog, Inbox input hay comment input | Chỉ soi DOM tại tab hiện hữu; **không tải lại/mở URL mục tiêu**, không bấm control |
| Nhật ký công cụ của bước này | Chỉ gọi `status` và `inspect_controls` không URL; không gọi `read_page`, `open_url`, scroll, draft, comment, Inbox hay công cụ cấu hình | Freeze có hiệu lực trong toàn bộ bước lập ledger |

## 2. Căn cứ trước khi đóng băng

Nguồn log gốc: `reports/facebook-fitness-at-home-post-read-ledger-v1.md` (timestamp `2026-11-28T04:02:46+07:00`) và `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md` (timestamp `2026-11-28T04:00:59+07:00`).

- Lúc tái hiện, tab ở URL chứa ID lead `100090963493728`, Safe Mode bật và số lượt ghi là `0/12`.
- DOM báo `page_name=Quản lý trang`, `is_group=false`, `articles_on_screen=2`.
- Hai lượt `fb_ext_read_page(limit=20)` trước freeze đều trả `posts_count=0`, `posts=[]`; parser không trả lý do loại từng article.
- Cơ chế đọc tích hợp có thể kích hoạt reload/scroll nội bộ, nhưng quan sát của chủ cho thấy tab reload lặp và không cuộn thật. Vì rủi ro vòng lặp và tải trang lặp ảnh hưởng Anti-Ban, mọi retry/read/scroll đã bị dừng.
- `posts_count=0` là lỗi/ngữ cảnh trích xuất, **không phải** bằng chứng Fanpage trống.

## 3. Kiểm soát Anti-Ban và side effect

- Safe Mode: **PASS** (`true`).
- Pending command: **PASS** (`0`).
- Lượt ghi trong giờ: **PASS** (`0/12`).
- Thao tác ghi Facebook trong bước này: **0**.
- Reload/điều hướng tới URL mục tiêu trong bước này: **0**.
- Read/scroll/retry trên Fitness At Home trong bước này: **0**.
- Đăng, bình luận, gửi Inbox, đổi tư cách, sửa Bridge/cấu hình: **0**.

## 4. Điều kiện gỡ đóng băng

Không chạy lại trên kênh cho tới khi hồ sơ issue Javis Core có bản sửa và checklist kiểm thử read-only được duyệt. Lần kiểm thử sau sửa phải giữ Safe Mode, xác nhận đúng URL/heading **Fitness At Home**, chứng minh scroll position thay đổi mà không reload loop, ghi số vòng cuộn thực tế, và trả `rejected_reason` cho từng article bị loại. Chỉ một lượt đọc kiểm chứng; nếu lỗi tái diễn thì dừng ngay.

## 5. Trạng thái

**FREEZE CONFIRMED / READ-ONLY / NO FACEBOOK SIDE EFFECT.** Ledger này chỉ xác nhận đóng băng và bằng chứng runtime; không xác minh canonical Page ID, quyền owner/Insights/publish/moderate/Inbox hay nội dung bài.