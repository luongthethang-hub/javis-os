# Kiểm định độc lập cổng publish-ready — `facebook-growth-leadership-1656`

- **Mã việc:** `FB-GL-1656-QA-PRG`
- **Phiên bản QA:** v1.0
- **Đầu ra được kiểm:** `reports/facebook-growth-leadership-1656-publish-readiness-gate-v1.md` v1.0
- **Người kiểm:** Kiểm định vận hành độc lập; không tạo đầu ra được kiểm.
- **Người nghiệm thu độc lập biên bản:** Trưởng nhóm Chăm sóc Facebook.
- **Phạm vi quyền:** chỉ đọc và đối chiếu artifact trong workspace; không truy cập/chọn Page, không đăng, gửi, lên lịch, chi tiền, đổi cấu hình/quyền hoặc ghi registry.
- **Tiêu chí chốt:** tám cổng Page, Quyền, Nội dung, Asset, Lịch, Playbook, Đo lường và QA toàn batch chỉ được PASS cho xuất bản khi có bằng chứng quan sát được đầy đủ; thiếu bằng chứng là NOT CHECKED, sai điều kiện là FAIL.
- **Trạng thái biên bản:** **CHỜ NGHIỆM THU**.

## 1. Bằng chứng và mức bằng chứng

| ID | Nguồn đọc trực tiếp | Quan sát dùng để chấm | Mức |
|---|---|---|---|
| EV-01 | `publish-readiness-gate-v1.md` v1.0 | Báo cáo tự chấm 0/8 cổng đầy đủ, không tạo gói A1 | E1 |
| EV-02 | `channel-registry-v1.md` v1.0 | Bốn Page lead thiếu URL/ID/quyền/Insights; PHỔ CẬP AI là Group; hai tuyến được mô tả, không có Page đủ điều kiện | E1 |
| EV-03 | `page-selection-matrix-v1.md` v1.0 | Không ứng viên nào đủ C1–C7; không chọn Page | E1 |
| EV-04 | `page-content-insights-audit-v1.md` v1.0 | Không selected Page, post evidence, Insights/Ads hoặc baseline số | E1 |
| EV-05 | `content-community-exercise-v1.md` v1.0 | Không có caption hoàn chỉnh, creative/manifest quyền, lịch thật, SLA/kênh riêng; chỉ có khung | E1 |
| EV-06 | `pilot-measurement-plan-v2.md` v2.0 | Phương pháp baseline/KPI/D+1/D+7 có mô tả; Page, baseline, post, SLA và kết quả thật NOT CHECKED | E1 |
| EV-07 | `channel-measurement-independent-qa-v1.md` v1.0 | QA trước chỉ bao phủ Kênh/Đo lường có giới hạn; runtime và batch publish-ready chưa được kiểm | E1 |
| EV-08 | Đối chiếu EV-01…EV-07 | Không có batch đủ điều kiện để chuyển sang xin duyệt A1 hoặc xuất bản | E3 |

> E1 ở đây là đã đọc trực tiếp nội dung artifact, không phải xác nhận độc lập rằng các lời gọi live được artifact kể lại đã xảy ra. Runtime Facebook độc lập không chạy trong bước này.

## 2. Kết quả tám cổng

| # | Cổng / phiên bản | Đầu vào | Kỳ vọng quan sát được | Thực tế quan sát | Bằng chứng | Kết quả |
|---|---|---|---|---|---|---|
| 1 | Page | Registry v1, matrix v1 | Có đúng node Page, canonical URL và Page ID | Bốn lead chỉ có tên; không URL/ID; PHỔ CẬP AI xác định là Group nên không hợp lệ cho pilot Page | EV-02, EV-03 | **NOT CHECKED** |
| 2 | Quyền | Registry v1, audit v1 | Capability `view/insights/publish/moderate/inbox` được xác minh riêng theo nhu cầu | Graph API được báo chưa nối Page; Bridge không trả selected Page/capability | EV-02, EV-04 | **NOT CHECKED** |
| 3 | Nội dung | Exercise v1 | Hai caption A/B hoàn chỉnh, đúng một Page/brand, factual source còn hiệu lực và chỉ đổi một biến | Không có caption hoàn chỉnh; để trống có chủ đích vì thiếu Page/brand/audit | EV-05 | **NOT CHECKED** |
| 4 | Asset | Exercise v1 | Creative hoàn chỉnh, manifest nguồn/quyền/model release, hash/version và duyệt brand | Chỉ có checklist; asset và quyền xuất bản thật chưa có | EV-05 | **NOT CHECKED** |
| 5 | Lịch | Exercise v1, measurement v2 | Ngày/giờ thật dựa Insights, điều kiện A/B tương đương, người trực và SLA | Chỉ có D0–D7 tương đối; không ngày/giờ, người trực hoặc SLA đã khóa | EV-05, EV-06 | **NOT CHECKED** |
| 6 | Playbook | Exercise v1 | FAQ/chính sách đã xác minh, kênh riêng, escalation matrix, SLA và người trực | Khung phân loại có kiểm soát an toàn, nhưng dữ kiện vận hành, kênh riêng, SLA và người trực đều thiếu | EV-05 | **NOT CHECKED** cho publish-ready |
| 7 | Đo lường | Measurement v2, audit v1 | Baseline 28 ngày có nguồn/version và số thật, organic/paid tách riêng, KPI D+1/D+7 khóa trước | Công thức và cửa sổ có; Page/baseline/post/SLA/kết quả đều N/A/NOT CHECKED | EV-04, EV-06 | **NOT CHECKED** cho publish-ready |
| 8 | QA toàn batch | QA Kênh/Đo lường v1 | Người độc lập kiểm đầy đủ copy, asset, lịch, playbook, quyền và đo trên một batch tồn tại | QA cũ chỉ chấm Kênh/Đo lường có giới hạn; batch publish-ready chưa tồn tại | EV-07 | **NOT CHECKED** |

**Tổng:** PASS `0/8`; FAIL `0/8`; NOT CHECKED `8/8`. Không quan sát thấy cổng nào có bằng chứng đủ để ghi ĐẠT cho xuất bản. Không ghi FAIL vì vấn đề chính là đầu vào/batch chưa tồn tại hoặc chưa được xác minh, không phải một batch hoàn chỉnh đã được chạy và cho kết quả sai.

## 3. Đối chiếu kết luận của báo cáo nguồn

- Kết luận `0/8 cổng đạt đầy đủ`, `NOT PUBLISH-READY` và không tạo gói A1 là **phù hợp với artifact đã đọc** (E3 từ EV-01…EV-07).
- Hai hàng Playbook và Đo lường trong báo cáo nguồn dùng nhãn `PASS có giới hạn / PASS phương pháp`; nhãn này chỉ đúng cho **phương pháp/khung**, không phải kết quả cổng publish-ready. Khi chuẩn hóa đúng bộ ba được yêu cầu, cả hai cổng là **NOT CHECKED**.
- Dòng `safe_mode=true`, `writes_last_hour=0` là nội dung đọc trực tiếp trong các báo cáo nguồn (E1); bước QA này không tái chạy live, nên xác nhận runtime độc lập là E0/NOT CHECKED.
- Ngày phiên bản `28/11/2026` được đọc từ artifact nhưng không được đối chiếu với đồng hồ hệ thống trong bước này; không dùng ngày đó làm bằng chứng về tính mới.

## 4. Lỗi chặn, chủ xử lý, thử lại và quay về

| Lỗi chặn | Chủ xử lý | Điều kiện thử lại | Quay về quy trình trước |
|---|---|---|---|
| Thiếu Page URL/ID và capability đúng nhu cầu | Kênh & Kết nối | Nguồn first-party chỉ đọc xác nhận node Page, URL/ID và capability riêng | Giữ registry ở mức lead; không chọn Page/pilot |
| Thiếu audit nội dung, brand/FAQ/chính sách và copy A/B | Nội dung & Cộng đồng | Có Page đã xác minh, audit bài thật và nguồn brand/factual hiện hành | Chỉ giữ khung nội bộ; không tái dùng nháp chung |
| Thiếu creative và manifest quyền | Nội dung & Cộng đồng | Có file cuối, nguồn/quyền/model release, hash/version và duyệt brand | Không dùng wireframe/rehearsal để xuất bản |
| Thiếu lịch giờ thật, người trực, SLA, kênh riêng | Nội dung & Cộng đồng + Đo lường | Khóa lịch từ Insights và lịch trực/SLA/escalation đã duyệt | Không lên lịch, không hứa SLA, không trả lời khách |
| Thiếu baseline/post/Insights/Ads đúng Page | Đo lường | Export 28 ngày có timestamp, timezone, metric/version; organic/paid tách riêng | Ghi N/A/NOT CHECKED; không tuyên bố tăng trưởng |
| Chưa có batch để QA đầy đủ | Kiểm định độc lập | Có trọn copy, asset, lịch, playbook, quyền và kế hoạch đo cùng phiên bản | Duy trì quy trình chỉ đọc/soạn nháp; không mở rộng tự động hóa |

## 5. Bàn giao cổng nghiệm thu

| Mã việc | Đầu ra/phiên bản | Từng tiêu chí | Bằng chứng | Kết quả từng tiêu chí | Trạng thái | Lỗi còn lại / điều kiện thử lại |
|---|---|---|---|---|---|---|
| `FB-GL-1656-QA-PRG` | `reports/facebook-growth-leadership-1656-publish-readiness-independent-qa-v1.md` v1.0 | 8 cổng tại §2 | EV-01…EV-08 | 0 PASS, 0 FAIL, 8 NOT CHECKED; kết luận NOT PUBLISH-READY được ủng hộ ở E3 | **CHỜ NGHIỆM THU** | Mở lại theo §4; sau khi đủ toàn bộ artifact cùng phiên bản phải QA độc lập lại trước khi lập một gói A1 |

**Phần đã kiểm:** nội dung và tính nhất quán của bảy artifact được liệt kê tại §1; trạng thái tám cổng trên bằng chứng tĩnh.  
**Phần chưa kiểm:** lời gọi Facebook live độc lập, quyền/capability tài khoản thật, batch xuất bản, mọi thao tác runtime, D+1/D+7 và kết quả tăng trưởng.  
**Kiến nghị:** giữ **NOT PUBLISH-READY**, không đăng/gửi/lên lịch/chi tiền/mở quyền và không tạo gói xin duyệt A1 cho tới khi 8/8 cổng có bằng chứng. Đây là kiến nghị kiểm định, không phải phê duyệt.