# Fitness At Home — Phân tích corpus nội dung v1

- **Phiên bản:** v1
- **Timestamp:** 2026-11-28T04:03:46+07:00
- **URL mục tiêu:** https://www.facebook.com/people/Fitness-At-Home/100090963493728/
- **ID lead:** `100090963493728` (không tự nâng thành Page ID canonical)
- **Phạm vi:** chỉ phân tích corpus bài thật do Facebook Chrome Bridge trích xuất; không đăng, bình luận, gửi Inbox hoặc đổi cấu hình.
- **Trạng thái:** **CHỜ DUYỆT / CHỜ NGHIỆM THU / NOT PUBLISH-READY**

## 1. Kết luận

Corpus hợp lệ hiện có **0 bài**. Vì vậy chưa có cơ sở bài thật để kết luận về chủ đề, định dạng, giọng điệu, CTA, điểm mạnh/yếu, mẫu nội dung hoặc hiệu quả nội dung của Fitness At Home. Toàn bộ các trường phân tích này phải giữ **NOT CHECKED**; không diễn giải `posts_count=0` thành Fanpage không có bài.

## 2. Bằng chứng đã đối chiếu

1. `reports/facebook-fitness-at-home-post-read-ledger-v1.md` ghi hai lượt `fb_ext_read_page(limit=20)` tại URL được cấp và đường dẫn theo ID đều trả `posts_count=0`, `posts=[]`; cơ chế humanReadScroll tích hợp đã chạy nhưng dừng do số record hợp lệ không tăng.
2. Preflight trực tiếp lúc 2026-11-28T04:03:46+07:00:
   - `fb_ext_status`: `connected=true`, `paused=false`, `safe_mode=true`, `writes_last_hour=0/12`, `pending_commands=0`.
   - `fb_ext_inspect_controls` trên URL mục tiêu: `page_name=Quản lý trang`, `channel_type_detected=page_or_profile`, `is_group=false`, `articles_on_screen=2`, không có textbox Inbox/bình luận.
3. `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md` xác định hai node `article` không tạo được post record; parser không trả reason code theo từng node và tab đang ở management shell thay vì feed/timeline đã xác minh.

## 3. Ma trận phân tích corpus

| Hạng mục | Dữ kiện đo/đọc thật | Suy luận được phép | Trạng thái |
|---|---|---|---|
| Số bài trong corpus | 0 post record được trích xuất | Chỉ kết luận corpus hiện rỗng do luồng trích xuất; không kết luận Page rỗng | **Đã đo ở parser; nội dung NOT CHECKED** |
| Chủ đề | Không có body/caption bài | Không suy từ tên Page “Fitness At Home” thành chủ đề bài đã đăng | **NOT CHECKED** |
| Định dạng | Không có media/permalink/post object | Không suy ảnh, video, reel hay text | **NOT CHECKED** |
| Giọng điệu | Không có văn bản bài | Không gán giọng chuyên gia, truyền cảm hứng hay bán hàng | **NOT CHECKED** |
| CTA | Không có caption/body | Không suy CTA tương tác/chuyển đổi | **NOT CHECKED** |
| Tương tác | Không có reaction/comment/share/reach | Không coi số liệu thiếu là 0 | **NOT CHECKED** |
| Điểm mạnh/yếu | Không có đơn vị nội dung để đối chiếu | Không chấm chất lượng hoặc hiệu suất | **NOT CHECKED** |
| Mẫu nội dung lặp lại | Không có chuỗi bài | Không xác định series, nhịp đăng hoặc pattern | **NOT CHECKED** |

## 4. Phân tách dữ kiện, suy luận và phần chưa kiểm tra

### Dữ kiện trực tiếp

- Bridge đang kết nối, không paused, Safe Mode bật và chưa phát sinh lượt ghi.
- URL mục tiêu mang ID lead `100090963493728`; runtime xác nhận không phải Group.
- DOM có 2 node `article`, nhưng `fb_ext_read_page` trả 0 post record.
- Heading/ngữ cảnh đọc hiện là **“Quản lý trang”**, không phải bằng chứng live của feed mang heading **Fitness At Home**.

### Suy luận kỹ thuật có căn cứ

- Management shell hoặc selector/parser hiện tại không cung cấp article đủ điều kiện thành post record.
- Hai node `article` có thể là card/skeleton quản trị; chưa đủ bằng chứng để gọi là bài đăng.
- Kết quả 0 phản ánh giới hạn ngữ cảnh/parser trong lượt này, không phản ánh chắc chắn số bài thật của Page.

### NOT CHECKED

- Canonical Page ID và selected Page/capability live.
- Nội dung từng bài, permalink, thời gian đăng, media, CTA và số tương tác.
- Chủ đề nổi bật, giọng điệu thương hiệu, điểm mạnh/yếu và mẫu nội dung.
- Bất kỳ đề xuất nào tuyên bố dựa trên hiệu suất bài đã đăng.

## 5. Điểm chặn và bước sửa tối thiểu

**Điểm chặn:** tab đang render management shell **“Quản lý trang”**; chưa xác nhận timeline/tab Bài viết canonical. Parser loại hai node `article` nhưng không trả `rejected_reason`, nên không thể dựng corpus có kiểm chứng.

**Sửa tối thiểu:** điều hướng chỉ đọc đến timeline/tab Bài viết canonical và chỉ đọc lại khi heading hiển thị **Fitness At Home** cùng vùng feed/permalink. Sau đó chạy `fb_ext_inspect_controls` rồi đúng một lượt `fb_ext_read_page(limit=20)`. Nếu vẫn 0, bổ sung output read-only cho từng article gồm `rejected_reason`, text length, permalink/timestamp/message/engagement block có hay không, visibility và số vòng cuộn thực tế.

## 6. Điều kiện mở khóa phân tích

Chỉ phân tích nội dung khi có ít nhất 1 post record gắn bằng chứng bài thật (ưu tiên permalink/ID, caption/body, timestamp và định dạng). Các kết luận về pattern, điểm mạnh/yếu hay hướng tối ưu hiệu suất cần nhiều bài và số liệu tương tác có mẫu số phù hợp; nếu thiếu vẫn phải ghi **CHƯA CÓ DỮ LIỆU / NOT CHECKED**.
