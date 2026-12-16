# Đánh giá tác động Anti-Ban của lỗi Bridge reload lặp — Fitness At Home

- **Phiên bản:** v1.0
- **Mã đánh giá:** `FB-FAH-BRIDGE-RELOAD-LOOP-ANTIBAN-V1`
- **Phạm vi:** read-only; đánh giá từ hồ sơ tái hiện đã có, không chạy Facebook, không retry, không reload, không scroll, không điều hướng, không đăng/bình luận/Inbox và không đổi cấu hình.
- **Kênh/URL:** Fitness At Home; `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`
- **ID lead:** `100090963493728` (chưa xác minh là canonical Page ID).
- **Múi giờ hồ sơ nguồn:** Asia/Bangkok (UTC+7).
- **Nguồn chính:** `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`; các ledger được dẫn trong hồ sơ đó.

## 1. Kết luận điều hành

Đã có bằng chứng định tính về tải/reload lặp và không thấy cuộn xuống, nhưng **CHƯA CÓ DỮ LIỆU định lượng về số lần, tần suất, thời lượng hoặc nguyên nhân reload**. Do đó không được gán mức độ Anti-Ban bằng con số, không được tuyên bố đã có rate-limit/cảnh báo/khóa tài khoản. Reload/read lặp là rủi ro vận hành không cần thiết vì có thể tạo thêm request, tín hiệu tự động hóa và tải lặp; biện pháp an toàn hiện tại là giữ freeze, không retry.

Tình trạng an toàn cuối hồ sơ nguồn: `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0/12`; không có bằng chứng thao tác ghi Facebook trong bước đánh giá này.

## 2. Bằng chứng có thể dùng để đánh giá Anti-Ban

| Dữ kiện | Bằng chứng/thời điểm | Ý nghĩa | Giới hạn |
|---|---|---|---|
| Bridge sống, Safe Mode bật, không lệnh chờ, ghi `0/12` | Hồ sơ nguồn, các mốc `2026-11-28T04:00:59+07:00`, `04:06:25.2512776+07:00`, `04:07:12+07:00` | Không thấy write-side effect tại các mốc đã ghi | Không đo được request/reload phía trình duyệt |
| Chủ nhóm quan sát tab load/reload liên tục, không thấy cuộn | Trước freeze; ghi tại `2026-11-28T04:06:25.2512776+07:00` | Có tín hiệu tái hiện thực tế ở mức quan sát người vận hành | Không có screen recording, navigation event, reload counter hay tần suất |
| `DOM=2 article`, `read_page=0`, shell `Quản lý trang` | Các mốc `04:00:59` và `04:02:46` | Collector có trạng thái bất nhất; retry có nguy cơ lặp trên sai surface | Không chứng minh 2 article là bài thật, cũng không chứng minh Page trống |
| Freeze không retry/read/scroll/reload chủ động | `retry-freeze-ledger`, đóng dấu `04:06:25.2512776+07:00` | Giảm phơi nhiễm sau khi phát hiện lỗi | Không hoàn nguyên được tải đã phát sinh trước freeze |

**Số lần reload/tần suất:** `CHƯA CÓ DỮ LIỆU`. Không có bằng chứng hợp lệ để điền số lần hoặc số reload/phút.

## 3. Phân loại tác động Anti-Ban

- **Tác động đã quan sát:** trình duyệt có biểu hiện load/reload lặp theo quan sát chủ nhóm; không thấy cuộn thật. Đây là tín hiệu lỗi luồng, không phải bằng chứng về hình phạt của Facebook.
- **Tác động có thể xảy ra:** request/navigation dư thừa; lặp cùng URL hoặc cùng DOM fingerprint; tăng tải và dấu vết tự động hóa; kéo dài phiên đọc và làm sai lệch kiểm thử.
- **Tác động chưa đo được:** tổng request, navigation/reload, HTTP status, redirect, retry nội bộ, thời lượng, khoảng cách giữa các lần, scroll delta, rate-limit/challenge/cảnh báo, ảnh hưởng tài khoản/Page.
- **Mức đánh giá:** **RỦI RO TIỀM ẨN — KHÔNG ĐỊNH LƯỢNG**. Không dùng nhãn “cao/thấp” như kết luận nền tảng khi chưa có telemetry.
- **Phân biệt quan trọng:** `writes_last_hour=0/12` chỉ cho thấy không có lượt ghi theo bộ đếm Bridge; không phải số request đọc và không phải thước đo Anti-Ban đầy đủ.

## 4. Ngưỡng dừng bắt buộc

Giữ retry đóng băng và dừng ngay lượt kiểm thử nếu xảy ra **một** điều kiện sau:

1. Không xác nhận được heading/identity **Fitness At Home** và đúng vùng feed/timeline; nếu còn `Quản lý trang` thì không đọc tiếp.
2. Có bất kỳ reload/navigation tự động nào trong command (`reload_count > 0`), hoặc URL đổi ngoài kế hoạch.
3. `scrollY_after <= scrollY_before`, không có delta document height/target container, hoặc telemetry cuộn bị thiếu — trả `SCROLL_NO_DELTA`/`SCROLL_PROOF_MISSING`, không retry.
4. `0 record` đi cùng DOM fingerprint/heading không đổi, hoặc parser không trả `rejected_reason` cho từng article.
5. `pending_commands != 0`, `paused=true`, Safe Mode không bật, hoặc bộ đếm ghi tăng khỏi `0`; không thực hiện tiếp.
6. Xuất hiện checkpoint/challenge/rate-limit, lỗi xác thực hoặc tín hiệu cảnh báo bất thường; ghi nhận timestamp rồi dừng, không tự xử lý bằng retry.
7. Telemetry không có `command_id`, URL trước/sau, trigger và timestamp đủ để audit.

Các ngưỡng trên là **cổng an toàn**, không phải số liệu đã quan sát trong lần lỗi cũ.

## 5. Tiêu chí an toàn cho một lượt kiểm thử lại read-only

Chỉ được mở lại kiểm thử sau khi Javis Core xác nhận bản sửa và có telemetry:

- Preflight: `connected=true`, `paused=false`, `safe_mode=true`, `pending=0`, `writes=0`; ghi phiên bản Bridge, command ID, URL/ID và timestamp UTC+7.
- Chỉ dùng URL/ID mục tiêu; không retry chéo URL. Inspect trước phải chứng minh heading **Fitness At Home**, đúng surface feed/timeline và `is_group=false`; còn shell quản trị thì dừng.
- Một command đọc duy nhất; **không tự retry**. Telemetry phải ghi reload/navigation count, trigger, URL trước/sau, timestamp, `scrollY_before/after`, document height, target container và `stop_reason`.
- Thành công tối thiểu: reload count `=0`; cuộn có bằng chứng delta dương hoặc trả mã dừng rõ ràng; mỗi article được nhận thành post record hoặc có `rejected_reason` cụ thể; `0 post` phải ghi `EXTRACTION_EMPTY`, không suy Page trống.
- Hậu kiểm: `pending=0`, `writes=0`, không có publish/comment/Inbox/config change. Nếu một cổng thất bại, lưu log và dừng, không lặp lại trong cùng phiên.

## 6. Telemetry Javis Core cần bổ sung để định lượng Anti-Ban

`command_id`; `navigation_start/end`; URL trước/sau; `performance.navigation.type`; trigger; reload count và timestamp từng reload; retry count; request/response status nếu có thể thu ở lớp Bridge; khoảng cách thời gian giữa sự kiện; scroll position/height trước-sau; DOM fingerprint; challenge/rate-limit signal; và trạng thái Safe Mode/pending/writes trước-sau. Không cần log dữ liệu riêng tư ngoài mức cần để chẩn đoán.

## 7. Bàn giao

- **Trạng thái:** ĐỦ CĂN CỨ ĐỂ GIỮ FREEZE VÀ ESCALATE; **CHƯA ĐỦ ĐỂ ĐỊNH LƯỢNG MỨC PHƠI NHIỄM**.
- **Căn cứ ghép issue:** hồ sơ tái hiện v1 và các ledger được dẫn ở trên.
- **Khuyến nghị:** Javis Core ưu tiên circuit breaker reload, cổng sai surface, proof-of-scroll và `rejected_reason`; chỉ sau đó mới chạy một lượt read-only theo checklist mục 5.
- **Không thực hiện:** không chạy Facebook và không tạo thêm tải trong lượt này.
