# Đối chiếu tình trạng và phạm vi Bridge

Kiểm tra trong lượt hiện tại bằng `javis_task(op=list)`, `fb_ext_status` và đọc mã/tài liệu; không sửa mã, không gọi đọc/điều hướng Facebook, không đổi cấu hình hoặc trạng thái nhiệm vụ.

## Các việc đang kẹt
- `t_3ac5bee43154`: CHỜ TRẢ LỜI; tool liệt kê báo 4 article qua quan sát, không trích xuất bài, `SCROLL_NO_DELTA`. Không có thông tin danh sách file dự định ghi hoặc khóa file.
- `t_e2e1397799b5`: tự kiểm chưa qua, CHỜ CHỌN; thông báo chưa xác định nguyên nhân từ DOM thực, chưa sửa hoặc kiểm thử hồi quy.
- `t_a65ef37fefd0`: tự kiểm chưa qua, CHỜ CHỌN; thông báo chưa thu thập DOM thực, thử selector bản sao hoặc test sau sửa. Báo cáo `reports/facebook-bridge-t_a65ef37fefd0.md:37–44` cho biết đã sao chép Bridge content.js, background.js và tests vào `reports/facebook-bridge-t_a65ef37fefd0-copy/`, chạy test baseline nhưng chưa patch production. Những báo cáo này là bằng chứng lịch sử, không xác minh trạng thái file hiện tại hay kế hoạch tương lai.
- `javis_task` chỉ hỗ trợ list và thao tác đáp/duyệt; danh sách không cung cấp chi tiết phạm vi ghi hoặc xác nhận tiến trình nào đang giữ file. Trạng thái chờ không chứng minh không có worker, tiến trình hoặc người khác ghi; không thể xác nhận độc quyền.

## Đối chiếu mã và tài nguyên
- Hai extension khác thư mục: Bridge `D:\AI AGENT\Extension Chrome\Javis-FB-Bridge`; Pro AI `D:\AI AGENT\Extension Chrome\Facebook Pro AI`. `fb_ext_status` hiện connected=true, paused=false, safe_mode=false, pending_commands=0, writes_last_hour=0, tab trang chủ. Đây là snapshot Bridge, không chứng minh an toàn Pro AI, danh tính hay độc quyền tab/debugger; không thay đổi Safe Mode.
- Kiểm tra chọn lọc mã Bridge hiện tại: `content.js:201` NO_MESSAGE_SELECTOR; `:313` collectVisiblePosts; `:406,451` SCROLL_NO_DELTA; `:435,453` hai lượt thu thập. Báo cáo lịch sử `reports/facebook-bridge-closed-loop-engineering-result-20261128.md:30–60` ghi từng sửa Bridge content.js và tests, không sửa Bridge background.js trong lượt đó; không suy rộng thành phạm vi ghi của ba việc đang chờ.
- Bản sao Pro AI `source/content.js:97–119,231–277,385–428,760–896` chứa cả đọc, điều hướng và tương tác; các phần cùng file cần một đầu mối ghi. `source/manifest.json` nạp content.js trên Facebook, cấp debugger và chạy background.js. Kiểm tra chọn lọc Pro AI background gốc: `background.js:19,56–72` gọi chrome.debugger detach/getTargets/attach/sendCommand. Cần điều phối tab và debugger chung; chưa có bằng chứng Bridge background dùng chrome.debugger (tìm chọn lọc không thấy), hoặc có tranh chấp CDP thực tế.
- `reports/facebook-bridge-t_a65ef37fefd0.md:37–44` ghi 2 article hiện, 2 ẩn, scroll 0 và chưa xác định DOM/selector thay thế. Không coi 4 diagnostics là 4 bài độc lập và không suy lỗi Bridge là do Pro AI.

## Điểm chặn
Chưa xác nhận phạm vi file ba việc Bridge khi được tiếp tục, người ghi, tình trạng tiến trình và việc dùng chung tab/debugger; không thể chốt không chồng lấn. Cần trưởng nhóm phân công một đầu mối, xác nhận thời điểm/phạm vi phối hợp và kiểm tra lại trạng thái trước sửa. Tài liệu `ranh-gio-doc-dieu-huong.md` nêu đề xuất backup/hash/rollback và fixture không mạng; chưa thực hiện backup hay patch trong lượt này. Bản sao Pro AI chứa chuỗi nghi credential, không chép ra hoặc chia sẻ thêm.
