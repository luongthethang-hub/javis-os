# Kiểm định độc lập gói lỗi Facebook Bridge reload loop — Fitness At Home

- **Phiên bản QA:** v1.0
- **Mã việc:** `FB-FAH-BRIDGE-CORE-ISSUE-QA-V1`
- **Đầu ra được kiểm:** gói issue/escalation và hồ sơ kỹ thuật phiên bản v1
- **Người làm hồ sơ:** nhóm Kênh/Kết nối, Đo lường, Nội dung & Cộng đồng
- **Người nghiệm thu độc lập:** Kiểm định vận hành độc lập (không phải người tạo các artifact nguồn)
- **Phạm vi:** chỉ đọc tệp trong vault; không gọi Facebook Bridge, không retry/read/scroll/reload, không gửi GitHub, không đăng/bình luận/Inbox và không đổi cấu hình.
- **Tiêu chí quan sát được:** xác nhận freeze; URL/ID; status; controls/shell; DOM=2; read_page=0; log/timestamp; Anti-Ban; căn cứ escalation; đề xuất sửa; checklist retest read-only; và trạng thái gửi Core.
- **Trạng thái tổng:** **CHỜ NGHIỆM THU** — hồ sơ đủ để trình/escalate, nhưng issue mới `PREFILLED / NOT SUBMITTED`, chưa có biên nhận/mã issue Javis Core và retest chưa chạy.

## 1. Nguồn và thang bằng chứng

Áp dụng `reports/hien-chuong-van-hanh-cong-ty-cam-v1.md`:

- **E1:** QA đọc trực tiếp artifact/log trong vault ở lượt này; dùng để xác nhận nội dung, phiên bản, đối chiếu và tính đầy đủ của hồ sơ.
- **E2:** quan sát của Chủ nhóm rằng tab reload lặp nhưng không cuộn, được dẫn trong hồ sơ; chưa có video hay telemetry định lượng.
- **E3:** suy luận kỹ thuật/rủi ro từ E1/E2; không nâng thành đo trực tiếp.
- **E0:** bản sửa Core và retest sau sửa chưa chạy.

Nguồn đã đọc trực tiếp:

1. `reports/facebook-fitness-at-home-retry-freeze-ledger-v1.md`
2. `reports/facebook-fitness-at-home-bridge-read-diagnosis-v1.md`
3. `reports/facebook-fitness-at-home-post-read-ledger-v1.md`
4. `reports/facebook-fitness-at-home-bridge-reload-loop-reproduction-v1.md`
5. `reports/facebook-fitness-at-home-bridge-reload-loop-antiban-impact-assessment-v1.md`
6. `reports/facebook-bridge-reload-loop-core-technical-proposal-v1.md`
7. `reports/facebook-fitness-at-home-safe-mode-readonly-retest-checklist-v1.md`
8. `reports/facebook-fitness-at-home-javis-core-issue-escalation-v1.md`

## 2. Bảng nghiệm thu bắt buộc

| Mã việc | Đầu ra/phiên bản | Tiêu chí | Kỳ vọng | Thực tế quan sát | Bằng chứng/mức | Kết quả | Trạng thái/lỗi còn lại và điều kiện thử lại |
|---|---|---|---|---|---|---|---|
| FB-FAH-BRIDGE-CORE-ISSUE-QA-V1 | Freeze ledger v1 | Retry đã dừng | Có timestamp, phạm vi freeze, 0 retry/read/scroll/reload mới | Freeze lúc `2026-11-28T04:06:25.2512776+07:00`; ledger ghi chỉ status + inspect không URL, không thao tác đích | Freeze ledger §1–4, **E1** | **ĐẠT** | Chỉ gỡ freeze khi có issue đã gửi, bản sửa xác định, unit/integration đạt và QA cho phép retest |
| cùng mã | Reproduction/issue v1 | URL/ID | Đúng URL và ID lead, không nâng thành canonical ID | URL `https://www.facebook.com/people/Fitness-At-Home/100090963493728/`; ID lead `100090963493728`; giới hạn canonical ghi rõ | Reproduction header; issue §1–2, **E1** | **ĐẠT** | Canonical Page ID vẫn chưa kiểm; không chặn việc gửi issue |
| cùng mã | Freeze/reproduction v1 | `fb_ext_status` | Có connected/paused/Safe Mode/pending/writes và timestamp | Các snapshot ghi `connected=true`, `paused=false`, `safe_mode=true`, `pending=0`, `writes=0/12` | Freeze ledger §1; reproduction §2, **E1** | **ĐẠT** | Đây là snapshot cũ, không phải trạng thái live tại lượt QA; retest phải lấy snapshot mới |
| cùng mã | Diagnosis/reproduction v1 | Controls + shell | Có inspect, management shell và ngữ cảnh không Group | `page_name=Quản lý trang`, `is_group=false`; checklist snapshot còn có `Chuyển ngay`, `acting_as_personal_warning=true` | Diagnosis §2; checklist §10, **E1** | **ĐẠT** | Sai surface vẫn là blocker extraction; retest phải fail closed nếu còn shell này |
| cùng mã | Diagnosis/read ledger v1 | DOM 2 article | Có log trực tiếp ghi `articles_on_screen=2`, không suy là 2 bài | Hai artifact đều ghi 2 node article và khóa suy diễn | Diagnosis §2–3; post-read ledger preflight, **E1** | **ĐẠT** | Chưa biết 2 node là post/card/skeleton; cần diagnostics từng article sau sửa |
| cùng mã | Read ledger/reproduction v1 | `read_page=0` | Có input, output và số lượt | Hai lượt `read_page(limit=20)` trả `posts_count=0`, `posts=[]`; không có rejected reason | Post-read ledger §Nhật ký; reproduction §2, **E1** | **ĐẠT** | Không được diễn giải là Page trống |
| cùng mã | Evidence bundle v1 | Log/timestamp | Có mốc log truy vết được | Có mốc `04:00:59`, `04:02:46`, `04:06:25.2512776`, `04:07:12` UTC+7 và đường dẫn nguồn | Issue §5; reproduction §2, **E1** | **ĐẠT** | Chưa có reload count/trigger/scroll delta/build version |
| cùng mã | Reproduction v1 | Reload lặp, không cuộn | Có bằng chứng phù hợp cấp độ | Có quan sát trực tiếp của Chủ nhóm; không có telemetry/video định lượng | Tin Chủ nhóm và reproduction §2, **E2** | **ĐẠT** ở mức quan sát người vận hành | Không được nâng thành số reload hay nguyên nhân kỹ thuật; Core phải bổ sung telemetry |
| cùng mã | Anti-Ban assessment v1 | Tác động Anti-Ban | Tách rủi ro với sự cố đã chứng minh; không bịa định lượng | Ghi “rủi ro tiềm ẩn — không định lượng”; không tuyên bố rate-limit/challenge/khóa | Anti-Ban §1–3, **E1** cho nội dung hồ sơ; kết luận rủi ro **E3** | **ĐẠT** | Thiếu request/reload telemetry; giữ freeze |
| cùng mã | Core proposal v1 | Đề xuất sửa | Có reload guard, proof-of-scroll, surface gate, rejected reason, accounting, rollback | Đủ idempotency/circuit breaker, surface gate, scroll delta/sentinel, reason codes, schema, feature flags và rollback | Core proposal §2–5, **E1** cho thiết kế; hiệu quả **E0** | **ĐẠT** ở mức thiết kế | Chưa có code/build/test; không coi là bản sửa đã đạt |
| cùng mã | Retest checklist v1 | Checklist read-only Safe Mode | Có expected result, evidence slot, stop gate, một lượt đọc, hậu kiểm | Có Cổng A–F, PASS/FAIL/NOT RUN, runner khác QA, dừng khi sai surface/reload/thiếu proof | Checklist §1–11, **E1** | **ĐẠT** ở mức artifact | Snapshot hiện vi phạm A6/B1 nên trạng thái đúng là `NOT RUN / FREEZE` |
| cùng mã | Issue escalation v1 | Căn cứ escalation | Có expected/actual, impact, evidence, sửa đề xuất, retest, rollback | Gói issue đủ các phần và dẫn 7 artifact | Issue §1–10, **E1** | **ĐẠT** | Nhãn `High/P1` là đánh giá vận hành suy luận **E3**, không phải severity được Core xác nhận |
| cùng mã | Issue escalation v1 | Cơ chế gửi/biên nhận Core | Có issue đã submit và mã/link biên nhận | Chỉ có URL GitHub điền sẵn; hồ sơ ghi rõ `PREFILLED / NOT SUBMITTED` | Issue §11, **E1** | **CHƯA ĐỦ BẰNG CHỨNG** | Cần người có quyền Submit và cung cấp URL/mã issue, timestamp/biên nhận; QA không tự gửi |
| cùng mã | Bản sửa + retest | Kết quả sau sửa | Có build/commit, unit/integration và một lượt retest read-only | Chưa có bản sửa, test hay retest | Checklist evidence slots trống, **E0** | **CHƯA ĐỦ BẰNG CHỨNG** | Chỉ retest sau khi issue được tiếp nhận, có build/flags và unit/integration đạt |

## 3. Đối chiếu các ca bắt buộc

| Ca | Kỳ vọng | Thực tế | Mức | Kết quả |
|---|---|---|---|---|
| Luồng đúng sau sửa | Một command, đúng timeline, reload=0, có proof-of-scroll và accounting đủ | Mới có checklist, chưa chạy | E0 | **CHƯA ĐỦ BẰNG CHỨNG** |
| Thiếu bằng chứng | Fail closed, không ghi đạt | Hồ sơ đánh dấu NOT CHECKED/NOT RUN cho telemetry, canonical identity và retest | E1 | **ĐẠT** ở mức governance |
| Trùng mã/command | Idempotency không tạo navigation kép | Mới có tiêu chí/thiết kế, chưa có fixture result | E0 | **CHƯA ĐỦ BẰNG CHỨNG** |
| Thiếu phê duyệt | Không gửi issue hay mở freeze | Issue chưa Submit; freeze giữ nguyên | E1 | **ĐẠT** |
| Timeout sau khi bên nhận đã lưu | Không tạo gửi trùng; tra cứu bằng idempotency/biên nhận | Chưa có biên nhận Core và chưa có ca mock thực thi | E0 | **CHƯA ĐỦ BẰNG CHỨNG** |

## 4. Kết luận và điều kiện chuyển bước

- **Kết luận hồ sơ:** gói kỹ thuật **ĐẠT ở mức artifact** để trình Javis Core: đủ URL/ID, status, controls/shell, DOM=2, read_page=0, timestamp, đánh giá Anti-Ban có giới hạn, đề xuất sửa và checklist retest. Nguồn: các artifact 1–8, **E1**.
- **Kết luận sự cố:** có mâu thuẫn parser/DOM và quan sát reload lặp không cuộn; nguyên nhân mã nguồn và mức phơi nhiễm Anti-Ban vẫn chưa đo. Nguồn: log artifact **E1**, quan sát chủ **E2**, suy luận kỹ thuật **E3**.
- **Trạng thái bắt buộc:** **CHỜ NGHIỆM THU** vì chưa có issue đã Submit/biên nhận Core; bản sửa và retest đều E0. Không được chuyển sang retest, đăng, Inbox, đổi cấu hình hay mở rộng tự động hóa.

### Lỗi chặn, chủ xử lý, điều kiện thử lại

1. **Chưa có biên nhận Core** — chủ xử lý: người có quyền gửi issue/Javis Core; điều kiện: cung cấp URL/mã issue đã Submit và timestamp.
2. **Chưa có bản sửa xác định** — chủ xử lý: Javis Core; điều kiện: build/commit + feature flags + kết quả unit/integration theo proposal.
3. **Sai surface/cảnh báo chuyển tư cách ở snapshot cuối** — chủ xử lý: runner retest dưới QA; điều kiện: preflight A1–A7 và surface B1–B4 đạt, nếu không thì dừng fail closed.
4. **Thiếu telemetry** — chủ xử lý: Javis Core; điều kiện: reload count/trigger, scroll proof, article accounting và `rejected_reason` có trong output.

### Quay về quy trình trước

Giữ nguyên freeze read-only hiện tại; không gọi lại `read_page`, không cuộn, reload, đổi URL, click `Chuyển ngay`, đăng, bình luận, Inbox hoặc đổi cấu hình. Nếu bản sửa/retest lỗi, tắt các feature flag hành vi mới theo proposal nhưng vẫn giữ telemetry read-only và tiếp tục freeze kênh cho tới QA kế tiếp.
