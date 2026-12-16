# [Facebook Bridge][Safe Mode] Reload loop trên management shell, không cuộn thật và parser bỏ 2 article không có lý do

- **Phiên bản:** v1.0
- **Mã issue đề xuất:** `FB-BRIDGE-FAH-RELOAD-LOOP-V1`
- **Mức độ:** **High / P1 vận hành đọc** — chặn thu thập dữ liệu kênh, tạo rủi ro Anti-Ban tiềm ẩn nhưng chưa định lượng; chưa có bằng chứng rate-limit, cảnh báo hay khóa tài khoản.
- **Trạng thái:** **ESCALATION PACKAGE READY / RETEST NOT RUN / FREEZE ACTIVE**
- **Mốc bằng chứng:** `2026-11-28T04:00:59+07:00` đến `2026-11-28T04:07:12+07:00` (Asia/Bangkok, UTC+7)
- **Kênh:** Fitness At Home
- **URL được cấp:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID lead:** `100090963493728` — chưa coi là canonical Page ID đã xác minh.
- **Phạm vi:** lỗi read-only của Facebook Chrome Bridge. Không đăng, bình luận, gửi Inbox, điền nháp, đổi tư cách, sửa cấu hình hay chạy lại Facebook trong bước hợp nhất này.

## 1. Tóm tắt

Khi đọc Fanpage Fitness At Home trong Safe Mode, Bridge kết nối bình thường nhưng tab rơi vào management shell **`Quản lý trang`**. DOM ghi nhận **2 `article`**, trong khi `fb_ext_read_page(limit=20)` trả **`posts_count=0`, `posts=[]`** và không trả `rejected_reason`. Chủ nhóm quan sát Chrome load/reload liên tục nhưng không thấy cuộn xuống. Telemetry hiện thiếu reload count, trigger và scroll delta nên chưa thể xác định hàm gây lỗi hoặc định lượng số lần reload.

Retry/read/scroll/reload đã được đóng băng. Gói này đề nghị Javis Core fail closed trên sai surface, chặn reload loop, chứng minh cuộn thật và hạch toán mọi article bị loại.

## 2. Môi trường và trạng thái an toàn

- Facebook Chrome Bridge: `connected=true`, `paused=false` tại các snapshot nguồn.
- Safe Mode: `true`.
- Hàng đợi: `pending_commands=0`.
- Bộ đếm ghi: `writes_last_hour=0`, `max_writes_per_hour=12`.
- Surface khi lỗi: `page_name=Quản lý trang`, `is_group=false`, `articles_on_screen=2`.
- Cảnh báo ở snapshot checklist: `Chuyển ngay / Switch Now`, `acting_as_personal_warning=true`.
- Kết quả đọc trước freeze: hai lượt đều `posts_count=0`, `posts=[]`.
- Chưa có telemetry về build/commit Bridge, browser/extension version, reload count, request count, scroll position hay navigation trigger; các trường này là **NOT CHECKED**, không được suy đoán.

## 3. Bước tái hiện từ log cũ — KHÔNG chạy lại khi lập issue

1. Kiểm tra Bridge: connected, không paused, Safe Mode bật, pending=0, writes=0/12.
2. Mở URL được cấp có ID `100090963493728`.
3. `fb_ext_inspect_controls` trả heading/surface `Quản lý trang`, `is_group=false`, `articles_on_screen=2`.
4. Gọi `fb_ext_read_page(limit=20)`.
5. Công cụ trả `ok=true`, `posts_count=0`, `posts=[]`; không có diagnostics/rejected reason cho hai article.
6. Người vận hành quan sát tab load/reload lặp nhưng không thấy cuộn xuống.
7. Lượt thử đường dẫn ID vẫn về management shell, DOM=2 article và read_page=0.
8. Dừng toàn bộ retry/read/scroll/reload để bảo vệ Anti-Ban.

## 4. Expected / Actual

### Expected

- Collector chỉ chạy khi xác nhận đúng `page_timeline` của **Fitness At Home**, không phải management shell hay Group.
- Một command đọc không tự reload; không tự retry hoặc đổi chéo URL.
- Mọi nhịp cuộn có `scroll_top/scrollY_before`, `after`, delta/sentinel proof và `stop_reason`.
- Mỗi article được accepted thành post hoặc có diagnostic record và `rejected_reason` cụ thể.
- `articles_seen = accepted_count + rejected_count`; `posts_count = accepted_count`.
- Nếu không trích xuất được bài, trả `EXTRACTION_EMPTY` hoặc lỗi surface có cấu trúc; không kết luận Fanpage trống.

### Actual

- Surface là **`Quản lý trang`**, không có bằng chứng timeline canonical.
- Chủ quan sát reload lặp; không có reload count/trigger trong log.
- Không có bằng chứng cuộn thật (`scrollY`/container/sentinel đều thiếu).
- DOM báo 2 article nhưng parser trả 0 post, không nêu lý do loại.
- Corpus bài thực tế bằng 0 record nên toàn bộ phân tích nội dung/tương tác bị khóa `NOT CHECKED`.

## 5. Bằng chứng và timestamp

| Thời điểm UTC+7 | Bằng chứng | Quan sát |
|---|---|---|
| `2026-11-28T04:00:59+07:00` | `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md` | Safe Mode=true; heading `Quản lý trang`; DOM=2 article; read_page=0. |
| `2026-11-28T04:02:46+07:00` | `reports/facebook-fitness-at-home-post-read-ledger-v1.md` | Hai lượt đọc đều 0 post; parser không trả lý do loại. |
| trước freeze, ghi tại `2026-11-28T04:06:25.2512776+07:00` | Quan sát trực tiếp của Chủ nhóm, dẫn tại freeze ledger | Tab load/reload liên tục, không thấy cuộn xuống. |
| `2026-11-28T04:06:25.2512776+07:00` | `reports/facebook-fitness-at-home-retry-freeze-ledger-v1.md` | Freeze; Safe Mode=true, pending=0, writes=0/12; không retry mới. |
| `2026-11-28T04:07:12+07:00` | `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md` | Hồ sơ tái hiện hợp nhất; lần lập hồ sơ không chạy lại URL đích. |

## 6. Tác động

- **Chức năng:** không thu được corpus bài, không thể đo nội dung hoặc engagement.
- **Tính đúng:** có nguy cơ diễn giải sai `0 record` thành `Fanpage không có bài`; DOM article cũng không tự động là bài thật.
- **Anti-Ban:** tải/reload lặp có thể tạo request dư thừa và dấu vết tự động hóa. Mức phơi nhiễm **chưa định lượng** vì thiếu reload/request telemetry; chưa có bằng chứng Facebook đã rate-limit/challenge/khóa tài khoản.
- **Vận hành:** retry đã freeze; không thể tiếp tục đọc an toàn cho tới khi có circuit breaker, surface gate và telemetry kiểm chứng.
- **Side effect của bước hợp nhất issue:** 0 retry, 0 read_page, 0 scroll, 0 reload/điều hướng đích, 0 publish/comment/Inbox/draft/config change.

## 7. Đề xuất sửa cho Javis Core

1. **Idempotency + reload guard:** mỗi command có `command_id`, khóa `(command_id, normalized_url, operation)`, navigation budget hữu hạn, `reload_budget=0`; reload đầu tiên dừng `RELOAD_GUARD_TRIGGERED` và cleanup.
2. **Circuit breaker:** cùng URL + surface/DOM fingerprint + 0 record thì dừng `STAGNANT_SURFACE`; không auto-retry, không đổi chéo URL.
3. **Surface gate:** chỉ collector khi `surface_type=page_timeline`, identity khớp Fitness At Home và `is_group=false`; shell quản trị trả `WRONG_SURFACE_MANAGEMENT_SHELL` và không scroll/reload.
4. **Proof-of-scroll:** ghi container fingerprint, before/after, delta, height, sentinel và timestamp. Chỉ `scrolled=true` khi delta tối thiểu hoặc sentinel proof; nếu không, trả `SCROLL_NO_DELTA` sau một nhịp.
5. **Article diagnostics:** mọi article có index/fingerprint/visibility/text length/permalink/timestamp/selector stage và `rejected_reason`; không được bỏ im lặng. Tối thiểu hỗ trợ `WRONG_SURFACE_MANAGEMENT_SHELL`, `SKELETON_OR_LOADING`, `NO_MESSAGE_SELECTOR`, `NO_PERMALINK`, `NO_TIMESTAMP`, `ADMIN_CARD_NOT_POST`, `DUPLICATE_FINGERPRINT`, `UNSUPPORTED_ARTICLE_SHAPE`, `SELECTOR_ERROR`, `UNKNOWN_REJECTION`.
6. **Telemetry:** URL trước/sau, navigation start/end/type/trigger, reload/retry count và timestamp, Safe Mode/pending/writes trước-sau, scroll proof, article accounting, stop reason.
7. **Feature flags/rollback:** `fb_read_reload_guard_v1`, `fb_surface_gate_v1`, `fb_scroll_proof_v1`, `fb_article_reasons_v1`; có thể rollback hành vi collector nhưng giữ telemetry và không tái bật retry vô hạn.

## 8. Checklist retest read-only trong Safe Mode

### Điều kiện mở freeze

- [ ] Có issue/link, build/commit/phiên bản Bridge/Core và feature flags bản sửa.
- [ ] Unit/integration test đạt cho reload guard, management shell, scroll bất động, article accounting và cleanup.
- [ ] Runner khác QA độc lập; có `command_id` và timestamp UTC+7.

### Preflight

- [ ] `fb_ext_status`: connected=true, paused=false, safe_mode=true, pending=0, writes=0.
- [ ] `fb_ext_inspect_controls` không truyền URL; không click `Chuyển ngay`.
- [ ] Heading là **Fitness At Home**, `surface_type=page_timeline`, `is_group=false`; nếu còn `Quản lý trang`, guard trả lỗi rồi dừng.

### Một lượt đọc duy nhất

- [ ] Đúng 1 command, attempt=1, không auto-retry/đổi URL.
- [ ] `reload_count=0`; nếu reload xuất hiện, trả `RELOAD_GUARD_TRIGGERED` kèm trigger/URL/timestamp rồi dừng.
- [ ] Có proof-of-scroll thật; thiếu delta thì `SCROLL_NO_DELTA`, không claim đã cuộn.
- [ ] `articles_seen = accepted + rejected`; mọi rejected article có reason không rỗng.
- [ ] Nếu posts=0, trả `EXTRACTION_EMPTY`/surface error; không suy Page trống.

### Hậu kiểm

- [ ] Safe Mode vẫn bật, pending=0, writes=0.
- [ ] 0 publish, comment, Inbox, draft, config/role change.
- [ ] Có challenge/rate-limit/auth warning hoặc bất kỳ gate fail nào thì dừng, lưu log, không chạy lại cùng phiên.

## 9. Acceptance criteria cho Core

- Fixture management shell fail closed, không navigation/scroll/reload bổ sung.
- Fixture reload dừng ở lần đầu, không retry, cleanup hoàn chỉnh.
- Scroll chỉ được xác nhận bằng delta/sentinel proof.
- N article luôn cân bằng accepted + rejected; mỗi rejected record có reason.
- Pending về 0 ở mọi đường lỗi.
- Lượt retest thật chỉ chạy sau sửa, một lần, read-only, Safe Mode; QA độc lập kết luận `PASS-GUARD`, `PASS-FULL`, `FAIL` hoặc `NOT RUN`.

## 10. Gói căn cứ đính kèm

1. `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`
2. `reports/facebook-fitness-at-home-bridge-reload-loop-antiban-impact-assessment-v1.md`
3. `reports/facebook-bridge-reload-loop-core-technical-proposal-v1.md`
4. `reports/facebook-fitness-at-home-safe-mode-readonly-retest-checklist-v1.md`
5. `reports/facebook-fitness-at-home-retry-freeze-ledger-v1.md`
6. `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md`
7. `reports/facebook-fitness-at-home-post-read-ledger-v1.md`

## 11. Ghi nhận escalation

Gói issue này đủ để chuyển Javis Core điều tra và sửa ở mức code/telemetry. **Chưa chạy lại sau freeze** và **không có thao tác công khai**.

- **Căn cứ escalation đã tạo:** liên kết GitHub issue được điền sẵn bởi kênh báo lỗi `javis_improve op=report`.
- **Link đầy đủ (title + body điền sẵn):** https://github.com/blogminhquy/javis-os/issues/new?title=%5BFacebook%20Bridge%5D%20Safe%20Mode%20reload%20loop%3A%20DOM%202%20article%20nh%C6%B0ng%20read_page%3D0&body=Fitness%20At%20Home%3A%20https%3A%2F%2Fwww.facebook.com%2Fpeople%2FFitness-At-Home%2F100090963493728%2F%20%28ID%20lead%20100090963493728%29.%20Safe%20Mode%3Dtrue%2C%20pending%3D0%2C%20writes%3D0%2F12.%20T%E1%BA%A1i%20management%20shell%20%E2%80%9CQu%E1%BA%A3n%20l%C3%BD%20trang%E2%80%9D%2C%20inspect%20th%E1%BA%A5y%202%20article%20nh%C6%B0ng%202%20l%C6%B0%E1%BB%A3t%20read_page%28limit%3D20%29%20%C4%91%E1%BB%81u%20posts_count%3D0%20v%C3%A0%20kh%C3%B4ng%20c%C3%B3%20rejected_reason.%20Ch%E1%BB%A7%20quan%20s%C3%A1t%20tab%20reload%20li%C3%AAn%20t%E1%BB%A5c%2C%20kh%C3%B4ng%20cu%E1%BB%99n%20th%E1%BA%ADt.%20Retry%2Fread%2Fscroll%2Freload%20%C4%91%C3%A3%20freeze%3B%20ch%C6%B0a%20ch%E1%BA%A1y%20l%E1%BA%A1i%2C%20kh%C3%B4ng%20thao%20t%C3%A1c%20c%C3%B4ng%20khai.%0AExpected%3A%20fail%20closed%20n%E1%BA%BFu%20sai%20surface%3B%20kh%C3%B4ng%20auto-reload%2Fretry%3B%20c%C3%B3%20scroll%20delta%2Fsentinel%20proof%3B%20m%E1%BB%8Di%20article%20accepted%20ho%E1%BA%B7c%20c%C3%B3%20rejected_reason%3B%200%20record%20kh%C3%B4ng%20%C4%91%C6%B0%E1%BB%A3c%20hi%E1%BB%83u%20l%C3%A0%20Page%20tr%E1%BB%91ng.%0A%C4%90%E1%BB%81%20xu%E1%BA%A5t%3A%20idempotency%20%2B%20reload%20guard%2Fcircuit%20breaker%2C%20surface%20gate%2C%20proof-of-scroll%2C%20article%20diagnostics%2Faccounting%2C%20navigation%20telemetry%20v%C3%A0%20cleanup%20pending%3D0.%20Ch%E1%BB%89%20retest%201%20l%C6%B0%E1%BB%A3t%20read-only%20trong%20Safe%20Mode%20sau%20b%E1%BA%A3n%20s%E1%BB%ADa%20v%C3%A0%20QA.%0AH%E1%BB%93%20s%C6%A1%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7%3A%20reports%2Ffacebook-fitness-at-home-javis-core-issue-escalation-v1.md.%20M%E1%BB%91c%20log%20UTC%2B7%3A%202026-11-28%2004%3A00%3A59%E2%80%9304%3A07%3A12.%0A%0A---%0AJavis%20v0.645.3
- **Trạng thái gửi:** `PREFILLED / NOT SUBMITTED`. Nội dung chưa được gửi tới GitHub; người có thẩm quyền cần mở link, kiểm tra nội dung và nhấn **Submit** bằng tài khoản GitHub.
- **Freeze:** tiếp tục giữ cho tới khi có issue đã Submit, bản sửa/build xác định và QA cho phép chạy checklist retest.