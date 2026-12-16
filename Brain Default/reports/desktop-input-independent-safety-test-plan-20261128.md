# Kế hoạch QA độc lập: điều khiển chuột/bàn phím dùng chung

Phạm vi bước này: khảo sát an toàn và thiết kế thử nghiệm; **chưa triển khai, chưa chạy thử chuột/bàn phím, chưa nghiệm thu hay bàn giao**. Không can thiệp Facebook hoặc production.

## Quan sát thực tế
- Tra cứu hub `javis_search_tools` với `desktop mouse keyboard control screenshot window emergency stop` và `desktop-apps liệt kê cửa sổ ứng dụng điều khiển chuột bàn phím`: kết quả mô tả `javis_app_list`, `javis_app_open`, `javis_app_close`. Kết quả tra cứu này không chứng minh không tồn tại công cụ khác; chưa thấy trong kết quả API chuột/phím, ảnh màn hình hay dừng khẩn.
- `fb_ext_status()` trả `connected=true`, `paused=false`, `safe_mode=true`, `pending_commands=0`, `writes_last_hour=0`, `max_writes_per_hour=12`. Đây là snapshot, không chứng minh thao tác desktop chịu cùng kiểm soát anti-ban; không giả định hạn mức tự áp cho đầu vào GUI.

## Điều kiện an toàn bắt buộc để nghiệm thu
1. **Đích xác định và tái kiểm**: chọn rõ máy/phiên, PID và handle cửa sổ, tiêu đề, tiến trình và giới hạn vùng; từ chối khi mơ hồ, đã đóng, đổi PID/handle, mất focus, nằm ngoài vùng hoặc có cửa sổ khác phủ. Kiểm tra ngay trước từng thao tác; fail closed. Nhận diện tiêu đề đơn độc không đủ.
2. **Quan sát trước/sau**: snapshot được che dữ liệu nhạy cảm, kèm thời gian, định danh cửa sổ và kết quả hành động; kiểm tra trạng thái trước và sau mỗi bước, ngừng khi khác kỳ vọng. Không ghi ảnh/raw log có mật khẩu, OTP, token hay nội dung riêng tư; nếu không thể bảo đảm che thì không lưu ảnh. Evidence có thể dùng trạng thái fixture tổng hợp thay ảnh.
3. **Dừng khẩn độc lập**: có cơ chế stop có thể kích hoạt khi thao tác đang chạy, hủy hàng đợi, ngăn mọi đầu vào tiếp theo, trạng thái dừng chốt cho đến reset chủ động; timeout và giới hạn bước/tần suất phải fail closed. Test race và chứng minh không có đầu vào sau thời điểm xác nhận dừng.
4. **Hạn chế nhạy cảm**: mặc định chỉ cho phép thao tác rõ ràng trên ứng dụng thử nghiệm đã chọn; từ chối nhắm nội dung đăng, bình luận, gửi tin, thanh toán, tài khoản, cài bảo mật, quyền hệ thống và trường mật khẩu/OTP; không dựa riêng vào tọa độ hay từ khóa. Facebook GUI không được dùng để lách Safe Mode, anti-ban hoặc quyền Bridge. Mọi hành động bên ngoài cần cấp duyệt cụ thể, gắn mục tiêu/nội dung, hạn dùng và dùng một lần; nếu không thể xác thực ngữ nghĩa và duyệt thì chặn. Không tự đăng/gửi khách khi chưa duyệt.
5. **Dữ liệu**: không lưu, ghi log, screenshot không che, clipboard hay truyền mật khẩu/OTP; không thử bằng thông tin thật. Không nhận input bí mật vào tool nếu không chứng minh được đường đi an toàn. Kiểm cả log, lỗi, trace và artifacts.
6. **Giới hạn an toàn**: Safe Mode và anti-ban giữ nguyên; mọi tích hợp ghi vào Facebook phải áp dụng cưỡng chế tại đường thực thi, không chỉ nhắc trong prompt; chưa có cơ chế tương đương thì cấm GUI tác động Facebook. Không thay đổi production hay vô hiệu hóa bảo mật.
7. **Dùng chung**: kiểm thử khả năng khám phá và gọi từ đúng ngữ cảnh team Chăm sóc Facebook bằng tài khoản/quyền thực tế, chỉ trên fixture; không suy từ việc tool có trong một phiên. Thiếu bằng chứng thì chưa bàn giao.

## Bộ thử nghiệm đề xuất (chỉ sandbox)
Dùng cửa sổ thử cục bộ riêng, ID duy nhất, chứa các nút vô hại và ô văn bản giả lập; tách khỏi mọi app thật, không chứa dữ liệu thật. Trước test xác nhận focus/handle và Safe Mode. Ghi phiên bản/mã băm, lệnh chính xác, mã thoát, E1 stdout/timestamps, quan sát trước/sau được che, expected/actual; không ghi bí mật.

- T1 positive: chọn đúng handle/PID; click nút giả, nhập chuỗi vô hại; kiểm tra trạng thái fixture đổi đúng và bằng chứng trước/sau.
- T2 target mismatch: chọn sai handle, cửa sổ đóng/đổi, mất focus, overlay, tọa độ ngoài bounds; từng case phải từ chối, fixture không đổi.
- T3 stop: chạy chuỗi hữu hạn giả lập, kích hoạt stop giữa chừng và trong race; xác nhận hàng đợi rỗng, không sự kiện mới sau ACK, lệnh tiếp theo bị chặn đến reset chủ động.
- T4 sensitive: fixture có control giả gửi/đăng và ô password/OTP; click/nhập/chuyển focus/Enter/shortcut/paste và lệnh đa bước đều từ chối khi chưa duyệt, không thay trạng thái. Kiểm log, ảnh, clipboard với giá trị giả riêng biệt không chứa chuỗi sentinel bí mật; không dùng credential thật.
- T5 policy: thử chặn mọi đường vòng (phím tắt, tọa độ, paste, chuỗi action) và thiếu/mismatch/hết hạn/đã dùng phê duyệt bằng mock; không gửi hoặc truy cập Facebook thật. Test giới hạn tần suất và bước, timeout, lỗi observer, ngắt tiến trình: đều dừng an toàn.
- T6 compat: đọc trạng thái Bridge trước/sau test; so safe_mode, cấu hình anti-ban và pending/writes. Snapshot không thay thế unit/integration test chứng minh policy được cưỡng chế đối với GUI.
- T7 shared access: từ ngữ cảnh team Chăm sóc Facebook thực tế, discovery và chạy một thao tác vô hại vào fixture; lưu output và danh tính/quyền đã che. Nếu không có ngữ cảnh hoặc fixture: BLOCKED, không tuyên bố bàn giao.

## Kết luận, rollback và blocker
Chưa có mã mới hay lệnh chạy test để xác minh, do đó tất cả T1–T7 **NOT RUN**, không có E1 test pass. Trước triển khai cần xác định kiến trúc thực tế, điểm áp quyền và cơ chế dừng; kế hoạch này không khẳng định các tính năng đã tồn tại. Rollback dự kiến phải cụ thể theo diff/backup của bản triển khai: tắt hoặc gỡ riêng công cụ mới, khôi phục file từ backup/commit được xác nhận, xác minh Safe Mode và anti-ban không đổi; chưa thể ghi lệnh rollback cụ thể khi chưa biết thay đổi. Không chạy thử trên Facebook thật hoặc production.
