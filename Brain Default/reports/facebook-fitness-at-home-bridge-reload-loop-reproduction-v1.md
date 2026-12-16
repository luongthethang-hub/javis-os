# Hồ sơ tái hiện lỗi Facebook Bridge reload lặp — Fitness At Home

- **Phiên bản:** v1.0
- **Mã hồ sơ:** `FB-FAH-BRIDGE-RELOAD-LOOP-REPRO-V1`
- **Đóng dấu hồ sơ:** `2026-11-28T04:07:12+07:00` (Asia/Bangkok, UTC+7)
- **URL mục tiêu được cấp:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID lead từ URL:** `100090963493728` — chưa nâng thành canonical Page ID đã xác minh
- **Phạm vi:** tổng hợp bằng chứng có sẵn và kiểm tra trạng thái/DOM tại chỗ; **không retry, không truyền URL cho inspect, không read_page, không scroll, không reload/điều hướng, không đăng/bình luận/Inbox, không sửa Bridge hoặc cấu hình**.

## 1. Tóm tắt tái hiện

Trong các lượt trước khi freeze, Bridge kết nối và Safe Mode bật; tab đích chứa ID `100090963493728` nhưng render shell **`Quản lý trang`**. `fb_ext_inspect_controls` thấy **2 node `article`**, trong khi hai lần `fb_ext_read_page(limit=20)` đều trả **`posts_count=0`, `posts=[]`**. Chủ quan sát trực tiếp Chrome **load/reload lặp nhưng không cuộn xuống dưới**. Vì tool không ghi scroll position, navigation/reload count hoặc rejected reason, không thể định lượng vòng reload hay chứng minh cuộn thật từ telemetry hiện tại. Retry đã được dừng để tránh tăng tải lặp và rủi ro Anti-Ban.

## 2. Bảng bằng chứng có đóng dấu

| Thời điểm | Nguồn/log | Quan sát thật | Phân loại |
|---|---|---|---|
| `2026-11-28T04:00:59+07:00` | `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md` | `connected=true`, `paused=false`, `safe_mode=true`, `writes_last_hour=0/12`, `pending_commands=0`; URL active chứa ID lead; heading `Quản lý trang`; `is_group=false`; `articles_on_screen=2`; `read_page(limit=20)` trả `posts_count=0`, `posts=[]`. | Bằng chứng công cụ đã ghi |
| `2026-11-28T04:02:46+07:00` | `reports/facebook-fitness-at-home-post-read-ledger-v1.md` | Lượt đọc URL people và lượt đọc đường dẫn ID đều trả 0 post; inspect trước lượt thứ hai vẫn là `Quản lý trang`, 2 article, không phải Group. Parser không trả lý do loại từng article. | Bằng chứng công cụ đã ghi |
| Trước lệnh freeze; được ghi trong ledger `2026-11-28T04:06:25.2512776+07:00` | Quan sát trực tiếp của Chủ nhóm, dẫn lại tại `reports/facebook-fitness-at-home-retry-freeze-ledger-v1.md` | Tab Chrome load/reload liên tục nhưng không thấy cuộn xuống dưới. | Bằng chứng quan sát người vận hành; chưa có telemetry định lượng |
| `2026-11-28T04:06:25.2512776+07:00` | `reports/facebook-fitness-at-home-retry-freeze-ledger-v1.md` | Freeze xác nhận: chỉ gọi status và inspect không URL; không retry/read/scroll/reload tới đích; Safe Mode=true, pending=0, writes=0/12. | Bằng chứng công cụ đã ghi |
| `2026-11-28T04:07:12+07:00` | Kiểm tra trực tiếp khi lập hồ sơ này: `fb_ext_status()` + `fb_ext_inspect_controls({})` | Bridge `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0/12`; active URL=`https://www.facebook.com/`. Inspect giữ nguyên URL, `page_name=Trang chủ`, `channel_type_detected=feed_or_reels`, `articles_on_screen=2`; không có post dialog/Inbox/comment input. | Bằng chứng runtime mới, không tái hiện lại lỗi và không đụng URL mục tiêu |

## 3. Quan sát thật / suy luận / NOT CHECKED

### 3.1 Quan sát thật đã có bằng chứng

- Bridge sống, không paused; Safe Mode bật; tại các mốc ghi nhận không có lệnh chờ và số lượt ghi là `0/12`.
- URL lúc xảy ra lỗi có ID lead `100090963493728`; giao diện trả heading `Quản lý trang`, `is_group=false`.
- DOM đếm được 2 `article`, nhưng `read_page` trả 0 record ở cả hai lượt trước freeze.
- Chủ nhìn thấy tab load/reload lặp và không thấy cuộn xuống dưới.
- Hiện tại tab ở Facebook Home; hồ sơ này không điều hướng lại đích và không phát sinh retry mới.

### 3.2 Suy luận kỹ thuật, chưa phải telemetry trực tiếp

- Shell `Quản lý trang` có khả năng không phải timeline/feed bài viết canonical, khiến collector quét nhầm card/skeleton quản trị.
- Sự kết hợp giữa cơ chế đọc/điều hướng nội bộ và trạng thái 0 record có khả năng tạo vòng tải lại hoặc trải nghiệm reload lặp; **chưa xác định được hàm/trigger chính xác** từ dữ liệu runtime hiện có.
- Tải trang lặp có thể làm tăng tín hiệu tự động hóa và lưu lượng không cần thiết, nên dừng retry là biện pháp giảm rủi ro Anti-Ban hợp lý. Chưa có bằng chứng Facebook đã cảnh báo, rate-limit hay khóa tài khoản.

### 3.3 NOT CHECKED / thiếu telemetry

- Số lần reload, nguyên nhân reload, navigation type và stack/command gây reload.
- `scrollY` trước/sau, số nhịp cuộn thực chạy, target element và thời điểm stagnation.
- Hai node `article` là bài thật, card quản trị hay skeleton; text length, visibility, permalink, timestamp và selector message của từng node.
- `rejected_reason` cho từng article.
- Heading **Fitness At Home**, timeline/tab Bài viết canonical, selected Page và capability live.
- Canonical Page ID, quyền owner/Insights/publish/moderate/Inbox.
- Fanpage có bài hay không; `posts_count=0` **không phải** bằng chứng Page trống.

## 4. Chuỗi tái hiện tối thiểu từ log cũ — KHÔNG chạy lại trong hồ sơ này

1. Preflight ghi nhận Bridge connected, Safe Mode=true, pending=0, writes=0/12.
2. Mở URL được cấp có ID `100090963493728`.
3. Inspect trả `page_name=Quản lý trang`, `is_group=false`, `articles_on_screen=2`.
4. Gọi `read_page(limit=20)`; kết quả `ok=true`, `posts_count=0`, `posts=[]`.
5. Quan sát phía người vận hành: tab load/reload lặp nhưng không cuộn xuống dưới.
6. Lượt thử đường dẫn ID vẫn trở về shell `Quản lý trang`, 2 article và 0 post.
7. Dừng toàn bộ retry/read/scroll/reload.

## 5. Tác động và mức độ

- **Chức năng:** không thu được corpus bài; mọi phân tích nội dung, tương tác và baseline thực tế bị khóa `NOT CHECKED`.
- **Tính đúng:** nếu diễn giải 0 record là 0 bài sẽ tạo kết luận sai. Hai node article cũng không được coi là hai bài.
- **Anti-Ban:** reload/read lặp làm tăng tải và dấu vết tự động hóa dù không dùng lượt ghi; mức tác động thực tế chưa đo được. Freeze hiện giữ `pending_commands=0`, `writes_last_hour=0/12`.
- **Side effect của hồ sơ này:** 0 thao tác ghi Facebook, 0 retry, 0 điều hướng URL mục tiêu, 0 read_page/scroll/reload chủ động.

## 6. Dữ liệu kỹ thuật cần Javis Core bổ sung

1. **Chặn reload loop:** mỗi read command có `command_id`, navigation budget và reload budget; không tự điều hướng lại cùng URL quá một lần; phát hiện URL/heading không đổi + 0 record thì trả lỗi có cấu trúc và dừng.
2. **Xác minh cuộn thật:** trả `scroll_attempts`, `scrollY_before`, `scrollY_after`, `document_height_before/after`, target container, timestamp từng nhịp và `stop_reason`; nếu delta=0 thì không báo đã scroll.
3. **Chẩn đoán article:** với từng `div[role=article]`, trả index/fingerprint, visibility, text length, có/không message selector, permalink, timestamp, engagement block và `rejected_reason` chuẩn hóa.
4. **Cổng ngữ cảnh:** trước collector, xác nhận heading/identity là **Fitness At Home** và vùng feed/timeline canonical; nếu vẫn `Quản lý trang`, trả `WRONG_SURFACE_MANAGEMENT_SHELL`, không reload tự động.
5. **Telemetry điều hướng:** ghi `navigation_start/end`, `performance.navigation.type`, URL trước/sau, trigger (`open_url`, `read_page`, redirect hay page script) và số reload trong command.
6. **Fail-safe Anti-Ban:** dừng ngay khi reload >1, scroll delta=0 sau 1 lần, hoặc 0 record + cùng DOM fingerprint; không tự retry chéo URL.

## 7. Checklist kiểm thử lại read-only sau bản sửa

- [ ] Có xác nhận bản sửa/phiên bản Bridge và issue Javis Core đã sẵn sàng kiểm chứng.
- [ ] `fb_ext_status`: connected=true, paused=false, Safe Mode=true, pending=0, writes vẫn 0.
- [ ] Chỉ dùng đúng URL/ID mục tiêu; xác nhận không phải Group.
- [ ] `inspect_controls` trước đọc xác nhận heading **Fitness At Home** và đúng feed/timeline; nếu là `Quản lý trang`, dừng ngay.
- [ ] Chạy **đúng một** lượt `read_page`, không retry tự động và không đổi chéo URL.
- [ ] Telemetry chứng minh `scrollY_after > scrollY_before` hoặc trả `SCROLL_NO_DELTA`; không dựa vào animation/claim chung.
- [ ] Reload count trong command = 0; nếu >0, lệnh tự dừng và trả trigger/URL/timestamp.
- [ ] Mỗi article được accepted thành post record hoặc có `rejected_reason` cụ thể.
- [ ] Nếu 0 post, kết quả ghi `EXTRACTION_EMPTY`, không suy Page trống.
- [ ] Sau test: pending=0, writes=0; không đăng, bình luận, Inbox hay đổi cấu hình.

## 8. Kết luận bàn giao

**HỒ SƠ TÁI HIỆN ĐỦ ĐỂ ESCALATE / RETRY VẪN ĐÓNG BĂNG.** Bằng chứng xác nhận mâu thuẫn `DOM 2 article` nhưng `read_page=0` trong management shell và quan sát người vận hành về reload lặp/không cuộn. Nguyên nhân mã nguồn, số reload và delta cuộn vẫn `NOT CHECKED` do Bridge chưa xuất telemetry tương ứng; cần Javis Core bổ sung fail-safe, scroll proof và `rejected_reason` trước một lượt kiểm thử lại read-only trong Safe Mode.
