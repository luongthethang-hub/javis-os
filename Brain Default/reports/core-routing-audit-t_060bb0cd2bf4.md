# Kiểm tra định tuyến trưởng nhóm - Javis Core

Mã việc: t_060bb0cd2bf4. Trạng thái: CHƯA ĐỦ BẰNG CHỨNG vận hành hai chiều. Kiểm tra 29/11/2026, brain Brain Default.

## Sự kiện và giới hạn

- Process 7692 và 8104 được hệ điều hành liệt kê với lệnh `server\main.py`. Không xác định process phục vụ phiên này, hash mã đã nạp hay phiên bản trong bộ nhớ. Phân tích bên dưới là mã trên đĩa, không phải xác nhận runtime.
- `javis_team list` trả sáu nhóm active; Core không được liệt kê là thành viên các nhóm. Hồ sơ `agents/truong-ban-van-hanh-lien-doi.md` chỉ yêu cầu chuyển qua kênh nội bộ đã xác minh, không cung cấp kênh thực thi.
- `server/team_dispatch.py:43-51` chặn `kenh=team` hoặc `team_gate` khi dùng đường giao việc qua team dispatch. Hàm `dispatch` dòng 100-115 là đường Core/chủ giao nhóm, ghi correlation, report_to và gọi runner.submit. Không phải giao câu hỏi từ trưởng nhóm đến Core.
- `server/team_dispatch.py:55-62` chọn nơi báo `web:<session>`, chat_id, hoặc chuỗi rỗng. Chú thích mô tả rỗng là Core và hòm thư, nhưng đây là nơi nhận báo cáo, chưa chứng minh Core được kích hoạt xử lý hay trả lời.
- `server/team_api.py:246-262` gửi notify đến `team[session_id]`, nếu nhóm không mute và notify tồn tại. Đây là thông báo, không phải bằng chứng Core nhận và phân tích. `server/team_runner.py:631-645` có thể nuốt lỗi callback thông báo.
- `server/tasks.py:766-775` lưu nhu cầu hỏi dưới dạng store.ask. Dòng 1785-1810 mô tả thông báo và gọi deps.report. Chú thích incident_hook không chứng minh có tuyến nhận và trả lời trưởng nhóm.
- Chưa xác định được kênh thực tế trưởng nhóm -> Core hoặc Core -> trưởng nhóm, không khẳng định các kênh đó không tồn tại ở thành phần khác. Không tìm được biên nhận runtime tương ứng cho cả hai chiều trong phạm vi khảo sát.

## Thử giả cách ly

Chạy `python -X utf8 reports/core-routing-probe-t_060bb0cd2bf4.py`, exit 0. Script nạp hàm từ source trên đĩa, không khởi động server, không gửi tin, không ghi dữ liệu nhóm.

- `team`: BLOCKED, thông báo bước việc nhóm không được mở việc ở nhóm.
- `team_gate`: BLOCKED, cùng lý do.
- `owner`: ALLOWED, `report_to=web:mock`.
- Hai lần tạo correlation với cùng request_id đều ra `test-123`. Đây chỉ là tính ổn định mã, không chứng minh chống tạo trùng trong store, retry đồng thời hay xử lý trùng.
- `report_to` của kanban với chat_id rỗng trả chuỗi rỗng, không chứng minh một Core agent nhận và trả lời.

Điểm tắc quan sát: đường team dispatch được kiểm không nhận nguồn team, và chưa xác minh được API tiếp nhận riêng dành cho Core. Vì thế không thể thử tiếp nhận, xử lý, phản hồi, chống trùng thực tế và lỗi đầu-cuối mà không tự dựng cơ chế khác hoặc tác động production. Chưa thử crash, timeout, retry, bảo toàn tin hay phân quyền kênh thật. Probe chỉ kiểm trên source, không kiểm mã đã nạp.

## Phương án trình duyệt nếu cần thay lõi

Thiết kế tuyến nội bộ riêng với envelope gồm task_id, team_id, leader, correlation_id, nội dung, trạng thái, thời hạn và reply_to có xác thực. Lưu bền trước khi ACK; khóa idempotency theo team và correlation, transaction/outbox cho gửi, trạng thái received/processing/replied/failed, lease và retry có giới hạn. Core consumer phải phân biệt cần chủ quyết với việc tự xử lý, trả kết quả về đúng team/task và có trace kiểm toán; báo lỗi khi hết retry. Không chuyển quyền của chủ cho agent. Duyệt kiến trúc, phạm vi file lõi và cách triển khai production trước khi sửa. Soạn patch tại bản sao; test mock mất kết nối, xử lý trùng và cạnh tranh, crash trước/sau ACK, timeout, sai team, lỗi consumer và callback. Shadow test cô lập không gửi chủ hoặc bên ngoài, kiểm thử độc lập; sau duyệt triển khai có feature flag mặc định tắt và theo dõi.

Rollback: tắt feature flag, ngừng consumer, giữ hàng chờ và nhật ký để đối soát; khôi phục bản sao mã và cấu hình đã kiểm hash, chỉ chạy migration có đường lùi hoặc sao lưu dữ liệu trước triển khai. Chưa có feature flag hoặc backup production được tạo trong nhiệm vụ này.

## Thay đổi và kiểm chứng

Chỉ tạo báo cáo này và probe trong `reports/`. Không sửa lõi, cấu hình, nhóm, quyền, production hoặc dữ liệu thật; không gửi tin ngoài. Hoàn tác artifact bằng cách xóa hai file nếu chủ muốn. Kiểm thử tự thực hiện, chưa được nghiệm thu độc lập.
