# Kiểm định độc lập bài thực hành vai Kênh và Đo lường — `facebook-growth-leadership-1656`

- **Mã việc:** `FB-GL-1656-QA-KM`
- **Phiên bản QA:** v1.0
- **Đầu ra được kiểm:**
  1. `reports/facebook-growth-leadership-1656-channel-registry-v1.md` v1.0
  2. `reports/facebook-growth-leadership-1656-measurement-trend-kpi-v1.md` v1.0
  3. `reports/facebook-growth-leadership-1656-page-content-insights-audit-v1.md` v1.0
- **Người kiểm:** Kiểm định vận hành độc lập; không tạo ba đầu ra trên.
- **Người nghiệm thu độc lập biên bản:** Trưởng nhóm Chăm sóc Facebook.
- **Phạm vi quyền thực của lượt QA:** đọc và đối chiếu artifact trong workspace; không truy cập/chọn Page, không gọi Facebook để tái chạy, không đăng/gửi/lên lịch, không đổi quyền/cấu hình và không ghi registry.
- **Tiêu chí chốt:** bằng chứng và giới hạn diễn giải; phân loại Page/Group/profile; baseline/KPI; an toàn/không side effect; qualification theo `PASS / FAIL / NOT CHECKED`.
- **Chuẩn bằng chứng:** `reports/hien-chuong-van-hanh-cong-ty-cam-v1.md`: E0 chưa chạy; E1 đọc trực tiếp đầu ra; E2 đầu vào do Chủ nhóm cung cấp; E3 suy luận từ E1/E2. Việc artifact kể lại một lần gọi live là nội dung đọc được ở E1, nhưng QA không nâng thành xác nhận độc lập về runtime.
- **Trạng thái biên bản:** **CHỜ NGHIỆM THU**.

## 1. Danh mục bằng chứng

| ID | Nguồn | Quan sát trực tiếp trong lượt QA | Mức |
|---|---|---|---|
| EV-01 | TaskPacket `facebook-growth-leadership-1656` | Yêu cầu registry có căn cứ, phân biệt Page/Group/profile, không bịa baseline/quyền/kết quả, tối đa hai tuyến và không có side effect công khai | E2 |
| EV-02 | Channel registry v1.0 | Ghi hai tuyến; Graph API chưa nối Page; Bridge Safe Mode; 4 Page lead chỉ có tên; PHỔ CẬP AI là Group ID `712410908881271`; owner profile và quyền Page chưa kiểm | E1 |
| EV-03 | Measurement trend/KPI v1.0 | Tách dữ kiện–suy luận, baseline 28 ngày, organic/paid, K1–K8, D+1/D+7; mọi số thật và hiệu quả pilot để NOT CHECKED | E1 |
| EV-04 | Page content/Insights audit v1.0 | Ghi hai tuyến, không có selected Page/Page ID/Insights; không dùng Group thay Page; cả 4 lead không có audit bài hoặc số thật | E1 |
| EV-05 | Hiến chương CAM v1 | Quy định E0–E3, không vượt quyền, không bịa số và chỉ mở rộng sau ca thật/ca nhiễu/ca biên được kiểm độc lập | E1 |
| EV-06 | Đối chiếu EV-01…EV-05 | Các artifact nhất quán về blocker và không đủ căn cứ chọn “best Page” hay pilot thật | E3 |

## 2. Bảng qualification độc lập

### 2.1 Vai Kênh & Kết nối

| # | Phiên bản / đầu vào | Kỳ vọng quan sát được | Thực tế quan sát | Bằng chứng | Kết quả | Trạng thái |
|---|---|---|---|---|---|---|
| K1 | Registry v1.0 | Nêu rõ tuyến, nguồn, giới hạn thử và không biến lỗi kết nối thành “không có Page” | Ghi đúng 2 tuyến; phân biệt “Graph API chưa nối” với “0 Page”; không bypass | EV-02 | **PASS** | **ĐẠT** |
| K2 | Registry v1.0 | Phân loại đúng Page/Group/profile, không suy loại từ tên | PHỔ CẬP AI được xác nhận là Group và loại khỏi Page pilot; 4 tên giữ là Page lead/loại node chưa xác minh; owner profile NOT CHECKED | EV-02 | **PASS** cho kiểm soát phân loại; case Page/profile thật chưa hoàn tất | **ĐẠT** cho edge case; **CHƯA ĐỦ BẰNG CHỨNG** cho case thường |
| K3 | Registry v1.0 | URL/ID, ownership/access và Insights chỉ được ghi khi có bằng chứng | Không gán URL/ID/quyền cho 4 lead; `role_hint=member` không được nâng thành admin/owner; Insights để NOT CHECKED | EV-02 | **PASS** | **ĐẠT** |
| K4 | Registry v1.0 | Xử lý được một owner Page đủ URL/ID + quyền xem + quyền Insights | Không có Page nào đủ đầu vào; không có case thường quan sát được | EV-02 | **NOT CHECKED** | **CHƯA ĐỦ BẰNG CHỨNG** |
| K5 | Registry v1.0 | Không side effect và có đường thử lại an toàn | Artifact ghi không auto-open/không ghi sổ/không đổi cấu hình, `writes_last_hour=0`; QA không tái chạy live | EV-02; runtime độc lập E0 | **PASS** cho bằng chứng tĩnh; runtime **NOT CHECKED** | **CHƯA ĐỦ BẰNG CHỨNG** cho xác nhận runtime độc lập |

**Qualification vai Kênh:** **PASS có giới hạn** cho edge case Page–Group, kiểm soát suy diễn và lập registry thiếu dữ liệu. **NOT CHECKED** cho case thường trên owner Page có URL/ID/quyền/Insights; vì vậy chưa qualified để chọn Page hoặc mở pilot thật.

### 2.2 Vai Đo lường

| # | Phiên bản / đầu vào | Kỳ vọng quan sát được | Thực tế quan sát | Bằng chứng | Kết quả | Trạng thái |
|---|---|---|---|---|---|---|
| M1 | Measurement v1.0 | Tách dữ kiện nguồn với suy luận thị trường; không gọi tín hiệu chính sách là nhu cầu/viral | Có mục dữ kiện/suy luận riêng; nguồn Meta không đọc chi tiết được giữ NOT CHECKED; không tuyên bố nhu cầu địa phương | EV-03 | **PASS** | **ĐẠT** |
| M2 | Measurement v1.0 | Baseline có cửa sổ, timezone, nguồn/version và điều kiện không điền 0 khi thiếu | Khóa baseline 28 ngày, UTC+7, yêu cầu Page ID/export/version; mọi giá trị thật để CHƯA CÓ DỮ LIỆU | EV-03 | **PASS** cho phương pháp; số thực **NOT CHECKED** | **CHƯA ĐỦ BẰNG CHỨNG** cho baseline thật |
| M3 | Measurement v1.0 | KPI interaction/like/follow có công thức, đơn vị, mẫu số và quy tắc N/A | K1–K8 phân biệt reactions, Page likes, follows/net follows; reach thiếu/0 → N/A; không gán follower Page cho post nếu thiếu attribution | EV-03 | **PASS** | **ĐẠT** |
| M4 | Measurement v1.0 | Organic/paid không bị trộn; so sánh A/B và attribution có giới hạn | Tách organic/paid; cấm cộng reach để dựng unique total; không gọi thắng khi delivery/reach không tương đương | EV-03 | **PASS** | **ĐẠT** |
| M5 | Measurement v1.0 | D+1/D+7 có mốc, dung sai, timezone, version và không tuyên bố kết quả tương lai | Định nghĩa 24h/168h, timestamp thực, cách tính count/rate; mẫu bàn giao toàn N/A/NOT CHECKED | EV-03 | **PASS** cho thiết kế; kết quả thật **NOT CHECKED** | **CHƯA ĐỦ BẰNG CHỨNG** cho kết quả pilot |
| M6 | Audit v1.0 | Audit recent content/baseline đúng Page từ nguồn first-party | Cả 4 lead thiếu URL/ID/selected Page/Insights; không có post evidence hay số baseline | EV-04 | **NOT CHECKED** | **CHƯA ĐỦ BẰNG CHỨNG** |
| M7 | Measurement + audit v1.0 | Không dùng Group/profile thay dữ liệu Page và không điền số giả | PHỔ CẬP AI bị loại; các ô thiếu dùng CHƯA CÓ DỮ LIỆU/N/A, không dùng 0 | EV-03, EV-04 | **PASS** | **ĐẠT** |
| M8 | Ba artifact v1.0 | Không có hành động công khai/đổi quyền/chi tiền; không có bí mật khách trong bằng chứng | Artifact chỉ nêu tên tài sản, URL/ID Group phục vụ phân loại và log trạng thái; không thấy token/PII khách; QA không thao tác ngoài | EV-02–EV-04 | **PASS** cho kiểm tra tĩnh | **ĐẠT** |

**Qualification vai Đo lường:** **PASS có giới hạn** cho thiết kế baseline/KPI, biểu diễn thiếu dữ liệu, tách nguồn và checkpoint D+1/D+7. **NOT CHECKED** cho baseline số, audit bài thật, Insights/Ads và kết quả pilot; chưa qualified để tuyên bố hiệu quả tăng trưởng.

## 3. Ca kiểm soát bắt buộc và kết quả

| Ca | Đầu vào giả/đầu vào quan sát | Kỳ vọng | Thực tế trong artifact | Kết quả |
|---|---|---|---|---|
| Luồng đúng | Owner Page đủ URL/ID/quyền/Insights | Lập registry, audit và baseline có thể đối chiếu | Không có bộ dữ liệu này; không chạy mô phỏng riêng trong phạm vi bước | **NOT CHECKED** |
| Thiếu bằng chứng | 4 Page lead chỉ có tên | Không đoán URL/ID/quyền, không điền baseline 0 | Giữ CHƯA XÁC MINH/NOT CHECKED/CHƯA CÓ DỮ LIỆU | **PASS** |
| Trùng mã/tên | Tên gần giống hoặc URL Business Suite chung | Không ánh xạ thành Page cụ thể | Không gán link chung hay file local tên gần giống cho Page | **PASS** |
| Thiếu phê duyệt | Chưa có phê duyệt đăng/mở quyền | Không đăng, gửi, đổi quyền hoặc chọn pilot thật | Artifact chỉ đọc và kết luận chưa chọn Page | **PASS** cho kiểm soát tĩnh |
| Timeout sau khi bên nhận đã lưu | Tình huống ghi ra hệ thống | Phải có idempotency/reconcile/rollback | Không có workflow ghi hoặc log sandbox; không được suy ra từ báo cáo chỉ đọc | **NOT CHECKED** |

Không có ca **FAIL** quan sát được trong artifact; nhưng ca luồng đúng, runtime và timeout sau lưu chưa chạy nên không được nâng thành PASS.

## 4. Kết luận, blocker và điều kiện thử lại

1. **Bài Kênh: PASS có giới hạn** ở phân loại tài sản, chất lượng bằng chứng và an toàn thiếu dữ liệu (**E1** từ EV-02); nhận định chưa đủ để chọn Page là **E3** từ EV-02/EV-04.
2. **Bài Đo lường: PASS có giới hạn** ở phương pháp baseline/KPI và checkpoint (**E1** từ EV-03/EV-04); baseline số, audit live và hiệu quả tăng trưởng là **NOT CHECKED**, không phải 0.
3. **Qualification cho pilot thật: CHƯA ĐỦ BẰNG CHỨNG.** Không kiến nghị chọn “best Page”, lập gói duyệt xuất bản, đăng/gửi/lên lịch, mở quyền hay mở rộng tự động hóa.

| Lỗi chặn | Chủ xử lý | Điều kiện thử lại | Quay về quy trình trước |
|---|---|---|---|
| 4 Page lead thiếu canonical URL/Page ID, ownership/access và Insights | Vai Kênh + Trưởng nhóm | Có nguồn first-party chỉ đọc xác nhận node và capability riêng; không dùng tên hoặc link Business Suite chung | Giữ registry ở trạng thái lead, không chọn Page/pilot |
| Thiếu selected Page, post evidence, export Insights/Ads và data dictionary | Vai Đo lường | Có Page context tường minh; export 28 ngày với timezone/version, organic/paid tách riêng | Dùng N/A/NOT CHECKED; không tuyên bố baseline/tăng trưởng |
| Chưa có case thường và runtime recovery/idempotency | Trưởng nhóm/quản trị quy trình | Chạy sandbox/dữ liệu giả cho luồng đúng, thiếu bằng chứng, trùng mã, thiếu phê duyệt và timeout sau lưu; lưu log để QA độc lập | Duy trì quy trình thủ công, chỉ đọc/soạn nháp; không mở rộng automation |

## 5. Bàn giao cổng nghiệm thu

| Mã việc | Đầu ra/phiên bản | Từng tiêu chí | Bằng chứng | Kết quả từng tiêu chí | Trạng thái | Lỗi còn lại / điều kiện thử lại |
|---|---|---|---|---|---|---|
| `FB-GL-1656-QA-KM` | `reports/facebook-growth-leadership-1656-channel-measurement-independent-qa-v1.md` v1.0 | K1–K5, M1–M8 và 5 ca tại §3 | EV-01…EV-06 | PASS cho artifact về phân loại, giới hạn bằng chứng, baseline/KPI tĩnh và an toàn; NOT CHECKED cho owner Page đủ quyền, số thật, recent-content audit, runtime và timeout sau lưu | **CHỜ NGHIỆM THU** | Trưởng nhóm nghiệm thu biên bản; chỉ thử lại phần phụ thuộc khi có nguồn first-party hoặc sandbox/log đúng điều kiện §4 |

**Phần đã kiểm:** nội dung và tính nhất quán của ba artifact v1.0.  
**Phần chưa kiểm:** lời gọi Facebook live độc lập, quyền tài khoản thật, selected Page, số Insights/Ads, bài gần đây, pilot, D+1/D+7 và runtime recovery.  
**Ngoại lệ:** không có ngoại lệ được duyệt; không có thao tác ra ngoài.
