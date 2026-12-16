# Kiểm tra bổ sung kênh hỏi Javis Core — bước #2133

- `javis_connections`: chỉ connector Graphify - Mã nguồn Javis, readonly, trạng thái ổn; không có connector nhắn Javis Core.
- Tìm hub với các cụm “javis gửi tin nhắn trực tiếp core chat assistant ask agent internal message inbox”, “antigravity delegate hỏi đáp ủy thác trợ lý javis core”: chỉ thấy `javis_core_name` quản lý tên/phong cách, `javis_team` quản lý/dispatch nhóm, `javis_antigravity_delegate` ủy thác Antigravity (không phải Core); không có công cụ hỏi Core.
- `javis_team(op=list, include_archived=true)`: các nhóm được liệt kê không phải Core. Nhóm Bridge là một nhóm khác, không thể coi là Core.
- Truy vấn Graphify readonly về route chat nội bộ: kết quả trỏ `server/channels/api.py` mô tả Internal API channel hỏi một chatbot chuyên biệt gắn với khóa, không xác nhận là kênh tới Javis Core; `server/team_dispatch.py` mô tả dispatch nhóm, không chứng minh tuyến Core. Không thử giả danh chủ hay dùng endpoint chưa được cấp.
- Báo cáo trước `dieu-phoi-bridge-kiem-tra-bo-sung.md` cũng ghi không tìm được tuyến hai chiều; kết quả trên bổ sung kiểm tra hub/Graphify, không chứng minh mọi tuyến runtime đều không tồn tại.

## Trạng thái
Chưa có kênh hai chiều đã xác thực tới Core, do đó **chưa gửi câu hỏi và chưa nhận phản hồi**, đang chờ điều phối tìm kênh thực tế. Nội dung cần chuyển khi có kênh: việc #2131, bằng chứng #2122–#2125 (VM/container và đối chứng mạng chưa có; workspace riêng chưa có độc quyền ghi; ba việc Bridge chưa xác nhận phạm vi), đề nghị cách xác lập và kiểm chứng độc quyền workspace và cách ly mạng có đối chứng, không dùng chung tab/debugger. Không sửa extension, đổi cổng an toàn hay sử dụng Facebook.