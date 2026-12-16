# Phương án tương tác tự động khẩn — Fitness At Home v1.0

- Mã: `FB-FAH-EMERGENCY-INTERACTION-PROPOSAL-V1`; người giao: Chủ nhóm; người làm: Soạn nội dung & Phản hồi Facebook; nghiệm thu: trưởng nhóm chỉ định người khác người làm.
- Trạng thái: **MẪU NỘI BỘ / CHỜ DUYỆT / CHỜ NGHIỆM THU / KHÔNG SẴN SÀNG VẬN HÀNH**. Không phải phê duyệt hay lệnh bật hệ thống.
- Mục tiêu: chuẩn bị một lộ trình có thể kiểm soát để xử lý tương tác đúng Page; hiện chưa thể nói đang tương tác tự động.
- Page mục tiêu do chủ chỉ định: https://www.facebook.com/people/Fitness-At-Home/100090963493728/; ID trong URL là lead, chưa xác minh canonical Page ID/quyền live.

## 1. Căn cứ và hiện trạng có giới hạn

- `workflows/cham-soc-fanpage-facebook.md`: dữ liệu thực → nội dung → kiểm duyệt và chủ duyệt trước đăng; workflow `off`. Không bật hay sửa workflow.
- `skills/quy-trinh-nghiem-thu-bat-buoc/SKILL.md`: tiêu chí cần xác nhận; nghiệm thu độc lập không thay phê duyệt hành động.
- `reports/facebook-fitness-at-home-urgent-bridge-status-1919-v1.md`, snapshot 2026-11-28T16:54:41+07:00: issue #1919 OPEN/Backlog, chưa thấy bằng chứng bản sửa/test; Safe Mode bật, pending 0, writes 0/12 tại snapshot; inspect thấy feed tìm kiếm, không phải timeline Page; Graph chưa nối Page. Đây là báo cáo đồng đội, không phải kiểm trực tiếp của người soạn, không khẳng định trạng thái hiện tại.
- `reports/facebook-fitness-at-home-emergency-interaction-safety-gates-v1.md`: cổng mở freeze, preflight, retest, kiểm định và các ca kiểm thử; checklist đang chờ nghiệm thu.
- `reports/facebook-fitness-at-home-visible-engagement-evidence-v1.md`: 0 record parser không chứng minh Page không có bài/tương tác. Chưa có permalink hay dữ liệu bình luận/Inbox hợp lệ để phân loại từng ca.
- `reports/facebook-fitness-at-home-content-community-strategy-v1.md`: khung mẫu cộng đồng, brand/offer/giá/lịch, kênh riêng và tuyến chuyên môn chưa xác minh; toàn bộ mẫu bên dưới là giả định, không dựa trên bài hay hội thoại thật.

## 2. Phạm vi và lộ trình đề xuất

**Hiện tại:** giữ freeze retry/read_page/scroll/reload; không chuyển tab, đăng, bình luận, phản ứng, gửi Inbox, lên lịch hay đổi cấu hình trong bước này. Không suy 0/12 ghi là an toàn cho lưu lượng đọc. Không có dữ liệu để xác định bài, khách, loại hay số tương tác cần xử lý.

**Sau khi có bằng chứng:** (1) Core cung cấp build/commit, test phù hợp; QA độc lập xác nhận và cho phép một retest read-only theo checklist, preflight status + inspect, đúng Page/surface, Safe Mode/Anti-Ban; dừng theo checklist. (2) Chỉ sau retest đạt và được phép đọc, đối chiếu Page identity/quyền, lấy tương tác thực cần thiết, lập mã ca ẩn danh, phân loại và soạn đúng ngữ cảnh; không lộ dữ liệu cá nhân trong báo cáo. (3) Kiểm định độc lập, chốt nội dung, người nhận, kênh, SLA, quy tắc dừng và phê duyệt riêng trước bất kỳ tác động thật. Nghiệm thu retest không tự cho phép gửi/đăng.

**Ba lựa chọn để trưởng nhóm gom duyệt, không phải hành động đã được duyệt:**
- A — **Bán tự động, ưu tiên khởi đầu:** hệ thống phân loại và đề xuất nháp, người trực kiểm từng ca, sau đó chỉ gửi từng phản hồi có nội dung, đối tượng và kênh đã được chủ duyệt. Chưa cần bật lịch hay auto-send. Số ca, thời gian và nhân sự: **CẦN DỮ LIỆU**.
- B — **Pilot tự động giới hạn:** chỉ cân nhắc sau A, bằng chứng runtime, QA và duyệt riêng. Giới hạn vào FAQ thông thường đã xác minh và câu trả lời chính xác đã duyệt; không xử lý câu hỏi mở, y tế, khiếu nại hay PII. Cần chốt cụ thể mẫu câu, channel (bình luận hoặc Inbox), đối tượng/nguồn kích hoạt, số tối đa, khung giờ, TTL/idempotency, ngưỡng dừng và người trực; tất cả hiện **CẦN DỮ LIỆU**. Không suy hạn mức 12 là hạn mức nên dùng.
- C — **Tự động rộng:** chưa đề xuất bật; thiếu chứng cứ kênh, quyền, kiểm thử, chính sách và khả năng giám sát/rollback. Không có quyền tự suy từ yêu cầu chung.

**Dự thảo gói phê duyệt cụ thể** (trưởng nhóm trình sau khi điền bằng chứng, không xin duyệt thiếu thông tin):
1. Phê duyệt *riêng* bình luận: URL Page và permalink bài đã xác minh, danh sách mã ca/đối tượng trên hệ thống an toàn, nguyên văn nháp, số lượng tối đa, khung giờ, người trực và điều kiện dừng.
2. Phê duyệt *riêng* gửi Inbox: Page/asset và kênh đã xác minh, danh sách ca/đối tượng an toàn, nguyên văn, số lượng tối đa, khung giờ và người trực; không ghi PII vào gói báo cáo.
3. Phê duyệt *riêng* bật lịch hoặc cấu hình tự động nếu chọn B: tên cấu hình/trigger, nội dung và loại ca cho phép/loại trừ, nhịp, giới hạn tổng/giờ, thời gian hiệu lực, người chịu trách nhiệm, audit, cách tắt và rollback; chi phí **CẦN DỮ LIỆU**. Không phê duyệt gộp mơ hồ; từng loại hành động và phạm vi phải rõ.
4. Đăng bài hoặc reaction chỉ đưa vào gói riêng nếu sau này có nội dung/đích cụ thể và cần thực hiện; không mặc định nằm trong quyền phản hồi.

## 3. Bộ mẫu phản hồi — chưa gắn ca thực, CHỜ DUYỆT

Không gửi nguyên văn dấu giữ chỗ; CẦN DỮ LIỆU nghĩa là phải hỏi người có thẩm quyền và xác minh trước, không đưa thành thông tin thương mại cho khách.

| Phân loại | Nháp trung tính | Xử lý |
|---|---|---|
| FAQ chung có nguồn | “Cảm ơn bạn đã hỏi! Với [CHỦ ĐỀ], thông tin bên mình đã xác minh là [NỘI DUNG + NGUỒN].” | Chỉ điền khi có nguồn được duyệt; câu hỏi thiếu nguồn chuyển người thật. |
| Giá/lịch/chính sách | “Cảm ơn bạn đã quan tâm. Bên mình cần kiểm tra lại thông tin này để phản hồi chính xác.” | Giá, lịch, ưu đãi và chính sách: **CẦN DỮ LIỆU**; không hứa thời hạn. |
| Khiếu nại | “Bên mình rất tiếc về trải nghiệm bạn chia sẻ. Bên mình cần kiểm tra thêm trước khi phản hồi cụ thể; bạn vui lòng không đăng thông tin cá nhân công khai nhé.” | Chuyển người thật, không thừa nhận lỗi hay hứa hoàn tiền khi chưa xác minh; kênh riêng **CẦN DỮ LIỆU**. |
| Sức khỏe / dữ liệu nhạy cảm | “Bạn vui lòng không chia sẻ thêm thông tin sức khỏe hay thông tin cá nhân ở đây nhé. Trường hợp riêng cần được trao đổi với chuyên gia phù hợp.” | Chuyển người thật/chuyên môn; không chẩn đoán, không chép lại PII, không cá nhân hóa bài tập. |
| Không rõ ý / cần người thật | “Cảm ơn bạn đã để lại lời nhắn. Bên mình cần kiểm tra thêm để hỗ trợ phù hợp.” | Chuyển người thật; không hỏi công khai số điện thoại, địa chỉ hoặc bệnh sử. |
| Spam / đe dọa / nguy cơ | Không tự phản hồi; ghi mã lý do tối thiểu không PII. | Chuyển người phụ trách; ẩn, xóa, chặn hay báo cáo là hành động riêng chưa được duyệt. |

Các câu là mẫu cho cả bình luận/Inbox, không ngụ ý đã có hội thoại. Không hứa SLA, tư vấn, kết quả tập hay dịch vụ; tránh khẳng định brand voice khi chưa có brief.

## 4. Cơ chế an toàn và thử nghiệm trước vận hành

- Luôn Safe Mode; status + inspect controls trước thao tác theo quy định nhóm; đúng Page/surface, quyền và tài khoản; không dùng feed tìm kiếm thay Page. Không tự chuyển tài khoản hay vượt challenge.
- Thực hiện kiểm thử cô lập, dữ liệu giả: ít nhất 1 ca FAQ hợp lệ, 1 ca nhiễu/spam, 1 ca biên PII hoặc sức khỏe; thêm ca thiếu duyệt, trùng mã, timeout sau khi lưu. **Chưa chạy**, QA khác người tạo nghiệm thu chứng cứ. Nội dung nhạy cảm và khiếu nại phải chuyển người thật, không auto-send.
- Khóa action-id/idempotency, phát hiện trùng; nếu timeout sau khả năng đã gửi thì đánh dấu **chưa rõ**, dừng và xác minh hậu điều kiện trước quyết định, không gửi lại để thử. Nhật ký tối thiểu: action-id, phiên bản mẫu, thời gian, loại ca, quyết định/duyệt và kết quả, không lưu nội dung PII vào báo cáo.
- Dừng khi sai Page, thiếu quyền/duyệt, dữ liệu không khớp, pending bất thường, lỗi, reload/timeout, challenge/rate-limit, nguy cơ rò rỉ hay đạt ngưỡng đã duyệt. Không tự retry. Nếu đã chạy sau duyệt: tắt bằng cơ chế đã được duyệt, giữ log, báo người trực; không tự xóa tương tác hay gửi thêm. Cách tắt và cơ chế audit thật **CẦN DỮ LIỆU**.

## 5. Bàn giao kiểm định độc lập

Tiêu chí đề xuất, **chưa xác nhận bởi người giao**: đúng kênh và không bịa dữ liệu thực; nguồn/version và blocker rõ; phân loại bao phủ FAQ/khiếu nại/nhạy cảm/chuyển người thật; giới hạn và gói duyệt tách bạch; có test an toàn, dừng và chống trùng; không thao tác ngoài. Người nghiệm thu cần kiểm từng tiêu chí trên artifact, ghi ĐẠT/KHÔNG ĐẠT/CHƯA KIỂM; người soạn không tự nghiệm thu. Bằng chứng runtime, bản sửa, Page ID/quyền, nội dung tương tác, người trực, cài đặt và phê duyệt cụ thể đều **CHƯA ĐỦ BẰNG CHỨNG**. Không suy nghiệm thu artifact là có thể vận hành.

Phạm vi lượt soạn: chỉ đọc các file nguồn nêu trên và ghi artifact này; không tự kiểm live issue/Bridge, không đọc Facebook hoặc Inbox, không bật, gửi, đăng hay đổi cấu hình.
