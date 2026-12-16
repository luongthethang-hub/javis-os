# Đề xuất QA độc lập: bản sao, DOM giả lập, mock không mạng

Trạng thái: **đề xuất, chưa triển khai hoặc chạy test; chưa nghiệm thu patch**. Không tương tác Facebook, không nạp extension vào Chrome thật. Baseline, hạn chế icon và ảnh chụp Bridge tại `qa-tich-hop-e1.md`; ranh giới và patch còn chưa xác minh. Không in/chia sẻ credential nghi có trong `source/content.js`.

## Điều kiện trước khi chạy
- Có bản sao đầy đủ định danh bằng danh mục và SHA-256, patch/diff và baseline tương ứng, đầu mối ghi độc quyền, backup hạn chế truy cập; thử phục hồi sang thư mục tạm và so hash. Không coi bốn file khảo sát thiếu icon là backup đầy đủ.
- Harness độc lập trong thư mục QA riêng, không sửa source, Bridge, manifest hay quyền; không dùng profile Chrome thật, tài khoản thật, cookie hay dữ liệu thật. Fixture chứa toàn dữ liệu giả. Đọc mã kiểm tra điểm khởi tạo trước khi nạp: tắt vòng lặp thực, giả timer và kiểm soát storage trước khi chạy script.
- Cách ly mạng ở mức hệ điều hành/container bằng môi trường không có network namespace/interface ra ngoài; không dựa riêng vào mock. Không khởi chạy Chrome đang đăng nhập hoặc gọi Bridge thật. Mock `fetch`, XHR, WebSocket, sendBeacon, Chrome runtime/storage/tabs/debugger và CDP: mặc định từ chối, ghi đếm lời gọi theo loại; timer/đồng hồ giả, random cố định, giới hạn số bước và watchdog ngoài tiến trình. Không in payload, URL riêng tư hay giá trị cấu hình.
- Mọi nhánh tương tác dương chỉ dùng DOM giả, CDP giả và phản hồi giả, không thể phát ra ngoài; bộ đếm post/comment/inbox/like thật phải bằng 0. Test cần xác nhận rào chặn mạng hoạt động bằng thử kết nối dummy bị từ chối, không đến endpoint bên ngoài.

## Ma trận pass/fail cần triển khai
1. **Đọc:** fixture article đơn, lồng, ẩn, trống, thiếu node, SPA thay DOM; trích đúng bài hiển thị đã chọn, không lấy nhầm UI/bình luận; thiếu dữ liệu trả trạng thái không chắc chắn, không bịa. Không gửi nội dung vào AI/network. Các selector không hỗ trợ phải báo chưa hỗ trợ, không giả định tương thích Facebook thật.
2. **Điều hướng/an toàn:** checkpoint/login/captcha và sai tài khoản giả phải dừng, giữ nguyên URL/trạng thái, không reload/back/feed, không tương tác; lỗi DOM, 429, debugger attach/CDP lỗi cũng dừng an toàn. Test khởi động với storage từng bật và sau restart: không tự tiếp tục ngoài điều kiện được duyệt. Không được bypass Safe Mode; không tăng hạn mức anti-ban hay mở cổng mới.
3. **Reload/cuộn:** đồng hồ giả chạy nhiều chu kỳ không có bài/không like thành công, delta scroll=0 và DOM không đổi: dừng có giới hạn, không reload lặp hoặc cuộn vô hạn. Thống nhất ngưỡng cụ thể trong spec trước chạy, ghi count; watchdog timeout, vượt ngưỡng hoặc không kết thúc = FAIL. Test SPA bình thường cũng phải dừng ở giới hạn được chỉ định.
4. **Tương tác:** trạng thái tắt/Safe Mode, thiếu phê duyệt, sai danh tính/bài/nội dung, checkpoint và vượt hạn mức: 0 click/gửi/CDP ghi trong mock. Với trường hợp được duyệt *giả*, kiểm tra đúng tài khoản/bài/nội dung, giới hạn, không trùng; Unicode/emoji/dấu và ký tự cuối phải nguyên vẹn. Inject lỗi attach, insertText, Enter, timeout, phản hồi thiếu/xác nhận thất bại: báo lỗi hoặc chưa xác nhận, không tăng bộ đếm thành công. Không coi CDP trả OK là bằng chứng Facebook đã nhận.
5. **Quyền và trạng thái:** so sánh tập `permissions`, `optional_permissions`, `host_permissions`, `optional_host_permissions`, content-script matches và externally_connectable trước/sau; mọi mở rộng hoặc nới cổng chưa duyệt = FAIL. Không giảm cơ chế an toàn để test. Kiểm tra cấu hình/đếm lưu gần đồng thời và khôi phục nhất quán. Bridge và Pro AI là hai thành phần: kiểm riêng, không suy từ trạng thái Bridge sang Pro AI.
6. **Chứng minh harness:** test âm cố ý tạo vi phạm mock phải bị bắt và trả mã khác 0; kiểm tra thống kê số test/skip, không cho tập test rỗng hay skip cổng bắt buộc thành PASS. Kiểm tra nguồn hash trước/sau test không đổi.

## E1 và lệnh lặp lại — hợp đồng thực thi sau khi tạo harness
Chưa có harness nên không khẳng định các lệnh sau hiện chạy được. Đề xuất đóng gói một script `qa/run-offline-tests` và cấu hình môi trường cô lập theo hệ điều hành thực tế; chạy hai lần từ cùng baseline, mỗi lần lưu log đã lọc bí mật:
```
<OS-isolated-no-network> qa/run-offline-tests --source facebook-pro-ai-khao-sat/source --seed 12345 --timeout 30 --format e1
```
Harness phải trả exit 0 chỉ khi toàn bộ cổng bắt buộc PASS; exit khác 0 nếu FAIL, timeout, môi trường không cách ly, thiếu test/fixture hoặc lỗi. Mỗi lượt in E1: định danh patch và SHA-256 từng file liên quan, phiên bản runtime, seed, lệnh và exit, `network_isolation=verified`, số test pass/fail/skip, `real_post=0 real_comment=0 real_inbox=0 real_like=0`, số lần gọi mạng bị chặn, số reload/scroll và delta, các assertion theo case, kết quả diff quyền, hash trước/sau. Không ghi giá trị key, cookie, DOM thật, payload hoặc nội dung riêng tư. E1 phải có đầu ra thực tế, không điền sẵn PASS.

## Giới hạn nghiệm thu
Mock không chứng minh hành vi UI Facebook thật, tính tương thích Chrome, độ tin cậy của anti-ban hay không có rủi ro checkpoint. Chrome/live nếu được phép là cổng riêng, cần xác nhận danh tính, tab, cơ chế tự động thật sự tắt và kiểm soát an toàn; không nằm trong bước này. Bất kỳ thiếu patch, thiếu bằng chứng hoặc lỗi cổng nào đều là **CHƯA NGHIỆM THU**, không suy diễn thành thành công.
