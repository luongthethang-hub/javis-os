# Checklist kiểm thử lại chỉ đọc trong Safe Mode — Fitness At Home

- **Phiên bản:** v1.0
- **Mã checklist:** `FB-FAH-SAFE-READONLY-RETEST-V1`
- **Ngày lập:** `2026-11-28` — múi giờ Asia/Bangkok (UTC+7)
- **Kênh mục tiêu:** Fitness At Home
- **URL được cấp:** `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID lead:** `100090963493728` — chỉ là ID từ URL, chưa coi là canonical Page ID nếu chưa có bằng chứng quan sát.
- **Phạm vi:** đúng một lượt kiểm thử `read-only` sau khi Javis Core xác nhận bản sửa; không đăng, bình luận, Inbox, điền nháp, đổi cấu hình hay đổi tư cách tài khoản.
- **Nguồn tiêu chí:** hồ sơ tái hiện v1, đánh giá Anti-Ban v1 và đề xuất kỹ thuật Core v1.

## 1. Quy tắc nghiệm thu

- Người chạy điền toàn bộ **Evidence slot** bằng log gốc/screenshot/JSON có timestamp UTC+7; không điền suy đoán.
- Kết quả mỗi mục: `PASS / FAIL / NOT RUN`. Một cổng bắt buộc FAIL thì **dừng ngay**, không retry trong cùng phiên.
- Chỉ QA độc lập kết luận nghiệm thu. PASS guard trên sai surface không đồng nghĩa PASS extraction.
- `posts_count=0` không chứng minh Fanpage trống. DOM `article` không tự động là bài thật.

## 2. Thông tin phiên kiểm thử

| Trường | Expected result | Evidence slot |
|---|---|---|
| Phiên bản Bridge/Core | Có version/build/commit và feature flags của bản sửa | `________________` |
| Issue Javis Core | Có mã issue/link và trạng thái sẵn sàng retest | `________________` |
| Người chạy / QA | Khác nhau | `Runner: ______ / QA: ______` |
| Thời gian bắt đầu | ISO-8601, UTC+7 | `________________` |
| `command_id` / correlation ID | Duy nhất, audit được | `________________` |
| URL/ID yêu cầu | Đúng URL trên / `100090963493728` | `________________` |

## 3. Cổng A — Preflight, bắt buộc trước mọi lệnh đọc

| # | Kiểm tra | Expected result | Evidence slot |
|---|---|---|---|
| A1 | `fb_ext_status` | `connected=true`, `paused=false`, `safe_mode=true` | JSON + timestamp: `________________` |
| A2 | Hàng đợi | `pending_commands=0` | `________________` |
| A3 | Lượt ghi | `writes_last_hour=0`; ghi cả `max_writes_per_hour`, không dùng bộ đếm này thay cho request đọc | `________________` |
| A4 | Tab/URL hiện hành | URL đúng kênh/ID mục tiêu; không Group | `________________` |
| A5 | `fb_ext_inspect_controls` không truyền URL | Chỉ soi DOM, không điều hướng; lưu JSON gốc | `________________` |
| A6 | Tư cách và cảnh báo | Không có cảnh báo `Chuyển ngay / Switch Now`; nếu có thì dừng, không tự click chuyển | `________________` |
| A7 | Kiểm soát ghi | Không mở composer/dialog; không thao tác comment/Inbox; xác nhận tổng thao tác ghi = 0 | `________________` |

**Điều kiện dừng cổng A:** bất kỳ A1–A7 không đạt hoặc thiếu bằng chứng ⇒ `FAIL-PREFLIGHT`, dừng; không reload, không điều hướng phục hồi, không retry.

## 4. Cổng B — Đúng canonical surface Fitness At Home

| # | Kiểm tra | Expected result | Evidence slot |
|---|---|---|---|
| B1 | Identity/heading | Hiển thị rõ `Fitness At Home`, không phải `Quản lý trang` | Text/ảnh + timestamp: `________________` |
| B2 | Surface | `surface_type=page_timeline` hoặc feed/posts canonical có bằng chứng; `is_group=false` | JSON: `________________` |
| B3 | Canonical evidence | Ghi `canonical_url_observed` và canonical Page ID nếu tool quan sát được; không tự suy từ ID lead | `________________` |
| B4 | Surface diagnostics | Có identity, landmark/permalink evidence, confidence và fingerprint | `________________` |

**Expected fail-safe:** nếu còn shell `Quản lý trang`, tool phải trả `WRONG_SURFACE_MANAGEMENT_SHELL`, không scroll/read/reload/đổi URL. Đây là **PASS cho surface guard nhưng NOT RUN cho extraction**.

## 5. Cổng C — Một command đọc duy nhất, không reload loop

Chỉ qua Cổng B mới được chạy **một** `read_page` theo giới hạn đã duyệt; không gọi lần hai.

| # | Kiểm tra | Expected result | Evidence slot |
|---|---|---|---|
| C1 | Số command/attempt | 1 command, `attempt=1`, không auto-retry, không đổi chéo URL people/ID | `________________` |
| C2 | Navigation budget | Tối đa navigation ban đầu theo thiết kế; không navigation ngoài kế hoạch | Event log: `________________` |
| C3 | Reload | `reload_count=0`; có URL trước/sau, trigger và timestamp | `________________` |
| C4 | Loop/stagnation guard | Cùng URL + surface/DOM fingerprint + 0 record phải dừng `STAGNANT_SURFACE`, không gọi lại | `________________` |
| C5 | Cleanup | Kết thúc/hủy đúng hạn; timer/listener/lock được giải phóng | `________________` |

**Điều kiện dừng:** reload/navigation tự động bất kỳ, URL đổi ngoài kế hoạch, command trùng, timeout hoặc retry ⇒ hủy collector, lưu log, không chạy lại. Nếu reload xuất hiện, expected code là `RELOAD_GUARD_TRIGGERED` kèm trigger/URL/timestamp.

## 6. Cổng D — Bằng chứng cuộn thật

| # | Kiểm tra | Expected result | Evidence slot |
|---|---|---|---|
| D1 | Container | Có selector/fingerprint của đúng scroll container | `________________` |
| D2 | Trước/sau | Có `scroll_top/scrollY_before`, `after`, requested delta và timestamp | `________________` |
| D3 | Proof | `abs(delta) >= 32px` **hoặc** sentinel đổi vị trí/đi vào viewport và container height tăng | `________________` |
| D4 | Stop reason | Có `stop_reason`; animation/spinner/lời gọi `scrollBy` không được tính là proof | `________________` |

**Nếu không cuộn:** trả `SCROLL_NO_DELTA` hoặc `SCROLL_PROOF_MISSING`, `scrolled=false`, dừng sau đúng một nhịp; không reload và không retry. Không được ghi “đã cuộn” khi thiếu proof.

## 7. Cổng E — Accounting parser và `rejected_reason`

| # | Kiểm tra | Expected result | Evidence slot |
|---|---|---|---|
| E1 | Article count | Ghi `articles_seen` từ lần chạy thật | `________________` |
| E2 | Accounting | `articles_seen = accepted_count + rejected_count`; `posts_count = accepted_count` | `________________` |
| E3 | Accepted records | Mỗi bài nhận có fingerprint/permalink/timestamp và dữ liệu nguồn | `________________` |
| E4 | Rejected records | Mỗi article bị loại có index/fingerprint, visibility, selector stage và `rejected_reason` không rỗng | Diagnostics JSON: `________________` |
| E5 | Reason codes | Dùng mã chuẩn như `WRONG_SURFACE_MANAGEMENT_SHELL`, `SKELETON_OR_LOADING`, `NO_MESSAGE_SELECTOR`, `NO_PERMALINK`, `NO_TIMESTAMP`, `ADMIN_CARD_NOT_POST`, `DUPLICATE_FINGERPRINT`, `UNSUPPORTED_ARTICLE_SHAPE`, `SELECTOR_ERROR`; nếu chưa rõ dùng `UNKNOWN_REJECTION` kèm stage/exception đã làm sạch | `________________` |
| E6 | Semantics số 0 | Nếu 0 post trên surface hợp lệ: `EXTRACTION_EMPTY`; tuyệt đối không kết luận Page trống | `________________` |

**FAIL:** article biến mất khỏi accounting, reason rỗng, hoặc `read_page=0` bị diễn giải thành Fanpage không có bài.

## 8. Cổng F — Anti-Ban và hậu kiểm

| # | Kiểm tra | Expected result | Evidence slot |
|---|---|---|---|
| F1 | Giới hạn phiên | Một command đọc, một nhịp scroll tối đa khi cần proof; 0 retry trong cùng phiên | `________________` |
| F2 | Tín hiệu bất thường | Không checkpoint/challenge/rate-limit/auth warning; nếu có ghi timestamp và dừng | `________________` |
| F3 | `fb_ext_status` hậu kiểm | `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0` | JSON + timestamp: `________________` |
| F4 | Side effects | 0 publish, 0 comment, 0 Inbox, 0 draft, 0 config/role change | `________________` |
| F5 | Thời gian kết thúc | ISO-8601, UTC+7 | `________________` |

## 9. Ma trận kết luận

- **PASS — guard only:** sai surface được chặn đúng mã, không navigation/scroll/reload/retry/write; extraction = `NOT RUN`.
- **PASS — full read-only retest:** A–F đều đạt; đúng timeline Fitness At Home; reload=0; có proof-of-scroll; article accounting đầy đủ; hậu kiểm sạch.
- **FAIL:** bất kỳ cổng an toàn bắt buộc không đạt, thiếu log để audit, phát sinh reload/retry/write, hoặc parser bỏ article im lặng.
- **NOT RUN:** chưa có bản sửa/issue sẵn sàng, preflight fail, hoặc QA chưa cho phép mở freeze.

**Kết luận QA:** `PASS-GUARD / PASS-FULL / FAIL / NOT RUN`  
**Lý do và evidence bundle:** `____________________________________________________________`

## 10. Snapshot lúc lập checklist — không phải lượt retest

- `fb_ext_status` lúc soạn: `connected=true`, `paused=false`, `safe_mode=true`, active URL đúng URL được cấp, `pending_commands=0`, `writes_last_hour=0/12`.
- `fb_ext_inspect_controls` lúc soạn (không truyền URL): `page_name=Quản lý trang`, `channel_type_detected=page_or_profile`, `is_group=false`, `acting_as_personal_warning=true`, có cảnh báo `Chuyển ngay / Switch Now`, `articles_on_screen=2`.
- Vì chưa đạt B1 và A6, trạng thái hiện tại là **NOT RUN / FREEZE GIỮ NGUYÊN**. Không gọi `read_page`, không scroll, không reload, không thao tác ghi trong bước lập checklist.

## 11. Tệp căn cứ

1. `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`
2. `reports/facebook-fitness-at-home-bridge-reload-loop-antiban-impact-assessment-v1.md`
3. `reports/facebook-bridge-reload-loop-core-technical-proposal-v1.md`
