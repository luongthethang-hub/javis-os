# Kết quả bước patch nguồn thật — Facebook Bridge

- Trace: `facebook-bridge-reload-loop-fix-20261128`
- Kết quả: **CHƯA PATCH**; dừng an toàn, không tuyên bố hoàn thành.
- Phạm vi an toàn: không gọi Facebook read/open/scroll/reload; không post/comment/Inbox/account switch; không đổi Safe Mode/Anti-Ban.

## Backup/reversibility đã xác nhận

Plugin thật `C:\Users\Admin\JavisOS\server\plugins\fb-chrome-bridge` đang có backup `plugin.py.bak.20261128_0257`. Bản plugin đang chạy: manifest `1.3.0`, enabled=true. Không ghi đè plugin vì tool cập nhật plugin sẽ tự tắt plugin và bước này không thể đồng thời sửa/test Extension.

Extension đích: `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`. Chưa tạo được backup mới cho Extension vì engine API hiện tại không có filesystem/terminal ngoài vault.

## Kiểm tra nguồn thật

- Plugin đã đọc trực tiếp qua `javis_plugin(op=read, slug=fb-chrome-bridge, scope=global)`; checksum snapshot do tool trả: `325c66892600cf873b264bb1f18cc26d53402c9d0ad800483ffb30119495fec9`.
- Plugin giữ Safe Mode, write ledger, `MAX_WRITES_PER_HOUR=12`, cooldown; không thay đổi.
- Truy cập trực tiếp cả plugin path và Extension path bằng file tool đều bị từ chối vì nằm ngoài vault; mỗi hướng chỉ thử một lần trong lượt này.

## Blocker chính xác

Engine hiện tại không có filesystem/terminal ngoài vault, nên không thể đọc/sửa `content.js`, tạo backup Extension, chạy diff hoặc chạy test tại `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`. Đây là giới hạn năng lực engine, không phải thiếu quyền. Tool quản trị chỉ hỗ trợ plugin Javis, không hỗ trợ checkout Extension.

Không sửa riêng server/plugin vì thay đổi đó vừa không chữa collector/reload/scroll trong `content.js`, vừa khiến plugin tự tắt chờ chủ bật lại; làm như vậy sẽ tạo trạng thái nửa bản vá và gây gián đoạn Bridge.

## Diff logic đã khóa để engine có filesystem thực hiện

### Extension `content.js`

1. `classifySurface()` trả additive object `{surface_type, identity_text, canonical_url_observed, confidence, evidence}`; nhận diện label/heading `Quản lý trang` là `management_shell` và fail closed trước collector với `error_code=WRONG_SURFACE_MANAGEMENT_SHELL`, không scroll/reload/retry.
2. Execution context theo command: `command_id`, URL chuẩn hóa, `navigation_budget=1`, `reload_budget=0`, navigation baseline từ Performance Navigation; nếu thấy reload sau baseline thì dừng `RELOAD_GUARD_TRIGGERED`. `readPage` không tự reload; stagnation cùng URL/surface/DOM fingerprint dừng `STAGNANT_SURFACE`.
3. `humanPacedReadScroll()` đo đúng container: scrollTop/Y và height trước/sau, requested delta, timestamp, sentinel; chỉ `scrolled=true` khi delta >=32 px hoặc sentinel proof hợp lệ. Delta 0 sau một nhịp dừng `SCROLL_NO_DELTA`, không reload/retry.
4. `collectVisiblePosts()` tạo diagnostic cho mọi `div[role=article]`; rejected record luôn có reason trong bộ: `WRONG_SURFACE_MANAGEMENT_SHELL`, `NOT_VISIBLE`, `SKELETON_OR_LOADING`, `NO_MESSAGE_SELECTOR`, `NO_PERMALINK`, `NO_TIMESTAMP`, `ADMIN_CARD_NOT_POST`, `DUPLICATE_FINGERPRINT`, `UNSUPPORTED_ARTICLE_SHAPE`, `SELECTOR_ERROR`, fallback `UNKNOWN_REJECTION`.
5. Giữ các field cũ `ok`, `posts`, `posts_count`; chỉ cộng `surface`, `reload_count`, `navigation_events`, `scroll_proof`, `article_diagnostics`, `articles_seen`, `accepted_count`, `rejected_count`, `stop_reason`, `error_code`. Zero trên timeline hợp lệ là `EXTRACTION_EMPTY`, không phải Page rỗng.
6. Cleanup timer/listener/lock trong `finally`; không chạm write actions, Safe Mode hay Anti-Ban.

### Plugin `plugin.py`

- `tool_read_page` tiếp tục forward backward-compatible result; normalize các field additive nếu Extension cũ không gửi: list rỗng/counter 0/null phù hợp, không bịa telemetry.
- Nếu `posts_count=0` và Extension mới trả surface sai hoặc diagnostics đáng ngờ, giữ `ok` tương thích nhưng phát `error_code`/`stop_reason`; tuyệt đối không gắn semantics `PAGE_EMPTY`.
- Không đổi schema write ledger, Safe Mode, cooldown, giới hạn 12/giờ hoặc công cụ ghi.

### `plugin.yaml`

- Chỉ bump patch version sau khi code/test đạt; giữ nguyên `min_mode: safe` và danh sách tool/quyền.

## Cách hoàn tác dự kiến

- Extension: tạo bản sao timestamp của các file trước sửa; hoàn tác bằng restore đúng backup.
- Plugin: backup hiện có `plugin.py.bak.20261128_0257`; tốt hơn tạo thêm backup timestamp ngay trước patch. Restore file + manifest version, rồi kiểm `pending_commands=0`, Safe Mode=true.
- Không chạy live cho tới khi fixture regression đạt.

## Việc còn bắt buộc

Chạy bước patch bằng Claude Code hoặc engine có filesystem/terminal trên chính hai path, sau đó chạy test deterministic cho shell, 2 article accounting, zero-result rejection, bounded scroll/reload và Safe Mode. Chỉ khi test đạt mới làm đúng một live check read-only.
