# Ma trận chọn Page cho pilot — `facebook-growth-leadership-1656`

- **Phiên bản:** v1.0
- **Phạm vi:** chỉ đọc và quyết định nội bộ; không đăng, gửi, lên lịch, chi tiền, đổi quyền/cấu hình hoặc ghi registry.
- **Quy trình đã đọc:** `workflows/cham-soc-fanpage-facebook.md`; `workflows/nghiem-thu-bat-buoc.md` (cả hai đang `status: off`, chỉ dùng làm chuẩn kiểm soát, không coi là runtime enforcement).
- **Chủ việc:** Trưởng nhóm Chăm sóc Facebook.
- **Người kiểm độc lập:** Kiểm định vận hành độc lập; khác người làm.
- **Trạng thái:** **XONG ma trận v1; CHỜ NGHIỆM THU. CHƯA ĐỦ BẰNG CHỨNG để chọn Page/pilot thật.**

## 1. Cổng chọn bắt buộc

Một Page chỉ được đưa vào so sánh và chọn khi đồng thời có bằng chứng first-party cho: (C1) đúng loại **Facebook Page**; (C2) canonical URL và Page ID; (C3) quyền truy cập/role hoặc capability đọc Page; (C4) quyền đọc Insights; (C5) bằng chứng bài gần đây đủ ánh xạ đúng Page; (C6) baseline 28 ngày hoặc dữ liệu đủ để lập baseline, tách organic/paid; (C7) brand fit và quyền sử dụng asset. Thiếu bất kỳ C1–C6 thì loại khỏi bước xếp hạng; không chấm điểm theo tên.

## 2. Ma trận bằng chứng

| Ứng viên | C1 Page | C2 URL/ID | C3 truy cập | C4 Insights | C5 nội dung gần đây | C6 baseline | C7 brand/asset | Quyết định |
|---|---|---|---|---|---|---|---|---|
| Fitness At Home | **NOT CHECKED** — mới thấy tên trong “Trang của bạn” | **CHƯA XÁC MINH** | **NOT CHECKED** | **NOT CHECKED** | **NOT CHECKED** | **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** | **KHÔNG ĐỦ ĐIỀU KIỆN XẾP HẠNG** |
| Răng sún | **NOT CHECKED** | **CHƯA XÁC MINH** | **NOT CHECKED** | **NOT CHECKED** | **NOT CHECKED** | **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** | **KHÔNG ĐỦ ĐIỀU KIỆN XẾP HẠNG** |
| Adam Rockie | **NOT CHECKED** | **CHƯA XÁC MINH** | **NOT CHECKED** | **NOT CHECKED** | **NOT CHECKED** | **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** | **KHÔNG ĐỦ ĐIỀU KIỆN XẾP HẠNG** |
| Moments Of Love Official | **NOT CHECKED** | **CHƯA XÁC MINH** | **NOT CHECKED** | **NOT CHECKED** | **NOT CHECKED** | **CHƯA CÓ DỮ LIỆU** | **NOT CHECKED** — không ánh xạ file local theo tên gần giống | **KHÔNG ĐỦ ĐIỀU KIỆN XẾP HẠNG** |
| PHỔ CẬP AI, ID `712410908881271` | **FAIL — đã xác minh là Group, không phải Page** | URL/Group ID đã có nhưng không hợp lệ cho pilot Page | role_hint chỉ là `member`, không chứng minh quản trị | N/A cho Page Insights | Không dùng thay Page | N/A | NOT CHECKED | **LOẠI KHỎI MA TRẬN PAGE** |

## 3. Kết luận chọn kênh

- **Page được chọn:** **KHÔNG CÓ**.
- **Phán quyết:** **CHƯA ĐỦ BẰNG CHỨNG**; không chọn theo tên, không gắn bản nháp hoặc pilot 7 ngày vào bất kỳ Page lead nào.
- **XONG:** đã áp cổng bằng chứng cho toàn bộ 4 Page lead và tách Group PHỔ CẬP AI khỏi Fanpage.
- **ĐẠT:** chưa được tự tuyên bố; chờ kiểm định độc lập đối chiếu artifact và nguồn.
- **Bị chặn:** audit nội dung Page, xếp hạng “best Page”, baseline thật, thiết kế pilot gắn kênh, gói xin duyệt xuất bản và checkpoint D+1/D+7 thực.

## 4. Blocker và hành động an toàn đã thử

1. Graph API trả “Chưa nối Fanpage nào”, nên không có Page node, ID hay capability.
2. Chrome Bridge đang nối và Safe Mode; Business Suite không trả selected Page name/URL/ID; không điều hướng/chọn tab ngầm để tránh trộn asset.
3. Bốn lead chỉ mới thấy tên; không có bài gần đây, Insights, export organic/paid hoặc baseline số đúng Page.
4. Đã dùng đủ hai tuyến an toàn theo giới hạn retry; `writes_last_hour=0`, không có side effect công khai hay thay đổi cấu hình.

## 5. Rehearsal an toàn

Chỉ được rehearsal nội bộ, **không gắn Page và NOT PUBLISH-READY**: dùng scenario giả định có nhãn rõ; hoàn thiện copy A/B, creative brief, playbook phản hồi, lịch tương đối D1–D7 và mẫu đo D+1/D+7; mọi trường URL/ID, baseline, quyền, lịch đăng thật và kết quả để `CHƯA CÓ DỮ LIỆU/NOT CHECKED`. Không biến rehearsal thành gói xin duyệt xuất bản.

## 6. Điều kiện mở lại cổng

Nhận canonical Page URL hoặc Page ID từ nguồn first-party → xác minh đúng node Page và quyền `view/insights` → audit bài gần đây → export baseline 28 ngày, tách organic/paid → kiểm brand fit/quyền asset → lập lại ma trận và gửi QA độc lập. Chỉ sau khi tất cả cổng đạt mới chọn đúng một Page.

## 7. Căn cứ kiểm

- `reports/facebook-growth-leadership-1656-channel-registry-v1.md`
- `reports/facebook-growth-leadership-1656-page-content-insights-audit-v1.md`
- `reports/facebook-growth-leadership-1656-measurement-trend-kpi-v1.md`
- `workflows/cham-soc-fanpage-facebook.md`
- `workflows/nghiem-thu-bat-buoc.md`

**Yêu cầu nghiệm thu:** người kiểm độc lập xác minh từng ô C1–C7 trên nguồn thật; chỉ ghi ĐẠT khi có bằng chứng. Trước đó trạng thái duy nhất của đầu ra này là **CHỜ NGHIỆM THU**.