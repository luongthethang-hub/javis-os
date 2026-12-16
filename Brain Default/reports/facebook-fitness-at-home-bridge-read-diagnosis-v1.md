# Chẩn đoán luồng đọc Facebook Chrome Bridge — Fitness At Home v1

- **Timestamp:** 2026-11-28 04:00:59 UTC+7
- **Phạm vi:** chỉ đọc; không đăng, bình luận, Inbox, chuyển tư cách hay đổi cấu hình.
- **URL đích:** https://www.facebook.com/people/Fitness-At-Home/100090963493728/
- **ID lead trên URL:** `100090963493728`
- **Business asset_id trong sổ kênh:** `118197257880664` (dữ liệu sổ, chưa tái xác minh bằng capability/API trong lượt này)

## Kết luận ngắn

Bridge đang sống, Safe Mode bật và tab active đúng URL đích. Tuy nhiên tab đang hiển thị **management shell** với heading `Quản lý trang`, không có bằng chứng live rằng vùng feed/tab Bài viết của Fitness At Home đang được render. Hai node `div[role="article"]` chỉ là số node DOM; bộ đọc không lấy được node nào có nội dung hợp lệ nên trả `posts_count=0`. Đây là **lỗi/ngữ cảnh trích xuất**, không phải bằng chứng Fanpage không có bài.

## Bằng chứng runtime

### 1. Preflight
`fb_ext_status`:
- `connected=true`, `paused=false`, `safe_mode=true`
- active URL: `https://www.facebook.com/people/Fitness-At-Home/100090963493728/?javis_reload=1764301500`
- `writes_last_hour=0/12`, `pending_commands=0`

**Đánh giá:** PASS cho kết nối, Safe Mode, URL active và không phát sinh ghi.

### 2. Soi controls trước đọc
`fb_ext_inspect_controls(url=URL đích)`:
- `channel_type_detected=page_or_profile`
- `page_name=Quản lý trang`
- `is_group=false`, `is_business_suite=false`, `is_pages_directory=false`
- `acting_as_personal_warning=false`
- `has_post_composer_trigger=true`
- `has_open_post_dialog=false`, `has_inbox_input=false`, `has_comment_input=false`, `visible_textboxes=0`
- `articles_on_screen=2`

Soi lại sau lượt đọc cho cùng kết quả. **Không có bằng chứng live về tên Page được chọn hoặc tab/vùng feed Bài viết.** Không thấy cảnh báo chuyển tư cách Trang không đồng nghĩa đã xác minh selected Page/capability.

### 3. Đọc có tự cuộn tích hợp
`fb_ext_read_page(url=URL đích, limit=20)`:
- `ok=true`, URL giữ đúng ID lead
- `page_name=Quản lý trang`
- `posts_count=0`, `posts=[]`, `trending_authors=[]`

Đối chiếu mã extension chỉ đọc tại `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge\content.js`:
- `readPage()` mặc định `autoScroll=true` và với limit 20 tính `maxScrolls=16`.
- Mỗi vòng gọi `collectVisiblePosts()`, rồi `humanPacedReadScroll()` nếu chưa đủ bài.
- Khi số bài không tăng, vòng lặp dừng sau `stagnantRounds >= 4`; vì số bài luôn 0, lượt này có thể dừng sớm sau khoảng 4 nhịp cuộn thay vì dùng đủ 16 nhịp.
- Collector quét `div[role="article"]`, chọn message hoặc `div[dir="auto"]`, fallback `art.innerText`, rồi bỏ node nếu text rỗng hoặc dưới 8 ký tự.

**Bằng chứng kỹ thuật trực tiếp:** có 2 node role=article nhưng không node nào vượt điều kiện nội dung của collector. Vì thế `0 bài` là kết quả parser, không phải số bài thật trên kênh.

### 4. Ngữ cảnh kênh/selected Page
`fb_ext_discover_pages(auto_open_directory=false)` không đổi trang và cho thấy:
- Active tab đúng URL Fitness At Home.
- `discovered_on_screen` không phải Pages Directory/Business Suite, title chỉ là `Facebook`.
- 7 mục phát hiện chủ yếu là công cụ quản trị (`Công cụ lập kế hoạch`, `Kiếm tiền`, `Meta Business Suite...`), không phải danh sách bài.
- Có link `Thử ngay -> https://www.facebook.com/100090963493728`.
- Sổ kênh có record `Fitness At Home`, `channel_type=owner_page`, `role=owner`, URL đích và `asset_id=118197257880664`.

**Phân loại bằng chứng:** record sổ kênh là dữ liệu đã lưu, không thay cho xác minh live selected Page/quyền. Runtime chỉ chứng minh tab đúng URL và giao diện quản trị; selected Page/capability vẫn **NOT CHECKED**.

## Ma trận giả thuyết — phép kiểm — kết quả

| # | Giả thuyết kỹ thuật | Phép kiểm | Bằng chứng/kết quả | Trạng thái |
|---|---|---|---|---|
| H1 | Đọc nhầm Group | Kiểm URL và `is_group` | URL `/people/.../100090963493728`; `is_group=false` | Bác bỏ |
| H2 | Bridge ngắt/paused hoặc Safe Mode sai | `fb_ext_status` | connected, không paused, Safe Mode=true | Bác bỏ |
| H3 | Tab active sai kênh | Status + discover tabs | Active tab đúng URL/ID lead | Bác bỏ ở mức URL |
| H4 | Đang ở management shell thay vì feed bài viết | Inspect heading, controls, discover on-screen | `page_name=Quản lý trang`; các link quản trị; không có tín hiệu tab Bài viết/feed | **Ủng hộ mạnh** |
| H5 | Hai `article` là bài đăng thật | So sánh `articles_on_screen=2` với collector/read result | 2 node nhưng collector thu 0; node không có text hợp lệ theo selector/innerText | **Không được chứng minh; có khả năng là card/skeleton quản trị** |
| H6 | Auto-scroll chưa chạy | Đối chiếu implementation `readPage()` | auto-scroll mặc định bật; gọi human-paced scroll khi 0 bài | Bác bỏ; cơ chế đã được gọi |
| H7 | Auto-scroll dừng sớm do stagnation | Đối chiếu vòng lặp | 0 bài liên tục kích hoạt dừng sau 4 vòng trì trệ | **Ủng hộ mạnh** |
| H8 | Selected Page/tư cách đang đúng | Inspect warning + live page identity | Không có personal warning, nhưng heading không phải Fitness At Home và không có capability proof | **NOT CHECKED** |
| H9 | Page thật sự có 0 bài | Parser result | `posts_count=0` chỉ là output trích xuất trong shell hiện tại | **Không đủ bằng chứng / không được suy diễn** |
| H10 | Selector collector không tương thích DOM hiện tại | So mã collector với runtime | Node role=article tồn tại nhưng text selector/fallback không đạt; không có permalink/post object | **Ủng hộ** |

## Điểm chặn chính xác

1. URL đúng nhưng nội dung render là giao diện `Quản lý trang`, chưa chứng minh vùng feed/tab **Bài viết** của Page được mở.
2. `inspect_controls` chỉ đếm node `role=article`, không trả text/selector/permalink của từng node, nên không phân loại được hai node là post, card quản trị hay skeleton.
3. `readPage` dùng selector tổng quát và dừng sớm sau bốn vòng không tăng; không có fallback chuyển đến canonical timeline/posts URL hoặc chẩn đoán lý do node bị loại.
4. Page identity/capability live chưa được xác minh; dữ liệu owner/asset trong sổ chỉ là lead.

## Bước sửa tối thiểu đề nghị (không thực hiện trong lượt này)

1. **Không đổi cấu hình.** Mở rõ canonical timeline của Page (`https://www.facebook.com/100090963493728` hoặc tab Bài viết của chính Page), rồi chạy lại đúng thứ tự `status -> inspect_controls -> read_page(limit=20)`.
2. Trước đọc, yêu cầu inspect xác nhận heading/tên là **Fitness At Home** và có vùng feed/permalink bài viết; nếu vẫn là `Quản lý trang`, dừng, không coi 2 article là bài.
3. Nếu canonical timeline vẫn 0: bổ sung chẩn đoán read-only cho từng `div[role=article]` gồm text length, selector message có/không, permalink có/không, hidden/visible và iframe/shadow-root; không cần sửa Safe Mode/Anti-Ban.
4. Điều chỉnh parser ở bản sửa sau: chỉ nhận article có post permalink/message; trả `rejected_articles` kèm reason; khi stagnation, báo số vòng cuộn thực tế và scroll position. Việc sửa extension/config cần quy trình riêng, không thuộc lượt chỉ đọc này.

## Trạng thái bàn giao

- Xác minh runtime/URL/Safe Mode: **PASS**.
- Xác minh không phải Group: **PASS**.
- Xác minh vùng feed/tab Bài viết: **NOT CHECKED / blocker**.
- Selected Page và quyền live: **NOT CHECKED**.
- Bài trích xuất: **0 bài do parser/ngữ cảnh; không được diễn giải là Page trống**.
- Phân tích nội dung/tương tác thực tế: **khóa, chưa đủ dữ liệu**.
