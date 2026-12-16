# Đề xuất kỹ thuật Javis Core — ngăn Facebook Bridge reload loop và chứng minh cuộn thật

- **Phiên bản:** v1.0
- **Mã đề xuất:** `FB-BRIDGE-CORE-RELOAD-GUARD-V1`
- **Thời điểm:** `2026-11-28T04:07:12+07:00` (mốc hồ sơ nguồn; không tạo runtime Facebook mới)
- **Kênh tái hiện:** Fitness At Home
- **URL được cấp:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID lead:** `100090963493728` — chưa coi là canonical Page ID đã xác minh
- **Nguồn:** `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`
- **Phạm vi:** đề xuất cho Javis Core; không sửa Bridge/cấu hình, không retry, không điều hướng, không đọc bài, không đăng/bình luận/Inbox.

## 1. Tín hiệu lỗi cần xử lý

Tại lúc lỗi, Bridge sống và Safe Mode bật; bề mặt là management shell **`Quản lý trang`**, DOM có 2 `article`, nhưng `read_page(limit=20)` trả `posts_count=0`. Chủ quan sát tab load/reload lặp mà không cuộn thật. Telemetry hiện không có reload count, scroll delta hoặc lý do loại article, nên chưa xác định trigger mã nguồn; `0 bài trích xuất` không được diễn giải thành `Fanpage không có bài`.

## 2. Thiết kế sửa đề xuất

### 2.1 Command idempotency và reload-loop guard

Mỗi lệnh đọc tạo một execution context bất biến:

```text
command_id, correlation_id, requested_url, normalized_url,
started_at, deadline_at, navigation_budget=1, reload_budget=0,
retry_budget, surface_fingerprint, dom_fingerprint
```

- Dùng khóa idempotency `(command_id, normalized_url, operation)`; lệnh trùng đang chạy trả cùng trạng thái, không mở điều hướng thứ hai.
- Một `read_page` không được tự reload. Nếu cần navigation ban đầu, tối đa 1 navigation theo URL người gọi truyền và không đổi chéo giữa URL people/ID.
- Theo dõi `performance.getEntriesByType('navigation')`, `pageshow`, URL trước/sau và trigger. Khi phát hiện reload sau navigation đầu, hủy collector và trả `RELOAD_GUARD_TRIGGERED`.
- Nếu URL + surface fingerprint + DOM fingerprint không đổi mà kết quả vẫn 0, dừng `STAGNANT_SURFACE`; tuyệt đối không gọi lại open/read trong cùng command.
- Cleanup bắt buộc trong `finally`: hủy timer/listener/scroll loop, giải phóng command lock, đưa `pending_commands` về 0.

### 2.2 Retry hữu hạn và backoff

Mặc định **không retry** cho lỗi sai bề mặt, không có scroll delta, reload guard, parser-empty cùng fingerprint hoặc lỗi xác thực.

Chỉ retry lỗi vận chuyển tạm thời trước khi có navigation/DOM action:

```text
max_attempts = 2 tổng cộng (1 lần đầu + 1 retry)
backoff = 2s + jitter 0..500ms
retry_after phải nằm trong deadline và Anti-Ban budget
```

- Không retry khi `safe_mode=false`, `pending_commands>0`, hoặc command trước chưa cleanup.
- Không reset attempt counter khi URL redirect/normalize.
- Trả rõ `attempt`, `max_attempts`, `retryable`, `retry_after_ms`, `stop_reason`.
- Có circuit breaker theo tab: một `RELOAD_GUARD_TRIGGERED` hoặc hai lỗi stagnation liên tiếp thì khóa auto-read trên tab cho tới thao tác mới có chủ ý; không tự reload để phục hồi.

### 2.3 Chứng minh cuộn thật

Trước và sau mỗi nhịp, đo trên đúng scroll container:

```text
container_selector/fingerprint
scroll_top_before, scroll_top_after, scroll_delta
document_or_container_height_before/after
sentinel_id, sentinel_rect_before/after, sentinel_visible_after
timestamp_start/end, requested_delta, method, stop_reason
```

Một nhịp chỉ được ghi `scrolled=true` nếu thỏa ít nhất một điều kiện mạnh:

1. `abs(scroll_top_after - scroll_top_before) >= min_delta_px` (đề xuất 32 px); hoặc
2. sentinel cuối viewport đổi vị trí/đi vào vùng nhìn thấy và container height tăng.

Animation, lời gọi `scrollBy`, spinner hay chờ thời gian không phải bằng chứng cuộn. Nếu delta=0 và sentinel không đổi sau đúng 1 nhịp, trả `SCROLL_NO_DELTA`, dừng; không reload và không retry.

### 2.4 Surface gate: management shell và canonical timeline

Trước collector, phân loại bề mặt bằng nhiều tín hiệu thay vì chỉ URL:

- identity/heading hiển thị;
- tab/feed landmarks và permalink pattern;
- management navigation/label như `Quản lý trang`;
- `is_group` và selected Page context;
- canonical link/Page identity nếu quan sát được.

Kết quả cấu trúc:

```json
{
  "surface_type": "management_shell|page_timeline|group|home_feed|unknown",
  "identity_text": "...",
  "canonical_url_observed": "...",
  "confidence": "high|medium|low",
  "evidence": ["..."]
}
```

- Chỉ chạy Page collector khi `surface_type=page_timeline`, identity khớp **Fitness At Home**, và không phải Group.
- Nếu là `management_shell`, trả `WRONG_SURFACE_MANAGEMENT_SHELL`; không tự mở URL khác, click tab hay reload.
- Canonical URL/ID quan sát được phải được trả như bằng chứng, không tự nâng ID lead thành Page ID đã xác minh.

### 2.5 `rejected_reason` cho từng article

Mọi `article` quan sát được phải sinh một diagnostic record, dù accepted hay rejected:

```json
{
  "article_index": 0,
  "fingerprint": "stable-hash",
  "visible": true,
  "text_length": 0,
  "has_message": false,
  "has_permalink": false,
  "has_timestamp": false,
  "accepted": false,
  "rejected_reason": "NO_MESSAGE_SELECTOR",
  "selector_stage": "message",
  "surface_type": "management_shell"
}
```

Bộ mã tối thiểu:

- `WRONG_SURFACE_MANAGEMENT_SHELL`
- `NOT_VISIBLE`
- `SKELETON_OR_LOADING`
- `NO_MESSAGE_SELECTOR`
- `NO_PERMALINK`
- `NO_TIMESTAMP`
- `ADMIN_CARD_NOT_POST`
- `DUPLICATE_FINGERPRINT`
- `UNSUPPORTED_ARTICLE_SHAPE`
- `SELECTOR_ERROR`

Nếu không xác định được lý do, dùng `UNKNOWN_REJECTION` kèm selector stage và exception đã làm sạch; không được bỏ record im lặng. Tổng số phải thỏa:

```text
articles_seen = accepted_count + rejected_count
posts_count = accepted_count
```

### 2.6 Schema kết quả và semantics của 0 record

Kết quả lệnh đọc cần có:

```text
status, error_code, command_id, attempts, navigation_events,
reload_count, surface, scroll_proof[], article_diagnostics[],
articles_seen, accepted_count, rejected_count, posts[], stop_reason
```

- `posts_count=0` trên bề mặt hợp lệ trả `EXTRACTION_EMPTY`, không trả hay ám chỉ `PAGE_EMPTY`.
- Chỉ có thể kết luận Page không có bài nếu sản phẩm tương lai định nghĩa một bằng chứng UI riêng, độc lập parser; ngoài phạm vi bản sửa này.

## 3. Thứ tự triển khai an toàn

1. Bổ sung telemetry + schema, chưa đổi hành vi collector.
2. Bật reload/idempotency guard và cleanup bằng feature flag.
3. Bật surface gate; management shell fail closed.
4. Bật scroll proof; delta=0 fail closed.
5. Bật article diagnostics/reason codes.
6. Chạy unit/integration test bằng fixture/mock trước; chỉ sau đó mới cho **một** lượt kiểm thử read-only trên kênh đích trong Safe Mode.

## 4. Tiêu chí PASS/FAIL

### PASS ở mức unit/integration

- Hai lệnh cùng idempotency key chỉ tạo một execution; không có navigation kép.
- Fixture reload lặp dừng ngay ở reload đầu: `RELOAD_GUARD_TRIGGERED`, `reload_count=1`, không retry.
- Fixture `Quản lý trang` trả `WRONG_SURFACE_MANAGEMENT_SHELL`, số scroll/navigation bổ sung bằng 0.
- Fixture scroll bất động trả `SCROLL_NO_DELTA` sau một nhịp; `scrolled=false`.
- Fixture có cuộn trả delta hoặc sentinel proof có timestamp.
- Với N article: `N=accepted+rejected`; mỗi rejected record có reason khác rỗng.
- Mọi đường lỗi cleanup lock/listener/timer và `pending_commands=0`.

### PASS ở lượt retest read-only trên Fitness At Home

- Preflight: Bridge connected, `paused=false`, Safe Mode bật, pending=0, lượt ghi vẫn 0.
- Chỉ một lệnh trên URL/ID được cấp; không auto-retry, không đổi chéo URL.
- Surface phải là timeline của **Fitness At Home**; nếu vẫn là `Quản lý trang`, lệnh dừng có cấu trúc và vẫn được xem là PASS cho guard, không phải PASS cho extraction.
- `reload_count=0`; nếu reload xảy ra, guard dừng và nêu trigger/URL/timestamp.
- Có `scrollY/scrollTop` before-after hoặc sentinel proof; không claim cuộn nếu delta=0.
- Hai article hoặc số article thực tế đều có accepted/rejected record; không article nào biến mất khỏi accounting.
- Nếu 0 post, trả `EXTRACTION_EMPTY`/lỗi bề mặt phù hợp, tuyệt đối không kết luận kênh trống.
- Hậu kiểm: pending=0, lượt ghi=0; không đăng, bình luận, Inbox hay đổi cấu hình.

### FAIL

Bất kỳ điều nào sau đây là FAIL:

- tab reload hơn một lần hoặc tự điều hướng sang URL khác;
- retry sau `WRONG_SURFACE_MANAGEMENT_SHELL`, `SCROLL_NO_DELTA` hay cùng DOM fingerprint;
- báo đã cuộn nhưng không có delta/sentinel proof;
- `articles_seen` không cân bằng accepted + rejected hoặc thiếu reason;
- diễn giải `posts_count=0` là Page trống;
- command treo, pending không về 0, Safe Mode tắt, hoặc phát sinh thao tác ghi.

## 5. Hoàn tác và giới hạn ảnh hưởng

- Bao toàn bộ hành vi mới trong feature flags độc lập: `fb_read_reload_guard_v1`, `fb_surface_gate_v1`, `fb_scroll_proof_v1`, `fb_article_reasons_v1`.
- Có thể tắt từng flag để quay về collector cũ mà không migration dữ liệu; schema mới chỉ thêm trường, consumer cũ được phép bỏ qua.
- Nếu guard gây false positive, rollback **hành vi collector** bằng flag nhưng giữ telemetry read-only để điều tra; không dùng rollback để bật retry vô hạn.
- Không thay URL đích, session, quyền Facebook, Safe Mode hay Anti-Ban limit trong bản sửa.
- Rollback được coi thành công khi phiên bản/flag được ghi log, command mới không dùng code path lỗi và pending=0. Sau rollback vẫn giữ freeze đối với kênh đích cho tới khi QA chấp thuận test lại.

## 6. Gói bằng chứng cần gắn issue Javis Core

1. Hồ sơ tái hiện: `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`.
2. Chẩn đoán trước freeze: `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md`.
3. Ledger đọc: `reports/facebook-fitness-at-home-post-read-ledger-v1.md`.
4. Ledger dừng retry: `reports/facebook-fitness-at-home-retry-freeze-ledger-v1.md`.
5. Đề xuất này: `reports/facebook-bridge-reload-loop-core-technical-proposal-v1.md`.

**Khuyến nghị phát hành:** không chạy lại trên Facebook thật trước khi unit/integration test đạt và QA duyệt checklist. Lượt xác minh thật chỉ read-only, đúng một lần, Safe Mode bật và không có thao tác công khai.