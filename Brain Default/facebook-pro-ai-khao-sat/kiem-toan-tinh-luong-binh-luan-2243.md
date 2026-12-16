# Kiểm toán tĩnh luồng tương tác — bước 2243

Phạm vi: đọc bản sao `source/background.js` và `source/content.js`; không chạy extension, không mở Facebook, không sửa mã nguồn, không kiểm thử. Chủ đã yêu cầu bỏ hai cổng workspace và cách ly; tài liệu này không khẳng định hai cổng đã được xóa khỏi cấu hình hay đã đạt.

## Phát hiện có thể tái hiện bằng đọc mã

1. `source/background.js:54–59`: `attachDebugger` coi target có `attached` là có thể tiếp tục mà không xác minh chủ thể attach; callback `attach` không kiểm tra `chrome.runtime.lastError`. Không suy ra độc quyền debugger từ trạng thái này.
2. `source/background.js:63–81,121–153`: lỗi và timeout của CDP được resolve không có trạng thái lỗi; nhánh `cdpType` tiếp tục và trả `success: true`. Nó chèn từng đoạn, có nhánh backspace ngẫu nhiên không chèn lại và phát Enter. Không thể coi phản hồi này là chứng cứ Facebook đã đăng.
3. `source/content.js:565–578,886–893`: `performComment` bỏ qua phản hồi `cdpType` và trả true sau chờ; nhánh gọi tăng đếm. Do đó đếm không chứng minh đăng thành công và có nguy cơ đếm sai.
4. `source/content.js:867–886`: tương tác like có thể xảy ra trước điều kiện tự bình luận; chỉ chặn nhánh bình luận ở dòng 886 không đủ ngăn like. Khi xây dựng chế độ một bình luận có kiểm soát, cần kiểm soát cả nhánh reaction và tương tác bình luận trước đó, không chỉ thay `performComment`.

## Hướng triển khai cần kiểm thử và duyệt riêng

Tách chế độ bình luận được duyệt khỏi vòng feed tự động; chặn mặc định mọi like và bình luận tự sinh trong chế độ đó. Xác minh bài, danh tính, controls và điều kiện duyệt ngay trước ghi; giữ nguyên nội dung Unicode; truyền lỗi CDP; không tự gửi lại khi bất định; chỉ tăng đếm khi có xác nhận đáng tin gắn đúng bài, danh tính và nội dung. Không coi `debugger attached` là chứng minh quyền sở hữu. Đây là đề xuất, không phải patch hoặc xác nhận chức năng đã hoạt động.

## Tình trạng Core

Theo `kenh-core-bo-sung-2133.md`, chưa xác thực được kênh hai chiều tới Javis Core, chưa gửi câu hỏi và chưa nhận phản hồi. Kiểm toán này không thay thế phản hồi Core, không chứng minh cách ly mạng, độc quyền workspace hoặc tab/debugger.
