# Quy trình và checklist nghiệm thu — Fanpage Fitness At Home

- **Phiên bản:** v1.0 — 28/11/2026
- **Mã bước:** `FB-FAH-PROCESS-ACCEPTANCE-V1`
- **Phạm vi:** trích xuất chuẩn Fanpage và nghiệm thu hiện có; lập checklist đầu ra, bằng chứng bắt buộc và cổng an toàn. Chỉ đọc/ghi artifact nội bộ; không đăng, gửi, lên lịch, đổi quyền/cấu hình hoặc ghi Sổ kênh.
- **Kênh mục tiêu duy nhất:** `Fitness At Home`.
- **Loại trừ tuyệt đối:** Group **PHỔ CẬP AI** không thuộc mục tiêu, không được dùng làm nguồn, benchmark, baseline, bằng chứng kênh hoặc căn cứ nội dung.
- **Trạng thái:** **XONG artifact; CHỜ NGHIỆM THU**. Workflow hiện `off`; checklist là chuẩn kiểm soát, không phải runtime enforcement.

## 1. Nguồn đã đọc và mức bằng chứng

| ID | Nguồn | Quan sát trực tiếp | Mức |
|---|---|---|---|
| EV-01 | `workflows/cham-soc-fanpage-facebook.md` | Workflow ba bước: phân tích dữ liệu thật → soạn bài 4-1-1 → kiểm chính sách/đối soát; đăng thật cần Layer 0/A1; `status: off` | E1 |
| EV-02 | `workflows/nghiem-thu-bat-buoc.md` | Lập phiếu → kiểm độc lập trên đầu ra thật → tổng hợp phán quyết; không chuyển bước khi tiêu chí bắt buộc thiếu bằng chứng; `status: off` | E1 |
| EV-03 | `reports/hien-chuong-van-hanh-cong-ty-cam-v1.md` | Thang E0–E3, cổng chủ duyệt, mẫu bàn giao và nguyên tắc không vượt quyền | E1 |
| EV-04 | `reports/facebook-growth-leadership-1656-publish-readiness-gate-v1.md` | Tám cổng publish-ready và quy tắc chỉ lập một gói A1 khi đủ bằng chứng | E1 |
| EV-05 | `reports/facebook-growth-leadership-1656-final-independent-acceptance-qa-v1.md` | Mẫu QA tách PASS artifact khỏi NOT CHECKED runtime; người kiểm khác người làm; XONG khác ĐẠT | E1 |
| EV-06 | Skill `meta-cognition-channel-ops` được nạp trong lượt | Bốn pha: registry/status → nguồn lực → kiểm ngữ cảnh/tư cách → thao tác đúng chỗ; thiếu dữ liệu ghi CẦN DỮ LIỆU | E1 |
| EV-07 | `fb_ext_status()` trong lượt | Bridge connected, không pause, `safe_mode=true`, tab đích là URL Fitness At Home, `writes_last_hour=0` | E1 |
| EV-08 | `fb_ext_channel_registry(op=list)` trong lượt | Có một bản ghi `fitness-at-home`, loại `owner_page`, role `owner`, URL `.../100090963493728/`, inbox `asset_id=118197257880664`; đây là bản ghi sổ, chưa tự nó chứng minh capability | E1 |
| EV-09 | `fb_ext_inspect_controls(url=...)` trong lượt | URL đích được nhận diện `page_or_profile`, `is_group=false`, có giao diện “Quản lý trang”, không thấy cảnh báo tư cách cá nhân; chưa chứng minh quyền Insights/publish/moderate/inbox | E1 |

> E1 xác nhận kết quả tool/file vừa đọc. Registry là lời khai cấu hình; capability cụ thể chỉ PASS khi có bằng chứng first-party tương ứng. Không suy `page_or_profile` thành mọi quyền quản trị.

## 2. Quy trình Fanpage được chuẩn hóa cho hồ sơ này

1. **Khóa kênh:** đối chiếu tên, canonical URL, numeric Page ID, loại node và selected Page; không chọn theo tên gần giống.
2. **Khóa quyền theo nhu cầu:** xác minh riêng `view`, `insights`, `publish`, `moderate`, `inbox`; không suy một quyền từ quyền khác.
3. **Thu dữ liệu first-party:** đọc bài thật, Insights/Ads đúng Page và đúng cửa sổ; ghi timezone, thời điểm lấy, phiên bản/export; tách organic/paid.
4. **Phân tích có căn cứ:** xác định winning content, khoảng trống và giả thuyết; mọi claim số có nguồn E1, thiếu thì N/A/NOT CHECKED.
5. **Soạn nội dung:** bản A/B đúng brand, cấu trúc 4-1-1, CTA phù hợp; A/B chỉ đổi một biến; nguồn factual còn hiệu lực.
6. **Khóa asset và cộng đồng:** manifest nguồn/quyền, brand approval, FAQ/chính sách, escalation, người trực và SLA.
7. **Đo lường khóa trước:** baseline 28 ngày; KPI interaction/like/follow; mẫu số, cửa sổ D+1/D+7 và KEEP/ADJUST/STOP.
8. **QA độc lập toàn batch:** người kiểm khác người làm, kiểm trực tiếp copy + asset + lịch + playbook + quyền + kế hoạch đo.
9. **Cổng A1:** chỉ khi tám cổng ở §4 đều PASS mới lập một gói xin chủ duyệt; chưa duyệt thì không đăng/gửi/lên lịch.
10. **Hậu kiểm:** nếu được duyệt và chạy thật ở giai đoạn sau, lưu post ID/URL, log, checkpoint và đối soát side effect; timeout-after-save phải reconcile trước retry.

## 3. Checklist đầu ra và bằng chứng bắt buộc

| # | Đầu ra bắt buộc | Tiêu chí quan sát được | Bằng chứng tối thiểu | Trạng thái v1 |
|---|---|---|---|---|
| 1 | Phiếu định danh kênh | Tên, loại `owner_page`, canonical URL, numeric Page ID; không phải Group/profile | URL first-party + DOM/API xác nhận loại node + timestamp | **PASS có giới hạn**: ID `100090963493728`, `is_group=false`; phân biệt Page/profile ở mức node còn cần củng cố |
| 2 | Ma trận capability | Từng quyền view/insights/publish/moderate/inbox được kiểm riêng | Controls/API/Business Suite đúng asset, timestamp và selected Page | **NOT CHECKED** |
| 3 | Audit bài gần đây | Post URL/ID, ngày giờ, format, hook, CTA, chỉ số có nguồn | Đọc đúng Page hoặc export first-party; không dùng dữ liệu Group | **NOT CHECKED** |
| 4 | Baseline và Insights | 28 ngày, timezone, nguồn/version; organic/paid tách riêng | Export/API đúng Page; công thức và mẫu số tái tính được | **NOT CHECKED** |
| 5 | Brief mục tiêu/brand | Mục tiêu ưu tiên, tệp, trụ cột, giọng, điều cấm, CTA | Tài liệu chủ/brand hiện hành có phiên bản | **NOT CHECKED** |
| 6 | Batch nội dung A/B | Hai caption hoàn chỉnh, 4-1-1, chỉ đổi một biến, claim có nguồn | File phiên bản hóa + mapping nguồn + kiểm chính sách | **NOT CHECKED** |
| 7 | Creative manifest | Asset, nguồn, quyền sử dụng, model release nếu cần, hash/version | File gốc + giấy phép/chấp thuận + brand approval | **NOT CHECKED** |
| 8 | Lịch và playbook cộng đồng | Giờ đăng dựa dữ liệu, người trực, SLA, FAQ, escalation, kênh riêng | Lịch thật + roster + chính sách/FAQ được xác minh | **NOT CHECKED** |
| 9 | Kế hoạch đo khóa trước | KPI, baseline, D+1/D+7, KEEP/ADJUST/STOP | Phiếu đo phiên bản hóa trước pilot | **NOT CHECKED** |
| 10 | Biên bản QA độc lập | Người kiểm khác người làm; từng tiêu chí có nguồn và PASS/NOT CHECKED/FAIL | Bảng QA dẫn file/URL/log thật, ghi E0–E3 | **NOT CHECKED** |
| 11 | Gói A1 hợp nhất | Phạm vi, nội dung, asset, lịch, quyền, rủi ro và hành động chính xác | Một gói duyệt sau khi 1–10 bắt buộc đủ | **BLOCKED** |
| 12 | Log hậu kiểm | Post ID/URL, thao tác, checkpoint, lỗi/reconcile | Log runtime sau phê duyệt và thực thi thật | **NOT CHECKED / chưa đến bước** |

## 4. Tám cổng an toàn publish-ready

| Cổng | Điều kiện PASS | Khi thiếu |
|---|---|---|
| **Page** | Đúng Fanpage, canonical URL + Page ID, loại node xác minh | Dừng; không chọn theo tên |
| **Quyền** | Capability cần dùng được xác minh riêng trên đúng asset | Chỉ đọc; không thử ghi |
| **Nội dung** | A/B đúng brand, factual source, chính sách; một biến | Giữ bản khung nội bộ |
| **Asset** | Manifest quyền + phiên bản/hash + brand approval | Không dùng để xuất bản |
| **Lịch** | Giờ có căn cứ, điều kiện A/B tương đương, người trực/SLA | Không lên lịch |
| **Playbook** | FAQ/chính sách/kênh riêng/escalation đã xác minh | Không hứa SLA, không hướng sai kênh |
| **Đo lường** | Baseline, KPI và D+1/D+7 khóa trước | Không tuyên bố tăng trưởng |
| **QA độc lập** | Người khác người làm kiểm toàn batch, không còn blocker bắt buộc | Không lập gói A1 |

**Quy tắc:** đủ **8/8 PASS** mới được tạo **một** gói A1. `PASS có giới hạn`, `NOT CHECKED` hoặc `BLOCKED` ở cổng bắt buộc đều chặn chuyển bước. Workflow `off` nghĩa là quy tắc hiện được áp thủ công, không được mô tả là guard tự động.

## 5. Cổng nghiệm thu artifact

| Mã | Tiêu chí | Kết quả v1 | Bằng chứng |
|---|---|---|---|
| AC-01 | Có phiên bản, phạm vi và kênh đích duy nhất | **PASS** | Header artifact |
| AC-02 | Group PHỔ CẬP AI bị loại hoàn toàn khỏi căn cứ | **PASS** | Header, §3 |
| AC-03 | Trích đúng hai workflow và trạng thái `off` | **PASS** | EV-01, EV-02 |
| AC-04 | Có checklist đầu ra, tiêu chí và bằng chứng bắt buộc | **PASS** | §3 |
| AC-05 | Có tám cổng an toàn và điều kiện chặn | **PASS** | §4 |
| AC-06 | Phân biệt PASS artifact với runtime/capability NOT CHECKED | **PASS** | §1, §3, §6 |
| AC-07 | Không phát sinh thao tác công khai/cấu hình/sổ kênh | **PASS** cho log lượt này | EV-07; `writes_last_hour=0` |
| AC-08 | Được người khác người làm kiểm độc lập | **NOT CHECKED** | Chờ Kiểm định vận hành độc lập |

## 6. Trạng thái, blocker và điều kiện thử lại

- **PASS:** artifact đã trích quy trình, chuẩn hóa checklist, bằng chứng và cổng an toàn; Bridge sống và Safe Mode; URL đích không phải Group; registry có ID/asset lead.
- **NOT CHECKED:** capability thực, selected Page trong Business Suite, Insights, bài thật, baseline, brand/FAQ, asset rights, lịch/SLA, batch, QA toàn batch và runtime.
- **Blocker:** workflow đều `off`; chưa có bằng chứng first-party đủ để đánh dấu 8/8 cổng publish-ready.
- **Phán quyết:** **CHỜ NGHIỆM THU / NOT PUBLISH-READY**. Không xin A1 hình thức và không chuyển sang đăng/gửi/lên lịch.

## 7. Bàn giao kiểm định

Người kiểm độc lập cần đối chiếu AC-01…AC-08 trực tiếp trên artifact và nguồn EV-01…EV-09; dùng PASS/FAIL/NOT CHECKED kèm E0–E3. Không dùng lời báo của người làm thay cho kiểm tra. Nếu AC-08 hoàn tất, chỉ kết luận chất lượng artifact; không nâng thành quyền xuất bản hoặc runtime enforcement.
