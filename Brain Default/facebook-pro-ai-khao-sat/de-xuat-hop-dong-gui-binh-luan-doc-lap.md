# Hợp đồng sửa luồng bình luận — đề xuất độc lập

Trạng thái: **đặc tả, chưa sửa mã, chưa chạy kiểm thử, chưa nghiệm thu**. Chỉ đọc bản sao `source/`; không dùng tab/debugger, Facebook thật hoặc mạng. Tài liệu này không cấp quyền ghi workspace hay mở cổng test.

## Điểm sửa cần ưu tiên
- `background.js:54–80,121–153`: lỗi attach/CDP/timeout hiện không được truyền nhất quán, song `cdpType` vẫn có thể trả `success: true`; nhánh backspace xóa ký tự mà không chèn lại. Loại bỏ nhánh xóa ngẫu nhiên; truyền lỗi rõ ràng và dừng ở lệnh đầu tiên lỗi. Không dùng delay ngẫu nhiên để giả người.
- `content.js:565–578,886–893`: không kiểm tra phản hồi `cdpType`, trả true và có thể tăng đếm thành công. Chuyển sang kết quả có trạng thái, không tăng đếm khi chưa có xác nhận đáng tin; không thử gửi lại kết quả bất định.
- `content.js:886–890`: luồng sinh và gửi bình luận tự động từ feed không có bằng chứng đối chiếu nội dung đã duyệt. Cần chặn mặc định; chỉ cho phép khi đủ URL bài cụ thể, danh tính, mục tiêu, nội dung đã kiểm duyệt, `action_mode=send`, QA `pass=true` và `standing_authorization=true`. Mỗi lượt tối đa một bình luận, không tự like.

## Hợp đồng trạng thái đề xuất
1. `BLOCKED_PREWRITE`: thiếu điều kiện đầu vào; sai/không chắc URL, bề mặt, danh tính hoặc ô bình luận; Safe Mode, checkpoint, CAPTCHA, cảnh báo, rate limit hoặc lỗi. Không có lệnh ghi, không tăng đếm.
2. Ngay trước ghi, kiểm tra lại controls và đối chiếu URL, bề mặt, danh tính và ô bình luận; nếu thay đổi thì `BLOCKED_PREWRITE`. Không thực hiện nếu không thể kiểm tra đáng tin.
3. `WRITE_STARTED`: tối đa một lượt ghi nội dung đã duyệt, giữ nguyên Unicode; bất kỳ lỗi/timeout sau khi bắt đầu mà không chứng minh chắc chưa gửi => `BLOCKED_UNCERTAIN`, dừng, không thử lại. Thành công CDP đơn thuần không xác nhận Facebook nhận bình luận.
4. `SENT`: chỉ khi công cụ có bằng chứng xác nhận thành công gắn với đúng bài, danh tính và nội dung; khi đó mới tăng đếm một lần. Nếu không xác nhận được thì `BLOCKED_UNCERTAIN`. Không dùng sự hiện diện văn bản trong ô soạn làm xác nhận đã đăng.
5. Không thay quyền manifest, cơ chế Safe Mode hay cấu hình Bridge; không điều hướng khỏi checkpoint. Mọi thay đổi chỉ là đề xuất đến khi độc quyền ghi được xác lập.

## Bộ ca nghiệm thu dành cho harness tương lai
Chỉ thực thi sau khi xác lập độc quyền ghi và môi trường cô lập mạng có đối chứng; dùng dữ liệu giả, mock bị chặn mặc định, không nạp extension vào profile thật. Các số dưới là yêu cầu, không phải kết quả test:
- Thiếu từng điều kiện duyệt, sai URL/danh tính/bề mặt, controls đổi trước ghi, checkpoint/Safe Mode: 0 lệnh ghi và 0 tăng đếm.
- Attach lỗi, CDP lỗi/timeout, phản hồi thiếu; kể cả Enter đã phát nhưng xác nhận không có: không `SENT`, không tăng đếm, không thử lại. Phân biệt thất bại trước ghi và bất định sau khi ghi bắt đầu.
- Nội dung tiếng Việt, emoji, dấu tổ hợp, ký tự cuối và chuỗi rỗng: bảo toàn chính xác với chuỗi được duyệt; chuỗi không hợp lệ bị từ chối trước ghi. Không phát backspace giả lập.
- Hai yêu cầu hoặc callback lặp: một lượt ghi tối đa; chỉ một lần tăng đếm sau xác nhận tin cậy. Hai lượt chạy độc lập không được suy là quyền đăng trùng.
- Dương giả lập: kiểm tra controls ngay trước ghi, chính xác nội dung/đối tượng, sau đó có xác nhận giả đúng tương quan thì mới `SENT`; thử xác nhận của bài/danh tính/nội dung khác phải thất bại.
- Bẫy âm: cố tình trả `success` từ CDP nhưng không có xác nhận đăng; harness phải bắt việc báo `SENT` là lỗi. Một bộ test rỗng/skip cổng bắt buộc không được PASS.

## Giới hạn
Đây là bản thiết kế từ đọc mã, không phải patch, kết quả chạy, bằng chứng tương thích Facebook hay giải pháp xác lập quyền ghi/cách ly. Cần người triển khai và QA kiểm tra riêng, giữ nguyên cổng an toàn hiện hành.
