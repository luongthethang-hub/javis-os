# Đối chiếu số tương tác hiển thị — Fitness At Home v1

- **Mã artifact:** `FB-FAH-VISIBLE-ENGAGEMENT-V1`
- **Phiên bản:** v1.0
- **Thời điểm nguồn runtime:** `2026-11-28T04:02:46+07:00` (UTC+7 / Asia/Bangkok theo log)
- **Kênh đích:** Fitness At Home
- **URL:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID trên URL:** `100090963493728` — chỉ là **ID lead**, chưa nâng thành Page ID canonical đã xác minh
- **Phạm vi:** đối chiếu ledger và chỉ ghi nhận chỉ số hiển thị thực từ bài trích xuất; chỉ đọc, không đăng, bình luận, gửi Inbox hay đổi cấu hình.
- **Nguồn chính:** `reports/facebook-fitness-at-home-post-read-ledger-v1.md`
- **Nguồn đối chiếu:** `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md`, `reports/facebook-fitness-at-home-bridge-preflight-channel-verification-v1.md`, `reports/facebook-fitness-at-home-measurement-plan-v1.md`

## 1. Kết luận đo lường

Lượt đọc `fb_ext_read_page(limit=20)` có humanReadScroll trên URL được cấp và đường dẫn theo ID đều trả `posts_count=0`, `posts=[]`, trong khi DOM báo `articles_on_screen=2` và heading là **“Quản lý trang”**. Vì không có post record, không có permalink/post ID hay engagement block để đối chiếu, toàn bộ reaction, comment, share và view của bài đều **NOT CHECKED / CHƯA CÓ DỮ LIỆU**.

`posts_count=0` là **số record parser trích được**, không phải số bài thật của Page. `articles_on_screen=2` là **proxy kỹ thuật về node DOM**, không phải 2 bài hợp lệ và tuyệt đối không phải số tương tác.

Không tính engagement rate vì thiếu cả tử số đã xác minh và mẫu số reach/impressions/follower. Không dùng số 0 thay cho dữ liệu thiếu.

## 2. Ledger chỉ số có căn cứ

| Chỉ số | Giá trị đo thật | Đơn vị | Căn cứ trực tiếp | Mẫu số / điều kiện | Phân loại |
|---|---:|---|---|---|---|
| Bài trích xuất hợp lệ | `0 record` | record parser | Hai lượt `fb_ext_read_page(limit=20)` trả `posts_count=0`, `posts=[]` | Không diễn giải thành số bài trên Page | **DỮ LIỆU KỸ THUẬT THẬT**, không phải KPI nội dung |
| Node `article` trên màn hình | `2` | node DOM | `fb_ext_inspect_controls` | Chưa có permalink, timestamp, body hay engagement block; parser loại cả hai | **PROXY KỸ THUẬT**, không phải bài/KPI |
| Reaction | **CHƯA CÓ DỮ LIỆU** | lượt | Không có post record hoặc engagement block | Cần từng post ID/permalink và số hiển thị rõ | **NOT CHECKED** |
| Comment | **CHƯA CÓ DỮ LIỆU** | lượt | Không có post record hoặc engagement block | Cần từng post ID/permalink và số hiển thị rõ | **NOT CHECKED** |
| Share | **CHƯA CÓ DỮ LIỆU** | lượt | Không có post record hoặc engagement block | Cần từng post ID/permalink và số hiển thị rõ | **NOT CHECKED** |
| View / lượt xem video | **CHƯA CÓ DỮ LIỆU** | lượt xem | Không có post record; chưa xác định bài/video/Reel | Cần định nghĩa field và đúng nội dung video | **NOT CHECKED** |
| Reach | **CHƯA CÓ DỮ LIỆU** | người unique | Không mở/đọc Insights | Reach phải cùng bài, cửa sổ và loại phân phối | **NOT CHECKED** |
| Impressions | **CHƯA CÓ DỮ LIỆU** | lượt hiển thị | Không mở/đọc Insights | Phải có field first-party đúng Page/cửa sổ | **NOT CHECKED** |
| Followers | **CHƯA CÓ DỮ LIỆU** | follower | Không có snapshot/Insights đúng Page | Cần snapshot cùng Page và thời điểm rõ | **NOT CHECKED** |
| Tổng tương tác quan sát `E_observed` | **KHÔNG TÍNH** | lượt | Reaction/comment/share đều thiếu | Chỉ tính `reaction + comment + share` khi từng thành phần có nguồn cùng post/cửa sổ | **N/A DO THIẾU TỬ SỐ** |
| Engagement rate by reach | **KHÔNG TÍNH** | % | Không có `E` và Reach | `E / Reach × 100`, chỉ khi Reach > 0 và cùng post/cửa sổ/phân phối | **N/A DO THIẾU MẪU SỐ** |
| Engagement rate by followers | **KHÔNG TÍNH** | % | Không có `E` và follower denominator | Chỉ tính nếu khóa trước định nghĩa follower snapshot và cùng kỳ; không thay thế ERR | **N/A DO THIẾU MẪU SỐ** |
| View-based engagement rate | **KHÔNG TÍNH** | % | Không có interaction hoặc views | Chỉ tính khi view field có định nghĩa rõ, mẫu số > 0 và cùng video/cửa sổ | **N/A DO THIẾU MẪU SỐ** |

## 3. Phân tầng bằng chứng

### A. Dữ liệu đo thật

- Bridge: connected, không paused, Safe Mode bật, `writes_last_hour=0/12` theo preflight.
- URL active mang đúng ID lead `100090963493728`; runtime xác định `is_group=false`.
- Hai lượt đọc tối đa 20 bài đều trả **0 record parser**.
- DOM có **2 node `article`** nhưng không node nào trở thành post record.

Các số trên chỉ mô tả trạng thái runtime/extractor, **không đo hiệu quả nội dung**.

### B. Proxy — không được dùng làm KPI

- `articles_on_screen=2`: chỉ là số node DOM trong management shell; chưa chứng minh đó là bài đăng.
- Heading `Quản lý trang`: tín hiệu tab đang ở management shell, không phải bằng chứng feed Fitness At Home đang được render.
- Registry ghi `owner_page`/asset: dữ liệu cấu hình, không thay cho capability hoặc Insights live.

### C. Suy luận có kiểm soát

- Management shell và selector/parser hiện tại có khả năng là nguyên nhân khiến hai node bị loại.
- HumanReadScroll đã được gọi nhưng có thể dừng sớm sau các vòng trì trệ vì số record không tăng.

Đây là chẩn đoán kỹ thuật có căn cứ từ log/mã, **không phải suy luận về nội dung, đối tượng hay mức tương tác của Page**.

### D. NOT CHECKED

- Reaction, comment, share, view của từng bài.
- Reach, impressions, saves, clicks, watch time và retention.
- Số follower/like Page và tăng trưởng follower.
- Nội dung nào là organic, paid hay mixed/boosted.
- Hiệu quả theo chủ đề, định dạng, giọng điệu hoặc cửa sổ D+1/D+7.
- Quyền Insights, selected Page/capability và timezone báo cáo của Page.

## 4. Organic, paid và điều kiện diễn giải

Không có post record hoặc Ads/Insights mapping, nên **organic = NOT CHECKED**, **paid = NOT CHECKED**, **mixed/boosted = NOT CHECKED**. Không được suy paid bằng 0 chỉ vì DOM không hiển thị nhãn tài trợ hoặc vì chưa mở Ads Manager.

Mọi số hiển thị công khai lấy được ở lần đọc sau chỉ nên ghi là **visible/blended count** nếu chưa chứng minh được phân phối. Không dùng count blended để kết luận hiệu quả organic và không cộng organic reach với paid reach.

## 5. Blocker và bước sửa tối thiểu

**Blocker chính xác:** tab vẫn ở management shell “Quản lý trang”; hai node `article` không vượt điều kiện parser và tool không trả `rejected_reason`, permalink, timestamp, body hay engagement block cho từng node. Do đó không thể gắn bất kỳ count nào với một bài xác định.

**Bước sửa tối thiểu:**

1. Mở read-only canonical timeline/tab Bài viết và chỉ đọc lại khi heading hiển thị **Fitness At Home** cùng vùng feed/permalink.
2. Chạy lại `status → inspect_controls → fb_ext_read_page(limit=20)` một lượt, giữ Safe Mode/Anti-Ban.
3. Nếu vẫn 0 record, bổ sung output read-only `rejected_reason` cho từng article, gồm visibility, text length, permalink, timestamp, message body và engagement block có/không.
4. Khi có post record, lưu từng count reaction/comment/share/view đúng như hiển thị, kèm post ID/permalink, thời điểm chụp, đơn vị và ký hiệu rút gọn nếu có. Chỉ tính tỷ lệ sau khi có reach/impressions/follower đúng nguồn, cùng cửa sổ và mẫu số > 0.

## 6. Phán quyết bàn giao

- Đối chiếu ledger và ngăn diễn giải sai số 0: **PASS artifact**.
- Có số tương tác hiển thị thực theo bài: **NOT CHECKED / CHƯA CÓ DỮ LIỆU**.
- Engagement rate hoặc baseline hiệu suất: **KHÔNG TÍNH / CHƯA CÓ DỮ LIỆU**.
- Phân tách organic/paid/mixed thực tế: **NOT CHECKED**.
- Không bịa phân tích hiệu suất và không phát sinh thao tác ghi Facebook: **PASS theo phạm vi**.

Artifact đủ để trưởng nhóm hợp nhất trạng thái đo lường, nhưng chưa chứng minh hiệu quả nội dung của Fitness At Home và cần QA độc lập trước nghiệm thu.