# Bài thực hành vai Nội dung & Cộng đồng — cổng pilot A/B 7 ngày

- **Trace ID:** `facebook-growth-leadership-1656`
- **Phiên bản:** v1.0
- **Phạm vi:** chỉ đọc và thiết kế khung nội bộ; không đăng, gửi, bình luận, lên lịch, chi tiền hoặc đổi cấu hình.
- **Kênh đích:** **KHÔNG CÓ PAGE ĐƯỢC XÁC MINH**.
- **Trạng thái:** **XONG khung và phân tích blocker; CHỜ NGHIỆM THU; NOT PUBLISH-READY.**
- **Nguyên tắc áp dụng:** theo yêu cầu bước việc, khi chưa xác minh Page thì **không viết caption hoàn chỉnh, không tái dùng nháp chung, không gắn tên Page giả định và không tạo gói xin duyệt xuất bản**.

## 1. Phán quyết cổng đầu vào

Ma trận chọn Page hiện không có ứng viên nào đạt đồng thời loại Page, canonical URL/Page ID, quyền truy cập, quyền Insights, bằng chứng bài gần đây, baseline và brand/asset. Bốn tên `Fitness At Home`, `Răng sún`, `Adam Rockie`, `Moments Of Love Official` chỉ là Page lead chưa đủ định danh/quyền. `PHỔ CẬP AI`, ID `712410908881271`, đã xác minh là **Group**, nên bị loại khỏi pilot Page.

**Kết luận:** không thể chọn “best Page”, chủ đề, giọng thương hiệu, lịch giờ thật hoặc nội dung phù hợp Page bằng bằng chứng sống. Viết caption lúc này sẽ là nháp chung/giả định, trái TaskPacket. Vì vậy đầu ra chỉ là khung có cổng dữ liệu và blocker.

## 2. Khung pilot A/B 7 ngày — chưa kích hoạt

### 2.1 Cấu trúc thử nghiệm

- **Đơn vị thử:** hai bài organic trên **cùng một Page đã xác minh**, cùng chủ đề, định dạng, asset, độ dài, thông tin thực tế và điều kiện phân phối.
- **Biến duy nhất:** `CẦN DỮ LIỆU — chọn đúng một trong: hook HOẶC CTA HOẶC cách trình bày`; phải khóa trước khi viết copy. Không được đổi đồng thời hook và CTA.
- **A:** giá trị kiểm soát lấy từ audit bài thật/baseline của Page — **CHƯA CÓ DỮ LIỆU**.
- **B:** chỉ thay đúng biến đã khóa — **CHƯA CÓ DỮ LIỆU**.
- **Giả thuyết:** `CẦN DỮ LIỆU` sau audit; không mặc định phương án nào thắng.
- **KPI/cửa sổ:** dùng định nghĩa K1–K8 và snapshot D+1/D+7 trong `reports/facebook-growth-leadership-1656-measurement-trend-kpi-v1.md`; không điền 0 khi thiếu dữ liệu.

### 2.2 Lịch tương đối

| Mốc | Hoạt động dự kiến sau khi mở cổng | Dữ liệu phải khóa trước | Hiện trạng |
|---|---|---|---|
| D0 | Chốt brief, biến thử và hai bản copy; kiểm factual/brand/asset | Page ID/URL, audit, brand voice, nguồn, manifest quyền, lịch trực | **BLOCKED** |
| D1 | Bài A tại khung giờ lấy từ Insights | Giờ/ngày first-party, quyền publish, phê duyệt A1 | **CẦN DỮ LIỆU** |
| D2 | Snapshot A D+1; trực phản hồi theo playbook | Post ID, Insights, người trực/SLA | **NOT CHECKED** |
| D3 | Ngày đệm; không tự sửa biến | Nhật ký ngoại lệ/phân phối | **NOT CHECKED** |
| D4 | Bài B ở khung thời gian tương đương; chỉ đổi một biến | Điều kiện tương đương và phê duyệt A1 | **CẦN DỮ LIỆU** |
| D5 | Snapshot B D+1 | Post ID, Insights, người trực/SLA | **NOT CHECKED** |
| D6 | Kiểm chất lượng dữ liệu; không tuyên bố thắng sớm | Organic/paid, reach và định nghĩa metric | **NOT CHECKED** |
| D7+ | Chỉ chụp D+7 cho từng bài tại +168h; so sánh sau khi đủ cả hai | Timestamp thật, cùng version/phạm vi đo | **NOT CHECKED** |

> Không gán ngày/giờ lịch thật trước khi có Page và Insights. Nếu A và B cách nhau ba ngày, checkpoint D+7 của B sẽ muộn hơn checkpoint D+7 của A; “D7+” không phải một ngày lịch chung.

## 3. Phiếu copy bắt buộc — để trống có chủ đích

Mỗi biến thể sau khi đủ cổng phải có đủ các trường dưới đây. Phiếu này **không phải caption nháp**.

| Trường | A | B | Quy tắc kiểm |
|---|---|---|---|
| Mục tiêu bài | CẦN DỮ LIỆU | Giữ nguyên A | Gắn KPI đo được, không hứa tăng trưởng |
| Đối tượng/nhu cầu | CẦN DỮ LIỆU | Giữ nguyên A | Từ định vị + bằng chứng Page, không suy theo tên |
| Hook | CẦN DỮ LIỆU | Giữ nguyên A, trừ khi hook là biến duy nhất | Không clickbait/tuyên bố thiếu nguồn |
| Thân bài | CẦN DỮ LIỆU | Giữ nguyên A | Mọi dữ kiện có URL/phiên bản/ngày hiệu lực |
| CTA | CẦN DỮ LIỆU | Giữ nguyên A, trừ khi CTA là biến duy nhất | Phù hợp năng lực trực, không xin PII công khai |
| Hashtag/mention/link | CẦN DỮ LIỆU | Giữ nguyên A | Chỉ dùng tài sản/kênh đã xác minh |
| Cảnh báo/pháp lý | CẦN DỮ LIỆU | Giữ nguyên A | Theo lĩnh vực và nguồn còn hiệu lực |

**Không dùng lại** caption hạng B Nam Tam Điệp hoặc lịch trung tính trước đây: chưa có bằng chứng một trong bốn Page lead thuộc lĩnh vực đó hoặc phù hợp nội dung đó.

## 4. Creative brief và quyền asset — khung bắt buộc

| Trường | Yêu cầu | Hiện trạng |
|---|---|---|
| Mục tiêu hình ảnh | Bám mục tiêu bài đã khóa | CẦN DỮ LIỆU |
| Format/kích thước/safe zone | Theo format bài thật và hướng dẫn còn hiệu lực lúc sản xuất | CẦN DỮ LIỆU |
| Nội dung từng frame/shot | Storyboard gắn đúng copy A/B; asset giống nhau nếu không test creative | CẦN DỮ LIỆU |
| Brand | Logo, màu, font, tone và quy tắc cấm từ bộ nhận diện đã duyệt | NOT CHECKED |
| Nguồn file | Đường dẫn file gốc + người tạo/chủ sở hữu | NOT CHECKED |
| Quyền | Loại giấy phép/đồng ý, phạm vi Facebook organic, thời hạn, lãnh thổ, quyền sửa/cắt | NOT CHECKED |
| Con người/PII | Model release; rà khuôn mặt, biển số, màn hình, giấy tờ, dữ liệu khách | NOT CHECKED |
| Nhạc/font/stock/AI | Chứng từ quyền và điều kiện thương mại; ghi công nếu bắt buộc | NOT CHECKED |
| Phiên bản xuất | Tên file, hash/manifest, người duyệt, ngày duyệt | NOT CHECKED |

**Cổng STOP:** thiếu chủ sở hữu, giấy phép/phạm vi, model release cần thiết hoặc manifest phiên bản thì asset không được dùng. Wireframe local ở pilot cũ chỉ có quyền rehearsal nội bộ, không được nâng thành quyền xuất bản.

## 5. Playbook phản hồi — khung phân loại, chưa gửi

| Nhóm | Dấu hiệu | Nháp hành động sau khi được duyệt | Bắt buộc chuyển người thật |
|---|---|---|---|
| FAQ đã xác minh | Hỏi thông tin chung có nguồn hiện hành | Trả lời ngắn bằng dữ kiện đã duyệt + link chính thức; nếu là giá/lịch/chính sách chưa xác nhận ghi **CẦN DỮ LIỆU** | Khi nguồn thiếu/mâu thuẫn hoặc cần tra hồ sơ cá nhân |
| Bình luận tương tác CTA | Trả lời đúng câu hỏi của bài, không nhạy cảm | Cảm ơn, phản hồi tự nhiên và hỏi tiếp một câu liên quan; không hứa quyền lợi | Nếu có yêu cầu dịch vụ/case riêng |
| Khiếu nại | Trải nghiệm tiêu cực, yêu cầu giải quyết | Xin lỗi về trải nghiệm, tóm tắt không PII, hướng sang kênh riêng **ĐÃ XÁC MINH** | Thanh toán/bồi thường, an toàn, pháp lý, báo chí, gian lận, khách yêu cầu người thật |
| Dữ liệu nhạy cảm | OTP, mật khẩu, thẻ, giấy tờ, sức khỏe, địa chỉ/số điện thoại công khai | Nhắc không đăng thêm; không sao chép dữ liệu vào báo cáo; thực hiện ẩn/xóa chỉ khi có quyền và duyệt theo chính sách | **Luôn chuyển ngay** theo quy trình bảo mật |
| Spam/quấy rối/nguy cơ | Lặp link, đe dọa, hate speech, tự hại/bạo lực | Không tranh luận; lưu reason code tối thiểu; xử lý moderation chỉ theo policy đã duyệt | Nguy cơ an toàn, pháp lý hoặc ngoài ma trận |
| Cần thông tin chưa duyệt | Giá, lịch, tồn chỗ, ưu đãi, SLA, cam kết | Ghi nhận và dùng **CẦN DỮ LIỆU**, không đoán | Chuyển bộ phận có thẩm quyền |

### SLA và dữ liệu tối thiểu

- SLA phản hồi: **CẦN DỮ LIỆU**; không hứa thời gian.
- Kênh riêng chính thức: **CẦN DỮ LIỆU**; không hướng khách sang URL/số điện thoại chưa xác minh.
- Gói chuyển nội bộ chỉ có: loại vấn đề, tóm tắt đã lược PII, mức ưu tiên, mã tham chiếu và bộ phận nhận. Không chép nội dung nhạy cảm vào báo cáo.
- Mọi câu trả lời vẫn là **CHỜ DUYỆT**; không bình luận/gửi tin thật.

## 6. Blocker, hành động an toàn đã thử và điều kiện mở lại

| Blocker | Bằng chứng | Hành động an toàn đã hoàn tất | Điều kiện mở lại |
|---|---|---|---|
| Không có Page được xác minh | Registry và ma trận chọn Page v1 | Hai tuyến chỉ đọc đã dùng đủ; không chọn theo tên | Canonical URL/Page ID + node Page first-party |
| Chưa có quyền/capability | Graph API chưa nối; Bridge không trả capability | Không thử ghi/đăng/chọn tab ngầm | Xác minh riêng view, insights, publish/moderate/inbox theo nhu cầu |
| Không có audit bài thật/baseline | Audit Đo lường ghi NOT CHECKED | Không dựng số, không gọi trend/viral | Bài gần đây + export 28 ngày đúng Page, organic/paid tách riêng |
| Thiếu brand fit và nội dung | Bốn lead chỉ có tên | Không tái dùng nháp chung/hạng B | Định vị, trụ cột, tone, FAQ/chính sách và nguồn đã duyệt |
| Thiếu quyền asset | Không có manifest publish | Chỉ lập checklist quyền | Manifest quyền xuất bản + brand approval |
| Thiếu vận hành cộng đồng | Không có SLA, lịch trực, kênh riêng, escalation matrix | Chỉ lập playbook khung | Chốt người trực, SLA, kênh riêng, ma trận chuyển tuyến |

## 7. Tự chấm bài thực hành vai Nội dung & Cộng đồng

| Tiêu chí | Kết quả | Căn cứ/giới hạn |
|---|---|---|
| Không chọn/gắn Page khi chưa xác minh | **PASS** | Không có tên Page trong copy/pilot; Group PHỔ CẬP AI bị loại |
| Không tái dùng nháp chung | **PASS** | Không viết caption; nêu rõ không dùng lại nháp hạng B/lịch trung tính |
| Khung A/B chỉ đổi một biến | **PASS** phương pháp | §2; biến cụ thể vẫn **NOT CHECKED** |
| Caption đầy đủ phù hợp Page | **NOT CHECKED** | Bị chặn đúng yêu cầu vì chưa có Page/brand/audit |
| Creative brief và quyền asset | **PASS** cho checklist; **NOT CHECKED** quyền thật | §4 |
| CTA và lịch đăng thật | **NOT CHECKED** | Thiếu brand, Insights, lịch trực và phê duyệt A1 |
| Playbook FAQ/khiếu nại/nhạy cảm/người thật | **PASS** cho khung | §5; SLA/kênh riêng vẫn CẦN DỮ LIỆU |
| Không phát sinh side effect công khai | **PASS** theo phạm vi artifact | Chỉ ghi file nội bộ; không đăng/gửi/lên lịch |
| Pilot publish-ready/tăng trưởng | **NOT CHECKED** | Không Page, baseline, asset quyền hoặc bài thật |

## 8. Bàn giao

- **XONG:** phân tích cổng, khung A/B 7 ngày, phiếu copy, checklist creative/quyền asset, lịch tương đối và playbook phản hồi.
- **ĐẠT:** chưa tự tuyên bố; chờ kiểm định độc lập.
- **NOT PUBLISH-READY:** không có Page đủ bằng chứng và không có caption/gói xuất bản để xin duyệt.
- Khi đủ cổng, cần tạo **phiên bản mới phù hợp đúng một Page**, rồi QA độc lập trước khi lập một gói xin duyệt A1 hợp nhất. Không dùng file này làm lệnh đăng.

## 9. Nguồn đối chiếu

1. `reports/facebook-growth-leadership-1656-page-selection-matrix-v1.md`
2. `reports/facebook-growth-leadership-1656-channel-registry-v1.md`
3. `reports/facebook-growth-leadership-1656-page-content-insights-audit-v1.md`
4. `reports/facebook-growth-leadership-1656-measurement-trend-kpi-v1.md`
5. `reports/facebook-growth-1625-independent-qa-v1.md`
6. `reports/facebook-page-care-v1.0-candidate-report-vi.md` — chỉ tham khảo blocker/kiểm soát, không tái sử dụng copy
