# Chỉ số và bằng chứng vận hành tương tác tự động — v1.0

Mã FB-FAH-AUTO-MEASUREMENT-V1; bản đề xuất, CHỜ QA ĐỘC LẬP và chốt tiêu chí; người lập: Đo lường hiệu quả nội dung Facebook. Kênh mục tiêu Fitness At Home, URL https://www.facebook.com/people/Fitness-At-Home/100090963493728/; ID trong URL chỉ là lead, Page ID chuẩn và quyền chưa xác minh. Khoảng đo thực tế: CHƯA CÓ DỮ LIỆU; timezone báo cáo của Page chưa xác minh, ghi UTC+07:00 cho snapshot nguồn, không mặc định là timezone Page. Không kiểm runtime hay thao tác Facebook trong bước lập tài liệu này.

## Nguồn và trạng thái bằng chứng
- `reports/facebook-fitness-at-home-urgent-bridge-status-1919-v1.md` v1, snapshot 2026-11-28 16:54:41+07:00: issue #1919 OPEN/Backlog, chưa thấy bằng chứng bản sửa; status safe_mode=true, pending=0, writes=0/12, inspect nhầm search feed; dữ liệu này chỉ là snapshot lịch sử, không khẳng định hiện tại. Graph chưa nối Page. Bộ đếm writes không đo lưu lượng đọc/reload.
- `reports/facebook-fitness-at-home-emergency-interaction-safety-gates-v1.md` v1.0: checklist chưa nghiệm thu; freeze retry/read/scroll/reload đến đủ điều kiện; retest tối đa một lượt theo checklist và QA độc lập.
- `reports/facebook-fitness-at-home-measurement-plan-v1.md` v1.0: định nghĩa KPI nội dung, baseline và tách organic/paid. Đây là phương pháp, không phải kết quả thực tế.
- Baseline tương tác, số khách chờ, thời gian phản hồi, reach, engagement, tỉ lệ lỗi và kết quả tự động: **CHƯA CÓ DỮ LIỆU**. Không suy Page không có tương tác từ extractor trả 0, hay không có quảng cáo từ thiếu Ads data.

## KPI đề xuất — chưa phải mục tiêu đã duyệt
Mọi kỳ báo cáo ghi start/end, timezone nguồn, Page ID đã xác minh, nguồn, cohort, n và độ trễ dữ liệu; denominator thiếu/0 → N/A, không ghi 0%. Ghi riêng trạng thái quan sát thiếu, chưa đủ kỳ, và số 0 có chứng cứ.

| Chỉ số | Công thức và đơn vị | Điều kiện, nguồn dự kiến |
|---|---|---|
| Bao phủ phản hồi | số hội thoại inbound hợp lệ có phản hồi người thật / tổng inbound hợp lệ ×100, % | n>0; định nghĩa spam/test, thread, kỳ, tình trạng đang chờ trước khi đo; Business Suite/export đúng asset. Tách hoàn toàn auto acknowledgement. |
| Thời gian phản hồi đầu tiên | first human reply − inbound bắt đầu, phút; báo median, P75/P90, n | đồng hồ lịch hoặc giờ làm phải xác nhận; gồm cả số chưa được trả lời/censored để tránh thiên lệch chỉ lấy ca đã trả lời; inbox event timestamps đúng asset. |
| Tuân thủ SLA | số hội thoại hợp lệ phản hồi người thật trong SLA / tổng hội thoại hợp lệ đến hạn ×100, % | SLA, giờ làm, ngày nghỉ, pause và quy tắc đến hạn phải được phê duyệt; denominator >0. Báo riêng chưa đến hạn và quá hạn chưa trả lời. |
| Tỷ lệ tự động thành công có xác nhận | số action được duyệt, có xác nhận phía đích / số action được duyệt đã thực thi ×100, % | n>0; event ID/idempotency, phân biệt failed, unknown timeout và confirmed; không gọi thử để tạo mẫu. |
| Lỗi và trạng thái không rõ | số action failed hoặc unknown / số action đã thực thi ×100, %, báo riêng mỗi loại | n>0; không tính draft là đã gửi; không coi timeout là thất bại hoặc thành công. |
| Leo thang | số hội thoại hợp lệ được chuyển người xử lý / số hội thoại inbound hợp lệ ×100, % | n>0; taxonomy và trạng thái chuyển nhận phải định nghĩa, không coi tỷ lệ cao mặc nhiên là xấu. |
| Tác động nội dung organic | reach unique, engagement E và ERR=E/reach×100, %, theo bài/cửa sổ | Reach>0; E định nghĩa theo fields cùng bài/cửa sổ, loại phân phối, ghi schema; Insights đúng Page. Paid và mixed báo riêng; không cộng reach unique. Không quy kết nhân quả từ đồng biến. |

## Ngưỡng an toàn vận hành — cổng đề xuất, không suy từ hiệu quả
1. **Hiện tại giữ freeze**: chưa có bằng chứng đủ về bản sửa/build/test, đúng surface và QA theo các hồ sơ nguồn. Không retry/read/scroll/reload để đo; không bật lịch, đổi cấu hình hoặc gửi/đăng/comment khi chưa được duyệt riêng.
2. **Trước retest**: theo checklist v1, status + inspect không URL trước thao tác; Safe Mode=true, connected, unpaused, pending=0, writes_last_hour=0; đúng identity/surface, không challenge hoặc warning; build/test và QA độc lập đạt. Đây là cổng retest chứ không phải cấp phép tự động ghi. Sau đủ cổng chỉ một lượt read-only theo checklist; fail thì dừng, không thử lại.
3. **Dừng ngay** nếu sai Page/acting identity, challenge/checkpoint/rate-limit, reload vòng, timeout, bất đồng tab/surface, quyền không xác minh, rò PII, action ngoài phạm vi duyệt hoặc thiếu audit. Sau timeout có khả năng tác động, đánh dấu UNKNOWN, không gửi lại; kiểm hậu điều kiện hợp lệ trước quyết định tiếp. Safe Mode giữ bật; không tự xóa hay đổi cấu hình để rollback.
4. Snapshot nguồn ghi max writes 12/giờ là giới hạn cấu hình quan sát được, **không phải mức an toàn, mục tiêu hay hạn mức được phép sử dụng**; không áp vào đọc, không tự tăng/giảm hoặc giả định khả dụng hiện tại. Tần suất pilot, SLA và ngưỡng KPI hiệu suất: CHƯA ĐƯỢC CHỐT, chỉ đề xuất sau baseline và phê duyệt cụ thể.
5. Trước vận hành thực: gói duyệt nêu rõ hành động, đối tượng/nội dung, thời gian, tần suất trần, cơ chế dừng, người giám sát, quyền và tác động; QA người khác lập hồ sơ kiểm ca thật, ca nhiễu, ca biên theo checklist. Không xem yêu cầu chung là phê duyệt từng hành động.

## Thu thập và kiểm chứng sau khi được phép
- Ghi log bất biến có timestamp gốc và timezone, Page ID/asset đã xác thực, nguồn/version/build, action/event ID, permalink hoặc thread ID đã băm, loại hành động, người/identity, quyết định duyệt, trạng thái attempted/confirmed/failed/unknown và lý do. Không lưu token, nội dung nhạy cảm hoặc danh tính khách thừa; phân quyền lưu raw, bản báo cáo chỉ dùng dữ liệu đã che.
- Chụp status và inspect trước mỗi thao tác theo quy trình, và status hậu kiểm nếu được phép; ghi raw có che bí mật, đối chiếu tab/URL/asset; nhật ký issue/build và QA độc lập. Bằng chứng status không chứng minh đã gửi thành công hoặc nội dung đúng.
- Khi đã xác minh quyền và Page, trích first-party Inbox event theo kỳ để tính KPI chăm sóc; lưu schema, thời gian xuất, loại trừ, số chưa phản hồi; đối soát một mẫu thủ công. Thu Insights organic và Ads Manager paid cùng kỳ, mapping promoted object, gắn mixed nếu boost; không gộp paid và organic hoặc lấy reach tổng trừ paid để suy organic.
- Baseline đề xuất 28 ngày lịch hoàn chỉnh D-1, nguồn đúng Page và timezone đã xác minh; thiếu nguồn thì tiếp tục CHƯA CÓ DỮ LIỆU. Trường hợp mẫu nhỏ n<5 chỉ mô tả quan sát, không kết luận hiệu quả. QA khác người lập đối chiếu dữ liệu gốc, công thức, cổng và ít nhất một phép tính trước báo cáo.

## Bàn giao
Đây là thiết kế đo và guardrail, không phải chứng cứ hiện hành hay phê duyệt; chưa có baseline hay số liệu Fanpage thực, chưa thực hiện tương tác, thay cấu hình hoặc kiểm lại Facebook. Cần trưởng nhóm tổng hợp với bằng chứng hiện hành và chuyển người khác nghiệm thu độc lập.
