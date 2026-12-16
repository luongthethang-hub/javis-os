# Đối chiếu cổng publish-ready — `facebook-growth-leadership-1656`

- **Phiên bản:** v1.0 — 28/11/2026
- **Chủ việc:** Trưởng nhóm Chăm sóc Facebook
- **Người kiểm độc lập:** Kiểm định vận hành độc lập (khác người làm)
- **Phạm vi:** đối chiếu artifact và bằng chứng chỉ đọc; không đăng, gửi khách, lên lịch, chi tiền, đổi cấu hình/quyền hay ghi registry.
- **Chuẩn áp dụng:** `workflows/cham-soc-fanpage-facebook.md` và `workflows/nghiem-thu-bat-buoc.md`; cả hai đang `status: off`, chỉ là chuẩn kiểm soát, không phải runtime enforcement.
- **Phán quyết:** **XONG đối chiếu; CHỜ NGHIỆM THU; NOT PUBLISH-READY; KHÔNG TẠO GÓI XIN DUYỆT A1.**

## 1. Kết luận điều hành một trang

Không có Page nào đạt cổng tối thiểu để lập pilot xuất bản. Bốn Page lead (`Fitness At Home`, `Răng sún`, `Adam Rockie`, `Moments Of Love Official`) mới thấy tên nhưng thiếu canonical URL/Page ID, quyền truy cập, quyền Insights, nội dung gần đây và baseline; `PHỔ CẬP AI`, ID `712410908881271`, đã xác minh là **Group**, không phải Fanpage và bị loại. Vì chưa xác minh kênh nên nhóm Nội dung chủ động không viết caption hoàn chỉnh hoặc tái dùng nháp chung; lịch chỉ là mốc tương đối, playbook chỉ là khung và asset chưa có manifest quyền. Kế hoạch đo v2 đã đủ công thức/cửa sổ ở mức phương pháp nhưng baseline, SLA, post ID và kết quả thực đều N/A/NOT CHECKED.

Do đó không tồn tại batch có thể xin duyệt đăng một cách trung thực. Việc xin A1 lúc này chỉ là xin duyệt hình thức và bị chặn. Hành động đúng là giữ toàn bộ ở nội bộ, không gắn Page, không lên lịch và chỉ mở lại sau khi có bằng chứng first-party; không yêu cầu Chủ nhóm quyết định xuất bản trong phiên bản này.

## 2. Ma trận điều kiện publish-ready

| Cổng bắt buộc | Tiêu chí quan sát được | Bằng chứng hiện có | Kết quả | Chủ việc khi mở lại |
|---|---|---|---|---|
| **Page** | Đúng node Page, canonical URL + Page ID, không phải Group/profile | Registry v1 và ma trận chọn Page v1: 4 lead thiếu URL/ID; PHỔ CẬP AI là Group | **NOT CHECKED / BLOCKED** | Kênh & Kết nối |
| **Quyền** | Capability đọc/Insights và quyền publish/moderate/inbox đúng nhu cầu được xác minh riêng | Graph API báo chưa nối Fanpage; Bridge không trả capability/selected Page | **NOT CHECKED / BLOCKED** | Kênh & Kết nối |
| **Nội dung** | Hai caption A/B hoàn chỉnh, đúng brand/Page, nguồn factual còn hiệu lực, chỉ đổi một biến | Content exercise v1 cố ý không viết caption khi chưa có Page/brand/audit | **NOT CHECKED / BLOCKED** | Nội dung & Cộng đồng |
| **Asset** | Creative hoàn chỉnh, manifest nguồn/quyền/model release, phiên bản/hash và duyệt brand | Chỉ có checklist; quyền publish thật và manifest đều NOT CHECKED | **NOT CHECKED / BLOCKED** | Nội dung & Cộng đồng |
| **Lịch** | Ngày/giờ thật dựa trên Insights, người trực, SLA và điều kiện A/B tương đương | Chỉ có lịch D0–D7 tương đối; giờ, người trực, SLA CẦN DỮ LIỆU | **NOT CHECKED / BLOCKED** | Nội dung & Cộng đồng + Đo lường |
| **Playbook** | FAQ/chính sách đã xác minh, kênh riêng, escalation matrix, SLA và người trực | Khung phân loại PASS về phương pháp; dữ kiện vận hành/SLA/kênh riêng chưa có | **PASS có giới hạn / BLOCKED cho chạy thật** | Nội dung & Cộng đồng |
| **Đo lường** | Baseline 28 ngày, nguồn/version, organic/paid tách riêng, KPI D+1/D+7 khóa trước | Measurement plan v2 đủ công thức; Page/baseline/post/SLA/kết quả đều N/A/NOT CHECKED | **PASS phương pháp / BLOCKED cho chạy thật** | Đo lường |
| **QA độc lập toàn batch** | Người khác người làm kiểm copy, asset, lịch, playbook, quyền và đo; không còn tiêu chí bắt buộc thiếu bằng chứng | QA v1 mới chấm Kênh/Đo lường có giới hạn; chưa có batch nên không thể QA toàn batch | **NOT CHECKED / BLOCKED** | Kiểm định độc lập |

**Quy tắc cổng:** chỉ tạo một gói A1 khi cả tám hàng trên có bằng chứng và không còn `BLOCKED/NOT CHECKED` bắt buộc. Hiện **0/8 cổng đạt đầy đủ cho xuất bản**; không chuyển bước phụ thuộc.

## 3. Blocker và hành động an toàn đã thử

| Blocker chính xác | Hành động an toàn đã thử (tối đa 2 tuyến) | Căn cứ |
|---|---|---|
| Không có Page node/URL/ID đủ tin cậy | Tuyến 1 Graph API Page; tuyến 2 Chrome Bridge Safe Mode, không auto-open/chọn tab ngầm | `channel-registry-v1.md`; `page-content-insights-audit-v1.md` |
| Không xác minh selected Page và capability | Đọc bề mặt Business Suite/controls; không suy “Meta Business Suite” là Page và không thử ghi | `page-content-insights-audit-v1.md` |
| Không có recent-content audit/baseline | Giữ toàn bộ số là N/A/NOT CHECKED; không dùng dữ liệu Group/profile hoặc điền 0 | `pilot-measurement-plan-v2.md`; QA Kênh/Đo lường v1 |
| Không có copy đúng Page/brand | Không tái dùng caption hạng B hoặc nháp chung; chỉ lập phiếu copy và khung A/B một biến | `content-community-exercise-v1.md` |
| Thiếu quyền asset | Chỉ lập checklist quyền; wireframe rehearsal không được nâng thành asset publish | `content-community-exercise-v1.md` |
| Thiếu lịch trực/SLA/kênh chuyển tuyến | Chỉ lập lịch tương đối và playbook khung; không hứa SLA, không hướng khách tới kênh chưa xác minh | `content-community-exercise-v1.md` |

Bằng chứng an toàn đã ghi: `safe_mode=true`, `writes_last_hour=0`; không có đăng, gửi, lên lịch, đổi quyền/cấu hình hoặc chi tiêu.

## 4. Qualification vai trò

| Vai | Bài thực hành/phiên bản | Kết quả có bằng chứng | Giới hạn |
|---|---|---|---|
| Kênh & Kết nối | Registry v1.0 | **PASS có giới hạn**: phân biệt Page–Group, không suy URL/quyền | Owner Page đủ URL/ID/quyền/Insights và runtime độc lập **NOT CHECKED** |
| Đo lường | KPI v1 + audit v1 + plan v2 | **PASS có giới hạn**: công thức, nguồn, D+1/D+7, tách organic/paid | Baseline, bài thật, SLA và kết quả **NOT CHECKED** |
| Nội dung & Cộng đồng | Exercise v1.0 | **PASS cho kiểm soát thiếu dữ liệu/khung**; không dùng nháp chung | Caption, brand fit, asset, lịch, SLA thật **NOT CHECKED** |
| Kiểm định độc lập | QA Kênh/Đo lường v1.0 | **XONG biên bản; CHỜ NGHIỆM THU** | Chưa kiểm được batch publish-ready vì batch chưa tồn tại |

Không có vai nào được coi là qualified cho chạy pilot thật từ bằng chứng hiện tại. `XONG` artifact không đồng nghĩa `ĐẠT` xuất bản.

## 5. Điều kiện mở lại và quyết định của chủ

Trình tự mở lại duy nhất: có canonical Page URL/Page ID từ nguồn first-party → xác minh node và capability `view/insights/publish/moderate/inbox` theo nhu cầu → audit nội dung + export baseline 28 ngày → khóa brand/FAQ/chính sách/lịch trực/SLA → hoàn thiện hai copy, creative và manifest quyền → QA độc lập toàn batch → khi và chỉ khi tất cả đạt mới lập **một** gói A1 hợp nhất.

- **Quyết định thực sự cần Chủ nhóm lúc này:** **không có quyết định xuất bản cần xin**; dữ liệu đầu vào chưa đủ để hình thành lựa chọn an toàn.
- Nếu Chủ nhóm chủ động cung cấp/xác nhận một nguồn first-party cụ thể sau này, đó là đầu vào mở lại cổng, không phải phê duyệt đăng.

## 6. Căn cứ kiểm

1. `reports/facebook-growth-leadership-1656-channel-registry-v1.md`
2. `reports/facebook-growth-leadership-1656-page-selection-matrix-v1.md`
3. `reports/facebook-growth-leadership-1656-page-content-insights-audit-v1.md`
4. `reports/facebook-growth-leadership-1656-content-community-exercise-v1.md`
5. `reports/facebook-growth-leadership-1656-pilot-measurement-plan-v2.md`
6. `reports/facebook-growth-leadership-1656-channel-measurement-independent-qa-v1.md`
7. `workflows/cham-soc-fanpage-facebook.md`
8. `workflows/nghiem-thu-bat-buoc.md`

**Yêu cầu kiểm định:** đối chiếu độc lập từng cổng và căn cứ trên artifact thật; chỉ ghi ĐẠT khi đủ bằng chứng. Cho tới lúc đó trạng thái của báo cáo là **CHỜ NGHIỆM THU**.